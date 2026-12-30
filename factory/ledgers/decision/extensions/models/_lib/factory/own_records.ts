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

import type { DataRecord, RecordsContext } from "./context.ts";

/** What there is under a behavior's name, and whose it is. */
export interface OwnRecords {
  /** The id of the behavior that has the name now. Undefined: nobody can tell. */
  readonly id?: string;
  /** Only its own records. All that have the name when nobody can tell. */
  readonly records: DataRecord[];
  /** Why nobody can tell whose they are. */
  readonly unknown?: string;
}

type OwnContext = RecordsContext & {
  readonly definition?: { readonly id?: string; readonly name: string };
};

async function idOf(
  context: OwnContext,
  behavior: string,
): Promise<{ id?: string; unknown?: string }> {
  const { definition, definitionRepository } = context;
  if (definition?.id && definition.name === behavior) {
    return { id: definition.id };
  }
  if (!definitionRepository) {
    return { unknown: "this swamp does not let a method look up behaviors" };
  }
  try {
    const found = (await definitionRepository.findByNameGlobal(behavior))
      ?.definition;
    return found?.id && found.name === behavior
      ? { id: found.id }
      : { unknown: "this checkout does not know it" };
  } catch (error) {
    // With the rights of whoever asked, swamp lets no method look up behaviors.
    return { unknown: error instanceof Error ? error.message : String(error) };
  }
}

/**
 * The latest records of the behavior that has this name now. By a name alone,
 * swamp also gives those of another one that had it before. Whoever asks must
 * decide what to do when nobody can tell: that there are records of only one
 * does not say that they are of this one, which may have none yet.
 */
export async function ownRecords(
  context: OwnContext,
  behavior: string,
): Promise<OwnRecords> {
  const [whose, records] = await Promise.all([
    idOf(context, behavior),
    context.readModelData?.(behavior) ?? Promise.resolve([]),
  ]);
  return { ...whose, records: ofId(records, whose) };
}

/** The same for records that a query found by name. */
export async function onlyOwn(
  context: OwnContext,
  behavior: string,
  records: readonly DataRecord[],
): Promise<OwnRecords> {
  const whose = await idOf(context, behavior);
  return { ...whose, records: ofId(records, whose) };
}

const ofId = (records: readonly DataRecord[], whose: { id?: string }) =>
  records.filter(({ modelId }) =>
    whose.id === undefined || modelId === whose.id
  );
