import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import type { Difficulty } from "@/content/types";

type Tone = "neutral" | "brand" | "blueprint" | "amber" | "rose" | "violet";

const tones: Record<Tone, string> = {
  neutral: "border-ink-700 bg-ink-900/80 text-ink-200",
  brand: "border-brand-500/35 bg-brand-500/12 text-brand-700",
  blueprint: "border-blueprint-500/35 bg-blueprint-500/12 text-blueprint-500",
  amber: "border-signal-amber/35 bg-signal-amber/12 text-signal-amber",
  rose: "border-signal-rose/35 bg-signal-rose/12 text-signal-rose",
  violet: "border-signal-violet/35 bg-signal-violet/12 text-signal-violet",
};

export function Badge({
  tone = "neutral",
  icon,
  className,
  children,
}: {
  tone?: Tone;
  icon?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {icon && <Icon name={icon} className="size-3.5" strokeWidth={2} />}
      {children}
    </span>
  );
}

const difficultyTone: Record<Difficulty, Tone> = {
  beginner: "brand",
  intermediate: "blueprint",
  advanced: "violet",
};

const difficultyLabel: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

/** Difficulty is shown identically on every card across the Lab. */
export function DifficultyBadge({
  level,
  className,
}: {
  level: Difficulty;
  className?: string;
}) {
  const filled = level === "beginner" ? 1 : level === "intermediate" ? 2 : 3;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[difficultyTone[level]],
        className,
      )}
    >
      <span aria-hidden className="flex items-end gap-[2px]">
        {[3, 5, 7].map((h, i) => (
          <span
            key={h}
            className={cn(
              "w-[3px] rounded-full bg-current",
              i < filled ? "opacity-100" : "opacity-25",
            )}
            style={{ height: `${h}px` }}
          />
        ))}
      </span>
      {difficultyLabel[level]}
    </span>
  );
}
