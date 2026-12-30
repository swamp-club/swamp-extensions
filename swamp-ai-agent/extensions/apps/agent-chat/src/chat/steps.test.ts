// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { expect, test } from "bun:test";
import examples from "./kept_examples.json" with { type: "json" };
import { summaryOf, turnFrom } from "./model.ts";
import {
  barOf,
  dataIn,
  endedAs,
  keepsResults,
  nameOf,
  secondsOf,
  stepsFrom,
  traceIn,
  wentWrong,
  whyNone,
} from "./steps.ts";

const STEPS = [
  { kind: "model", at: 0, ms: 600, ended: "tools", costUsd: 0.001 },
  { kind: "tool", at: 600, ms: 300, call: 0, chars: 9 },
  { kind: "tool", at: 900, ms: 0, call: 1 },
  { kind: "correction", at: 900, ms: 0 },
  { kind: "model", at: 900, ms: 100, ended: "rate_limited" },
];
const turn = (over: Record<string, unknown> = {}) =>
  turnFrom("answer-1", {
    question: "Q",
    askedAt: "2026-12-29T10:00:00.000Z",
    status: "answered",
    toolCalls: [
      { tool: "look", arguments: {}, ok: true },
      { tool: "logs", arguments: {}, ok: false },
    ],
    steps: STEPS,
    ...over,
  })!;

test("steps: read as saved, and an older answer has none", () => {
  const one = turn();
  expect(one.steps!.map((step) => nameOf(step, one))).toEqual([
    "Model call",
    "look",
    "logs",
    "Asked for a correction",
    "Model call",
  ]);
  expect(one.steps!.map((step) => wentWrong(step, one))).toEqual([
    false,
    false,
    true,
    false,
    true,
  ]);
  expect(turn({ steps: undefined }).steps).toBeUndefined();
});

test("steps: a form that isn't known is still shown, or left out", () => {
  const steps = stepsFrom([
    { kind: "dream", at: 1, ms: 2, ended: "woke_up" },
    { kind: "tool", at: 1, ms: 2, call: 99 },
    { kind: "model", at: "soon", ms: 1 },
    { at: -5, ms: -1 },
    "x",
  ]);
  expect(steps.map((step) => nameOf(step, turn()))).toEqual([
    "dream",
    "Tool",
    "Step",
  ]);
  expect(endedAs(steps[0].ended!)).toBe("woke up");
  expect([steps[2].at, steps[2].ms]).toEqual([0, 0]);
  expect(stepsFrom("x")).toEqual([]);
});

test("steps: say when their figures are only the most it can have been", () => {
  const of = (estimated: unknown) =>
    stepsFrom([{ kind: "model", at: 0, ms: 1, estimated }])[0].estimated;
  expect([of(true), of(undefined), of("x")]).toEqual([true, false, false]);
});

test("bars: on one line of time, always to be seen and never past its end", () => {
  const steps = stepsFrom(STEPS);
  expect(barOf(steps[0], steps)).toEqual({ left: 0, width: 60 });
  expect(barOf(steps[1], steps)).toEqual({ left: 60, width: 30 });
  expect(barOf(steps[2], steps)).toEqual({ left: 90, width: 1 });
  const still = stepsFrom([{ kind: "model", at: 0, ms: 0 }]);
  for (
    const all of [steps, still, stepsFrom([{ kind: "x", at: 100, ms: 0 }])]
  ) {
    for (const step of all) {
      const { left, width } = barOf(step, all);
      expect(left >= 0 && width >= 1 && left + width <= 100).toBe(true);
    }
  }
});

test("a time so short that it would round to none", () => {
  expect([0, 49, 50, 1234, 61_000].map(secondsOf)).toEqual([
    "< 0.1 s",
    "< 0.1 s",
    "0.1 s",
    "1.2 s",
    "1 min 1 s",
  ]);
});

test("what was kept: by step, and why there is none", () => {
  const trace = traceIn({
    dataArtifacts: [{
      name: "ownTrace",
      tags: { specName: "ownTrace" },
      attributes: {
        entries: [
          { step: 1, text: "RESULT" },
          { step: 2, left: "too_large" },
          { step: 3, left: "eaten" },
          { text: "no step" },
        ],
      },
    }],
  });
  expect([...trace.keys()]).toEqual([1, 2, 3]);
  expect(trace.get(1)!.text).toBe("RESULT");
  expect(whyNone(trace.get(2))).toContain("too large");
  expect(whyNone(trace.get(3))).toContain("eaten");
  expect(whyNone(trace.get(0))).toBe("Nothing is kept of this step.");
  expect(traceIn({ dataArtifacts: [] }).size).toBe(0);
});

test("before asking: works out the time as the agent does", () => {
  // the agent's own tests run the same examples
  for (const { keepFor, answers, results } of examples) {
    const { toolResultsFor } = summaryOf({
      trace: { toolResults: true, ...(keepFor && { keepFor }) },
      keepAnswersFor: answers,
    });
    expect([keepFor, answers, toolResultsFor]).toEqual([
      keepFor,
      answers,
      results,
    ]);
  }
});

test("before asking: says for how long results are kept", () => {
  const says = (trace: unknown, keepAnswersFor?: string) =>
    keepsResults(summaryOf({ trace, keepAnswersFor }));
  const on = { toolResults: true };
  expect(says(on)).toBe(
    "This agent keeps what its tools return for 7 days. Whoever may read its data can read it.",
  );
  expect(says({ ...on, keepFor: "1y" })).toContain("for 30 days.");
  expect(says({ ...on, keepFor: "1y" }, "infinite")).toContain("for 1 year.");
  expect(says(on, "12h")).toContain("for 12 hours.");
  for (const keep of ["ephemeral", "job", "workflow"]) {
    expect(says(on, keep)).toBeUndefined();
  }
  expect(says({ toolResults: false })).toBeUndefined();
  expect(says(undefined)).toBeUndefined();
});

test("JSON in a text: only what reading it leaves as it is", () => {
  expect(dataIn(' {"a":[1.5,"12345678901234567890"]}')).toEqual({
    a: [1.5, "12345678901234567890"],
  });
  for (
    const text of [
      '{"id":12345678901234567890}',
      '{"a":1',
      "12",
      '"text"',
      "[cut: 500 characters in all]",
      "",
    ]
  ) expect(dataIn(text)).toBeUndefined();
  // one that is very long, and not JSON after all
  expect(dataIn(`{"${"\\x".repeat(200_000)}`)).toBeUndefined();
});
