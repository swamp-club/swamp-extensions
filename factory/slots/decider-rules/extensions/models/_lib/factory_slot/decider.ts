// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import { type By, BySchema } from "../factory/by.ts";
import { valuesNamed } from "../factory/answer.ts";
import type {
  InitiatorContext,
  ItemContext,
  RecordsContext,
  ResourceHandle,
  WriteContext,
} from "../factory/context.ts";
import { FactoryError, withoutErrorCode } from "../factory/errors.ts";
import { type Note, NoteSchema } from "../factory/note.ts";
import {
  ledgerInstanceName,
  parseSubject,
  type Subject,
  subjectKey,
} from "../factory/subject.ts";

/** The outcome of whatever could not be decided. */
export const NEEDS_PERSON = "needs_person";
const LEDGER = "decision";
const MAX_REASON = 1000;

export const QuestionName = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
);

/** Names of values that would be saved in the clear. */
const SECRET =
  /((api|access|private|secret)[_-]?key|token|secret|password|passphrase|credentials?)$/i;

function secretIn(value: unknown): string | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  for (const [key, inner] of Object.entries(value)) {
    if (SECRET.test(key)) return key;
    const deeper = secretIn(inner);
    if (deeper) return deeper;
  }
}

/** Refuses a record that names a secret at any depth. */
export function withoutSecrets<T extends z.ZodType>(schema: T, instead = "") {
  return schema.superRefine((value, context) => {
    const key = secretIn(value);
    if (key) {
      context.addIssue({
        code: "custom",
        message:
          `leave ${key} out, since it would be saved here in the clear${instead}`,
      });
    }
  });
}

/** What every decider's `decide` takes. */
export const DecideArguments = z.object({
  question: QuestionName,
  subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
  inputs: withoutSecrets(z.record(z.string(), z.unknown())).optional()
    .describe(
      "What the caller knows and the item does not. Saved, so no secrets",
    ),
});
export type DecideArguments = z.infer<typeof DecideArguments>;

const DecisionSchema = z.object({
  /**
   * False when it could not answer, as when an input is missing. The ledger
   * then keeps the question open. Asking for a person is an answer.
   */
  answered: z.boolean().optional(),
  outcome: z.string().min(1),
  /** Needed for `needs_person`. */
  reason: z.string().optional(),
  /** How likely the outcome is to be right. An AI must say. */
  confidence: z.number().min(0).max(1).optional(),
  scores: z.record(z.string(), z.number()).optional(),
  /** What stood in the way of another outcome, and its value. */
  blockers: z.array(
    z.looseObject({ name: z.string(), value: z.unknown() }),
  ).optional(),
  /** The rule that decided. */
  rule: z.string().optional(),
  /** Anything else worth keeping, such as usage. */
  details: z.record(z.string(), z.unknown()).optional(),
});

/** What a decider came to. */
export interface Decision extends z.infer<typeof DecisionSchema> {
  /** The model that answered, when it was one. */
  readonly model?: string;
}

/** What a decider may look at. */
export interface Facts {
  readonly subject: Subject;
  readonly item: {
    readonly title: string | null;
    readonly fields: Record<string, unknown>;
  };
  /** What each ledger says about exactly this subject, by ledger. */
  readonly notes: Record<string, Record<string, unknown>>;
  readonly inputs: Record<string, unknown>;
}

/** The record of one decision. The ledger reads the answer from it. */
export const RunSchema = DecisionSchema.extend({
  answered: z.boolean(),
  subject: z.string(),
  evidence: z.object({ kind: z.literal(LEDGER), name: z.string() }),
  /** Which notes it could see, and when each was written. */
  basis: z.array(z.object({
    note: z.string(),
    createdAt: z.string(),
    judgedAt: z.string().nullable(),
  })),
  inputs: z.record(z.string(), z.unknown()),
  by: BySchema,
});
type Run = z.infer<typeof RunSchema>;

export const runResource = {
  description: "One question about one subject, and what was decided",
  schema: RunSchema,
  lifetime: "infinite" as const,
  garbageCollection: 20,
};

export interface DeciderContext
  extends ItemContext, InitiatorContext, RecordsContext, WriteContext {
  globalArgs: Record<string, unknown>;
  definition: { name: string };
}

export interface Asked extends DecideArguments {
  /** What kind of thing the decider is, and its version. */
  readonly by: Pick<By, "version"> & { readonly kind: "agent" | "rule" };
  work(facts: Facts): Decision | Promise<Decision>;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function shortened(text: string): string {
  return text.length <= MAX_REASON ? text : `${text.slice(0, MAX_REASON)}...`;
}

async function call(
  context: ItemContext,
  definition: string,
  method: string,
  args: Record<string, unknown> = {},
): Promise<ResourceHandle[]> {
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      "A decider must run where it can call the item and its ledger",
    );
  }
  const result = await context.runModel({
    definition,
    method,
    arguments: args,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.resources;
}

const ItemViewSchema = z.object({
  title: z.string().optional(),
  fields: z.record(z.string(), z.unknown()).default({}),
  notes: z.record(z.string(), NoteSchema),
});

/** The item as it is now, with only the notes about this very subject. */
async function factsAbout(
  context: ItemContext & RecordsContext,
  text: string,
  inputs: Record<string, unknown>,
): Promise<{ facts: Facts; basis: Run["basis"] }> {
  const subject = parseSubject(text);
  const shown = await call(context, subject.id, "show");
  const view = ItemViewSchema.parse(
    await valuesNamed(context, subject.id, shown, "view-main"),
  );
  const about = Object.entries(view.notes).filter((
    entry,
  ): entry is [string, Note & Required<Pick<Note, "summary">>] => {
    const { current, subject, source, summary } = entry[1];
    return current && subject === text && source !== LEDGER &&
      summary !== undefined;
  });
  return {
    facts: {
      subject,
      item: { title: view.title ?? null, fields: view.fields },
      notes: Object.fromEntries(
        about.map(([, { source, summary }]) => [source, summary]),
      ),
      inputs,
    },
    basis: about.map(([note, { createdAt, judgedAt }]) => ({
      note,
      createdAt,
      judgedAt,
    })),
  };
}

/** Saves the run, then has the ledger copy the answer from there. */
async function publish(
  context: DeciderContext,
  subject: Subject,
  run: Run,
): Promise<ResourceHandle> {
  const question = run.evidence.name;
  const name = `run-${question}-${await subjectKey(subject)}`;
  const handle = await context.writeResource("run", name, run);
  const { version } = handle;
  if (version === undefined) {
    throw new Error("swamp did not say which version of the run it saved");
  }
  await call(context, ledgerInstanceName(subject.id, LEDGER), "record", {
    subject: run.subject,
    question,
    receipt: { behavior: context.definition.name, name, version },
  });
  return handle;
}

/**
 * `decider@1`: answers a question about a subject and records it on the item's
 * decision ledger. Whatever goes wrong is recorded as not answered, and the
 * question stays missing. It throws when not even that can be recorded.
 */
export async function runDecide(
  context: DeciderContext,
  asked: Asked,
): Promise<{ dataHandles: ResourceHandle[] }> {
  const subject = parseSubject(asked.subject);
  const inputs = asked.inputs ?? {};
  const base = {
    subject: asked.subject,
    evidence: { kind: LEDGER as typeof LEDGER, name: asked.question },
    inputs,
  };
  const by = { ...asked.by, id: context.definition.name };
  let basis: Run["basis"] = [];
  const undecided = (error: unknown): Run => ({
    ...base,
    answered: false,
    outcome: NEEDS_PERSON,
    reason: shortened(withoutErrorCode(messageOf(error)) || "It failed"),
    basis,
    by,
  });
  let run: Run;
  try {
    const known = await factsAbout(context, asked.subject, inputs);
    basis = known.basis;
    const { model, ...decision } = await asked.work(known.facts);
    run = {
      ...base,
      answered: true,
      ...DecisionSchema.parse(decision),
      ...(decision.reason ? { reason: shortened(decision.reason) } : {}),
      basis,
      by: { ...by, ...(model ? { model } : {}) },
    };
  } catch (error) {
    run = undecided(error);
  }
  try {
    return { dataHandles: [await publish(context, subject, run)] };
  } catch (error) {
    if (!run.answered) throw error;
    return { dataHandles: [await publish(context, subject, undecided(error))] };
  }
}
