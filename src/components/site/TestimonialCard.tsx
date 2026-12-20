import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/content/types";

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "surface-card flex h-full flex-col gap-6 rounded-2xl p-7 md:p-8",
        className,
      )}
    >
      <Icon name="quote" className="size-7 text-brand-500/50" strokeWidth={1.4} />
      <blockquote className="flex-1 text-[1.0625rem] leading-relaxed text-ink-100">
        {testimonial.quote}
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-ink-800 pt-5">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-500/12 text-xs font-bold text-brand-700 ring-1 ring-brand-500/25"
        >
          {testimonial.name.slice(0, 1)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-ink-50">
            {testimonial.name}
          </span>
          <span className="block truncate text-xs text-ink-400">{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
