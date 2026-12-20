import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { sortedProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The problems ThinkSmiths works on with students — heat, air, water, waste and energy.",
};

export default function ProjectsPage() {
  const active = sortedProjects.filter((p) => p.status !== "archived");
  const archived = sortedProjects.filter((p) => p.status === "archived");

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Problems worth solving"
        description="Each project is a real problem students can see around them, broken into something they can actually build, test, and improve in an afternoon."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {active.map((project, i) => (
            <Reveal key={project.slug} delay={i * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      {archived.length > 0 && (
        <Section
          className="border-t border-ink-800 bg-ink-950/50"
          eyebrow="Archive"
          title="Earlier work"
          description="Projects we have run before and learned from, but are not currently offering."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {archived.map((project, i) => (
              <Reveal key={project.slug} delay={i * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">
              Want to build one of these yourself?
            </h2>
            <p className="mt-3 text-ink-300">
              The Lab has step-by-step guides for these builds, with materials, costs, and an
              assistant to help when you get stuck.
            </p>
          </div>
          <ButtonLink href="/lab/projects" size="lg" iconRight="arrow-right" className="shrink-0">
            Browse Lab projects
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
