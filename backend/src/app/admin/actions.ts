"use server";

import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/admin?error=missing");

  const sb = await supabaseServer();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin?error=invalid");

  const { data: { user }, error: userError } = await sb.auth.getUser();
  if (userError || !user) {
    await sb.auth.signOut();
    redirect("/admin?error=invalid");
  }

  const { data: profile, error: profileError } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("staff profile lookup failed", profileError.message);
    await sb.auth.signOut();
    redirect("/admin?error=unavailable");
  }
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await sb.auth.signOut();
    redirect("/admin?error=staff");
  }

  redirect("/admin/dashboard");
}

export async function signOut() {
  const sb = await supabaseServer();
  const { error } = await sb.auth.signOut();
  if (error) {
    console.error("staff sign-out failed", error.message);
    throw new Error("Could not sign out. Please try again.");
  }
  redirect("/admin");
}
