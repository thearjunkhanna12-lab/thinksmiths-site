import type { TeamMember } from "./types";

/**
 * Deliberately EMPTY until real names, roles and bios are supplied. The Team
 * page shows the team photograph and open roles in the meantime.
 *
 *   { slug: "...", name: "...", role: "...", group: "Core team", bio: "...", order: 1 }
 *
 * Groups render in the order they first appear below.
 */
export const team: TeamMember[] = [];

export const sortedTeam = [...team].sort((a, b) => a.order - b.order);

/** Team members grouped for the Team page, preserving first-seen order. */
export const teamByGroup = sortedTeam.reduce<Record<string, TeamMember[]>>((acc, member) => {
  (acc[member.group] ??= []).push(member);
  return acc;
}, {});

/** How we describe volunteering, shown alongside the team. */
export const teamOpenRoles = [
  {
    title: "Workshop facilitators",
    description:
      "Run sessions alongside our team. Training provided — you need patience more than expertise.",
    href: "/get-involved?audience=volunteer",
  },
  {
    title: "Lab content writers",
    description:
      "Turn a project you have built into a proper step-by-step guide other students can follow.",
    href: "/get-involved?audience=volunteer",
  },
  {
    title: "Technical mentors",
    description:
      "Answer student questions and review submissions in your area — electronics, materials, code.",
    href: "/get-involved?audience=mentor",
  },
];
