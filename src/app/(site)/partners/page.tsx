import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { partners, partnersByKind, hasPartners, partnershipOffers } from "@/content/partners";

export const metadata: Metadata = {
  title: "Partners & recognition",
  description:
    "Schools, community organisations, and companies that work with ThinkSmiths — and how a partnership actually works.",
};

export default function PartnersPage() {
  const recognitions = partnersByKind("recognition");
  const organisations = partners.filter((p) => p.kind !== "recognition");

  return (
    <>
      <PageHeader
        eyebrow="Partners & recognition"
        title="Who we work with"
        description="ThinkSmiths grows through organisations that bring students, space, parts, print or expertise. These are our confirmed collaborators, and the ways you could join them."
      />

      {/* --- Partner logos or honest empty state --------------------------- */}
      {hasPartners ? (
        <>
          <Section eyebrow="Organisations" title="Confirmed collaborators">
            <Reveal>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-800 bg-ink-800 sm:grid-cols-2">
                {organisations.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex min-h-32 flex-col items-center justify-center gap-3 bg-ink-1000 p-6 text-center"
                  >
                    {partner.logo ? (
                      <Image
                        src={partner.logo.src}
                        alt={partner.logo.alt}
                        width={partner.logo.width ?? 140}
                        height={partner.logo.height ?? 44}
                        className="h-10 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
                      />
                    ) : (
                      <span className="text-sm font-medium text-ink-300">{partner.name}</span>
                    )}
                    {partner.description && (
                      <span className="text-xs text-ink-500">{partner.description}</span>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </Section>

          {recognitions.length > 0 && (
            <Section
              className="border-y border-ink-800 bg-ink-950/50"
              eyebrow="Recognition"
              title="Awards and acknowledgements"
            >
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {recognitions.map((item, i) => (
                  <Reveal key={item.id} delay={i * 70}>
                    <div className="surface-card h-full rounded-2xl p-7">
                      <Icon name="trophy" className="size-6 text-signal-amber" />
                      <h3 className="mt-5 font-display text-lg font-bold text-ink-50">
                        {item.name}
                      </h3>
                      {item.year && <Badge className="mt-3">{item.year}</Badge>}
                      {item.description && (
                        <p className="mt-3 text-sm leading-relaxed text-ink-300">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </Section>
          )}
        </>
      ) : (
        <Section>
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-dashed border-ink-700 p-10 text-center md:p-16">
              <Icon name="handshake" className="size-10 text-ink-600" strokeWidth={1.2} />
              <h2 className="font-display text-2xl font-bold text-ink-50">
                We are building these relationships now
              </h2>
              <p className="max-w-xl leading-relaxed text-ink-300">
                ThinkSmiths is early. We would rather leave this space empty than fill it with
                logos we have not earned. Below is exactly what working with us involves — if it
                fits, one message starts it.
              </p>
              <ButtonLink href="/get-involved" iconRight="arrow-right">
                Start a partnership
              </ButtonLink>
            </div>
          </Reveal>
        </Section>
      )}

      {/* --- How partnerships work ----------------------------------------- */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Partnership"
        title="Three ways to work with us"
        description="Each one is a different commitment. All of them end with more students building things."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {partnershipOffers.map((offer, i) => (
            <Reveal key={offer.id} delay={i * 90}>
              <div className="surface-card flex h-full flex-col rounded-2xl p-8">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                  <Icon name={offer.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink-50">{offer.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-300">{offer.description}</p>

                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-ink-800 pt-6">
                  {offer.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <Icon
                        name="check"
                        className="mt-0.5 size-4.5 shrink-0 text-brand-700"
                        strokeWidth={2.4}
                      />
                      <span className="text-sm leading-relaxed text-ink-200">{point}</span>
                    </li>
                  ))}
                </ul>

                <ButtonLink href={offer.href} variant="outline" size="sm" className="mt-7 w-full">
                  {offer.title === "Corporate & CSR" ? "Discuss CSR" : `Partner as a ${offer.title.split(" ")[0].toLowerCase()}`}
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* --- What we commit to --------------------------------------------- */}
      <Section
        eyebrow="Our side"
        title="What we commit to"
        description="A partnership is a two-way obligation. Here is ours, in writing."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: "hammer",
              title: "We bring a repeatable model",
              text: "Kits and guides, a learning structure, and help preparing your facilitators. We agree roles with you before anything starts.",
            },
            {
              icon: "book",
              title: "You keep the guides",
              text: "Companion guides stay with you, and Lab guides are free to use, so your team can run a build again.",
            },
            {
              icon: "chart",
              title: "You get a straight report",
              text: "What was delivered, to how many students, and what did not go to plan.",
            },
            {
              icon: "shield",
              title: "Safety is not optional",
              text: "Safety notes with every build, and an adult present for tools, heat and anything that plugs in.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="flex h-full gap-4 rounded-2xl border border-ink-800 p-7">
                <Icon name={item.icon} className="size-6 shrink-0 text-brand-700" />
                <div>
                  <h3 className="font-display text-base font-bold text-ink-50">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-ink-800">
        <Reveal className="surface-card flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">
              Interested in working together?
            </h2>
            <p className="mt-3 text-ink-300">
              Tell us who your students are and what you can offer. We will come back with a
              concrete proposal, not a brochure.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/get-involved" size="lg" iconRight="arrow-right">
              Get involved
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Contact us
            </ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
