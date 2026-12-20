import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { teamByGroup, teamOpenRoles } from "@/content/team";
import { teamPhoto } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The students, mentors, and volunteers who design and run ThinkSmiths workshops and write the Lab guides.",
};

export default function TeamPage() {
  const groups = Object.entries(teamByGroup);

  return (
    <>
      <PageHeader
        eyebrow="Team"
        title="Built by students, for students"
        description="ThinkSmiths is run by people close enough in age to the students we work with that asking a question does not feel like admitting ignorance."
      />

      {/* Real team photograph from an outreach session */}
      <div className="container-page -mt-4 pb-4 md:pb-8">
        <Reveal>
          <figure className="overflow-hidden rounded-3xl border border-ink-800 shadow-lift">
            <Image
              src={teamPhoto.src}
              alt={teamPhoto.alt}
              width={1600}
              height={1067}
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="h-auto w-full object-cover"
              priority
            />
            <figcaption className="border-t border-ink-800 bg-white px-5 py-3 text-sm text-ink-400">
              The ThinkSmiths Catalyst team at an outreach session.
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {groups.map(([group, members], groupIndex) => (
        <Section
          key={group}
          eyebrow={groupIndex === 0 ? "The people" : undefined}
          title={group}
          className={groupIndex % 2 === 1 ? "border-y border-ink-800 bg-ink-950/50" : undefined}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, i) => (
              <Reveal key={member.slug} delay={i * 70}>
                <article className="surface-card h-full rounded-2xl p-7">
                  <div className="flex items-center gap-4">
                    {member.image ? (
                      <Image
                        src={member.image.src}
                        alt={member.image.alt}
                        width={64}
                        height={64}
                        className="size-16 rounded-full object-cover ring-1 ring-ink-700"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand-500/10 font-display text-xl font-bold text-brand-700 ring-1 ring-brand-500/25"
                      >
                        {member.name.slice(0, 1)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-ink-50">{member.name}</h3>
                      <p className="mt-0.5 text-sm text-brand-700">{member.role}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-300">{member.bio}</p>

                  {member.links && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-ink-800 pt-5">
                      {member.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-ink-800 px-2.5 py-1.5 text-xs text-ink-300 transition-colors hover:border-brand-500/50 hover:text-ink-50"
                        >
                          {link.label}
                          <Icon name="arrow-up-right" className="size-3.5" strokeWidth={2} />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <Section
        className="border-t border-ink-800"
        eyebrow="Join us"
        title="We are looking for people"
        description="ThinkSmiths runs on volunteers. None of these roles require you to be an expert — they require you to be reliable and patient."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {teamOpenRoles.map((role, i) => (
            <Reveal key={role.title} delay={i * 80}>
              <Link
                href={role.href}
                className="surface-card group flex h-full flex-col rounded-2xl p-7 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-1 hover:border-brand-500/45"
              >
                <h3 className="font-display text-lg font-bold text-ink-50">{role.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">
                  {role.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Apply
                  <Icon
                    name="arrow-right"
                    className="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={260} className="mt-10">
          <ButtonLink href="/get-involved?audience=volunteer" size="lg" iconRight="arrow-right">
            Volunteer with us
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
