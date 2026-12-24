import { z } from "zod";

export const ENQUIRY_CATEGORIES = ["business_enquiry", "project_collaboration", "partnership", "general_enquiry", "other"] as const;

const phone = z.string().trim().max(30).regex(/^[0-9+()\-\s]*$/, "Invalid phone number");

export const contactSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: phone.optional(),
  category: z.enum(ENQUIRY_CATEGORIES),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
  turnstileToken: z.string().max(4096).optional(),
});

export const applicationSchema = z.object({
  job_id: z.string().uuid(),
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: phone.optional(),
  cover_note: z.string().trim().max(3000).optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export const addressSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  line1: z.string().trim().min(3).max(200),
  line2: z.string().trim().max(200).optional(),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  postal_code: z.string().trim().regex(/^[1-9][0-9]{5}$/, "Enter a 6-digit PIN code"),
  country: z.literal("IN").default("IN"),
});

// The browser sends only variant ids and quantities. Prices, stock and shipping are decided on the server.
export const checkoutSchema = z.object({
  items: z.array(z.object({ variant_id: z.string().uuid(), quantity: z.number().int().min(1).max(10) })).min(1).max(30),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: phone.optional(),
  address: addressSchema,
  turnstileToken: z.string().max(4096).optional(),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(5).max(64),
  razorpay_payment_id: z.string().min(5).max(64),
  razorpay_signature: z.string().min(20).max(256),
});
