"use client";

import { useState } from "react";
import { Field } from "./Field";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Audience } from "@/content/types";

type Status = "idle" | "submitting" | "success" | "error";

/** Client-side mirror of the server rules, for immediate feedback only. */
function validate(audience: Audience, values: Record<string, unknown>) {
  const errors: Record<string, string> = {};

  for (const field of audience.fields) {
    const value = values[field.name];

    if (field.required) {
      const empty =
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0) ||
        (field.type === "checkbox" && value !== true);
      if (empty) {
        errors[field.name] =
          field.type === "checkbox" ? "Please confirm to continue." : "This field is required.";
        continue;
      }
    }

    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
      errors[field.name] = "Enter a valid email address.";
    }
    if (field.type === "tel" && value && !/^[\d\s+()-]{7,20}$/.test(String(value))) {
      errors[field.name] = "Enter a valid phone number.";
    }
    if (field.type === "number" && value !== undefined && value !== "") {
      const num = Number(value);
      if (Number.isNaN(num)) errors[field.name] = "Enter a number.";
      else if (field.min !== undefined && num < field.min)
        errors[field.name] = `Must be at least ${field.min}.`;
      else if (field.max !== undefined && num > field.max)
        errors[field.name] = `Must be at most ${field.max}.`;
    }
  }

  return errors;
}

export function AudienceForm({ audience }: { audience: Audience }) {
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const onChange = (name: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setServerError(null);

    const found = validate(audience, values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document
        .querySelector(`[name="${Object.keys(found)[0]}"]`)
        ?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audience: audience.key, values }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="surface-card flex flex-col items-center gap-5 rounded-2xl p-10 text-center md:p-14">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/30">
          <Icon name="check" className="size-7" strokeWidth={2.5} />
        </span>
        <h3 className="font-display text-2xl font-bold text-ink-50">Thanks — that came through</h3>
        <p className="max-w-md leading-relaxed text-ink-300">{audience.responseNote}</p>
        <Button
          variant="outline"
          onClick={() => {
            setValues({});
            setStatus("idle");
          }}
        >
          Submit another response
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="surface-card rounded-2xl p-7 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {audience.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={onChange}
          />
        ))}
      </div>

      {serverError && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-2 rounded-xl border border-signal-rose/30 bg-signal-rose/10 p-4 text-sm text-signal-rose"
        >
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} />
          {serverError}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink-800 pt-6">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          iconRight={status === "submitting" ? undefined : "arrow-right"}
        >
          {status === "submitting" ? "Sending…" : audience.cta}
        </Button>
        <p className="text-xs text-ink-500">{audience.responseNote}</p>
      </div>
    </form>
  );
}
