import type { NavItem } from "./types";

export const site = {
  name: "ThinkSmiths",
  /** Used in <title> templates and structured data. */
  legalName: "ThinkSmiths",
  tagline: "Turn curiosity into real solutions.",
  description:
    "ThinkSmiths helps young people move from curiosity to real-world problem solving, with hands-on learning, low-cost ways to build, and AI that helps them think better.",
  url: "https://thinksmiths.org",
  locale: "en_IN",
  /** The mission-based Lab app. Swap for lab.<domain> once DNS is set up. */
  labAppUrl: "https://thinksmiths-lab.vercel.app/",
  /**
   * The address shown publicly — footer, contact page, press page.
   * This is a real, monitored mailbox. If you later move to a
   * hello@thinksmiths.org address, change it here and it updates everywhere.
   */
  email: "Thinksmiths.catalyst@gmail.com",
  /**
   * Where form submissions are delivered. Same mailbox today, but kept as a
   * separate field so the internal inbox can diverge from the public one
   * without touching any component. Overridable with NOTIFY_TO.
   */
  notifyEmail: "Thinksmiths.catalyst@gmail.com",
  // TODO(content): replace with the real public contact number before launch.
  phone: "",
  socials: [
    { label: "Instagram", href: "https://instagram.com/thinksmiths", external: true },
    { label: "LinkedIn", href: "https://linkedin.com/company/thinksmiths", external: true },
    { label: "YouTube", href: "https://youtube.com/@thinksmiths", external: true },
  ],
} as const;

/** Primary navigation. Support sits beside it as a button. */
export const mainNav: NavItem[] = [
  {
    label: "What we do",
    href: "/how-it-works",
    children: [
      { label: "How ThinkSmiths works", href: "/how-it-works", description: "From noticing a problem to solving it" },
      { label: "Workshops", href: "/workshops", description: "Where the build-first model started" },
      { label: "Builds", href: "/projects", description: "The problems students work on" },
      { label: "Mira Wonders", href: "/mira-wonders", description: "The story that starts it all" },
      { label: "About us", href: "/about", description: "Mission, origin and philosophy" },
      { label: "Team", href: "/team", description: "The people behind ThinkSmiths" },
    ],
  },
  {
    label: "Learn",
    href: "/lab",
    children: [
      { label: "ThinkSmiths Lab", href: "/lab", description: "Missions, lessons and build guides" },
      { label: "Resources", href: "/lab/resources", description: "References and safety checklists" },
      { label: "For students", href: "/students", description: "Everything you can do here" },
    ],
  },
  {
    label: "Mira",
    href: "/mira",
    children: [
      { label: "How Mira works", href: "/mira", description: "A thinking partner, not an answer machine" },
      { label: "Build an idea", href: "/mira/build", description: "Start with something you noticed" },
    ],
  },
  { label: "Kits", href: "/kits" },
  {
    label: "Impact",
    href: "/impact",
    children: [
      { label: "What we have delivered", href: "/impact", description: "Documented figures and sources" },
      { label: "Air purifier case study", href: "/projects/low-cost-air-purifier", description: "Frugal engineering in practice" },
      { label: "Media & press", href: "/media", description: "Press resources and contact" },
    ],
  },
  {
    label: "Partners",
    href: "/partners",
    children: [
      { label: "Ways to partner", href: "/partners", description: "Collaborators and partnership types" },
      { label: "Schools & NGOs", href: "/schools-ngos", description: "Run builds with your students" },
      { label: "CSR & sponsors", href: "/sponsors", description: "Fund or supply a defined batch" },
    ],
  },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Kits", href: "/kits" },
      { label: "Workshops", href: "/workshops" },
      { label: "Builds", href: "/projects" },
      { label: "Impact", href: "/impact" },
    ],
  },
  {
    title: "Learn & build",
    links: [
      { label: "ThinkSmiths Lab", href: "/lab" },
      { label: "Mira", href: "/mira" },
      { label: "Build an idea", href: "/mira/build" },
      { label: "Mira Wonders", href: "/mira-wonders" },
      { label: "Resources", href: "/lab/resources" },
    ],
  },
  {
    title: "Organisation",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Partners", href: "/partners" },
      { label: "Media & press", href: "/media" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Take part",
    links: [
      { label: "Students", href: "/students" },
      { label: "Schools & NGOs", href: "/schools-ngos" },
      { label: "CSR & sponsors", href: "/sponsors" },
      { label: "Volunteer or mentor", href: "/get-involved?audience=volunteer" },
      { label: "Donate", href: "/donate" },
    ],
  },
];

/** Navigation inside the Lab. Rendered by the Lab's own sub-header. */
export const labNav: NavItem[] = [
  { label: "Overview", href: "/lab" },
  { label: "Tracks", href: "/lab/tracks" },
  { label: "Projects", href: "/lab/projects" },
  { label: "Challenges", href: "/lab/challenges" },
  { label: "Resources", href: "/lab/resources" },
  { label: "My progress", href: "/lab/progress" },
];

export const heroActions = [
  { label: "Start learning", href: "/lab", variant: "primary" as const },
  { label: "Build an idea", href: "/mira/build", variant: "secondary" as const },
  { label: "Support ThinkSmiths", href: "/donate", variant: "ghost" as const },
];
