import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { workshops, getWorkshop, formatLabels } from "@/content/workshops";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

export function generateStaticParams() {
  return workshops.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) return {};
  return { title: workshop.title, description: workshop.summary };
}

export default async function WorkshopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) notFound();

  return (
    <>
      <PageHeader
        eyebrow={formatLabels[workshop.format]}
        title={workshop.title}
        description={workshop.summary}
      >
        <div className="flex flex-wrap gap-2">
          <Badge icon="clock">{workshop.duration}</Badge>
          <Badge icon="graduation-cap">{workshop.ageRange}</Badge>
          <Badge icon="users">Up to {workshop.capacity} students</Badge>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal className="max-w-2xl">
            <p className="text-lg leading-relaxed text-ink-300">{workshop.description}</p>

            {workshop.buildsList && (
              <>
                <h2 className="mt-12 font-display text-xl font-bold text-ink-50">
                  What students leave with
                </h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {workshop.buildsList.map((item) => (
                    <li key={item} className="flex gap-3 text-ink-200">
                      <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-700" strokeWidth={2.4} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {workshop.skills && (
              <>
                <h2 className="mt-12 font-display text-xl font-bold text-ink-50">
                  Skills practised
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {workshop.skills.map((skill) => (
                    <Badge key={skill} tone="blueprint">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </>
            )}

            <div className="mt-12 rounded-2xl border border-brand-500/25 bg-brand-500/6 p-7">
              <Icon name="info" className="size-6 text-brand-700" />
              <p className="mt-4 leading-relaxed text-ink-200">
                Want to see exactly how the ninety minutes are spent? We publish the full
                run-of-show for a typical session, minute by minute.
              </p>
              <ButtonLink
                href="/workshops/inside-a-workshop"
                variant="outline"
                size="sm"
                iconRight="arrow-right"
                className="mt-5"
              >
                Inside a workshop
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="surface-card sticky top-24 rounded-2xl p-7">
              <h2 className="text-label text-ink-400">Session details</h2>
              <dl className="mt-5 divide-y divide-ink-800">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs text-ink-500">Format</dt>
                  <dd className="mt-1 text-sm font-medium text-ink-100">
                    {formatLabels[workshop.format]}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-ink-500">Duration</dt>
                  <dd className="mt-1 text-sm font-medium text-ink-100">{workshop.duration}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-ink-500">Age range</dt>
                  <dd className="mt-1 text-sm font-medium text-ink-100">{workshop.ageRange}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-ink-500">Max students</dt>
                  <dd className="mt-1 text-sm font-medium text-ink-100 tnum">
                    {workshop.capacity}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-ink-500">Materials</dt>
                  <dd className="mt-1 text-sm font-medium text-ink-100">Supplied by us</dd>
                </div>
              </dl>

              <ButtonLink
                href="/get-involved?audience=school"
                size="sm"
                iconRight="arrow-right"
                className="mt-7 w-full"
              >
                Request this workshop
              </ButtonLink>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
