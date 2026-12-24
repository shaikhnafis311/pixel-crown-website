import { NextResponse } from "next/server";
import { z } from "zod";
import { getStaff } from "@/lib/auth";

export const runtime = "nodejs";
const body = z.object({
  stock: z.number().int().min(0).max(100000).optional(),
  price_override_paise: z.number().int().min(0).nullable().optional(),
  is_active: z.boolean().optional(),
}).refine((v) => Object.keys(v).length > 0, "Nothing to update");

// Inventory and per-variant pricing. Runs as the staff member, so database RLS also applies.
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const staff = await getStaff();
  if (!staff) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 422 });
  const { data, error } = await staff.sb.from("product_variants").update(parsed.data).eq("id", id).select("id,stock,is_active").maybeSingle();
  if (error || !data) return NextResponse.json({ error: "Could not update" }, { status: 400 });
  return NextResponse.json({ variant: data });
}
