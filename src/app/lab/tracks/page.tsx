import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/site/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { sortedTracks, modulesForTrack } from "@/content/lab/tracks";
import { projectsForTrack } from "@/content/lab/projects";
import { formatMinutes } from "@/lib/format";

export const metadata: Metadata = {
  title: "Learning tracks",
  description:
    "Ordered paths through ThinkSmiths Lab — concepts and projects arranged so each one builds on the last.",
};

export default function TracksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Learning tracks"
        title="Follow a path"
        description="A track is an ordered route through concepts and projects. You do not have to follow one — but if you are not sure where to start, this is the answer."
      />

      <Section>
        <div className="flex flex-col gap-6">
          {sortedTracks.map((track, i) => {
            const trackModules = modulesForTrack(track.slug);
            const trackProjects = projectsForTrack(track.slug);
            const totalMinutes =
              trackModules.reduce((sum, m) => sum + m.minutes, 0) +
              trackProjects.reduce((sum, p) => sum + p.estimatedMinutes, 0);

            return (
              <Reveal key={track.slug} delay={i * 90}>
                <Card href={`/lab/tracks/${track.slug}`} className="p-8 md:p-10">
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                          <Icon name={track.icon} className="size-6" />
                        </span>
                        <div>
                          <h2 className="font-display text-2xl font-bold text-ink-50">
                            {track.title}
                          </h2>
                          <p className="mt-0.5 text-sm text-ink-400">{track.summary}</p>
                        </div>
                      </div>

                      <p className="mt-6 max-w-2xl leading-relaxed text-ink-300">
                        {track.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        <Badge icon="book">{trackModules.length} modules</Badge>
                        <Badge icon="hammer">{trackProjects.length} projects</Badge>
                        <Badge icon="clock">{formatMinutes(totalMinutes)} total</Badge>
                      </div>
                    </div>

                    {/* Path preview */}
                    <ol className="w-full shrink-0 rounded-2xl border border-ink-800 bg-ink-1000/60 p-5 lg:w-80">
                      <li className="text-label mb-3 text-ink-500">The path</li>
                      {[
                        ...trackModules.map((m) => ({ label: m.title, icon: "book" })),
                        ...trackProjects.map((p) => ({ label: p.title, icon: "hammer" })),
                      ].map((item, index, all) => (
                        <li key={item.label} className="relative flex gap-3 pb-3 last:pb-0">
                          {index < all.length - 1 && (
                            <span
                              aria-hidden
                              className="absolute left-[0.6875rem] top-6 h-full w-px bg-ink-800"
                            />
                          )}
                          <span className="relative z-10 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-ink-900 text-ink-400 ring-1 ring-ink-700">
                            <Icon name={item.icon} className="size-3" strokeWidth={2} />
                          </span>
                          <span className="text-sm leading-tight text-ink-300">{item.label}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
