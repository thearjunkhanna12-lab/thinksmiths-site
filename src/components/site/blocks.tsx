import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export type Feature = { icon: string; title: string; text: string; href?: string; cta?: string };

/** Icon cards. With `href` the whole card links; otherwise it is plain content. */
export function FeatureGrid({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 60}>
          <Card href={item.href} interactive={Boolean(item.href)} className="h-full p-7">
            <Icon name={item.icon} className="size-6 text-brand-700" />
            <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{item.text}</p>
            {item.href && (
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                {item.cta ?? "Find out more"}
                <Icon name="arrow-right" className="size-4" strokeWidth={2} />
              </span>
            )}
          </Card>
        </Reveal>
      ))}
    </div>
  );
}

/** Numbered sequence, for content where the order matters. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title} className="border-t-2 border-brand-500/40 pt-5">
          <span className="font-display text-sm font-bold text-brand-700 tnum">{i + 1}</span>
          <h3 className="mt-2 font-display text-lg font-bold text-ink-50">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-300">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Closing call to action used at the foot of a page. */
export function CtaPanel({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-ink-800 py-20 md:py-28">
      <div className="container-page">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">{title}</h2>
            <p className="mt-3 text-ink-300">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}
