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
  ItemContext,
  ReadContext,
  RecordsContext,
  WriteContext,
} from "./_lib/factory/context.ts";
import { FactoryError, withoutErrorCode } from "./_lib/factory/errors.ts";
import { HolderSchema, standing, thisProcess } from "./_lib/holder.ts";
import { INTENT, LIFECYCLE, lostMove, repairOf } from "./_lib/moves.ts";

const ITEM = "@swamp/factory/item";
const PASS = "pass-main";
const TRIED = "tried-main";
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
  extends ItemContext, ReadContext, RecordsContext, WriteContext {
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

/**
 * The present name of the behavior that a record is of. Undefined for one that
 * this checkout does not know: it was opened in another, or is gone.
 */
async function nameOf(
  context: HealContext,
  { modelId }: Row,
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
  version: "2026.12.30.2",
  upgrades: [{
    toVersion: "2026.12.30.1",
    description: "It has no settings, and nothing about it changes",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "look also tells of a state that swamp cannot read; there are no settings",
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
        // Other repositories may keep items of such a name in one datastore.
        const own = context.dataRepository?.namespace ?? "";
        const query = async (name: string, more = "") =>
          (await context.queryData!(
            `ns == ${
              JSON.stringify(own)
            } && modelType == "${ITEM}" && name == "${name}" && modelName.startsWith("${prefix}")${more}`,
          ) as Row[]).filter(({ namespace }) => (namespace ?? "") === own);
        const [rows, intents] = await Promise.all([
          query(
            LIFECYCLE,
            ` && timestamp(createdAt) <= timestamp("${
              iso(now - quiet * MINUTE)
            }")`,
          ),
          query(INTENT, " && attributes.settled == false"),
        ]);
        const intentOf = new Map(intents.map((it) => [it.modelId, it]));
        const named = async (row: Row) => {
          const name = await nameOf(context, row);
          return name?.startsWith(prefix) ? name : undefined;
        };
        let working: Working | undefined;
        let refusal: string | undefined;
        for (const row of rows) {
          const name = await named(row);
          if (!name) continue;
          const answer = await workingStates(context, name, next);
          if (typeof answer !== "string") {
            working = answer;
            break;
          }
          refusal ??= answer;
        }
        if (rows.length > 0 && !working) {
          throw new FactoryError(
            "item_call_failed",
            refusal ??
              `This checkout knows none of the ${rows.length} items that begin with "${prefix}". ${WHERE}`,
          );
        }

        const lost: Pass["lost"] = [];
        const moving: string[] = [];
        const unknown: string[] = [];
        const due: Row[] = [];
        for (const row of working ? rows : []) {
          const intent = intentOf.get(row.modelId);
          const move = lostMove(
            intent ? [row, intent] : [row],
            now,
          );
          if (move) {
            const item = await nameOf(context, row);
            if (!item) unknown.push(row.modelName ?? row.modelId);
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
          if (!item) unknown.push(row.modelName ?? row.modelId);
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
          unknown,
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
        const { tried, lost, moving, unknown, left } = pass;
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
              }. ${WHERE}`,
            ]
            : []),
        ].join("\n");
        const ok = why === "";
        return done(
          await context.writeResource("answer", "report-main", {
            ...{ ok, why, tried, moved, still, failed, missed, lost },
            ...{ moving, unknown, left },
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
