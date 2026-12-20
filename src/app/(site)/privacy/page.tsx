import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What data ThinkSmiths collects, why, and how to have it removed.",
};

/**
 * ⚠️ NOT LEGAL ADVICE. This is an honest, plain-language description of what
 * the site actually does — written to match the code as built. Have it
 * reviewed before launch, particularly the sections on minors, since India's
 * DPDP Act 2023 has specific requirements for processing children's data.
 */
export default function PrivacyPage() {
  const sections = [
    {
      title: "What we collect",
      body: [
        "When you submit a Get Involved form, we collect what you type into it: your name, email, and the details relevant to that form. Nothing more.",
        "When you submit a Lab project, we collect your name, email, and optionally your school and class, plus what you wrote about your build.",
        "When you make a contribution, Razorpay processes the payment. We receive a payment reference, the amount, and the name and email you entered. We never see or store your card number, UPI PIN, or bank credentials.",
      ],
    },
    {
      title: "What we do not collect",
      body: [
        "We do not use advertising trackers, analytics cookies, or third-party pixels.",
        "Your Lab progress — projects started, steps ticked off — is stored in your own browser and never sent to us. Clearing your browser data deletes it, and we cannot recover it because we never had it.",
        "Your Mira idea notebook is also stored only in your own browser. We see it only if you choose to send it to us. If you use the microphone, your browser's speech service turns your voice into text, and some browsers send the audio to their own provider to do that. You can always type instead.",
        "The Lab assistant conversation is not stored. Messages are sent to Google's Gemini API to generate a reply and are not retained by us afterwards.",
      ],
    },
    {
      title: "If you are under 18",
      body: [
        "Please talk to a parent, guardian, or teacher before submitting any form on this site.",
        "Do not include your home address, phone number, or the name of a place you can be found alone. We do not ask for these and we do not want them.",
        "If a parent, guardian, or school asks us to delete a student's submission, we will do it without argument and without asking why.",
      ],
    },
    {
      title: "Photographs",
      body: [
        "We publish workshop photographs only with school or guardian consent. If a photograph of you or your child is on this site and you want it removed, email us and we will take it down.",
      ],
    },
    {
      title: "How to have your data removed",
      body: [
        `Email ${site.email} and ask. You do not need to explain yourself or use particular wording. We will confirm once it is done.`,
      ],
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="What we collect, and what we don't"
        description="Short version: as little as possible, only what you type in, and nothing tracking you around the internet."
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

            <p className="rounded-2xl border border-signal-amber/30 bg-signal-amber/8 p-6 text-sm leading-relaxed text-ink-200">
              {/* TODO(legal): have a lawyer review before launch. */}
              This page describes how the site currently behaves. It has not yet been reviewed by
              a lawyer, and should be before ThinkSmiths starts collecting data at scale.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
