import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export const runtime = "nodejs";

// Order history for the signed-in customer. RLS limits rows to the customer's own orders.
export async function GET() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to see your orders" }, { status: 401 });
  const { data, error } = await sb
    .from("orders")
    .select("order_number,status,payment_status,subtotal_paise,shipping_paise,total_paise,created_at,order_items(product_name,variant_label,quantity,unit_price_paise)")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) return NextResponse.json({ error: "Could not load orders" }, { status: 500 });
  return NextResponse.json({ orders: data });
}
