import type { Media } from "./types";

/**
 * Real ThinkSmiths Catalyst workshop media (WS 1, May–June 2026).
 *
 * Alt text below was written by looking at each frame, so it describes what is
 * actually happening rather than guessing. Where a caption names an activity,
 * it matches what is visible in the photograph.
 *
 * ⚠️ CONSENT CHECK REQUIRED BEFORE LAUNCH
 * Most of these show identifiable school students in uniform. Confirm school
 * or guardian consent for each frame before the site goes public, and remove
 * any that are not cleared. `restricted: true` marks frames where faces are
 * especially prominent — review those first.
 */

export const workshopGallery: (Media & { caption?: string; restricted?: boolean })[] = [
  {
    src: "/workshops/ws-12.jpeg",
    kind: "image",
    alt: "Students assembling a low-cost air filter, with a DC fan, filter fabric squares and adhesive laid out on the desk in front of them",
    caption: "Building the low-cost air filter",
    restricted: true,
  },
  {
    src: "/workshops/ws-01.jpeg",
    kind: "image",
    alt: "A student team presenting a hand-drawn poster for 'Shade Rack', a portable shade system, to their classmates during a pitch session",
    caption: "Pitch time — presenting a solution to the room",
    restricted: true,
  },
  {
    src: "/workshops/ws-09.jpeg",
    kind: "image",
    alt: "ThinkSmiths volunteers in black polo shirts working on the floor alongside school students, with materials spread out between them",
    caption: "Working alongside students, not in front of them",
    restricted: true,
  },
  {
    src: "/workshops/highlight-01.mp4",
    kind: "video",
    alt: "Video from a ThinkSmiths Catalyst workshop session",
    caption: "Inside a session",
  },
  { src: "/workshops/ws-02.jpeg", kind: "image", alt: "Students at work during a ThinkSmiths Catalyst workshop", restricted: true },
  { src: "/workshops/ws-03.jpeg", kind: "image", alt: "Workshop materials and components laid out on a desk", restricted: true },
  { src: "/workshops/ws-04.jpeg", kind: "image", alt: "Students working together on a build during a session", restricted: true },
  { src: "/workshops/ws-06.jpeg", kind: "image", alt: "Hands assembling components during a workshop", restricted: true },
  { src: "/workshops/ws-07.jpeg", kind: "image", alt: "A group of students collaborating on their build", restricted: true },
  { src: "/workshops/ws-08.jpeg", kind: "image", alt: "Students during a ThinkSmiths Catalyst session", restricted: true },
  { src: "/workshops/ws-10.jpeg", kind: "image", alt: "A facilitator working with a student group", restricted: true },
  { src: "/workshops/ws-11.jpeg", kind: "image", alt: "Students at a ThinkSmiths Catalyst workshop", restricted: true },
];

/** Additional frames available in /public/workshops but not in the main grid. */
export const galleryOverflow: Media[] = [
  { src: "/workshops/ws-13.jpeg", kind: "image", alt: "Workshop session" },
  { src: "/workshops/ws-14.jpeg", kind: "image", alt: "Workshop session" },
  { src: "/workshops/highlight-02.mp4", kind: "video", alt: "Workshop highlights" },
];

/**
 * The ThinkSmiths Catalyst team, in branded polo shirts at an outreach site.
 * Used on the About and Team pages. These are our own volunteers rather than
 * school students, so the consent position is simpler — but still ask them.
 */
export const teamPhoto: Media = {
  src: "/workshops/ws-05.jpeg",
  kind: "image",
  alt: "The ThinkSmiths Catalyst team in branded polo shirts, photographed together at an outreach location",
};

export const hasGallery = workshopGallery.length > 0;
export const galleryImages = workshopGallery.filter((m) => m.kind !== "video");
export const galleryVideos = workshopGallery.filter((m) => m.kind === "video");

/** Captions for placeholder tiles, used only if the gallery is emptied. */
export const galleryPlaceholders = [
  "Students mid-build",
  "Testing and measuring",
  "The results board",
  "Debugging together",
  "Presenting a design",
  "Take-home builds",
];
