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
  calculate,
  type Calculation,
  CalculationError,
  CalculationSchema,
  type DataRecord,
} from "./calculation.ts";
import type { AsCaller, RunData } from "./caller.ts";
import { ceilingOf, type Settings } from "./config.ts";
import { isRecord } from "./json_schema.ts";
import { maskOf, MASKS_SINCE } from "./masking.ts";
import { unlessEnded } from "./question.ts";
import { askerOf, closeAccess, type ReadyContext } from "./ready.ts";
import { type CelEnvironment, toolNamed } from "./tools.ts";

const CallSchema = z.strictObject({
  tool: z.string().min(1).max(64).describe("The name of one of its tools"),
  arguments: z.record(z.string(), z.unknown()).default({}).describe(
    "What the tool is given, as the agent's model would give it",
  ),
});

export type ToolCall = z.infer<typeof CallSchema>;

// not strict: swamp passes a behavior's settings in with a method's arguments
export const RunToolsSchema = z.object({
  calls: z.array(CallSchema).min(1).max(10).describe(
    "The tools to run, in this order",
  ),
  calculation: CalculationSchema.optional().describe(
    "What to work out from the records of all calls together. Every record if left out",
  ),
});

const RecordSchema = z.record(z.string(), z.unknown());

/** has one of these, by what was asked for */
export const ToolResultSchema = z.object({
  results: z.array(z.object({
    tool: z.string(),
    records: z.array(RecordSchema),
  })).optional().describe("Every record, by call, without a calculation"),
  records: z.array(RecordSchema).optional(),
  record: RecordSchema.optional(),
  count: z.number().optional(),
  allEqual: z.boolean().optional(),
  lastIsMore: z.boolean().optional(),
});

export type ToolResult = z.infer<typeof ToolResultSchema>;

/** why an agent runs no tools for saved workflows, or undefined if it does */
export function runToolsOff(
  { keepAnswersFor, offerWorkflows }: Settings,
): string | undefined {
  if (offerWorkflows === false) {
    return "An admin has turned this off for this agent, with offerWorkflows: false";
  }
  return /^(ephemeral|job|workflow)$/.test(keepAnswersFor)
    ? `This agent keeps no answers of its own (keepAnswersFor: ${keepAnswersFor}), so it runs no tools for saved workflows`
    : undefined;
}

/** its message is for anyone; `why` is only for the log */
export class RunToolsError extends Error {
  constructor(readonly what: string, readonly why?: string) {
    super(why === undefined ? what : `${what}. The run's log says why`);
  }
}

/**
 * The records in what a tool gave: each thing it saved is one, and one that
 * holds only a list of records stands for those in it
 */
export function recordsIn(data: readonly RunData[]): readonly DataRecord[] {
  return data.flatMap(({ attributes = {} }) => {
    const fields = Object.values(attributes);
    const [only] = fields;
    return fields.length === 1 && Array.isArray(only) && only.every(isRecord)
      ? only
      : [attributes];
  });
}

export interface Called {
  readonly tool: string;
  readonly records: readonly DataRecord[];
}

/** runs all of the calls in order as the caller, or throws at the first that gives no whole result */
export async function callTools(
  me: AsCaller,
  settings: Settings,
  calls: readonly ToolCall[],
  cel: () => CelEnvironment,
  signal: AbortSignal,
): Promise<readonly Called[]> {
  const missing = (tool: string) =>
    new RunToolsError(
      `The agent has no tool ${
        JSON.stringify(tool)
      } that you may use. It may have been removed or renamed, or you may lack rights to it`,
    );
  const names = [...new Set(calls.map(({ tool }) => tool))];
  const opened = new Map(
    await unlessEnded(
      Promise.all(
        names.map(async (name) =>
          [name, await toolNamed(me, settings, name, cel, signal)] as const
        ),
      ),
      signal,
    ),
  );
  // all of them before the first runs
  for (const name of names) if (!opened.get(name)) throw missing(name);
  const done: Called[] = [];
  for (const { tool, arguments: args } of calls) {
    signal.throwIfAborted();
    const given = await unlessEnded(opened.get(tool)!(args), signal);
    if (!given.ok) {
      if (given.problem === "unknown") throw missing(tool);
      throw new RunToolsError(
        `The tool ${tool} ${
          {
            forbidden:
              "may not be used with these rights. Whoever runs this, and whoever resumed it, needs `run` on its behavior",
            refused: "refused the call",
            failed: "failed",
            cut: "gave more than the agent may use",
          }[given.problem]
        }`,
        given.reason,
      );
    }
    done.push({ tool, records: recordsIn(given.data) });
  }
  return done;
}

const SECRET = /\$\{\{\s*vault\.get\([^]*?\}\}/g;

const isSecret = (value: unknown) =>
  typeof value === "string" && value.search(SECRET) !== -1;

/** where a value is kept in a vault, swamp gives a reference in its place */
export function withoutSecrets(value: unknown): unknown {
  if (typeof value === "string") return value.replace(SECRET, "(secret)");
  if (Array.isArray(value)) return value.map(withoutSecrets);
  return isRecord(value)
    ? Object.fromEntries(
      Object.entries(value).map(([name, one]) => [name, withoutSecrets(one)]),
    )
    : value;
}

const fieldsOf = (calculation: Calculation): string[] => [
  ...calculation.where.map(({ field }) => field),
  ...("field" in calculation ? [calculation.field] : []),
  ...("by" in calculation ? [calculation.by] : []),
];

/** what a run saves: the records, or only what was worked out from them */
export function resultOf(
  called: readonly Called[],
  calculation: Calculation | undefined,
  today: Date,
): ToolResult {
  if (calculation === undefined) {
    return withoutSecrets({
      results: called.map(({ tool, records }) => ({ tool, records })),
    }) as ToolResult;
  }
  const records = called.flatMap(({ records }) => records);
  for (const field of fieldsOf(calculation)) {
    // its reference says nothing of the value
    if (records.some((one) => isSecret(one[field]))) {
      throw new CalculationError(
        `${
          JSON.stringify(field)
        } is a secret, so nothing can be worked out from it`,
      );
    }
  }
  return withoutSecrets(
    calculate(calculation, records, today).result,
  ) as ToolResult;
}

/** the parts of swamp's method context that running an agent's tools uses */
export interface RunToolsContext extends ReadyContext {
  readonly globalArgs: Settings;
  readonly signal: AbortSignal;
  /** knows the vault values that this run has read */
  readonly redactor?: unknown;
}

export function masked(result: ToolResult, redactor: unknown): ToolResult {
  const mask = maskOf(redactor);
  if (mask === undefined) {
    throw new RunToolsError(
      `Secrets in the result can't be masked. That needs swamp ${MASKS_SINCE} or newer`,
    );
  }
  const whole = JSON.stringify(result);
  const safe = mask(whole);
  if (safe === whole) return result;
  try {
    return ToolResultSchema.parse(JSON.parse(safe!));
  } catch {
    throw new RunToolsError("The result holds a secret that can't be masked");
  }
}

/** the agent's own tools, as whoever runs it, and with no model */
export async function toolResult(
  { calls, calculation }: z.infer<typeof RunToolsSchema>,
  context: RunToolsContext,
): Promise<ToolResult> {
  const { globalArgs: settings, logger } = context;
  const off = runToolsOff(settings);
  if (off !== undefined) throw new RunToolsError(off);
  const { asCaller } = askerOf(context);
  const today = new Date();
  const { seconds } = settings.limits;
  const outOfTime = AbortSignal.timeout(seconds * 1000);
  const signal = AbortSignal.any([context.signal, outOfTime]);
  try {
    const me = await unlessEnded(
      asCaller({ ceiling: ceilingOf(settings), signal }),
      signal,
    );
    try {
      const called = await callTools(
        me,
        settings,
        calls,
        () => context.createCelEnvironment(),
        signal,
      );
      for (const { tool, records } of called) {
        if (records.length > 0) continue;
        logger.warn(
          "{tool} gave nothing. You may not be allowed to see everything it has",
          { tool },
        );
      }
      return masked(resultOf(called, calculation, today), context.redactor);
    } finally {
      closeAccess(me, logger);
    }
  } catch (error) {
    if (context.signal.aborted) throw new Error("The run was cancelled");
    if (outOfTime.aborted) {
      throw new RunToolsError(
        `The agent's tools took longer than ${seconds} seconds`,
      );
    }
    if (error instanceof CalculationError) throw error;
    const known = error instanceof RunToolsError;
    const why = known
      ? error.why
      : error instanceof Error
      ? error.message
      : String(error);
    if (why !== undefined) {
      logger.warn("The agent's tools could not be run: {why}", { why });
    }
    throw known ? error : new RunToolsError(
      "The agent's tools could not be used",
      why,
    );
  }
}
