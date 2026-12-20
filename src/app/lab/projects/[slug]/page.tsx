import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { labProjects, getLabProject } from "@/content/lab/projects";
import { getTrack } from "@/content/lab/tracks";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ContentBlocks } from "@/components/lab/ContentBlocks";
import { ProjectSteps, ProjectStatusControl, SubmissionForm } from "@/components/lab/ProjectClient";
import { formatInr, formatMinutes } from "@/lib/format";

export function generateStaticParams() {
  return labProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getLabProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

const safetyCopy = {
  low: { tone: "brand" as const, label: "Low risk", icon: "shield" },
  moderate: { tone: "amber" as const, label: "Moderate risk", icon: "shield-alert" },
  "adult-required": { tone: "rose" as const, label: "Adult required", icon: "shield-alert" },
};

const hazardLabels: Record<string, string> = {
  electricity: "Low-voltage electricity",
  "sharp-tools": "Sharp tools",
  heat: "Heat",
  chemicals: "Chemicals",
  "power-tools": "Power tools",
};

export default async function LabProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getLabProject(slug);
  if (!project) notFound();

  const track = getTrack(project.trackSlug);
  const safety = safetyCopy[project.safety.level];
  const materialsTotal = project.materials.reduce((sum, m) => sum + (m.approxCostInr ?? 0), 0);

  return (
    <>
      {/* --- Header -------------------------------------------------------- */}
      <section className="relative overflow-hidden border-b border-ink-800">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        </div>

        <div className="container-page py-14 md:py-20">
          <Reveal>
            {track && (
              <Link
                href={`/lab/tracks/${track.slug}`}
                className="group inline-flex items-center gap-2 text-label text-brand-700 hover:text-brand-800"
              >
                <Icon name="arrow-right" className="size-3.5 rotate-180" strokeWidth={2.4} />
                {track.title}
              </Link>
            )}

            <h1 className="mt-5 max-w-3xl text-display-sm text-ink-50 md:text-display-md">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              <DifficultyBadge level={project.difficulty} />
              <Badge icon="clock">{formatMinutes(project.estimatedMinutes)}</Badge>
              <Badge icon="rupee">About {formatInr(project.approxCostInr)}</Badge>
              <Badge tone={safety.tone} icon={safety.icon}>
                {safety.label}
              </Badge>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          {/* --- Main column ------------------------------------------------ */}
          <div className="min-w-0">
            {/* What you build / why it matters */}
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink-50">What you will build</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-300">{project.whatYouBuild}</p>

              <h2 className="mt-12 font-display text-2xl font-bold text-ink-50">Why it matters</h2>
              <p className="mt-4 leading-relaxed text-ink-300">{project.whyItMatters}</p>
            </Reveal>

            {/* Learning outcomes */}
            <Reveal delay={60}>
              <h2 className="mt-12 font-display text-2xl font-bold text-ink-50">
                What you will learn
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {project.learningOutcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <Icon
                      name="check"
                      className="mt-0.5 size-5 shrink-0 text-brand-700"
                      strokeWidth={2.4}
                    />
                    <span className="leading-relaxed text-ink-200">{outcome}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Safety — before materials, deliberately */}
            <Reveal delay={80}>
              <section id="safety" className="mt-14 scroll-mt-24">
                <div
                  className={`rounded-2xl border p-7 md:p-8 ${
                    project.safety.level === "adult-required"
                      ? "border-signal-rose/35 bg-signal-rose/8"
                      : project.safety.level === "moderate"
                        ? "border-signal-amber/30 bg-signal-amber/8"
                        : "border-ink-700 bg-ink-950"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      name="shield-alert"
                      className={`size-7 ${
                        project.safety.level === "adult-required"
                          ? "text-signal-rose"
                          : project.safety.level === "moderate"
                            ? "text-signal-amber"
                            : "text-ink-300"
                      }`}
                    />
                    <h2 className="font-display text-xl font-bold text-ink-50">
                      Safety — read before you start
                    </h2>
                  </div>

                  {project.safety.hazards.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.safety.hazards.map((hazard) => (
                        <Badge key={hazard} tone="rose" icon="alert">
                          {hazardLabels[hazard] ?? hazard}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 flex flex-col gap-3">
                    {project.safety.instructions.map((instruction) => (
                      <li key={instruction} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-current opacity-60"
                        />
                        <span className="leading-relaxed text-ink-200">{instruction}</span>
                      </li>
                    ))}
                  </ul>

                  {project.safety.level === "adult-required" && (
                    <p className="mt-5 border-t border-current/20 pt-5 text-sm font-semibold text-signal-rose">
                      An adult must be present for this project. Do not start it alone.
                    </p>
                  )}
                </div>
              </section>
            </Reveal>

            {/* Materials */}
            <Reveal delay={100}>
              <section id="materials" className="mt-14 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-ink-50">What you need</h2>
                <div className="mt-6 overflow-x-auto rounded-2xl border border-ink-800">
                  <table className="w-full min-w-lg border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink-800 bg-ink-950">
                        <th className="px-4 py-3 text-label text-ink-400">Item</th>
                        <th className="px-4 py-3 text-label text-ink-400">Qty</th>
                        <th className="px-4 py-3 text-right text-label text-ink-400">Approx cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.materials.map((material) => (
                        <tr key={material.name} className="border-b border-ink-800/70 last:border-0">
                          <td className="px-4 py-3">
                            <span className="font-medium text-ink-100">{material.name}</span>
                            {material.likelyOnHand && (
                              <Badge className="ml-2 text-[0.625rem]">Probably at home</Badge>
                            )}
                            {material.notes && (
                              <p className="mt-1 text-xs text-ink-500">{material.notes}</p>
                            )}
                          </td>
                          <td className="px-4 py-3 text-ink-300">{material.quantity}</td>
                          <td className="px-4 py-3 text-right text-ink-300 tnum">
                            {material.approxCostInr === 0
                              ? "Free"
                              : material.approxCostInr
                                ? formatInr(material.approxCostInr)
                                : "—"}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-ink-950">
                        <td colSpan={2} className="px-4 py-3 font-semibold text-ink-100">
                          Total
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-brand-700 tnum">
                          {formatInr(materialsTotal)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {project.tools && project.tools.length > 0 && (
                  <>
                    <h3 className="mt-8 font-display text-lg font-bold text-ink-50">Tools</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {project.tools.map((tool) => (
                        <li key={tool.name} className="flex gap-3 text-sm">
                          <Icon name="wrench" className="mt-0.5 size-4 shrink-0 text-ink-500" />
                          <span className="text-ink-200">
                            <span className="font-medium text-ink-100">{tool.name}</span>
                            {" — "}
                            {tool.quantity}
                            {tool.notes && (
                              <span className="text-ink-400"> · {tool.notes}</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            </Reveal>

            {/* Steps */}
            <Reveal delay={120}>
              <section id="steps" className="mt-14 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-ink-50">Build it</h2>
                <p className="mt-3 text-ink-400">
                  Tick each step as you finish it — your progress is saved on this device.
                </p>
                <div className="mt-7">
                  <ProjectSteps project={project} />
                </div>
              </section>
            </Reveal>

            {/* Testing */}
            <Reveal delay={140}>
              <section id="testing" className="mt-14 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-ink-50">Test it</h2>
                <div className="mt-6">
                  <ContentBlocks blocks={project.testing} />
                </div>
              </section>
            </Reveal>

            {/* Common mistakes */}
            <Reveal delay={160}>
              <section id="mistakes" className="mt-14 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-ink-50">
                  When it does not work
                </h2>
                <p className="mt-3 text-ink-400">
                  These are the things that actually go wrong, in rough order of frequency.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  {project.commonMistakes.map((item) => (
                    <details
                      key={item.mistake}
                      className="surface-card group/details rounded-xl px-5 py-4 [&[open]]:border-brand-500/30"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-medium text-ink-100 marker:content-none">
                        <span className="flex gap-3">
                          <Icon
                            name="alert"
                            className="mt-0.5 size-4.5 shrink-0 text-signal-amber"
                          />
                          {item.mistake}
                        </span>
                        <Icon
                          name="chevron-down"
                          className="size-4 shrink-0 text-ink-500 transition-transform group-open/details:rotate-180"
                          strokeWidth={2.2}
                        />
                      </summary>
                      <p className="mt-3 border-t border-ink-800 pt-3 pl-7 text-sm leading-relaxed text-ink-300">
                        {item.fix}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Extensions */}
            <Reveal delay={180}>
              <section id="extensions" className="mt-14 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-ink-50">Take it further</h2>
                <p className="mt-3 text-ink-400">
                  Finished and it worked? These are harder, and more interesting.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.extensions.map((extension) => (
                    <div key={extension.title} className="surface-card rounded-2xl p-6">
                      <DifficultyBadge level={extension.difficulty} />
                      <h3 className="mt-4 font-display text-base font-bold text-ink-50">
                        {extension.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-300">
                        {extension.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Submission */}
            {project.acceptsSubmissions && (
              <Reveal delay={200}>
                <section id="submit" className="mt-14 scroll-mt-24">
                  <h2 className="font-display text-2xl font-bold text-ink-50">Submit your build</h2>
                  <p className="mt-3 max-w-2xl text-ink-400">
                    Send it in and a mentor will give you real feedback. Half-working builds are
                    welcome — the &ldquo;what went wrong&rdquo; box is the part we read first.
                  </p>
                  <div className="mt-7">
                    <SubmissionForm project={project} />
                  </div>
                </section>
              </Reveal>
            )}
          </div>

          {/* --- Sidebar ---------------------------------------------------- */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <Reveal delay={100}>
              <div className="surface-card rounded-2xl p-6">
                <ProjectStatusControl project={project} />

                <dl className="mt-6 divide-y divide-ink-800 border-t border-ink-800 pt-2">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-label text-ink-400">Difficulty</dt>
                    <dd className="text-sm font-medium text-ink-100 capitalize">
                      {project.difficulty}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-label text-ink-400">Time</dt>
                    <dd className="text-sm font-medium text-ink-100 tnum">
                      {formatMinutes(project.estimatedMinutes)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-label text-ink-400">Cost</dt>
                    <dd className="text-sm font-medium text-ink-100 tnum">
                      ~{formatInr(project.approxCostInr)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-label text-ink-400">Steps</dt>
                    <dd className="text-sm font-medium text-ink-100 tnum">
                      {project.steps.length}
                    </dd>
                  </div>
                </dl>

                <nav aria-label="On this page" className="mt-6 border-t border-ink-800 pt-5">
                  <p className="text-label text-ink-500">On this page</p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {[
                      { href: "#safety", label: "Safety" },
                      { href: "#materials", label: "What you need" },
                      { href: "#steps", label: "Build it" },
                      { href: "#testing", label: "Test it" },
                      { href: "#mistakes", label: "When it does not work" },
                      { href: "#extensions", label: "Take it further" },
                      ...(project.acceptsSubmissions
                        ? [{ href: "#submit", label: "Submit your build" }]
                        : []),
                    ].map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="text-sm text-ink-400 transition-colors hover:text-brand-800"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-6 border-t border-ink-800 pt-5">
                  <p className="text-label text-ink-500">Skills</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.skills.map((skill) => (
                      <Badge key={skill} tone="blueprint" className="text-[0.6875rem]">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-brand-500/25 bg-brand-500/6 p-5">
                <Icon name="bot" className="size-5 text-brand-700" strokeWidth={1.8} />
                <p className="mt-3 text-sm leading-relaxed text-ink-200">
                  Stuck? The Lab assistant knows this guide and can help you debug it.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>

      <Section className="border-t border-ink-800 bg-ink-950/50">
        <Reveal className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-ink-50">Finished this one?</h2>
            <p className="mt-2 text-ink-400">There are more projects waiting.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/lab/projects" iconRight="arrow-right">
              More projects
            </ButtonLink>
            <ButtonLink href="/lab/challenges" variant="outline">
              Try a challenge
            </ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
