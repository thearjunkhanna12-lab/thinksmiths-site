import assert from "node:assert/strict";
import { test } from "node:test";
import { maturity, miraQuestions, needsAdult, nextQuestion, notebookText } from "./mira.ts";

const all = Object.fromEntries(miraQuestions.map((q) => [q.id, "x"]));

test("maturity stops at the first gap", () => {
  assert.equal(maturity({}), null);
  assert.equal(maturity({ "notice-what": "  " }), null);
  assert.equal(maturity({ "notice-what": "x", "test-result": "x" }), "Observation");
  assert.equal(maturity({ "notice-what": "x", "frame-who": "x" }), "Observation");
  assert.equal(maturity(all), "Ready to share");
});

test("nextQuestion wraps back to skipped questions, then ends", () => {
  assert.equal(nextQuestion({}), 0);
  const skippedFirst = { ...all, "notice-what": "" };
  assert.equal(nextQuestion(skippedFirst, miraQuestions.length - 1), 0);
  assert.equal(nextQuestion(all, 3), null);
});

test("risky ideas are flagged, ordinary ones are not", () => {
  for (const risky of ["plug it into the socket", "use 220V", "mix acid", "बिजली का तार"]) {
    assert.ok(needsAdult({ a: risky }), risky);
  }
  assert.ok(!needsAdult({ a: "water gets warm in my bottle on the bus" }));
});

test("export leaves out unanswered questions", () => {
  const text = notebookText({ "notice-what": "The tap drips" });
  assert.match(text, /The tap drips/);
  assert.doesNotMatch(text, /IMPROVE/);
});
