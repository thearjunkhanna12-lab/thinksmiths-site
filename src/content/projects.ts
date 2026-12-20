import type { Project } from "./types";

/**
 * Organisation-level projects shown on the main site.
 * These are the problems ThinkSmiths works on — distinct from the Lab's
 * step-by-step build guides in `content/lab/projects.ts`.
 *
 * To add a project: append an object and give it an `order`. Set
 * `featured: true` to surface it on the homepage.
 */
export const projects: Project[] = [
  {
    slug: "cooling-and-insulation",
    title: "Cooling & insulation",
    summary:
      "Keeping things cold without electricity, using materials students can find at home.",
    description:
      "Indian summers are getting harder, and the households that feel it worst are the ones without reliable power. This project explores passive cooling — evaporation, insulation, reflection, and airflow — using clay, cloth, foil, and recycled packaging. Students build insulated containers, measure how long they hold temperature, and then compete to improve them. It is the clearest way we have found to teach thermodynamics: you feel the result, and the graph proves it.",
    status: "active",
    category: "Materials & thermodynamics",
    featured: true,
    order: 1,
    outcomes: [
      "Students measure and plot real temperature-decay curves",
      "Design iterations tested against a control, not against opinion",
      "Best-performing designs documented into open Lab guides",
    ],
    facts: [
      { label: "Core concepts", value: "Conduction, evaporation, emissivity" },
      { label: "Typical build cost", value: "Under ₹200 per group" },
      { label: "Age range", value: "Grades 6–10" },
    ],
  },
  {
    slug: "water-and-filtration",
    title: "Water & filtration",
    summary:
      "Understanding what is actually in water, and what simple filtration can and cannot fix.",
    description:
      "Students build layered gravity filters from sand, gravel, charcoal, and cloth, then test them against deliberately dirtied water. The important lesson is the limit: turbidity drops dramatically, but a sand filter does not make water safe to drink. Teaching that boundary honestly is the point — engineering means knowing what your solution does not do. Sessions end with a comparison against boiling and commercial filtration.",
    status: "active",
    category: "Environment & public health",
    featured: false,
    order: 5,
    outcomes: [
      "Students quantify turbidity change before and after filtration",
      "Explicit teaching of solution limits and failure modes",
      "Links to how municipal treatment actually works",
    ],
    facts: [
      { label: "Core concepts", value: "Filtration, adsorption, turbidity" },
      { label: "Typical build cost", value: "Under ₹150 per group" },
      { label: "Age range", value: "Grades 6–10" },
    ],
  },
  {
    slug: "maker-electronics",
    title: "Maker electronics",
    summary:
      "First circuits, first sensors, first code — the on-ramp into everything else.",
    description:
      "Most students have never closed a circuit with their own hands. This project starts at battery-and-bulb and moves through switches, sensors, and eventually a microcontroller reading real data. Everything runs at low voltage on batteries; nothing in this project touches mains electricity. By the end, students have built something that responds to the world — a light that reacts to darkness, a buzzer that reacts to water.",
    status: "active",
    category: "Electronics & code",
    featured: false,
    order: 6,
    outcomes: [
      "Students build and debug their own circuits",
      "Introduction to sensors, thresholds, and simple logic",
      "Direct feed into the Lab's electronics learning track",
    ],
    facts: [
      { label: "Core concepts", value: "Circuits, sensors, microcontrollers" },
      { label: "Typical build cost", value: "₹300–₹900 per kit" },
      { label: "Age range", value: "Grades 7–12" },
    ],
  },
  {
    slug: "waste-and-materials",
    title: "Waste & materials",
    summary:
      "Turning discarded material into working components, and learning why material choice matters.",
    description:
      "Students take packaging, bottles, and scrap and are asked to make them structural — a beam that holds weight, a joint that does not fail, a surface that insulates. The constraint is the teacher: when your only material is waste, you have to understand its properties. Sessions include load testing to failure, so students see exactly where a design gives way.",
    status: "in-development",
    category: "Materials & sustainability",
    featured: false,
    order: 7,
    outcomes: [
      "Load testing with measured failure points",
      "Material property comparison from first-hand data",
      "Reframing waste as an engineering input",
    ],
    facts: [
      { label: "Core concepts", value: "Structures, load paths, material properties" },
      { label: "Typical build cost", value: "Near zero" },
      { label: "Age range", value: "Grades 6–10" },
    ],
  },
  {
    slug: "low-cost-air-purifier",
    title: "Low-cost air purifier",
    summary:
      "Air pollution in Delhi NCR, a fan, filter fabric, and a target cost of under ₹400.",
    description:
      "Students in our showcased cohort, 40 Grade 10–12 students from Sanshil Foundation, built a take-home air purifier designed to a target of under ₹400. The low cost was part of the engineering problem: it decided the fan, the filter material and the frame. Students had to think about airflow, how the filter fits, and what the build can and cannot do. We have not published filtration or health results, so treat this as an example of frugal engineering, not a certified air-cleaning product. It is also our starting point for turning a workshop build into a kit with a companion guide.",
    status: "active",
    category: "Case study",
    image: {
      src: "/workshops/ws-12.jpeg",
      alt: "Students assembling a low-cost air purifier, with a DC fan and filter fabric on the desk",
      kind: "image",
    },
    featured: true,
    order: 2,
    outcomes: [
      "How airflow changes when you add a filter",
      "Why cost changes every design decision",
      "How to tell a target or a guess from a tested result",
    ],
    facts: [
      { label: "Cohort", value: "40 students, Grades 10–12, Sanshil Foundation" },
      { label: "Target cost", value: "Under ₹400" },
      { label: "Performance data", value: "Not yet published" },
    ],
  },
  {
    slug: "wind-to-electricity",
    title: "Wind to electricity",
    summary: "Spin a dynamo, light something small, and ask where the energy went.",
    description:
      "A motor turns electricity into motion. Run it backwards and motion becomes electricity. Students use wind and a dynamo to see energy change form, then change the blades or the speed and watch what happens to the output.",
    status: "active",
    category: "Energy",
    featured: true,
    order: 3,
    outcomes: ["Energy conversion they can see", "Testing one variable at a time", "Why output changes with speed"],
    facts: [{ label: "Core concepts", value: "Motion, generators, energy conversion" }],
  },
  {
    slug: "vibration-drawing-robot",
    title: "Vibration drawing robot",
    summary: "An off-balance motor, a few pens, and a machine that draws its own path.",
    description:
      "An off-centre weight on a small motor makes the whole robot shake, and the pens leave a record of it. Move the weight, change a leg or swap the pens, and the pattern changes. It is a playful way to learn that changing one variable changes the outcome.",
    status: "active",
    category: "Motion & robotics",
    featured: false,
    order: 4,
    outcomes: ["Vibration and balance", "Changing one thing and comparing", "Reading a pattern as evidence"],
    facts: [{ label: "Core concepts", value: "Motors, balance, iteration" }],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
