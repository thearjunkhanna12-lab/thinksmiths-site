import { cn } from "@/lib/cn";

/**
 * Hand-drawn SVG artwork for Lab project cards.
 *
 * These are drawn here rather than photographed because no photographs of
 * these particular builds exist yet — using a real workshop photo of a
 * different build would misrepresent what the guide makes. Each illustration
 * depicts the actual finished object described in its guide.
 *
 * Replace any of these with a photograph the moment a real one exists: give
 * the project an `image` in `content/lab/projects.ts` and the card will use
 * that instead.
 */

const art: Record<string, React.ReactNode> = {
  /* Light-sensing night lamp — bulb, sensor, and the divider that drives it */
  "night-lamp": (
    <g>
      <path d="M92 44a20 20 0 0 0-12 36v10h24V80a20 20 0 0 0-12-36Z" className="fill-brand-200/60 stroke-brand-700" strokeWidth="2.5" />
      <path d="M80 94h24M83 100h18" className="stroke-ink-400" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M92 26v8M66 36l5 6M118 36l-5 6M56 60h8M120 60h8" className="stroke-brand-600" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="42" cy="112" r="9" className="fill-none stroke-ink-400" strokeWidth="2.5" />
      <path d="M38 108l8 8M46 108l-8 8" className="stroke-ink-400" strokeWidth="2" />
      <path d="M42 121v14h50" className="stroke-brand-700 fill-none" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="128" y="96" width="26" height="12" rx="2" className="fill-none stroke-ink-400" strokeWidth="2.5" />
      <path d="M154 102h14v33H92" className="stroke-ink-400 fill-none" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),

  /* Insulated cooler box — layered walls, thermometer, ice */
  "cooler-box": (
    <g>
      <path d="M40 62h120v76H40z" className="fill-white stroke-ink-400" strokeWidth="2.5" />
      <path d="M52 74h96v52H52z" className="fill-brand-100/70 stroke-brand-600" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M34 50h132v14H34z" className="fill-ink-800/60 stroke-ink-400" strokeWidth="2.5" />
      <path d="M64 96h24v22H64zM94 104h20v14H94z" className="fill-blueprint-300/40 stroke-blueprint-500" strokeWidth="2" />
      <path d="M132 84v34" className="stroke-signal-rose" strokeWidth="3" strokeLinecap="round" />
      <circle cx="132" cy="124" r="7" className="fill-signal-rose/30 stroke-signal-rose" strokeWidth="2.5" />
      <path d="M118 82h8M118 92h8M118 102h8" className="stroke-ink-400" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),

  /* Layered gravity filter — bottle, media bands, and a drip */
  "gravity-filter": (
    <g>
      <path d="M70 34h60v18l-8 12v72a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8V64l-8-12V34Z" className="fill-white stroke-ink-400" strokeWidth="2.5" />
      <path d="M78 70h44v16H78z" className="fill-ink-700/50 stroke-ink-400" strokeWidth="1.5" />
      <path d="M78 86h44v16H78z" className="fill-brand-200/70 stroke-brand-600" strokeWidth="1.5" />
      <path d="M78 102h44v14H78z" className="fill-brand-300/60 stroke-brand-600" strokeWidth="1.5" />
      <path d="M78 116h44v14H78z" className="fill-ink-800 stroke-ink-400" strokeWidth="1.5" />
      <path d="M96 144v10" className="stroke-blueprint-500" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="96" cy="160" r="4" className="fill-blueprint-300" />
      <path d="M74 44h52" className="stroke-blueprint-500" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),

  /* Load-bearing bridge — triangulated truss under load */
  "waste-bridge": (
    <g>
      <path d="M24 122h152" className="stroke-ink-400" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 122V82h120v40" className="fill-none stroke-brand-700" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 82l30 40M70 82l30 40M100 82l30 40M130 82l30 40M40 122l30-40M70 122l30-40M100 122l30-40M130 122l30-40" className="stroke-brand-500/70" strokeWidth="2" />
      <path d="M24 122v16M176 122v16" className="stroke-ink-400" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="82" y="52" width="36" height="22" rx="3" className="fill-ink-800 stroke-ink-400" strokeWidth="2.5" />
      <path d="M100 74v8M94 78l6 6 6-6" className="stroke-signal-rose" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
};

export function ProjectArt({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const drawing = art[slug];

  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-brand-50", className)}>
      <div aria-hidden className="absolute inset-0 bg-grid-fine opacity-70" />
      <svg
        viewBox="0 0 200 170"
        fill="none"
        aria-hidden="true"
        className="relative h-full w-full max-w-[15rem] p-4 transition-transform duration-500 ease-out-expo group-hover:scale-105"
        strokeLinejoin="round"
      >
        {drawing ?? (
          <g>
            <rect x="56" y="52" width="88" height="66" rx="6" className="fill-white stroke-ink-400" strokeWidth="2.5" />
            <path d="M74 78h52M74 92h34" className="stroke-brand-600" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

export const hasArtFor = (slug: string) => slug in art;
