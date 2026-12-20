import type { Audience, FormField } from "./types";

/** Fields every enquiry needs, prepended to each audience's own fields. */
const contactFields: FormField[] = [
  { name: "name", label: "Full name", type: "text", required: true, span: 1 },
  { name: "email", label: "Email", type: "email", required: true, span: 1 },
  { name: "phone", label: "Phone", type: "tel", placeholder: "Optional", span: 1 },
  { name: "city", label: "City", type: "text", required: true, span: 1 },
];

const consentField: FormField = {
  name: "consent",
  label: "I agree to ThinkSmiths contacting me about this enquiry.",
  type: "checkbox",
  required: true,
};

/**
 * The seven audiences. Each one gets its own form, its own copy, and its own
 * response expectation. Adding an eighth audience means appending here — the
 * selector, routing, forms, and API validation all read from this array.
 */
export const audiences: Audience[] = [
  {
    key: "student",
    title: "Students",
    tagline: "Start building today",
    description:
      "You do not need permission, a kit, or a teacher to begin. The Lab is free and open. Tell us what you want to build and we will point you at the right track — or get you into the next workshop near you.",
    icon: "graduation-cap",
    benefits: [
      "Free access to every Lab guide and learning track",
      "An assistant that answers questions while you build",
      "Feedback on projects you submit",
      "First invitations to challenges and showcases",
    ],
    cta: "Join the Lab",
    responseNote: "We reply within 3 working days. The Lab is open right now regardless.",
    fields: [
      // No phone number: collect the minimum from students.
      ...contactFields.filter((field) => field.name !== "phone"),
      {
        name: "grade",
        label: "Class / grade",
        type: "select",
        required: true,
        span: 1,
        options: [
          { value: "6-8", label: "Grades 6–8" },
          { value: "9-10", label: "Grades 9–10" },
          { value: "11-12", label: "Grades 11–12" },
          { value: "other", label: "Other" },
        ],
      },
      { name: "school", label: "School", type: "text", span: 1 },
      {
        name: "interests",
        label: "What do you want to build?",
        type: "multiselect",
        span: 2,
        hint: "Pick as many as you like — this decides which track we suggest.",
        options: [
          { value: "electronics", label: "Electronics & circuits" },
          { value: "code", label: "Code & sensors" },
          { value: "materials", label: "Materials & structures" },
          { value: "environment", label: "Environment & energy" },
          { value: "unsure", label: "Not sure yet" },
        ],
      },
      {
        name: "experience",
        label: "Have you built anything before?",
        type: "select",
        span: 2,
        options: [
          { value: "none", label: "No, this would be my first time" },
          { value: "some", label: "A little, at school or a workshop" },
          { value: "lots", label: "Yes, I build things regularly" },
        ],
      },
      {
        name: "message",
        label: "Anything else?",
        type: "textarea",
        span: 2,
        placeholder: "Tell us what you are curious about, or what you are stuck on.",
      },
      consentField,
    ],
  },

  {
    key: "volunteer",
    title: "Volunteers",
    tagline: "Help run sessions",
    description:
      "Facilitating a workshop does not require an engineering degree. It requires turning up, staying patient, and resisting the urge to fix a student's build for them. We train you on the rest.",
    icon: "users",
    benefits: [
      "Training on facilitation and session safety",
      "Run real sessions alongside experienced facilitators",
      "Contribute guides and projects to the Lab",
      "A reference and record of hours for applications",
    ],
    cta: "Apply to volunteer",
    responseNote: "We reply within 5 working days and run onboarding in small batches.",
    fields: [
      ...contactFields,
      {
        name: "role",
        label: "Where would you like to help?",
        type: "multiselect",
        required: true,
        span: 2,
        options: [
          { value: "facilitator", label: "Workshop facilitator" },
          { value: "content", label: "Writing Lab guides" },
          { value: "logistics", label: "Materials & logistics" },
          { value: "media", label: "Photography & media" },
          { value: "outreach", label: "Outreach to schools" },
        ],
      },
      {
        name: "availability",
        label: "Roughly how much time?",
        type: "select",
        required: true,
        span: 1,
        options: [
          { value: "occasional", label: "A few sessions a year" },
          { value: "monthly", label: "Around once a month" },
          { value: "weekly", label: "Weekly or more" },
        ],
      },
      {
        name: "age",
        label: "Your age",
        type: "number",
        span: 1,
        min: 13,
        max: 99,
        hint: "Under 18 is fine — we will ask for guardian consent.",
      },
      {
        name: "background",
        label: "Relevant background",
        type: "textarea",
        span: 2,
        placeholder: "Anything you have built, taught, or organised. Not required.",
      },
      consentField,
    ],
  },

  {
    key: "school",
    title: "Schools",
    tagline: "Bring a workshop to your students",
    description:
      "We bring the materials, the kits, and the facilitators. You give us a room and a timetable slot. Sessions are designed around your grade level, and your teachers keep every guide afterwards.",
    icon: "school",
    benefits: [
      "All materials and kits supplied at no cost to students",
      "Sessions designed around your grade and timetable",
      "Open guides so your teachers can re-run activities",
      "A session report with attendance and outcomes",
    ],
    cta: "Request a workshop",
    responseNote: "We reply within 3 working days with available dates and a session plan.",
    fields: [
      { name: "name", label: "Your name", type: "text", required: true, span: 1 },
      { name: "designation", label: "Your role", type: "text", required: true, span: 1, placeholder: "e.g. Science HOD" },
      { name: "email", label: "Email", type: "email", required: true, span: 1 },
      { name: "phone", label: "Phone", type: "tel", required: true, span: 1 },
      { name: "school", label: "School name", type: "text", required: true, span: 2 },
      { name: "city", label: "City", type: "text", required: true, span: 1 },
      {
        name: "grades",
        label: "Which grades?",
        type: "multiselect",
        required: true,
        span: 1,
        options: [
          { value: "6-8", label: "Grades 6–8" },
          { value: "9-10", label: "Grades 9–10" },
          { value: "11-12", label: "Grades 11–12" },
        ],
      },
      {
        name: "studentCount",
        label: "How many students?",
        type: "number",
        required: true,
        span: 1,
        min: 1,
        max: 2000,
      },
      {
        name: "sessionLength",
        label: "Slot length available",
        type: "select",
        required: true,
        span: 1,
        options: [
          { value: "60", label: "About 60 minutes" },
          { value: "90", label: "About 90 minutes" },
          { value: "120", label: "Two hours" },
          { value: "halfday", label: "Half day or more" },
        ],
      },
      {
        name: "workshop",
        label: "Any workshop in particular?",
        type: "select",
        span: 2,
        options: [
          { value: "unsure", label: "Not sure — recommend one" },
          { value: "build-your-first-circuit", label: "Build your first circuit" },
          { value: "keep-it-cold", label: "Keep it cold" },
          { value: "clean-it-up", label: "Clean it up" },
          { value: "make-it-hold", label: "Make it hold" },
          { value: "innovation-showcase", label: "Innovation showcase" },
        ],
      },
      {
        name: "message",
        label: "Anything we should know?",
        type: "textarea",
        span: 2,
        placeholder: "Timing constraints, space available, what your students have done before.",
      },
      consentField,
    ],
  },

  {
    key: "ngo",
    title: "NGOs & community organisations",
    tagline: "Reach students outside the school system",
    description:
      "The students who benefit most from a hands-on session are usually the ones least likely to get one. If you already have their trust and a space, we can bring the rest.",
    icon: "handshake",
    benefits: [
      "Sessions adapted for mixed ages and community spaces",
      "Builds using low-cost, locally available materials",
      "Co-facilitation and training for your own team",
      "Guides in a format your staff can keep running",
    ],
    cta: "Start a conversation",
    responseNote: "We reply within 5 working days to arrange a call.",
    fields: [
      { name: "name", label: "Your name", type: "text", required: true, span: 1 },
      { name: "designation", label: "Your role", type: "text", required: true, span: 1 },
      { name: "email", label: "Email", type: "email", required: true, span: 1 },
      { name: "phone", label: "Phone", type: "tel", required: true, span: 1 },
      { name: "organisation", label: "Organisation name", type: "text", required: true, span: 2 },
      { name: "city", label: "City / area served", type: "text", required: true, span: 1 },
      {
        name: "ageGroup",
        label: "Age group you work with",
        type: "text",
        required: true,
        span: 1,
        placeholder: "e.g. 11–16",
      },
      {
        name: "studentCount",
        label: "Roughly how many students?",
        type: "number",
        span: 1,
        min: 1,
        max: 5000,
      },
      {
        name: "space",
        label: "What space is available?",
        type: "select",
        span: 1,
        options: [
          { value: "classroom", label: "A classroom or hall" },
          { value: "outdoor", label: "Outdoor / open space" },
          { value: "small", label: "A small room" },
          { value: "none", label: "No fixed space yet" },
        ],
      },
      {
        name: "message",
        label: "Tell us about your students",
        type: "textarea",
        required: true,
        span: 2,
        placeholder: "Who they are, what they have access to, and what you are hoping for.",
      },
      consentField,
    ],
  },

  {
    key: "mentor",
    title: "Mentors",
    tagline: "Answer the questions we cannot",
    description:
      "Students working through Lab projects hit walls we cannot always help with. If you have built things — professionally or otherwise — a few hours a month makes a disproportionate difference.",
    icon: "compass",
    benefits: [
      "Answer questions in your area, asynchronously",
      "Review project submissions and give real feedback",
      "Optionally judge challenges or speak at showcases",
      "Structured, low-commitment — no fixed hours",
    ],
    cta: "Apply to mentor",
    responseNote: "We reply within 5 working days and match you to a track.",
    fields: [
      ...contactFields,
      {
        name: "expertise",
        label: "Your areas",
        type: "multiselect",
        required: true,
        span: 2,
        options: [
          { value: "electronics", label: "Electronics & circuits" },
          { value: "software", label: "Software & embedded code" },
          { value: "mechanical", label: "Mechanical & structures" },
          { value: "materials", label: "Materials science" },
          { value: "environment", label: "Environmental engineering" },
          { value: "design", label: "Design & prototyping" },
          { value: "communication", label: "Technical communication" },
        ],
      },
      {
        name: "occupation",
        label: "What do you do?",
        type: "text",
        required: true,
        span: 2,
        placeholder: "Role and organisation, or 'student at ...'",
      },
      {
        name: "commitment",
        label: "Time you can give",
        type: "select",
        required: true,
        span: 1,
        options: [
          { value: "1-2", label: "1–2 hours a month" },
          { value: "3-5", label: "3–5 hours a month" },
          { value: "5+", label: "More than 5 hours a month" },
        ],
      },
      {
        name: "format",
        label: "Preferred format",
        type: "select",
        span: 1,
        options: [
          { value: "async", label: "Async — answering questions in writing" },
          { value: "live", label: "Live sessions or calls" },
          { value: "both", label: "Either" },
        ],
      },
      {
        name: "message",
        label: "Anything else?",
        type: "textarea",
        span: 2,
      },
      consentField,
    ],
  },

  {
    key: "corporate",
    title: "Corporate & CSR",
    tagline: "Fund cohorts, kits, and sessions",
    description:
      "We will tell you exactly what your money buys, per student, and report back with real numbers including the disappointing ones. Employee volunteering and mentorship pathways available alongside.",
    icon: "building",
    benefits: [
      "Transparent per-student cost breakdown before you commit",
      "Session reports with measured outcomes, not just photos",
      "Employee volunteering and mentorship programmes",
      "Named sponsorship of a cohort, kit run, or challenge",
    ],
    cta: "Discuss a partnership",
    responseNote: "We reply within 3 working days with a costed proposal.",
    fields: [
      { name: "name", label: "Your name", type: "text", required: true, span: 1 },
      { name: "designation", label: "Your role", type: "text", required: true, span: 1 },
      { name: "email", label: "Work email", type: "email", required: true, span: 1 },
      { name: "phone", label: "Phone", type: "tel", span: 1 },
      { name: "company", label: "Company", type: "text", required: true, span: 1 },
      { name: "city", label: "City", type: "text", required: true, span: 1 },
      {
        name: "interest",
        label: "What are you interested in?",
        type: "multiselect",
        required: true,
        span: 2,
        options: [
          { value: "funding", label: "Funding sessions or kits" },
          { value: "volunteering", label: "Employee volunteering" },
          { value: "mentorship", label: "Employee mentorship" },
          { value: "challenge", label: "Sponsoring a challenge" },
          { value: "inkind", label: "In-kind materials or equipment" },
        ],
      },
      {
        name: "budget",
        label: "Indicative budget",
        type: "select",
        span: 2,
        hint: "Helps us propose something realistic. Not binding.",
        options: [
          { value: "unsure", label: "Not decided yet" },
          { value: "<50k", label: "Under ₹50,000" },
          { value: "50k-2l", label: "₹50,000 – ₹2,00,000" },
          { value: "2l-10l", label: "₹2,00,000 – ₹10,00,000" },
          { value: ">10l", label: "Above ₹10,00,000" },
        ],
      },
      {
        name: "message",
        label: "What are you hoping to achieve?",
        type: "textarea",
        span: 2,
      },
      consentField,
    ],
  },

  {
    key: "donor",
    title: "Donors",
    tagline: "Put materials in students' hands",
    description:
      "Most of what we spend is materials and getting facilitators into rooms. Small amounts genuinely move the needle — a few hundred rupees is a full kit for a student who has never built anything.",
    icon: "heart",
    benefits: [
      "A clear breakdown of what your contribution funds",
      "Updates on the sessions your support paid for",
      "Option to fund a specific school, project, or kit run",
      "Recurring or one-time, your choice",
    ],
    cta: "Register interest",
    responseNote:
      "For an immediate one-time contribution, use the donation page — this form is for larger or recurring support.",
    fields: [
      ...contactFields,
      {
        name: "supportType",
        label: "How would you like to help?",
        type: "multiselect",
        required: true,
        span: 2,
        options: [
          { value: "onetime", label: "A one-time contribution" },
          { value: "recurring", label: "Recurring monthly support" },
          { value: "kits", label: "Funding a specific kit run" },
          { value: "school", label: "Sponsoring a particular school" },
          { value: "inkind", label: "Donating materials or equipment" },
        ],
      },
      {
        name: "amount",
        label: "Indicative amount (₹)",
        type: "number",
        span: 1,
        min: 1,
        hint: "Optional. Helps us plan.",
      },
      {
        name: "anonymous",
        label: "I would prefer to remain anonymous",
        type: "checkbox",
        span: 1,
      },
      {
        name: "message",
        label: "Anything you would like to tell us?",
        type: "textarea",
        span: 2,
      },
      consentField,
    ],
  },
];

export const audienceKeys = audiences.map((a) => a.key);

export function getAudience(key: string) {
  return audiences.find((a) => a.key === key);
}
