import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Gallery } from "@/components/site/Gallery";
import { sortedWorkshops, formatLabels } from "@/content/workshops";

export const metadata: Metadata = {
  title: "Workshops",
  description:
    "Hands-on engineering workshops for schools and community groups. Every student builds something that works.",
};

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Workshops"
        title="Sessions where every student builds"
        description="Workshops are where ThinkSmiths started, and where we proved that build-first learning can work. We are now turning the same builds into kits that schools and NGOs can run themselves."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/get-involved?audience=school" size="lg" iconRight="arrow-right">
            Request a workshop
          </ButtonLink>
          <ButtonLink href="/workshops/inside-a-workshop" variant="outline" size="lg">
            See how a session runs
          </ButtonLink>
        </div>
      </PageHeader>

      <Section
        eyebrow="Formats"
        title="What we run"
        description="Every format is adapted to the age group, the space, and what the students have done before."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sortedWorkshops.map((workshop, i) => (
            <Reveal key={workshop.slug} delay={i * 70}>
              <Card href={`/workshops/${workshop.slug}`} className="h-full p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="brand">{formatLabels[workshop.format]}</Badge>
                  <Badge icon="clock">{workshop.duration}</Badge>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink-50">
                  {workshop.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">
                  {workshop.summary}
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink-800 pt-5">
                  <div>
                    <dt className="text-label text-ink-500">Ages</dt>
                    <dd className="mt-1 text-sm font-medium text-ink-100">{workshop.ageRange}</dd>
                  </div>
                  <div>
                    <dt className="text-label text-ink-500">Capacity</dt>
                    <dd className="mt-1 text-sm font-medium text-ink-100 tnum">
                      {workshop.capacity} students
                    </dd>
                  </div>
                </dl>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        className="border-t border-ink-800 bg-ink-950/50"
        eyebrow="In the room"
        title="Workshop photos and video"
        description="Students mid-build, testing, arguing about results, and presenting what they made."
      >
        <Reveal>
          <Gallery />
        </Reveal>
      </Section>

      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <Icon name="school" className="size-8 text-brand-700" />
            <h2 className="mt-5 font-display text-2xl font-bold text-ink-50">
              Bring a workshop to your students
            </h2>
            <p className="mt-3 text-ink-300">
              Tell us the grade, the group size, and how long you can give us. We will design the
              session around that and bring everything needed.
            </p>
          </div>
          <ButtonLink href="/get-involved?audience=school" size="lg" iconRight="arrow-right" className="shrink-0">
            Request a session
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
