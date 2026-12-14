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

import { z } from "npm:zod@4.6.7";
import type { Env } from "./run_ops.ts";
import type { Park } from "./studio_cards.ts";
import {
  type QueryData,
  readWaiting,
  type WaitingItem,
  type WaitingList,
} from "./work_item_reads.ts";
import type { MethodContextLike, MethodOutput } from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// The factory's waiting method (swamp-club #3297): every work item of the
// factory a person must act on, read the way the Board reads it
// (work_item_reads.ts, readWaiting), so the two cannot disagree. It runs no
// work-item method and writes nothing but its own record.
//
// The answer is a record, not only the log: swamp's --json output carries a
// method's records but not its log, so a script or agent, here or through
// --server, reads it from the record. A record is a copy at one moment, so it
// says when it was read (asOf) and when a cooldown lifting can change it with
// nothing written (recheckBy); past recheckBy it is not current.
// ---------------------------------------------------------------------------

/** The factory's resource the waiting method writes. */
export const WAITING_SPEC = "waiting";
/** The one record it writes, a version per call. */
export const WAITING_NAME = "waiting";

const CardExitSchema = z.object({
  transition: z.string(),
  to: z.string(),
  manual: z.boolean(),
  gateIds: z.array(z.string()),
});

const ParkSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("dispatch-cap"),
    count: z.number(),
    limit: z.number(),
    granted: z.number(),
    interruptions: z.object({ count: z.number(), limit: z.number() })
      .optional(),
  }),
  z.object({
    kind: z.literal("cycle-limit"),
    transition: z.string(),
    to: z.string(),
    on: z.literal("exit").optional(),
    count: z.number(),
    limit: z.number(),
    granted: z.number(),
  }),
]);

/** The waiting record: what readWaiting gives. */
export const WaitingListSchema = z.object({
  factory: z.string(),
  asOf: z.string(),
  recheckBy: z.string().nullable(),
  items: z.array(z.object({
    key: z.string(),
    title: z.string().nullable(),
    trackerRef: z.string().nullable(),
    stage: z.string(),
    cycle: z.number(),
    waiting: z.object({
      since: z.string(),
      exits: z.array(CardExitSchema),
    }).nullable(),
    parked: z.array(ParkSchema),
    hold: z.object({
      reason: z.string(),
      since: z.string(),
      by: z.string(),
    }).optional(),
  })),
  /** Absent on records written before holds (swamp-club #5564). */
  heldHidden: z.number().optional(),
  problems: z.array(z.object({ key: z.string(), error: z.string() })),
});

/** A method context the waiting method can read and write through. */
export interface WaitingContext extends MethodContextLike {
  queryData?: QueryData;
}

/** How long, in words, from `from` to `to`: 2d 3h, 4h 5m, 6m. */
export function waitedFor(from: string, to: string): string {
  const ms = Date.parse(to) - Date.parse(from);
  if (Number.isNaN(ms) || ms < 0) return "0m";
  const minutes = Math.floor(ms / 60_000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  return `${minutes}m`;
}

function parkLine(park: Park): string {
  if (park.kind === "cycle-limit" && park.on === "exit") {
    return `parked: exit ${park.transition} -> ${park.to} is closed by the ` +
      `exit's own cycle limit (taken ${park.count} of ${
        park.limit + park.granted
      }); a cycle override for the exit lets it through`;
  }
  if (park.kind === "cycle-limit") {
    return `parked: exit ${park.transition} -> ${park.to} is closed by its ` +
      `cycle limit (${park.count} of ${park.limit + park.granted}); a cycle ` +
      "override lets it through";
  }
  const cap = park.interruptions !== undefined
    ? `the interruption cap (${park.interruptions.count} of ${
      park.interruptions.limit + park.granted
    } interrupted)`
    : `the dispatch cap (${park.count} of ${park.limit + park.granted})`;
  return `parked at ${cap}; a dispatch override lets it go on`;
}

function itemLines(item: WaitingItem, asOf: string): string[] {
  const title = item.title !== null ? ` "${item.title}"` : "";
  const ref = item.trackerRef !== null && item.trackerRef !== item.key
    ? ` [${item.trackerRef}]`
    : "";
  const cycle = item.cycle > 1 ? ` cycle ${item.cycle}` : "";
  const lines = [`${item.key}${ref}${title}: stage '${item.stage}'${cycle}`];
  if (item.waiting !== null) {
    lines.push(
      `  waiting on a person since ${item.waiting.since} (${
        waitedFor(item.waiting.since, asOf)
      })`,
    );
    for (const exit of item.waiting.exits) {
      const gates = exit.gateIds.length > 0
        ? `approval ${exit.gateIds.join(", ")}`
        : "a person's decision";
      lines.push(
        `    exit ${exit.transition} -> ${exit.to}${
          exit.manual ? " (manual)" : ""
        }: ${gates}`,
      );
    }
  }
  for (const park of item.parked) lines.push(`  ${parkLine(park)}`);
  if (item.hold !== undefined) {
    lines.push(
      `  held by ${item.hold.by} since ${item.hold.since} (${
        waitedFor(item.hold.since, asOf)
      }): ${item.hold.reason}`,
    );
  }
  return lines;
}

/** The waiting list as the log shows it. */
export function waitingLines(
  // heldHidden may be absent on a record written before holds.
  list: Omit<WaitingList, "heldHidden"> & { heldHidden?: number },
): string[] {
  const n = list.items.length;
  const lines = [
    `factory '${list.factory}': ${
      n === 0 ? "nothing" : `${n} work item${n === 1 ? "" : "s"}`
    } waiting on a person, as of ${list.asOf}`,
  ];
  for (const item of list.items) lines.push(...itemLines(item, list.asOf));
  const heldHidden = list.heldHidden ?? 0;
  if (heldHidden > 0) {
    lines.push(
      `${heldHidden} held work item${
        heldHidden === 1 ? "" : "s"
      } not listed: a person holds ${
        heldHidden === 1 ? "it" : "them"
      }; pass includeHeld=true to list held work items too`,
    );
  }
  if (list.recheckBy !== null) {
    lines.push(
      `a cooldown lifts at ${list.recheckBy}; read again after it, since ` +
        "this list may change then with nothing written",
    );
  }
  for (const problem of list.problems) {
    lines.push(
      `could not read ${problem.key}, so it may be waiting too: ${problem.error}`,
    );
  }
  return lines;
}

/**
 * The waiting method: read the factory's work items as the Board does,
 * write the list as the factory's waiting record, and log it.
 */
export async function waitingMethod(
  ctx: WaitingContext,
  env: Env,
  args: { includeHeld?: boolean } = {},
): Promise<MethodOutput> {
  const name = ctx.definition?.name;
  if (name === undefined || name === "") {
    throw new Error("this method context has no definition name");
  }
  if (typeof ctx.queryData !== "function") {
    throw new Error(
      "this swamp gives methods no data query (queryData), so waiting " +
        "cannot read the factory's work items; upgrade swamp",
    );
  }
  if (ctx.writeResource === undefined) {
    throw new Error(
      "this method context has no writeResource, so waiting cannot write " +
        "its record",
    );
  }
  const list = await readWaiting(ctx.queryData.bind(ctx), name, env, {
    includeHeld: args.includeHeld === true,
  });
  const handle = await ctx.writeResource(
    WAITING_SPEC,
    WAITING_NAME,
    { ...list },
  );
  ctx.logger.info("{summary}", {
    summary: waitingLines(list).join("\n"),
    waiting: list,
  });
  return { dataHandles: [handle] };
}
