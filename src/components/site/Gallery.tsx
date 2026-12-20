import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { workshopGallery, hasGallery, galleryPlaceholders } from "@/content/gallery";

/**
 * Workshop media grid. Renders real photography when `workshopGallery` has
 * entries, and an intentional placeholder grid when it does not — so the page
 * composition holds up before assets arrive.
 */
export function Gallery({ className }: { className?: string }) {
  if (!hasGallery) {
    return (
      <div className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {galleryPlaceholders.map((caption, i) => (
          <div
            key={caption}
            className={cn(
              "surface-card relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-dashed p-8",
              i === 0 ? "aspect-4/3 sm:col-span-2 sm:aspect-16/9" : "aspect-4/3",
            )}
          >
            <div aria-hidden className="absolute inset-0 bg-grid-fine opacity-40" />
            <Icon
              name={i === 0 ? "play" : "image"}
              className="relative size-8 text-ink-600"
              strokeWidth={1.3}
            />
            <p className="relative text-center text-sm text-ink-500">{caption}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {workshopGallery.map((media, i) => (
        <figure
          key={media.src}
          className={cn(
            "group relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-950",
            i === 0 ? "aspect-4/3 sm:col-span-2 sm:aspect-16/9" : "aspect-4/3",
          )}
        >
          {media.kind === "video" ? (
            <video
              src={media.src}
              poster={media.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={media.alt}
              className="size-full object-cover"
            />
          ) : (
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          )}
          {media.credit && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forge/80 to-transparent p-3 text-xs text-ink-300">
              {media.credit}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
