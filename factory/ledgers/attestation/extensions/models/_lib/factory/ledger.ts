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
import type { ReadContext, WriteContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { formatSubject, type Subject, subjectKey } from "./subject.ts";

const INDEX = "subjects-main";
const IndexSchema = z.object({ keys: z.array(z.string()) });

/** What a ledger holds about one subject. */
export interface Judged<E> {
  readonly subject: string;
  readonly entries: E[];
}

/** A resource kept for good, with enough versions to see how it got there. */
export function kept<S extends z.ZodType>(description: string, schema: S) {
  return {
    description,
    schema,
    lifetime: "infinite" as const,
    garbageCollection: 50,
  };
}

/**
 * A ledger's entries, one record per subject and an index of them, so entries
 * about an old version are kept but never mixed with the current one's.
 */
export class SubjectStore<E> {
  readonly #judged: z.ZodType<Judged<E>>;
  /** The resource specs to spread into the ledger's own. */
  readonly resources;

  constructor(entry: z.ZodType<E>) {
    const judged = z.object({ subject: z.string(), entries: z.array(entry) });
    this.#judged = judged;
    this.resources = {
      judged: kept("What was recorded about one subject", judged),
      subjects: kept(
        "The records this ledger holds, oldest first",
        IndexSchema,
      ),
    };
  }

  /** Every subject recorded, in the order each was first seen. */
  async all(context: ReadContext): Promise<Judged<E>[]> {
    const all: Judged<E>[] = [];
    for (const key of await this.#keys(context)) {
      all.push(intact(this.#judged, await context.readResource(key), key));
    }
    return all;
  }

  async entries(context: ReadContext, subject: Subject): Promise<E[]> {
    const key = await dataName(subject);
    const stored = await context.readResource(key);
    return stored ? intact(this.#judged, stored, key).entries : [];
  }

  /**
   * Replaces what is held about a subject. The record goes before the index:
   * should only the first be saved, trying again completes it, while an index
   * that names a record nobody saved would stop the whole ledger.
   */
  async save(
    context: ReadContext & WriteContext,
    subject: Subject,
    entries: E[],
  ): Promise<void> {
    const key = await dataName(subject);
    await context.writeResource("judged", key, {
      subject: formatSubject(subject),
      entries,
    });
    const keys = await this.#keys(context);
    if (keys.includes(key)) return;
    await context.writeResource("subjects", INDEX, { keys: [...keys, key] });
  }

  async isEmpty(context: ReadContext): Promise<boolean> {
    return (await this.#keys(context)).length === 0;
  }

  async #keys(context: ReadContext): Promise<string[]> {
    const stored = await context.readResource(INDEX);
    return stored ? intact(IndexSchema, stored, INDEX).keys : [];
  }
}

/** Parses a stored record; going on without a damaged one could open a gate. */
function intact<T>(schema: z.ZodType<T>, stored: unknown, name: string): T {
  const parsed = schema.safeParse(stored);
  if (parsed.success) return parsed.data;
  throw new FactoryError(
    "data_invalid",
    `The ledger's record "${name}" is missing or damaged`,
  );
}

async function dataName(subject: Subject): Promise<string> {
  return `judged-${await subjectKey(subject)}`;
}
