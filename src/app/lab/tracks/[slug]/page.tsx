import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tracks, getTrack, modulesForTrack } from "@/content/lab/tracks";
import { projectsForTrack } from "@/content/lab/projects";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ContentBlocks } from "@/components/lab/ContentBlocks";
import { LabProjectCard } from "@/components/lab/LabProjectCard";
import { formatMinutes } from "@/lib/format";

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) return {};
  return { title: track.title, description: track.summary };
}

export default async function TrackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const trackModules = modulesForTrack(track.slug);
  const trackProjects = projectsForTrack(track.slug);

  return (
    <>
      <PageHeader eyebrow="Learning track" title={track.title} description={track.description}>
        <div className="flex flex-wrap gap-2">
          <Badge icon="book">{trackModules.length} modules</Badge>
          <Badge icon="hammer">{trackProjects.length} projects</Badge>
        </div>
      </PageHeader>

      {/* --- Modules ------------------------------------------------------- */}
      <Section
        eyebrow="Concepts"
        title="What you need to understand"
        description="Short reads that make the projects make sense. Ten to fifteen minutes each."
      >
        <div className="flex flex-col gap-5">
          {trackModules.map((module, i) => (
            <Reveal key={module.slug} delay={i * 80}>
              <article
                id={module.slug}
                className="surface-card scroll-mt-24 rounded-2xl p-7 md:p-9"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-label rounded-md bg-brand-500/12 px-2 py-1 text-brand-700 ring-1 ring-brand-500/25">
                    Module {i + 1}
                  </span>
                  <DifficultyBadge level={module.difficulty} />
                  <Badge icon="clock">{formatMinutes(module.minutes)}</Badge>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold text-ink-50">{module.title}</h2>
                <p className="mt-2 text-ink-400">{module.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {module.concepts.map((concept) => (
                    <Badge key={concept} tone="blueprint" className="text-[0.6875rem]">
                      {concept}
                    </Badge>
                  ))}
                </div>

                <div className="mt-7 border-t border-ink-800 pt-7">
                  <ContentBlocks blocks={module.sections} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- Projects ------------------------------------------------------ */}
      <Section
        className="border-t border-ink-800 bg-ink-950/50"
        eyebrow="Build it"
        title="Projects in this track"
        description="Now make something. Each guide assumes you have read the modules above, but will remind you where it matters."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {trackProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <LabProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-ink-800">
        <Reveal>
          <div className="flex flex-col gap-5 rounded-2xl border border-brand-500/25 bg-brand-500/6 p-8 md:flex-row md:items-center">
            <Icon name="bot" className="size-8 shrink-0 text-brand-700" strokeWidth={1.8} />
            <p className="flex-1 leading-relaxed text-ink-200">
              Stuck on a concept in this track? Ask the Lab assistant — it knows these modules
              and can explain them a different way.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
