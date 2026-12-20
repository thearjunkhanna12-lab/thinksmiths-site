import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Gallery } from "@/components/site/Gallery";
import { sortedPress, hasPress, pressKit, boilerplate } from "@/content/press";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Media & press",
  description:
    "Press coverage, press kit, boilerplate, and media contact for ThinkSmiths.",
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Media & press"
        title="Press resources"
        description="Everything a journalist needs in one place — boilerplate, logos, photography, and how to reach us."
      >
        <ButtonLink href={`mailto:${site.email}`} size="lg" iconLeft="mail">
          Media enquiries
        </ButtonLink>
      </PageHeader>

      {/* --- Coverage or honest empty state -------------------------------- */}
      <Section eyebrow="Coverage" title={hasPress ? "In the press" : "No coverage yet"}>
        {hasPress ? (
          <div className="flex flex-col gap-4">
            {sortedPress.map((item, i) => (
              <Reveal key={item.id} delay={i * 60}>
                <article className="surface-card group flex flex-col gap-4 rounded-2xl p-7 transition-colors hover:border-brand-500/40 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge tone="brand">{item.outlet}</Badge>
                      <span className="text-label text-ink-500">{formatDate(item.date)}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink-50">
                      {item.title}
                    </h3>
                    {item.excerpt && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-300">{item.excerpt}</p>
                    )}
                  </div>
                  {item.href && (
                    <ButtonLink
                      href={item.href}
                      external
                      variant="outline"
                      size="sm"
                      iconRight="external-link"
                      className="shrink-0"
                    >
                      Read
                    </ButtonLink>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-dashed border-ink-700 p-10 text-center md:p-16">
              <Icon name="file" className="size-10 text-ink-600" strokeWidth={1.2} />
              <h2 className="font-display text-2xl font-bold text-ink-50">
                Nothing to list here yet
              </h2>
              <p className="max-w-xl leading-relaxed text-ink-300">
                We have not been covered yet, and we are not going to pad this page to look like
                we have. If you are writing about student-led engineering education, we will make
                ourselves useful — sources for our figures, background, and people to talk to.
              </p>
              <ButtonLink href={`mailto:${site.email}`} iconLeft="mail">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        )}
      </Section>

      {/* --- Press kit ------------------------------------------------------ */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Press kit"
        title="Assets and information"
        description="Available on request while we finalise a hosted download bundle."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pressKit.map((item, i) => (
            <Reveal key={item.id} delay={i * 70}>
              <div className="surface-card h-full rounded-2xl p-7">
                <Icon name={item.icon} className="size-6 text-brand-700" />
                <h3 className="mt-5 font-display text-base font-bold text-ink-50">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 surface-card rounded-2xl p-8">
            <h3 className="text-label text-ink-400">Boilerplate — approved description</h3>
            <p className="mt-5 leading-relaxed text-ink-100">{boilerplate}</p>
            <p className="mt-5 border-t border-ink-800 pt-5 text-xs text-ink-500">
              Please use this wording verbatim when describing ThinkSmiths in an article.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* --- Imagery -------------------------------------------------------- */}
      <Section
        eyebrow="Imagery"
        title="Workshop photography"
        description="Ask us before using any photograph. We check consent for each image first."
      >
        <Reveal>
          <Gallery />
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 text-sm text-ink-500">
            Photographs of identifiable students are published only with school or guardian
            consent. Please do not crop or caption images in a way that identifies a minor by
            name or school without checking with us first.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">Writing about us?</h2>
            <p className="mt-3 text-ink-300">
              We will give you real figures with their sources, and students
              who can explain their own builds.
            </p>
          </div>
          <ButtonLink href={`mailto:${site.email}`} size="lg" iconLeft="mail" className="shrink-0">
            {site.email}
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
