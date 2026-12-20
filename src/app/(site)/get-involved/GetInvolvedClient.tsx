"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { audiences } from "@/content/audiences";
import { AudienceForm } from "@/components/forms/AudienceForm";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { AudienceKey } from "@/content/types";

/**
 * Audience selector plus the matching form. The chosen audience is reflected
 * in the `?audience=` query param, so links from anywhere on the site (footer,
 * project pages, partner cards) can deep-link straight to the right form.
 */
export function GetInvolvedClient() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("audience") as AudienceKey | null;

  const [active, setActive] = useState<AudienceKey>(
    audiences.some((a) => a.key === requested) ? (requested as AudienceKey) : "student",
  );
  const formRef = useRef<HTMLDivElement>(null);
  const didMount = useRef(false);

  // Follow query-param changes from in-app navigation.
  useEffect(() => {
    if (requested && audiences.some((a) => a.key === requested)) setActive(requested);
  }, [requested]);

  // Scroll to the form when the user picks a different audience — but not on
  // first paint, which would yank the page down before they have read anything.
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active]);

  const audience = audiences.find((a) => a.key === active)!;

  return (
    <>
      {/* --- Selector ------------------------------------------------------ */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item, i) => {
              const selected = item.key === active;
              return (
                <Reveal key={item.key} delay={i * 50}>
                  <button
                    type="button"
                    onClick={() => setActive(item.key)}
                    aria-pressed={selected}
                    className={cn(
                      "group flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-[border-color,background-color,transform] duration-300 ease-out-expo hover:-translate-y-1",
                      selected
                        ? "border-brand-500/60 bg-brand-500/10"
                        : "border-ink-800 bg-ink-950/60 hover:border-ink-600",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex size-10 items-center justify-center rounded-xl ring-1 transition-colors",
                        selected
                          ? "bg-brand-500/20 text-brand-700 ring-brand-500/40"
                          : "bg-ink-900 text-ink-300 ring-ink-700",
                      )}
                    >
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    <span
                      className={cn(
                        "mt-4 font-display text-base font-bold",
                        selected ? "text-ink-50" : "text-ink-100",
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 text-sm text-ink-400">{item.tagline}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Selected audience --------------------------------------------- */}
      <section ref={formRef} className="scroll-mt-24 border-t border-ink-800 bg-ink-950/50 py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-24">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                  <Icon name={audience.icon} className="size-6" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-ink-50 md:text-3xl">
                  {audience.title}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-300">{audience.description}</p>

                <h3 className="mt-8 text-label text-ink-400">What you get</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {audience.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3">
                      <Icon
                        name="check"
                        className="mt-0.5 size-4.5 shrink-0 text-brand-700"
                        strokeWidth={2.4}
                      />
                      <span className="text-sm leading-relaxed text-ink-200">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {audience.key === "donor" && (
                  <div className="mt-8 rounded-2xl border border-brand-500/25 bg-brand-500/6 p-6">
                    <Icon name="heart" className="size-5 text-brand-700" />
                    <p className="mt-3 text-sm leading-relaxed text-ink-200">
                      Want to contribute right now instead? The donation page takes card, UPI,
                      and net banking.
                    </p>
                    <ButtonLink href="/donate" size="sm" className="mt-4" iconRight="arrow-right">
                      Donate now
                    </ButtonLink>
                  </div>
                )}
              </div>
            </div>

            <div>
              {/* Remount on audience change so state never leaks between forms. */}
              <AudienceForm key={audience.key} audience={audience} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
