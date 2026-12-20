import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { kitBuilds, kitParts } from "@/content/kits";

export const metadata: Metadata = {
  title: "Kits",
  description: "Affordable engineering kits with companion guides, being developed for schools, NGOs and volunteers.",
};

const delivery = [
  { icon: "school", title: "Schools and clubs", text: "Use a kit in a class, a club or a showcase, with a mentor teacher.", href: "/schools-ngos", cta: "For schools" },
  { icon: "handshake", title: "NGOs and community spaces", text: "Prepare your own facilitators to run a build without our core team in the room.", href: "/schools-ngos", cta: "For NGOs" },
  { icon: "building", title: "Sponsors", text: "Fund a batch, supply components or print companion guides for a defined cohort.", href: "/sponsors", cta: "Sponsor a batch" },
];

export default function KitsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kits"
        title="A real build, ready to run again"
        description="We are turning workshop builds into affordable kits with companion guides, so more schools, NGOs and volunteers can run them."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/get-involved?audience=school" size="lg" iconRight="arrow-right">
            Ask about a pilot
          </ButtonLink>
          <Badge tone="amber">In development</Badge>
        </div>
      </PageHeader>

      <Section title="What goes into a ThinkSmiths kit" description="The standard we are building every kit to.">
        <FeatureGrid items={kitParts} />
      </Section>

      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        title="The builds behind them"
        description="These come from our workshops. The air purifier is our starting example, and the others could follow."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kitBuilds.map((build) => (
            <Card key={build.title} href={build.href} className="p-7">
              <div className="flex items-center justify-between gap-3">
                <Icon name={build.icon} className="size-6 text-brand-700" />
                <Badge tone={build.kit ? "amber" : "neutral"}>
                  {build.kit ? "First kit, in development" : "Workshop build"}
                </Badge>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{build.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">{build.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Who can use them">
        <FeatureGrid items={delivery} />
      </Section>

      <CtaPanel title="Finished a build?" text="Learn the idea behind it in the Lab, or ask Mira what you could change.">
        <ButtonLink href="/lab" size="lg">Open the Lab</ButtonLink>
        <ButtonLink href="/mira/build" variant="outline" size="lg">Change one thing</ButtonLink>
      </CtaPanel>
    </>
  );
}
