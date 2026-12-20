import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { StatRow } from "@/components/ui/Stat";
import { LabProjectCard } from "@/components/lab/LabProjectCard";
import { sortedTracks, modulesForTrack } from "@/content/lab/tracks";
import { featuredLabProjects, sortedLabProjects } from "@/content/lab/projects";
import { openChallenges, labStats } from "@/content/lab/challenges";
import { site } from "@/content/site";

export default function LabHomePage() {
  return (
    <>
      {/* --- Hero ---------------------------------------------------------- */}
      <section className="relative overflow-hidden border-b border-ink-800">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid mask-fade-edges opacity-70" />
          <div className="absolute left-1/2 top-[-16rem] size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-brand-500)_16%,transparent),transparent_62%)] blur-2xl" />
        </div>

        <div className="container-page py-20 md:py-28">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>ThinkSmiths Lab</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-display-md text-ink-50 md:text-display-lg">
                Pick something.
                <br />
                <span className="text-brand-700">Build it properly.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-300">
                Every guide tells you what it costs, how long it takes, what you need, and what
                will probably go wrong. No accounts, no fees, no waiting for a class. Start now.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={site.labAppUrl} external size="lg" iconRight="external-link">
                  Open Lab missions
                </ButtonLink>
                <ButtonLink href="/lab/projects" variant="outline" size="lg">
                  Browse build guides
                </ButtonLink>
                <ButtonLink href="/lab/tracks" variant="ghost" size="lg">
                  Follow a track
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <div className="mt-16 border-t border-ink-800 pt-10">
              <StatRow stats={labStats} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- Tracks -------------------------------------------------------- */}
      <Section
        eyebrow="Learning tracks"
        title="Or follow a path"
        description="Each track is an ordered route through concepts and projects. Start at the top and work down, or dip in wherever you already have ground covered."
        action={
          <ButtonLink href="/lab/tracks" variant="outline" iconRight="arrow-right">
            All tracks
          </ButtonLink>
        }
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {sortedTracks.map((track, i) => {
            const moduleCount = modulesForTrack(track.slug).length;
            return (
              <Reveal key={track.slug} delay={i * 80}>
                <Card href={`/lab/tracks/${track.slug}`} className="h-full p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                    <Icon name={track.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink-50">{track.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">
                    {track.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink-800 pt-5">
                    <Badge icon="book">{moduleCount} modules</Badge>
                    <Badge icon="hammer">{track.projectSlugs.length} projects</Badge>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* --- Projects ------------------------------------------------------ */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Projects"
        title="Start with one of these"
        description="Everything you need to decide is on the card — difficulty, time, cost, skills, and materials."
        action={
          <ButtonLink href="/lab/projects" variant="outline" iconRight="arrow-right">
            All {sortedLabProjects.length} projects
          </ButtonLink>
        }
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredLabProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <LabProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- Challenges ---------------------------------------------------- */}
      <Section
        eyebrow="Challenges"
        title="Open briefs with real constraints"
        description="Judged on how well the thing actually works, not how it looks."
        action={
          <ButtonLink href="/lab/challenges" variant="outline" iconRight="arrow-right">
            All challenges
          </ButtonLink>
        }
      >
        <div className="grid gap-5 md:grid-cols-3">
          {openChallenges.map((challenge, i) => (
            <Reveal key={challenge.slug} delay={i * 80}>
              <Card href={`/lab/challenges/${challenge.slug}`} className="h-full p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <DifficultyBadge level={challenge.difficulty} />
                  <Badge tone="brand">Open</Badge>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-50">
                  {challenge.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">
                  {challenge.summary}
                </p>
                <p className="mt-5 border-t border-ink-800 pt-4 text-label text-ink-500 tnum">
                  {challenge.participation}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- Hand-off to Mira ---------------------------------------------- */}
      <Section
        className="border-t border-ink-800"
        title="Got an idea of your own?"
        description="The Lab teaches the skills. Mira helps you use them on a problem you noticed yourself."
        action={
          <ButtonLink href="/mira/build" size="lg" iconRight="arrow-right">
            Build an idea
          </ButtonLink>
        }
      />

      {/* --- Assistant + resources ----------------------------------------- */}
      <Section className="border-t border-ink-800">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="surface-card flex h-full flex-col rounded-2xl p-8">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                <Icon name="bot" className="size-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink-50">
                Stuck at eleven at night?
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-300">
                The Lab assistant answers questions using these guides — explaining steps,
                debugging builds, and suggesting what to build next. It says when it does not
                know, and sends you to an adult for anything risky.
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-brand-700">
                <Icon name="arrow-right" className="size-4 rotate-90" strokeWidth={2} />
                Open it with the button in the corner
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="surface-card flex h-full flex-col rounded-2xl p-8">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-blueprint-500/12 text-blueprint-500 ring-1 ring-blueprint-500/25">
                <Icon name="book" className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink-50">
                Reference and templates
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-300">
                Component guides, the resistor colour code, safety checklists, results sheets,
                and where to buy parts in India without being overcharged.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/lab/resources" variant="outline" size="sm" iconRight="arrow-right">
                  Resources
                </ButtonLink>
                <ButtonLink href="/lab/progress" variant="ghost" size="sm">
                  My progress
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* --- Safety -------------------------------------------------------- */}
      <section className="border-t border-ink-800 bg-ink-950/50">
        <div className="container-page py-14">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-signal-rose/25 bg-signal-rose/6 p-7 md:flex-row md:items-center md:gap-8">
              <Icon name="shield-alert" className="size-8 shrink-0 text-signal-rose" />
              <div className="flex-1">
                <h2 className="font-display text-lg font-bold text-ink-50">
                  Every project here runs on batteries
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  Nothing in the Lab uses mains electricity. Where a project involves sharp
                  tools, heat, or anything else with real risk, it says so on the card and the
                  guide tells you when an adult needs to be present. Please do not skip those
                  parts.
                </p>
              </div>
              <Link
                href="/lab/resources"
                className="shrink-0 text-sm font-semibold text-signal-rose underline-offset-4 hover:underline"
              >
                Safety checklist
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
