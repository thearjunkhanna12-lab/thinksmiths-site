"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { ImpactStat } from "@/content/types";

/**
 * Counts a figure up when it scrolls into view. Respects reduced-motion by
 * jumping straight to the final value, and always renders the true number
 * server-side so the figure is present without JavaScript.
 */
export function StatValue({
  value,
  prefix,
  suffix,
  className,
  durationMs = 1400,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      // The first frame can be stamped before `start`, which would count from below zero.
      const progress = Math.min(Math.max(now - start, 0) / durationMs, 1);
      // easeOutExpo — fast start, long settle
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    setDisplay(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value, durationMs]);

  return (
    <span ref={ref} className={cn("tnum", className)}>
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatBlock({
  stat,
  className,
}: {
  stat: ImpactStat;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <StatValue
        value={stat.value}
        prefix={stat.prefix}
        suffix={stat.suffix}
        className="text-display-sm text-ink-50 md:text-5xl"
      />
      <p className="font-display text-base font-semibold text-ink-100">{stat.label}</p>
      {stat.detail && <p className="text-sm leading-relaxed text-ink-400">{stat.detail}</p>}
    </div>
  );
}

/** Horizontal stat row with hairline dividers — used on the homepage. */
export function StatRow({
  stats,
  className,
}: {
  stats: ImpactStat[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat, i) => (
        <div
          key={stat.id}
          className={cn(
            "relative",
            i > 0 && "lg:border-l lg:border-ink-800 lg:pl-10",
            i % 2 === 1 && "border-l border-ink-800 pl-6 sm:pl-10 lg:pl-10",
          )}
        >
          <dd>
            <StatValue
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              className="block text-4xl font-bold tracking-tight text-ink-50 md:text-5xl"
            />
          </dd>
          <dt className="mt-3 font-display text-sm font-semibold text-ink-100 md:text-base">
            {stat.label}
          </dt>
          {stat.detail && (
            <p className="mt-1.5 text-xs leading-relaxed text-ink-400 md:text-sm">{stat.detail}</p>
          )}
        </div>
      ))}
    </dl>
  );
}
