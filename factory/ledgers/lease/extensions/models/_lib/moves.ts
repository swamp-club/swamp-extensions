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

/** What swamp keeps about an item's state, and about a move that has begun. */
export const LIFECYCLE = "_lifecycle";
export const INTENT = "_lifecycle_intent";

/** So long, a move that is not recorded may simply still be going on. */
const UNDER_WAY_MS = 2 * 60_000;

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

/**
 * A move of an item that began and was never recorded, by swamp's own rule.
 * Swamp refuses every move of such an item until a person sets its state, and
 * the item still reads as being in the old one. `settled` alone says nothing: a
 * move that was recorded leaves it false as well.
 */
export function lostMove(
  records: readonly Stored[],
  now = Date.now(),
): LostMove | undefined {
  const of = (name: string) =>
    records.find((record) => record.name === name)?.attributes;
  const intent = of(INTENT);
  if (!intent || intent.settled || intent.runId === of(LIFECYCLE)?.runId) {
    return undefined;
  }
  const startedAt = String(intent.startedAt);
  return {
    method: String(intent.method),
    from: String(intent.from),
    to: String(intent.to),
    startedAt,
    underWay: now - Date.parse(startedAt) < UNDER_WAY_MS,
  };
}

/** What a person is told. Another clone's move that goes on looks the same. */
export const repairOf = (item: string, { method, from, to }: LostMove) =>
  `"${item}" may have lost its move from "${from}" to "${to}" by "${method}", and until a person repairs that swamp refuses every other one. Make sure that no run is still at it, in any checkout, and look at pendingTransition in "swamp behavior get ${item} --json". Then set the state it is really in: swamp behavior lifecycle set ${item} <state>`;
