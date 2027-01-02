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
import {
  type Calculation,
  calculationInWords,
  type Condition,
} from "./calculation.ts";
import { isInQuestion, type Picked } from "./pick.ts";
import type { Repeat } from "./repeats.ts";
import type { ToolResult } from "./run_tools.ts";
import { cutTo } from "./sent.ts";

const MAX_SHOWN = 1000;

/** the form swamp takes a draft in, and nothing more: it refuses other fields */
export const DraftSchema = z.strictObject({
  workflow: z.record(z.string(), z.unknown()).describe(
    "The workflow, which is not saved yet",
  ),
  warnings: z.array(z.string()).describe("What to know before you save it"),
});

export type Draft = z.infer<typeof DraftSchema>;

/** one draft, made once and then only read */
export const DraftRecordSchema = DraftSchema.extend({
  askedBy: z.string(),
  answer: z.string().describe("The id of the answer it was made from"),
  basis: z.string().describe(
    "A hash of the agent's tools it uses, and of their behaviors' versions",
  ),
});

export type DraftRecord = z.infer<typeof DraftRecordSchema>;

export const draftNameOf = (answerId: string) => `draft-${answerId}`;

/** finds one person's drafts from one agent */
export const ownDraftsQuery = (agent: string, askedBy: string) =>
  `modelName == ${JSON.stringify(agent)} && specName == "draft" && ` +
  `attributes.askedBy == ${JSON.stringify(askedBy)}`;

/** the draft made from an answer, if it is this person's: the query is not trusted to say so */
export function ownDraft(
  answerId: string,
  records: readonly { readonly name: string; readonly attributes?: unknown }[],
  askedBy: string,
): DraftRecord | undefined {
  const found = records.find(({ name }) => name === draftNameOf(answerId));
  const parsed = DraftRecordSchema.safeParse(found?.attributes);
  return parsed.success && parsed.data.askedBy === askedBy &&
      parsed.data.answer === answerId
    ? parsed.data
    : undefined;
}

/** what shows the draft, and saves it after a yes */
export const commandFor = (agent: string, answerId: string) =>
  `swamp workflow create <name> --from ${agent}.draft --input id=${answerId}`;

export const OfferSchema = z.object({
  offered: z.boolean(),
  times: z.number().int().optional().describe(
    "How many of your conversations got their answer in this way",
  ),
  command: z.string().optional().describe(
    "Shows the workflow, and saves it after you say yes",
  ),
  costUsd: z.number().describe("What the check cost"),
});

export type Offer = z.infer<typeof OfferSchema>;

/** says why there is no draft, and never with a value */
export class DraftError extends Error {}

type Scalar = string | number | boolean;

interface Input {
  readonly name: string;
  readonly type: "string" | "number" | "integer" | "boolean";
  readonly description: string;
  /** for the question the draft was made from */
  readonly value: Scalar;
}

const isScalar = (value: unknown): value is Scalar =>
  ["string", "number", "boolean"].includes(typeof value);

const typeOf = (value: Scalar) => typeof value as Input["type"];

/** words of CEL, and names that every object has */
const TAKEN = new Set(
  "as break const constructor continue else false for function if import in inputs let loop namespace null package prototype return true var void while"
    .split(" "),
);

/** swamp reads it as `inputs.<name>`, so it is a plain word */
function inputName(wanted: string, used: ReadonlySet<string>): string {
  const plain = wanted.replaceAll(/[^A-Za-z0-9_]/g, "_").slice(0, 60);
  const first = /^[A-Za-z]/.test(plain) && !TAKEN.has(plain)
    ? plain
    : `input_${plain}`;
  for (let n = 1;; n++) {
    const name = n === 1 ? first : `${first}_${n}`;
    if (!used.has(name)) return name;
  }
}

class Inputs {
  readonly all: Input[] = [];
  readonly #byValues = new Map<string, Input>();

  /** the same values under the same name, each time, are one input */
  add(wanted: string, values: readonly Scalar[], rest: Omit<Input, "name">) {
    const key = JSON.stringify([wanted, rest.type, values]);
    const known = this.#byValues.get(key);
    if (known !== undefined) return known;
    const used = new Set(this.all.map(({ name }) => name));
    const input = { name: inputName(wanted, used), ...rest };
    this.all.push(input);
    this.#byValues.set(key, input);
    return input;
  }
}

/** the only expression in a draft */
const readingOf = ({ name }: Input) => `\${{ inputs.${name} }}`;

const EXPRESSION = "${{";

function refuseExpressions(value: unknown): void {
  if (JSON.stringify(value).includes(EXPRESSION)) {
    throw new DraftError(
      "A value or name in it could be read as an expression",
    );
  }
}

const DATE = /^\d{4}-\d\d(-\d\d|$)/;

/** each call as the workflow makes it: what varied is an input, and the rest is fixed */
function callsOf({ alike, asked }: Repeat, inputs: Inputs) {
  return asked.calls.map(({ tool, arguments: args }, i) => ({
    tool,
    arguments: Object.fromEntries(
      Object.entries(args).map(([name, value]) => {
        const values = alike.map(({ calls }) => calls[i].arguments[name]);
        if (
          values.every((one) => JSON.stringify(one) === JSON.stringify(value))
        ) {
          // the model worked it out from that day's date
          if (
            typeof value === "string" && DATE.test(value) &&
            alike.some(({ question }) => !isInQuestion(question, value))
          ) {
            throw new DraftError(
              "A date in it is not from the question, so it would go out of date",
            );
          }
          return [name, value];
        }
        if (
          !isScalar(value) || !values.every(isScalar) ||
          values.some((one) => typeof one !== typeof value)
        ) {
          throw new DraftError(
            "What changes between the questions is not one text, number or yes or no",
          );
        }
        const input = inputs.add(name, values, {
          type: typeOf(value),
          description: `For the tool ${tool}`,
          value,
        });
        return [name, readingOf(input)];
      }),
    ),
  }));
}

const isDays = ({ is }: Condition) => is.startsWith("within_");

function calculationOf(
  { calculations, varied }: Picked,
  inputs: Inputs,
): { readonly saved: unknown; readonly words: string } {
  const [asked]: readonly Calculation[] = calculations;
  const isMixed = (at: number) =>
    new Set(calculations.map(({ where }) => typeof where[at].value)).size > 1;
  if (varied.some(isMixed)) {
    throw new DraftError(
      "A value in it is a number once and text another time",
    );
  }
  const readBy = new Map(varied.map((at) => {
    const condition = asked.where[at];
    const { field, value } = condition;
    return [
      at,
      inputs.add(
        isDays(condition) ? "days" : field,
        calculations.map(({ where }) => where[at].value),
        {
          type: isDays(condition) ? "integer" : typeOf(value),
          description: isDays(condition)
            ? `How many days, for ${field}`
            : `To compare ${field} with`,
          value,
        },
      ),
    ];
  }));
  return {
    saved: {
      ...asked,
      where: asked.where.map((condition, at) => {
        const input = readBy.get(at);
        return input === undefined
          ? condition
          : { ...condition, value: readingOf(input) };
      }),
    },
    words: calculationInWords(asked, (value, at) => {
      const input = readBy.get(at);
      return input === undefined
        ? JSON.stringify(value)
        : `the input ${input.name}`;
    }),
  };
}

const shown = (text: string) => {
  const cut = cutTo(text, MAX_SHOWN);
  return cut === text ? text : `${cut} [cut]`;
};

/** whether the calls could be a workflow at all, before anything is run */
export function assertDraftable(agent: string, repeat: Repeat): void {
  refuseExpressions([agent, repeat.asked.calls]);
  callsOf(repeat, new Inputs());
}

/** the same each time for the same answers: nothing here looks at the clock */
export function draftOf(
  { agent, repeat, picked, result }: {
    readonly agent: string;
    readonly repeat: Repeat;
    readonly picked?: Picked;
    /** what the workflow gives for the answer it is made from, safe to show */
    readonly result: ToolResult;
  },
): Draft {
  const { asked, checked } = repeat;
  refuseExpressions([agent, asked, picked?.calculations ?? [], result]);
  const inputs = new Inputs();
  const calls = callsOf(repeat, inputs);
  const calculation = picked && calculationOf(picked, inputs);
  const tools = [...new Set(calls.map(({ tool }) => tool))].join(", ");
  const words = calculation?.words ?? "Gives every record they return.";
  const example = inputs.all.map(({ name, value }) =>
    `${name}=${JSON.stringify(value)}`
  ).join(", ");
  return {
    workflow: {
      description:
        `Runs these tools of the agent ${agent}, without its model: ${tools}. ${words}`,
      ...(inputs.all.length === 0 ? {} : {
        inputs: {
          type: "object",
          properties: Object.fromEntries(
            inputs.all.map(({ name, type, description }) => [
              name,
              { type, description },
            ]),
          ),
          required: inputs.all.map(({ name }) => name),
          additionalProperties: false,
        },
      }),
      jobs: [{
        name: "main",
        steps: [{
          name: "run-tools",
          task: {
            type: "model_method",
            modelIdOrName: agent,
            methodName: "run_tools",
            inputs: {
              calls,
              ...(calculation === undefined
                ? {}
                : { calculation: calculation.saved }),
            },
          },
        }],
      }],
    },
    warnings: [
      `It runs these tools of the agent ${agent}: ${tools}. If an admin changes what one of them does, this workflow changes too, and if they remove it, it fails.`,
      `What it does with their records: ${words}`,
      `It was checked against ${checked.length} of your answers. That doesn't show that it is right for every question.`,
      `Your question was: ${shown(asked.question)}`,
      ...(example === ""
        ? []
        : [`For that question its inputs are: ${example}`]),
      `It then gives: ${shown(JSON.stringify(result))}`,
      `Your answer was: ${shown(asked.answer)}`,
      `Whoever runs it needs what you needed to ask the agent: to be allowed to run ${agent}, and to use the behaviors and read the data behind its tools. A schedule needs the same.`,
      `Whoever may read this workflow's runs, the agent ${agent} or its data can see the results, whoever ran it.`,
    ],
  };
}

/** the tools that a saved draft runs */
export function toolsIn({ workflow }: DraftRecord): string[] {
  const parsed = StepsSchema.parse(workflow);
  return parsed.jobs.flatMap(({ steps }) =>
    steps.flatMap(({ task }) => task.inputs.calls.map(({ tool }) => tool))
  );
}

const StepsSchema = z.object({
  jobs: z.array(z.object({
    steps: z.array(z.object({
      task: z.object({
        inputs: z.object({ calls: z.array(z.object({ tool: z.string() })) }),
      }),
    })),
  })),
});
