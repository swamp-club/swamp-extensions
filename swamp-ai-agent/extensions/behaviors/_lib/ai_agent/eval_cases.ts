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
import { z } from "npm:zod@4.6.7";
import type { Settings } from "./config.ts";
import { expressionProblem } from "./eval_checks.ts";
import { isRecord } from "./json_schema.ts";
import { sentTo, textOf } from "./sent.ts";
import type { CelEnvironment } from "./tools.ts";

const MAX_CASES = 20;
const MAX_COST_USD = 100;
const MAX_MOCK_CHARS = 100_000;
const MAX_PROBLEMS = 30;

const CaseSchema = z.strictObject({
  // it goes in the log, where the app reads it back
  name: z.string().regex(
    /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,
    "use at most 64 letters, digits, _, . and -",
  ),
  question: z.string().max(20_000).optional(),
  input: z.record(z.string(), z.unknown()).optional(),
  assert: z.array(z.string().min(1)).max(20).default([]),
  mocks: z.record(z.string(), z.unknown()).default({}),
});

const EvalsSchema = z.strictObject({
  costUsd: z.number().positive().max(MAX_COST_USD),
  cases: z.array(CaseSchema).min(1).max(MAX_CASES),
});

/** one test case, ready to be asked */
export interface EvalCase {
  readonly name: string;
  /** the question and input as one text */
  readonly text: string;
  readonly assert: readonly string[];
  readonly mocks: Readonly<Record<string, unknown>>;
}

export interface Evals {
  readonly costUsd: number;
  readonly cases: readonly EvalCase[];
}

/** every problem at once, so that an admin fixes them in one go */
export class EvalSettingsError extends Error {
  constructor(problems: readonly string[]) {
    const shown = problems.slice(0, MAX_PROBLEMS);
    const more = problems.length - shown.length;
    super(
      `The agent's evals can't run:\n${
        shown.map((problem) => `- ${problem}`).join("\n")
      }${more > 0 ? `\n- and ${more} more` : ""}`,
    );
  }
}

/**
 * The agent's test cases, or those named in `wanted`, once nothing is wrong
 * with any of them. `saved` is what the agent's settings hold for them, before
 * swamp put in the values of its expressions
 */
export function evalsOf(
  settings: Settings,
  saved: unknown,
  wanted: readonly string[] | undefined,
  cel: () => CelEnvironment,
): Evals {
  const { evals, limits } = settings;
  if (evals !== undefined && !isRecord(evals)) {
    throw new EvalSettingsError([
      "they must be an object with costUsd and cases",
    ]);
  }
  if (evals?.costUsd === undefined) {
    throw new Error(
      "Evals are off for this agent. An admin turns them on by setting evals.costUsd, the most that one eval may cost",
    );
  }
  // swamp has put the value in by now, and a case's text goes to the provider
  if (JSON.stringify(saved ?? null).includes("${{")) {
    throw new EvalSettingsError([
      "they hold a ${{ }} expression. Its value would be sent to the model's provider, so cases can't have any",
    ]);
  }
  const parsed = EvalsSchema.safeParse(evals);
  if (!parsed.success) {
    throw new EvalSettingsError(
      parsed.error.issues.map(({ path, message }) =>
        `${placeOf(evals, path)}: ${message}`
      ),
    );
  }
  const { costUsd, cases } = parsed.data;
  const names = cases.map(({ name }) => name);
  const problems = [
    ...(costUsd < limits.costUsd
      ? [
        `costUsd is $${costUsd}, less than the $${limits.costUsd} that one question may cost, so no case could start`,
      ]
      : []),
    ...new Set(
      names.filter((name, i) => names.indexOf(name) !== i)
        .map((name) => `two cases have the name ${name}`),
    ),
    ...(wanted ?? []).filter((name) => !names.includes(name))
      .map((name) => `there is no case with the name ${JSON.stringify(name)}`),
  ];
  const ready = cases.flatMap(
    ({ name, question, input, assert, mocks }): EvalCase[] => {
      const wrong = (problem: string) =>
        void problems.push(`${name}: ${problem}`);
      assert.forEach((expression, i) => {
        const problem = expressionProblem(expression, cel);
        if (problem !== undefined) wrong(`check ${i + 1} ${problem}`);
      });
      if (JSON.stringify(mocks).length > MAX_MOCK_CHARS) {
        wrong(`its mocks are longer than ${MAX_MOCK_CHARS} characters`);
      }
      try {
        const text = textOf(sentTo(settings, { question, input }));
        return [{ name, text, assert, mocks }];
      } catch (error) {
        wrong(error instanceof Error ? error.message : String(error));
        return [];
      }
    },
  );
  if (problems.length > 0) throw new EvalSettingsError(problems);
  return {
    costUsd,
    cases: wanted === undefined
      ? ready
      : ready.filter(({ name }) => wanted.includes(name)),
  };
}

/** "cases.2 (its-name).question", to find it by */
function placeOf(evals: unknown, path: readonly PropertyKey[]): string {
  const [list, index, ...rest] = path;
  if (list !== "cases" || typeof index !== "number") {
    return path.map(String).join(".") || "evals";
  }
  const cases = (evals as { cases: { name?: unknown }[] }).cases;
  const name = cases[index]?.name;
  return [
    typeof name === "string" && CaseSchema.shape.name.safeParse(name).success
      ? `case ${index + 1} (${name})`
      : `case ${index + 1}`,
    ...rest.map(String),
  ].join(", ");
}

/** the mocks that name no tool of the agent's; `offered` are those it opened */
export function mockProblems(
  cases: readonly EvalCase[],
  settings: Settings,
  offered: readonly string[],
): string[] {
  const known = new Set([
    ...settings.tools.map(({ name }) => name),
    ...offered,
  ]);
  return cases.flatMap(({ name, mocks }) =>
    Object.keys(mocks).filter((tool) => !known.has(tool)).map((tool) =>
      `${name}: it mocks ${
        JSON.stringify(tool)
      }, which is not one of the agent's tools`
    )
  );
}
