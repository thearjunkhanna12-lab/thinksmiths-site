import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { challenges, getChallenge } from "@/content/lab/challenges";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ContentBlocks } from "@/components/lab/ContentBlocks";

export function generateStaticParams() {
  return challenges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const challenge = getChallenge(slug);
  if (!challenge) return {};
  return { title: challenge.title, description: challenge.summary };
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = getChallenge(slug);
  if (!challenge) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Challenge"
        title={challenge.title}
        description={challenge.description}
      >
        <div className="flex flex-wrap gap-2">
          <DifficultyBadge level={challenge.difficulty} />
          <Badge tone={challenge.status === "open" ? "brand" : "neutral"}>
            {challenge.status === "open" ? "Open for entries" : "Closed"}
          </Badge>
          <Badge icon="users">{challenge.participation}</Badge>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="min-w-0">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink-50">The brief</h2>
              <div className="mt-6">
                <ContentBlocks blocks={challenge.brief} />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-14 font-display text-2xl font-bold text-ink-50">
                How it is judged
              </h2>
              <div className="mt-6 flex flex-col gap-3">
                {challenge.criteria.map((criterion) => (
                  <div key={criterion.name} className="surface-card rounded-xl p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-base font-bold text-ink-50">
                        {criterion.name}
                      </h3>
                      <span className="font-display text-sm font-bold text-brand-700 tnum">
                        {criterion.weight}%
                      </span>
                    </div>
                    <div
                      className="mt-3 h-1 overflow-hidden rounded-full bg-ink-800"
                      role="presentation"
                    >
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${criterion.weight}%` }}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-300">
                      {criterion.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {challenge.prizes && challenge.prizes.length > 0 && (
              <Reveal delay={120}>
                <h2 className="mt-14 font-display text-2xl font-bold text-ink-50">
                  What you get
                </h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {challenge.prizes.map((prize) => (
                    <li key={prize} className="flex gap-3">
                      <Icon
                        name="trophy"
                        className="mt-0.5 size-5 shrink-0 text-signal-amber"
                      />
                      <span className="leading-relaxed text-ink-200">{prize}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <Reveal delay={100}>
              <div className="surface-card rounded-2xl p-6">
                <h2 className="text-label text-ink-400">Entering</h2>
                <dl className="mt-4 divide-y divide-ink-800">
                  <div className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0">
                    <dt className="text-xs text-ink-500">Status</dt>
                    <dd className="text-sm font-medium capitalize text-ink-100">
                      {challenge.status}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-xs text-ink-500">Closes</dt>
                    <dd className="text-sm font-medium text-ink-100">
                      {challenge.closesOn ?? "Always open"}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-xs text-ink-500">Team size</dt>
                    <dd className="text-right text-sm font-medium text-ink-100">
                      {challenge.participation}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 border-t border-ink-800 pt-5 text-xs leading-relaxed text-ink-400">
                  Submit through the project page for whatever you build, and mention this
                  challenge in your notes.
                </p>

                <ButtonLink href="/lab/projects" size="sm" className="mt-4 w-full" iconRight="arrow-right">
                  Find a project
                </ButtonLink>
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>
    </>
  );
}
