import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Gallery } from "@/components/site/Gallery";
import { StatRow } from "@/components/ui/Stat";
import { headlineStats, impactOutcomes } from "@/content/impact";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "What ThinkSmiths has done so far, where every figure comes from, and what we cannot yet prove.",
};

/** The documented cohort, and the guardrail on what it does and does not show. */
function DeliveredSection() {
  return (
    <Section
      className="border-y border-ink-800 bg-ink-950/50"
      eyebrow="Showcased cohort"
      title="40 students, real materials, two practical builds"
      description="Grade 10–12 students from Sanshil Foundation built an air purifier to a target cost under ₹400, and a bottle insulation sleeve. The purifier was a take-home build."
      action={
        <ButtonLink href="/projects/low-cost-air-purifier" variant="outline" iconRight="arrow-right">
          Read the purifier case study
        </ButtonLink>
      }
    >
      <p className="max-w-2xl text-sm leading-relaxed text-ink-400">
        Our workshop themes also include wind and dynamo demonstrations, matka cooling and a
        vibration drawing robot.
      </p>
    </Section>
  );
}

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impact"
        title="What we have done, and how we know"
        description="One documented cohort, the things students built, and the source behind every figure. Where we have no evidence yet, we say so."
      />

      <Section>
        <Reveal>
          <StatRow stats={headlineStats} className="lg:grid-cols-3" />
        </Reveal>
      </Section>

      <DeliveredSection />

      <Section
        eyebrow="In the room"
        title="From our workshops"
        description="Photos and video from ThinkSmiths Catalyst sessions. The groups pictured are not necessarily the cohort counted above."
      >
        <Reveal>
          <Gallery />
        </Reveal>
      </Section>

      <Section
        eyebrow="Intent"
        title="What we are trying to change"
        description="These are our design goals, not measured results. We will publish evidence for them when we have it."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {impactOutcomes.map((group, i) => (
            <Reveal key={group.id} delay={i * 100}>
              <div className="surface-card h-full rounded-2xl p-8">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                  <Icon name={group.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink-50">{group.title}</h3>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {group.points.map((point) => (
                    <li key={point} className="flex gap-3 text-ink-200">
                      <Icon
                        name="check"
                        className="mt-0.5 size-5 shrink-0 text-brand-700"
                        strokeWidth={2.4}
                      />
                      <span className="text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- Methodology --------------------------------------------------- */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Methodology"
        title="Where every number comes from"
        description="If a figure appears anywhere on this site, its source is in this table."
      >
        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-ink-800">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-800 bg-ink-950">
                  <th className="px-5 py-4 text-label text-ink-400">Figure</th>
                  <th className="px-5 py-4 text-label text-ink-400">Value</th>
                  <th className="px-5 py-4 text-label text-ink-400">Source</th>
                </tr>
              </thead>
              <tbody>
                {headlineStats.map((stat) => (
                  <tr key={stat.id} className="border-b border-ink-800/70 last:border-0">
                    <td className="px-5 py-4 text-sm font-medium text-ink-100">{stat.label}</td>
                    <td className="px-5 py-4 text-sm text-ink-200 tnum">
                      {stat.prefix}
                      {stat.value.toLocaleString("en-IN")}
                      {stat.suffix}
                    </td>
                    <td className="px-5 py-4 text-sm text-ink-400">{stat.source ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

      </Section>

      {/* --- What we don't know -------------------------------------------- */}
      <Section
        eyebrow="Limits"
        title="What we cannot prove yet"
        description="Being straight about this is more useful than a confident number nobody can check."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: "clock",
              title: "Long-term outcomes",
              text: "We do not yet track students years after a session. Claims about career paths would be guesses, so we do not make them.",
            },
            {
              icon: "gauge",
              title: "Learning gain",
              text: "We have not measured what students understood before and after a session in a way we would publish.",
            },
            {
              icon: "users",
              title: "Health or community benefit",
              text: "Students building purifiers is not evidence of cleaner air at home. We have not tested that, so we do not claim it.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="surface-card h-full rounded-2xl border-dashed p-7">
                <Icon name={item.icon} className="size-6 text-ink-500" />
                <h3 className="mt-5 font-display text-base font-bold text-ink-50">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-400">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">
              Help the next cohort build
            </h2>
            <p className="mt-3 text-ink-300">
              Support funds kit components, guides and distribution, so schools and NGOs can run builds
              without our core team in the room.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/donate" size="lg" iconRight="arrow-right">
              Support us
            </ButtonLink>
            <ButtonLink href="/get-involved" variant="outline" size="lg">
              Other ways to help
            </ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
