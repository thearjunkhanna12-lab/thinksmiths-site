import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StatRow } from "@/components/ui/Stat";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FeatureGrid, Steps } from "@/components/site/blocks";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Gallery } from "@/components/site/Gallery";
import { heroActions } from "@/content/site";
import { headlineStats } from "@/content/impact";
import { featuredProjects } from "@/content/projects";
import { partners } from "@/content/partners";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Proof />
      <Ecosystem />
      <Products />
      <FeaturedProjects />
      <InTheRoom />
      <Support />
      <FinalCta />
    </>
  );
}

/* ========================================================================== */

function Hero() {
  // No Reveal here: the first screen must show before JavaScript loads on slow phones.
  return (
    <section className="relative overflow-hidden">
      {/* Blueprint field + emerald bloom */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-edges opacity-70" />
        <div className="absolute left-1/2 top-[-18rem] size-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-brand-500)_16%,transparent),transparent_62%)] blur-2xl" />
      </div>

      <div className="container-page pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <div>
            <Eyebrow>Student-led, from Gurugram</Eyebrow>
          </div>

          <div>
            <h1 className="mt-6 text-display-md text-ink-50 sm:text-display-lg lg:text-display-lg">
              Turn curiosity into <span className="text-brand-700">real solutions.</span>
            </h1>
          </div>

          <div>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-300 md:text-xl">
              Learn by building low-cost projects. Then take a problem you noticed yourself, and
              work out how to solve it.
            </p>
          </div>

          <div>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroActions.map((action, i) => (
                <ButtonLink
                  key={action.href}
                  href={action.href}
                  variant={action.variant}
                  size="lg"
                  iconRight={i === 0 ? "arrow-right" : undefined}
                >
                  {action.label}
                </ButtonLink>
              ))}
            </div>
          </div>

        </div>

          <div>
            <Card href="/mira/build" className="p-7 md:p-9">
              <p className="text-sm font-semibold text-brand-700">Mira asks</p>
              <p className="mt-3 font-display text-3xl font-bold text-balance text-ink-50">
                What did you notice today?
              </p>
              <ul className="mt-6 divide-y divide-ink-800 border-y border-ink-800 text-ink-300">
                <li className="py-3">“My water is warm before lunch.”</li>
                <li className="py-3">“The classroom fan only reaches one side.”</li>
                <li className="py-3">“The tap drips all night.”</li>
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700">
                <Icon name="mic" className="size-5" />
                Say it or type it
              </span>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */

function Proof() {
  return (
    <section className="border-y border-ink-800 bg-ink-950/60">
      <div className="container-page py-14 md:py-20">
        <StatRow stats={headlineStats} className="lg:grid-cols-3" />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink-800 pt-6">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-400">
            These figures come from documented workshops. We list the source for each one, and what we
            have not measured.
          </p>
          <Link href="/impact" className="text-sm font-semibold text-brand-700 underline underline-offset-4">
            See the evidence
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */

function Ecosystem() {
  return (
    <Section
      title="How an idea grows here"
      description="Workshops showed us that students learn by building. These steps let them carry on afterwards."
      action={
        <ButtonLink href="/how-it-works" variant="outline" iconRight="arrow-right">
          How it works
        </ButtonLink>
      }
    >
      <Steps
        items={[
          { title: "Learn", text: "Pick up one useful skill in the Lab, on a phone if that is what you have." },
          { title: "Build", text: "Make something real from low-cost parts." },
          { title: "Think with Mira", text: "Say what you noticed. Mira asks the questions that make it clearer." },
          { title: "Test", text: "Find out what works, what fails, and how you know." },
          { title: "Improve", text: "Change one thing because of the evidence, then test again." },
          { title: "Share and get support", text: "Show your work, and ask for a mentor, a part or a place to test." },
        ]}
      />
    </Section>
  );
}

/* ========================================================================== */

function Products() {
  return (
    <Section
      className="border-y border-ink-800 bg-ink-950/60"
      title="Pick a place to start"
      description="Each one leads to the others."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Card href="/lab" className="p-8 md:p-10">
          <Icon name="graduation-cap" className="size-8 text-brand-700" />
          <h3 className="mt-6 font-display text-2xl font-bold text-ink-50">ThinkSmiths Lab</h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink-300">
            Learn robotics. Build real solutions. Missions, code challenges, component guides and
            step-by-step projects that work on a phone.
          </p>
          <span className="mt-6 font-semibold text-brand-700">Start learning</span>
        </Card>
        <Card href="/mira" className="p-8 md:p-10">
          <div className="flex items-center justify-between">
            <Icon name="lightbulb" className="size-8 text-brand-700" />
            <Badge tone="amber">Beta</Badge>
          </div>
          <h3 className="mt-6 font-display text-2xl font-bold text-ink-50">Mira</h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink-300">
            Speak or type a rough idea. Mira asks one question at a time, and you decide what to build.
          </p>
          <span className="mt-6 font-semibold text-brand-700">Meet Mira</span>
        </Card>
      </div>
      <FeatureGrid
        className="mt-5 lg:grid-cols-2"
        items={[
          { icon: "book", title: "Mira Wonders", text: "A story for readers of about 10 to 14, where the same way of thinking begins. In production.", href: "/mira-wonders", cta: "About the book" },
          { icon: "puzzle", title: "Kits", text: "Low-cost builds with guides that explain why, for schools, NGOs and volunteers. In development.", href: "/kits", cta: "See the kits" },
        ]}
      />
    </Section>
  );
}

/* ========================================================================== */

function FeaturedProjects() {
  return (
    <Section
      title="Problems students can see around them"
      description="Heat, air and energy, worked on with simple materials."
      action={
        <ButtonLink href="/projects" variant="outline" iconRight="arrow-right">
          All builds
        </ButtonLink>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ========================================================================== */

function InTheRoom() {
  return (
    <Section
      className="border-y border-ink-800 bg-ink-950/60"
      title="Students building, testing and explaining"
      description="Photos and video from ThinkSmiths Catalyst workshops."
      action={
        <ButtonLink href="/workshops/inside-a-workshop" variant="outline" iconRight="arrow-right">
          Inside a workshop
        </ButtonLink>
      }
    >
      <Reveal>
        <Gallery />
      </Reveal>
      <h3 className="mt-16 font-display text-xl font-bold text-ink-50">Who we have worked with</h3>
      <dl className="mt-5 grid gap-x-10 border-t border-ink-800 sm:grid-cols-2">
        {partners.map((partner) => (
          <div key={partner.id} className="border-b border-ink-800 py-5">
            <dt className="font-display text-lg font-bold text-ink-100">{partner.name}</dt>
            <dd className="mt-1 text-sm text-ink-300">{partner.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* ========================================================================== */

function Support() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-display-sm text-ink-50 md:text-display-md">
            Help turn workshops into kits anyone can run
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-300">
            Money becomes parts, printed guides, delivery and learning access. We report what was
            delivered, not inflated outcomes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/donate" size="lg" iconRight="arrow-right">
              Donate
            </ButtonLink>
            <ButtonLink href="/sponsors" variant="outline" size="lg">
              Sponsor a batch
            </ButtonLink>
          </div>
        </div>
        <ul className="divide-y divide-ink-800 border-y border-ink-800">
          {[
            { icon: "hammer", text: "Kit components" },
            { icon: "book", text: "Printed guides and books" },
            { icon: "route", text: "Distribution to schools and NGOs" },
            { icon: "users", text: "Support for facilitators" },
          ].map((item) => (
            <li key={item.text} className="flex items-center gap-4 py-5 text-lg font-medium text-ink-100">
              <Icon name={item.icon} className="size-6 text-brand-700" />
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ========================================================================== */

function FinalCta() {
  const paths = [
    {
      icon: "graduation-cap",
      title: "I'm a student",
      detail: "Learn a skill, or start with your own idea.",
      href: "/students",
      cta: "Find your start",
    },
    {
      icon: "school",
      title: "I'm a school or NGO",
      detail: "Run builds with your own students.",
      href: "/schools-ngos",
      cta: "See how it works",
    },
    {
      icon: "heart",
      title: "I'm a donor or partner",
      detail: "Fund, supply or print for a batch of kits.",
      href: "/sponsors",
      cta: "Ways to support",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-edges opacity-60" />
        <div className="absolute bottom-[-20rem] left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-brand-500)_18%,transparent),transparent_62%)] blur-2xl" />
      </div>

      <div className="container-page py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Get involved</Eyebrow>
          <h2 className="mt-6 text-display-sm text-ink-50 md:text-display-lg">
            Where do you fit in?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-300">
            Pick the one that sounds like you.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
          {paths.map((path, i) => (
            <Reveal key={path.href} delay={i * 90}>
              <Card href={path.href} className="h-full items-start p-7 text-left">
                <Icon name={path.icon} className="size-7 text-brand-700" />
                <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{path.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{path.detail}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  {path.cta}
                  <Icon
                    name="arrow-right"
                    className="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={280} className="mt-12 text-center">
          <ButtonLink href="/get-involved" size="lg" variant="secondary" iconRight="arrow-right">
            See all the ways to take part
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
