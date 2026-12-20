"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Message = { role: "user" | "model"; text: string };

const SUGGESTIONS = [
  "What should I build first?",
  "My LED won't light up",
  "Explain voltage dividers simply",
  "What do I need for the cooler box?",
];

/**
 * Floating Lab assistant. Talks to /api/chat, which holds the Gemini key
 * server-side. Conversation lives in component state only — nothing is stored.
 */
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    setError(null);
    const next: Message[] = [...messages, { role: "user", text: trimmed }];
    setMessages(next);
    setInput("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch {
      setError("I couldn't reach the server. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="lab-assistant"
        className={cn(
          "fixed bottom-5 right-5 z-60 inline-flex items-center gap-2.5 rounded-full py-3.5 pl-4 pr-5 font-semibold shadow-lift transition-all duration-300 ease-out-expo",
          "bg-brand-700 text-white hover:bg-brand-400 active:scale-95",
          open && "scale-0 opacity-0",
        )}
      >
        <span className="relative flex size-5 items-center justify-center">
          <Icon name="bot" className="size-5" strokeWidth={1.8} />
          <span
            aria-hidden
            className="absolute inset-0 animate-pulse-ring rounded-full bg-ink-1000/30"
          />
        </span>
        Ask the Lab
      </button>

      {/* Panel */}
      <div
        id="lab-assistant"
        role="dialog"
        aria-label="Lab assistant"
        aria-modal="false"
        className={cn(
          "fixed inset-x-3 bottom-3 z-60 flex flex-col overflow-hidden rounded-2xl border border-ink-700 bg-ink-1000/95 shadow-lift transition-all duration-300 ease-out-expo",
          "sm:inset-x-auto sm:right-5 sm:w-[26rem]",
          "h-[min(34rem,calc(100dvh-1.5rem))]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-ink-800 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/30">
              <Icon name="bot" className="size-4.5" strokeWidth={1.8} />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-ink-50">Lab assistant</p>
              <p className="text-[0.6875rem] text-ink-500">Grounded in Lab guides</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setError(null);
                }}
                aria-label="Clear conversation"
                className="inline-flex size-8 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-900 hover:text-ink-50"
              >
                <Icon name="refresh" className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="inline-flex size-8 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-900 hover:text-ink-50"
            >
              <Icon name="x" className="size-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
          {messages.length === 0 ? (
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl rounded-tl-sm border border-ink-800 bg-ink-950 p-4">
                <p className="text-sm leading-relaxed text-ink-200">
                  Hi. I can help with Lab projects — explaining steps, debugging builds,
                  understanding concepts, or working out what to build next.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">
                  I&apos;ll tell you when I&apos;m not sure rather than guess. For anything
                  involving mains electricity, tools, chemicals, or heat, I&apos;ll send you to an
                  adult or mentor.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-label text-ink-600">Try asking</p>
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="rounded-xl border border-ink-800 px-3.5 py-2.5 text-left text-sm text-ink-300 transition-colors hover:border-brand-500/40 hover:text-ink-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {messages.map((message, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    message.role === "user"
                      ? "self-end rounded-br-sm bg-brand-500/15 text-brand-900 ring-1 ring-brand-500/25"
                      : "self-start rounded-tl-sm border border-ink-800 bg-ink-950 text-ink-200",
                  )}
                >
                  <MessageText text={message.text} />
                </div>
              ))}

              {busy && (
                <div className="self-start rounded-2xl rounded-tl-sm border border-ink-800 bg-ink-950 px-4 py-3.5">
                  <span className="flex gap-1.5" aria-label="Thinking">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="size-1.5 animate-pulse rounded-full bg-brand-400"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </span>
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="self-start rounded-xl border border-signal-rose/30 bg-signal-rose/10 px-4 py-3 text-sm text-signal-rose"
                >
                  {error}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="border-t border-ink-800 p-3"
        >
          <div className="flex items-end gap-2 rounded-xl border border-ink-700 bg-ink-950 p-2 focus-within:border-brand-500/60">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={1}
              placeholder="Ask about a project, a concept, or what's gone wrong…"
              aria-label="Message the Lab assistant"
              className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-ink-50 placeholder:text-ink-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label="Send"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white transition-colors hover:bg-brand-400 disabled:opacity-40"
            >
              <Icon name="send" className="size-4" strokeWidth={2} />
            </button>
          </div>
          <p className="mt-2 px-1 text-[0.6875rem] leading-relaxed text-ink-600">
            An AI can be wrong. Check anything safety-related with a mentor or an adult.
          </p>
        </form>
      </div>
    </>
  );
}

/** Minimal markdown: paragraphs, bullets, `code`, **bold**, and links. */
function MessageText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);

  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => /^\s*[-*]\s+/.test(l));

        if (isList) {
          return (
            <ul key={i} className={cn("flex flex-col gap-1.5", i > 0 && "mt-3")}>
              {lines.map((line, j) => (
                <li key={j} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-50" />
                  <span>{inline(line.replace(/^\s*[-*]\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i} className={cn(i > 0 && "mt-3")}>
            {inline(block.replace(/^#{1,6}\s+/gm, ""))}
          </p>
        );
      })}
    </>
  );
}

function inline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="rounded bg-ink-900 px-1 py-0.5 font-mono text-[0.85em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          className="text-brand-700 underline underline-offset-2 hover:text-brand-800"
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}
