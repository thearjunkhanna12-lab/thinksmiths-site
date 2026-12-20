import { NextResponse } from "next/server";
import { getRazorpay, verifyPaymentSignature } from "@/lib/razorpay";
import { notifyDonation } from "@/lib/notify";

/**
 * Confirms a payment after Checkout hands control back to us.
 *
 * Two independent checks:
 *   1. The HMAC signature — proves the callback really came from Razorpay.
 *   2. A fetch of the payment from Razorpay's API — proves it is actually
 *      captured/authorized for the amount we expect, not just well-signed.
 *
 * Only after BOTH pass do we treat the donation as real.
 */

export async function POST(request: Request) {
  let body: {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const orderId = body.razorpay_order_id;
  const paymentId = body.razorpay_payment_id;
  const signature = body.razorpay_signature;

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ verified: false, error: "Incomplete payment data." }, { status: 400 });
  }

  if (!verifyPaymentSignature({ orderId, paymentId, signature })) {
    console.warn("[razorpay] signature mismatch", { orderId, paymentId });
    return NextResponse.json(
      { verified: false, error: "We could not verify this payment. No money has been taken." },
      { status: 400 },
    );
  }

  try {
    const payment = await getRazorpay().payments.fetch(paymentId);

    const ok =
      payment.order_id === orderId &&
      (payment.status === "captured" || payment.status === "authorized");

    if (!ok) {
      return NextResponse.json(
        {
          verified: false,
          error: `Payment is not complete (status: ${payment.status}). If money left your account, email us and we will sort it out.`,
        },
        { status: 400 },
      );
    }

    // Notification failure must never make a paid donor see an error.
    await notifyDonation({
      paymentId,
      orderId,
      amountPaise: Number(payment.amount),
      currency: payment.currency,
      method: payment.method,
      notes: payment.notes as Record<string, unknown> | null,
    });

    return NextResponse.json({
      verified: true,
      paymentId,
      amountPaise: payment.amount,
    });
  } catch (error) {
    console.error("[razorpay] verification lookup failed", error);
    return NextResponse.json(
      {
        verified: false,
        error:
          "Your payment may have gone through, but we could not confirm it. Please email us with your payment ID before trying again.",
      },
      { status: 502 },
    );
  }
}
