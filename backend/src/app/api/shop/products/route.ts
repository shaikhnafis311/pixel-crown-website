import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const revalidate = 60;

// Public catalogue. RLS already limits this to published products and active variants.
export async function GET() {
  const sb = await supabaseServer();
  const { data, error } = await sb
    .from("products")
    .select("id,slug,name,short_description,description,category,price_paise,currency,sort_order,product_variants(id,sku,color,size,model,stock,price_override_paise),product_images(url,side,color,alt_text,sort_order)")
    .order("sort_order");
  if (error) { console.error(error.message); return NextResponse.json({ error: "Could not load products" }, { status: 500 }); }
  const products = (data ?? []).map((p) => ({
    ...p,
    // exact stock counts are not exposed publicly
    product_variants: (p.product_variants ?? []).map(({ stock, ...v }) => ({ ...v, in_stock: stock > 0 })),
  }));
  return NextResponse.json({ products });
}
