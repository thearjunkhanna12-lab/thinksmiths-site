"use client";

import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { useProgress } from "@/lib/progress";
import { sortedLabProjects } from "@/content/lab/projects";
import { sortedTracks } from "@/content/lab/tracks";
import { formatMinutes } from "@/lib/format";
import { cn } from "@/lib/cn";

export function ProgressClient() {
  const { records, loaded, reset } = useProgress();

  if (!loaded) {
    return (
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-ink-900" />
          ))}
        </div>
      </Section>
    );
  }

  const byState = (state: string) =>
    sortedLabProjects.filter((p) => records.find((r) => r.slug === p.slug)?.state === state);

  const inProgress = byState("in-progress");
  const completed = byState("completed");
  const notStarted = sortedLabProjects.filter((p) => !records.find((r) => r.slug === p.slug));

  const totalMinutes = completed.reduce((sum, p) => sum + p.estimatedMinutes, 0);
  const skills = [...new Set(completed.flatMap((p) => p.skills))];

  /* --- Nothing started yet --------------------------------------------- */
  if (records.length === 0) {
    return (
      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-dashed border-ink-700 p-10 text-center md:p-16">
          <Icon name="route" className="size-10 text-ink-600" strokeWidth={1.2} />
          <h2 className="font-display text-2xl font-bold text-ink-50">Nothing started yet</h2>
          <p className="max-w-md leading-relaxed text-ink-300">
            Open any project and hit &ldquo;Start this project&rdquo; — it will appear here, and
            you can tick off build steps as you go.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/lab/projects" iconRight="arrow-right">
              Browse projects
            </ButtonLink>
            <ButtonLink href="/lab/tracks" variant="outline">
              Follow a track
            </ButtonLink>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <>
      {/* --- Summary ------------------------------------------------------- */}
      <Section>
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "In progress", value: inProgress.length, icon: "hammer", tone: "text-signal-amber" },
            { label: "Completed", value: completed.length, icon: "check", tone: "text-brand-700" },
            { label: "Build time", value: formatMinutes(totalMinutes), icon: "clock", tone: "text-blueprint-500" },
            { label: "Skills practised", value: skills.length, icon: "sparkles", tone: "text-signal-violet" },
          ].map((stat) => (
            <div key={stat.label} className="surface-card rounded-2xl p-6">
              <Icon name={stat.icon} className={cn("size-5", stat.tone)} />
              <dd className="mt-4 font-display text-3xl font-bold text-ink-50 tnum">{stat.value}</dd>
              <dt className="mt-1 text-sm text-ink-400">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      {/* --- In progress ---------------------------------------------------- */}
      {inProgress.length > 0 && (
        <Section eyebrow="Keep going" title="In progress" className="border-t border-ink-800">
          <div className="flex flex-col gap-4">
            {inProgress.map((project) => {
              const record = records.find((r) => r.slug === project.slug);
              const done = record?.completedSteps?.length ?? 0;
              const percent = Math.round((done / project.steps.length) * 100);

              return (
                <Link
                  key={project.slug}
                  href={`/lab/projects/${project.slug}`}
                  className="surface-card group rounded-2xl p-6 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand-500/45"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <DifficultyBadge level={project.difficulty} />
                        <Badge icon="clock">{formatMinutes(project.estimatedMinutes)}</Badge>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-ink-50">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-400">{project.summary}</p>
                    </div>
                    <Icon
                      name="arrow-right"
                      className="mt-1 size-5 shrink-0 text-ink-500 transition-transform group-hover:translate-x-1 group-hover:text-brand-800"
                      strokeWidth={2}
                    />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span className="text-ink-500">
                        Step {done} of {project.steps.length}
                      </span>
                      <span className="font-semibold text-brand-700 tnum">{percent}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-800">
                      <div
                        className="h-full rounded-full bg-brand-500 transition-[width] duration-500 ease-out-expo"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      {/* --- Completed ------------------------------------------------------ */}
      {completed.length > 0 && (
        <Section
          eyebrow="Done"
          title="Completed projects"
          className="border-t border-ink-800 bg-ink-950/50"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {completed.map((project) => (
              <Link
                key={project.slug}
                href={`/lab/projects/${project.slug}`}
                className="surface-card group rounded-2xl border-brand-500/30 p-6 transition-transform duration-300 ease-out-expo hover:-translate-y-1"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-700 text-white">
                  <Icon name="check" className="size-4.5" strokeWidth={3} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-50">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-400">{project.summary}</p>
              </Link>
            ))}
          </div>

          {skills.length > 0 && (
            <div className="mt-10 border-t border-ink-800 pt-8">
              <h3 className="text-label text-ink-400">Skills you have practised</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} tone="brand">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </Section>
      )}

      {/* --- What next ------------------------------------------------------ */}
      {notStarted.length > 0 && (
        <Section
          eyebrow="What next"
          title="Not started yet"
          description="Based on what you have finished, these are the sensible next steps."
          className="border-t border-ink-800"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notStarted.slice(0, 3).map((project) => {
              const track = sortedTracks.find((t) => t.slug === project.trackSlug);
              return (
                <Link
                  key={project.slug}
                  href={`/lab/projects/${project.slug}`}
                  className="surface-card group rounded-2xl p-6 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-1 hover:border-brand-500/45"
                >
                  <DifficultyBadge level={project.difficulty} />
                  <h3 className="mt-4 font-display text-base font-bold text-ink-50">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-400">{project.summary}</p>
                  {track && <p className="mt-4 text-label text-ink-600">{track.title}</p>}
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      {/* --- Reset ---------------------------------------------------------- */}
      <Section className="border-t border-ink-800">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-ink-800 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-ink-50">Clear your progress</h2>
            <p className="mt-1 text-sm text-ink-400">
              Removes everything above from this browser. This cannot be undone.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (confirm("Clear all your Lab progress? This cannot be undone.")) reset();
            }}
          >
            Clear progress
          </Button>
        </div>
      </Section>
    </>
  );
}
