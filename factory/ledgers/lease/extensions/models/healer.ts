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
import type {
  DataRecord,
  InitiatorContext,
  ItemContext,
  ReadContext,
  RecordsContext,
  WriteContext,
} from "./_lib/factory/context.ts";
import { FactoryError, withoutErrorCode } from "./_lib/factory/errors.ts";
import {
  attributionFrom,
  AttributionSchema,
  type By,
  BySchema,
} from "./_lib/factory/by.ts";
import { HolderSchema, standing, thisProcess } from "./_lib/holder.ts";
import { INTENT, LIFECYCLE, lostMove, repairOf } from "./_lib/moves.ts";

const ITEM = "@swamp/factory/item";
const PASS = "pass-main";
const TRIED = "tried-main";
const DISMISSED = "dismissed-main";
const MINUTE = 60_000;

/** An item to drive: under its present name, in this entry into its state. */
const DueSchema = z.object({
  id: z.string(),
  item: z.string(),
  state: z.string(),
  /** The version of its lifecycle record. */
  entry: z.number().int(),
});
type Due = z.infer<typeof DueSchema>;

const PassSchema = z.object({
  turn: z.number().int().min(1),
  since: z.string(),
  /** Its last sign of life, and `minutes`. */
  until: z.string(),
  minutes: z.number().int().min(1),
  process: HolderSchema.optional(),
  items: z.array(DueSchema),
  tried: z.array(z.string()),
  failed: z.array(z.object({ item: z.string(), run: z.string() })),
  lost: z.array(z.object({ item: z.string(), repair: z.string() })),
  /** Whose move is not recorded yet, and began a moment ago. */
  moving: z.array(z.string()),
  /** Due ones that this checkout does not know, by the name they had. */
  unknown: z.array(z.string()),
  unknownIds: z.array(z.string()).default([]),
  /** Ones that `dismiss` was told to leave, as long as they stay as they were. */
  dismissed: z.array(z.object({ id: z.string(), item: z.string() }))
    .default([]),
  /** How many more were due. */
  left: z.number().int(),
  ended: z.string().optional(),
});
type Pass = z.infer<typeof PassSchema>;

/** When each item was last tried, by its id, and in which entry. */
const TriedSchema = z.object({
  items: z.record(z.string(), z.object({ entry: z.number(), at: z.string() })),
});
type Tried = z.infer<typeof TriedSchema>["items"];

/** How each dismissed item was, by its id. It comes back once that changes. */
const DismissedSchema = z.object({
  items: z.record(
    z.string(),
    /** `run` is that of a move that is not recorded. */
    z.object({ entry: z.number(), run: z.string().optional() }),
  ),
});
type Dismissed = z.infer<typeof DismissedSchema>["items"];

const DismissalSchema = z.object({
  id: z.string(),
  /** The name it had. */
  item: z.string(),
  state: z.string(),
  reason: z.string(),
  at: z.string(),
}).extend(AttributionSchema.shape);

/** Goes into a command that a person runs, so nothing else gets there. */
const ItemId = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/);

/** What the process's `next` says of each state that something moves on. */
const WorkingSchema = z.array(z.object({
  state: z.string(),
  /** It has a stage. Without one, only a timer moves its items. */
  stage: z.boolean(),
  timers: z.array(
    z.object({ after: z.string(), maxLate: z.string().optional() }),
  ),
}));
type Working = z.infer<typeof WorkingSchema>;

interface Row extends DataRecord {
  modelId: string;
}
interface HealContext
  extends
    InitiatorContext,
    ItemContext,
    ReadContext,
    RecordsContext,
    WriteContext {
  definition: { name: string };
  definitionRepository?: RecordsContext["definitionRepository"] & {
    findById(type: string, id: string): Promise<{ name: string } | null>;
  };
}

const UNITS: Record<string, number> = {
  m: MINUTE,
  h: 3_600_000,
  d: 86_400_000,
};
function milliseconds(time: string): number {
  const [, count, unit] = time.match(/^(\d+)([mhd])$/) ?? [];
  if (!unit) {
    throw new FactoryError(
      "answer_invalid",
      `A timer's "${time}" is not like 30m, 2h or 1d`,
    );
  }
  return Number(count) * UNITS[unit];
}

const WHERE =
  `Run heal where they were opened, or run "swamp datastore config migrate" there, so that every checkout knows them`;

/** How many can be dismissed at once, and are named in one command. */
const AT_ONCE = 50;

/** As `heal` names it after the prefix. This goes into that command too. */
const HEALER = /^healer-[a-z][a-z0-9-]*$/;

/** The command that a person runs to have the passes leave these items. */
function dismissal({ definition }: HealContext, ids: string[]): string {
  const valid = ids.filter((id) => ItemId.safeParse(id).success);
  if (valid.length === 0 || !HEALER.test(definition.name)) return "";
  const rest = valid.length - AT_ONCE;
  return `. If nobody needs them any more, dismiss them: swamp behavior run ${definition.name} dismiss --input 'items:json=${
    JSON.stringify(valid.slice(0, AT_ONCE))
  }' --input reason="<why>"${
    rest > 0 ? ` (without the other ${rest}, which a later pass names)` : ""
  }`;
}

const iso = (time: number) => new Date(time).toISOString();
const began = ({ createdAt }: DataRecord) => +new Date(createdAt);

async function passOf(context: HealContext): Promise<Pass | undefined> {
  const stored = await context.readResource(PASS);
  if (!stored) return undefined;
  const pass = PassSchema.safeParse(stored);
  if (pass.success) return pass.data;
  throw new FactoryError("data_invalid", `The record "${PASS}" is damaged`);
}

/** The pass, while it is this one's turn and it has not ended. */
async function current(
  context: HealContext,
  turn: number,
): Promise<Pass | undefined> {
  const pass = await passOf(context);
  return pass?.turn === turn && !pass.ended ? pass : undefined;
}

const save = (context: HealContext, pass: Pass) =>
  context.writeResource("pass", PASS, pass);

async function triedBefore(context: HealContext): Promise<Tried> {
  const stored = TriedSchema.safeParse(await context.readResource(TRIED));
  // It only sets the order, so a damaged one starts anew.
  return stored.success ? stored.data.items : {};
}

async function dismissedBefore(context: HealContext): Promise<Dismissed> {
  const stored = DismissedSchema.safeParse(
    await context.readResource(DISMISSED),
  );
  // With a damaged one they all come back, and a person hears of them again.
  return stored.success ? stored.data.items : {};
}

/** Those of these items of which swamp keeps no state, as after a delete. */
async function deleted(
  context: HealContext,
  ids: readonly string[],
): Promise<Set<string>> {
  if (ids.length === 0) return new Set();
  try {
    const left = await recordsNamed(
      context,
      LIFECYCLE,
      "",
      ` && modelId in ${JSON.stringify(ids)}`,
    );
    const there = new Set(left.map(({ modelId }) => modelId));
    return new Set(ids.filter((id) => !there.has(id)));
  } catch {
    // It only tidies up, so a pass does not fail over it.
    return new Set();
  }
}

/** What tells whether an item is still as it was. */
function asItIs(row: Row, intent: Row | undefined): Dismissed[string] {
  const run = intent?.attributes.runId;
  return {
    entry: row.version,
    // Swamp may leave the intent of a recorded move unsettled.
    ...(intent && run !== row.attributes.runId ? { run: String(run) } : {}),
  };
}

/** Items' records of this name, among those that begin with the prefix. */
async function recordsNamed(
  context: HealContext,
  name: string,
  prefix: string,
  more = "",
): Promise<Row[]> {
  // Other repositories may keep items of such a name in one datastore.
  const own = context.dataRepository?.namespace ?? "";
  const rows = await context.queryData!(
    `ns == ${
      JSON.stringify(own)
    } && modelType == "${ITEM}" && name == "${name}" && modelName.startsWith(${
      JSON.stringify(prefix)
    })${more}`,
  ) as Row[];
  return rows.filter(({ namespace }) => (namespace ?? "") === own);
}

const unsettled = async (context: HealContext, prefix: string) =>
  new Map(
    (await recordsNamed(
      context,
      INTENT,
      prefix,
      " && attributes.settled == false",
    )).map((intent) => [intent.modelId, intent]),
  );

/**
 * The present name of the behavior that a record is of. Undefined for one that
 * this checkout does not know: it was opened in another, or is gone.
 */
async function nameOf(
  context: HealContext,
  { modelId }: { modelId: string },
): Promise<string | undefined> {
  try {
    const found = await context.definitionRepository!.findById(ITEM, modelId);
    return found?.name;
  } catch (error) {
    // With the rights of whoever asked, swamp lets no method look up behaviors.
    throw new FactoryError(
      "not_allowed",
      `The healer cannot look up behaviors here (${
        (error as Error).message
      }). Run it in the repository, without the rights of a caller`,
    );
  }
}

/**
 * Asks one item's process, since they all have the same one. Answers why not
 * when that item cannot be asked, as when a run hangs on it.
 */
async function workingStates(
  context: HealContext,
  item: string,
  next: string,
): Promise<Working | string> {
  if (!context.runModel) {
    throw new Error("This swamp does not let a method call another behavior");
  }
  const answer = await context.runModel({
    definition: item,
    method: next,
    arguments: { after: "" },
  });
  if (!answer.ok) {
    return `"${item}" does not answer ${next}: ${
      withoutErrorCode(answer.error.message)
    }`;
  }
  const working = WorkingSchema.safeParse(
    answer.resources[0]?.attributes?.working,
  );
  if (working.success) return working.data;
  throw new FactoryError(
    "answer_invalid",
    `${next} does not say which states work, in "working". Copy it again from the factory README`,
  );
}

/** An item's own records: another may have had its name before. */
async function recordsOf(
  context: HealContext,
  item: string,
  { modelId }: { modelId: string },
): Promise<Row[]> {
  const records = await context.readModelData!(item) as Row[];
  return records.filter((record) => record.modelId === modelId);
}

/** The name it had when it was recorded. */
const nameThen = ({ modelName, modelId }: Row) => modelName ?? modelId;

/** Whether something should have moved the item on by now. */
function isDue(row: Row, working: Working, now: number): boolean {
  const found = working.find(({ state }) => state === row.attributes.state);
  if (!found) return false;
  const waited = now - began(row);
  return found.stage ||
    found.timers.some(({ after, maxLate }) =>
      waited >= milliseconds(after) &&
      (!maxLate || waited <= milliseconds(after) + milliseconds(maxLate))
    );
}

const done = (...dataHandles: Awaited<ReturnType<typeof save>>[]) => ({
  dataHandles,
});
const Turn = z.number().int().min(0).describe("The turn that look answered");

/**
 * Finds the items of a factory without a server that nothing moves on, for
 * `@swamp/factory/heal` to drive. It moves none and takes no claim itself: the
 * stage's `claim` decides whether anything is started.
 */
export const model = {
  type: "@swamp/factory/healer",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.30.1",
    description: "It has no settings, and nothing about it changes",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "look also tells of a state that swamp cannot read; there are no settings",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.3",
    description:
      "dismiss has the passes leave items that no checkout knows; there are no settings",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The id of a dismissed item is dropped once the item and its records are deleted; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: z.object({}).strict(),
  resources: {
    pass: {
      description: "The pass that runs, or the last one",
      schema: PassSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    tried: {
      description: "When each stuck item was last tried",
      schema: TriedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 2,
    },
    dismissed: {
      description: "The items that a pass leaves, and how each of them was",
      schema: DismissedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 2,
    },
    dismissal: {
      description: "Who had an item dismissed, and why",
      schema: DismissalSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    answer: {
      description: "What a method answers",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    look: {
      description:
        "Begin a pass: find the items that should have moved on by now, the one that was tried longest ago first. Drives nothing",
      arguments: z.object({
        prefix: z.string().regex(/^[a-z][a-z0-9-]*-$/).describe(
          "What the names of the factory's items begin with, such as acme-",
        ),
        next: z.string().regex(/^[a-z][a-z0-9_]*_next$/).describe(
          "The method of your process that says what comes next",
        ),
        quiet: z.number().int().min(0).default(20).describe(
          "For how many minutes an item has been in its state",
        ),
        most: z.number().int().min(1).max(100).default(10).describe(
          "How many items to drive",
        ),
        minutes: z.number().int().min(1).max(43_200).default(120).describe(
          "Longer than any one stage takes. After so long without a sign, a pass whose process nobody can see is over",
        ),
      }),
      execute: async (
        { prefix, next, quiet, most, minutes }: {
          prefix: string;
          next: string;
          quiet: number;
          most: number;
          minutes: number;
        },
        context: HealContext,
      ) => {
        const say = (turn: number, items: Due[], why: string) =>
          context.writeResource("answer", "look-main", { turn, items, why });
        const last = await passOf(context);
        const me = await thisProcess();
        if (
          last && !last.ended && Date.now() < Date.parse(last.until) &&
          await standing(last.process, me) !== "gone"
        ) {
          return done(
            await say(0, [], `Another pass is running since ${last.since}`),
          );
        }
        if (!context.queryData || !context.definitionRepository) {
          throw new Error("This swamp does not let a method look for items");
        }
        const now = Date.now();
        const [found, intentOf] = await Promise.all([
          recordsNamed(
            context,
            LIFECYCLE,
            prefix,
            ` && timestamp(createdAt) <= timestamp("${
              iso(now - quiet * MINUTE)
            }")`,
          ),
          unsettled(context, prefix),
        ]);
        const dismissed: Dismissed = {};
        const leftAlone = await dismissedBefore(context);
        // The pass sees none that moved a moment ago, so it asks for those.
        const gone = await deleted(
          context,
          Object.keys(leftAlone)
            .filter((id) => !found.some(({ modelId }) => modelId === id)),
        );
        for (const [modelId, was] of Object.entries(leftAlone)) {
          if (gone.has(modelId)) continue;
          const row = found.find((one) => one.modelId === modelId);
          const is = row && asItIs(row, intentOf.get(modelId));
          const isSame = !is || is.entry === was.entry && is.run === was.run;
          // One that moved a moment ago is not among them yet, and stays.
          if (isSame && !await nameOf(context, { modelId })) {
            dismissed[modelId] = was;
          }
        }
        const rows = found.filter(({ modelId }) => !dismissed[modelId]);
        let working: Working | undefined;
        let refusal: string | undefined;
        const strangers: string[] = [];
        for (const row of rows) {
          const name = await nameOf(context, row);
          if (!name) strangers.push(row.modelId);
          // One that was renamed to another prefix is not this factory's.
          if (!name?.startsWith(prefix)) continue;
          const answer = await workingStates(context, name, next);
          if (typeof answer !== "string") {
            working = answer;
            break;
          }
          refusal ??= answer;
        }
        if (!working && (refusal || strangers.length > 0)) {
          throw new FactoryError(
            "item_call_failed",
            refusal ??
              `This checkout knows none of the ${strangers.length} items that begin with "${prefix}". ${WHERE}${
                dismissal(context, strangers)
              }`,
          );
        }

        const lost: Pass["lost"] = [];
        const moving: string[] = [];
        const unknown: Row[] = [];
        const due: Row[] = [];
        for (const row of working ? rows : []) {
          const intent = intentOf.get(row.modelId);
          const move = lostMove(
            intent ? [row, intent] : [row],
            now,
          );
          if (move) {
            const item = await nameOf(context, row);
            if (!item) unknown.push(row);
            if (!item?.startsWith(prefix)) continue;
            // Read together this time, as it may have been recorded just now.
            const still = lostMove(await recordsOf(context, item, row), now);
            if (still?.underWay) moving.push(item);
            else if (still) lost.push({ item, repair: repairOf(item, still) });
          } else if (isDue(row, working!, now)) due.push(row);
        }

        const before = await triedBefore(context);
        const triedIn = ({ modelId, version }: Row) =>
          before[modelId]?.entry === version ? before[modelId] : undefined;
        // One key for all, so that new ones do not pass the others for ever.
        const key = (row: Row) => {
          const tried = triedIn(row);
          return tried ? Date.parse(tried.at) : began(row);
        };
        due.sort((a, b) => key(a) - key(b));
        const items: Due[] = [];
        let seen = 0;
        for (const row of due) {
          if (items.length === most) break;
          seen++;
          const item = await nameOf(context, row);
          if (!item) unknown.push(row);
          if (!item?.startsWith(prefix)) continue;
          items.push({
            id: row.modelId,
            item,
            state: String(row.attributes.state),
            entry: row.version,
          });
        }
        const kept = due.flatMap((row) => {
          const tried = triedIn(row);
          return tried ? [[row.modelId, tried] as const] : [];
        });
        await context.writeResource("tried", TRIED, {
          items: Object.fromEntries(kept),
        });
        await context.writeResource("dismissed", DISMISSED, {
          items: dismissed,
        });
        const turn = (last?.turn ?? 0) + 1;
        await save(context, {
          turn,
          since: iso(now),
          until: iso(now + minutes * MINUTE),
          minutes,
          ...(me ? { process: me } : {}),
          items,
          tried: [],
          failed: [],
          lost,
          moving,
          unknown: unknown.map(nameThen),
          unknownIds: unknown.map(({ modelId }) => modelId),
          dismissed: found.filter(({ modelId }) => dismissed[modelId])
            .map((row) => ({ id: row.modelId, item: nameThen(row) })),
          left: due.length - seen,
        });
        return done(await say(turn, items, `${items.length} items are due`));
      },
    },
    try: {
      description: "Say that this pass is about to drive an item",
      arguments: z.object({ turn: Turn, item: z.string() }),
      execute: async (
        { turn, item }: { turn: number; item: string },
        context: HealContext,
      ) => {
        const say = (go: boolean, why: string) =>
          context.writeResource("answer", "try-main", { go, why });
        const pass = await current(context, turn);
        const found = pass?.items.find((due) => due.item === item);
        if (!pass || !found) {
          return done(await say(false, "Another pass has taken over"));
        }
        const now = Date.now();
        await context.writeResource("tried", TRIED, {
          items: {
            ...await triedBefore(context),
            [found.id]: { entry: found.entry, at: iso(now) },
          },
        });
        await save(context, {
          ...pass,
          until: iso(now + pass.minutes * MINUTE),
          tried: [...pass.tried, item],
        });
        return done(await say(true, "This pass drives it"));
      },
    },
    failed: {
      description: "Say that the drive of an item failed",
      arguments: z.object({
        turn: Turn,
        item: z.string(),
        run: z.string().describe("The run to look at"),
      }),
      execute: async (
        { turn, item, run }: { turn: number; item: string; run: string },
        context: HealContext,
      ) => {
        const pass = await current(context, turn);
        if (!pass) return done();
        return done(
          await save(context, {
            ...pass,
            failed: [...pass.failed, { item, run }],
          }),
        );
      },
    },
    report: {
      description: "End the pass, and answer what became of its items",
      arguments: z.object({ turn: Turn }),
      execute: async ({ turn }: { turn: number }, context: HealContext) => {
        const pass = await current(context, turn);
        if (!pass) {
          // Under another name, to leave what the other pass reported.
          return done(
            await context.writeResource("answer", "report-none", {
              ok: turn === 0,
              why: turn === 0
                ? "Another pass is running, so this one drove nothing"
                : "Another pass took over from this one. Set minutes higher than your longest stage takes",
            }),
          );
        }
        const moved: string[] = [];
        const still: string[] = [];
        const missed: string[] = [];
        const failed: Pass["failed"] = [];
        for (const { id, item, entry } of pass.items) {
          const record = (await recordsOf(context, item, { modelId: id }))
            .find(({ name }) => name === LIFECYCLE);
          const failure = pass.failed.find((one) => one.item === item);
          // Also when its drive failed because somebody else moved it.
          if (record?.version !== entry) moved.push(item);
          else if (!pass.tried.includes(item)) missed.push(item);
          else if (failure) failed.push(failure);
          else still.push(item);
        }
        await save(context, { ...pass, ended: iso(Date.now()) });
        const { tried, lost, moving, unknown, dismissed, left } = pass;
        const why = [
          ...failed.map(({ item, run }) =>
            `The drive of "${item}" failed: swamp workflow history get ${run}`
          ),
          ...missed.map((item) =>
            `"${item}" was due and could not be tried: see the run of this pass`
          ),
          ...lost.map(({ repair }) => repair),
          // Some beside known ones may be old, and no reason to fail each time.
          ...(unknown.length > 0 && pass.items.length === 0
            ? [
              `This checkout knows none of the items that are due: ${
                unknown.join(", ")
              }. ${WHERE}${dismissal(context, pass.unknownIds)}`,
            ]
            : []),
        ].join("\n");
        const ok = why === "";
        return done(
          await context.writeResource("answer", "report-main", {
            ...{ ok, why, tried, moved, still, failed, missed, lost },
            ...{ moving, unknown, dismissed, left },
          }),
        );
      },
    },
    dismiss: {
      description:
        "Have the passes leave items that this checkout does not know, until they move or it knows them",
      arguments: z.object({
        items: z.array(ItemId).min(1).max(AT_ONCE).describe(
          "The ids of the items, as the failed pass said them",
        ),
        reason: z.string().trim().min(1),
        by: BySchema.optional(),
      }),
      execute: async (
        { items, reason, by }: { items: string[]; reason: string; by?: By },
        context: HealContext,
      ) => {
        if (!context.queryData || !context.definitionRepository) {
          throw new Error("This swamp does not let a method look for items");
        }
        const healer = context.definition.name;
        if (!HEALER.test(healer)) {
          throw new FactoryError(
            "not_allowed",
            `"${healer}" is not named as heal names a healer, such as healer-acme, so nobody can tell whose items it is for`,
          );
        }
        const attribution = attributionFrom(context, by);
        const known: string[] = [];
        for (const modelId of items) {
          const name = await nameOf(context, { modelId });
          if (name) known.push(`"${name}" (${modelId})`);
        }
        if (known.length > 0) {
          throw new FactoryError(
            "not_allowed",
            `This checkout knows ${
              known.join(", ")
            }, so a pass can drive it. Only items that it does not know can be dismissed`,
          );
        }
        // As `heal` names it, so that nothing is dismissed that it never sees.
        const prefix = `${healer.slice("healer-".length)}-`;
        const [rows, intentOf] = await Promise.all([
          recordsNamed(context, LIFECYCLE, prefix),
          unsettled(context, prefix),
        ]);
        const rowOf = new Map(rows.map((row) => [row.modelId, row]));
        const none = items.filter((id) => !rowOf.has(id));
        if (none.length > 0) {
          throw new FactoryError(
            "not_allowed",
            `There is no item that begins with "${prefix}" and has the id ${
              none.join(", ")
            }`,
          );
        }
        const dismissed = await dismissedBefore(context);
        const at = iso(Date.now());
        const handles = [];
        // Before it counts, so that none is ever left without a reason.
        for (const id of new Set(items)) {
          const row = rowOf.get(id)!;
          dismissed[id] = asItIs(row, intentOf.get(id));
          handles.push(
            await context.writeResource("dismissal", `dismissal-${id}`, {
              ...{ id, item: nameThen(row) },
              ...{ state: String(row.attributes.state), reason, at },
              ...attribution,
            }),
          );
        }
        return done(
          ...handles,
          await context.writeResource("dismissed", DISMISSED, {
            items: dismissed,
          }),
        );
      },
    },
    alarm: {
      description: "Fail with what the last report says a person should see",
      arguments: z.object({ why: z.string() }),
      execute: ({ why }: { why: string }) =>
        Promise.reject(new Error(`A person should look:\n${why}`)),
    },
  },
};
