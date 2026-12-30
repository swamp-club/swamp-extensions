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
/** An agent's test cases and their reports, read out of swamp's replies. */
import {
  isObj,
  num,
  type Obj,
  objects,
  str,
  textOf,
  type ToolCall,
  toolCallsFrom,
  type Written,
  written,
} from "./model.ts";

/** One run holds the agent for no longer than one question may. */
const AT_ONCE = 10;
/** What a question may cost when an agent's settings don't say. */
const QUESTION_USD = 0.5;

export interface EvalCase {
  name: string;
  /** The question and input as one text. */
  sent: string;
  assert: string[];
  mocks?: Obj;
}

export interface EvalSettings {
  /** The most one run may cost. Evals are off without it. */
  costUsd?: number;
  questionUsd: number;
  cases: EvalCase[];
}

export type CaseStatus = "passed" | "failed" | "not_run";

export interface Check {
  expression: string;
  passed: boolean;
  result?: string;
}

export interface CaseResult {
  name: string;
  sent: string;
  mocks?: Obj;
  status: CaseStatus;
  answer?: string;
  output?: unknown;
  reason?: string;
  note?: string;
  checks: Check[];
  toolCalls: (ToolCall & { mocked: boolean })[];
  modelCalls: number;
  costUsd: number;
  estimated: boolean;
  seconds: number;
}

export interface ReportSummary {
  id: string;
  startedAt: string;
  model: string;
  passed: number;
  failed: number;
  notRun: number;
  costUsd: number;
  estimated: boolean;
  priceFrom?: string;
  servedBy?: string;
  seconds: number;
}

export interface Report extends ReportSummary {
  cases: CaseResult[];
}

export interface Reports {
  reports: ReportSummary[];
  more: boolean;
}

/** Undefined for an agent whose settings have no evals. */
export function evalsOf(globalArguments: unknown): EvalSettings | undefined {
  if (!isObj(globalArguments) || !isObj(globalArguments.evals)) {
    return undefined;
  }
  const { evals, limits } = globalArguments;
  const names = new Set<string>();
  return {
    costUsd: num(evals.costUsd),
    questionUsd: (isObj(limits) ? num(limits.costUsd) : undefined) ??
      QUESTION_USD,
    // `eval` says what is wrong with a case; here it only has to have a name
    cases: objects(evals.cases).flatMap((one) => {
      const name = str(one.name);
      if (name === undefined || names.has(name)) return [];
      names.add(name);
      return [{
        name,
        sent: textOf({
          question: str(one.question),
          ...(isObj(one.input) ? { input: one.input } : {}),
        }),
        assert: Array.isArray(one.assert)
          ? one.assert.filter((e) => typeof e === "string")
          : [],
        ...(isObj(one.mocks) ? { mocks: one.mocks } : {}),
      }];
    }),
  };
}

function summaryFrom(id: unknown, v: Obj): ReportSummary | undefined {
  const startedAt = str(v.startedAt);
  if (typeof id !== "string" || startedAt === undefined) return undefined;
  return {
    id,
    startedAt,
    model: str(v.model) ?? "",
    passed: num(v.passed) ?? 0,
    failed: num(v.failed) ?? 0,
    notRun: num(v.notRun) ?? 0,
    costUsd: num(v.costUsd) ?? 0,
    estimated: v.estimated === true,
    priceFrom: str(v.priceFrom),
    servedBy: str(v.servedBy),
    seconds: num(v.seconds) ?? 0,
  };
}

function resultFrom(v: Obj): CaseResult[] {
  const name = str(v.name);
  if (name === undefined) return [];
  const calls = objects(v.toolCalls);
  return [{
    name,
    sent: str(v.sent) ?? "",
    ...(isObj(v.mocks) ? { mocks: v.mocks } : {}),
    status: v.status === "passed" || v.status === "not_run"
      ? v.status
      : "failed",
    answer: str(v.answer),
    output: v.output,
    reason: str(v.reason),
    note: str(v.note),
    checks: objects(v.checks).map((check) => ({
      expression: str(check.expression) ?? "",
      passed: check.passed === true,
      result: str(check.result),
    })),
    toolCalls: toolCallsFrom(calls).map((call, i) => ({
      ...call,
      mocked: calls[i].mocked === true,
    })),
    modelCalls: num(v.modelCalls) ?? 0,
    costUsd: num(v.costUsd) ?? 0,
    estimated: v.estimated === true,
    seconds: num(v.seconds) ?? 0,
  }];
}

function reportFrom(id: unknown, v: Obj): Report | undefined {
  const summary = summaryFrom(id, v);
  return summary &&
    { ...summary, cases: objects(v.cases).flatMap(resultFrom) };
}

export function reportsIn(run: Written): Reports {
  const page = written(run, "evalReports")?.attributes;
  return {
    reports: objects(page?.reports).flatMap((one) =>
      summaryFrom(one.id, one) ?? []
    ),
    more: page?.more === true,
  };
}

/** One that was read, or that a run of `eval` has just written. */
export function reportIn(run: Written): Report | undefined {
  const read = written(run, "ownEvalReport")?.attributes;
  if (read !== undefined) return reportFrom(read.id, read);
  const made = written(run, "evalReport");
  return made && reportFrom(made.name, made.attributes);
}

/** The runs that these cases take, so that others get a turn in between. */
export function runsOf(names: readonly string[]): string[][] {
  const runs: string[][] = [];
  for (let at = 0; at < names.length; at += AT_ONCE) {
    runs.push(names.slice(at, at + AT_ONCE));
  }
  return runs;
}

/** The most that running this many cases may cost. */
export function mostFor(
  count: number,
  { costUsd = 0, questionUsd }: EvalSettings,
): number {
  return runsOf(Array.from({ length: count }, String)).reduce(
    (sum, run) => sum + Math.min(costUsd, run.length * questionUsd),
    0,
  );
}

/** The cases an unfinished run is done with, from its log. */
export function casesSoFar(output: readonly string[]): Map<string, CaseStatus> {
  return new Map(output.flatMap((line) => {
    const [, name, status] =
      /\bCase ([\w.-]+): (passed|failed|not run)\s*$/.exec(line) ?? [];
    return name === undefined
      ? []
      : [[name, status.replace(" ", "_") as CaseStatus]];
  }));
}
