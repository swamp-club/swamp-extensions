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

import { type QuestionLimits, RunBudget } from "./budget.ts";
import {
  type Calculation,
  CalculationSchema,
  type Condition,
  type DataRecord,
} from "./calculation.ts";
import { answerCheck, type JsonSchema } from "./json_schema.ts";
import type { ModelTerms } from "./provider.ts";
import { type AgentTools, answerQuestion, type Question } from "./question.ts";
import { inForm } from "./ready.ts";

/** the question as it is sent; with what goes around it, no more than twice that is ever charged */
const MAX_PROMPT_BYTES = 24_000;
const MAX_INPUT_TOKENS = 34_000;
/** with less than this, a model that thinks may be cut off, and paid for nothing */
const OUTPUT_TOKENS = 4000;

const orNull = (...types: string[]) => ({
  anyOf: [...types, "null"].map((type) => ({ type })),
});

/** the form and the words that were tested with a real model; change them only with that test */
const PICK_SCHEMA: JsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["where", "then", "field", "by"],
  properties: {
    where: {
      type: "array",
      description:
        "Keep only records for which all of these hold. Empty keeps every record",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["field", "is", "always", "perQuestion"],
        properties: {
          field: { type: "string" },
          is: {
            enum: [
              "equals",
              "below",
              "above",
              "within_next_days",
              "within_last_days",
            ],
          },
          always: {
            ...orNull("string", "number"),
            description:
              "The value to compare with, if it is the same for every question, whatever is asked. Otherwise null",
          },
          perQuestion: {
            anyOf: [{
              type: "array",
              items: { anyOf: [{ type: "string" }, { type: "number" }] },
            }, { type: "null" }],
            description:
              "The value that each question gives, in the order of the questions, if it differs. Otherwise null",
          },
        },
      },
    },
    then: {
      enum: [
        "each",
        "count",
        "least",
        "greatest",
        "all_equal",
        "last_more_than_before",
        "none",
      ],
      description:
        "each: every kept record. count: how many are kept. least or greatest: the one record with the least or greatest by. all_equal: whether field is the same in all. last_more_than_before: sorted by by, whether field of the last is more than of the one before it. none: no calculation here gives the answers",
    },
    field: orNull("string"),
    by: orNull("string"),
  },
};

const INSTRUCTIONS =
  "You pick one calculation from a fixed list. Use only field names you are given. Pick none if no calculation gives every answer.";

interface PickReply {
  readonly where: readonly {
    readonly field: string;
    readonly is: Condition["is"];
    readonly always: string | number | null;
    readonly perQuestion: readonly (string | number)[] | null;
  }[];
  readonly then: Calculation["then"] | "none";
  readonly field: string | null;
  readonly by: string | null;
}

/** one answer, and the records that its calls give now */
export interface PickCase {
  readonly question: string;
  readonly answer: string;
  readonly records: readonly DataRecord[];
}

export interface Picked {
  /** one for each case; only the values can differ */
  readonly calculations: readonly Calculation[];
  /** which conditions, by their place, have a value that differs */
  readonly varied: readonly number[];
}

/** says why there is none, and never with a value */
export class NoPickError extends Error {
  constructor(message: string, readonly costUsd = 0) {
    super(message);
  }
}

function promptOf(cases: readonly PickCase[]): string {
  const different = new Map(
    cases.flatMap(({ records }) => records).map((
      record,
    ) => [JSON.stringify(record), record]),
  );
  return `Somebody asked the same kind of question several times. Each time, a tool returned records, and an agent answered from them. Pick the one calculation that gives the answer from the records each time, for any question of this kind.

The records have these fields, shown with two examples:
${JSON.stringify([...different.values()].slice(0, 2))}

${
    cases.map(({ question, records, answer }, i) =>
      `${
        i + 1
      }. Question: ${question}\n   Records returned: ${records.length}\n   Answer: ${answer}`
    ).join("\n")
  }`;
}

/** from two: "no" and "one" mostly mean something else */
const WORDS = "two three four five six seven eight nine ten eleven twelve"
  .split(" ");

/** a day in place of a time, as answers seldom give the time */
const written = (value: unknown) =>
  String(value).replace(/^(\d{4}-\d\d-\d\d)T.*/, "$1");

/** whether a text holds a value as a word of its own: 5 is not in 5.5 or 5,000 */
export function hasValue(text: string, value: unknown): boolean {
  const plain = written(value).trim();
  if (plain === "") return false;
  const safe = plain.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(
    `(^|[^A-Za-z0-9.-])(?<!\\d,)${safe}(?![.,]\\d)($|[^A-Za-z0-9-])`,
    "i",
  ).test(text);
}

/** a number can be written as a word too */
export function hasNumber(text: string, value: unknown): boolean {
  const word = typeof value === "number" ? WORDS[value - 2] : undefined;
  return hasValue(text, value) || word !== undefined && hasValue(text, word);
}

/** what a question says: a percent sign doesn't belong to its number */
export const isInQuestion = (question: string, value: unknown) =>
  hasNumber(question.replaceAll("%", " "), value);

/** numbers as text count as numbers only where the records hold numbers */
function typed(
  value: string | number,
  { field, is }: { readonly field: string; readonly is: Condition["is"] },
  cases: readonly PickCase[],
): string | number {
  if (typeof value === "number") return value;
  const held = cases.flatMap(({ records }) => records).map((one) => one[field]);
  const takesNumber = is.startsWith("within_") ||
    held.length > 0 && held.every((one) => typeof one === "number");
  if (!takesNumber) return value;
  if (value.trim() === "" || isNaN(Number(value))) {
    throw new NoPickError("The model gave text where a number belongs");
  }
  return Number(value);
}

/** the reply in the form that is saved, or undefined when it picks none */
export function pickedFrom(
  { where, then, field, by }: PickReply,
  cases: readonly PickCase[],
): Picked | undefined {
  if (then === "none") return undefined;
  const conditions = where.map(({ always, perQuestion, ...condition }) => {
    const given = perQuestion ?? cases.map(() => always);
    if (given.length !== cases.length) {
      throw new NoPickError("The model didn't give a value for each question");
    }
    const values = given.map((value, i) => {
      if (value === null || !isInQuestion(cases[i].question, value)) {
        throw new NoPickError(
          "The model gave a value that is not in its question",
        );
      }
      return typed(value, condition, cases);
    });
    return { ...condition, values };
  });
  const known = new Set(
    cases.flatMap(({ records }) => records).flatMap(Object.keys),
  );
  const takesField = then === "all_equal" || then === "last_more_than_before";
  const takesBy = then === "least" || then === "greatest" ||
    then === "last_more_than_before";
  const used = [
    ...where.map(({ field }) => field),
    ...(takesField ? [field] : []),
    ...(takesBy ? [by] : []),
  ];
  // not named: it may be a value
  if (used.some((name) => name === null || !known.has(name))) {
    throw new NoPickError("The model gave a field that the records don't have");
  }
  const calculations = cases.map((_, i) => {
    const parsed = CalculationSchema.safeParse({
      where: conditions.map(({ values, ...condition }) => ({
        ...condition,
        value: values[i],
      })),
      then,
      ...(takesField ? { field } : {}),
      ...(takesBy ? { by } : {}),
    });
    if (!parsed.success) {
      throw new NoPickError(
        "The model picked something that is not in the list",
      );
    }
    return parsed.data;
  });
  return {
    calculations,
    varied: conditions.flatMap(({ values }, i) =>
      new Set(values).size > 1 ? [i] : []
    ),
  };
}

const NO_TOOLS: AgentTools = {
  definitions: [],
  call: () => Promise.resolve({ ok: false, text: "There is no such tool." }),
  accessEnded: () => Promise.resolve(false),
};

const outputFor = ({ maxOutputTokens }: ModelTerms) =>
  Math.min(OUTPUT_TOKENS, maxOutputTokens);

/** whether any pick, at the most it could cost, fits this much money */
export function canAffordPick(terms: ModelTerms, costUsd: number): boolean {
  const now = new Date();
  const limits = { costUsd, seconds: 60, modelCalls: 1, toolCalls: 0 };
  const output = outputFor(terms);
  return new RunBudget(limits, terms.pricing, now).admitModelCall({
    inputTokenBound: MAX_INPUT_TOKENS,
    maxOutputTokens: output,
    minOutputTokens: output,
  }, now).ok;
}

/** one call to the agent's own model, or none when it could cost too much */
export async function pickCalculation(
  cases: readonly PickCase[],
  /** as the agent would ask it; what is asked and its limits are set here */
  base: Question,
  limits: Pick<QuestionLimits, "costUsd" | "seconds">,
): Promise<{ readonly picked: Picked | undefined; readonly costUsd: number }> {
  const text = promptOf(cases);
  if (
    new TextEncoder().encode(JSON.stringify(text)).length > MAX_PROMPT_BYTES
  ) {
    throw new NoPickError("There is too much to show the model");
  }
  const { outcome, spend } = await answerQuestion({
    ...base,
    text,
    earlier: { turns: [] },
    instructions: inForm(INSTRUCTIONS, PICK_SCHEMA),
    tools: NO_TOOLS,
    check: answerCheck(PICK_SCHEMA),
    limits: { ...limits, modelCalls: 1, toolCalls: 0 },
    minOutputTokens: outputFor(base.terms),
    startedAt: new Date(),
    onToolCall: undefined,
    keeper: undefined,
  });
  const costUsd = spend.costMicros / 1_000_000;
  if (outcome.status !== "answered") {
    throw new NoPickError(
      "The model could not be asked, or gave no pick",
      costUsd,
    );
  }
  try {
    return { picked: pickedFrom(outcome.output as PickReply, cases), costUsd };
  } catch (error) {
    throw error instanceof NoPickError
      ? new NoPickError(error.message, costUsd)
      : error;
  }
}
