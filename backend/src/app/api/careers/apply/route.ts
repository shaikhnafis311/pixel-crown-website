import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { admin } from "@/lib/supabase/admin";
import { applicationSchema } from "@/lib/validation";
import { allowed, clientIp, hashIp, verifyTurnstile } from "@/lib/security";
import { notifyAdmin } from "@/lib/email";

export const runtime = "nodejs";
const MAX_BYTES = 5 * 1024 * 1024;

// Detect the real file type from its first bytes; the client-supplied type and name are not trusted.
function detect(b: Uint8Array, name: string): { ext: string; mime: string } | null {
  const is = (...sig: number[]) => sig.every((v, i) => b[i] === v);
  if (is(0x25, 0x50, 0x44, 0x46)) return { ext: "pdf", mime: "application/pdf" };
  if (is(0xd0, 0xcf, 0x11, 0xe0) && /\.doc$/i.test(name)) return { ext: "doc", mime: "application/msword" };
  if (is(0x50, 0x4b, 0x03, 0x04) && /\.docx$/i.test(name))
    return { ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
  return null;
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  const ipHash = hashIp(ip);
  if (!(await allowed(`apply:${ipHash}`, 3, 3600))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid form data" }, { status: 400 }); }
  if (String(form.get("website") ?? "") !== "") return NextResponse.json({ ok: true }); // honeypot

  const parsed = applicationSchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { turnstileToken, phone, cover_note, ...data } = parsed.data;
  if (!(await verifyTurnstile(turnstileToken, ip))) return NextResponse.json({ error: "Spam check failed" }, { status: 400 });

  const file = form.get("resume");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "A resume file is required" }, { status: 422 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Resume must be 5 MB or smaller" }, { status: 413 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = detect(bytes, file.name);
  if (!kind) return NextResponse.json({ error: "Resume must be a PDF, DOC or DOCX file" }, { status: 415 });

  const sb = admin();
  const { data: job } = await sb.from("job_listings").select("id,title,status").eq("id", data.job_id).maybeSingle();
  if (!job || job.status !== "open") return NextResponse.json({ error: "This position is no longer open" }, { status: 404 });

  const path = `${data.job_id}/${randomUUID()}.${kind.ext}`;
  const up = await sb.storage.from("resumes").upload(path, bytes, { contentType: kind.mime, upsert: false });
  if (up.error) { console.error("resume upload failed", up.error.message); return NextResponse.json({ error: "Upload failed" }, { status: 500 }); }

  const { error } = await sb.from("job_applications").insert({
    ...data, phone: phone || null, cover_note: cover_note || null, resume_path: path, ip_hash: ipHash,
  });
  if (error) {
    console.error("application insert failed", error.message);
    await sb.storage.from("resumes").remove([path]); // do not leave orphaned files
    return NextResponse.json({ error: "Could not save your application" }, { status: 500 });
  }

  await notifyAdmin(`New application: ${job.title}`, { Name: data.full_name, Email: data.email, Phone: phone || "-", Position: job.title });
  return NextResponse.json({ ok: true });
}
