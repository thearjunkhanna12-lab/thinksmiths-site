import { Card } from "@/components/ui/Card";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import Image from "next/image";
import { ProjectArt } from "./ProjectArt";
import { formatInr, formatMinutes } from "@/lib/format";
import { getTrack } from "@/content/lab/tracks";
import type { LabProject } from "@/content/types";

/**
 * The Lab's project card. Every piece of information a student needs to decide
 * whether to start — difficulty, time, cost, skills, materials — is visible
 * before they click.
 */
export function LabProjectCard({ project }: { project: LabProject }) {
  const track = getTrack(project.trackSlug);

  return (
    <Card href={`/lab/projects/${project.slug}`} className="h-full">
      <div className="relative aspect-16/9 w-full">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
          />
        ) : (
          <ProjectArt slug={project.slug} className="absolute inset-0" />
        )}
        <div className="absolute left-4 top-4">
          <DifficultyBadge level={project.difficulty} />
        </div>
        {project.safety.level === "adult-required" && (
          <div className="absolute right-4 top-4">
            <Badge tone="rose" icon="shield-alert">
              Adult needed
            </Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {track && <p className="text-label text-ink-500">{track.title}</p>}

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink-50">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-300">{project.summary}</p>

        {/* Spec strip */}
        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-ink-800 bg-ink-1000/60 p-3.5">
          <div className="flex items-center gap-2">
            <Icon name="clock" className="size-4 shrink-0 text-ink-500" />
            <div className="min-w-0">
              <dt className="sr-only">Estimated time</dt>
              <dd className="truncate text-xs font-medium text-ink-100 tnum">
                {formatMinutes(project.estimatedMinutes)}
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="rupee" className="size-4 shrink-0 text-ink-500" />
            <div className="min-w-0">
              <dt className="sr-only">Approximate cost</dt>
              <dd className="truncate text-xs font-medium text-ink-100 tnum">
                {formatInr(project.approxCostInr)}
              </dd>
            </div>
          </div>
        </dl>

        {/* Skills */}
        <div className="mt-4">
          <p className="text-label text-ink-500">You will learn</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} tone="blueprint" className="text-[0.6875rem]">
                {skill}
              </Badge>
            ))}
            {project.skills.length > 3 && (
              <Badge className="text-[0.6875rem]">+{project.skills.length - 3}</Badge>
            )}
          </div>
        </div>

        {/* Materials */}
        <div className="mt-4 flex-1">
          <p className="text-label text-ink-500">You will need</p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-400">
            {project.materialsSummary.join(" · ")}
          </p>
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-ink-800 pt-4 text-sm font-semibold text-brand-700">
          Start building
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
