# Connecting the website to this backend

The pages you have now (the HTML prototype) only simulate these features. To make them real, host the site and this backend **on the same domain** (for example the Next.js app serves both), then replace the demo code with the calls below.

Important: the preview hosted on claude.ai cannot call an outside server. These calls only work once the site is on your own domain.

## Contact form
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, email, phone, category, subject, message, website: "" }) });
    const data = await res.json();   // res.ok -> show "sent"; otherwise show data.error
`category` must be one of: business_enquiry, project_collaboration, partnership, general_enquiry, other. Only show a success message when `res.ok` is true.

## Careers form
    const fd = new FormData();
    fd.append("job_id", jobId); fd.append("full_name", name); fd.append("email", email);
    fd.append("resume", fileInput.files[0]); fd.append("website", "");
    const res = await fetch("/api/careers/apply", { method: "POST", body: fd });

## Shop
1. Load products: `GET /api/shop/products`. Show the variant picker (colour, size, phone model) from `product_variants`.
2. The cart stores `{ variant_id, quantity }` only.
3. Checkout:

        const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, email, phone, address }) });
        const o = await r.json();           // 503 means payments are not configured: show "checkout unavailable"
        const rzp = new Razorpay({
          key: o.key_id, order_id: o.razorpay_order_id, amount: o.amount, currency: o.currency,
          name: "Pixel Crown Studios",
          handler: async (resp) => {          // resp has razorpay_order_id, razorpay_payment_id, razorpay_signature
            const v = await fetch("/api/payments/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(resp) });
            if (v.ok) showConfirmation(o.order_number);
          },
        });
        rzp.open();
   Load `https://checkout.razorpay.com/v1/checkout.js` on the checkout page. Card details are entered in Razorpay's window and never reach your server.
4. Set the webhook in the Razorpay dashboard: URL `https://yourdomain.com/api/webhooks/razorpay`, events `payment.captured`, `order.paid`, `payment.failed`, `refund.processed`, and the same secret as `RAZORPAY_WEBHOOK_SECRET`.
5. Order history: `GET /api/orders` for signed-in customers.

## Phone models
Phone case variants carry a `model` value (iPhone 13/14/15/16 in the sample data). Add or remove models by adding or deactivating variants in the admin.
