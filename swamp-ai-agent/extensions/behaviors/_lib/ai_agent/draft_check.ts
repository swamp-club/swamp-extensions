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
import type { QuestionLimits } from "./budget.ts";
import {
  calculate,
  type Calculation,
  CalculationError,
  type DataRecord,
} from "./calculation.ts";
import type { AsCaller } from "./caller.ts";
import { repeatable, type Settings, withoutKey } from "./config.ts";
import type { Answer } from "./conversation.ts";
import {
  assertDraftable,
  DraftError,
  draftOf,
  type DraftRecord,
} from "./draft.ts";
import { isRecord } from "./json_schema.ts";
import {
  canAffordPick,
  hasNumber,
  hasValue,
  isInQuestion,
  NoPickError,
  pickCalculation,
  type PickCase,
  type Picked,
} from "./pick.ts";
import type { ModelTerms } from "./provider.ts";
import { type Question, unlessEnded } from "./question.ts";
import { type Repeat, REPEAT_DAYS, type Repeated } from "./repeats.ts";
import {
  type Called,
  callTools,
  masked,
  resultOf,
  RunToolsError,
  runToolsOff,
  withoutSecrets,
} from "./run_tools.ts";
import type { CelEnvironment } from "./tools.ts";

/** the next question to this agent waits for it */
export const CHECK_SECONDS = 10;
const DAY = 24 * 60 * 60 * 1000;

/** that a pattern was tried: its name is a hash, and nothing else is kept */
export const AttemptSchema = z.object({ at: z.string() });

export type Attempt = z.infer<typeof AttemptSchema>;

async function hashOf(value: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return [...hash].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** the same until the settings change; a new key or header changes nothing */
export async function attemptNameOf(
  askedBy: string,
  { pattern }: Repeat,
  settings: Settings,
): Promise<string> {
  return `attempt-${await hashOf([askedBy, pattern, withoutKey(settings)])}`;
}

export function isRecent(attempt: unknown, now = Date.now()): boolean {
  const parsed = AttemptSchema.safeParse(attempt);
  return parsed.success &&
    !(now - Date.parse(parsed.data.at) > REPEAT_DAYS * DAY);
}

/** what an answer left of its question's limits */
function leftOf(
  limits: QuestionLimits,
  { costUsd, seconds = Infinity, modelCalls, toolCalls }: Spent,
): QuestionLimits {
  return {
    costUsd: limits.costUsd - costUsd,
    seconds: limits.seconds - seconds,
    modelCalls: limits.modelCalls - modelCalls,
    toolCalls: limits.toolCalls - toolCalls.length,
  };
}

export type Spent = Pick<
  Answer,
  "costUsd" | "seconds" | "modelCalls" | "toolCalls"
>;

/** all that a check and a pick can use, or nothing starts */
const fits = (left: QuestionLimits, calls: number, terms: ModelTerms) =>
  left.seconds >= CHECK_SECONDS && left.toolCalls >= calls &&
  left.modelCalls >= 1 && left.costUsd > 0 &&
  canAffordPick(terms, left.costUsd);

/** what somebody needs to save the draft and then run it */
export async function mayUse(me: AsCaller, agent: string): Promise<boolean> {
  const replies = await Promise.all(
    [
      { action: "run", method: "run_tools" },
      { action: "run", method: "draft" },
      { action: "read" },
    ].map((asked) =>
      me.request("access.can-i", { ...asked, resource: `behavior:${agent}` })
    ),
  );
  // the agent itself may do less than the person, and has no need to
  return replies.every((reply) =>
    reply.ok && isRecord(reply.payload) && reply.payload.callerMay === "yes"
  );
}

/**
 * Says whether the agent's tools are still what a draft was checked with.
 * undefined when one is gone or can't be seen
 */
export async function basisOf(
  me: AsCaller,
  settings: Settings,
  names: readonly string[],
): Promise<string | undefined> {
  const found = await Promise.all(
    [...new Set(names)].sort().map(async (name) => {
      const tool = repeatable(settings).find((tool) => tool.name === name);
      if (tool === undefined) return undefined;
      // a query, or a tool of swamp's own: what it may look at is in `reads`
      if (!("behavior" in tool)) {
        const { resources, tools } = settings.reads;
        return [tool, resources, tools];
      }
      const reply = await me.request("model.method.describe", {
        modelIdOrName: tool.behavior,
        methodName: tool.method,
      });
      const data = reply.ok && isRecord(reply.payload)
        ? reply.payload.data
        : undefined;
      return isRecord(data) ? [tool, data.modelType, data.version] : undefined;
    }),
  );
  return found.includes(undefined) ? undefined : await hashOf(found);
}

const scalarsIn = (value: unknown): unknown[] =>
  Array.isArray(value)
    ? value.flatMap(scalarsIn)
    : isRecord(value)
    ? Object.values(value).flatMap(scalarsIn)
    : [value];

/** a call that needs what an earlier one gave can't be fixed or asked for */
function assertNotChained({ calls, question }: Repeated, called: Gave) {
  const given = new Set<string>();
  calls.forEach(({ arguments: args }, i) => {
    for (const value of scalarsIn(args)) {
      if (
        typeof value !== "boolean" && given.has(String(value)) &&
        !isInQuestion(question, value)
      ) {
        throw new DraftError("One of its calls uses what an earlier one gave");
      }
    }
    for (const value of scalarsIn(called[i].records)) given.add(String(value));
  });
}

type Gave = readonly Called[];

/** what an answer says to a yes-or-no question, or undefined when that isn't plain */
function saidYes(answer: string): boolean | undefined {
  const [word] = /^\W*(yes|no)\b/i.exec(answer)?.slice(1) ?? [];
  if (word !== undefined) return word.toLowerCase() === "yes";
  try {
    const said = scalarsIn(JSON.parse(answer)).filter((one) =>
      typeof one === "boolean"
    );
    return said.length === 1 ? said[0] : undefined;
  } catch {
    return undefined;
  }
}

const plain = (text: string) => text.replaceAll(/\*\*|`/g, "");

/** whether the answer names each of these, by something the others don't have */
function names(
  { answer, question, records }: PickCase,
  kept: readonly DataRecord[],
): boolean {
  const text = plain(answer);
  // how many of the records have each value
  const having = new Map<string, number>();
  for (const record of records) {
    for (const value of new Set(scalarsIn(record).map(String))) {
      having.set(value, (having.get(value) ?? 0) + 1);
    }
  }
  const own = (record: DataRecord) => {
    const values = scalarsIn(record);
    if (records.length > 1) {
      return values.filter((value) => having.get(String(value)) === 1);
    }
    // the answer repeats what was asked about, whatever it found
    const news = values.filter((value) => !isInQuestion(question, value));
    return news.length === 0 ? values : news;
  };
  return kept.length > 0 &&
    kept.every((record) => own(record).some((value) => hasValue(text, value)));
}

/** whether the result of a calculation is what the answer says */
function agrees(
  calculation: Calculation,
  one: PickCase,
  today: Date,
): boolean {
  const { result, from } = calculate(calculation, one.records, today);
  const text = plain(one.answer);
  switch (calculation.then) {
    case "each":
    case "least":
    case "greatest":
      return names(one, from);
    case "count": {
      // "2 in the last 7 days" does not say 7
      const without = calculation.where.reduce(
        (text, { value }) =>
          typeof value === "number"
            ? text.replaceAll(new RegExp(`\\b${value} days`, "g"), "")
            : text,
        text,
      );
      return "count" in result && hasNumber(without, result.count);
    }
    case "all_equal":
      return "allEqual" in result && saidYes(one.answer) === result.allEqual &&
        from.every((record) => hasValue(text, record[calculation.field]));
    case "last_more_than_before": {
      const digits = text.replaceAll(/(\d),(?=\d{3})/g, "$1");
      return "lastIsMore" in result &&
        saidYes(one.answer) === result.lastIsMore &&
        from.every((record) => hasValue(digits, record[calculation.field]));
    }
  }
}

function assertAgrees(
  picked: Picked,
  cases: readonly PickCase[],
  checked: readonly Repeated[],
): void {
  // as of the day it was asked: "the last 7 days" were others then
  const right = cases.every((one, i) =>
    agrees(picked.calculations[i], one, new Date(checked[i].askedAt))
  );
  if (!right) {
    throw new DraftError("The model's pick doesn't give all of the answers");
  }
}

export interface DraftTry {
  /** the agent's own name */
  readonly agent: string;
  readonly settings: Settings;
  readonly askedBy: string;
  readonly repeat: Repeat;
  /** what the answer in hand used of its limits */
  readonly spent: Spent;
  readonly me: AsCaller;
  readonly cel: () => CelEnvironment;
  /** a question as the agent would ask its model; its words are replaced */
  readonly base: Question;
  /** knows the vault values that this run has read */
  readonly redactor: unknown;
  /** ends it from outside */
  readonly signal: AbortSignal;
  readAttempt(name: string): Promise<unknown>;
  /** done before anything is run or paid for */
  saveAttempt(name: string, attempt: Attempt): Promise<unknown>;
}

export type Tried =
  & {
    /** of the model's pick, whether or not it led to a draft */
    readonly costUsd: number;
  }
  & (
    | { readonly ok: true; readonly draft: DraftRecord }
    /** for the log: it names tools and fields at most, and no value */
    | { readonly ok: false; readonly why: string }
  );

/** a draft that gives what the saved answers say, or why there is none; it never throws */
export async function tryDraft(one: DraftTry): Promise<Tried> {
  const spend: Spend = { costUsd: 0 };
  const outOfTime = AbortSignal.timeout(CHECK_SECONDS * 1000);
  const signal = AbortSignal.any([one.signal, outOfTime]);
  try {
    signal.throwIfAborted();
    // each of its steps ends with the signal, so nothing goes on after it
    const draft = await draftFor(one, signal, spend);
    signal.throwIfAborted();
    return { ok: true, draft, costUsd: spend.costUsd };
  } catch (error) {
    const why = signal.aborted
      ? signal.reason?.name === "TimeoutError"
        ? `It took longer than ${CHECK_SECONDS} seconds`
        : "It was cancelled"
      : error instanceof RunToolsError
      // its reason could quote a value
      ? error.what
      : error instanceof DraftError || error instanceof CalculationError ||
          error instanceof NoPickError
      ? error.message
      : "Something in the agent itself went wrong";
    return { ok: false, why, costUsd: spend.costUsd };
  }
}

interface Spend {
  costUsd: number;
}

async function draftFor(
  one: DraftTry,
  signal: AbortSignal,
  spend: Spend,
): Promise<DraftRecord> {
  const { agent, settings, askedBy, repeat, spent, me, base } = one;
  const { asked, checked } = repeat;
  const started = performance.now();
  const off = runToolsOff(settings);
  if (off !== undefined) throw new DraftError(off);
  const left = leftOf(settings.limits, spent);
  if (!fits(left, asked.calls.length * checked.length, base.terms)) {
    throw new DraftError("Too little is left of the question's limits");
  }
  assertDraftable(agent, repeat);
  const attempt = await attemptNameOf(askedBy, repeat, settings);
  if (isRecent(await one.readAttempt(attempt))) {
    throw new DraftError("It was tried before, with the same settings");
  }
  if (!await unlessEnded(mayUse(me, agent), signal)) {
    throw new DraftError(
      "The person asking may not run run_tools and draft, or may not read the agent",
    );
  }
  const basis = await unlessEnded(
    basisOf(me, settings, asked.calls.map((c) => c.tool)),
    signal,
  );
  if (basis === undefined) {
    throw new DraftError("One of the tools can't be used any more");
  }
  signal.throwIfAborted();
  await one.saveAttempt(attempt, { at: new Date().toISOString() });

  const gave: Gave[] = [];
  const cases: PickCase[] = [];
  for (const answer of checked) {
    const called = await callTools(me, settings, answer.calls, one.cel, signal);
    assertNotChained(answer, called);
    gave.push(called);
    cases.push({
      question: answer.question,
      answer: answer.answer,
      records: called.flatMap(({ records }) => records)
        .map((record) => withoutSecrets(record) as DataRecord),
    });
  }
  signal.throwIfAborted();

  let picked: Picked | undefined;
  if (!cases.every((one) => names(one, one.records))) {
    const seconds = CHECK_SECONDS - (performance.now() - started) / 1000;
    try {
      ({ picked, costUsd: spend.costUsd } = await pickCalculation(
        cases,
        { ...base, signal },
        { costUsd: left.costUsd, seconds },
      ));
    } catch (error) {
      if (error instanceof NoPickError) spend.costUsd = error.costUsd;
      throw error;
    }
    if (picked === undefined) {
      throw new DraftError("No calculation in the list gives the answers");
    }
    assertAgrees(picked, cases, checked);
  }
  const result = masked(
    resultOf(gave[0], picked?.calculations[0], new Date(asked.askedAt)),
    one.redactor,
  );
  return {
    askedBy,
    answer: asked.id,
    basis,
    ...draftOf({ agent, repeat, picked, result }),
  };
}
