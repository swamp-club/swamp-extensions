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
import { cooldownEnd } from "./awaiting.ts";
import { findStage, transitionsFrom } from "./definition_schema.ts";
import {
  DRIVER_KINDS,
  type NextKind,
  nextOfRun,
  NextStepSchema,
  splitExits,
} from "./next_step.ts";
import { type Env, onEnterDue } from "./run_ops.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import { runStatus } from "./status_view.ts";
import {
  cachedStore,
  indexedRefs,
  pinnedDefinitions,
  prefetchOrNone,
  type QueryData,
  readRuns,
} from "./work_item_reads.ts";
import type { MethodContextLike, MethodOutput } from "./work_item_ops.ts";
import { waitedFor } from "./waiting.ts";

// ---------------------------------------------------------------------------
// The driver's turn (swamp-club #5402): every work item of a factory whose
// next step is the driver's, by the rule the next: line is rendered from, so
// a sweep finds the work no driver has picked up and can wake each with the
// drive workflow. A sibling of waiting, which lists what waits on a person:
// the two never list one work item for the same step.
// ---------------------------------------------------------------------------

/** The factory's resource the driver_turn method writes. */
export const DRIVER_TURN_SPEC = "driver-turn";
/** The one record it writes, a version per call. */
export const DRIVER_TURN_NAME = "driver-turn";

/** The workflow that wakes one work item. */
export const DRIVE_WORKFLOW = "@swamp/stagecraft/drive";

const ItemSchema = z.object({
  key: z.string(),
  title: z.string().nullable(),
  stage: z.string(),
  cycle: z.number(),
  kind: z.enum([
    "advance",
    "dispatch",
    "finish-dispatch",
    "fix-dispatch",
    "on-enter",
  ]),
  mode: NextStepSchema.shape.mode,
  transition: z.string().nullable(),
  openDispatch: NextStepSchema.shape.openDispatch,
  /** Whether the drive workflow acts on this step: an advance, a terminal
   * stage's onEnter call, the dispatch of a workflow or behavior stage, or
   * finishing one the reading driverId left open (a dead run's).
   * A dispatch or interactive stage's work is an agent's; a packet that
   * cannot be built is a person's or the definition's to fix. */
  drivable: z.boolean(),
  /** Why the stage's resultEvidence schema refuses the payload drive
   * records, which makes the item not drivable (swamp-club #5746). Absent in
   * a record an earlier version wrote. */
  resultRefused: z.string().nullable().optional(),
  /** Since when the step has been the driver's: the open dispatch's start
   * for finish-dispatch; otherwise the work item's last change in this era,
   * or a cooldown's lift after it on the exit to advance on. */
  since: z.string(),
  next: z.string(),
});
export type DriverTurnItem = z.infer<typeof ItemSchema>;

/** The driver-turn record. */
export const DriverTurnSchema = z.object({
  factory: z.string(),
  asOf: z.string(),
  /** The earliest cooldown lift ahead on an active work item's exits: the
   * answer can change then with nothing written. Null when none is ahead. */
  recheckBy: z.string().nullable(),
  items: z.array(ItemSchema),
  /** Work items left out because a person holds them. */
  heldHidden: z.number(),
  problems: z.array(z.object({ key: z.string(), error: z.string() })),
});
export type DriverTurn = z.infer<typeof DriverTurnSchema>;

/** A method context the driver_turn method can read and write through. */
export interface DriverTurnContext extends MethodContextLike {
  queryData?: QueryData;
}

/** The last change to a run in its current era. */
function lastChange(run: RunRecord): string {
  for (let i = run.journal.length - 1; i >= 0; i--) {
    if (run.journal[i].era === run.era) return run.journal[i].at;
  }
  return run.journal.at(-1)?.at ?? "";
}

/** Each cooldown lift on the current stage's exits, in ms. */
function cooldownLifts(
  run: RunRecord,
  definition: Parameters<typeof transitionsFrom>[0],
  only?: string,
): number[] {
  const stage = findStage(definition, run.stage);
  if (stage === undefined) return [];
  return transitionsFrom(definition, stage).flatMap((t) =>
    only !== undefined && t.name !== only ? [] : (t.gates ?? []).flatMap(
      (g) => {
        if (g.type !== "cooldown") return [];
        const end = cooldownEnd(g, run);
        return end === null ? [] : [end];
      },
    )
  );
}

/**
 * Every work item of one factory whose next step is the driver's. Reads
 * only: one query for the run records, one for their pinned definitions, and
 * a batch of payload reads for the products their gates judge.
 */
export async function readDriverTurn(
  query: QueryData,
  factory: string,
  env: Env,
  /** The sweep's own driverId: a dispatch it left open is drivable. */
  driverId?: string,
): Promise<DriverTurn> {
  const asOf = env.now();
  const at = { ...env, now: () => asOf };
  const { runs, problems } = await readRuns(query, factory);
  const active = runs.filter((r) => r.status === "active");
  // Every run's pin: a finished one's says whether its onEnter call is due.
  const pinned = await pinnedDefinitions(query, factory, runs);
  const activeKeys = new Set(active.map((r) => r.key));
  const cache = await prefetchOrNone(query, active.flatMap(indexedRefs));
  const items: DriverTurnItem[] = [];
  const itemProblems: { key: string; error: string }[] = [];
  let heldHidden = 0;
  let recheckBy: number | null = null;
  const now = Date.parse(asOf);
  for (const run of active) {
    const definition = pinned.definitions.get(run.definition.digest);
    if (definition === undefined) continue;
    try {
      const store = cachedStore(query, run.key, cache);
      const { view, readiness } = await runStatus(
        run,
        {
          factory: run.factory,
          digest: run.definition.digest,
          definition,
        },
        store,
        at,
      );
      if (view.hold !== null) {
        heldHidden++;
        continue;
      }
      // A held item's cooldowns change nothing a driver sees: it stays
      // left out until a person releases it (swamp-club #5746).
      for (const lift of cooldownLifts(run, definition)) {
        if (lift > now && (recheckBy === null || lift < recheckBy)) {
          recheckBy = lift;
        }
      }
      const next = nextOfRun(run, definition, splitExits(view, readiness));
      if (!DRIVER_KINDS.includes(next.kind)) continue;
      const kind = next.kind as Exclude<
        NextKind,
        "person" | "wait" | "held" | "terminal"
      >;
      let since = next.openDispatch?.at ?? lastChange(run);
      if (kind === "advance" && next.transition !== null) {
        for (const lift of cooldownLifts(run, definition, next.transition)) {
          // Compared as times: a journal's `at` may carry no milliseconds.
          if (lift <= now && lift > Date.parse(since)) {
            since = new Date(lift).toISOString();
          }
        }
      }
      // drive leaves a call alone whose result it could not record.
      const call = (next.mode === "workflow" || next.mode === "behavior") &&
        next.resultRefused == null;
      items.push({
        key: run.key,
        title: run.title ?? null,
        stage: run.stage,
        cycle: currentCycle(run),
        kind,
        mode: next.mode,
        transition: next.transition,
        openDispatch: next.openDispatch,
        resultRefused: next.resultRefused ?? null,
        // drive finishes only a dispatch its own driverId left open.
        drivable: kind === "advance" || (call && kind === "dispatch") ||
          (call && kind === "finish-dispatch" && driverId !== undefined &&
            next.openDispatch?.driverId === driverId),
        since,
        next: next.text,
      });
    } catch (e) {
      itemProblems.push({
        key: run.key,
        error: e instanceof Error ? e.message : String(e),
      });
      // Not known to be held: its cooldowns still say when to read again.
      for (const lift of cooldownLifts(run, definition)) {
        if (lift > now && (recheckBy === null || lift < recheckBy)) {
          recheckBy = lift;
        }
      }
    }
  }
  // A finished work item whose onEnter call is still due is the driver's
  // too: it needs no gate reads, and one whose call succeeded is judged from
  // its run record alone, with no payload reads (swamp-club #5746).
  for (const run of runs.filter((r) => r.status !== "active")) {
    const definition = pinned.definitions.get(run.definition.digest);
    if (definition === undefined) continue;
    if (onEnterDue(run, definition) === null) continue;
    let next;
    try {
      next = nextOfRun(
        run,
        definition,
        splitExits(
          (await runStatus(
            run,
            {
              factory: run.factory,
              digest: run.definition.digest,
              definition,
            },
            cachedStore(query, run.key, new Map()),
            at,
          )).view,
          [],
        ),
      );
    } catch (e) {
      // One work item that cannot be read never stops the list.
      itemProblems.push({
        key: run.key,
        error: e instanceof Error ? e.message : String(e),
      });
      continue;
    }
    if (next.kind !== "on-enter") continue;
    items.push({
      key: run.key,
      title: run.title ?? null,
      stage: run.stage,
      cycle: currentCycle(run),
      kind: "on-enter",
      mode: null,
      transition: null,
      openDispatch: null,
      resultRefused: null,
      drivable: true,
      since: lastChange(run),
      next: next.text,
    });
  }
  items.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
  return {
    factory,
    asOf,
    recheckBy: recheckBy === null ? null : new Date(recheckBy).toISOString(),
    items,
    heldHidden,
    // A finished work item whose pin cannot be read is not news here.
    problems: [
      ...problems,
      ...pinned.problems.filter((p) => activeKeys.has(p.key)),
      ...itemProblems,
    ],
  };
}

/** The driver's-turn list as the log shows it. */
export function driverTurnLines(list: DriverTurn): string[] {
  const n = list.items.length;
  const lines = [
    `factory '${list.factory}': ${
      n === 0 ? "nothing" : `${n} work item${n === 1 ? "" : "s"}`
    } waiting on a driver, as of ${list.asOf}`,
  ];
  for (const item of list.items) {
    const title = item.title !== null ? ` "${item.title}"` : "";
    const cycle = item.cycle > 1 ? ` cycle ${item.cycle}` : "";
    lines.push(
      `${item.key}${title}: stage '${item.stage}'${cycle}, ${item.kind} since ` +
        `${item.since} (${waitedFor(item.since, list.asOf)})` +
        (item.drivable ? "" : `; not for ${DRIVE_WORKFLOW}`) +
        (item.resultRefused != null
          ? `: the result evidence's schema refuses what drive records ` +
            `(status and runId): ${item.resultRefused}`
          : ""),
      `  next: ${item.next}`,
    );
  }
  if (list.heldHidden > 0) {
    lines.push(
      `${list.heldHidden} held work item${
        list.heldHidden === 1 ? "" : "s"
      } not listed: a person holds ${list.heldHidden === 1 ? "it" : "them"}`,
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
      `could not read ${problem.key}, so it may be the driver's turn too: ` +
        problem.error,
    );
  }
  return lines;
}

/**
 * The driver_turn method: read the factory's work items, write the list as
 * the factory's driver-turn record, and log it.
 */
export async function driverTurnMethod(
  ctx: DriverTurnContext,
  env: Env,
  args: { driverId?: string } = {},
): Promise<MethodOutput> {
  const name = ctx.definition?.name;
  if (name === undefined || name === "") {
    throw new Error("this method context has no definition name");
  }
  if (typeof ctx.queryData !== "function") {
    throw new Error(
      "this swamp gives methods no data query (queryData), so driver_turn " +
        "cannot read the factory's work items; upgrade swamp",
    );
  }
  if (ctx.writeResource === undefined) {
    throw new Error(
      "this method context has no writeResource, so driver_turn cannot " +
        "write its record",
    );
  }
  const list = await readDriverTurn(
    ctx.queryData.bind(ctx),
    name,
    env,
    args.driverId,
  );
  const handle = await ctx.writeResource(
    DRIVER_TURN_SPEC,
    DRIVER_TURN_NAME,
    { ...list },
  );
  ctx.logger.info("{summary}", {
    summary: driverTurnLines(list).join("\n"),
    driverTurn: list,
  });
  return { dataHandles: [handle] };
}
