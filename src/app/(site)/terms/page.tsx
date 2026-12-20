import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the ThinkSmiths website and Lab.",
};

/** ⚠️ NOT LEGAL ADVICE — have this reviewed before launch. */
export default function TermsPage() {
  const sections = [
    {
      title: "Building safely is your responsibility",
      body: [
        "Lab guides are written carefully and tested, but we cannot supervise your workspace. You are responsible for following the safety instructions on each project, having an adult present where a project says one is required, and stopping if something seems wrong.",
        "Every Lab project runs on batteries at low voltage. Do not adapt any project to run from mains electricity. If a guide ever appears to suggest otherwise, it is an error — please tell us.",
        "Water filtered by any Lab project is not safe to drink, regardless of how clear it looks.",
      ],
    },
    {
      title: "Using our content",
      body: [
        "Lab guides are free to use, print, and run with your students. You may adapt them for your own classroom.",
        "Please credit ThinkSmiths if you republish a guide, and do not sell our guides as your own product.",
      ],
    },
    {
      title: "What you submit",
      body: [
        "By submitting a project, you confirm it is your own work and that you are happy for a mentor to read it.",
        "We may feature a submission on the site with your permission. We will ask first, and for anyone under 18 we will ask a parent, guardian, or school as well.",
        "Do not submit anything containing another person's personal details.",
      ],
    },
    {
      title: "Contributions",
      body: [
        "Contributions fund materials, kits, and running workshops. Do not assume they are tax-deductible — see the donation page for the current wording.",
        "If a payment goes wrong, email us with your payment ID and we will sort it out.",
      ],
    },
    {
      title: "The Lab assistant",
      body: [
        "The assistant is an AI. It can be wrong, and it will occasionally say so itself. Do not rely on it for safety decisions — check anything safety-related with an adult or a mentor.",
      ],
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms of use"
        description="Plain language, because these matter more than usual when the readers are students building physical things."
      />

      <Section>
        <div className="container-prose px-0">
          <div className="flex flex-col gap-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-xl font-bold text-ink-50">{section.title}</h2>
                <div className="mt-4 flex flex-col gap-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-ink-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="font-display text-xl font-bold text-ink-50">Questions</h2>
              <p className="mt-4 leading-relaxed text-ink-300">
                Email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-brand-700 underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>

            <p className="rounded-2xl border border-signal-amber/30 bg-signal-amber/8 p-6 text-sm leading-relaxed text-ink-200">
              {/* TODO(legal): have a lawyer review before launch. */}
              These terms have not yet been reviewed by a lawyer. Please have that done before
              launch, particularly the liability wording around hands-on building by minors.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
