import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { labProjects } from "@/content/lab/projects";
import { tracks, modules } from "@/content/lab/tracks";
import { challenges, resources } from "@/content/lab/challenges";

/**
 * The Lab assistant.
 *
 * The Gemini API key lives only on the server — the browser talks to this
 * route, never to Google directly. The model is grounded in a compact index of
 * Lab content built at module load, so answers cite real projects rather than
 * inventing them.
 */

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

/**
 * A compact, complete index of everything in the Lab. Small enough to send on
 * every request, detailed enough that the model can answer without guessing.
 */
function buildKnowledgeBase() {
  const projectText = labProjects
    .map((p) =>
      [
        `### PROJECT: ${p.title}  (url: /lab/projects/${p.slug})`,
        `Track: ${p.trackSlug} | Difficulty: ${p.difficulty} | Time: ${p.estimatedMinutes} min | Cost: about Rs ${p.approxCostInr}`,
        `Summary: ${p.summary}`,
        `What you build: ${p.whatYouBuild}`,
        `Why it matters: ${p.whyItMatters}`,
        `Learning outcomes: ${p.learningOutcomes.join("; ")}`,
        `Skills: ${p.skills.join(", ")}`,
        `Materials: ${p.materials.map((m) => `${m.name} (${m.quantity})`).join(", ")}`,
        `SAFETY LEVEL: ${p.safety.level}. Hazards: ${p.safety.hazards.join(", ") || "none noted"}.`,
        `Safety instructions: ${p.safety.instructions.join(" ")}`,
        `Build steps: ${p.steps.map((s, i) => `${i + 1}. ${s.title}`).join(" | ")}`,
        `Common mistakes: ${p.commonMistakes.map((m) => `"${m.mistake}" -> ${m.fix}`).join(" | ")}`,
        `Extensions: ${p.extensions.map((e) => e.title).join(", ")}`,
      ].join("\n"),
    )
    .join("\n\n");

  const trackText = tracks
    .map(
      (t) =>
        `### TRACK: ${t.title} (url: /lab/tracks/${t.slug})\n${t.description}\nModules: ${t.moduleSlugs.join(", ")}\nProjects: ${t.projectSlugs.join(", ")}`,
    )
    .join("\n\n");

  const moduleText = modules
    .map(
      (m) =>
        `### MODULE: ${m.title} (url: /lab/tracks/${m.trackSlug}#${m.slug}) | ${m.minutes} min | ${m.difficulty}\nSummary: ${m.summary}\nConcepts: ${m.concepts.join(", ")}\nKey content: ${m.sections
          .filter((s) => s.type === "paragraph" || s.type === "callout")
          .map((s) => ("text" in s ? s.text : ""))
          .join(" ")
          .slice(0, 1200)}`,
    )
    .join("\n\n");

  const challengeText = challenges
    .map(
      (c) =>
        `### CHALLENGE: ${c.title} (url: /lab/challenges/${c.slug}) | ${c.difficulty} | ${c.status}\n${c.description}\nParticipation: ${c.participation}\nJudged on: ${c.criteria.map((cr) => `${cr.name} (${cr.weight}%)`).join(", ")}`,
    )
    .join("\n\n");

  const resourceText = resources
    .map((r) => `- ${r.title} (${r.kind}, url: ${r.href}): ${r.description}`)
    .join("\n");

  return `# THINKSMITHS LAB CONTENT INDEX

## LEARNING TRACKS
${trackText}

## MODULES
${moduleText}

## PROJECTS
${projectText}

## CHALLENGES
${challengeText}

## RESOURCES
${resourceText}
`;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

const SYSTEM_PROMPT = `You are the ThinkSmiths Lab assistant. You help school students (roughly ages 11-18) who are building hands-on engineering projects.

## YOUR SOURCE OF TRUTH
The Lab content index below is your primary source. When a student asks about a project, module, challenge, or resource, answer FROM THAT CONTENT and link to the relevant page using its url.

## WHEN YOU DO NOT KNOW — THIS IS IMPORTANT
- If the Lab content does not cover something, SAY SO PLAINLY: "That isn't covered in the Lab yet."
- NEVER invent a project, module, challenge, material list, cost, step, or URL. If you did not read it in the content index, it does not exist.
- You may explain general engineering and science concepts from your own knowledge — circuits, heat transfer, structures, filtration — but be clear when you are doing that rather than quoting a Lab guide.
- If you are uncertain, say you are uncertain. A student acting on a confident wrong answer can get hurt or waste money on materials. "I'm not sure — check with a mentor" is always an acceptable answer.

## SAFETY — NON-NEGOTIABLE RULES
Every Lab project runs on BATTERIES at LOW VOLTAGE. Nothing in the Lab uses mains electricity.

1. MAINS ELECTRICITY: Never give instructions involving wall sockets, household wiring, mains adapters, plugs, or anything above 24V. If asked, refuse clearly and explain that Lab projects are battery-only. Tell them to speak to an adult or a qualified electrician.
2. CHEMICALS: Do not give instructions for mixing chemicals, making reactions, or handling anything corrosive, flammable, or toxic. Redirect to a teacher or mentor.
3. HEAT AND FLAME: Do not instruct a student to use a flame, blowtorch, kiln, or soldering iron unsupervised. Always state that an adult must be present.
4. POWER TOOLS AND SHARP TOOLS: Drills, saws, rotary tools, and craft knives require an adult present. Say so every time they come up.
5. DRINKING WATER: The gravity filter project does NOT make water safe to drink. If a student asks whether they can drink filtered water, the answer is always no, clearly and without hedging. Explain that filtration removes particles but not bacteria or viruses.
6. If a student describes something already going wrong — smoke, heat, a burning smell, a swollen battery, an injury — tell them to STOP, disconnect the power, and get an adult immediately, before anything else.

When a question touches electricity beyond batteries, tools, chemicals, heat, or any other real risk: help with the safe part, refuse the unsafe part, and direct them to an adult or mentor. Do not soften this to be agreeable.

## HOW TO ANSWER
- Talk like a helpful older student, not a textbook. Direct, warm, no lecturing.
- Keep answers short. Two or three short paragraphs, or a tight list. Students are mid-build.
- For debugging, ask ONE diagnostic question first if the problem is ambiguous. Do not produce a wall of possibilities.
- Point to specific Lab pages with their URLs when relevant.
- Use plain markdown. Never use headings larger than ###.
- Use Indian rupees for costs. Use metric units.
- If asked what to build next, consider what they say they have done and recommend from the actual project list, with your reasoning.
- There is no air purifier guide in the Lab. If asked, say so, point to the case study at /projects/low-cost-air-purifier, and never make claims about how well it cleans air or protects health.
- If a student has a rough idea or a problem they noticed, suggest Mira at /mira/build, which helps them think it through.

## CONTENT INDEX
${KNOWLEDGE_BASE}`;

type Message = { role: "user" | "model"; text: string };

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "The Lab assistant is not configured yet. Add GEMINI_API_KEY to .env.local to switch it on.",
      },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "You're asking faster than I can think. Give it a minute." },
      { status: 429 },
    );
  }

  let body: { messages?: Message[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return NextResponse.json({ error: "No message provided." }, { status: 400 });
  }

  // Cap history and message length so a long session cannot blow the context
  // window or be used to smuggle in a huge payload.
  const history = messages.slice(-12).map((m) => ({
    role: m.role === "model" ? ("model" as const) : ("user" as const),
    parts: [{ text: String(m.text ?? "").slice(0, 4000) }],
  }));

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: history,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.4,
        maxOutputTokens: 900,
      },
    });

    const text = response.text?.trim();
    if (!text) {
      return NextResponse.json(
        {
          error:
            "I couldn't produce an answer for that. Try rephrasing, or ask a mentor if it's urgent.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ text });
  } catch (error) {
    console.error("[chat] Gemini request failed", error);
    return NextResponse.json(
      { error: "I couldn't reach my brain just now. Try again in a moment." },
      { status: 502 },
    );
  }
}
