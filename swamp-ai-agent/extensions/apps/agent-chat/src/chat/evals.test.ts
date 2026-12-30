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
import {
  casesSoFar,
  evalsOf,
  mostFor,
  reportIn,
  reportsIn,
  runsOf,
} from "./evals.ts";
import { parsePath, pathFor, summaryOf } from "./model.ts";

const ID = "eval-0c5d6b1b-90e5-490f-bf84-a7a8bbc89fb5";
const wrote = (specName: string, attributes: unknown, name = specName) => ({
  dataArtifacts: [{ name, attributes, tags: { specName } }],
});

test("the reports have an address of their own", () => {
  for (
    const [path, route] of [
      ["/a/evals", { agent: "a", evals: true }],
      [`/a/evals/${ID}`, { agent: "a", evals: true, report: ID }],
    ] as const
  ) {
    expect(parsePath(path)).toEqual(route);
    expect(pathFor(route)).toBe(path);
  }
  expect(parsePath("/evals")).toEqual({ agent: "evals" });
});

test("settings with mistakes in them still show what they can", () => {
  expect(evalsOf({})).toBeUndefined();
  expect(summaryOf({ evals: 3 }).evals).toBeUndefined();
  expect(evalsOf({ evals: {} })).toEqual({
    costUsd: undefined,
    questionUsd: 0.5,
    cases: [],
  });
  const { cases, questionUsd } = evalsOf({
    limits: { costUsd: 0.2 },
    evals: {
      costUsd: 1,
      cases: [
        3,
        { question: "no name" },
        { name: "a", question: "Q", input: { n: 1 }, assert: ["x", 3] },
        { name: "a", question: "again" },
        { name: "b", mocks: { look: 1 } },
      ],
    },
  })!;
  expect(questionUsd).toBe(0.2);
  expect(cases).toEqual([
    { name: "a", sent: 'Q\n\nInput:\n{"n":1}', assert: ["x"] },
    { name: "b", sent: "", assert: [], mocks: { look: 1 } },
  ]);
});

test("cases go ten at a time, and the most they cost counts each run", () => {
  const names = Array.from({ length: 12 }, String);
  expect(runsOf(names).map((run) => run.length)).toEqual([10, 2]);
  expect(runsOf([])).toEqual([]);
  const settings = { costUsd: 3, questionUsd: 0.5, cases: [] };
  expect(mostFor(12, settings)).toBe(4);
  expect(mostFor(1, settings)).toBe(0.5);
});

test("a run's log says which cases are done", () => {
  const log = [
    "Case one: passed",
    "two: tool look",
    "10:00 Case a.b-c: not run",
    "Case three: thinking",
  ];
  expect([...casesSoFar(log)]).toEqual([
    ["one", "passed"],
    ["a.b-c", "not_run"],
  ]);
});

test("a report reads the same from the run that wrote it and later", () => {
  const report = {
    startedAt: "2026-12-29T10:00:00.000Z",
    model: "m",
    passed: 1,
    failed: 0,
    notRun: 0,
    costUsd: 0.001,
    estimated: false,
    priceFrom: "setting",
    servedBy: "a.example",
    seconds: 2,
    cases: [{
      name: "one",
      sent: "Q",
      status: "passed",
      answer: "A",
      checks: [{ expression: "true", passed: true }],
      toolCalls: [{ tool: "look", arguments: {}, ok: true, mocked: true }],
      modelCalls: 2,
      costUsd: 0.001,
      estimated: false,
      seconds: 2,
    }],
  };
  const made = reportIn(wrote("evalReport", report, ID))!;
  expect(made.id).toBe(ID);
  expect([made.priceFrom, made.servedBy]).toEqual(["setting", "a.example"]);
  expect(made.cases[0].toolCalls[0].mocked).toBe(true);
  expect(reportIn(wrote("ownEvalReport", { id: ID, ...report }))).toEqual(made);
  expect(reportIn(wrote("answer", report))).toBeUndefined();
  const { reports, more } = reportsIn(
    wrote("evalReports", { reports: [{ id: ID, ...report }, {}], more: true }),
  );
  expect([reports.map(({ id }) => id), more]).toEqual([[ID], true]);
});
