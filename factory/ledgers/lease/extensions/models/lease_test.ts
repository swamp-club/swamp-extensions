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

import { assertEquals, assertStringIncludes } from "@std/assert";
import {
  assertResourceConformance,
  codeOf,
  later,
} from "../../../../_shared/testing/resource_conformance.ts";
import {
  ENTERED,
  idOf,
  inState,
  LedgerHost,
} from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { type Holder, standing, startOf, thisProcess } from "./_lib/holder.ts";
import type { DataRecord } from "./_lib/factory/context.ts";
import { model } from "./lease.ts";

const NAME = "lease-acme-42";

async function setUp(settings: Record<string, unknown> = {}, name = NAME) {
  const item = new RealItem("wi-1", { leases: [NAME] });
  const subject = await item.advance("plan", "v1");
  const host = new LedgerHost(model, name, settings, item);
  const call = (method: string, args: Record<string, unknown> = {}) =>
    host.run({ method, arguments: args });
  return {
    item,
    host,
    call,
    subject,
    acquire: (args: Record<string, unknown> = {}) =>
      call("acquire", { subject, ...args }),
    last: () => host.data.get("lease-main") as Record<string, unknown>,
  };
}

Deno.test("lease: conforms, with the real item", () =>
  assertResourceConformance({
    model,
    name: NAME,
    settings: { breakWhen: "true", term: 5 },
    minutes: 5,
    stricterSettings: { breakWhen: "false" },
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      { settings: { breakWhen: "nobody" }, code: "rule_invalid" },
      { settings: { term: 20, maxHold: 10 }, code: "settings_invalid" },
      { settings: { workspace: { path: "work/x" } }, code: "settings_invalid" },
    ],
    item: (id) => new RealItem(id, { leases: [NAME] }),
  }));

Deno.test("lease: is named after what it is for", async () => {
  for (const name of ["acme-42", "lease-", "lease-Acme", "lease-a_b"]) {
    const { call, acquire, host } = await setUp({}, name);
    assertEquals(await codeOf(acquire()), "note_name_invalid", name);
    assertEquals(
      await codeOf(call("open", { settings: {} })),
      "note_name_invalid",
      name,
    );
    assertEquals(host.data.size, 0);
  }
});

Deno.test("lease: a workspace has one name, and is never looked at", async () => {
  const allows = async (workspace: Record<string, unknown>) => {
    const { call } = await setUp();
    return await codeOf(call("open", { settings: { workspace } }));
  };
  for (
    const workspace of [
      { path: "work/acme-42" },
      { path: "acme-42" },
      { path: "/srv/work/acme-42", worker: "builder-1" },
    ]
  ) assertEquals(await allows(workspace), undefined, workspace.path);
  for (
    const workspace of [
      { path: "work/acme-43" },
      { path: "work/acme-42/" },
      { path: "work/./acme-42" },
      { path: "../acme-42" },
      { path: "work//acme-42" },
      { path: "work\\..\\other/acme-42" },
      { path: "/" },
      { path: "work/acme-42", worker: "builder-1" },
    ]
  ) assertEquals(await allows(workspace), "settings_invalid", workspace.path);
});

Deno.test("lease: its answer has the turn and the workspace it was leased with", async () => {
  const workspace = { path: "/srv/acme-42", worker: "builder-1" };
  const { call, acquire, last, subject } = await setUp({ workspace });
  await acquire({ by: { kind: "agent", id: "claude" } });
  assertEquals(
    [last().turn, last().workspace, last().item, last().by],
    [1, workspace, "wi-1", { kind: "agent", id: "claude" }],
  );
  await call("repin", { settings: {} });
  await call("renew", { subject, turn: 1 });
  assertEquals(last().workspace, workspace);
});

Deno.test("lease: nobody keeps it longer than maxHold", async () => {
  const { call, acquire, last, subject } = await setUp({
    term: 10,
    maxHold: 15,
  });
  await acquire();
  const since = Date.parse(String(last().since));
  const mine = { subject, turn: 1 };
  await later(9, () => call("renew", mine));
  assertEquals(Date.parse(String(last().until)) - since, 15 * 60_000);
  await later(16, async () => {
    assertEquals(await codeOf(call("renew", mine)), "lease_too_long");
    await acquire();
    assertEquals(last().turn, 2);
  });
});

Deno.test("lease: nobody breaks it until a rule says who", async () => {
  const { call, acquire, host } = await setUp();
  await acquire();
  const before = JSON.stringify([...host.data]);
  assertEquals(await codeOf(call("break", { reason: "x" })), "not_allowed");
  assertEquals(JSON.stringify([...host.data]), before);
});

Deno.test("lease: who breakWhen names breaks it, with a reason", async () => {
  const { call, acquire, item, last, subject } = await setUp({
    breakWhen: 'actor.initiatedBy in ["user:tester"] && actor.kind != "agent"',
  });
  assertEquals(await codeOf(call("break", { reason: "x" })), "lease_lost");
  await acquire();
  // It has run out, so there is nobody to take it from.
  await later(11, async () => {
    assertEquals(await codeOf(call("break", { reason: "x" })), "lease_lost");
  });
  const agent = { kind: "agent", id: "claude" };
  assertEquals(
    await codeOf(call("break", { reason: "mine", by: agent })),
    "not_allowed",
  );
  await call("break", { reason: "The worker hangs" });
  const { cause, reason } = last().ended as Record<string, unknown>;
  assertEquals([cause, reason], ["broken", "The worker hangs"]);
  const note = item.noteOf(NAME, "plan")?.summary as {
    held: boolean;
    ended: { cause: string };
  };
  assertEquals([note.held, note.ended.cause], [false, "broken"]);
  assertEquals(await codeOf(call("renew", { subject, turn: 1 })), "lease_lost");
});

Deno.test("lease: breakWhen can read who holds it", async () => {
  const { call, acquire } = await setUp({
    breakWhen: 'holder.item == "wi-2" || actor.initiatedBy == "user:sam"',
  });
  await acquire();
  assertEquals(await codeOf(call("break", { reason: "x" })), "not_allowed");
});

Deno.test("lease: every end is kept, with why the item took no note", async () => {
  const { host, call, acquire, item, last, subject } = await setUp({
    breakWhen: "true",
  });
  await acquire();
  await call("release", { subject, turn: 1 });
  await acquire();
  await later(11, () => acquire());
  await later(12, () => call("renew", { subject, turn: 3 }));
  await later(25, () => call("renew", { subject, turn: 3 }));
  assertEquals((last().lapsed as string[]).length, 1);
  await call("break", { reason: "stuck" });
  await acquire();
  await item.advance("plan", "v2");
  await call("release", { subject, turn: 4 });
  assertStringIncludes(String(last().noteRefused), "is not the current plan");
  await call("show");
  const view = host.data.get("view-main") as {
    state: string;
    resource: string;
    turns: { turn: number; ended: { cause: string } }[];
  };
  assertEquals([view.state, view.resource], ["free", "acme-42"]);
  assertEquals(view.turns.map(({ turn, ended }) => [turn, ended.cause]), [
    [4, "released"],
    [3, "broken"],
    [2, "expired"],
    [1, "released"],
  ]);
});

Deno.test("lease: a damaged record stops it instead of freeing it", async () => {
  const { host, acquire } = await setUp();
  await acquire();
  host.data.set("lease-main", { turn: "?" });
  assertEquals(await codeOf(acquire()), "data_invalid");
});

Deno.test("lease: acquire writes its own turn last, also when it takes over", async () => {
  const written: string[] = [];
  const leases = [NAME];
  const [first, second] = ["wi-1", "wi-2"].map((id) =>
    new RealItem(id, { leases })
  );
  const host = new LedgerHost(model, NAME, {}, first);
  const acquire = async (item: RealItem) => {
    Object.assign(host, { item });
    const subject = await item.advance("plan", "v1");
    await host.run({ method: "acquire", arguments: { subject } });
  };
  await acquire(first);
  const set = host.data.set.bind(host.data);
  host.data.set = (name, data) => {
    written.push(`${name} ${data.turn}`);
    return set(name, data);
  };
  // The first holder's item is not there to be told.
  await later(11, () => acquire(second));
  assertEquals(written, [
    "turn-1 1",
    "turn-1 1",
    "lease-main 2",
    "lease-main 2",
  ]);
});

type Answer = {
  won: boolean;
  exhausted: boolean;
  why: string;
  turn?: number;
  subject?: string;
  tookOver?: string;
  entered?: string;
};

/** An item in a state, and the lease of its stages. */
async function stages(settings: Record<string, unknown> = {}) {
  const { item, subject } = await setUp();
  const host = new LedgerHost(model, "lease-acme-42-stage", settings, item);
  const enter = (state: string, version: number) =>
    host.records.set("wi-1", [inState(state, version)]);
  enter("building", 2);
  const last = () => host.data.get("lease-main") as Record<string, unknown>;
  return {
    item,
    subject,
    host,
    enter,
    last,
    claim: async (state = "building", more: Record<string, unknown> = {}) => {
      await host.run({
        method: "claim",
        arguments: { item: "wi-1", state, ...more },
      });
      return host.data.get("claim-main") as Answer;
    },
    release: (more: Record<string, unknown> = {}) =>
      host.run({
        method: "release",
        arguments: { subject: last().subject, turn: last().turn, ...more },
      }),
    /** As if another process had claimed it. */
    heldBy: (process: Partial<Holder> | undefined) => {
      const { process: mine, ...rest } = last();
      host.data.set("lease-main", {
        ...rest,
        ...(process ? { process: { ...mine as Holder, ...process } } : {}),
      });
    },
  };
}

const GONE = { started: "long ago" };
const ELSEWHERE = { computer: "another" };

Deno.test("claim: one run has the stage, and the next one is told so", async () => {
  const { claim, host, last } = await stages();
  const first = await claim();
  assertEquals([first.won, first.turn, first.subject, first.entered], [
    true,
    1,
    "stage:wi-1@building#2",
    ENTERED,
  ]);
  const second = await claim();
  assertEquals([second.won, second.exhausted, last().turn], [false, false, 1]);
  assertStringIncludes(second.why, "Turn 1 has it since");
  assertEquals(host.called, [], "the item gets no note");
});

Deno.test("claim: is for the state the item is in", async () => {
  const { claim, host, enter, release } = await stages();
  const { won, why } = await claim("planning");
  assertEquals([won, why], [
    false,
    '"wi-1" is in "building", not in "planning"',
  ]);
  assertEquals(host.data.has("lease-main"), false);
  host.records.clear();
  assertEquals(
    await codeOf(claim().then(() => undefined)),
    "process_missing",
  );
  // Back in a state it was in: that is another entry, with a count of its own.
  enter("building", 2);
  await claim();
  await release();
  enter("building", 4);
  const again = await claim();
  assertEquals([again.won, again.turn], [true, 2]);
});

Deno.test("claim: a process that is gone from this computer is replaced at once", async () => {
  const { claim, heldBy } = await stages();
  await claim();
  heldBy(GONE);
  const { won, tookOver } = await claim();
  assertEquals(won, true);
  assertStringIncludes(tookOver!, `its process ${Deno.pid} is gone`);
});

Deno.test("claim: where nobody can tell, only time ends it", async () => {
  for (const process of [undefined, ELSEWHERE, { ...ELSEWHERE, ...GONE }]) {
    const { claim, heldBy } = await stages({ term: 20 });
    await claim();
    heldBy(process);
    assertEquals((await claim()).won, false);
    await later(19, async () => assertEquals((await claim()).won, false));
    await later(21, async () => {
      const { won, tookOver } = await claim();
      assertEquals(won, true);
      assertStringIncludes(tookOver!, "its time ran out");
    });
  }
});

Deno.test("claim: a process that still runs keeps it until maxHold", async () => {
  const { claim } = await stages({ term: 20, maxHold: 60 });
  await claim();
  await later(50, async () => assertEquals((await claim()).won, false));
  await later(61, async () => assertEquals((await claim()).won, true));
});

Deno.test("claim: after maxClaims it says so, and a release does not count", async () => {
  const { claim, heldBy, release, enter } = await stages({ maxClaims: 2 });
  for (let n = 0; n < 4; n++) {
    assertEquals((await claim()).won, true, `released ${n}`);
    await release({ counts: false });
  }
  for (const won of [true, true, false]) {
    const answer = await claim();
    assertEquals([answer.won, answer.exhausted], [won, !won]);
    heldBy(GONE);
  }
  enter("building", 5);
  assertEquals((await claim()).won, true);
});

Deno.test("claim: an item that lost a move is refused before any work", async () => {
  const { claim, host, last, release, heldBy } = await stages();
  const [record] = host.records.get("wi-1")!;
  const recorded = {
    ...record,
    attributes: { ...record.attributes, runId: "run-1" },
  };
  const began = (ago: number, more: Record<string, unknown> = {}) =>
    host.records.set("wi-1", [recorded, {
      ...record,
      name: "_lifecycle_intent",
      attributes: {
        runId: "run-2",
        method: "acme_ship",
        from: "building",
        to: "done",
        startedAt: new Date(Date.now() - ago * 60_000).toISOString(),
        settled: false,
        ...more,
      },
    }]);

  // Recorded, which leaves it unsettled, or given up by the run itself.
  began(60, { runId: "run-1" });
  assertEquals((await claim()).won, true);
  await release();
  began(60, { settled: true });
  assertEquals((await claim()).won, true);
  // Whoever has the stage may be the one that moves the item.
  began(60);
  const held = await claim();
  assertEquals(held.won, false);
  assertStringIncludes(held.why, "has it since");
  await host.run({ method: "keep", arguments: { turn: last().turn } });
  assertEquals(host.data.get("keep-main")!.mayWork, true);
  await release();

  const { turn } = last();
  began(1);
  const { won, exhausted, why } = await claim();
  assertEquals([won, exhausted], [false, false]);
  assertStringIncludes(why, 'is being moved by "acme_ship"');
  began(3);
  const refused = await claim().then(() => "", ({ message }) => message);
  assertStringIncludes(refused, 'from "building" to "done" by "acme_ship"');
  assertStringIncludes(refused, "Make sure that no run is still at it");
  assertStringIncludes(refused, "swamp behavior lifecycle set wi-1 <state>");
  assertEquals(last().turn, turn, "it took a turn");

  // Its own run died in the move: the turn is still there for `keep` to tell.
  began(60, { settled: true });
  await claim();
  heldBy(GONE);
  began(60);
  assertStringIncludes(
    await claim().then(() => "", ({ message }) => message),
    "may have lost its move",
  );
  await release();
});

Deno.test("claim: each item has a lease of its own", async () => {
  const { claim, host } = await stages();
  await claim();
  host.records.set("wi-2", host.records.get("wi-1")!);
  assertEquals(
    await codeOf(
      host.run({
        method: "claim",
        arguments: { item: "wi-2", state: "building" },
      }),
    ),
    "not_allowed",
  );
});

Deno.test("acquire: a stage that was taken over gives up its workspace", async () => {
  const STAGE = "lease-acme-42-stage";
  // How the first claim ended, and whether the second one gets the workspace.
  for (
    const [name, ends, workspace, code] of [
      ["gone", GONE, { path: "acme-42" }, undefined],
      ["ran out", ELSEWHERE, { path: "acme-42" }, "lease_held"],
      [
        "on a worker",
        GONE,
        { path: "/srv/acme-42", worker: "builder-1" },
        "lease_held",
      ],
    ] as const
  ) {
    const stage = await stages({ term: 5 });
    const { host, acquire, last } = await setUp({ workspace, term: 60 });
    const asStage = (turn: number) => {
      host.records.set(STAGE, [{
        name: "lease-main",
        version: turn,
        modelType: model.type,
        createdAt: new Date().toISOString(),
        attributes: stage.last(),
      }]);
      return acquire({ stage: { lease: STAGE, turn } });
    };
    await stage.claim();
    await asStage(1);
    assertEquals(await codeOf(asStage(1)), "lease_held", "its own is no other");
    /** The claim of a stage's lease, when it may be another one's. */
    const unsure = async (more: { modelId?: string; looksUp?: boolean }) => {
      host.records.set(STAGE, [{
        ...host.records.get(STAGE)![0],
        ...{ version: 2, attributes: stage.last(), modelId: more.modelId },
        ...(more.modelId ? {} : { modelId: idOf(STAGE) }),
      }]);
      host.looksUp = more.looksUp ?? true;
      const code = await codeOf(acquire({ stage: { lease: STAGE, turn: 2 } }));
      host.looksUp = true;
      return code;
    };
    stage.heldBy(ends);
    await later(6, async () => {
      assertEquals((await stage.claim()).turn, 2, name);
      for (const other of [{ modelId: "the older one" }, { looksUp: false }]) {
        assertEquals(await unsure(other), "lease_held", name);
      }
      assertEquals(await codeOf(asStage(2)), code, name);
      assertEquals(await codeOf(asStage(9)), "lease_held", "not its turn");
    });
    assertEquals(last().turn, code ? 1 : 2, name);
  }
});

Deno.test("holder: tells a process that runs from one that ended", async () => {
  const me = await thisProcess();
  assertEquals(await standing(me, me), "alive");
  const child = new Deno.Command(Deno.execPath(), {
    args: ["eval", "0"],
    stdout: "null",
    stderr: "null",
  }).spawn();
  await child.status;
  assertEquals(await standing({ ...me!, pid: child.pid }, me), "gone");
  assertEquals(await standing({ ...me!, started: "x" }, me), "gone");
  assertEquals(await standing({ ...me!, ...ELSEWHERE }, me), "unknown");
  assertEquals(await standing(undefined, me), "unknown");
  assertEquals(await standing(me, undefined), "unknown");
});

Deno.test("claim: the stage says how long it can take, also past maxHold", async () => {
  for (const process of [undefined, {}]) {
    const { claim, heldBy } = await stages({ term: 5, maxHold: 30 });
    await claim("building", { minutes: 90 });
    heldBy(process);
    await later(89, async () => assertEquals((await claim()).won, false));
    await later(91, async () => assertEquals((await claim()).won, true));
  }
});

Deno.test("claim: a run of an earlier entry still has its state", async () => {
  // Another state has a lease of its own, or its claim would hide this one.
  const other = await stages({ term: 20 });
  await other.claim();
  other.enter("planning", 3);
  assertEquals(
    await codeOf(other.claim("planning").then(() => {})),
    "not_allowed",
  );

  const { claim, enter, heldBy, release } = await stages({ term: 20 });
  for (const [process, entry] of [[{}, 4], [undefined, 6]] as const) {
    await claim();
    heldBy(process);
    enter("needs_attention", entry - 1);
    enter("building", entry);
    assertEquals((await claim()).won, false);
    await release();
    assertEquals((await claim()).won, true);
    await release();
  }
  // One that is surely over holds nothing.
  await claim();
  heldBy(GONE);
  enter("building", 8);
  assertEquals((await claim()).won, true);
});

Deno.test("release: a claim that was released counts, unless told otherwise", async () => {
  const { claim, release } = await stages({ maxClaims: 2 });
  for (const won of [true, true, false]) {
    const answer = await claim();
    assertEquals([answer.won, answer.exhausted], [won, !won]);
    if (won) await release();
  }
});

Deno.test("settings: a version from before claims can read what is saved", async () => {
  const { host, claim } = await stages();
  await claim();
  const saved = JSON.stringify(host.data.get("settings-main"));
  assertStringIncludes(saved, "maxHold");
  assertEquals(saved.includes("maxClaims"), false);
});

type Kept = { mayWork: boolean; mine: boolean; lost: boolean; why: string };

/** A claimed stage, and what `keep` answers its run. */
async function kept(settings: Record<string, unknown> = {}) {
  const set = await stages(settings);
  await set.claim();
  const keep = async (turn: unknown = 1) => {
    await set.host.run({ method: "keep", arguments: { turn } });
    const { mayWork, mine, lost } = set.host.data.get("keep-main") as Kept;
    return { mayWork, mine, lost };
  };
  const count = () => (set.last().claim as { count: number }).count;
  return { ...set, keep, count };
}
const MAY = { mayWork: true, mine: true, lost: false };
const LOST = { mayWork: false, mine: false, lost: true };
const WAITS = { mayWork: false, mine: false, lost: false };
const MAY_END = { mayWork: false, mine: true, lost: false };

Deno.test("keep: a run goes on with its own claim, however often it asks", async () => {
  const { keep, last } = await kept();
  const before = last();
  for (let n = 0; n < 5; n++) assertEquals(await keep(), MAY);
  assertEquals(last(), before);
});

Deno.test("keep: a continued run takes its claim over once, and that counts once", async () => {
  const { keep, heldBy, count, last } = await kept();
  heldBy(GONE);
  for (let n = 0; n < 5; n++) assertEquals(await keep(), MAY);
  assertEquals([count(), last().turn], [2, 1]);
});

Deno.test("keep: once maxClaims is used up, it may only end the stage", async () => {
  const { keep, heldBy, count, claim, release } = await kept({ maxClaims: 2 });
  heldBy(GONE);
  assertEquals(await keep(), MAY);
  heldBy(GONE);
  for (let n = 0; n < 3; n++) assertEquals(await keep(), MAY_END);
  assertEquals(count(), 2);
  await release();
  assertEquals((await claim()).exhausted, true);
});

Deno.test("keep: a run whose stage somebody else has does nothing", async () => {
  const { keep, heldBy, claim, enter, release, last } = await kept();
  heldBy(GONE);
  await claim();
  const second = last();
  assertEquals(await keep(1), LOST);
  assertEquals(await keep(0), LOST);
  assertEquals(last(), second);
  heldBy(GONE);
  enter("approving", 3);
  assertEquals(await keep(2), LOST, "the item left");
  enter("building", 4);
  assertEquals(await keep(2), LOST, "it came back");
  enter("building", 2);
  await release();
  assertEquals(await keep(2), LOST, "released");
});

Deno.test("keep: takes over only from a process that is surely gone", async () => {
  // This run is not the one that claimed it, since that one still runs.
  const parent = { pid: Deno.ppid, started: await startOf(Deno.ppid) ?? "" };
  const alive = await kept();
  alive.heldBy(parent);
  assertEquals(await alive.keep(), LOST);
  assertEquals(alive.count(), 1);

  const elsewhere = await kept({ term: 20 });
  elsewhere.heldBy(ELSEWHERE);
  assertEquals(await elsewhere.keep(), WAITS);
  await later(21, async () => {
    // A new claim is another turn, and this run then has nothing left.
    assertEquals(await elsewhere.keep(), WAITS);
    assertEquals(elsewhere.count(), 1);
    assertEquals((await elsewhere.claim()).turn, 2);
    assertEquals(await elsewhere.keep(), LOST);
  });
});

Deno.test("keep: where the system tells nothing, this process still knows itself", async () => {
  const { keep, last, host } = await kept({ term: 20 });
  const { process: _, ...rest } = last();
  host.data.set("lease-main", rest);
  assertEquals(await keep(), MAY);
  host.data.set("lease-main", { ...rest, instance: "another" });
  assertEquals(await keep(), WAITS);
  await later(21, async () => assertEquals(await keep(), WAITS));
});

const refusedAs = (claim: Promise<unknown>) => codeOf(claim.then(() => {}));
const intentOf = (more: Record<string, unknown> = {}): DataRecord => ({
  ...inState("building", 1),
  name: "_lifecycle_intent",
  attributes: {
    runId: "run-2",
    method: "acme_ship",
    from: "building",
    to: "done",
    startedAt: new Date(Date.now() - 60 * 60_000).toISOString(),
    settled: false,
    ...more,
  },
});

Deno.test("claim: another item that had the name before counts for nothing", async () => {
  const { claim, host, heldBy } = await stages({ maxClaims: 2 });
  const older = { modelId: "the older one" };
  const old = [
    { ...inState("approving", 9), ...older },
    { ...intentOf(), ...older },
  ];
  // Swamp gives those of both, in any order.
  host.records.set("wi-1", [...old, inState("building", 2)]);
  assertEquals((await claim()).won, true);

  // The new one has none yet, so all there is belongs to the older one.
  host.records.set("wi-1", [{ ...inState("building", 2), ...older }]);
  assertEquals(await refusedAs(claim()), "process_missing");

  // It had used up its claims of an entry that the new one also comes to.
  host.records.set("wi-1", [inState("building", 2)]);
  heldBy(GONE);
  await claim();
  heldBy(GONE);
  assertEquals((await claim()).exhausted, true);
  host.itemId = "the new one";
  assertEquals((await claim()).won, true);
});

Deno.test("claim: maxClaims goes on counting where nobody can tell the item's id", async () => {
  const { claim, host, heldBy } = await stages({ maxClaims: 3 });
  const id = host.itemId;
  const known = [inState("building", 2)];
  // As swamp gives it where a method can look nothing up.
  const unknown = [{ ...inState("building", 2), modelId: undefined }];
  for (const [n, records] of [known, unknown, known].entries()) {
    host.records.set("wi-1", records);
    host.looksUp = records === known;
    assertEquals((await claim()).won, true, `claim ${n + 1}`);
    heldBy(GONE);
  }
  assertEquals((await claim()).exhausted, true);
  // Another item that has the name now has claims of its own.
  assertEquals(host.itemId, id);
  host.itemId = "the new one";
  assertEquals((await claim()).won, true);
});

Deno.test("claim: where the name cannot be looked up, it takes the item's id or refuses", async () => {
  const { claim, host, release } = await stages();
  const id = host.itemId;
  host.looksUp = false;
  const said = await claim().then(() => "", ({ message }) => message);
  assertStringIncludes(said, 'Nobody can tell here which item "wi-1" is');
  assertStringIncludes(said, 'giving claim its "id"');
  assertStringIncludes(said, "a caller's rights");
  assertEquals(await refusedAs(claim("building", { id: "" })), "not_allowed");
  assertEquals((await claim("building", { id })).won, true);
  await release();
  // Records without an id are of nobody.
  host.records.set("wi-1", [{ ...inState("building", 2), modelId: "" }]);
  assertEquals(await refusedAs(claim("building", { id })), "not_allowed");

  // The stage would then work by the name, on whichever has it now.
  host.records.set("wi-1", [
    inState("building", 2),
    { ...inState("approving", 9), modelId: "the older one" },
  ]);
  assertEquals(await refusedAs(claim("building", { id })), "not_allowed");

  host.looksUp = true;
  assertEquals(
    await refusedAs(claim("building", { id: "the older one" })),
    "not_allowed",
  );
});

Deno.test("claim: a record that swamp cannot read is refused with what to do", async () => {
  const { claim, host } = await stages();
  for (
    const [record, name] of [
      // It would count as settled, and swamp refuses the move after the work.
      [intentOf({ settled: "false" }), "_lifecycle_intent"],
      [intentOf({ runId: undefined }), "_lifecycle_intent"],
      [intentOf({ method: "" }), "_lifecycle_intent"],
      [inState("building", 2, { lifecycleOwner: 1 }), "_lifecycle"],
      [inState("", 2), "_lifecycle"],
    ] as const
  ) {
    host.records.set("wi-1", [
      ...(name === "_lifecycle" ? [] : [inState("building", 2)]),
      record,
    ]);
    const said = await claim().then(() => "", ({ message }) => message);
    assertStringIncludes(said, `a ${name} record that swamp cannot read`);
    assertStringIncludes(said, "swamp behavior lifecycle set wi-1 <state>");
  }
});

Deno.test("claim: a move whose time is wrong is a lost one", async () => {
  const { claim, host } = await stages();
  const ahead = (minutes: number) =>
    new Date(Date.now() + minutes * 60_000).toISOString();
  for (const startedAt of ["", "yesterday", ahead(60), ahead(3)]) {
    host.records.set("wi-1", [
      inState("building", 2),
      intentOf({ startedAt }),
    ]);
    assertStringIncludes(
      await claim().then(() => "", ({ message }) => message),
      "may have lost its move",
      startedAt,
    );
  }
  // Another computer's clock may be a little ahead.
  host.records.set("wi-1", [
    inState("building", 2),
    intentOf({ startedAt: ahead(1) }),
  ]);
  assertStringIncludes((await claim()).why, "is being moved by");
});

Deno.test("keep: a continued run does not go on with a new item of the same name", async () => {
  const { claim, host, heldBy, last } = await stages();
  const keep = async () => {
    await host.run({ method: "keep", arguments: { turn: last().turn } });
    const { mayWork, lost } = host.data.get("keep-main")!;
    return { mayWork, lost };
  };
  const id = host.itemId;
  await claim();
  heldBy(GONE);
  host.itemId = "the new one";
  assertEquals(await keep(), { mayWork: false, lost: true });

  // It knows its item, also where nobody can look it up.
  host.itemId = id;
  host.looksUp = false;
  assertEquals(await keep(), { mayWork: true, lost: false });

  // Where nobody can tell, it ends rather than fails.
  heldBy(GONE);
  host.records.get("wi-1")!.push({
    ...inState("approving", 9),
    modelId: "the older one",
  });
  assertEquals(await keep(), { mayWork: false, lost: true });
  assertStringIncludes(
    host.data.get("keep-main")!.why as string,
    "Nobody can tell",
  );
});
