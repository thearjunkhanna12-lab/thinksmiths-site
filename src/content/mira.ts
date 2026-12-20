/**
 * Mira's idea-to-solution path: the stages, the questions, and the pure logic
 * the notebook runs on. No imports, so `npm test` can load it directly.
 */

export type MiraQuestion = { id: string; ask: string; hint: string };

export type MiraStage = {
  id: string;
  title: string;
  /** Where the project stands once this stage is answered. Progress, not a score. */
  maturity: string;
  /** One-line purpose, shown on the explainer page. */
  purpose: string;
  questions: MiraQuestion[];
};

export const miraStages: MiraStage[] = [
  {
    id: "notice",
    title: "Notice",
    maturity: "Observation",
    purpose: "Say what you saw, in your own words.",
    questions: [
      {
        id: "notice-what",
        ask: "What did you notice?",
        hint: "Something annoying, strange, wasteful or interesting. It does not need to be an idea yet.",
      },
    ],
  },
  {
    id: "frame",
    title: "Frame the problem",
    maturity: "Framed problem",
    purpose: "Work out who it affects, and what is actually difficult.",
    questions: [
      { id: "frame-who", ask: "Who does this happen to, and when?", hint: "Think of one real person and one real moment." },
      { id: "frame-hard", ask: "What is the difficult part for them?", hint: "Describe the problem only. Keep your solution for later." },
    ],
  },
  {
    id: "understand",
    title: "Understand",
    maturity: "Evidence",
    purpose: "Separate what you know from what you are guessing.",
    questions: [
      { id: "understand-know", ask: "What do you know for sure, and how do you know?", hint: "You saw it, measured it, or someone told you. “AI said so” does not count." },
      { id: "understand-guess", ask: "What are you guessing, and how could you check?", hint: "Ask someone, count something, or watch it happen again." },
    ],
  },
  {
    id: "options",
    title: "Find options",
    maturity: "Solution options",
    purpose: "Come up with several approaches, not one.",
    questions: [
      { id: "options-three", ask: "What are three different things you could try?", hint: "Include one that costs almost nothing. Stuck? Change the material, the place, or who does it." },
    ],
  },
  {
    id: "choose",
    title: "Choose a direction",
    maturity: "Chosen direction",
    purpose: "Pick one and give your reasons.",
    questions: [
      { id: "choose-why", ask: "Which one will you try first, and why?", hint: "Compare cost, safety, time, and whether the person would really use it." },
    ],
  },
  {
    id: "plan",
    title: "Plan a prototype",
    maturity: "Prototype plan",
    purpose: "Find the smallest version that tells you something.",
    questions: [
      { id: "plan-smallest", ask: "What is the smallest version you could build to test it?", hint: "Cardboard, tape or a drawing can be enough." },
      { id: "plan-need", ask: "What do you need, and who could help?", hint: "List materials, skills, and an adult for anything risky." },
    ],
  },
  {
    id: "test",
    title: "Test",
    maturity: "Tested",
    purpose: "Try it, and write down what really happened.",
    questions: [
      { id: "test-result", ask: "What happened when you tested it?", hint: "Include what failed. Numbers help, and so do a user’s own words." },
    ],
  },
  {
    id: "improve",
    title: "Improve",
    maturity: "Iterated",
    purpose: "Change one thing because of the evidence.",
    questions: [
      { id: "improve-change", ask: "What will you change because of that test?", hint: "Change one thing at a time, so you know what made the difference." },
    ],
  },
  {
    id: "share",
    title: "Share",
    maturity: "Ready to share",
    purpose: "Explain the problem, the evidence, and what you need next.",
    questions: [
      { id: "share-next", ask: "What do you want to do next, and what help do you need?", hint: "A mentor, a component, a place to test, or someone to try it." },
    ],
  },
];

export const miraQuestions = miraStages.flatMap((stage) =>
  stage.questions.map((question) => ({ ...question, stage })),
);

export type MiraAnswers = Record<string, string>;

const answered = (answers: MiraAnswers, id: string) => Boolean(answers[id]?.trim());

export const stageDone = (stage: MiraStage, answers: MiraAnswers) =>
  stage.questions.every((q) => answered(answers, q.id));

/** How far the project has got without gaps. A late answer cannot skip evidence. */
export function maturity(answers: MiraAnswers): string | null {
  const gap = miraStages.findIndex((stage) => !stageDone(stage, answers));
  return gap === 0 ? null : miraStages.at(gap === -1 ? -1 : gap - 1)!.maturity;
}

/** First unanswered question after `from`, wrapping round; null when all are done. */
export function nextQuestion(answers: MiraAnswers, from = -1): number | null {
  for (let step = 1; step <= miraQuestions.length; step++) {
    const i = (from + step) % miraQuestions.length;
    if (!answered(answers, miraQuestions[i].id)) return i;
  }
  return null;
}

// shortcut: English and a few Hindi/Hinglish words only, replace when a reviewed safety service exists
const RISK =
  /\b(mains|sockets?|plugs?|220\s?v|230\s?v|high voltage|lithium|li-?ion|acids?|bleach|petrol|kerosene|diesel|lpg|gas cylinders?|fires?|flames?|burn(?:ing)?|explo\w+|chemicals?|poison\w*|medicines?|drugs?|knife|knives|blades?|drill\w*|solder\w*|welding|bijli|aag|tezaab)\b|बिजली|आग(?![ेा])|तेज़ाब|गैस/i;

export const needsAdult = (answers: MiraAnswers) => RISK.test(Object.values(answers).join(" "));

/** Plain-text notebook the student can keep, print or send to a mentor. */
export function notebookText(answers: MiraAnswers): string {
  const pages = miraStages
    .filter((stage) => stage.questions.some((q) => answered(answers, q.id)))
    .map((stage) =>
      [
        stage.title.toUpperCase(),
        ...stage.questions
          .filter((q) => answered(answers, q.id))
          .map((q) => `${q.ask}\n${answers[q.id].trim()}`),
      ].join("\n\n"),
    );
  return ["MY IDEA NOTEBOOK", `Progress: ${maturity(answers) ?? "Just started"}`, ...pages].join("\n\n") + "\n";
}

/** The five questions that recur through the book and the platform. */
export const recurringQuestions = [
  "What did I notice?",
  "What am I missing?",
  "What could I try?",
  "How would I know?",
  "Who could this help?",
];
