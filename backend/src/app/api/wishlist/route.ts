import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

export const runtime = "nodejs";
const body = z.object({ product_id: z.string().uuid() });

async function userAndClient() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  return { sb, user };
}

export async function GET() {
  const { sb, user } = await userAndClient();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const { data } = await sb.from("wishlists").select("product_id").eq("user_id", user.id);
  return NextResponse.json({ product_ids: (data ?? []).map((r) => r.product_id) });
}

// Toggles a product in the signed-in customer's wishlist.
export async function POST(req: Request) {
  const { sb, user } = await userAndClient();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid product" }, { status: 422 });
  const { product_id } = parsed.data;
  const { data: existing } = await sb.from("wishlists").select("product_id").eq("user_id", user.id).eq("product_id", product_id).maybeSingle();
  if (existing) { await sb.from("wishlists").delete().eq("user_id", user.id).eq("product_id", product_id); return NextResponse.json({ wishlisted: false }); }
  const { error } = await sb.from("wishlists").insert({ user_id: user.id, product_id });
  if (error) return NextResponse.json({ error: "Could not update wishlist" }, { status: 400 });
  return NextResponse.json({ wishlisted: true });
}
