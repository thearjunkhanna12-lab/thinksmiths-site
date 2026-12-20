"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { mainNav } from "@/content/site";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import type { NavItem } from "@/content/types";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: NavItem) =>
    pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-ink-800/80 bg-ink-1000/85 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href} className="group/nav relative">
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item)
                      ? "text-brand-700"
                      : "text-ink-200 hover:text-ink-50",
                  )}
                >
                  {item.label}
                  {item.children && (
                    <Icon
                      name="chevron-down"
                      className="size-3.5 transition-transform duration-200 group-hover/nav:rotate-180"
                      strokeWidth={2.2}
                    />
                  )}
                </Link>

                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-[opacity,transform] duration-200 ease-out-expo group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:opacity-100">
                    <ul className="w-72 rounded-2xl border border-ink-800 bg-ink-950/95 p-2 shadow-lift backdrop-blur-xl">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-ink-900"
                          >
                            <span className="block text-sm font-semibold text-ink-50">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="mt-0.5 block text-xs text-ink-400">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/donate" variant="ghost" size="sm" className="hidden xl:inline-flex">
            Support
          </ButtonLink>
          <ButtonLink href="/mira/build" size="sm" className="hidden sm:inline-flex">
            Build an idea
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-ink-700 text-ink-100 transition-colors hover:border-ink-600 hover:text-ink-50 lg:hidden"
          >
            <Icon name={open ? "x" : "menu"} className="size-5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink-800/80 bg-ink-1000/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href="/lab">Start learning</ButtonLink>
            <ButtonLink href="/mira/build" variant="outline">
              Build an idea
            </ButtonLink>
          </div>
          <ul className="mt-5 flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="group/menu">
                    <summary
                      className={cn(
                        "flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-base font-semibold transition-colors [&::-webkit-details-marker]:hidden",
                        isActive(item) ? "text-brand-700" : "text-ink-100 hover:bg-ink-900",
                      )}
                    >
                      {item.label}
                      <Icon
                        name="chevron-down"
                        className="size-4 transition-transform group-open/menu:rotate-180"
                        strokeWidth={2.2}
                      />
                    </summary>
                    <ul className="ml-3 border-l border-ink-800 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-3 py-3 text-sm text-ink-300 transition-colors hover:bg-ink-900 hover:text-ink-50"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-3 py-3 text-base font-semibold transition-colors",
                      isActive(item) ? "bg-ink-900 text-brand-700" : "text-ink-100 hover:bg-ink-900",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-800 pt-5">
            <ButtonLink href="/donate" variant="outline">
              Support
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Contact
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
