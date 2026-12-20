import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Surface card. `href` turns the whole card into a link target while keeping
 * nested interactive elements clickable via the stretched-link pattern.
 */
export function Card({
  href,
  external,
  className,
  interactive = true,
  children,
}: {
  href?: string;
  external?: boolean;
  className?: string;
  interactive?: boolean;
  children: React.ReactNode;
}) {
  const classes = cn(
    "surface-card group relative isolate flex flex-col overflow-hidden rounded-2xl",
    interactive &&
      "transition-[border-color,transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:border-brand-500/45 hover:shadow-[0_18px_50px_-24px_color-mix(in_oklab,var(--color-brand-500)_50%,transparent)]",
    className,
  );

  if (!href) return <div className={classes}>{children}</div>;

  if (external) {
    return (
      <div className={classes}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10"
        >
          <span className="sr-only">Open</span>
        </a>
        {children}
      </div>
    );
  }

  return (
    <div className={classes}>
      <Link href={href} className="absolute inset-0 z-10">
        <span className="sr-only">Open</span>
      </Link>
      {children}
    </div>
  );
}

/** Thin key/value row used in card footers and spec lists. */
export function SpecRow({
  label,
  value,
  className,
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 py-2.5", className)}>
      <dt className="text-label text-ink-400">{label}</dt>
      <dd className="text-sm font-medium text-ink-100 tnum">{value}</dd>
    </div>
  );
}
