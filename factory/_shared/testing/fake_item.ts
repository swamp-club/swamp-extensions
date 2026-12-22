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

import type { RunModelResult } from "../lib/context.ts";
import { FactoryError } from "../lib/errors.ts";
import { currentSubjectName, noteName } from "../lib/note.ts";
import { formatSubject, parseSubject, sameSubject } from "../lib/subject.ts";

/**
 * An in-memory item with the two methods ledgers call. It stands in for
 * `@swamp/factory/item`, which must keep the same rules:
 *
 * - `advance` with a new digest, or with `newRound`, starts a higher round and
 *   replaces that kind's notes with ones that have no summary; with the digest
 *   it already has it changes nothing;
 * - `note` refuses a subject that is not the current one of its kind, and
 *   without a summary leaves the note pending.
 */
export class FakeItem {
  readonly data = new Map<string, Record<string, unknown>>();
  /** Makes a later `note` call fail, as a lock timeout would: 1 is the next. */
  failNoteIn = 0;

  constructor(readonly name: string) {}

  advance(kind: string, digest: string, newRound = false): string {
    const key = currentSubjectName(kind);
    const current = this.data.get(key);
    if (current?.digest === digest && !newRound) return String(current.subject);
    const round = Number(current?.round ?? 0) + 1;
    const subject = formatSubject({ kind, id: this.name, digest, round });
    this.data.set(key, { kind, digest, round, subject });
    for (const [name, note] of this.data) {
      if (name.startsWith("note-") && note.kind === kind) {
        this.data.set(name, { source: note.source, kind, current: false });
      }
    }
    return subject;
  }

  note(source: string, text: string, summary?: Record<string, unknown>): void {
    if (this.failNoteIn > 0 && --this.failNoteIn === 0) {
      throw new Error("lock timeout");
    }
    const subject = parseSubject(text);
    const current = this.data.get(currentSubjectName(subject.kind))?.subject;
    if (
      typeof current !== "string" ||
      !sameSubject(parseSubject(current), subject)
    ) {
      throw new FactoryError(
        "subject_not_current",
        `"${text}" is not the current ${subject.kind} of "${this.name}"`,
      );
    }
    this.data.set(noteName(source, subject.kind), {
      source,
      kind: subject.kind,
      current: true,
      subject: text,
      ...(summary ? { summary } : {}),
    });
  }

  /** The summary a gate would read, or undefined when there is none. */
  summaryOf(source: string, kind: string): Record<string, unknown> | undefined {
    return this.data.get(noteName(source, kind))?.summary as
      | Record<string, unknown>
      | undefined;
  }

  call(options: {
    definition: string;
    method: string;
    arguments?: Record<string, unknown>;
  }): RunModelResult {
    const args = options.arguments ?? {};
    try {
      if (options.definition !== this.name) {
        throw new Error(`There is no behavior "${options.definition}"`);
      }
      if (options.method === "advance") {
        const kind = String(args.kind);
        this.advance(kind, String(args.digest), args.newRound === true);
        const name = currentSubjectName(kind);
        return {
          ok: true,
          resources: [{ name, attributes: this.data.get(name) }],
        };
      }
      if (options.method === "note") {
        this.note(
          String(args.source),
          String(args.subject),
          args.summary as Record<string, unknown> | undefined,
        );
        return { ok: true, resources: [] };
      }
      throw new Error(`The item has no method "${options.method}"`);
    } catch (error) {
      return { ok: false, error: { message: (error as Error).message } };
    }
  }
}
