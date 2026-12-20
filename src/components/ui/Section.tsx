import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

/**
 * Standard section wrapper. Every band on the site uses this so vertical
 * rhythm, eyebrow styling, and heading hierarchy stay identical everywhere.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  containerClassName,
  headerClassName,
  action,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  containerClassName?: string;
  headerClassName?: string;
  /** Right-aligned control, e.g. a "View all" link. Desktop only alignment. */
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const hasHeader = eyebrow || title || description;

  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div className={cn("container-page", containerClassName)}>
        {hasHeader && (
          <Reveal
            className={cn(
              "mb-12 flex flex-col gap-5 md:mb-16",
              align === "center" && "items-center text-center",
              action && "md:flex-row md:items-end md:justify-between",
              headerClassName,
            )}
          >
            <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              {title && (
                <h2 className="mt-4 text-display-sm text-ink-50 md:text-display-md">{title}</h2>
              )}
              {description && (
                <p className="mt-5 text-lg leading-relaxed text-ink-300">{description}</p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/** Monospace label with a leading rule — the site's signature technical mark. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-label text-brand-700", className)}>
      <span aria-hidden className="h-px w-6 bg-brand-400/60" />
      {children}
    </span>
  );
}
