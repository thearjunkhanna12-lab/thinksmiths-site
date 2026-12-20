import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

/**
 * `circuit` (brand-700) rather than `catalyst` (brand-500) carries the solid
 * fills: white on catalyst is only 3.05:1, which fails AA for button-sized
 * text. White on circuit is 6.0:1. Catalyst stays as the hover/accent colour.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900 shadow-[0_8px_24px_-10px_color-mix(in_oklab,var(--color-circuit)_70%,transparent)]",
  secondary:
    "bg-white text-ink-50 border border-ink-700 hover:border-brand-600 hover:bg-brand-50",
  outline:
    "border border-ink-700 text-ink-100 hover:border-brand-600 hover:text-brand-800 hover:bg-brand-50",
  ghost: "text-ink-300 hover:text-brand-800 hover:bg-brand-50",
  danger: "bg-signal-rose text-white hover:brightness-110",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-lg",
  md: "h-11 px-5 text-[0.9375rem] gap-2 rounded-xl",
  lg: "h-13 px-7 text-base gap-2.5 rounded-xl",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  /** Icon key rendered before the label. */
  iconLeft?: string;
  /** Icon key rendered after the label. Defaults to an arrow on primary CTAs. */
  iconRight?: string;
  className?: string;
  children: React.ReactNode;
};

const base =
  "inline-flex items-center justify-center font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

export function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  className,
  children,
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {iconLeft && <Icon name={iconLeft} className="size-[1.15em]" />}
      {children}
      {iconRight && <Icon name={iconRight} className="size-[1.15em]" />}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  external,
  className,
  children,
  ...props
}: BaseProps & { href: string; external?: boolean } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  >) {
  const classes = cn(base, variants[variant], sizes[size], "group", className);
  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} className="size-[1.15em]" />}
      {children}
      {iconRight && (
        <Icon
          name={iconRight}
          className="size-[1.15em] transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
