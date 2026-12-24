import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase/admin";
import { supabaseServer } from "@/lib/supabase/server";
import { checkoutSchema } from "@/lib/validation";
import { allowed, clientIp, hashIp, verifyTurnstile } from "@/lib/security";
import { createRazorpayOrder, razorpayConfigured } from "@/lib/razorpay";

export const runtime = "nodejs";

const ERRORS: Record<string, [number, string]> = {
  empty_cart: [400, "Your cart is empty."],
  too_many_items: [400, "Too many items in the cart."],
  bad_quantity: [400, "Invalid quantity."],
  unavailable: [409, "An item in your cart is no longer available."],
  insufficient_stock: [409, "Not enough stock for an item in your cart."],
};

export async function POST(req: Request) {
  // Never pretend an order was placed when payments are not configured.
  if (!razorpayConfigured()) return NextResponse.json({ error: "Checkout is not available yet: payments are not configured." }, { status: 503 });
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return NextResponse.json({ error: "Payload too large" }, { status: 413 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const ip = clientIp(req);
  const ipHash = hashIp(ip);
  if (!(await allowed(`checkout:${ipHash}`, 10, 3600))) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Validation failed", fields: parsed.error.flatten() }, { status: 422 });
  const { items, email, phone, address, turnstileToken } = parsed.data;
  if (!(await verifyTurnstile(turnstileToken, ip))) return NextResponse.json({ error: "Spam check failed" }, { status: 400 });

  // Optional: link the order to the signed-in customer so it shows in their order history.
  const { data: { user } } = await (await supabaseServer()).auth.getUser();

  const sb = admin();
  const { data: order, error } = await sb.rpc("create_order", {
    p_email: email, p_phone: phone || null, p_address: address, p_items: items, p_user: user?.id ?? null,
  });
  if (error) {
    const key = Object.keys(ERRORS).find((k) => error.message.includes(k));
    if (key) return NextResponse.json({ error: ERRORS[key][1] }, { status: ERRORS[key][0] });
    console.error("create_order failed", error.message);
    return NextResponse.json({ error: "Could not create your order." }, { status: 500 });
  }

  try {
    const rzp = await createRazorpayOrder(Number(order.total_paise), order.order_number, { order_id: order.id });
    const { error: upErr } = await sb.from("orders").update({ razorpay_order_id: rzp.id }).eq("id", order.id);
    if (upErr) throw new Error(upErr.message);
    return NextResponse.json({
      order_number: order.order_number, razorpay_order_id: rzp.id, amount: rzp.amount, currency: rzp.currency,
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (e) {
    console.error("payment order failed", e);
    await sb.rpc("cancel_order", { p_order: order.id }); // give the stock back
    return NextResponse.json({ error: "Payment service is unavailable. Please try again." }, { status: 502 });
  }
}
