import "server-only";
import { redirect } from "next/navigation";
import { supabaseServer } from "./supabase/server";

export type Staff = { userId: string; role: "admin" | "editor"; sb: Awaited<ReturnType<typeof supabaseServer>> };

// Returns the signed-in staff member, or null. Authorization is checked against the profiles table, not the client.
export async function getStaff(): Promise<Staff | null> {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (!profile) return null;
  return { userId: user.id, role: profile.role, sb };
}

export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin");
  return staff;
}
