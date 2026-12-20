import type { Partner } from "./types";

/**
 * Confirmed collaborators only. Planned ones (such as Green Pencil) stay out
 * until confirmed. Names are text-only: get approval before adding a `logo`.
 */
export const partners: Partner[] = [
  {
    id: "muskaan-care",
    name: "Muskaan Care Foundation",
    kind: "partner",
    description: "The foundation ThinkSmiths Catalyst works through",
  },
  {
    id: "sanshil",
    name: "Sanshil Foundation",
    kind: "partner",
    description: "Past workshop cohort: 40 students, Grades 10–12",
  },
];

export const partnersByKind = (kind: Partner["kind"]) =>
  partners.filter((p) => p.kind === kind);

export const hasPartners = partners.length > 0;

/** What we offer each kind of partner. Shown regardless of the list state. */
export const partnershipOffers = [
  {
    id: "schools",
    title: "Schools",
    icon: "school",
    description:
      "Run a workshop, start a build club, or pilot kits. You bring students, a room and a mentor teacher.",
    points: [
      "Sessions designed around your students' grade and syllabus",
      "Kit modules matched to the builds you choose",
      "Open Lab guides so your teachers can re-run activities",
    ],
    href: "/get-involved?audience=school",
  },
  {
    id: "ngos",
    title: "NGOs & community organisations",
    icon: "handshake",
    description:
      "You know your students and space. We bring a low-cost build model your own facilitators can learn to run.",
    points: [
      "Sessions adapted for community settings and mixed age groups",
      "Low-cost builds using locally available materials",
      "Co-facilitation and training for your team",
    ],
    href: "/get-involved?audience=ngo",
  },
  {
    id: "corporate",
    title: "Corporate & CSR",
    icon: "building",
    description:
      "Fund a defined cohort, sponsor a batch of kits, print guides, or send engineers to mentor.",
    points: [
      "A defined cohort and materials plan",
      "Employee volunteering and mentorship pathways",
      "A report on what was delivered, without inflated outcomes",
    ],
    href: "/get-involved?audience=corporate",
  },
];
