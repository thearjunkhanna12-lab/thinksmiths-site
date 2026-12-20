"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import {
  maturity,
  miraQuestions,
  miraStages,
  needsAdult,
  nextQuestion,
  notebookText,
  stageDone,
  type MiraAnswers,
} from "@/content/mira";

// shortcut: one idea at a time on one device, move to accounts when Lab and Mira share sign-in
const KEY = "thinksmiths.mira.notebook.v1";

function load(): MiraAnswers {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(Object.entries(saved).filter(([, v]) => typeof v === "string"));
  } catch {
    return {};
  }
}

/** The slice of the browser speech API used here; TypeScript does not ship types for it. */
type Recognition = {
  lang: string;
  continuous: boolean;
  onresult: (event: {
    resultIndex: number;
    results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
  }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

const speechApi = () => {
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

export function MiraNotebook() {
  const [answers, setAnswers] = useState<MiraAnswers>({});
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  /** Index into miraQuestions, or null once everything is answered. */
  const [current, setCurrent] = useState<number | null>(0);
  const [canSpeak, setCanSpeak] = useState(false);
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = load();
    setAnswers(saved);
    setCurrent(nextQuestion(saved));
    setCanSpeak(Boolean(speechApi()));
    setLoaded(true);
    return () => recognition.current?.abort();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(answers));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [answers, loaded]);

  const question = current === null ? null : miraQuestions[current];
  const started = Object.values(answers).some((a) => a.trim());
  const previous = current ? answers[miraQuestions[current - 1].id]?.trim() : undefined;

  function goTo(index: number | null) {
    recognition.current?.abort();
    recognition.current = null;
    setListening(false);
    setVoiceError(null);
    setCurrent(index);
    requestAnimationFrame(() => {
      card.current?.scrollIntoView({ block: "nearest" });
      (index === null ? card.current : field.current)?.focus({ preventScroll: true });
    });
  }

  function toggleVoice() {
    if (listening) {
      // stop(), not abort(), so the last words still arrive.
      recognition.current?.stop();
      return;
    }
    const Api = speechApi();
    if (!Api || !question) return;
    const id = question.id;
    const session = new Api();
    session.lang = language;
    session.continuous = true;
    session.onresult = (event) => {
      let heard = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) heard += event.results[i][0].transcript;
      }
      if (heard.trim()) {
        setAnswers((prev) => ({ ...prev, [id]: `${prev[id] ?? ""} ${heard.trim()}`.trim() }));
      }
    };
    session.onerror = ({ error }) => {
      if (error === "aborted") return;
      setVoiceError(
        error === "not-allowed"
          ? "The microphone is blocked. Allow it in your browser, or type your answer."
          : "We could not hear that. Try again, or type your answer.",
      );
    };
    session.onend = () => {
      if (recognition.current === session) {
        recognition.current = null;
        setListening(false);
      }
    };
    setVoiceError(null);
    recognition.current = session;
    try {
      session.start();
      setListening(true);
    } catch {
      recognition.current = null;
      setVoiceError("Voice did not start. Please type your answer.");
    }
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([notebookText(answers)], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-idea-notebook.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  function startAgain() {
    const sure = window.confirm(
      "Start a new idea? This clears the notebook on this device. Download it first if you want to keep it.",
    );
    if (!sure) return;
    setAnswers({});
    goTo(0);
  }

  // Hold the questions back until saved answers are read, so nothing typed is overwritten.
  if (!loaded) return <p className="mt-10 text-ink-400">Opening your notebook…</p>;

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div ref={card} tabIndex={-1} className="surface-card scroll-mt-24 rounded-3xl p-6 outline-none md:p-10">
        {question && current !== null ? (
          <>
            <p className="text-sm font-semibold text-brand-700">
              {question.stage.title}
              <span className="font-normal text-ink-400 tnum">
                {" "}
                · question {current + 1} of {miraQuestions.length}
              </span>
            </p>
            {previous && (
              <p className="mt-5 border-l-2 border-brand-500/50 pl-4 text-sm leading-relaxed text-ink-300">
                <span className="block text-xs text-ink-400">Your last answer</span>
                <span className="line-clamp-4">{previous}</span>
              </p>
            )}
            <label
              htmlFor="mira-answer"
              className="mt-6 block font-display text-2xl font-bold text-balance text-ink-50 md:text-3xl"
            >
              {question.ask}
            </label>
            <p id="mira-hint" className="mt-3 leading-relaxed text-ink-300">
              {question.hint}
            </p>

            <textarea
              ref={field}
              id="mira-answer"
              aria-describedby="mira-hint"
              rows={5}
              maxLength={2000}
              value={answers[question.id] ?? ""}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [question.id]: e.target.value }))}
              className="mt-6 w-full rounded-xl border border-ink-700 bg-white p-4 text-base leading-relaxed text-ink-100"
            />

            {canSpeak ? (
              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant={listening ? "danger" : "outline"}
                    iconLeft={listening ? "x" : "mic"}
                    onClick={toggleVoice}
                  >
                    {listening ? "Stop listening" : "Speak your answer"}
                  </Button>
                  <label className="flex items-center gap-2 text-sm text-ink-300">
                    Language
                    <select
                      value={language}
                      disabled={listening}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="h-11 rounded-lg border border-ink-700 bg-white px-3 text-ink-100"
                    >
                      <option value="en-IN">English</option>
                      <option value="hi-IN">हिन्दी</option>
                    </select>
                  </label>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-400">
                  Your browser turns speech into text and may send the audio to its own provider.
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm text-ink-400">
                This browser cannot take voice answers, so please type.
              </p>
            )}
            <p role="status" className="mt-2 text-sm text-signal-rose">
              {voiceError}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-ink-800 pt-6">
              <Button
                type="button"
                size="lg"
                iconRight="arrow-right"
                disabled={!answers[question.id]?.trim()}
                onClick={() => goTo(nextQuestion(answers, current))}
              >
                Next question
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={() => goTo((current + 1) % miraQuestions.length)}
              >
                Skip for now
              </Button>
            </div>
          </>
        ) : (
          <>
            <Icon name="check-circle" className="size-9 text-brand-700" />
            <h2 className="mt-5 font-display text-3xl font-bold text-ink-50">Your idea is ready to share</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-ink-300">
              You have a problem, some evidence, a test and a next step. Download your notebook, show it
              to someone you trust, and ask them what is missing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button type="button" size="lg" iconLeft="download" onClick={download}>
                Download notebook
              </Button>
              <ButtonLink href="/get-involved?audience=student" variant="outline" size="lg">
                Ask ThinkSmiths for help
              </ButtonLink>
            </div>
          </>
        )}

        {needsAdult(answers) && (
          <div role="status" className="mt-8 flex gap-4 rounded-2xl border border-signal-rose/30 bg-signal-rose/6 p-5">
            <Icon name="shield-alert" className="size-6 shrink-0 text-signal-rose" />
            <p className="text-sm leading-relaxed text-ink-200">
              <strong className="text-ink-50">Show this to an adult before you build.</strong> Your notes
              mention something that can hurt people, such as electricity, heat, chemicals or sharp tools.
              Keep planning, but let someone who knows check it first.
            </p>
          </div>
        )}
      </div>

      <aside aria-label="Your notebook" className="rounded-3xl border border-ink-800 bg-ink-950 p-6 md:p-8">
        <h2 className="font-display text-xl font-bold text-ink-50">Your notebook</h2>
        <p className="mt-1 text-sm text-ink-300">
          Progress: <strong className="text-brand-700">{maturity(answers) ?? "Just started"}</strong>
        </p>

        <ol className="mt-5 divide-y divide-ink-800 border-y border-ink-800">
          {miraStages.map((stage) => (
            <li key={stage.id} className="py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink-100">
                <Icon
                  name={stageDone(stage, answers) ? "check-circle" : "chevron-right"}
                  className={cn("size-4", stageDone(stage, answers) ? "text-brand-700" : "text-ink-600")}
                />
                {stage.title}
                {stageDone(stage, answers) && <span className="sr-only">(answered)</span>}
              </div>
              {stage.questions.map((q) => {
                const index = miraQuestions.findIndex((m) => m.id === q.id);
                const answer = answers[q.id]?.trim();
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={index === current ? "step" : undefined}
                    className={cn(
                      "mt-1 block w-full rounded-lg px-6 py-2 text-left text-sm leading-relaxed transition-colors hover:bg-ink-900",
                      index === current && "bg-brand-50",
                      answer ? "text-ink-200" : "text-ink-500",
                    )}
                  >
                    <span className={cn("line-clamp-3", !answer && "italic")}>{answer || q.ask}</span>
                    {answer && <span className="sr-only"> (edit)</span>}
                  </button>
                );
              })}
            </li>
          ))}
        </ol>

        {saveFailed && (
          <p role="alert" className="mt-4 text-sm text-signal-rose">
            This browser is not saving your notebook. Download it before you leave.
          </p>
        )}
        {started && (
          <div className="mt-5 flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" iconLeft="download" onClick={download}>
              Download
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={startAgain}>
              Start a new idea
            </Button>
          </div>
        )}
        <p className="mt-5 text-sm leading-relaxed text-ink-300">
          Need a skill first?{" "}
          <Link href="/lab/tracks" className="font-semibold text-brand-700 underline underline-offset-4">
            Find it in the Lab
          </Link>
        </p>
      </aside>
    </div>
  );
}
