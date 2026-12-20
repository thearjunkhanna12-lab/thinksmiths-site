import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProject } from "@/content/projects";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/site/ProjectCard";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow={project.category} title={project.title} description={project.summary}>
        <div className="flex flex-wrap gap-2">
          <Badge tone={project.status === "active" ? "brand" : project.status === "in-development" ? "amber" : "neutral"}>
            {project.status === "active"
              ? "Active project"
              : project.status === "in-development"
                ? "In development"
                : "Archived"}
          </Badge>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-ink-50">About this project</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-300">{project.description}</p>

              {project.outcomes && (
                <>
                  <h3 className="mt-12 font-display text-xl font-bold text-ink-50">
                    What students take away
                  </h3>
                  <ul className="mt-5 flex flex-col gap-3">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-3 text-ink-200">
                        <Icon
                          name="check"
                          className="mt-0.5 size-5 shrink-0 text-brand-700"
                          strokeWidth={2.4}
                        />
                        <span className="leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="surface-card sticky top-24 rounded-2xl p-7">
              <h3 className="text-label text-ink-400">At a glance</h3>
              <dl className="mt-5 divide-y divide-ink-800">
                {project.facts?.map((fact) => (
                  <div key={fact.label} className="py-3.5 first:pt-0">
                    <dt className="text-xs text-ink-500">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink-100">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-3">
                <ButtonLink href="/get-involved?audience=school" size="sm" iconRight="arrow-right">
                  Run this with your students
                </ButtonLink>
                <ButtonLink href="/lab/projects" variant="outline" size="sm">
                  Build it in the Lab
                </ButtonLink>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      <Section
        className="border-t border-ink-800 bg-ink-950/50"
        eyebrow="More projects"
        title="Other things we work on"
        action={
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            All projects
            <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
          </Link>
        }
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((other, i) => (
            <Reveal key={other.slug} delay={i * 70}>
              <ProjectCard project={other} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
