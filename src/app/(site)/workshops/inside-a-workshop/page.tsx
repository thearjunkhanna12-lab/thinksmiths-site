import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Gallery } from "@/components/site/Gallery";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { workshopPhases, workshopSkills } from "@/content/workshops";
import { testimonials } from "@/content/testimonials";
import { formatMinutes } from "@/lib/format";

export const metadata: Metadata = {
  title: "Inside a workshop",
  description:
    "A minute-by-minute run-of-show for a typical ThinkSmiths workshop — what students build and what they practise.",
};

export default function InsideAWorkshopPage() {
  const total = workshopPhases.reduce((sum, p) => sum + p.durationMinutes, 0);
  const voices = testimonials.filter((t) => t.audience === "student" || t.audience === "school");

  return (
    <>
      <PageHeader
        eyebrow="Inside a workshop"
        title="Ninety minutes, start to finish"
        description="Most descriptions of a workshop tell you the topic. This one tells you what actually happens in the room, minute by minute."
      >
        <div className="flex flex-wrap gap-2">
          <Badge icon="clock">{formatMinutes(total)} typical session</Badge>
          <Badge icon="hammer">Everyone builds</Badge>
        </div>
      </PageHeader>

      {/* --- Run of show --------------------------------------------------- */}
      <Section
        eyebrow="Run of show"
        title="What happens, and when"
        description="This is the actual structure our facilitators follow. The timings shift with the age group, but the sequence does not."
      >
        <ol className="relative flex flex-col gap-4">
          {/* Spine */}
          <div
            aria-hidden
            className="absolute left-[1.4375rem] top-4 bottom-4 hidden w-px bg-linear-to-b from-brand-500/50 via-ink-700 to-transparent sm:block"
          />

          {workshopPhases.map((phase, i) => (
            <Reveal key={phase.id} delay={i * 60}>
              <li className="relative flex gap-5">
                <span className="relative z-10 hidden size-12 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-ink-950 text-brand-700 sm:flex">
                  <Icon name={phase.icon} className="size-5" />
                </span>

                <div className="surface-card flex-1 rounded-2xl p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-label rounded-md bg-brand-500/12 px-2 py-1 text-brand-700 tnum ring-1 ring-brand-500/25">
                      {phase.startMinute}–{phase.startMinute + phase.durationMinutes} min
                    </span>
                    <span className="text-label text-ink-500">
                      {phase.durationMinutes} minutes
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink-50 md:text-xl">
                    {phase.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-300">{phase.description}</p>

                  <dl className="mt-5 grid gap-4 border-t border-ink-800 pt-5 sm:grid-cols-2">
                    {phase.studentOutput && (
                      <div>
                        <dt className="text-label text-brand-700">Students walk away with</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink-200">
                          {phase.studentOutput}
                        </dd>
                      </div>
                    )}
                    {phase.facilitatorNote && (
                      <div>
                        <dt className="text-label text-ink-500">Facilitator note</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink-400">
                          {phase.facilitatorNote}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* --- Skills -------------------------------------------------------- */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Skills"
        title="What students actually develop"
        description="Every skill below maps to a specific thing that happens in the session — not an aspiration."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workshopSkills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 70}>
              <div className="surface-card h-full rounded-2xl p-7">
                <Icon name={skill.icon} className="size-6 text-brand-700" />
                <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{skill.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-300">{skill.how}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- Media --------------------------------------------------------- */}
      <Section
        eyebrow="In the room"
        title="Photos and video from sessions"
        description="Building, measuring, arguing about the results board, and presenting at the end."
      >
        <Reveal>
          <Gallery />
        </Reveal>
      </Section>

      {/* --- Voices -------------------------------------------------------- */}
      {voices.length > 0 && (
      <Section eyebrow="Afterwards" title="What students and teachers said">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {voices.map((testimonial, i) => (
            <Reveal key={testimonial.id} delay={i * 80}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </Section>
      )}

      {/* --- CTA ----------------------------------------------------------- */}
      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">
              Bring this to your students
            </h2>
            <p className="mt-3 text-ink-300">
              Tell us the grade, the group size, and the slot you can give us. We will come back with a plan.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/get-involved?audience=school" size="lg" iconRight="arrow-right">
              Request a workshop
            </ButtonLink>
            <ButtonLink href="/workshops" variant="outline" size="lg">
              See all formats
            </ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
