import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { audiences } from "@/content/audiences";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach ThinkSmiths — for schools, volunteers, press, and general enquiries.",
};

export default function ContactPage() {
  const routes = [
    {
      icon: "school",
      title: "Bring a workshop to your school",
      text: "Grade, group size, and a timetable slot is all we need to start.",
      href: "/get-involved?audience=school",
      cta: "Request a session",
    },
    {
      icon: "users",
      title: "Volunteer or mentor",
      text: "Facilitate sessions, write Lab guides, or answer student questions.",
      href: "/get-involved?audience=volunteer",
      cta: "Apply",
    },
    {
      icon: "building",
      title: "Partnerships & CSR",
      text: "Fund cohorts and kits, or set up employee volunteering.",
      href: "/get-involved?audience=corporate",
      cta: "Discuss",
    },
    {
      icon: "file",
      title: "Press & media",
      text: "Boilerplate, logos, photography, and access to sessions.",
      href: "/media",
      cta: "Press kit",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Most enquiries are fastest through the form that matches what you need. For anything else, email works."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${site.email}`} size="lg" iconLeft="mail">
            {site.email}
          </ButtonLink>
          <ButtonLink href="/get-involved" variant="outline" size="lg">
            Get involved
          </ButtonLink>
        </div>
      </PageHeader>

      <Section
        eyebrow="Where to start"
        title="Pick the route that fits"
        description="Each one goes to the right person with the details they need, so you get a useful answer instead of a holding reply."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {routes.map((route, i) => (
            <Reveal key={route.href} delay={i * 70}>
              <div className="surface-card flex h-full flex-col rounded-2xl p-7">
                <Icon name={route.icon} className="size-6 text-brand-700" />
                <h3 className="mt-5 font-display text-lg font-bold text-ink-50">{route.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{route.text}</p>
                <ButtonLink
                  href={route.href}
                  variant="outline"
                  size="sm"
                  iconRight="arrow-right"
                  className="mt-6 self-start"
                >
                  {route.cta}
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-y border-ink-800 bg-ink-950/50">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-ink-50">Direct contact</h2>
            <dl className="mt-6 flex flex-col gap-5">
              <div className="flex gap-4">
                <Icon name="mail" className="size-5 shrink-0 text-brand-700" />
                <div>
                  <dt className="text-label text-ink-500">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-ink-100 transition-colors hover:text-brand-800"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </div>

              {site.phone && (
                <div className="flex gap-4">
                  <Icon name="phone" className="size-5 shrink-0 text-brand-700" />
                  <div>
                    <dt className="text-label text-ink-500">Phone</dt>
                    <dd className="mt-1 text-ink-100">{site.phone}</dd>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <Icon name="globe" className="size-5 shrink-0 text-brand-700" />
                <div>
                  <dt className="text-label text-ink-500">Social</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ink-800 px-3 py-1.5 text-xs text-ink-300 transition-colors hover:border-brand-500/50 hover:text-ink-50"
                      >
                        {social.label}
                        <Icon name="arrow-up-right" className="size-3" strokeWidth={2} />
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="font-display text-2xl font-bold text-ink-50">Response times</h2>
            <p className="mt-4 text-sm text-ink-400">
              We are a small volunteer team. These are the times we hold ourselves to.
            </p>
            <ul className="mt-6 divide-y divide-ink-800">
              {audiences.map((audience) => (
                <li key={audience.key} className="flex items-baseline justify-between gap-6 py-3.5">
                  <span className="text-sm font-medium text-ink-100">{audience.title}</span>
                  <span className="text-right text-xs text-ink-400">
                    {audience.responseNote.split(".")[0]}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
