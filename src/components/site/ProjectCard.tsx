import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Project } from "@/content/types";

const statusTone = {
  active: { tone: "brand" as const, label: "Active" },
  "in-development": { tone: "amber" as const, label: "In development" },
  archived: { tone: "neutral" as const, label: "Archived" },
};

/**
 * Falls back to a generated blueprint panel when a project has no photograph,
 * so the grid never shows a broken or empty image slot.
 */
export function ProjectVisual({
  icon = "wrench",
  className,
}: {
  icon?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-ink-950",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-grid-fine opacity-60" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--color-brand-500)_18%,transparent),transparent_65%)]"
      />
      <Icon
        name={icon}
        className="relative size-12 text-brand-700/70 transition-transform duration-500 ease-out-expo group-hover:scale-110"
        strokeWidth={1.2}
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const status = statusTone[project.status];

  return (
    <Card href={`/projects/${project.slug}`} className="h-full">
      <div className="relative aspect-16/10 w-full overflow-hidden">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
          />
        ) : (
          <ProjectVisual className="absolute inset-0" />
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-label text-ink-500">{project.category}</p>
        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink-50">
          {project.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-300">{project.summary}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Read more
          <Icon
            name="arrow-right"
            className="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </div>
    </Card>
  );
}
