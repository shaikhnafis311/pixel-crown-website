import "server-only";
import { createHash } from "crypto";
import { admin } from "./supabase/admin";

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : req.headers.get("x-real-ip") ?? "unknown";
}

// Store a salted hash, never the raw IP.
export function hashIp(ip: string): string {
  return createHash("sha256").update(ip + (process.env.IP_HASH_SALT ?? "")).digest("hex");
}

// true = request allowed. Fails closed if the limiter errors.
export async function allowed(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const { data, error } = await admin().rpc("check_rate_limit", { p_key: key, p_limit: limit, p_window: windowSeconds });
  if (error) { console.error("rate limit error", error.message); return false; }
  return data === true;
}

// Skipped (returns true) when TURNSTILE_SECRET_KEY is not configured.
export async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const json = (await res.json()) as { success?: boolean };
  return json.success === true;
}
