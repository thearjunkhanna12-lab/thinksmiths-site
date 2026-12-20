import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Standard page masthead. Every non-home page opens with this. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-ink-800", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute left-1/4 top-[-16rem] size-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-brand-500)_13%,transparent),transparent_65%)] blur-2xl" />
      </div>

      <div className="container-page py-16 md:py-24">
        <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow && <Eyebrow className={cn(align === "center" && "justify-center")}>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-display-sm text-ink-50 md:text-display-lg">{title}</h1>
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-ink-300 md:text-xl">{description}</p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
