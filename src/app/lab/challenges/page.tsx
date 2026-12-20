import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { sortedChallenges } from "@/content/lab/challenges";

export const metadata: Metadata = {
  title: "Challenges",
  description:
    "Open design briefs with real constraints, judged on how well the thing actually works.",
};

export default function ChallengesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Challenges"
        title="Real constraints, real judging"
        description="A challenge is a brief with limits attached — a budget, a span, a mass. Anyone can solve a problem with unlimited resources. These are scored on doing it within the constraint."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sortedChallenges.map((challenge, i) => (
            <Reveal key={challenge.slug} delay={i * 80}>
              <Card href={`/lab/challenges/${challenge.slug}`} className="h-full p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <DifficultyBadge level={challenge.difficulty} />
                  <Badge tone={challenge.status === "open" ? "brand" : "neutral"}>
                    {challenge.status === "open"
                      ? "Open"
                      : challenge.status === "judging"
                        ? "Judging"
                        : "Closed"}
                  </Badge>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-ink-50">
                  {challenge.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">
                  {challenge.summary}
                </p>

                <dl className="mt-6 flex flex-col gap-2.5 border-t border-ink-800 pt-5">
                  <div className="flex items-center gap-2">
                    <Icon name="users" className="size-4 shrink-0 text-ink-500" />
                    <dt className="sr-only">Participation</dt>
                    <dd className="text-xs text-ink-300">{challenge.participation}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="clock" className="size-4 shrink-0 text-ink-500" />
                    <dt className="sr-only">Closes</dt>
                    <dd className="text-xs text-ink-300">
                      {challenge.closesOn ? `Closes ${challenge.closesOn}` : "Always open"}
                    </dd>
                  </div>
                </dl>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
