import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { DonateClient } from "./DonateClient";
import { isPaymentsConfigured } from "@/lib/razorpay";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Support us",
  description:
    "Fund kit components, printed guides, distribution and learning access for students.",
};

/** Read at request time so adding keys does not require a rebuild. */
export const dynamic = "force-dynamic";

const breakdown = [
  { icon: "hammer", label: "Kit components", detail: "The parts that go into students' hands" },
  { icon: "book", label: "Guide and book printing", detail: "Companion guides and Mira Wonders" },
  { icon: "route", label: "Distribution", detail: "Getting kits and guides to schools and NGOs" },
  { icon: "users", label: "Facilitator support", detail: "Helping volunteers and partner staff run builds well" },
  { icon: "cpu", label: "Platform access", detail: "Keeping the Lab and Mira open to students on a phone" },
  { icon: "chart", label: "Impact tracking", detail: "Recording what was delivered, so we can show you" },
];

export default function DonatePage() {
  const configured = isPaymentsConfigured();

  return (
    <>
      <PageHeader
        eyebrow="Support us"
        title="Help more students build, test and keep going"
        description="Our workshops showed that students learn engineering by building it. Your support turns those one-off sessions into kits and guides that schools, NGOs and volunteers can run themselves."
      />

      <Section className="pb-0 md:pb-0">
        <Reveal className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-bold text-ink-50">What we have already proved</h2>
            <p className="mt-3 leading-relaxed text-ink-300">
              A documented cohort of 40 Grade 10–12 students from Sanshil Foundation built practical
              projects, including an air purifier designed to a target of under ₹400.{" "}
              <Link href="/impact" className="font-semibold text-brand-700 underline underline-offset-4">
                See the evidence
              </Link>
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink-50">What we will show you</h2>
            <p className="mt-3 leading-relaxed text-ink-300">
              We report what was delivered: how many kits, where they went, and what students built.
              We will not turn that into health or community claims we cannot back up.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <DonateClient configured={configured} />
          </div>

          <Reveal delay={120}>
            <aside className="lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-bold text-ink-50">What your support funds</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                What the next phase pays for. We will add amounts when we have accounts to base them on.
              </p>

              <ul className="mt-6 flex flex-col gap-4">
                {breakdown.map((item) => (
                  <li key={item.label} className="flex gap-4">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/12 text-brand-700 ring-1 ring-brand-500/25">
                      <Icon name={item.icon} className="size-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-semibold text-ink-100">{item.label}</span>
                      <p className="mt-1 text-xs leading-relaxed text-ink-400">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tax status — deliberately not claiming 80G. */}
              <div className="mt-8 rounded-2xl border border-ink-700 bg-ink-950 p-6">
                <Icon name="info" className="size-5 text-ink-400" />
                <h3 className="mt-3 font-display text-sm font-bold text-ink-50">Tax deductions</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-400">
                  {/* TODO(legal): use only wording approved by Muskaan Care Foundation.
                      Older material mentions a 50% exemption; do not copy it unverified. */}
                  The receipt process and tax wording still need to be confirmed. Please do not
                  assume a contribution is tax-deductible unless we say so here.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-ink-700 bg-ink-950 p-6">
                <Icon name="mail" className="size-5 text-ink-400" />
                <h3 className="mt-3 font-display text-sm font-bold text-ink-50">
                  Larger or recurring support
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-400">
                  For monthly giving, sponsoring a school, or in-kind donations of materials,
                  talk to us directly.
                </p>
                <ButtonLink
                  href="/get-involved?audience=donor"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  Discuss it with us
                </ButtonLink>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Other ways"
        title="Money is not the only thing that helps"
        description="You can also sponsor a whole batch, supply components, print guides, or offer a venue."
        align="center"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: "compass",
              title: "Mentor a student",
              text: "A few hours a month answering questions in your area of expertise.",
              href: "/get-involved?audience=mentor",
            },
            {
              icon: "users",
              title: "Volunteer at a session",
              text: "Help run workshops. Training provided, no expertise required.",
              href: "/get-involved?audience=volunteer",
            },
            {
              icon: "building",
              title: "Sponsor a batch or supply parts",
              text: "Fund a defined cohort, supply components, print guides, or open up a venue.",
              href: "/sponsors",
            },
          ].map((item, i) => (
            <Reveal key={item.href} delay={i * 80}>
              <div className="surface-card flex h-full flex-col rounded-2xl p-7">
                <Icon name={item.icon} className="size-6 text-brand-700" />
                <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{item.text}</p>
                <ButtonLink
                  href={item.href}
                  variant="outline"
                  size="sm"
                  className="mt-6 self-start"
                  iconRight="arrow-right"
                >
                  Find out more
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={280} className="mt-10 text-center">
          <p className="text-sm text-ink-500">
            Questions about supporting us?{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-brand-700 underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </Reveal>
      </Section>
    </>
  );
}
