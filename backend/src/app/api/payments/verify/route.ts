import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase/admin";
import { verifyPaymentSchema } from "@/lib/validation";
import { razorpayConfigured, verifyPaymentSignature } from "@/lib/razorpay";

export const runtime = "nodejs";

// Called by the browser after Razorpay Checkout succeeds. The order is marked paid only if the signature is valid.
// (The webhook is the safety net if the customer closes the tab before this call.)
export async function POST(req: Request) {
  if (!razorpayConfigured()) return NextResponse.json({ error: "Payments are not configured" }, { status: 503 });
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const p = verifyPaymentSchema.safeParse(body);
  if (!p.success) return NextResponse.json({ error: "Invalid payment data" }, { status: 422 });
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = p.data;

  if (!verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
    return NextResponse.json({ error: "Payment could not be verified" }, { status: 400 });
  }
  const { data: order, error } = await admin().rpc("mark_order_paid", { p_rzp_order: razorpay_order_id, p_payment: razorpay_payment_id });
  if (error || !order?.id) { console.error("mark_order_paid failed", error?.message); return NextResponse.json({ error: "Order not found" }, { status: 404 }); }
  return NextResponse.json({ ok: true, order_number: order.order_number, status: order.status });
}
