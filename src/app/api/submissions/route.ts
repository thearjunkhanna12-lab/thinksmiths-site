import { NextResponse } from "next/server";
import { getLabProject } from "@/content/lab/projects";
import { notifyLabSubmission } from "@/lib/notify";

/**
 * Project submissions from students.
 *
 * Submissions are emailed to the mentor inbox by `lib/notify`, with a local
 * .data/ fallback record.
 *
 * Privacy note: this deliberately collects the minimum. No address, no phone,
 * no photo upload yet. If you add file uploads later, put them behind a signed
 * URL and do not make them publicly listable — these are minors.
 */

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 4;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many submissions. Please wait a minute." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const projectSlug = String(body.projectSlug ?? "");
  const project = getLabProject(projectSlug);
  if (!project) {
    return NextResponse.json({ error: "Unknown project." }, { status: 400 });
  }
  if (!project.acceptsSubmissions) {
    return NextResponse.json(
      { error: "This project is not accepting submissions." },
      { status: 400 },
    );
  }

  const str = (key: string, max: number) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

  const studentName = str("studentName", 120);
  const email = str("email", 200);
  const notes = str("notes", 4000);

  if (!studentName) {
    return NextResponse.json({ error: "Please tell us your name." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }
  if (notes.length < 20) {
    return NextResponse.json(
      { error: "Tell us a bit more about what you built." },
      { status: 422 },
    );
  }

  const { delivered, stored } = await notifyLabSubmission({
    projectSlug,
    projectTitle: project.title,
    studentName,
    email,
    school: str("school", 200),
    grade: str("grade", 40),
    notes,
    whatWentWrong: str("whatWentWrong", 4000),
  });

  if (!delivered && !stored) {
    console.error("[submissions] not delivered or stored", { projectSlug });
    return NextResponse.json(
      { error: "We could not save that. Please try again shortly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
