import { NextResponse } from "next/server";
import { getAudience } from "@/content/audiences";
import { notifyEnquiry } from "@/lib/notify";

/**
 * Get Involved form endpoint.
 *
 * Validates against the same field definitions the UI renders from, so the
 * server never trusts the client's idea of what is required.
 *
 * Enquiries are emailed to the team inbox by `lib/notify`, with a local
 * .data/ fallback record. See that module for the delivery contract.
 */

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

function validate(audienceKey: string, values: Record<string, unknown>) {
  const audience = getAudience(audienceKey);
  if (!audience) return { error: "Unknown enquiry type." };

  const fieldErrors: Record<string, string> = {};
  const clean: Record<string, unknown> = {};

  for (const field of audience.fields) {
    let value = values[field.name];

    // Normalise: trim strings, coerce numbers, drop unknown select options.
    if (typeof value === "string") value = value.trim();
    if (field.type === "number" && value !== "" && value !== undefined) {
      const num = Number(value);
      if (Number.isNaN(num)) {
        fieldErrors[field.name] = "Enter a number.";
        continue;
      }
      if (field.min !== undefined && num < field.min)
        fieldErrors[field.name] = `Must be at least ${field.min}.`;
      if (field.max !== undefined && num > field.max)
        fieldErrors[field.name] = `Must be at most ${field.max}.`;
      value = num;
    }
    if (field.type === "select" && value) {
      const allowed = field.options?.some((o) => o.value === value);
      if (!allowed) fieldErrors[field.name] = "Select a valid option.";
    }
    if (field.type === "multiselect" && Array.isArray(value)) {
      const allowed = field.options?.map((o) => o.value) ?? [];
      value = (value as string[]).filter((v) => allowed.includes(v));
    }

    const empty =
      value === undefined ||
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0) ||
      (field.type === "checkbox" && value !== true);

    if (field.required && empty) {
      fieldErrors[field.name] =
        field.type === "checkbox" ? "Please confirm to continue." : "This field is required.";
      continue;
    }

    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
      fieldErrors[field.name] = "Enter a valid email address.";
    }
    if (field.type === "tel" && value && !/^[\d\s+()-]{7,20}$/.test(String(value))) {
      fieldErrors[field.name] = "Enter a valid phone number.";
    }
    // Cap free text so a submission cannot be used to dump payloads.
    if (typeof value === "string" && value.length > 4000) {
      fieldErrors[field.name] = "That is too long.";
    }

    if (!empty) clean[field.name] = value;
  }

  return { audience, fieldErrors, clean };
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let body: { audience?: string; values?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.audience || typeof body.values !== "object" || body.values === null) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = validate(body.audience, body.values);
  if ("error" in result && result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const { audience, fieldErrors, clean } = result as {
    audience: NonNullable<ReturnType<typeof getAudience>>;
    fieldErrors: Record<string, string>;
    clean: Record<string, unknown>;
  };

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const { delivered, stored } = await notifyEnquiry({
    audienceKey: audience.key,
    audienceTitle: audience.title,
    fields: audience.fields,
    values: clean,
  });

  // Only a total failure — no email AND no local record — is worth telling the
  // user about, because then their message really is gone.
  if (!delivered && !stored) {
    console.error("[forms] submission not delivered or stored", { audience: audience.key });
    return NextResponse.json(
      { error: "We could not save that. Please email us directly instead." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
