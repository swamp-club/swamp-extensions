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

import { z } from "zod";

/** What swamp keeps about an item's state, and about a move that has begun. */
export const LIFECYCLE = "_lifecycle";
export const INTENT = "_lifecycle_intent";

/**
 * So long, a move that is not recorded may simply still be going on. This is a
 * guess of the kit: swamp itself refuses at once.
 */
const UNDER_WAY_MS = 2 * 60_000;

/** What swamp needs to read of each. It does not check that a time is one. */
const RecordSchema = z.object({
  state: z.string().min(1),
  previousState: z.string().nullable(),
  method: z.string().nullable(),
  lifecycleOwner: z.string().min(1),
  transitionedAt: z.string(),
  runId: z.string().min(1).optional(),
});
const IntentSchema = z.object({
  runId: z.string().min(1),
  method: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  startedAt: z.string(),
  settled: z.boolean(),
});

interface Stored {
  name: string;
  attributes: Record<string, unknown>;
}

export interface LostMove {
  method: string;
  from: string;
  to: string;
  startedAt: string;
  /** It began a moment ago, so it is most likely still going on. */
  underWay: boolean;
}
/** Swamp cannot read this record, so it refuses every move as well. */
export interface Unreadable {
  unreadable: string;
  underWay: false;
}

/**
 * A move of an item that began and was never recorded, by swamp's own rule.
 * Swamp refuses every move of such an item until a person sets its state, and
 * the item still reads as being in the old one. `settled` alone says nothing: a
 * move that was recorded leaves it false as well.
 */
export function lostMove(
  records: readonly Stored[],
  now = Date.now(),
): LostMove | Unreadable | undefined {
  const of = (name: string) =>
    records.find((record) => record.name === name)?.attributes;
  const [stored, begun] = [of(LIFECYCLE), of(INTENT)];
  const record = RecordSchema.safeParse(stored);
  if (stored && !record.success) {
    return { unreadable: LIFECYCLE, underWay: false };
  }
  if (!begun) return undefined;
  const intent = IntentSchema.safeParse(begun);
  if (!intent.success) return { unreadable: INTENT, underWay: false };
  const { runId, settled, ...move } = intent.data;
  if (settled || runId === record.data?.runId) return undefined;
  // One without a valid time, or far in the future, is not going on.
  const age = Math.abs(now - Date.parse(move.startedAt));
  return { ...move, underWay: age < UNDER_WAY_MS };
}

/** What a person is told. Another clone's move that goes on looks the same. */
export function repairOf(item: string, move: LostMove | Unreadable): string {
  const set =
    `Then set the state it is really in: swamp behavior lifecycle set ${item} <state>`;
  if ("unreadable" in move) {
    return `"${item}" has a ${move.unreadable} record that swamp cannot read, and until a person repairs that swamp refuses every move. Look at what it has in "swamp data get ${item} ${move.unreadable} --json". ${set}`;
  }
  const { method, from, to } = move;
  return `"${item}" may have lost its move from "${from}" to "${to}" by "${method}", and until a person repairs that swamp refuses every other one. Make sure that no run is still at it, in any checkout, and look at pendingTransition in "swamp behavior get ${item} --json". ${set}`;
}
