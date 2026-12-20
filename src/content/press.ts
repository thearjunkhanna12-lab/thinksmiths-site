import type { PressItem } from "./types";

/**
 * Press coverage.
 *
 * ⚠️ Deliberately EMPTY. Listing an outlet that has not covered us would be a
 * fabricated claim, so the Media page renders a press-kit and contact state
 * until there is real coverage to show.
 *
 * To add coverage:
 *   {
 *     id: "outlet-2026-03",
 *     title: "Students build low-cost cooling boxes in Gurgaon schools",
 *     outlet: "The Example Herald",
 *     date: "2026-03-14",
 *     href: "https://example.com/article",
 *     excerpt: "One-sentence pull quote from the piece.",
 *     kind: "article",              // article | feature | mention | broadcast
 *   }
 */
export const press: PressItem[] = [];

export const hasPress = press.length > 0;

export const sortedPress = [...press].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

/** Press-kit contents. These render whether or not coverage exists. */
export const pressKit = [
  {
    id: "boilerplate",
    title: "Boilerplate",
    description: "A short standard description of ThinkSmiths for use in articles.",
    icon: "file",
  },
  {
    id: "logos",
    title: "Logos & wordmarks",
    description: "Full-colour, monochrome, and reversed marks in SVG and PNG.",
    icon: "image",
  },
  {
    id: "photos",
    title: "Workshop photography",
    description: "Session photographs, shared once consent for each image is checked.",
    icon: "image",
  },
  {
    id: "facts",
    title: "Fact sheet",
    description: "Programme figures, methodology, and how each number is measured.",
    icon: "chart",
  },
];

/** The approved standard description. Keep this in sync with `site.description`. */
export const boilerplate =
  "ThinkSmiths is a student-led STEM and problem-solving initiative in Gurugram, India, working through Muskaan Care Foundation. It helps young people move from curiosity to real-world problem solving through hands-on building, low-cost engineering kits, ThinkSmiths Lab, and Mira, a guide that helps students think an idea through for themselves.";
