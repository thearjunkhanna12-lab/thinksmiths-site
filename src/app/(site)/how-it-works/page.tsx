import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid, Steps } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How ThinkSmiths works",
  description: "How a student goes from noticing a problem to building, testing and improving a solution.",
};

const path = [
  { title: "Meet a real problem", text: "Through a workshop, a school, the Mira Wonders book, or this website." },
  { title: "Learn one useful thing", text: "A Lab mission, a chapter or a kit guide. Short enough for a phone." },
  { title: "Build something", text: "With simple, affordable parts. A low cost is part of the design brief." },
  { title: "Test it honestly", text: "Measure it, watch someone use it, and write down what failed." },
  { title: "Bring your own idea", text: "Mira asks one question at a time, so a rough thought becomes a clear problem." },
  { title: "Improve and share", text: "Change one thing because of the evidence, then ask for feedback or support." },
];

const parts = [
  { icon: "hammer", title: "Kits and workshops", text: "Physical builds with guides that schools, NGOs and volunteers can run again.", href: "/kits", cta: "See kits" },
  { icon: "graduation-cap", title: "ThinkSmiths Lab", text: "The structured learning engine: missions, lessons, code and build guides.", href: "/lab", cta: "Start learning" },
  { icon: "lightbulb", title: "Mira", text: "The open-ended side: turn something you noticed into a tested idea.", href: "/mira", cta: "Meet Mira" },
  { icon: "book", title: "Mira Wonders", text: "A story that teaches the same way of thinking to readers of about 10 to 14.", href: "/mira-wonders", cta: "About the book" },
];

const links = [
  { icon: "book", title: "Finished the book?", text: "Tell Mira about one problem you noticed today.", href: "/mira/build", cta: "Build an idea" },
  { icon: "cpu", title: "Learned a skill in the Lab?", text: "Use it on a problem in your own community.", href: "/mira/build", cta: "Build an idea" },
  { icon: "puzzle", title: "Idea needs a new skill?", text: "Find the Lab guide on circuits, sensors, materials or testing.", href: "/lab/tracks", cta: "See Lab tracks" },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How ThinkSmiths works"
        title="Notice a problem. Build something. Find out if it works."
        description="ThinkSmiths began with hands-on workshops. Now the same method runs through kits, an online Lab, a story and a guide called Mira."
      />
      <Section title="The path a student takes">
        <Steps items={path} />
      </Section>
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        title="Four ways in, one way of thinking"
        description="Students can start anywhere. Each part leads to the others."
      >
        <FeatureGrid items={parts} className="lg:grid-cols-2" />
      </Section>
      <Section title="What to do next, wherever you are">
        <FeatureGrid items={links} />
      </Section>
      <CtaPanel title="Choose your pathway" text="Learn a skill, or begin with a problem you already care about.">
        <ButtonLink href="/lab" size="lg">Start learning</ButtonLink>
        <ButtonLink href="/mira/build" variant="outline" size="lg">Build an idea</ButtonLink>
      </CtaPanel>
    </>
  );
}
