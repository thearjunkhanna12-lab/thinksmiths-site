/**
 * Content schema for the whole ThinkSmiths platform.
 *
 * Everything the site renders — projects, workshops, team, partners, press,
 * testimonials, impact figures, Lab tracks, modules, challenges, resources —
 * is typed here and authored as plain data files under `src/content/`.
 *
 * Adding a new item never requires touching a component: add an object to the
 * relevant array (or a new file in the relevant folder) and it appears.
 */

/* ==========================================================================
   Shared primitives
   ========================================================================== */

export type Media = {
  src: string;
  alt: string;
  /** Intrinsic dimensions. Required for images so layout never shifts. */
  width?: number;
  height?: number;
  /** Set for video assets; `src` then points at the .mp4/.webm file. */
  kind?: "image" | "video";
  poster?: string;
  credit?: string;
};

export type Link = {
  label: string;
  href: string;
  /** Renders an external-link affordance and adds rel="noopener". */
  external?: boolean;
};

export type NavItem = Link & {
  description?: string;
  children?: NavItem[];
};

/* ==========================================================================
   Main site
   ========================================================================== */

export type ImpactStat = {
  id: string;
  /** Numeric value used for the count-up animation. */
  value: number;
  /** Rendered after the number, e.g. "+" or "%" or "hrs". */
  suffix?: string;
  prefix?: string;
  label: string;
  /** Optional one-line context shown beneath the figure. */
  detail?: string;
  /** Where the number comes from. Shown in the Impact page methodology table. */
  source?: string;
};

export type Activity = {
  id: string;
  title: string;
  description: string;
  /** Key into the icon registry in `components/ui/Icon.tsx`. */
  icon: string;
};

export type ProjectStatus = "active" | "in-development" | "archived";

export type Project = {
  slug: string;
  title: string;
  /** One-line summary used on cards and in search results. */
  summary: string;
  /** Longer description rendered on the project page. */
  description: string;
  status: ProjectStatus;
  /** Thematic grouping, e.g. "Environment", "Materials Science". */
  category: string;
  /** Hidden from the homepage and primary nav when false. */
  featured: boolean;
  /** Lower sorts first. Controls ordering on the Projects index. */
  order: number;
  image?: Media;
  gallery?: Media[];
  outcomes?: string[];
  /** Free-form spec rows rendered as a definition list. */
  facts?: { label: string; value: string }[];
};

export type WorkshopFormat = "in-school" | "community" | "online" | "showcase";

export type Workshop = {
  slug: string;
  title: string;
  summary: string;
  format: WorkshopFormat;
  /** Typical session length, e.g. "90 minutes". */
  duration: string;
  /** Intended age band, e.g. "Grades 6–9". */
  ageRange: string;
  /** Max students per facilitator-led session. */
  capacity: number;
  description: string;
  buildsList?: string[];
  skills?: string[];
  image?: Media;
  featured?: boolean;
  order: number;
};

/** A single block in the "typical workshop" run-of-show timeline. */
export type WorkshopPhase = {
  id: string;
  /** Minutes from session start, e.g. 0, 15, 40. */
  startMinute: number;
  durationMinutes: number;
  title: string;
  description: string;
  /** What the facilitator is doing during this block. */
  facilitatorNote?: string;
  /** What students are producing or practising. */
  studentOutput?: string;
  icon: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  /** Grouping on the Team page, e.g. "Core Team", "Mentors", "Advisors". */
  group: string;
  bio: string;
  image?: Media;
  links?: Link[];
  order: number;
};

export type PartnerKind = "partner" | "school" | "recognition" | "supporter";

export type Partner = {
  id: string;
  name: string;
  kind: PartnerKind;
  /** Logo asset. Monochrome SVG preferred so the wall stays consistent. */
  logo?: Media;
  description?: string;
  href?: string;
  /** For recognitions: the year awarded. */
  year?: number;
};

export type PressItem = {
  id: string;
  title: string;
  outlet: string;
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  href?: string;
  excerpt?: string;
  logo?: Media;
  kind: "article" | "feature" | "mention" | "broadcast";
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  /** e.g. "Grade 8 student, Delhi" or "Science Teacher". */
  role: string;
  /** Which audience this voice represents; used to filter on some pages. */
  audience: AudienceKey;
  image?: Media;
  featured?: boolean;
};

/* ==========================================================================
   Get Involved — one schema drives all seven audience forms
   ========================================================================== */

export type AudienceKey =
  | "student"
  | "volunteer"
  | "school"
  | "ngo"
  | "mentor"
  | "corporate"
  | "donor";

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "textarea"
  | "select"
  | "multiselect"
  | "checkbox";

export type FormField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  /** Help text rendered beneath the input. */
  hint?: string;
  options?: { value: string; label: string }[];
  /** Grid span at md and above. Defaults to full width. */
  span?: 1 | 2;
  min?: number;
  max?: number;
};

export type Audience = {
  key: AudienceKey;
  title: string;
  /** Shown on the audience selector card. */
  tagline: string;
  description: string;
  icon: string;
  /** Bullet list of what this audience gets from working with us. */
  benefits: string[];
  /** Submit button label, e.g. "Apply to join". */
  cta: string;
  fields: FormField[];
  /** Sets expectations after submitting, e.g. "We reply within 5 days." */
  responseNote: string;
};

/* ==========================================================================
   ThinkSmiths Lab
   ========================================================================== */

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type LabTrack = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** Accent colour token key, e.g. "brand" | "blueprint" | "violet". */
  accent: "brand" | "blueprint" | "violet" | "amber";
  icon: string;
  /** Ordered module slugs. Determines the learning path. */
  moduleSlugs: string[];
  /** Ordered project slugs unlocked by this track. */
  projectSlugs: string[];
  order: number;
};

export type LabModule = {
  slug: string;
  trackSlug: string;
  title: string;
  summary: string;
  /** Reading/working time in minutes. */
  minutes: number;
  difficulty: Difficulty;
  /** Concepts taught, rendered as chips. */
  concepts: string[];
  /** MDX-ish body sections. Kept as structured blocks for consistent styling. */
  sections: ContentBlock[];
  order: number;
};

/** Structured body content. Keeps every Lab page visually consistent. */
export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "callout"; variant: "info" | "safety" | "tip" | "warning"; title?: string; text: string }
  | { type: "code"; language: string; filename?: string; code: string }
  | { type: "image"; media: Media }
  | { type: "diagram"; title?: string; caption?: string; svg: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string; attribution?: string };

export type Material = {
  name: string;
  quantity: string;
  /** Approximate cost in INR for this line item. */
  approxCostInr?: number;
  /** Marks items most schools/homes already have. */
  likelyOnHand?: boolean;
  notes?: string;
};

export type BuildStep = {
  id: string;
  title: string;
  blocks: ContentBlock[];
  /** Rough time for this step, in minutes. */
  minutes?: number;
  /** Raised as a safety banner at the top of the step. */
  safetyNote?: string;
};

export type LabProject = {
  slug: string;
  title: string;
  summary: string;
  trackSlug: string;
  difficulty: Difficulty;
  /** Total build time in minutes; formatted for display by the card. */
  estimatedMinutes: number;
  /** Approximate total build cost in INR. */
  approxCostInr: number;
  /** Skills the student walks away with. Rendered as chips on the card. */
  skills: string[];
  /** Short materials summary for the card; full list lives in `materials`. */
  materialsSummary: string[];
  image?: Media;
  featured?: boolean;
  order: number;

  /* Full project page */
  whatYouBuild: string;
  whyItMatters: string;
  learningOutcomes: string[];
  materials: Material[];
  /** Tools that need adult supervision are flagged here. */
  tools?: Material[];
  safety: {
    /** Determines the severity of the banner on the project page. */
    level: "low" | "moderate" | "adult-required";
    /** Which hazard categories apply. Drives the chatbot's refusal rules too. */
    hazards: ("electricity" | "sharp-tools" | "heat" | "chemicals" | "power-tools")[];
    instructions: string[];
  };
  steps: BuildStep[];
  testing: ContentBlock[];
  commonMistakes: { mistake: string; fix: string }[];
  extensions: { title: string; description: string; difficulty: Difficulty }[];
  /** Enables the submission form on the project page. */
  acceptsSubmissions: boolean;
};

export type Challenge = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  difficulty: Difficulty;
  /** ISO date the challenge closes, or null for always-open. */
  closesOn: string | null;
  /** e.g. "Team of 2–4" or "Individual". */
  participation: string;
  brief: ContentBlock[];
  criteria: { name: string; weight: number; description: string }[];
  prizes?: string[];
  status: "open" | "judging" | "closed";
  order: number;
};

export type ResourceKind =
  | "guide"
  | "reference"
  | "datasheet"
  | "template"
  | "video"
  | "tool"
  | "reading";

export type Resource = {
  id: string;
  title: string;
  description: string;
  kind: ResourceKind;
  href: string;
  external?: boolean;
  /** Tags used by the resource filter and by chatbot retrieval. */
  tags: string[];
  /** Optional track association for contextual surfacing. */
  trackSlug?: string;
};

/* ==========================================================================
   Student progress
   ========================================================================== */

export type ProgressState = "not-started" | "in-progress" | "completed";

export type ProgressRecord = {
  /** Slug of a LabProject or LabModule. */
  slug: string;
  kind: "project" | "module";
  state: ProgressState;
  /** ISO timestamp of the last state change. */
  updatedAt: string;
  /** Completed step ids, for resumable multi-step builds. */
  completedSteps?: string[];
};

export type Submission = {
  projectSlug: string;
  studentName: string;
  school?: string;
  grade?: string;
  email: string;
  /** What they built, in their words. */
  notes: string;
  whatWentWrong?: string;
  /** Uploaded photo/video references. */
  attachments?: string[];
  submittedAt: string;
};
