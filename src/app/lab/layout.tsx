import type { Metadata } from "next";
import Link from "next/link";
import { LabHeader } from "@/components/lab/LabHeader";
import { Assistant } from "@/components/lab/Assistant";
import { labNav } from "@/content/site";

export const metadata: Metadata = {
  title: { default: "ThinkSmiths Lab", template: "%s — ThinkSmiths Lab" },
  description:
    "Open build guides, learning tracks, and challenges. Free for any student who wants to make something that works.",
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <LabHeader />
      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-ink-800 bg-ink-1000">
        <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-bold text-ink-50">ThinkSmiths Lab</p>
            <p className="mt-1 text-xs text-ink-500">
              Every guide here is free and stays free.
            </p>
          </div>
          <nav aria-label="Lab footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {labNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-ink-400 transition-colors hover:text-ink-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/"
                  className="text-xs text-ink-400 transition-colors hover:text-ink-50"
                >
                  Main site
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>

      <Assistant />
    </div>
  );
}
