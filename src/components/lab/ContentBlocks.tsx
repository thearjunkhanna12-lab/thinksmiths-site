import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { ContentBlock } from "@/content/types";

const calloutStyles = {
  info: { border: "border-blueprint-500/30", bg: "bg-blueprint-500/8", text: "text-blueprint-500", icon: "info" },
  tip: { border: "border-brand-500/30", bg: "bg-brand-500/8", text: "text-brand-700", icon: "lightbulb" },
  warning: { border: "border-signal-amber/30", bg: "bg-signal-amber/8", text: "text-signal-amber", icon: "alert" },
  safety: { border: "border-signal-rose/35", bg: "bg-signal-rose/10", text: "text-signal-rose", icon: "shield-alert" },
} as const;

/**
 * Renders structured Lab content. Every module, build step, and challenge
 * brief goes through here, so all Lab prose looks identical everywhere.
 */
export function ContentBlocks({
  blocks,
  className,
}: {
  blocks: ContentBlock[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h3 className="mt-3 font-display text-lg font-bold text-ink-50 md:text-xl">{block.text}</h3>
      );

    case "paragraph":
      return <p className="leading-relaxed text-ink-300">{block.text}</p>;

    case "list":
      return block.ordered ? (
        <ol className="flex flex-col gap-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-3.5">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-500/12 font-mono text-xs font-semibold text-brand-700 ring-1 ring-brand-500/25">
                {i + 1}
              </span>
              <span className="leading-relaxed text-ink-300">{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" />
              <span className="leading-relaxed text-ink-300">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "callout": {
      const style = calloutStyles[block.variant];
      return (
        <aside className={cn("rounded-2xl border p-5 md:p-6", style.border, style.bg)}>
          <div className="flex gap-3.5">
            <Icon name={style.icon} className={cn("mt-0.5 size-5 shrink-0", style.text)} />
            <div className="min-w-0">
              {block.title && (
                <p className={cn("font-display text-sm font-bold", style.text)}>{block.title}</p>
              )}
              <p className={cn("leading-relaxed text-ink-200", block.title && "mt-2")}>
                {block.text}
              </p>
            </div>
          </div>
        </aside>
      );
    }

    case "code":
      return (
        <figure className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-1000">
          <figcaption className="flex items-center justify-between gap-3 border-b border-ink-800 bg-ink-950 px-4 py-2.5">
            <span className="font-mono text-xs text-ink-400">{block.filename ?? block.language}</span>
            <span className="text-label text-ink-600">{block.language}</span>
          </figcaption>
          <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
            <code className="font-mono text-ink-200">{block.code}</code>
          </pre>
        </figure>
      );

    case "diagram":
      return (
        <figure className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-950">
          {block.title && (
            <figcaption className="border-b border-ink-800 px-5 py-3 text-label text-ink-400">
              {block.title}
            </figcaption>
          )}
          <div
            className="overflow-x-auto p-6 text-blueprint-500 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-md"
            dangerouslySetInnerHTML={{ __html: block.svg }}
          />
          {block.caption && (
            <p className="border-t border-ink-800 px-5 py-3 text-sm text-ink-400">
              {block.caption}
            </p>
          )}
        </figure>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-ink-800">
          <table className="w-full min-w-lg border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ink-800 bg-ink-950">
                {block.headers.map((header) => (
                  <th key={header} className="px-4 py-3 text-label text-ink-400">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-b border-ink-800/70 last:border-0">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={cn("px-4 py-3 align-top", j === 0 ? "font-medium text-ink-100" : "text-ink-300")}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "quote":
      return (
        <blockquote className="border-l-2 border-brand-500/50 pl-5">
          <p className="text-lg italic leading-relaxed text-ink-200">{block.text}</p>
          {block.attribution && (
            <footer className="mt-2.5 text-sm text-ink-500">— {block.attribution}</footer>
          )}
        </blockquote>
      );

    case "image":
      return (
        <figure className="overflow-hidden rounded-2xl border border-ink-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.media.src} alt={block.media.alt} className="w-full" />
          {block.media.credit && (
            <figcaption className="border-t border-ink-800 px-5 py-3 text-sm text-ink-400">
              {block.media.credit}
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
}
