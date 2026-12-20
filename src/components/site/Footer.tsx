import Link from "next/link";
import { site, footerNav } from "@/content/site";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-ink-800 bg-ink-1000">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-40" />

      <div className="container-page relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-400">{site.description}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ink-800 px-3 py-2 text-xs font-medium text-ink-300 transition-colors hover:border-brand-500/50 hover:text-ink-50"
                >
                  {social.label}
                  <Icon name="arrow-up-right" className="size-3.5" strokeWidth={2} />
                </a>
              ))}
            </div>

            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-ink-300 transition-colors hover:text-brand-800"
            >
              <Icon name="mail" className="size-4" />
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="text-label text-ink-500">{group.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-300 transition-colors hover:text-ink-50"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-brand-500/25 bg-brand-500/6 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <p className="font-display text-lg font-semibold text-ink-50">
              Want to run builds with your students?
            </p>
            <p className="mt-1 text-sm text-ink-300">
              Schools and NGOs can start with a workshop, a kit pilot, or a build club.
            </p>
          </div>
          <ButtonLink href="/get-involved?audience=school" iconRight="arrow-right" className="shrink-0">
            Start a conversation
          </ButtonLink>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink-800 pt-8 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Student-led, working through Muskaan Care Foundation.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-ink-200">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink-200">
              Terms
            </Link>
            <Link href="/contact" className="transition-colors hover:text-ink-200">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
