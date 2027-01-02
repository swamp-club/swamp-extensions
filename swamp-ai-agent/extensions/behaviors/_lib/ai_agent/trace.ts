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
import { draftNameOf } from "./draft.ts";
import type { Mask } from "./masking.ts";
import type { StoredRecord } from "./own_answers.ts";
import { isExpired } from "./retention.ts";
import { cut } from "./tools.ts";

/** as saved; a reply through serve can hold four times as much */
export const MAX_TRACE_BYTES = 4_000_000;
const MAX_TEXT = 10_000;
/** for saying of every step that its text was left out */
const RESERVED_BYTES = 20_000;
/** the longest a question can be given, and an hour for clocks that disagree */
const LEFT_BEHIND_MS = (3600 + 3600) * 1000;

const EntrySchema = z.object({
  step: z.number().int().nonnegative().describe(
    "Which of the answer's `steps` it belongs to, from 0",
  ),
  text: z.string().optional(),
  // any text, as a later version may have others
  left: z.string().optional().describe(
    "Why there is no text: it could not be masked, swamp had shortened it, or it was too large",
  ),
});

export const TraceSchema = z.object({
  answer: z.string().describe("The id of the answer"),
  askedBy: z.string(),
  entries: z.array(EntrySchema).describe(
    "What tools returned, what the model wrote before it used them, and what was wrong with an answer it had to correct",
  ),
});

export const OwnTraceSchema = TraceSchema.omit({ askedBy: true });

type Trace = z.infer<typeof TraceSchema>;
type Entry = z.infer<typeof EntrySchema>;
export type LeftOut = "unmasked" | "shortened" | "too_large";

const bytesOf = (value: unknown) =>
  new TextEncoder().encode(JSON.stringify(value)).length;

/** keeps what one question's tools returned, masked, up to a size */
export class Keeper {
  readonly #entries: Entry[] = [];
  #bytes = RESERVED_BYTES;

  constructor(readonly mask: Mask) {}

  /** the whole text, as a secret across a cut could no longer be found */
  keep(step: number, whole: string, most = MAX_TEXT): void {
    let masked: string | undefined;
    try {
      masked = this.mask(whole);
    } catch {
      // the answer must not be lost to this
    }
    if (masked === undefined) return this.leave(step, "unmasked");
    const entry = { step, text: cut(masked, most) };
    const bytes = bytesOf(entry) + 1;
    if (this.#bytes + bytes > MAX_TRACE_BYTES) {
      return this.leave(step, "too_large");
    }
    this.#bytes += bytes;
    this.#entries.push(entry);
  }

  leave(step: number, left: LeftOut): void {
    this.#entries.push({ step, left });
  }

  /** undefined when there is nothing to keep */
  record(answer: string, askedBy: string): Trace | undefined {
    return this.#entries.length === 0
      ? undefined
      : { answer, askedBy, entries: this.#entries };
  }
}

/** says the same of someone else's as of one that was never kept */
export class NoSuchTraceError extends Error {
  constructor() {
    super(
      "Nothing is kept of what the tools returned for an answer of yours with that id. It may not have been kept, have expired, or been deleted",
    );
  }
}

export const traceNameOf = (answer: string) =>
  answer.replace(/^answer/, "trace");

/** by name, or swamp would read every trace to look into it */
export const traceQuery = (agent: string, answer: string) =>
  `modelName == ${JSON.stringify(agent)} && specName == "trace" && name == ${
    JSON.stringify(traceNameOf(answer))
  }`;

export function traceFor(
  answer: string,
  records: readonly StoredRecord[],
  askedBy: string,
): z.infer<typeof OwnTraceSchema> {
  for (const record of records) {
    const { success, data } = TraceSchema.safeParse(record.attributes);
    // the query is not trusted to have kept other people's out
    if (
      success && data.answer === answer && data.askedBy === askedBy &&
      !isExpired(record)
    ) return { answer, entries: data.entries };
  }
  throw new NoSuchTraceError();
}

/** what a delete needs to know of a record */
export interface Note {
  readonly name: string;
  readonly spec: unknown;
  readonly createdAt: unknown;
}

/** everyone's, without a look into any: that would read all of them whole */
export const notesQuery = (agent: string) =>
  `modelName == ${JSON.stringify(agent)} && ` +
  '(specName == "trace" || specName == "draft" || specName == "answer")';

export const NOTE = '{"name": name, "spec": specName, "createdAt": createdAt}';

/** what is kept beside an answer, and goes before it does */
export const besides = (answer: string) => [
  traceNameOf(answer),
  draftNameOf(answer),
];

/**
 * Traces and drafts that nobody can open, as their answer is gone, and that no question
 * still running can have saved
 */
export function leftBehind(
  notes: readonly Note[],
  now = Date.now(),
): string[] {
  const names = new Set(
    notes.filter(({ spec }) => spec === "answer")
      .flatMap(({ name }) => besides(name)),
  );
  return notes.filter(({ name, spec, createdAt }) =>
    spec !== "answer" && !names.has(name) &&
    now - Date.parse(String(createdAt)) > LEFT_BEHIND_MS
  ).map(({ name }) => name);
}
