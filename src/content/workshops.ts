import type { Workshop, WorkshopPhase } from "./types";

/**
 * Workshop formats we offer. Add a new format by appending an object here —
 * the index page, filters, and detail pages all read from this array.
 */
export const workshops: Workshop[] = [
  {
    slug: "build-your-first-circuit",
    title: "Build your first circuit",
    summary:
      "From a battery and a bulb to a sensor that reacts to the world, in one session.",
    format: "in-school",
    duration: "90 minutes",
    ageRange: "Grades 7–10",
    capacity: 35,
    description:
      "Most students have drawn a circuit diagram. Far fewer have closed a circuit with their own hands and watched it fail. This session moves fast from first light to a working sensor circuit, with deliberate broken-circuit debugging built into the middle. Everything runs on batteries at low voltage.",
    buildsList: [
      "A working series and parallel circuit",
      "A switch built from scrap materials",
      "A light-sensing circuit that responds to darkness",
    ],
    skills: ["Circuit reasoning", "Debugging", "Measurement", "Teamwork"],
    featured: true,
    order: 1,
  },
  {
    slug: "keep-it-cold",
    title: "Keep it cold",
    summary:
      "Teams design insulated containers, then race to see whose ice survives longest.",
    format: "in-school",
    duration: "2 hours",
    ageRange: "Grades 6–9",
    capacity: 40,
    description:
      "A competitive design session built around one measurable outcome: how long can you keep ice from melting using only the materials on the table? Students form hypotheses, build, measure with thermometers at fixed intervals, and plot their results against every other team. The graph at the end does the teaching.",
    buildsList: [
      "An insulated container from layered materials",
      "A temperature-decay plot from their own readings",
      "A second iteration based on what the data showed",
    ],
    skills: ["Experimental design", "Data collection", "Iteration", "Presenting results"],
    featured: true,
    order: 2,
  },
  {
    slug: "clean-it-up",
    title: "Clean it up",
    summary:
      "Building gravity filters — and learning exactly where they stop working.",
    format: "community",
    image: {
      src: "/workshops/ws-09.jpeg",
      alt: "ThinkSmiths volunteers working on the floor alongside school students",
      kind: "image",
    },
    duration: "2 hours",
    ageRange: "Grades 6–10",
    capacity: 30,
    description:
      "Students build layered filters and test them on deliberately muddied water. The visual result is dramatic and the lesson underneath is sharper: clear is not the same as safe. We finish by comparing what the filter removed against what it did not, and what that means for real water treatment.",
    buildsList: [
      "A multi-layer gravity filter",
      "A before-and-after turbidity comparison",
      "A written statement of what their filter cannot do",
    ],
    skills: ["Systems thinking", "Critical evaluation", "Scientific honesty"],
    featured: true,
    order: 3,
  },
  {
    slug: "make-it-hold",
    title: "Make it hold",
    summary:
      "Structural challenges using only waste material, tested to failure.",
    format: "in-school",
    duration: "90 minutes",
    ageRange: "Grades 6–9",
    capacity: 40,
    description:
      "Teams are given packaging waste and a load target. Bridges, towers, and cantilevers get built, then loaded until they break. Watching where a structure fails — and being asked to predict it beforehand — teaches load paths faster than any diagram.",
    buildsList: [
      "A load-bearing structure from waste material",
      "A prediction of the failure point, made before testing",
      "A rebuilt version addressing the actual failure",
    ],
    skills: ["Structural intuition", "Prediction", "Failure analysis"],
    featured: false,
    order: 4,
  },
  {
    slug: "innovation-showcase",
    title: "Innovation showcase",
    summary:
      "Students present what they built and defend how it works to a room.",
    format: "showcase",
    image: {
      src: "/workshops/ws-01.jpeg",
      alt: "A student team presenting a hand-drawn poster during a pitch session",
      kind: "image",
    },
    duration: "Half day",
    ageRange: "Grades 6–12",
    capacity: 120,
    description:
      "The closing format for a workshop series. Students set up their builds, explain the reasoning, and answer questions from peers, teachers, and mentors. We coach the presentation itself — how to explain a design decision, how to say what did not work, how to handle a question you cannot answer.",
    buildsList: [
      "A presented prototype with a written one-pager",
      "A three-minute spoken explanation",
      "Answers to live questions from an audience",
    ],
    skills: ["Technical communication", "Confidence", "Handling questions"],
    featured: false,
    order: 5,
  },
  {
    slug: "lab-onboarding",
    title: "Lab onboarding",
    summary:
      "A guided first session inside ThinkSmiths Lab, so students can continue on their own.",
    format: "online",
    duration: "60 minutes",
    ageRange: "Grades 7–12",
    capacity: 60,
    description:
      "For students who want to keep building after a workshop. We walk through the Lab, pick a learning track together, start a first project, and show how to use the assistant and submit work. Ends with every student having an active project.",
    buildsList: [
      "A chosen learning track",
      "A started first project",
      "A plan for what to build next",
    ],
    skills: ["Self-directed learning", "Using documentation"],
    featured: false,
    order: 6,
  },
];

export const featuredWorkshops = workshops
  .filter((w) => w.featured)
  .sort((a, b) => a.order - b.order);

export const sortedWorkshops = [...workshops].sort((a, b) => a.order - b.order);

export function getWorkshop(slug: string) {
  return workshops.find((w) => w.slug === slug);
}

export const formatLabels: Record<Workshop["format"], string> = {
  "in-school": "In school",
  community: "Community",
  online: "Online",
  showcase: "Showcase",
};

/* ==========================================================================
   "Inside a workshop" — the run-of-show for a typical 90-minute session.
   ========================================================================== */

export const workshopPhases: WorkshopPhase[] = [
  {
    id: "arrival",
    startMinute: 0,
    durationMinutes: 10,
    title: "Materials on the table before anyone sits down",
    description:
      "Students walk into a room where the build materials are already out. No slides are showing. The first thing they see is stuff they are allowed to touch, which sets the expectation for the next ninety minutes.",
    facilitatorNote:
      "Facilitators greet at the door and seat students in groups of four. Mixed-ability grouping is deliberate.",
    studentOutput: "Seated in a team, materials in reach",
    icon: "users",
  },
  {
    id: "problem",
    startMinute: 10,
    durationMinutes: 10,
    title: "The problem, not the topic",
    description:
      "We open with a situation, not a syllabus heading. Not 'today we will study insulation' but 'this ice has to survive two hours in this room, and you have these materials.' The constraint is stated up front, including cost and time.",
    facilitatorNote:
      "Kept under ten minutes. If the framing takes longer than the build, the session is wrong.",
    studentOutput: "A clearly understood goal and constraint",
    icon: "target",
  },
  {
    id: "first-build",
    startMinute: 20,
    durationMinutes: 20,
    title: "Everyone builds something within twenty minutes",
    description:
      "The first build is deliberately achievable. It is not the final design — it is the thing that gets hands moving and produces a baseline to improve on. Students who are hesitant are given the simplest possible starting action.",
    facilitatorNote:
      "Facilitators circulate but do not fix. The instruction is to ask a question rather than take the object.",
    studentOutput: "A first working attempt, however rough",
    icon: "hammer",
  },
  {
    id: "test",
    startMinute: 40,
    durationMinutes: 15,
    title: "Test it and write down what happened",
    description:
      "Every build gets measured against the same standard — a thermometer reading, a load, a stopwatch. Results go on a shared board so teams can see each other's numbers. This is usually the moment the room gets loud.",
    facilitatorNote:
      "The shared board matters. Comparison against peers drives the next iteration harder than any instruction.",
    studentOutput: "Recorded data on a shared results board",
    icon: "gauge",
  },
  {
    id: "iterate",
    startMinute: 55,
    durationMinutes: 20,
    title: "One change, then test again",
    description:
      "Teams are allowed exactly one deliberate change, and they must predict what it will do before making it. This is where the actual engineering happens: isolating a variable, forming a hypothesis, and being wrong in public without it being a problem.",
    facilitatorNote:
      "Predictions are written down before testing. Being wrong is explicitly framed as useful data.",
    studentOutput: "A second measured result and a stated hypothesis",
    icon: "refresh",
  },
  {
    id: "explain",
    startMinute: 75,
    durationMinutes: 10,
    title: "Explain it to the room",
    description:
      "Each team gets sixty seconds to say what they built, what changed, and what they would do next. Explaining a design decision out loud is a separate skill from making it, and we treat it that way.",
    facilitatorNote:
      "Every team presents, including the ones whose build failed. Failures often get the most useful discussion.",
    studentOutput: "A spoken explanation of a design decision",
    icon: "presentation",
  },
  {
    id: "next",
    startMinute: 85,
    durationMinutes: 5,
    title: "Where to go next",
    description:
      "We close by pointing at the Lab — the same build, written up properly, with extensions that go further than the session could. Students who want to continue leave knowing exactly where to start.",
    facilitatorNote:
      "Take-home materials go with them where cost allows. The build should not end at the door.",
    studentOutput: "A named next project in the Lab",
    icon: "route",
  },
];

/** Skills we claim a workshop develops, with how each is actually practised. */
export const workshopSkills = [
  {
    name: "Building with your hands",
    how: "Every student assembles a working object, not a diagram of one.",
    icon: "hammer",
  },
  {
    name: "Measurement & data",
    how: "Results are recorded as numbers on a shared board, then compared.",
    icon: "gauge",
  },
  {
    name: "Iteration",
    how: "One isolated change, a written prediction, then a second test.",
    icon: "refresh",
  },
  {
    name: "Debugging",
    how: "Broken builds are handed back with a question, not a fix.",
    icon: "wrench",
  },
  {
    name: "Technical communication",
    how: "A sixty-second explanation of what was built and why.",
    icon: "presentation",
  },
  {
    name: "Working in a team",
    how: "Mixed-ability groups of four with rotating responsibility.",
    icon: "users",
  },
];

