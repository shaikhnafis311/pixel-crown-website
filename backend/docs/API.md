# API reference

All routes are Next.js route handlers. Money is always in **paise** (INR x 100). Errors are `{ "error": "message" }`.

## Public
| Method | Route | Purpose |
|---|---|---|
| POST | /api/contact | Contact form. Honeypot field `website` must be empty. 5 per hour per visitor. |
| POST | /api/careers/apply | Multipart form with `resume` (PDF/DOC/DOCX, 5 MB). 3 per hour per visitor. |
| GET | /api/shop/products | Published products with variants (`in_stock` flag only) and images. |
| POST | /api/checkout | Creates the order and the Razorpay payment order. Body below. |
| POST | /api/payments/verify | Verifies the Razorpay signature, marks the order paid. |
| POST | /api/webhooks/razorpay | Razorpay to server. Signature-checked, idempotent. |

### POST /api/checkout
    {
      "items": [{ "variant_id": "uuid", "quantity": 1 }],
      "email": "a@b.com", "phone": "optional",
      "address": { "full_name": "", "line1": "", "line2": "", "city": "", "state": "", "postal_code": "400071", "country": "IN" }
    }
Returns `{ order_number, razorpay_order_id, amount, currency, key_id }`. Prices, stock and shipping are taken from the database; the browser cannot change them.
Status codes: 409 item unavailable or out of stock, 429 too many attempts, **503 payments not configured** (no order is created, nothing is faked).

### POST /api/payments/verify
    { "razorpay_order_id": "", "razorpay_payment_id": "", "razorpay_signature": "" }
Returns `{ ok: true, order_number, status }` only if the signature is valid.

## Signed-in customer
| Method | Route | Purpose |
|---|---|---|
| GET | /api/orders | Own order history. |
| GET / POST | /api/wishlist | List, or toggle `{ product_id }`. |

## Staff only (signed in, row in `profiles`)
| Method | Route | Purpose |
|---|---|---|
| PATCH | /api/admin/orders/[id] | `{ status: processing / shipped / delivered / cancelled }`. Allowed moves only; cancelling a pending order restores stock. |
| PATCH | /api/admin/variants/[id] | `{ stock?, price_override_paise?, is_active? }` |
| POST | /api/admin/uploads/sign | `{ bucket, contentType, size }` returns a one-time signed upload URL. |
| GET | /api/admin/resumes/[id] | 60-second signed download link for a resume. |

Everything else in the admin (create/edit products, projects, team, services, site content, enquiries, job listings) is done by the dashboard talking to Supabase directly as the signed-in staff member. Row Level Security is the enforcement, not the UI.

## Order lifecycle
`pending` (stock held) -> `paid` -> `processing` -> `shipped` -> `delivered`
Unpaid orders are cancelled and their stock released by `expire_pending_orders()` (default 30 minutes). Schedule it with pg_cron, e.g.:
`select cron.schedule('expire-orders', '*/10 * * * *', 'select public.expire_pending_orders(30)');`
