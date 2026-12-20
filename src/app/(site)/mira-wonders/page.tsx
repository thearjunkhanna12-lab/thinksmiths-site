import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Mira Wonders",
  description: "Mira Wonders: A ThinkSmiths Story. A full-colour story about noticing, building and testing, for readers of about 10 to 14.",
};

const projects = [
  { title: "Matka cooling", text: "Mira notices something surprising and asks who needs cooling." },
  { title: "Bottle insulation", text: "Getting a result is one thing. Keeping it is another." },
  { title: "Vibration drawing robot", text: "Change one thing and the whole drawing changes." },
  { title: "Wind to electricity", text: "What happens if you run an idea backwards?" },
  { title: "Clay refrigerator", text: "Mira uses AI for the first time, and learns that context matters." },
  { title: "Plant cuttings", text: "Quality, trust and a first small earning." },
  { title: "Layered water filter", text: "Clear water is not always safe water. How would you check?" },
  { title: "Fruit ripening", text: "The problem people describe is not always the real one." },
  { title: "Air purifier", text: "Everything she has learned meets one hard, real problem." },
];

const readers = [
  { icon: "user", title: "For readers", text: "A story first. The science, AI and enterprise live inside the plot, not in textbook boxes." },
  { icon: "school", title: "For teachers", text: "Predictions, notebook sketches and questions you can stop and discuss together." },
  { icon: "heart", title: "For families", text: "Mira is 14, curious, and often wrong at first. She gets better by testing, listening and trying again." },
];

export default function MiraWondersPage() {
  return (
    <>
      <PageHeader
        eyebrow="The book"
        title="Mira Wonders: A ThinkSmiths Story"
        description="Mira is not a genius. She notices things, asks better questions, and tries again when it fails. A full-colour story for readers of about 10 to 14."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/mira/build" size="lg" iconRight="arrow-right">
            Try Mira&apos;s first question
          </ButtonLink>
          <Badge tone="amber">In production</Badge>
        </div>
      </PageHeader>

      <Section title="Nine builds, one way of thinking" description="Each project in the story adds one more habit.">
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.title} className="flex gap-4 border-t border-ink-800 py-6">
              <span className="font-display text-sm font-bold text-brand-700 tnum">{i + 1}</span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink-50">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-300">{project.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-ink-800 bg-ink-950/50" title="Who it is for">
        <FeatureGrid items={readers} />
      </Section>

      <CtaPanel
        title="The first problem I want to solve"
        text="That is where the book leaves you. Tell Mira what you noticed, or learn a skill in the Lab."
      >
        <ButtonLink href="/mira/build" size="lg">Build an idea</ButtonLink>
        <ButtonLink href="/lab" variant="outline" size="lg">Open the Lab</ButtonLink>
        <ButtonLink href="/contact" variant="ghost" size="lg">Ask about the book</ButtonLink>
      </CtaPanel>
    </>
  );
}
