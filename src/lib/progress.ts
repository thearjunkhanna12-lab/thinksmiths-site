"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProgressRecord, ProgressState } from "@/content/types";

/**
 * Student progress, stored in the browser.
 *
 * No accounts, no sign-in, no personal data leaving the device — which keeps
 * a platform aimed at minors out of a great deal of compliance trouble. The
 * trade-off is that progress does not follow a student across devices.
 *
 * To add cross-device sync later, replace the read/write here with API calls;
 * the hook's shape is deliberately storage-agnostic.
 */
const KEY = "thinksmiths.lab.progress.v1";

function read(): ProgressRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ProgressRecord[]) : [];
  } catch {
    return [];
  }
}

function write(records: ProgressRecord[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(records));
    window.dispatchEvent(new Event("thinksmiths:progress"));
  } catch {
    // Storage full or blocked (private mode). Progress simply will not persist.
  }
}

export function useProgress() {
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRecords(read());
    setLoaded(true);

    const sync = () => setRecords(read());
    window.addEventListener("thinksmiths:progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("thinksmiths:progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const get = useCallback(
    (slug: string) => records.find((r) => r.slug === slug),
    [records],
  );

  const set = useCallback(
    (slug: string, kind: ProgressRecord["kind"], state: ProgressState) => {
      const next = read().filter((r) => r.slug !== slug);
      if (state !== "not-started") {
        const existing = read().find((r) => r.slug === slug);
        next.push({
          slug,
          kind,
          state,
          updatedAt: new Date().toISOString(),
          completedSteps: existing?.completedSteps ?? [],
        });
      }
      write(next);
      setRecords(next);
    },
    [],
  );

  const toggleStep = useCallback((slug: string, stepId: string) => {
    const all = read();
    const existing = all.find((r) => r.slug === slug);
    const steps = new Set(existing?.completedSteps ?? []);
    steps.has(stepId) ? steps.delete(stepId) : steps.add(stepId);

    const next = all.filter((r) => r.slug !== slug);
    next.push({
      slug,
      kind: "project",
      // Any completed step means the project is underway.
      state: existing?.state === "completed" ? "completed" : "in-progress",
      updatedAt: new Date().toISOString(),
      completedSteps: [...steps],
    });
    write(next);
    setRecords(next);
  }, []);

  const reset = useCallback(() => {
    write([]);
    setRecords([]);
  }, []);

  return { records, loaded, get, set, toggleStep, reset };
}
