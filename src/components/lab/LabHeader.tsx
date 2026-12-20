"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/site/Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { labNav } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The Lab's own header. Deliberately different from the main site's — the Lab
 * is a working environment, so navigation is flatter and always visible.
 */
export function LabHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/lab" ? pathname === "/lab" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800 bg-ink-1000/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo href="/lab" showLab />

          <nav aria-label="Lab" className="hidden md:block">
            <ul className="flex items-center gap-0.5">
              {labNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-brand-500/12 text-brand-700"
                        : "text-ink-300 hover:bg-ink-900 hover:text-ink-50",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-ink-400 transition-colors hover:text-ink-50 sm:inline-flex"
          >
            <Icon name="arrow-right" className="size-4 rotate-180" strokeWidth={2} />
            Main site
          </Link>
          <ButtonLink href="/lab/projects" size="sm" className="hidden sm:inline-flex">
            Start a project
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="lab-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-ink-700 text-ink-100 md:hidden"
          >
            <Icon name={open ? "x" : "menu"} className="size-4.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div id="lab-nav" hidden={!open} className="border-t border-ink-800 md:hidden">
        <nav aria-label="Lab mobile" className="container-page py-4">
          <ul className="flex flex-col gap-1">
            {labNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-brand-500/12 text-brand-700"
                      : "text-ink-200 hover:bg-ink-900",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-ink-800 pt-2">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-ink-400 hover:bg-ink-900"
              >
                ← Back to main site
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
