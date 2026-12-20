import type { ImpactStat, Activity } from "./types";

/**
 * Only documented figures belong here. Each `source` is shown publicly in the
 * Impact page methodology table. Do not add the wider "~200 participants"
 * total until its scope and evidence are confirmed.
 */
export const headlineStats: ImpactStat[] = [
  {
    id: "students",
    value: 40,
    label: "Students in our showcased cohort",
    detail: "Grades 10–12, with Sanshil Foundation",
    source: "Documented programme record for the Sanshil Foundation cohort. This is one cohort, not a lifetime total.",
  },
  {
    id: "purifier",
    value: 400,
    prefix: "< ₹",
    label: "Target cost of the air purifier build",
    detail: "Affordability was part of the design brief",
    source: "The materials target students designed to. It is a cost target, not a performance claim.",
  },
  {
    id: "builds",
    value: 5,
    label: "Build themes used so far",
    detail: "Air, insulation, wind, cooling and motion",
    source: "Count of build themes in our workshop materials: air purifier, bottle insulation sleeve, wind and dynamo, matka cooling, vibration drawing robot.",
  },
];

/** What we actually do — rendered as the homepage activities grid. */
export const activities: Activity[] = [
  {
    id: "workshops",
    title: "Hands-on workshops",
    description:
      "Sessions where students build something real — not a demo they watch, a thing they can take home.",
    icon: "hammer",
  },
  {
    id: "projects",
    title: "Real-world projects",
    description:
      "Problems students can see around them: air quality, heat, waste, water. Engineering with a reason.",
    icon: "target",
  },
  {
    id: "lab",
    title: "The Lab",
    description:
      "An open library of build guides, learning tracks, and challenges students can work through on their own.",
    icon: "beaker",
  },
  {
    id: "mentorship",
    title: "Mentorship",
    description:
      "People who have built things before review projects and help students work out their next step.",
    icon: "users",
  },
  {
    id: "challenges",
    title: "Design challenges",
    description:
      "Open briefs with real constraints — cost, materials, time — judged on how well the thing actually works.",
    icon: "trophy",
  },
  {
    id: "showcase",
    title: "Showcases",
    description:
      "Students present what they built and explain why it works. Communication is part of engineering.",
    icon: "presentation",
  },
];

/** Intentions, not measured results — worded that way on purpose. Used alongside the numbers on the Impact page. */
export const impactOutcomes = [
  {
    id: "immediate",
    title: "In a session, we design for",
    icon: "zap",
    points: [
      "Materials in students' hands within the first fifteen minutes.",
      "Students ask questions out loud instead of waiting to be told.",
      "Groups debug their own builds before asking a facilitator.",
      "Everyone can say whether their build worked, and why.",
    ],
  },
  {
    id: "longterm",
    title: "Afterwards, we want",
    icon: "trend-up",
    points: [
      "Students to notice a problem and feel able to start on it.",
      "Schools and NGOs to re-run activities using our guides, without our core team in the room.",
      "Students to bring their own problems to Mira and work them through.",
      "Students to continue into the Lab and finish projects independently.",
    ],
  },
];
