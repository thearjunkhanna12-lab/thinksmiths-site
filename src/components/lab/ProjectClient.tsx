"use client";

import { useState } from "react";
import { ContentBlocks } from "./ContentBlocks";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useProgress } from "@/lib/progress";
import { formatMinutes } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { LabProject } from "@/content/types";

/* ==========================================================================
   Build steps with per-step completion, persisted locally.
   ========================================================================== */

export function ProjectSteps({ project }: { project: LabProject }) {
  const { get, toggleStep, loaded } = useProgress();
  const record = get(project.slug);
  const done = new Set(record?.completedSteps ?? []);
  const completedCount = project.steps.filter((s) => done.has(s.id)).length;
  const percent = Math.round((completedCount / project.steps.length) * 100);

  return (
    <div>
      {/* Progress bar */}
      <div className="surface-card sticky top-20 z-30 mb-6 rounded-xl px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-label text-ink-400">Build progress</span>
          <span className="text-sm font-semibold text-brand-700 tnum">
            {loaded ? `${completedCount} / ${project.steps.length}` : "—"}
          </span>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-800"
          role="progressbar"
          aria-valuenow={loaded ? percent : 0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Build progress"
        >
          <div
            className="h-full rounded-full bg-brand-500 transition-[width] duration-500 ease-out-expo"
            style={{ width: `${loaded ? percent : 0}%` }}
          />
        </div>
      </div>

      <ol className="flex flex-col gap-5">
        {project.steps.map((step, i) => {
          const complete = done.has(step.id);
          return (
            <li
              key={step.id}
              id={`step-${step.id}`}
              className={cn(
                "surface-card scroll-mt-40 rounded-2xl p-7 transition-colors md:p-9",
                complete && "border-brand-500/35",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold transition-colors",
                      complete
                        ? "bg-brand-700 text-white"
                        : "bg-ink-900 text-ink-300 ring-1 ring-ink-700",
                    )}
                  >
                    {complete ? <Icon name="check" className="size-4" strokeWidth={3} /> : i + 1}
                  </span>
                  {step.minutes && (
                    <span className="text-label text-ink-500">{formatMinutes(step.minutes)}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleStep(project.slug, step.id)}
                  aria-pressed={complete}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                    complete
                      ? "border-brand-500/40 bg-brand-500/12 text-brand-700"
                      : "border-ink-700 text-ink-400 hover:border-ink-600 hover:text-ink-100",
                  )}
                >
                  <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                  {complete ? "Done" : "Mark done"}
                </button>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-ink-50">{step.title}</h3>

              {step.safetyNote && (
                <p className="mt-4 flex gap-3 rounded-xl border border-signal-rose/30 bg-signal-rose/10 p-4 text-sm leading-relaxed text-ink-200">
                  <Icon
                    name="shield-alert"
                    className="mt-0.5 size-4.5 shrink-0 text-signal-rose"
                  />
                  {step.safetyNote}
                </p>
              )}

              <ContentBlocks blocks={step.blocks} className="mt-6" />
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ==========================================================================
   Mark the whole project started / complete.
   ========================================================================== */

export function ProjectStatusControl({ project }: { project: LabProject }) {
  const { get, set, loaded } = useProgress();
  const state = get(project.slug)?.state ?? "not-started";

  if (!loaded) {
    return <div className="h-11 animate-pulse rounded-xl bg-ink-900" />;
  }

  if (state === "completed") {
    return (
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-2 rounded-xl border border-brand-500/30 bg-brand-500/10 px-4 py-3 text-sm font-medium text-brand-700">
          <Icon name="check" className="size-4.5" strokeWidth={2.5} />
          You completed this project
        </p>
        <Button variant="ghost" size="sm" onClick={() => set(project.slug, "project", "in-progress")}>
          Mark as still in progress
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {state === "not-started" ? (
        <Button className="w-full" onClick={() => set(project.slug, "project", "in-progress")}>
          Start this project
        </Button>
      ) : (
        <Button className="w-full" onClick={() => set(project.slug, "project", "completed")}>
          Mark as complete
        </Button>
      )}
      {state === "in-progress" && (
        <p className="text-center text-xs text-ink-500">In progress — saved on this device</p>
      )}
    </div>
  );
}

/* ==========================================================================
   Submission form.
   ========================================================================== */

export function SubmissionForm({ project }: { project: LabProject }) {
  const [values, setValues] = useState({
    studentName: "",
    email: "",
    school: "",
    grade: "",
    notes: "",
    whatWentWrong: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!values.studentName.trim()) return setError("Please tell us your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      return setError("Please enter a valid email so we can send feedback.");
    }
    if (values.notes.trim().length < 20) {
      return setError("Tell us a bit more about what you built — at least a sentence or two.");
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectSlug: project.slug, ...values }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="surface-card flex flex-col items-center gap-4 rounded-2xl p-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/30">
          <Icon name="check" className="size-7" strokeWidth={2.5} />
        </span>
        <h3 className="font-display text-xl font-bold text-ink-50">Submission received</h3>
        <p className="max-w-md text-sm leading-relaxed text-ink-300">
          A mentor will look at it and reply to {values.email}. We usually take about a week, and
          we do read the &ldquo;what went wrong&rdquo; part first.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25";

  return (
    <form onSubmit={onSubmit} noValidate className="surface-card rounded-2xl p-7 md:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sub-name" className="mb-2 block text-sm font-medium text-ink-200">
            Your name <span className="text-brand-700">*</span>
          </label>
          <input id="sub-name" value={values.studentName} onChange={update("studentName")} className={inputClass} />
        </div>
        <div>
          <label htmlFor="sub-email" className="mb-2 block text-sm font-medium text-ink-200">
            Email <span className="text-brand-700">*</span>
          </label>
          <input id="sub-email" type="email" value={values.email} onChange={update("email")} placeholder="For feedback" className={inputClass} />
        </div>
        <div>
          <label htmlFor="sub-school" className="mb-2 block text-sm font-medium text-ink-200">
            School
          </label>
          <input id="sub-school" value={values.school} onChange={update("school")} className={inputClass} />
        </div>
        <div>
          <label htmlFor="sub-grade" className="mb-2 block text-sm font-medium text-ink-200">
            Class / grade
          </label>
          <input id="sub-grade" value={values.grade} onChange={update("grade")} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sub-notes" className="mb-2 block text-sm font-medium text-ink-200">
            What did you build? <span className="text-brand-700">*</span>
          </label>
          <textarea
            id="sub-notes"
            rows={4}
            value={values.notes}
            onChange={update("notes")}
            placeholder="Describe it in your own words — what you made, what you measured, what surprised you."
            className={cn(inputClass, "resize-y")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sub-wrong" className="mb-2 block text-sm font-medium text-ink-200">
            What went wrong?
          </label>
          <textarea
            id="sub-wrong"
            rows={3}
            value={values.whatWentWrong}
            onChange={update("whatWentWrong")}
            placeholder="This is the part mentors find most useful. Be honest — nothing works first time."
            className={cn(inputClass, "resize-y")}
          />
        </div>
      </div>

      <p className="mt-5 flex gap-2.5 rounded-xl border border-ink-800 bg-ink-1000/60 p-4 text-xs leading-relaxed text-ink-400">
        <Icon name="info" className="mt-0.5 size-4 shrink-0" />
        We only use your email to send feedback on this submission. If you are under 18, please
        check with a parent or teacher before submitting. Do not include your home address or
        phone number.
      </p>

      {error && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-signal-rose/30 bg-signal-rose/10 p-4 text-sm text-signal-rose">
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} />
          {error}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "sending"}
        className="mt-6 w-full"
        iconRight={status === "sending" ? undefined : "send"}
      >
        {status === "sending" ? "Sending…" : "Submit your build"}
      </Button>
    </form>
  );
}
