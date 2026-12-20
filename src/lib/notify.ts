import { promises as fs } from "node:fs";
import path from "node:path";
import { Resend } from "resend";
import { site } from "@/content/site";

/**
 * Where enquiries actually go.
 *
 * Every submission does two things:
 *   1. Emails the team inbox, so a human sees it.
 *   2. Appends to `.data/*.jsonl` as a local fallback record.
 *
 * The email is the delivery mechanism; the file is a safety net for local
 * development. On a serverless host the file write is expected to fail or be
 * wiped — that is fine, and it is why the email is the thing that matters.
 *
 * A failed email must NEVER lose a submission or fail the user's request.
 * Callers get `{ delivered }` back and can decide what to tell the user, but
 * this module swallows transport errors and logs them loudly instead.
 */

const FROM = process.env.NOTIFY_FROM || "ThinkSmiths <onboarding@resend.dev>";
/** Internal inbox, not the public contact address. NOTIFY_TO overrides it. */
const TO = process.env.NOTIFY_TO || site.notifyEmail;

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

let client: Resend | null = null;
function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client ??= new Resend(key);
  return client;
}

/** Local fallback record. Never throws — a failed write must not lose the send. */
async function appendLocal(file: string, record: unknown) {
  try {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, file), JSON.stringify(record) + "\n", "utf8");
    return true;
  } catch {
    // Expected on serverless. The email is the real delivery path.
    return false;
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

/** Renders a labelled table so the email is readable without hunting through JSON. */
function renderRows(fields: { label: string; value: unknown }[]) {
  return fields
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:8px 14px 8px 0;vertical-align:top;color:#5f6b5c;font-size:13px;white-space:nowrap">${escapeHtml(label)}</td>
          <td style="padding:8px 0;vertical-align:top;color:#13151c;font-size:14px">${escapeHtml(formatValue(value))}</td>
        </tr>`,
    )
    .join("");
}

function wrap(title: string, subtitle: string, rowsHtml: string, replyTo?: string) {
  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f6f8f5;font-family:Inter,-apple-system,Segoe UI,sans-serif">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dfe6db;border-radius:16px;overflow:hidden">
    <div style="padding:20px 24px;border-bottom:1px solid #dfe6db;background:#f0f7ef">
      <div style="font-size:11px;letter-spacing:0.13em;text-transform:uppercase;font-weight:700;color:#1e7d36">ThinkSmiths</div>
      <h1 style="margin:8px 0 0;font-size:20px;color:#13151c">${escapeHtml(title)}</h1>
      <p style="margin:6px 0 0;font-size:14px;color:#4e5a4b">${escapeHtml(subtitle)}</p>
    </div>
    <div style="padding:20px 24px">
      <table style="width:100%;border-collapse:collapse">${rowsHtml}</table>
    </div>
    ${
      replyTo
        ? `<div style="padding:16px 24px;border-top:1px solid #dfe6db;background:#f6f8f5;font-size:13px;color:#4e5a4b">
             Reply directly to this email to respond to <strong style="color:#13151c">${escapeHtml(replyTo)}</strong>.
           </div>`
        : ""
    }
  </div>
</body></html>`;
}

type NotifyResult = { delivered: boolean; stored: boolean };

async function send({
  subject,
  html,
  replyTo,
}: {
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const resend = getResend();
  if (!resend) {
    console.warn(
      `[notify] RESEND_API_KEY is not set — "${subject}" was NOT emailed. Saved to .data/ only.`,
    );
    return false;
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      subject,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    if (error) {
      console.error("[notify] Resend rejected the send", error);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[notify] email transport failed", error);
    return false;
  }
}

/* ==========================================================================
   Get Involved enquiries
   ========================================================================== */

export async function notifyEnquiry({
  audienceKey,
  audienceTitle,
  fields,
  values,
}: {
  audienceKey: string;
  audienceTitle: string;
  /** Field definitions, so the email uses human labels not field names. */
  fields: { name: string; label: string }[];
  values: Record<string, unknown>;
}): Promise<NotifyResult> {
  const record = { audience: audienceKey, values, submittedAt: new Date().toISOString() };
  const stored = await appendLocal("submissions.jsonl", record);

  const rows = fields
    .filter((f) => values[f.name] !== undefined)
    .map((f) => ({ label: f.label, value: values[f.name] }));

  const name = String(values.name ?? values.studentName ?? "Someone");
  const email = typeof values.email === "string" ? values.email : undefined;

  const delivered = await send({
    subject: `[${audienceTitle}] ${name}${values.city ? ` — ${values.city}` : ""}`,
    html: wrap(
      `New ${audienceTitle.toLowerCase()} enquiry`,
      `Submitted via the Get Involved form on ${site.url}`,
      renderRows(rows),
      email,
    ),
    replyTo: email,
  });

  return { delivered, stored };
}

/* ==========================================================================
   Lab project submissions
   ========================================================================== */

export async function notifyLabSubmission(record: {
  projectSlug: string;
  projectTitle: string;
  studentName: string;
  email: string;
  school?: string;
  grade?: string;
  notes: string;
  whatWentWrong?: string;
}): Promise<NotifyResult> {
  const stored = await appendLocal("submissions-lab.jsonl", {
    ...record,
    submittedAt: new Date().toISOString(),
  });

  const delivered = await send({
    subject: `[Lab] ${record.studentName} submitted ${record.projectTitle}`,
    html: wrap(
      "New Lab project submission",
      `${record.projectTitle} — needs a mentor to review it`,
      renderRows([
        { label: "Student", value: record.studentName },
        { label: "Email", value: record.email },
        { label: "School", value: record.school },
        { label: "Class", value: record.grade },
        { label: "Project", value: record.projectTitle },
        { label: "What they built", value: record.notes },
        { label: "What went wrong", value: record.whatWentWrong },
      ]),
      record.email,
    ),
    replyTo: record.email,
  });

  return { delivered, stored };
}

/* ==========================================================================
   Donations
   ========================================================================== */

export async function notifyDonation(record: {
  paymentId: string;
  orderId: string;
  amountPaise: number;
  currency: string;
  method?: string;
  notes?: Record<string, unknown> | null;
}): Promise<NotifyResult> {
  const stored = await appendLocal("donations.jsonl", {
    ...record,
    verifiedAt: new Date().toISOString(),
  });

  const rupees = (record.amountPaise / 100).toLocaleString("en-IN");
  const donorEmail =
    record.notes && typeof record.notes.email === "string" ? record.notes.email : undefined;

  const delivered = await send({
    subject: `[Donation] ₹${rupees} received`,
    html: wrap(
      `₹${rupees} received`,
      "Payment verified against Razorpay",
      renderRows([
        { label: "Amount", value: `₹${rupees} ${record.currency}` },
        { label: "Donor", value: record.notes?.name },
        { label: "Email", value: donorEmail },
        { label: "Phone", value: record.notes?.phone },
        { label: "Message", value: record.notes?.note },
        { label: "Method", value: record.method },
        { label: "Payment ID", value: record.paymentId },
        { label: "Order ID", value: record.orderId },
      ]),
    ),
  });

  return { delivered, stored };
}
