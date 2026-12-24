import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { z } from "zod";
import { getStaff } from "@/lib/auth";
import { admin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
const body = z.object({
  bucket: z.enum(["product-images", "project-media", "team-photos"]),
  contentType: z.string(),
  size: z.number().int().positive().max(5 * 1024 * 1024),
});

// Staff-only. Returns a one-time signed upload URL so the browser uploads straight to storage;
// the file name is generated here, never taken from the client.
export async function POST(req: Request) {
  if (!(await getStaff())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !EXT[parsed.data.contentType]) return NextResponse.json({ error: "Images only (JPEG, PNG, WebP, AVIF), up to 5 MB" }, { status: 422 });
  const path = `${randomUUID()}.${EXT[parsed.data.contentType]}`;
  const { data, error } = await admin().storage.from(parsed.data.bucket).createSignedUploadUrl(path);
  if (error || !data) return NextResponse.json({ error: "Could not create upload URL" }, { status: 500 });
  const { data: pub } = admin().storage.from(parsed.data.bucket).getPublicUrl(path);
  return NextResponse.json({ path, token: data.token, signedUrl: data.signedUrl, publicUrl: pub.publicUrl });
}
