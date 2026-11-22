// Copyright (C) 2026 System Initiative, Inc.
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

// ---------------------------------------------------------------------------
// A start on a key a ticket has claimed (swamp-club #4987; DESIGN.md, "Start
// from a ticket"). claim writes the key to the bound tracker's ticket index
// before the work item exists; start reads it back, so the work item is tied
// to the claimed ticket however it was started: the start command claim
// prints, start-from-ticket, or a start typed by hand without refs. The
// engine reads the index as data and never imports the tracker layer.
// ---------------------------------------------------------------------------

/** What start needs from a ticket index record that names its key. */
export interface KeyClaim {
  /** The tracker instance whose index holds the record. */
  instance: string;
  /** The tracker the ticket is on: the externalRefs key claim prints. */
  tracker: string;
  /** The ticket's stable id. */
  issue: string;
  /** Its display identifier when the key was reserved. */
  display: string;
  /** The factory the key was reserved under. */
  factory: string;
}

/** The workflow that claims a ticket and starts its work item. */
export const START_FROM_TICKET_WORKFLOW = "@swamp/stagecraft/start-from-ticket";

/**
 * The refs a start uses, and what its start line adds, given the claim on
 * its key (null: none) on the bound tracker: the claim's ticket when the
 * caller named none on that tracker; a refusal when the caller named
 * another ticket there, or another factory than the reservation's; a
 * warning when the work item would have no ticket on the bound tracker at
 * all, since nothing would then be published there.
 */
export function startRefs(
  key: string,
  factory: string,
  given: Record<string, string>,
  tracker: { instance: string; kind: string },
  claim: KeyClaim | null,
): { refs: Record<string, string>; note?: string; warning?: string } {
  if (claim === null) {
    const ticket = given[tracker.kind];
    if (ticket !== undefined && ticket !== "") return { refs: given };
    return {
      refs: given,
      warning: `'${key}' has no ticket on tracker ` +
        `'${tracker.instance}', so nothing will be published there. To ` +
        `start from a ticket, run swamp workflow run ` +
        `${START_FROM_TICKET_WORKFLOW} --input tracker=${tracker.instance} ` +
        "--input issue=<ticket> --input factory=<factory>; to give this " +
        "work item its ticket later, retarget it",
    };
  }
  const label = `ticket ${claim.display} (${claim.issue})`;
  const named = given[claim.tracker];
  if (named !== undefined && named !== "" && named !== claim.issue) {
    throw new Error(
      `work item '${key}' is claimed by ${label} on tracker ` +
        `'${claim.instance}', but externalRefs names ${claim.tracker} ` +
        `'${named}'; nothing was started. Start it without externalRefs ` +
        `(it takes the claim's ticket), or claim the other ticket and start ` +
        "the key that claim gives",
    );
  }
  if (factory !== claim.factory) {
    throw new Error(
      `work item '${key}' is claimed by ${label} on tracker ` +
        `'${claim.instance}' under factory '${claim.factory}', not ` +
        `'${factory}'; start it with '${claim.factory}'. Claiming the ` +
        "ticket again with another factory moves the reservation once " +
        `'${claim.factory}' no longer loads`,
    );
  }
  if (named === claim.issue) return { refs: given };
  return {
    refs: {
      ...given,
      [claim.tracker]: claim.issue,
      [`${claim.tracker}.display`]: claim.display,
    },
    note: `ticket ${claim.display} from its claim on tracker ` +
      `'${claim.instance}'`,
  };
}

/**
 * The claim on `key` among a tracker instance's ticket index records, as
 * readModelData returns them (every version of every record): the latest
 * version of each record, whose key is this one. A record whose modelId is
 * not the instance's own (`ownId`, when known) came from an earlier
 * definition under the same name and is skipped; so is one that does not
 * read as an index record. Two tickets claiming one key (an index edited by
 * hand) is refused, since either ticket would be a guess.
 */
export function claimIn(
  instance: string,
  key: string,
  records: readonly {
    name?: string;
    version: number;
    modelId?: string;
    data: Record<string, unknown> | null;
  }[],
  ownId?: string,
): KeyClaim | null {
  const latest = new Map<string, (typeof records)[number]>();
  for (const r of records) {
    if (r.name === undefined) continue;
    if (ownId !== undefined && r.modelId !== undefined && r.modelId !== ownId) {
      continue;
    }
    const seen = latest.get(r.name);
    if (seen === undefined || seen.version < r.version) latest.set(r.name, r);
  }
  const found: KeyClaim[] = [];
  for (const r of latest.values()) {
    const d = r.data;
    if (d === null || d.key !== key) continue;
    const { tracker, issue, display, factory } = d;
    if (
      typeof tracker !== "string" || typeof issue !== "string" ||
      issue === "" || typeof factory !== "string"
    ) continue;
    found.push({
      instance,
      tracker,
      issue,
      display: typeof display === "string" && display !== "" ? display : issue,
      factory,
    });
  }
  if (found.length > 1) {
    throw new Error(
      `tracker '${instance}''s ticket index has ${found.length} tickets ` +
        `claiming '${key}' (${
          found.map((c) => c.display).join(", ")
        }); nothing was started. One ticket claims one key: correct the ` +
        "index records, then start it",
    );
  }
  return found[0] ?? null;
}
