import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "For students",
  description: "Learn a skill, build a project, or work on a problem you noticed. A phone is enough to start.",
};

const start = [
  { icon: "graduation-cap", title: "Learn a skill", text: "Short missions and lessons on circuits, sensors, code and materials.", href: "/lab", cta: "Start learning" },
  { icon: "lightbulb", title: "Build an idea", text: "Tell Mira what you noticed and answer one question at a time.", href: "/mira/build", cta: "Talk it through" },
  { icon: "hammer", title: "Make something", text: "Step-by-step guides with cost, time and materials listed up front.", href: "/lab/projects", cta: "Pick a project" },
  { icon: "trophy", title: "Take a challenge", text: "Open briefs with real limits on cost, weight or materials.", href: "/lab/challenges", cta: "See challenges" },
  { icon: "book", title: "Read the story", text: "Follow Mira through nine builds that do not always work first time.", href: "/mira-wonders", cta: "Mira Wonders" },
  { icon: "handshake", title: "Ask for help", text: "Stuck on a project or need a mentor? Tell us what you have tried.", href: "/get-involved?audience=student", cta: "Contact us" },
];

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For students"
        title="Start with what you have"
        description="You do not need a lab, a laptop or a perfect idea. A phone and something you are curious about will do."
      />
      <Section>
        <FeatureGrid items={start} />
      </Section>
      <CtaPanel title="Not sure where to begin?" text="Think of one thing that annoyed you today. That is enough.">
        <ButtonLink href="/mira/build" size="lg">Tell Mira what you noticed</ButtonLink>
      </CtaPanel>
    </>
  );
}
