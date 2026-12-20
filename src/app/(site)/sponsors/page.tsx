import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid, Steps } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "For CSR & sponsors",
  description: "Fund a defined batch of kits, supply components, print guides or offer mentors.",
};

const ways = [
  { icon: "layers", title: "Sponsor a batch", text: "Fund kits and guides for an agreed number of students at a named school or NGO." },
  { icon: "cpu", title: "Supply components", text: "Provide parts or discounts against a specific list for a specific build." },
  { icon: "book", title: "Print guides and books", text: "Print companion guides, packaging or Mira Wonders from finished files." },
  { icon: "route", title: "Help with distribution", text: "Move kits to partner schools and community spaces." },
  { icon: "users", title: "Lend your people", text: "Employees can volunteer, review student projects or give a talk." },
  { icon: "building", title: "Offer a space", text: "Open a venue for a workshop, a club or a student showcase." },
];

const process = [
  { title: "Define the cohort", text: "Who the students are, how many, and which partner is delivering." },
  { title: "Agree the materials plan", text: "What is bought, printed and shipped, with costs, before any money moves." },
  { title: "Deliver and report", text: "What was delivered, to whom, what students built, and what went wrong." },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For CSR & sponsors"
        title="Fund something you can count"
        description="Support a defined batch of kits for a defined group of students, and get a plain report of what was delivered."
      >
        <ButtonLink href="/get-involved?audience=corporate" size="lg" iconRight="arrow-right">
          Discuss a sponsorship
        </ButtonLink>
      </PageHeader>
      <Section title="Ways to support">
        <FeatureGrid items={ways} />
      </Section>
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        title="How it works"
        description="We report outputs we can document. We do not turn them into health or community impact figures."
      >
        <Steps items={process} />
      </Section>
      <CtaPanel title="Check our work first" text="See the documented cohort, what students built, and what we have not measured yet.">
        <ButtonLink href="/impact" size="lg">See the evidence</ButtonLink>
        <ButtonLink href="/donate" variant="outline" size="lg">Give as an individual</ButtonLink>
      </CtaPanel>
    </>
  );
}
