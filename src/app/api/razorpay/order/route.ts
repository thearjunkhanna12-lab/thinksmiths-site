import { NextResponse } from "next/server";
import {
  getRazorpay,
  isPaymentsConfigured,
  toPaise,
  MIN_DONATION_INR,
  MAX_DONATION_INR,
} from "@/lib/razorpay";

/**
 * Creates a Razorpay order.
 *
 * The amount is validated and set HERE, on the server — never taken on trust
 * from the browser at capture time. Checkout is opened against this order id,
 * so a tampered client cannot pay ₹1 for a ₹5,000 order.
 */

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  if (!isPaymentsConfigured()) {
    return NextResponse.json(
      {
        error:
          "Payments are not configured yet. Add your Razorpay keys to .env.local to enable donations.",
      },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: { amount?: unknown; name?: unknown; email?: unknown; phone?: unknown; note?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || !Number.isInteger(amount)) {
    return NextResponse.json({ error: "Enter a whole rupee amount." }, { status: 400 });
  }
  if (amount < MIN_DONATION_INR) {
    return NextResponse.json(
      { error: `The minimum contribution is ₹${MIN_DONATION_INR}.` },
      { status: 400 },
    );
  }
  if (amount > MAX_DONATION_INR) {
    return NextResponse.json(
      {
        error: `For contributions above ₹${MAX_DONATION_INR.toLocaleString("en-IN")}, please contact us directly so we can arrange it properly.`,
      },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 20) : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 400) : "";

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    const order = await getRazorpay().orders.create({
      amount: toPaise(amount),
      currency: "INR",
      // Max 40 chars, must be unique enough to trace back to this attempt.
      receipt: `ts_${Date.now().toString(36)}`,
      notes: { name, email, phone, note, purpose: "donation" },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("[razorpay] order creation failed", error);
    return NextResponse.json(
      { error: "We could not start the payment. Please try again in a moment." },
      { status: 502 },
    );
  }
}
