import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase/admin";
import { verifyWebhookSignature } from "@/lib/razorpay";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const raw = await req.text(); // the signature is computed over the exact raw body
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!signature || !verifyWebhookSignature(raw, signature)) return new NextResponse("Invalid signature", { status: 400 });

  let event: any;
  try { event = JSON.parse(raw); } catch { return new NextResponse("Bad payload", { status: 400 }); }
  const eventId = req.headers.get("x-razorpay-event-id") ?? `${event.event}:${event.payload?.payment?.entity?.id ?? event.created_at}`;

  const sb = admin();
  // Idempotency: each event is processed once.
  const { error: dup } = await sb.from("payment_events").insert({ event_id: eventId, event_type: event.event, payload: event });
  if (dup) return NextResponse.json({ ok: true, duplicate: true });

  const pay = event.payload?.payment?.entity;
  const orderId: string | undefined = pay?.order_id ?? event.payload?.order?.entity?.id;
  if (!orderId) return NextResponse.json({ ok: true });

  switch (event.event) {
    case "payment.captured":
    case "order.paid":
      await sb.rpc("mark_order_paid", { p_rzp_order: orderId, p_payment: pay?.id ?? "" });
      break;
    case "payment.failed":
      // The order stays pending so the customer can retry; stock is released by expire_pending_orders().
      await sb.from("orders").update({ payment_status: "failed" }).eq("razorpay_order_id", orderId).eq("status", "pending");
      break;
    case "refund.processed":
      await sb.from("orders").update({ payment_status: "refunded", status: "refunded" }).eq("razorpay_order_id", orderId);
      break;
  }
  return NextResponse.json({ ok: true });
}
