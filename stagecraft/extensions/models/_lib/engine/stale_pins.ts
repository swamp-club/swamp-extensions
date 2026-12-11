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
import { digestOf } from "./canonical.ts";
import type { FactoryDefinition } from "./definition_schema.ts";
import {
  currentHold,
  type Env,
  expectedOf,
  holdBy,
  repinRefusal,
} from "./run_ops.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import {
  pinnedDefinitions,
  type QueryData,
  readRuns,
} from "./work_item_reads.ts";
import type { MethodContextLike, MethodOutput } from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// The factory's stale_pins read (swamp-club #5530): every active work item
// pinned to a definition other than the factory's current one, where it
// stands, and whether repin would refuse it from what the run record says.
// The repin workflow repins each repinnable one; repin itself still checks
// the stage entry's product payloads, which this read does not open.
// ---------------------------------------------------------------------------

/** The factory's resource the stale_pins method writes. */
export const STALE_PINS_SPEC = "stale-pins";
/** The one record it writes, a version per call. */
export const STALE_PINS_NAME = "stale-pins";

const StaleItemSchema = z.object({
  key: z.string(),
  title: z.string().nullable(),
  stage: z.string(),
  cycle: z.number(),
  era: z.string(),
  pinned: z.object({
    digest: z.string(),
    version: z.number().optional(),
  }),
  /** Why repin would refuse, or null. */
  refusal: z.string().nullable(),
  /** Who holds it, when a person does: repin keeps the hold. */
  heldBy: z.string().nullable(),
});

export type StaleItem = z.infer<typeof StaleItemSchema>;

/** The stale-pins record. `repinnable` and `byKey` are what the repin
 * workflow reads: the keys to repin, and each one's expectation. */
export const StalePinsSchema = z.object({
  factory: z.string(),
  asOf: z.string(),
  current: z.object({ digest: z.string() }),
  items: z.array(StaleItemSchema),
  repinnable: z.array(z.string()),
  byKey: z.record(
    z.string(),
    z.object({ stage: z.string(), cycle: z.number(), era: z.string() }),
  ),
  problems: z.array(z.object({ key: z.string(), error: z.string() })),
});

export type StalePins = z.infer<typeof StalePinsSchema>;

/** The stale-pins list for the runs of a factory whose current definition
 * is `definition`. `current` holds the pinned digests whose copy, upgraded to
 * the current schemaVersion, is that definition: a format change that left
 * the rules alone makes no work item stale. */
export function stalePinsOf(
  factory: string,
  runs: readonly RunRecord[],
  definition: FactoryDefinition,
  digest: string,
  problems: StalePins["problems"],
  env: Env,
  current: ReadonlySet<string> = new Set(),
): StalePins {
  const items: StaleItem[] = runs
    .filter((run) =>
      run.status === "active" && run.definition.digest !== digest &&
      !current.has(run.definition.digest)
    )
    .map((run) => ({
      key: run.key,
      title: run.title ?? null,
      stage: run.stage,
      cycle: currentCycle(run),
      era: run.era,
      pinned: { ...run.definition },
      refusal: repinRefusal(run, definition, expectedOf(run)),
      heldBy: heldByOf(run),
    }));
  const repinnable = items.filter((i) => i.refusal === null);
  return {
    factory,
    asOf: env.now(),
    current: { digest },
    items,
    repinnable: repinnable.map((i) => i.key),
    byKey: Object.fromEntries(
      repinnable.map((i) => [i.key, {
        stage: i.stage,
        cycle: i.cycle,
        era: i.era,
      }]),
    ),
    problems,
  };
}

function heldByOf(run: RunRecord): string | null {
  const hold = currentHold(run);
  return hold === undefined ? null : holdBy(hold);
}

/** The stale-pins list as the log shows it. */
export function stalePinsLines(list: StalePins): string[] {
  const n = list.items.length;
  const lines = [
    `factory '${list.factory}': ${n === 0 ? "no" : String(n)} active work item${
      n === 1 ? "" : "s"
    } on an older definition than ` +
    `its current one (${list.current.digest.slice(0, 19)}), as of ` +
    list.asOf,
  ];
  for (const item of list.items) {
    const title = item.title !== null ? ` "${item.title}"` : "";
    lines.push(
      `${item.key}${title}: stage '${item.stage}' cycle ${item.cycle}, on ` +
        `${item.pinned.digest.slice(0, 19)}` +
        (item.refusal === null
          ? ": repin would move it, unless a product recorded in this " +
            "stage fails the new schema (repin checks)"
          : `: repin would refuse: ${item.refusal}`) +
        (item.heldBy !== null
          ? ` (held by ${item.heldBy}; a repin keeps the hold)`
          : ""),
    );
  }
  if (list.repinnable.length > 0) {
    lines.push(
      "repin each with its own repin call (dryRun=true first), or all " +
        `${list.repinnable.length} with the @swamp/stagecraft/repin ` +
        "workflow, on a person's word",
    );
  }
  for (const problem of list.problems) {
    lines.push(`could not read ${problem.key}: ${problem.error}`);
  }
  return lines;
}

/** A method context the stale_pins method can read and write through. */
export interface StalePinsContext extends MethodContextLike {
  queryData?: QueryData;
}

/**
 * The stale_pins method: read the factory's current definition and its
 * work items, write the list as the factory's stale-pins record, and log it.
 * `load` reads the factory's definition, its included files' texts in
 * place, as repin does.
 */
export async function stalePinsMethod(
  ctx: StalePinsContext,
  env: Env,
  load: (
    ctx: MethodContextLike,
    name: string,
  ) => Promise<{ definition: FactoryDefinition }>,
): Promise<MethodOutput> {
  const name = ctx.definition?.name;
  if (name === undefined || name === "") {
    throw new Error("this method context has no definition name");
  }
  if (typeof ctx.queryData !== "function") {
    throw new Error(
      "this swamp gives methods no data query (queryData), so stale_pins " +
        "cannot read the factory's work items; upgrade swamp",
    );
  }
  if (ctx.writeResource === undefined) {
    throw new Error(
      "this method context has no writeResource, so stale_pins cannot " +
        "write its record",
    );
  }
  const { definition } = await load(ctx, name);
  const digest = await digestOf(definition);
  const query = ctx.queryData.bind(ctx);
  const { runs, problems } = await readRuns(query, name);
  // Each pinned copy as upgraded: one query, as waiting reads them.
  const pinned = await pinnedDefinitions(query, name, runs);
  const current = new Set<string>();
  for (const [pinnedDigest, copy] of pinned.definitions) {
    if (await digestOf(copy) === digest) current.add(pinnedDigest);
  }
  const list = stalePinsOf(
    name,
    runs,
    definition,
    digest,
    [...problems, ...pinned.problems],
    env,
    current,
  );
  const handle = await ctx.writeResource(
    STALE_PINS_SPEC,
    STALE_PINS_NAME,
    { ...list },
  );
  ctx.logger.info("{summary}", {
    summary: stalePinsLines(list).join("\n"),
    stalePins: list,
  });
  return { dataHandles: [handle] };
}
