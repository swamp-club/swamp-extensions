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
// Rebinding a work item to another tracker (DESIGN.md, "Rebinding"): the
// adopt round, the work item's rebind method, publish on both instances,
// claim on both tickets and the status lag, on two in-memory trackers, one
// of each kind, in the fake swamp.
// ---------------------------------------------------------------------------

import { assert, assertEquals, assertRejects } from "@std/assert";
import {
  describeStatus,
  type FakeSwamp,
  fakeSwamp,
  startWorkItem,
  systemEnv,
  testEnv,
} from "../_lib/engine/tracker_testing.ts";
import {
  TRACKED_ITEM,
  trackedDefinition,
  trackedItem,
} from "../_lib/tracker/core/test_support.ts";
import {
  type TrackerAdapter,
  TrackerError,
  type TrackerIssue,
} from "../_lib/tracker/core/adapter.ts";
import type { TrackerContext } from "../_lib/tracker/core/tracker_methods.ts";
import { trackerModelMethods } from "../_lib/tracker/core/tracker_model.ts";
import { RoundRecordSchema } from "../_lib/tracker/core/round_method.ts";
import type { TicketClaim } from "../_lib/tracker/core/claim.ts";

const OLD = "board";
const NEW = "lin";
const NOW = new Date("2026-11-12T00:00:00Z");
const STATUSES = { in_progress: "Doing", in_review: "Review", shipped: "Done" };

/** An in-memory tracker of a kind: its tickets, and every write it took. */
function memoryTracker(kind: "builtin" | "linear", ids: string[]) {
  const writes: string[] = [];
  const tickets = new Map<string, TrackerIssue>(
    ids.map((id) => [id, {
      id,
      display: id.toUpperCase(),
      title: `Ticket ${id}`,
      status: { id: "todo", name: "Todo" },
      relations: [],
    }]),
  );
  const find = (ref: string) =>
    [...tickets.values()].find((t) => t.id === ref || t.display === ref);
  const adapter: TrackerAdapter = {
    tracker: kind,
    origin: "snapshot",
    capabilities: {},
    create: () => Promise.reject(new Error("not used")),
    fetchIssue: (ref) => {
      const found = find(ref);
      return found === undefined
        ? Promise.reject(new TrackerError("not_found", kind, ref))
        : Promise.resolve(structuredClone(found));
    },
    comment: (id, body) => {
      writes.push(`comment ${id}: ${body.split("\n")[0]}`);
      return Promise.resolve({ id: `c${writes.length}` });
    },
    setStatus: (id, name) => {
      const ticket = tickets.get(id)!;
      const changed = ticket.status.name !== name;
      ticket.status = { id: name, name };
      if (changed) writes.push(`status ${id}: ${name}`);
      return Promise.resolve({ changed, status: { id: name, name } });
    },
    relate: () => Promise.reject(new Error("not used")),
    unrelate: () => Promise.reject(new Error("not used")),
  };
  const methods = trackerModelMethods({
    tracker: kind,
    adapter: () => adapter,
    statuses: () => STATUSES,
    now: () => NOW,
  });
  return { writes, methods, tickets };
}

type Tracker = ReturnType<typeof memoryTracker>;

type Method = {
  arguments: { parse(v: unknown): unknown };
  execute: (args: never, ctx: TrackerContext) => Promise<unknown>;
};

const call = async (
  method: Method,
  ctx: TrackerContext,
  input: Record<string, unknown>,
) => await method.execute(method.arguments.parse(input) as never, ctx);

let runs = 0;

/** A shipped workflow's calls on one tracker instance, by hand. */
async function byWorkflow(
  swamp: FakeSwamp,
  instance: string,
  tracker: Tracker,
  args: Record<string, unknown>,
) {
  const run = `run-${++runs}`;
  const all = { ...args, run };
  const record = `round-${String(args.kind)}-${run}`;
  for (let n = 0; n < 20; n++) {
    await call(tracker.methods.round, swamp.context(instance), all);
    const state = RoundRecordSchema.parse(
      swamp.resources.get(instance)?.get(record)?.at(-1),
    );
    if (state.done) break;
    for (const op of [...state.ops, ...state.reads]) {
      const prev = swamp.resources.get(op.tracker)?.get(op.prev)?.at(-1);
      if (op.prev !== "" && prev?.ok !== true) break;
      await call(tracker.methods.operate, swamp.context(op.tracker), {
        operation: op.operation,
        request: op.request,
        answer: op.answer,
        run,
      });
    }
  }
  await call(tracker.methods.round, swamp.context(instance), {
    ...all,
    check: true,
  });
}

/** The ticket index record of a ticket on an instance. */
function indexOf(swamp: FakeSwamp, instance: string, id: string) {
  return swamp.resources.get(instance)?.get(`ticket-${id}`)?.at(-1) as
    | TicketClaim
    | undefined;
}

/** The last summary a round's body logged: not the check's "is done". */
function lastSummary(swamp: FakeSwamp): string {
  return String(
    swamp.logs.findLast((l) =>
      l.props?.summary !== undefined &&
      !String(l.props.summary).endsWith(" is done")
    )?.props?.summary,
  );
}

/** A work item at work on the old tracker's ticket ops-1, published there,
 * and the factory moved to the new tracker, as a team does before
 * rebinding its work in flight. */
async function inFlight() {
  const swamp = fakeSwamp();
  const old = memoryTracker("builtin", ["ops-1", "ops-2"]);
  const now = memoryTracker("linear", ["u-9", "u-10"]);
  const item = await trackedItem(
    swamp,
    { builtin: "ops-1", "builtin.display": "OPS-1" },
    trackedDefinition(),
    { tracker: OLD },
  );
  // The old ticket's index names the work item, as claim leaves it.
  await swamp.context(OLD).writeResource?.(
    "ticket",
    "ticket-ops-1",
    {
      tracker: "builtin",
      issue: "ops-1",
      display: "OPS-1",
      key: TRACKED_ITEM,
      factory: "tracked-factory",
      claimedAt: NOW.toISOString(),
      previous: [],
    } satisfies TicketClaim,
  );
  await byWorkflow(swamp, OLD, old, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  swamp.factory(
    "tracked-factory",
    { ...trackedDefinition(), tracker: { kind: "linear" } },
    { tracker: NEW },
  );
  return { swamp, old, now, item };
}

const adopt = (
  swamp: FakeSwamp,
  now: Tracker,
  issue = "U-9",
  workItem = TRACKED_ITEM,
) => byWorkflow(swamp, NEW, now, { kind: "adopt", workItem, issue });

const NEW_REFS = { linear: "u-9", "linear.display": "U-9" };

Deno.test("rebind: adopt, rebind and publish both instances: the old ticket gets a note naming the new, the new one a note naming the old and the work from there", async () => {
  const { swamp, old, now, item } = await inFlight();
  assertEquals(old.writes, [
    "comment ops-1: **tracked-abcdefgh** started in factory `tracked-factory`, at stage **write**.",
    "status ops-1: Doing",
  ]);
  await adopt(swamp, now);
  const adopted = indexOf(swamp, NEW, "u-9");
  assertEquals([adopted?.key, adopted?.adopting], [TRACKED_ITEM, true]);
  assertEquals(
    swamp.resources.get(NEW)?.get(`rebind-${TRACKED_ITEM}`)?.at(-1)?.from,
    OLD,
  );
  assertEquals(now.writes, [], "adopt writes nothing to the ticket");

  await item.rebind(NEW, NEW_REFS);
  await item.advance("submit");

  // The old instance: its note, its status only up to the stage at the
  // rebind, and nothing after.
  await byWorkflow(swamp, OLD, old, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  assertEquals(old.writes.slice(2), [
    "comment ops-1: **tracked-abcdefgh** moved to tracker `lin` (U-9); its updates continue there.",
  ]);
  // The new instance: where the work came from, the work since, and the
  // current stage's status.
  await byWorkflow(swamp, NEW, now, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  assertEquals(now.writes, [
    "comment u-9: **tracked-abcdefgh** continued here from tracker `board` (OPS-1), at stage **write**.",
    "comment u-9: **tracked-abcdefgh** entered **review** (cycle 1) by `submit`.",
    "comment u-9: **tracked-abcdefgh** is waiting on a person in **review**:",
    "status u-9: Review",
  ]);
  // The index follows: the new ticket's record names the work item, with
  // the adopting mark dropped; the old one still names it, as moved.
  const settled = indexOf(swamp, NEW, "u-9");
  assertEquals([settled?.key, settled?.adopting], [TRACKED_ITEM, undefined]);
  // Publishing again writes nothing on either.
  const counts = [old.writes.length, now.writes.length];
  await byWorkflow(swamp, OLD, old, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  await byWorkflow(swamp, NEW, now, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  assertEquals([old.writes.length, now.writes.length], counts);
  // One work item throughout.
  const keys = [...swamp.resources.keys()].filter((k) =>
    swamp.resources.get(k)?.has("run")
  );
  assertEquals(keys, [TRACKED_ITEM]);
});

Deno.test("rebind: claim on the old ticket finds the work item moved, and on the new one finds it at work", async () => {
  const { swamp, old, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  await byWorkflow(swamp, OLD, old, {
    kind: "claim",
    issue: "ops-1",
    dryRun: true,
  });
  assert(lastSummary(swamp).includes("has no work item"), lastSummary(swamp));
  assert(lastSummary(swamp).includes("finished or moved"), lastSummary(swamp));
  await byWorkflow(swamp, NEW, now, { kind: "claim", issue: "u-9" });
  assert(
    lastSummary(swamp).includes(`already started: '${TRACKED_ITEM}'`),
    lastSummary(swamp),
  );
});

Deno.test("rebind: between adopt and rebind, a claim of the new ticket is refused naming the rebind, and once the work item finishes the ticket is free", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  const pending = await assertRejects(() =>
    byWorkflow(swamp, NEW, now, {
      kind: "claim",
      issue: "u-9",
      factory: "tracked-factory",
    })
  );
  assert(
    (pending as Error).message.includes(
      `being rebound here from tracker '${OLD}'`,
    ),
    (pending as Error).message,
  );
  assertEquals(indexOf(swamp, NEW, "u-9")?.key, TRACKED_ITEM);
  // The rebind never lands, and the work item finishes where it is.
  await item.advance("submit");
  await item.approve("ship-approval");
  await item.advance("ship");
  await byWorkflow(swamp, NEW, now, {
    kind: "claim",
    issue: "u-9",
    factory: "tracked-factory",
  });
  const claimed = indexOf(swamp, NEW, "u-9");
  assert(claimed?.key !== TRACKED_ITEM, "a new work item takes the ticket");
  assertEquals(claimed?.previous, [TRACKED_ITEM]);
  assertEquals(claimed?.adopting, undefined);
});

Deno.test("rebind: a ticket adopted for a rebind that went to another ticket is free again", async () => {
  const { swamp, now, item } = await inFlight();
  // Adopted for U-9, but the rebind lands on U-10 instead.
  await adopt(swamp, now);
  await adopt(swamp, now, "U-10");
  await item.rebind(NEW, { linear: "u-10", "linear.display": "U-10" });
  await byWorkflow(swamp, NEW, now, {
    kind: "claim",
    issue: "u-9",
    factory: "tracked-factory",
  });
  const claimed = indexOf(swamp, NEW, "u-9");
  assert(claimed?.key !== TRACKED_ITEM, "a new work item takes U-9");
  assertEquals(claimed?.previous, [TRACKED_ITEM]);
});

Deno.test("rebind: a work item rebound away and back onto another ticket no longer holds its first one", async () => {
  const { swamp, old, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  // The team moves back, and the work lands on another built-in ticket.
  swamp.factory("tracked-factory", trackedDefinition(), { tracker: OLD });
  await byWorkflow(swamp, OLD, old, {
    kind: "adopt",
    workItem: TRACKED_ITEM,
    issue: "OPS-2",
  });
  await item.rebind(OLD, { builtin: "ops-2", "builtin.display": "OPS-2" });
  await byWorkflow(swamp, OLD, old, {
    kind: "claim",
    issue: "ops-1",
    dryRun: true,
  });
  assert(lastSummary(swamp).includes("has no work item"), lastSummary(swamp));
  await byWorkflow(swamp, OLD, old, { kind: "claim", issue: "ops-2" });
  assert(
    lastSummary(swamp).includes(`already started: '${TRACKED_ITEM}'`),
    lastSummary(swamp),
  );
});

Deno.test("rebind: a ticket adopted for a rebind that went to a third tracker is free again", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  // The team picks another Linear workspace after all, and the work goes
  // there instead.
  const third = memoryTracker("linear", ["w-1"]);
  swamp.factory(
    "tracked-factory",
    { ...trackedDefinition(), tracker: { kind: "linear" } },
    { tracker: "third" },
  );
  await byWorkflow(swamp, "third", third, {
    kind: "adopt",
    workItem: TRACKED_ITEM,
    issue: "W-1",
  });
  await item.rebind("third", { linear: "w-1", "linear.display": "W-1" });
  await byWorkflow(swamp, NEW, now, {
    kind: "claim",
    issue: "u-9",
    factory: "tracked-factory",
  });
  const claimed = indexOf(swamp, NEW, "u-9");
  assert(claimed?.key !== TRACKED_ITEM, "a new work item takes U-9");
  assertEquals(claimed?.previous, [TRACKED_ITEM]);
});

Deno.test("rebind: between two instances of one kind sharing ticket ids, the old ticket can be adopted by another work item", async () => {
  const swamp = fakeSwamp();
  const boardA = memoryTracker("builtin", ["ops-1"]);
  const boardB = memoryTracker("builtin", ["ops-1"]);
  const item = await trackedItem(
    swamp,
    { builtin: "ops-1" },
    trackedDefinition(),
    { tracker: "board-a" },
  );
  await swamp.context("board-a").writeResource?.(
    "ticket",
    "ticket-ops-1",
    {
      tracker: "builtin",
      issue: "ops-1",
      display: "OPS-1",
      key: TRACKED_ITEM,
      factory: "tracked-factory",
      claimedAt: NOW.toISOString(),
      previous: [],
    } satisfies TicketClaim,
  );
  // The work item moves to board B's own ops-1: the same id, elsewhere.
  swamp.factory("tracked-factory", trackedDefinition(), { tracker: "board-b" });
  await byWorkflow(swamp, "board-b", boardB, {
    kind: "adopt",
    workItem: TRACKED_ITEM,
    issue: "ops-1",
  });
  await item.rebind("board-b", { builtin: "ops-1" });
  // Another work item, at work on board B, is moved to board A's ops-1.
  swamp.factory("other-factory", trackedDefinition(), { tracker: "board-b" });
  await startWorkItem(
    swamp.context("other-item"),
    { factory: "other-factory", externalRefs: { builtin: "ops-2" } },
    testEnv(),
  );
  await byWorkflow(swamp, "board-a", boardA, {
    kind: "adopt",
    workItem: "other-item",
    issue: "ops-1",
  });
  const record = indexOf(swamp, "board-a", "ops-1");
  assertEquals([record?.key, record?.previous], ["other-item", [TRACKED_ITEM]]);
});

Deno.test("rebind: an old ticket marked a duplicate still gets its note naming where the work went", async () => {
  const { swamp, old, now, item } = await inFlight();
  old.tickets.get("ops-1")!.relations = [{
    type: "duplicate_of",
    direction: "outgoing",
    issue: "ops-2",
    display: "OPS-2",
  }];
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  await byWorkflow(swamp, OLD, old, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  assertEquals(
    old.writes.at(-1),
    "comment ops-1: **tracked-abcdefgh** moved to tracker `lin` (U-9); its updates continue there.",
  );
});

Deno.test("rebind: the work item's rebind run again after it landed writes nothing", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  const length = () =>
    (swamp.resources.get(TRACKED_ITEM)?.get("run")?.at(-1)
      ?.journal as unknown[]).length;
  const before = length();
  await item.rebind(NEW, NEW_REFS);
  assertEquals(length(), before);
  assert(
    lastSummary(swamp).includes("nothing was written"),
    lastSummary(swamp),
  );
  // Other refs on the same tracker are a retarget's, not a rebind's.
  const other = await assertRejects(() => item.rebind(NEW, { linear: "u-10" }));
  assert((other as Error).message.includes("retarget moves it"));
});

Deno.test("rebind: a work item rebound once before keeps a later adoption under way until that rebind lands", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  // A second move, to a third tracker: adopted there, not rebound yet. The
  // earlier rebind does not count against this adoption.
  const third = memoryTracker("linear", ["w-1"]);
  swamp.factory(
    "tracked-factory",
    { ...trackedDefinition(), tracker: { kind: "linear" } },
    { tracker: "third" },
  );
  await byWorkflow(swamp, "third", third, {
    kind: "adopt",
    workItem: TRACKED_ITEM,
    issue: "W-1",
  });
  const pending = await assertRejects(() =>
    byWorkflow(swamp, "third", third, {
      kind: "claim",
      issue: "w-1",
      factory: "tracked-factory",
    })
  );
  assert(
    (pending as Error).message.includes(
      `being rebound here from tracker '${NEW}'`,
    ),
    (pending as Error).message,
  );
});

Deno.test("rebind: adopt refuses a ticket another work item is at, and a finished work item, and writes nothing", async () => {
  const { swamp, now, item } = await inFlight();
  await swamp.context(NEW).writeResource?.(
    "ticket",
    "ticket-u-10",
    {
      tracker: "linear",
      issue: "u-10",
      display: "U-10",
      key: "someone-else",
      factory: "tracked-factory",
      claimedAt: NOW.toISOString(),
      previous: [],
    } satisfies TicketClaim,
  );
  const taken = await assertRejects(() => adopt(swamp, now, "U-10"));
  assert(
    (taken as Error).message.includes(
      "which already has work item " +
        "'someone-else' (reserved)",
    ),
    (taken as Error).message,
  );
  assertEquals(swamp.resources.get(NEW)?.has(`rebind-${TRACKED_ITEM}`), false);
  await item.advance("submit");
  await item.approve("ship-approval");
  await item.advance("ship");
  const finished = await assertRejects(() => adopt(swamp, now));
  assert(
    (finished as Error).message.includes("only a work item at work"),
    (finished as Error).message,
  );
  assertEquals(indexOf(swamp, NEW, "u-9"), undefined);
});

Deno.test("rebind: a ticket adopted for one work item's rebind is refused to another's", async () => {
  const { swamp, now } = await inFlight();
  // A second work item at work on the old tracker.
  swamp.factory("other-factory", trackedDefinition(), { tracker: OLD });
  await startWorkItem(
    swamp.context("other-item"),
    { factory: "other-factory", externalRefs: { builtin: "ops-2" } },
    testEnv(),
  );
  await adopt(swamp, now);
  const error = await assertRejects(() =>
    adopt(swamp, now, "U-9", "other-item")
  );
  assert(
    (error as Error).message.includes(
      `cannot be rebound to U-9 (u-9), which already has work item ` +
        `'${TRACKED_ITEM}' (being rebound there)`,
    ),
    (error as Error).message,
  );
  assertEquals(indexOf(swamp, NEW, "u-9")?.key, TRACKED_ITEM);
});

Deno.test("rebind: adopt again after the rebind changes nothing; adopt of another ticket on the bound tracker is refused", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  const versions = () =>
    ["ticket-u-9", `rebind-${TRACKED_ITEM}`].map((name) =>
      swamp.resources.get(NEW)?.get(name)?.length
    );
  const before = versions();
  await adopt(swamp, now);
  assert(lastSummary(swamp).includes("already reports to U-9"));
  assertEquals(versions(), before, "neither the index nor the record moved");
  const other = await assertRejects(() => adopt(swamp, now, "U-10"));
  assert((other as Error).message.includes("retarget moves it"));
});

Deno.test("rebind: the work item's rebind is refused unless the factory is bound to the named tracker, and that tracker is of the definition's kind", async () => {
  const { swamp, item } = await inFlight();
  const elsewhere = await assertRejects(() => item.rebind("other", NEW_REFS));
  assert(
    (elsewhere as Error).message.includes(
      `factory 'tracked-factory' is bound to tracker '${NEW}', not 'other'`,
    ),
    (elsewhere as Error).message,
  );
  // The factory names a tracker of another type than its definition's kind.
  swamp.definitions.set(NEW, {
    globalArguments: {},
    type: "@swamp/stagecraft/swamp-club",
  });
  const wrongType = await assertRejects(() => item.rebind(NEW, NEW_REFS));
  assert(
    (wrongType as Error).message.includes(
      `its tracker '${NEW}' is a @swamp/stagecraft/swamp-club`,
    ),
    (wrongType as Error).message,
  );
  const run = swamp.resources.get(TRACKED_ITEM)?.get("run")?.at(-1);
  assertEquals(run?.tracker, { instance: OLD, kind: "builtin" });
});

Deno.test("rebind: publish is refused on an instance the work item never reported to", async () => {
  const { swamp, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  const stranger = memoryTracker("linear", ["u-9"]);
  const error = await assertRejects(() =>
    byWorkflow(swamp, "stranger", stranger, {
      kind: "publish",
      workItem: TRACKED_ITEM,
    })
  );
  assert(
    (error as Error).message.includes(
      `reports to tracker '${NEW}', not 'stranger'`,
    ),
    (error as Error).message,
  );
});

Deno.test("rebind: status counts the new tracker from the rebind, and the old one until it has its note", async () => {
  const { swamp, old, now, item } = await inFlight();
  await adopt(swamp, now);
  await item.rebind(NEW, NEW_REFS);
  const status = async () =>
    (await describeStatus(swamp.context(TRACKED_ITEM), systemEnv)).tracker;
  const first = await status();
  // Nothing after the rebind yet, but each ticket owes the rebind's note.
  assertEquals([first.instance, first.behind], [NEW, 1]);
  assertEquals(first.previous?.map((p) => [p.instance, p.behind]), [[OLD, 1]]);
  // The advance and the person it waits on: two events.
  await item.advance("submit");
  const second = await status();
  assertEquals(second.behind, 3);
  await byWorkflow(swamp, OLD, old, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  await byWorkflow(swamp, NEW, now, {
    kind: "publish",
    workItem: TRACKED_ITEM,
  });
  const caught = await status();
  assertEquals([caught.behind, caught.previous], [0, undefined]);
});
