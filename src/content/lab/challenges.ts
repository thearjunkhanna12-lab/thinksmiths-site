import type { Challenge, Resource } from "../types";
import { labProjects } from "./projects";
import { modules, tracks } from "./tracks";

export const challenges: Challenge[] = [
  {
    slug: "cheapest-cold",
    title: "The cheapest cold",
    summary: "Keep ice frozen the longest, for under ₹100 of materials.",
    description:
      "A pure constraint challenge. Anyone can insulate something with enough money; the interesting problem is doing it for the price of a bus fare. Judged on minutes held below 5°C divided by rupees spent.",
    difficulty: "beginner",
    closesOn: null,
    participation: "Individual or team of 2",
    status: "open",
    order: 1,
    brief: [
      { type: "paragraph", text: "Build an insulated container using no more than ₹100 of materials. Receipts or a costed material list are required — items already in your house count at their approximate market price, not zero." },
      { type: "heading", text: "The test" },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with 200g of ice in a sealed container inside your build.",
          "Record temperature every 10 minutes for 3 hours without opening it.",
          "Run an uninsulated control alongside, in the same room, at the same time.",
          "Submit both curves on the same axes, plus your costed material list.",
        ],
      },
      { type: "callout", variant: "tip", title: "Where entries usually lose", text: "An entry without a control cannot be judged. Without a control there is nothing to compare against." },
    ],
    criteria: [
      { name: "Minutes below 5°C per rupee", weight: 50, description: "The headline metric. Performance divided by honest cost." },
      { name: "Experimental rigour", weight: 25, description: "Control present, intervals consistent, lid never opened mid-run." },
      { name: "Explanation", weight: 15, description: "Can you say why your design worked, referencing conduction, convection, and radiation?" },
      { name: "Documentation", weight: 10, description: "Clear photographs, a readable graph, and a complete costed list." },
    ],
    prizes: ["Featured on the Lab homepage", "Written feedback from a mentor", "Your design published as an official Lab guide"],
  },
  {
    slug: "one-gram-bridge",
    title: "One gram, one kilo",
    summary: "Build the lightest structure that holds 1kg across a 40cm span.",
    description:
      "Strength is easy if weight does not matter. This challenge inverts the usual instinct: your score improves by removing material, not adding it. Waste materials only.",
    difficulty: "intermediate",
    closesOn: null,
    participation: "Individual or team of up to 4",
    status: "open",
    order: 2,
    brief: [
      { type: "paragraph", text: "Span 40cm between two supports and carry 1kg at the midpoint for a full 60 seconds. Score is the mass of your bridge — lower wins. Only packaging waste and tape are permitted." },
      { type: "callout", variant: "safety", title: "Test safely", text: "Load over a low surface with the floor clear. Keep hands and faces away from a loaded structure, and never reach underneath to steady it." },
      { type: "heading", text: "What to submit" },
      { type: "list", items: ["Bridge mass in grams, on a visible scale reading", "Video of the full 60-second hold", "A photograph of your design sketch with compression and tension members marked", "A short note on where you predicted failure and whether you were right"] },
    ],
    criteria: [
      { name: "Bridge mass", weight: 60, description: "Lower is better. This is the score." },
      { name: "Structural reasoning", weight: 25, description: "Are compression and tension members correctly identified and sensibly placed?" },
      { name: "Evidence quality", weight: 15, description: "Is the 60-second hold clearly and honestly documented?" },
    ],
    prizes: ["Featured on the Lab homepage", "Mentor review of your design"],
  },
  {
    slug: "sense-something",
    title: "Sense something useful",
    summary: "Build a circuit that detects a real problem in your own home.",
    description:
      "Open brief. Find something in your house that would be better if it noticed a condition and responded — a door left open, a plant needing water, a tap left running. Build the simplest circuit that does it.",
    difficulty: "intermediate",
    closesOn: null,
    participation: "Individual",
    status: "open",
    order: 3,
    brief: [
      { type: "paragraph", text: "The engineering is secondary here. What we are judging is whether you identified a problem worth solving and matched it with an appropriately simple solution. An elegant response to a real annoyance beats a complex build with no purpose." },
      { type: "callout", variant: "safety", title: "Battery power only", text: "Every entry must run on batteries at low voltage. Nothing that plugs into a wall socket, and nothing attached to household wiring. Entries involving mains electricity are disqualified for safety reasons, without exception." },
      { type: "heading", text: "What to submit" },
      { type: "list", items: ["A one-paragraph description of the problem, before any mention of the solution", "Your circuit diagram", "A video of it working in the real situation, not on a desk", "A note on what it currently gets wrong"] },
    ],
    criteria: [
      { name: "Problem identification", weight: 35, description: "Is this a real annoyance, described specifically?" },
      { name: "Appropriateness of solution", weight: 30, description: "Is the circuit as simple as the problem allows?" },
      { name: "It actually works", weight: 25, description: "Demonstrated in the real situation." },
      { name: "Honest limitations", weight: 10, description: "Do you say what it gets wrong?" },
    ],
  },
];

export const sortedChallenges = [...challenges].sort((a, b) => a.order - b.order);
export const openChallenges = challenges.filter((c) => c.status === "open");

export function getChallenge(slug: string) {
  return challenges.find((c) => c.slug === slug);
}

/* ==========================================================================
   Resources
   ========================================================================== */

export const resources: Resource[] = [
  {
    id: "component-guide",
    title: "Component identification guide",
    description: "Photographs of every component used across Lab projects, with pin-outs and what each one costs.",
    kind: "guide",
    href: "/lab/resources",
    tags: ["electronics", "components", "reference"],
    trackSlug: "electronics",
  },
  {
    id: "resistor-colours",
    title: "Resistor colour code",
    description: "Reading the bands, plus the six values that cover almost every project here.",
    kind: "reference",
    href: "/lab/resources",
    tags: ["electronics", "resistors", "reference"],
    trackSlug: "electronics",
  },
  {
    id: "safety-checklist",
    title: "Pre-build safety checklist",
    description: "Run through this before starting any project. One page, takes two minutes.",
    kind: "template",
    href: "/lab/resources",
    tags: ["safety", "checklist"],
  },
  {
    id: "results-sheet",
    title: "Experiment results sheet",
    description: "A printable table for recording readings at fixed intervals, with space for your prediction.",
    kind: "template",
    href: "/lab/resources",
    tags: ["method", "data", "template"],
  },
  {
    id: "graphing-guide",
    title: "Plotting your first graph",
    description: "Turning a column of readings into a curve that actually says something.",
    kind: "guide",
    href: "/lab/resources",
    tags: ["data", "graphing", "method"],
  },
  {
    id: "sourcing",
    title: "Where to buy components in India",
    description: "Local markets, online suppliers, and what a fair price looks like so you do not get overcharged.",
    kind: "reference",
    href: "/lab/resources",
    tags: ["sourcing", "cost", "electronics"],
  },
  {
    id: "submission-guide",
    title: "How to write a good submission",
    description: "What we look for, what gets sent back, and why the limitations section matters most.",
    kind: "guide",
    href: "/lab/resources",
    tags: ["submissions", "writing"],
  },
  {
    id: "tool-safety",
    title: "Using tools safely",
    description: "Scissors, craft knives, and when you must have an adult present. Read before your first cutting project.",
    kind: "guide",
    href: "/lab/resources",
    tags: ["safety", "tools"],
  },
];

export const resourceKinds = [
  "guide",
  "reference",
  "template",
  "datasheet",
  "video",
  "tool",
] as const;

/** Counted from the content itself, so these can never drift or be invented. */
export const labStats = [
  { id: "projects", value: labProjects.length, label: "Build guides", detail: "Full step-by-step projects, free to use" },
  { id: "tracks", value: tracks.length, label: "Learning tracks", detail: "Ordered routes from first build onwards" },
  { id: "modules", value: modules.length, label: "Short lessons", detail: "Readable on a phone" },
  { id: "challenges", value: challenges.filter((c) => c.status === "open").length, label: "Open challenges", detail: "Briefs with real constraints" },
];
