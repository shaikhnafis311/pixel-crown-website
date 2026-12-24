import { NextResponse } from "next/server";
import { z } from "zod";
import { getStaff } from "@/lib/auth";
import { admin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

// Allowed moves. Cancelling a PAID order is not here on purpose: it needs a refund first (do it in the Razorpay dashboard).
const NEXT: Record<string, string[]> = {
  pending: ["cancelled"],
  paid: ["processing", "shipped"],
  processing: ["shipped"],
  shipped: ["delivered"],
};
const body = z.object({ status: z.enum(["processing", "shipped", "delivered", "cancelled"]), note: z.string().max(500).optional() });

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const staff = await getStaff();
  if (!staff) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid status" }, { status: 422 });

  const { data: order } = await staff.sb.from("orders").select("id,status").eq("id", id).maybeSingle(); // RLS: staff only
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!(NEXT[order.status] ?? []).includes(parsed.data.status)) {
    return NextResponse.json({ error: `Cannot move an order from ${order.status} to ${parsed.data.status}` }, { status: 409 });
  }
  if (parsed.data.status === "cancelled") await admin().rpc("cancel_order", { p_order: id }); // restores stock
  else await staff.sb.from("orders").update({ status: parsed.data.status, note: parsed.data.note ?? null }).eq("id", id);
  return NextResponse.json({ ok: true });
}
