// Generated from factory/_shared/lib/ - do not edit this copy.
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
import { valuesNamed } from "./answer.ts";
import type { ItemContext, RecordsContext, ResourceHandle } from "./context.ts";
import { errorCodeOf, FactoryError, withoutErrorCode } from "./errors.ts";
import { formatSubject, parseSubject, type Subject } from "./subject.ts";

const SOURCE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

/** The item's data name for one ledger's note about one kind of subject. */
export function noteName(source: string, kind: string): string {
  if (!SOURCE.test(source) || !/^[a-z][a-z0-9_]*$/.test(kind)) {
    throw new FactoryError(
      "note_name_invalid",
      `Cannot name a note for source "${source}" and kind "${kind}"`,
    );
  }
  return `note-${source}-${kind}`;
}

/** The item's data name for the current subject of one kind. */
export function currentSubjectName(kind: string): string {
  return `subject-${kind}`;
}

/**
 * What the item keeps for each note. A gate reads `current` and `summary`, and
 * `judgedAt` when it needs work done since the item entered its state.
 */
export const NoteSchema = z.object({
  source: z.string(),
  kind: z.string(),
  subject: z.string(),
  round: z.number().int().min(1),
  /** When this note was written, which `summary` and `repin` also do. */
  createdAt: z.string(),
  /** How old the judgements behind the summary are; see `Judgement`. */
  judgedAt: z.string().nullable(),
  /** False once the item has moved on from the subject. */
  current: z.boolean(),
  /** Absent while a ledger is writing, and once the note is void. */
  summary: z.record(z.string(), z.unknown()).optional(),
});
export type Note = z.infer<typeof NoteSchema>;

/** What a ledger reports about a subject. */
export interface Judgement {
  readonly summary: Record<string, unknown>;
  /**
   * The oldest of the judgements the summary relies on, from `oldestOf`. Not
   * the newest: one checker that ran again would make another checker's old
   * result look fresh. Only a new judgement moves it, never a disposal,
   * `summary` or `repin`, so work it out from the entries each time.
   */
  readonly judgedAt: string | null;
}

/**
 * When the oldest of these was made, or null when there are none or one is
 * missing. Pass the latest entry of each verifier or kind the settings
 * require, or of every one there is when they require none. All must come from
 * `toISOString`, so that they sort as text.
 */
export function oldestOf(
  times: readonly (string | undefined)[],
): string | null {
  let oldest: string | null = null;
  for (const time of times) {
    if (time === undefined) return null;
    if (oldest === null || time < oldest) oldest = time;
  }
  return oldest;
}

/** The note an item stores for a subject; pending without a judgement. */
export function noteAbout(
  source: string,
  subject: Subject,
  judgement?: Judgement,
): Note {
  return {
    source,
    kind: subject.kind,
    subject: formatSubject(subject),
    round: subject.round,
    createdAt: new Date().toISOString(),
    judgedAt: judgement?.judgedAt ?? null,
    current: true,
    ...(judgement ? { summary: judgement.summary } : {}),
  };
}

/** What a note becomes when the item moves on from its subject. */
export function voidNote(note: Note): Note {
  const { summary: _, ...rest } = note;
  return {
    ...rest,
    createdAt: new Date().toISOString(),
    judgedAt: null,
    current: false,
  };
}

async function callItem(
  context: ItemContext,
  item: string,
  method: string,
  args: Record<string, unknown>,
): Promise<ResourceHandle[]> {
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      `Cannot call ${method} on item "${item}": runModel is not available here`,
    );
  }
  const result = await context.runModel({
    definition: item,
    method,
    arguments: args,
  });
  if (result.ok) return result.resources;
  const code = errorCodeOf(result.error.message);
  throw new FactoryError(
    code === "subject_not_current" || code === "note_source_refused"
      ? code
      : "item_call_failed",
    `Item "${item}" refused ${method}: ${
      withoutErrorCode(result.error.message)
    }`,
  );
}

/**
 * Writes a ledger's summary for a subject onto its item, where gates read it.
 * Without a judgement the note is pending, and a gate that reads it stays
 * closed. Throws when the item refuses, so the ledger's own method fails too.
 *
 * To save something and report it, use `saveAndNote`.
 */
export async function writeNote(
  context: ItemContext,
  source: string,
  subject: Subject,
  judgement?: Judgement,
): Promise<void> {
  noteName(source, subject.kind);
  await callItem(context, subject.id, "note", {
    source,
    subject: formatSubject(subject),
    ...(judgement ?? {}),
  });
}

/**
 * Saves a ledger's data and reports it, in the one order that cannot leave a
 * gate open on old news: the note becomes pending, `save` runs, then the note
 * gets the judgement `save` returns. Whatever fails, the gate stays closed until
 * `summary` or another write finishes. A subject that is no longer current is
 * refused before anything is saved.
 */
export async function saveAndNote(
  context: ItemContext,
  source: string,
  subject: Subject,
  save: () => Promise<Judgement>,
): Promise<void> {
  await writeNote(context, source, subject);
  await writeNote(context, source, subject, await save());
}

/** The newest of the subjects of each kind, by round. */
function newestPerKind(subjects: readonly Subject[]): Subject[] {
  const newest = new Map<string, Subject>();
  for (const subject of subjects) {
    const known = newest.get(subject.kind);
    if (!known || subject.round > known.round) {
      newest.set(subject.kind, subject);
    }
  }
  return [...newest.values()];
}

/**
 * The same order for a change that touches everything a ledger has judged, as
 * `repin` does: the note of every kind becomes pending, `save` runs, then each
 * gets its new summary. Pass every subject the ledger holds; those the item
 * has moved on from have no note to refresh and are skipped.
 */
export async function saveAndNoteAll(
  context: ItemContext,
  source: string,
  subjects: readonly Subject[],
  save: () => Promise<
    (subject: Subject) => Promise<Judgement>
  >,
): Promise<void> {
  const current: Subject[] = [];
  for (const subject of newestPerKind(subjects)) {
    try {
      await writeNote(context, source, subject);
      current.push(subject);
    } catch (error) {
      const moved = error instanceof FactoryError &&
        error.code === "subject_not_current";
      if (!moved) throw error;
    }
  }
  const judge = await save();
  for (const subject of current) {
    await writeNote(context, source, subject, await judge(subject));
  }
}

/**
 * Tells the item which version of something is current, and returns its
 * subject. A new digest starts a new round, which voids that kind's notes. The
 * digest it already has changes nothing, so a step tried again keeps its good
 * notes, unless `newRound` says a stage was entered again.
 */
export async function advanceSubject(
  context: ItemContext & RecordsContext,
  item: string,
  kind: string,
  digest: string,
  options: { newRound?: boolean } = {},
): Promise<Subject> {
  const name = currentSubjectName(kind);
  const resources = await callItem(context, item, "advance", {
    kind,
    digest,
    ...(options.newRound ? { newRound: true } : {}),
  });
  const text = (await valuesNamed(context, item, resources, name))?.subject;
  if (typeof text !== "string") {
    throw new FactoryError(
      "item_call_failed",
      `Item "${item}" advanced ${kind} but did not return its subject in "${name}"`,
    );
  }
  return parseSubject(text);
}
