"use client";

import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import type { FormField } from "@/content/types";

const inputBase =
  "w-full rounded-xl border border-ink-700 bg-ink-950 px-4 py-3 text-[0.9375rem] text-ink-50 placeholder:text-ink-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25 disabled:opacity-50";

export function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: FormField;
  value: unknown;
  error?: string;
  onChange: (name: string, value: unknown) => void;
}) {
  const id = `field-${field.name}`;
  const describedBy = [error ? `${id}-error` : null, field.hint ? `${id}-hint` : null]
    .filter(Boolean)
    .join(" ");

  /* --- Checkbox: label sits beside the control ------------------------- */
  if (field.type === "checkbox") {
    return (
      <div className={cn(field.span === 2 ? "sm:col-span-2" : "sm:col-span-2")}>
        <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
          <input
            id={id}
            name={field.name}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(field.name, e.target.checked)}
            aria-describedby={describedBy || undefined}
            aria-invalid={Boolean(error)}
            className="mt-0.5 size-4.5 shrink-0 cursor-pointer rounded border-ink-600 bg-ink-950 accent-brand-500"
          />
          <span className="text-sm leading-relaxed text-ink-300">
            {field.label}
            {field.required && <span className="ml-1 text-brand-700">*</span>}
          </span>
        </label>
        {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
      </div>
    );
  }

  /* --- Multiselect: chip toggles, no native multi-select --------------- */
  if (field.type === "multiselect") {
    const selected = Array.isArray(value) ? (value as string[]) : [];
    const toggle = (option: string) =>
      onChange(
        field.name,
        selected.includes(option)
          ? selected.filter((v) => v !== option)
          : [...selected, option],
      );

    return (
      <fieldset className={cn(field.span === 2 ? "sm:col-span-2" : "")}>
        <legend className="mb-2.5 block text-sm font-medium text-ink-200">
          {field.label}
          {field.required && <span className="ml-1 text-brand-700">*</span>}
        </legend>
        {field.hint && (
          <p id={`${id}-hint`} className="mb-3 text-xs text-ink-500">
            {field.hint}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {field.options?.map((option) => {
            const active = selected.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggle(option.value)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-brand-500/50 bg-brand-500/15 text-brand-800"
                    : "border-ink-700 bg-ink-950 text-ink-300 hover:border-ink-600 hover:text-ink-100",
                )}
              >
                {active && <Icon name="check" className="size-3.5" strokeWidth={3} />}
                {option.label}
              </button>
            );
          })}
        </div>
        {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
      </fieldset>
    );
  }

  /* --- Everything else -------------------------------------------------- */
  return (
    <div className={cn(field.span === 2 ? "sm:col-span-2" : "")}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink-200">
        {field.label}
        {field.required && <span className="ml-1 text-brand-700">*</span>}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          rows={4}
          value={(value as string) ?? ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(error)}
          className={cn(inputBase, "resize-y", error && "border-signal-rose")}
        />
      ) : field.type === "select" ? (
        <select
          id={id}
          name={field.name}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(error)}
          className={cn(inputBase, "cursor-pointer", error && "border-signal-rose")}
        >
          <option value="">Select…</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type}
          value={(value as string) ?? ""}
          placeholder={field.placeholder}
          min={field.min}
          max={field.max}
          onChange={(e) => onChange(field.name, e.target.value)}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(error)}
          className={cn(inputBase, error && "border-signal-rose")}
        />
      )}

      {field.hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-ink-500">
          {field.hint}
        </p>
      )}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-xs text-signal-rose">
      <Icon name="alert" className="size-3.5" strokeWidth={2.2} />
      {children}
    </p>
  );
}
