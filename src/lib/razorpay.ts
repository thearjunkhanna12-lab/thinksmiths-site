import crypto from "node:crypto";
import Razorpay from "razorpay";

/**
 * Server-side Razorpay helpers.
 *
 * This module must never be imported from a client component — it reads
 * RAZORPAY_KEY_SECRET, which must not reach the browser.
 */

export const DONATION_PRESETS_INR = [250, 500, 1000, 2500, 5000] as const;
export const MIN_DONATION_INR = 50;
export const MAX_DONATION_INR = 500_000;

export function isPaymentsConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

let client: Razorpay | null = null;

export function getRazorpay() {
  const key_id = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    throw new Error(
      "Razorpay is not configured. Set NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local",
    );
  }

  client ??= new Razorpay({ key_id, key_secret });
  return client;
}

/**
 * Verifies the signature Razorpay Checkout returns after a payment.
 *
 * This is the security-critical step: without it, anyone could POST a fake
 * "payment succeeded" to our server. The HMAC can only be produced by someone
 * holding the key secret, which is us and Razorpay.
 */
export function verifyPaymentSignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  // Constant-time compare so we do not leak the signature via timing.
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Rupees → paise. Razorpay works entirely in the smallest currency unit. */
export function toPaise(rupees: number) {
  return Math.round(rupees * 100);
}
