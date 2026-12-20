import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/site/PageHeader";
import { LabProjectCard } from "@/components/lab/LabProjectCard";
import { sortedLabProjects } from "@/content/lab/projects";
import { sortedTracks } from "@/content/lab/tracks";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every ThinkSmiths Lab build guide, with difficulty, time, cost, skills, and materials shown upfront.",
};

export default function LabProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project modules"
        title="Every build guide"
        description="Difficulty, time, cost, skills, and materials are on every card, so you can decide before you commit an afternoon."
      />

      {sortedTracks.map((track, trackIndex) => {
        const projects = sortedLabProjects.filter((p) => p.trackSlug === track.slug);
        if (projects.length === 0) return null;

        return (
          <Section
            key={track.slug}
            eyebrow={trackIndex === 0 ? "By track" : undefined}
            title={track.title}
            description={track.summary}
            className={trackIndex % 2 === 1 ? "border-y border-ink-800 bg-ink-950/50" : undefined}
          >
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 70}>
                  <LabProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
