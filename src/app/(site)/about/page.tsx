import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { activities } from "@/content/impact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const principles = [
  {
    icon: "hammer",
    title: "Build first, explain after",
    text: "Nothing is introduced with a lecture. Students get materials in their hands within the first fifteen minutes, and the theory arrives when they need it to solve the problem in front of them.",
  },
  {
    icon: "alert",
    title: "Failure is the lesson",
    text: "A build that does not work teaches more than one that does. We design sessions so things break, and treat debugging as the actual skill rather than an interruption.",
  },
  {
    icon: "rupee",
    title: "Cheap enough to repeat",
    text: "If a project cannot be rebuilt for the price of a snack, most students cannot do it twice. Cost is a design constraint, not an afterthought.",
  },
  {
    icon: "book",
    title: "Everything stays open",
    text: "Every guide we write is free and public in the Lab. Schools re-run our activities without us, which is the point — we are trying to make ourselves unnecessary.",
  },
  {
    icon: "shield",
    title: "Honest about limits",
    text: "We teach what a solution does not do as carefully as what it does. A sand filter makes water clear, not safe, and students learn to say so.",
  },
  {
    icon: "users",
    title: "Students teach students",
    text: "ThinkSmiths is student-led by design. The gap between a facilitator and a participant is small enough that asking a question does not feel like admitting ignorance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Making engineering something students do, not something they watch"
        description={site.description}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-ink-50">Why we exist</h2>
            <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-ink-300">
              <p>
                Students learn concepts in classrooms and almost never get to apply them. They
                can draw a circuit diagram, define insulation, and describe filtration — and
                have never closed a circuit, wrapped a container, or watched muddy water run
                clear. The gap is not knowledge. It is having permission to touch things.
              </p>
              <p>
                ThinkSmiths exists to close that gap. We run sessions where every student builds
                something real, tests it against a measurable standard, changes one thing, and
                tests it again. Then they explain it to a room. That loop — build, measure,
                iterate, explain — is engineering, and it is teachable in ninety minutes.
              </p>
              <p>
                The change we care about is not a test score. It is a student who stops seeing
                innovation as something distant and starts seeing it as something they are
                allowed to be part of. A student who builds something, explains it, and fixes it
                when it breaks begins to describe themselves differently.
              </p>
            </div>

            <h2 className="mt-14 font-display text-2xl font-bold text-ink-50">Where we come from</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-300">
              ThinkSmiths Catalyst is a student-led initiative in Gurugram, working through Muskaan Care
              Foundation. It started with workshops where students built things from simple, affordable
              materials. Catalyst still runs our outreach, kits and partner programmes, alongside
              ThinkSmiths Lab, Mira and the Mira Wonders book.
            </p>

            <h2 className="mt-14 font-display text-2xl font-bold text-ink-50">
              Where it goes next
            </h2>
            <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-ink-300">
              <p>
                A workshop is a start, not a finish. The Lab exists so students can keep building
                after we leave — open guides, learning tracks, challenges, and an assistant that
                answers questions at eleven at night when there is no mentor in the room.
              </p>
              <p>
                The longer aim is a platform where students with access help bring practical
                learning to students without it. Student-written guides, a volunteer network, and
                projects cheap enough that geography and income stop deciding who gets to build.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="surface-card sticky top-24 rounded-2xl p-8">
              <h2 className="text-label text-ink-400">Our mission</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-100">
                To help young people say: “I can notice a problem, understand it, build something,
                test it, and improve it.”
              </p>
              <div className="mt-7 flex flex-col gap-3 border-t border-ink-800 pt-6">
                <ButtonLink href="/how-it-works" size="sm" iconRight="arrow-right">
                  Explore the model
                </ButtonLink>
                <ButtonLink href="/team" variant="outline" size="sm">
                  Meet the team
                </ButtonLink>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="How we work"
        title="Six principles we do not compromise on"
        description="These decide what a session looks like more than any curriculum document does."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 70}>
              <div className="surface-card h-full rounded-2xl p-7">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                  <Icon name={principle.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-50">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-300">{principle.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="What we do" title="What we run, and what we are building">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, i) => (
            <Reveal key={activity.id} delay={i * 60}>
              <div className="flex h-full gap-4 rounded-2xl border border-ink-800 p-6">
                <Icon name={activity.icon} className="size-6 shrink-0 text-brand-700" />
                <div>
                  <h3 className="font-display text-base font-bold text-ink-50">
                    {activity.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-400">
                    {activity.description}
                  </p>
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
              There is a way in for you
            </h2>
            <p className="mt-3 text-ink-300">
              Student, teacher, volunteer, mentor, organisation, or supporter — each one has its
              own route.
            </p>
          </div>
          <ButtonLink href="/get-involved" size="lg" iconRight="arrow-right" className="shrink-0">
            Get involved
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
