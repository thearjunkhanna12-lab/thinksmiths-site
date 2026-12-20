import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * The real ThinkSmiths mark: a green idea-bulb struck over a blacksmith's
 * anvil carrying the TS monogram. Source is `/public/brand/logo.png`, made
 * from the supplied JPEG with the white field knocked out to alpha.
 */
export function Logo({
  className,
  href = "/",
  showLab = false,
  showWordmark = true,
}: {
  className?: string;
  href?: string;
  /** Appends the "Lab" lockup used inside /lab. */
  showLab?: boolean;
  /** Set false for tight spaces where the mark alone is enough. */
  showWordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label={showLab ? "ThinkSmiths Lab — home" : "ThinkSmiths — home"}
    >
      <Image
        src="/brand/logo.png"
        alt=""
        width={40}
        height={40}
        priority
        className="size-9 shrink-0 object-contain transition-transform duration-300 ease-out-expo group-hover:scale-105"
      />

      {showWordmark && (
        <span className="flex items-baseline gap-1.5">
          <span className="font-display text-lg font-extrabold tracking-tight text-ink-50">
            Think<span className="text-brand-700">Smiths</span>
          </span>
          {showLab && (
            <span className="rounded-md bg-brand-500/15 px-1.5 py-0.5 text-label text-brand-800 ring-1 ring-brand-500/30">
              Lab
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
