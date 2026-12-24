# Pixel Crown Studios - Backend (Supabase + Next.js)

Covers the whole website: content, projects, team, enquiries, careers **and the shop (products, stock, orders, Razorpay payments)**. See docs/API.md and docs/frontend-connect.md.

Database, security policies, storage rules and server API for the website brief.
This is a backend module: drop `src/` into the Next.js app (App Router, TypeScript).

## What is included (shop, added in migrations 4 and 5)
- supabase/migrations/..._shop.sql: products, product_variants (colour / size / phone model, with stock), product_images, wishlists, addresses, orders, order_items, payment_events. Atomic `create_order` (server-side prices, stock locking, shipping), `cancel_order`, `mark_order_paid`, `expire_pending_orders`
- supabase/migrations/..._shop_rls.sql: Row Level Security for all shop tables and the `product-images` bucket. Customers see only their own orders; only staff manage products and orders
- supabase/seed_shop_dev.sql: **development only** sample catalogue, sample prices, sample stock and shipping rule
- POST /api/checkout, /api/payments/verify, /api/webhooks/razorpay: Razorpay payments with signature verification and idempotent webhooks. Returns 503 when keys are missing, never a fake success
- GET /api/shop/products, GET /api/orders, /api/wishlist, and staff routes for orders, stock and image uploads

## What is included (content and forms)
- supabase/migrations/001_schema.sql: all 10 tables from the brief, enums, foreign keys, indexes, timestamps, validation checks, DB-backed rate limiter
- supabase/migrations/002_rls.sql: Row Level Security on every table, `is_staff()` / `is_admin()` helpers
- supabase/migrations/003_storage.sql: buckets `project-media`, `team-photos` (public) and `resumes` (private), with size and type limits
- supabase/seed.sql: services, vision/mission, the three leadership profiles, Celestial Chess (no invented stats)
- POST /api/contact: validation, honeypot, rate limit, optional Turnstile, saves enquiry, emails admin
- POST /api/careers/apply: same protections plus resume upload (5 MB, PDF/DOC/DOCX, checked by file signature)
- GET /api/admin/resumes/[id]: staff-only, 60 second signed download link
- middleware.ts + lib/auth.ts + dashboard layout: session refresh and server-side staff check
- lib/stats.ts: dashboard counts (total/published/draft projects, enquiries, new enquiries, applications)

## Setup
1. Create a Supabase project. In Auth settings, **disable public sign-ups**.
2. Run the migrations in order (`supabase db push`, or paste each file into the SQL editor), then `seed.sql`. For a test store also run `seed_shop_dev.sql` (sample data: replace before launch).
3. Create your admin user in Supabase Auth, then make them staff:
   `insert into profiles (id, full_name, role) values ('<auth user uuid>', 'Your Name', 'admin');`
4. `cp .env.example .env.local` and fill it in. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only.
5. `npm install && npm run dev`

## Connecting the existing contact form
Send JSON to the API. Category values must be: business_enquiry, project_collaboration, partnership, general_enquiry, other.

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, email, phone, category, subject, message, website: "" }),
    });
    // 200 {ok:true} | 422 {fields} | 429 too many requests

Add a hidden input named `website` to the form (the honeypot). Real users leave it empty.

## Security model
- Public visitors cannot read or write enquiries, applications or resumes directly. Those inserts only happen in the server routes after validation.
- Admin pages are protected three ways: middleware, `requireStaff()` on the server, and RLS in the database. Hiding buttons is never relied on.
- Only `admin` can delete enquiries and applications or manage staff; `editor` can manage content.
- IPs are stored as salted hashes. Resumes are in a private bucket.

## Not included yet
- Admin login page and dashboard screens (the APIs and security rules they need are here)
- Customer sign-up / login pages, Content-Security-Policy header, automated tests, backups (enable Supabase backups on your plan)
- Shipping carrier integration, tax invoices, refunds from inside the dashboard (refund in the Razorpay dashboard; the webhook updates the order)

## Testing status
This code has not been run against a live Supabase project or a Razorpay account. It was only syntax and type checked with library stand-ins. Test the migrations and the payment flow on a development project with Razorpay **test keys** before going live.
