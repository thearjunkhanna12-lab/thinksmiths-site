import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaPanel, FeatureGrid, Steps } from "@/components/site/blocks";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "For schools & NGOs",
  description: "Run hands-on engineering builds with your students, using kits, the Lab and Mira.",
};

const options = [
  { icon: "hammer", title: "Host a workshop", text: "A facilitated session where students build and test something.", href: "/workshops", cta: "See formats" },
  { icon: "puzzle", title: "Pilot a kit", text: "Try a build with its companion guide and tell us what needs fixing.", href: "/kits", cta: "About kits" },
  { icon: "users", title: "Start a club", text: "Use Lab missions and Mira's questions as a regular activity, at your own pace.", href: "/lab", cta: "See the Lab" },
];

const process = [
  { title: "Tell us about your students", text: "Age group, number of students, the space you have and the dates that suit." },
  { title: "Choose a build together", text: "We match it to what your students have done before, and go through the safety notes." },
  { title: "Agree who does what", text: "You bring students, a space and a responsible adult. We bring the build, the guide and facilitator support." },
  { title: "Run it", text: "Students build, test, change one thing and explain what happened." },
  { title: "Keep going", text: "Students carry on in the Lab or with Mira. A phone is enough." },
  { title: "Review it honestly", text: "We record what was delivered and what did not work, and improve the next one." },
];

const roles = [
  { icon: "school", title: "Schools", text: "Best with a mentor teacher and a regular slot. Start with one class or club.", href: "/get-involved?audience=school", cta: "Request a pilot" },
  { icon: "handshake", title: "NGOs and community spaces", text: "Best with two or three facilitators who want to run builds themselves.", href: "/get-involved?audience=ngo", cta: "Partner with us" },
];

export default function SchoolsPage() {
  return (
    <>
      <PageHeader
        eyebrow="For schools & NGOs"
        title="Hands-on builds your own team can run"
        description="Start with one session. The aim is for your teachers or facilitators to be able to run the next one."
      >
        <ButtonLink href="/get-involved?audience=school" size="lg" iconRight="arrow-right">
          Request a pilot
        </ButtonLink>
      </PageHeader>
      <Section title="Three ways to start">
        <FeatureGrid items={options} />
      </Section>
      <Section className="border-y border-ink-800 bg-ink-950/50" title="How we would work together">
        <Steps items={process} />
      </Section>
      <Section title="Tell us which you are">
        <FeatureGrid items={roles} className="lg:grid-cols-2" />
      </Section>
      <CtaPanel title="Want to see what students built?" text="Our documented cohort and the source for each figure are on the impact page.">
        <ButtonLink href="/impact" size="lg">See the evidence</ButtonLink>
      </CtaPanel>
    </>
  );
}
