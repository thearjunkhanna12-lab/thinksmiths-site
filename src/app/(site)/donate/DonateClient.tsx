"use client";

import { useCallback, useState } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/format";
import { site } from "@/content/site";

const PRESETS = [250, 500, 1000, 2500, 5000];
const MIN = 50;

type Status = "idle" | "creating" | "checkout" | "verifying" | "success" | "failed";

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function DonateClient({ configured }: { configured: boolean }) {
  const [amount, setAmount] = useState<number>(500);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [anonymous, setAnonymous] = useState(false);

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);

  const effectiveAmount = custom ? Number(custom) : amount;

  const reset = () => {
    setStatus("idle");
    setError(null);
    setPaymentId(null);
  };

  const verify = useCallback(async (response: RazorpayResponse) => {
    setStatus("verifying");
    try {
      const result = await fetch("/api/razorpay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(response),
      });
      const data = await result.json();

      if (!result.ok || !data.verified) {
        setError(data.error ?? "We could not verify the payment.");
        setPaymentId(response.razorpay_payment_id);
        setStatus("failed");
        return;
      }

      setPaymentId(data.paymentId);
      setStatus("success");
    } catch {
      setError(
        "Your payment may have gone through, but we lost the connection before confirming. Please email us with your payment ID.",
      );
      setPaymentId(response.razorpay_payment_id);
      setStatus("failed");
    }
  }, []);

  async function onDonate(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!Number.isInteger(effectiveAmount) || effectiveAmount < MIN) {
      setError(`Please enter a whole amount of at least ₹${MIN}.`);
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name so we know who to thank.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address so we can confirm your contribution.");
      return;
    }
    if (!scriptReady || !window.Razorpay) {
      setError("The payment window is still loading. Give it a second and try again.");
      return;
    }

    setStatus("creating");
    try {
      const orderResponse = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          name: anonymous ? "Anonymous donor" : name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          note: note.trim(),
        }),
      });
      const order = await orderResponse.json();

      if (!orderResponse.ok) {
        setError(order.error ?? "We could not start the payment.");
        setStatus("idle");
        return;
      }

      setStatus("checkout");

      const checkout = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: site.name,
        description: "Supporting hands-on engineering for students",
        prefill: {
          name: anonymous ? "" : name.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },
        theme: { color: "#1e7d36" }, // circuit green, matching the site
        handler: (response: RazorpayResponse) => void verify(response),
        modal: {
          ondismiss: () => {
            setStatus("idle");
            setError("Payment window closed. Nothing was charged.");
          },
        },
      });

      checkout.open();
    } catch {
      setError("Something went wrong starting the payment. Please try again.");
      setStatus("idle");
    }
  }

  /* --- Not configured -------------------------------------------------- */
  if (!configured) {
    return (
      <div className="surface-card rounded-2xl border-signal-amber/30 bg-signal-amber/8 p-8 md:p-10">
        <Icon name="lock" className="size-7 text-signal-amber" />
        <h2 className="mt-5 font-display text-xl font-bold text-ink-50">
          Online donations are not open yet
        </h2>
        <p className="mt-3 leading-relaxed text-ink-200">
          Email us and we will tell you how you can help for now.
        </p>
        <ButtonLink href={`mailto:${site.email}`} className="mt-6" iconLeft="mail">
          Email us about donating
        </ButtonLink>
      </div>
    );
  }

  /* --- Success ---------------------------------------------------------- */
  if (status === "success") {
    return (
      <div className="surface-card flex flex-col items-center gap-5 rounded-2xl p-10 text-center md:p-14">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/30">
          <Icon name="check" className="size-8" strokeWidth={2.5} />
        </span>
        <h2 className="font-display text-2xl font-bold text-ink-50 md:text-3xl">
          Thank you — that went through
        </h2>
        {/*
          Deliberately does NOT promise a receipt email. We only notify the
          team; nothing is currently sent to the donor. Razorpay may send its
          own payment confirmation depending on your dashboard settings.
          If you add donor receipts later (needs a verified sending domain),
          update this copy to match.
        */}
        <p className="max-w-md leading-relaxed text-ink-300">
          {formatInr(effectiveAmount)} received, and your payment is confirmed. We have your
          details at <span className="text-ink-100">{email}</span> and will be in touch.
        </p>
        {paymentId && (
          <p className="text-xs text-ink-500">
            Payment ID:{" "}
            <span className="font-mono text-ink-300">{paymentId}</span> — keep this for your
            records.
          </p>
        )}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/impact" variant="outline">
            See where it goes
          </ButtonLink>
          <Button variant="ghost" onClick={reset}>
            Give again
          </Button>
        </div>
      </div>
    );
  }

  /* --- Failure ---------------------------------------------------------- */
  if (status === "failed") {
    return (
      <div className="surface-card flex flex-col items-center gap-5 rounded-2xl border-signal-rose/30 p-10 text-center md:p-14">
        <span className="flex size-16 items-center justify-center rounded-full bg-signal-rose/15 text-signal-rose ring-1 ring-signal-rose/30">
          <Icon name="x" className="size-8" strokeWidth={2.5} />
        </span>
        <h2 className="font-display text-2xl font-bold text-ink-50 md:text-3xl">
          That did not complete
        </h2>
        <p className="max-w-md leading-relaxed text-ink-300">{error}</p>
        {paymentId && (
          <p className="rounded-xl border border-ink-700 bg-ink-950 p-4 text-xs text-ink-300">
            Quote this payment ID if you contact us:{" "}
            <span className="font-mono text-ink-100">{paymentId}</span>
          </p>
        )}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href={`mailto:${site.email}`} variant="outline" iconLeft="mail">
            Email us
          </ButtonLink>
        </div>
      </div>
    );
  }

  /* --- Form ------------------------------------------------------------- */
  const busy = status === "creating" || status === "checkout" || status === "verifying";
  const busyLabel =
    status === "creating"
      ? "Starting…"
      : status === "checkout"
        ? "Waiting for payment…"
        : status === "verifying"
          ? "Confirming…"
          : null;

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
        onLoad={() => setScriptReady(true)}
        onError={() =>
          setError("Could not load the payment window. Check your connection and reload.")
        }
      />

      <form onSubmit={onDonate} noValidate className="surface-card rounded-2xl p-7 md:p-9">
        {/* Amount */}
        <fieldset>
          <legend className="text-label text-ink-400">Choose an amount</legend>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {PRESETS.map((preset) => {
              const active = !custom && amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(preset);
                    setCustom("");
                  }}
                  aria-pressed={active}
                  className={cn(
                    "rounded-xl border px-4 py-3.5 font-display text-lg font-bold transition-colors tnum",
                    active
                      ? "border-brand-500/60 bg-brand-500/15 text-brand-800"
                      : "border-ink-700 bg-ink-950 text-ink-200 hover:border-ink-600 hover:text-ink-50",
                  )}
                >
                  ₹{preset.toLocaleString("en-IN")}
                </button>
              );
            })}

            <div
              className={cn(
                "flex items-center gap-1 rounded-xl border bg-ink-950 px-3 transition-colors",
                custom ? "border-brand-500/60 bg-brand-500/10" : "border-ink-700",
              )}
            >
              <span className="font-display text-lg font-bold text-ink-400">₹</span>
              <input
                type="number"
                inputMode="numeric"
                min={MIN}
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Other"
                aria-label="Custom amount in rupees"
                className="w-full bg-transparent py-3.5 font-display text-lg font-bold text-ink-50 placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-ink-500 focus:outline-none tnum"
              />
            </div>
          </div>

        </fieldset>

        {/* Donor details */}
        <fieldset className="mt-8 border-t border-ink-800 pt-8">
          <legend className="text-label text-ink-400">Your details</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="donor-name" className="mb-2 block text-sm font-medium text-ink-200">
                Full name <span className="text-brand-700">*</span>
              </label>
              <input
                id="donor-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25"
              />
            </div>
            <div>
              <label htmlFor="donor-email" className="mb-2 block text-sm font-medium text-ink-200">
                Email <span className="text-brand-700">*</span>
              </label>
              <input
                id="donor-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="So we can thank you properly"
                className="w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25"
              />
            </div>
            <div>
              <label htmlFor="donor-phone" className="mb-2 block text-sm font-medium text-ink-200">
                Phone
              </label>
              <input
                id="donor-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25"
              />
            </div>
            <div>
              <label htmlFor="donor-note" className="mb-2 block text-sm font-medium text-ink-200">
                Message
              </label>
              <input
                id="donor-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional — anything you want us to know"
                className="w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25"
              />
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="mt-0.5 size-4.5 shrink-0 cursor-pointer rounded border-ink-600 bg-ink-950 accent-brand-500"
            />
            <span className="text-sm leading-relaxed text-ink-300">
              Keep my contribution anonymous — do not name me publicly.
            </span>
          </label>
        </fieldset>

        {error && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-xl border border-signal-rose/30 bg-signal-rose/10 p-4 text-sm text-signal-rose"
          >
            <Icon name="alert" className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} />
            {error}
          </p>
        )}

        <div className="mt-8 border-t border-ink-800 pt-6">
          <Button
            type="submit"
            size="lg"
            disabled={busy}
            className="w-full"
            iconRight={busy ? undefined : "arrow-right"}
          >
            {busyLabel ?? `Give ${formatInr(effectiveAmount || 0)}`}
          </Button>

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-500">
            <Icon name="lock" className="size-3.5" />
            Payments are processed by Razorpay. We never see or store your card details.
          </p>
        </div>
      </form>
    </>
  );
}
