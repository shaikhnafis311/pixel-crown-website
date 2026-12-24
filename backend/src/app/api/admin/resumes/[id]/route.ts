import { NextResponse } from "next/server";
import { getStaff } from "@/lib/auth";
import { admin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

// Staff-only resume download. Issues a 60 second signed URL; the bucket itself is private.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const staff = await getStaff();
  if (!staff) return new NextResponse("Unauthorized", { status: 401 });

  // Looked up with the staff member's own session, so RLS must also allow it.
  const { data: app } = await staff.sb.from("job_applications").select("resume_path").eq("id", id).maybeSingle();
  if (!app) return new NextResponse("Not found", { status: 404 });

  const { data, error } = await admin().storage.from("resumes").createSignedUrl(app.resume_path, 60, { download: true });
  if (error || !data) return new NextResponse("Could not create download link", { status: 500 });
  return NextResponse.redirect(data.signedUrl);
}
