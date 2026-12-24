import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase/admin";
import { contactSchema } from "@/lib/validation";
import { allowed, clientIp, hashIp, verifyTurnstile } from "@/lib/security";
import { notifyAdmin } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const ip = clientIp(req);
  const ipHash = hashIp(ip);
  if (!(await allowed(`contact:${ipHash}`, 5, 3600))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { turnstileToken, phone, ...data } = parsed.data;
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return NextResponse.json({ error: "Spam check failed" }, { status: 400 });
  }

  const { error } = await admin().from("enquiries").insert({ ...data, phone: phone || null, ip_hash: ipHash });
  if (error) {
    console.error("enquiry insert failed", error.message);
    return NextResponse.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
  }

  await notifyAdmin(`New enquiry: ${data.subject}`, {
    Name: data.full_name, Email: data.email, Phone: phone || "-", Category: data.category, Subject: data.subject, Message: data.message,
  });
  return NextResponse.json({ ok: true });
}
