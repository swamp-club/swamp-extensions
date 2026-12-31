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
import { assert, assertEquals, assertRejects } from "@std/assert";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import type { LedgerModel } from "../../../../_shared/testing/ledger_host.ts";
import { assertMakerConformance } from "../../../../_shared/testing/maker_conformance.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import type { CalledBy, DataRecord } from "./_lib/factory/context.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./outputs.ts";

const CHAT = { type: "@swamp/factory/output-http", name: "chat" };
const CALLER = { modelType: CHAT.type, modelName: CHAT.name };
const purpose = (more: Record<string, unknown> = {}) => ({
  output: CHAT,
  content: { text: "item.title" },
  ...more,
});
const SETTINGS = { purposes: { message: purpose() } };

function openedItem(name = "wi-1", title = "version 0"): RealItem {
  const item = new RealItem(name);
  item.data.set("item-main", {
    title,
    fields: {},
    openedAt: "2026-01-01T00:00:00.000Z",
    createdBy: { by: { kind: "person", id: "tester" }, verified: false },
  });
  return item;
}

const change = (item: RealItem, changes: Record<string, unknown>) =>
  item.data.set("item-main", { ...item.data.get("item-main"), ...changes });

/** The ledger on an open item, called as swamp would say. */
function setUp(settings: Record<string, unknown> = SETTINGS) {
  const item = openedItem();
  let caller: CalledBy | undefined;
  const told = {
    ...model,
    methods: Object.fromEntries(
      Object.entries(model.methods).map(([name, method]) => [name, {
        ...method,
        execute: (args: never, context: never) =>
          method.execute(
            args,
            { ...context as object, calledBy: caller } as never,
          ),
      }]),
    ),
  } as unknown as LedgerModel;
  const host = new LedgerHost(told, "wi-1-outputs", settings, item);
  const run = async (
    method: string,
    args: Record<string, unknown> = {},
    by?: CalledBy,
  ) => {
    caller = by;
    await host.run({ method, arguments: args });
  };
  const begin = async (purpose = "message", by: CalledBy = CALLER) => {
    await run("begin", { purpose, budgetSeconds: 40 }, by);
    return host.data.get(`attempt-${purpose}`)!;
  };
  const record = (args: Record<string, unknown>, by: CalledBy = CALLER) =>
    run("record", { purpose: "message", ...args }, by);
  const note = (purpose = "message") =>
    item.noteOf("outputs", `out_${purpose}`)?.summary;
  /** Moves every wait this many seconds into the past. */
  const pass = (seconds: number) => {
    const state = structuredClone(host.data.get("state-main")) as {
      purposes: Record<
        string,
        { nextAt: string | null; attempt: { until: string } | null }
      >;
    };
    const earlier = (time: string) =>
      new Date(+new Date(time) - seconds * 1000).toISOString();
    for (const it of Object.values(state.purposes)) {
      if (it.nextAt) it.nextAt = earlier(it.nextAt);
      if (it.attempt) it.attempt.until = earlier(it.attempt.until);
    }
    host.data.set("state-main", state);
  };
  const stored = () =>
    (host.data.get("state-main") as {
      purposes: Record<string, Record<string, unknown>>;
    }).purposes.message;
  return { item, host, run, begin, record, note, pass, stored };
}

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

Deno.test("outputs: passes ledger@1 against the real item", async () => {
  let item = openedItem();
  await assertMakerConformance({
    model: model as unknown as LedgerModel,
    ledger: "outputs",
    kind: "out_message",
    item: (name) => item = openedItem(name),
    settings: SETTINGS,
    // The purpose is not in them, so its note says that nobody delivers it.
    stricterSettings: { purposes: { other: purpose() } },
    badSettings: [
      {
        settings: { purposes: { "Not A Name": purpose() } },
        code: "settings_invalid",
      },
      {
        settings: { purposes: { message: purpose({ content: {} }) } },
        code: "settings_invalid",
      },
      {
        settings: { purposes: { message: purpose({ when: "secret.x" }) } },
        code: "rule_invalid",
      },
    ],
    incompleteSettings: [{}],
    method: "render",
    write: (version) => {
      change(item, { title: `version ${version}` });
      return { method: "render", arguments: {} };
    },
    isBlocked: ({ state }) => state === "stuck",
    calls: ["show"],
  });
});

Deno.test("outputs: what to show comes from the item and its notes, not a caller", async () => {
  const { item, run, begin } = setUp({
    purposes: {
      message: purpose({
        content: {
          text: 'item.title + " is " + item.state',
          name: "item.name",
          disk: "item.fields.disk",
          own: 'notes.exists(n, n.startsWith("outputs"))',
          blocking: "notes.findings_plan.blocking",
        },
      }),
    },
  });
  change(item, { title: "Disk", fields: { disk: { full: true, n: 3 } } });
  const subject = await item.advance("plan", "v1");
  await item.run("note", {
    source: "findings",
    subject,
    summary: { blocking: 2 },
    judgedAt: null,
  }, { modelType: "@swamp/factory/findings", modelName: "wi-1-findings" });
  await run("render", { content: { text: "mine" } });
  // Also when the ledger has a note there already.
  await run("render");
  assertEquals((await begin()).content, {
    text: "Disk is working",
    name: "wi-1",
    disk: { full: true, n: 3 },
    own: false,
    blocking: 2,
  });
});

Deno.test("outputs: only the output in the settings begins and records", async () => {
  const { host, run, begin, record } = setUp();
  await run("render");
  const before = JSON.stringify([...host.data]);
  for (
    const by of [
      undefined,
      { ...CALLER, modelName: "other" },
      { ...CALLER, modelType: "@acme/output" },
    ]
  ) {
    await refused(
      run("begin", { purpose: "message", budgetSeconds: 1 }, by),
      "not_allowed",
    );
    await refused(
      run("record", {
        purpose: "message",
        number: 1,
        outcome: "delivered",
        id: "9",
      }, by),
      "not_allowed",
    );
  }
  await refused(begin("other"), "not_allowed");
  assertEquals(JSON.stringify([...host.data]), before);
  await refused(record({ number: 1, outcome: "failed" }), "receipt_invalid");
  await begin();
  await refused(record({ number: 2, outcome: "failed" }), "receipt_invalid");
  await refused(record({ number: 1, outcome: "delivered" }), "data_invalid");
});

Deno.test("outputs: failures wait longer each time, and end with a person", async () => {
  const { run, begin, record, note, pass, item } = setUp();
  await run("render");
  const waits: number[] = [];
  for (let number = 1; number <= 10; number++) {
    assertEquals((await begin()).number, number);
    await record({ number, outcome: "failed", reason: "down" });
    const { state, nextAt } = note()!;
    if (state === "stuck") break;
    waits.push(
      Math.round((+new Date(String(nextAt)) - Date.now()) / 60_000),
    );
    assertEquals((await begin()).go, false);
    pass(3600);
  }
  assertEquals(waits, [1, 2, 4, 8, 16, 32, 60, 60, 60]);
  assertEquals([note()?.state, note()?.reason], ["stuck", "down"]);
  assertEquals((await begin()).go, false);
  // Something new to say is a reason to try again.
  const since = note()?.behindSince;
  change(item, { title: "new" });
  await run("render");
  assertEquals([note()?.state, note()?.behindSince], ["behind", since]);
  assertEquals((await begin()).go, true);
});

Deno.test("outputs: attempts that are always cut off end with a person too", async () => {
  const { run, begin, note, pass } = setUp();
  await run("render");
  let begun = 0;
  while ((await begin()).go) {
    begun++;
    pass(60);
  }
  assertEquals(begun, 10);
  assertEquals(note()?.state, "stuck");
  assertEquals(note()?.unsure, true);
});

Deno.test("outputs: an id is kept, whatever else goes wrong", async () => {
  // The content changed, and a kill left the item ahead of the ledger.
  const { item, run, begin, record, note, stored } = setUp();
  await run("render");
  await begin();
  await item.advance("out_message", "ahead");
  await record({ number: 1, outcome: "delivered", id: "7" });
  assertEquals(stored().id, "7");
  // Until the next render an output waits, and does not fail.
  assertEquals((await begin()).why, "a newer version is not rendered yet");
  change(item, { title: "two" });
  await run("render");
  assertEquals([note()?.state, note()?.id], ["behind", "7"]);
  // A failure after it was made.
  await begin();
  await record({ number: 2, outcome: "failed", id: "8" });
  assertEquals([stored().id, stored().replaced], ["8", ["7"]]);
  // The item cannot be told.
  const other = setUp();
  await other.run("render");
  await other.begin();
  other.item.failNoteIn = 1;
  await assertRejects(() =>
    other.record({ number: 1, outcome: "delivered", id: "7" })
  );
  assertEquals(other.stored().id, "7");
  assertEquals(other.note()?.state, "behind");
  // The next look puts it right.
  assertEquals((await other.begin()).go, false);
  assertEquals(other.note()?.state, "delivered");
});

Deno.test("outputs: going back to what is shown needs no send, unless one began", async () => {
  const { item, run, begin, record, note } = setUp();
  await run("render");
  await begin();
  await record({ number: 1, outcome: "delivered", id: "7" });
  change(item, { title: "two" });
  await run("render");
  assertEquals(note()?.state, "behind");
  change(item, { title: "version 0" });
  await run("render");
  assertEquals([note()?.state, note()?.behindSince], ["delivered", null]);
  change(item, { title: "two" });
  await run("render");
  await begin();
  change(item, { title: "version 0" });
  await run("render");
  assertEquals(note()?.state, "behind");
});

Deno.test("outputs: the marker is one object's, and changes with it", async () => {
  const { run, begin, record, pass } = setUp();
  await run("render");
  const { marker } = await begin();
  assertEquals(String(marker).length, 20);
  pass(60);
  assertEquals((await begin()).marker, marker);
  await record({ number: 2, outcome: "failed", unsure: true });
  await run("retry", { purpose: "message" });
  const again = await begin();
  assertEquals([again.marker, again.unsure], [marker, true]);
  await record({ number: 3, outcome: "refused", unsure: true });
  await run("retry", { purpose: "message", looked: true });
  const looked = await begin();
  assertEquals([looked.marker === marker, looked.unsure], [false, false]);
  // An update repeats the marker its object was made with.
  await record({ number: 4, outcome: "delivered", id: "7" });
  await run("retry", { purpose: "message" });
  const update = await begin();
  assertEquals(update.ownMarker, looked.marker);
  assert(update.marker !== looked.marker);
});

Deno.test("outputs: a marker is one factory's, and every clone of it makes the same", async () => {
  const first = async (itemId: string | undefined) => {
    const set = setUp();
    set.host.itemId = itemId;
    await set.run("render");
    return await set.begin();
  };
  const one = await first("one");
  assertEquals((await first("one")).marker, one.marker);
  assert((await first("two")).marker !== one.marker);
  const { marker, unique } = await first(undefined);
  // As the released version made it, from the names alone.
  assertEquals([marker, unique], ["ac991b6640f6620ec5e7", false]);
  assertEquals(one.unique, true);
});

Deno.test("outputs: an item that had the name before is not in the marker", async () => {
  const marker = async (records: DataRecord[], looksUp = true) => {
    const { host, run, begin } = setUp();
    Object.assign(host, { itemId: "one", looksUp });
    host.records.set("wi-1", records);
    await run("render");
    return (await begin()).marker;
  };
  const alone = await marker([]);
  const older = {
    ...{ name: "item-main", version: 1, modelId: "the older one" },
    ...{ modelType: "@swamp/factory/item", attributes: {} },
    createdAt: new Date(),
  };
  assertEquals(await marker([older]), alone);
  // Where nobody can tell, the marker stays as it was, or it is sent twice.
  assertEquals(await marker([], false), alone);
});

Deno.test("outputs: a copy of a datastore is told apart by markerScope, and its objects keep their markers", async () => {
  const { host, run, begin, record } = setUp();
  await run("open", { settings: SETTINGS });
  await run("render");
  const { marker } = await begin();
  await record({ number: 1, outcome: "delivered", id: "7" });

  await run("repin", {
    settings: { ...SETTINGS, markerScope: "test" },
    reason: "a copy",
  });
  await run("inspect", { purpose: "message" }, CALLER);
  assertEquals(host.data.get("inspection-message")?.marker, marker);
  await run("retry", { purpose: "message" });
  const edit = await begin();
  assertEquals([edit.id, edit.ownMarker], ["7", marker]);
  // What takes its place has the scope in its marker, and says so later on.
  const original = setUp();
  original.host.itemId = host.itemId;
  await original.run("render");
  await original.begin();
  await original.record({ number: 1, outcome: "delivered", id: "7" });
  await original.run("retry", { purpose: "message" });
  assert((await original.begin()).marker !== edit.marker);
  await record({ number: 2, outcome: "delivered", id: "8" });
  await run("inspect", { purpose: "message" }, CALLER);
  assertEquals(host.data.get("inspection-message")?.marker, edit.marker);
});

Deno.test("outputs: an object from before keeps its marker, and the next one is this factory's", async () => {
  const { host, run, begin, record, stored } = setUp();
  const itemId = host.itemId;
  host.itemId = undefined;
  await run("render");
  const { marker } = await begin();
  await record({ number: 1, outcome: "delivered", id: "7" });
  assertEquals(stored().unique, undefined);

  host.itemId = itemId;
  await run("inspect", { purpose: "message" }, CALLER);
  assertEquals(host.data.get("inspection-message")?.marker, marker);
  await run("retry", { purpose: "message" });
  const update = await begin();
  assertEquals([update.id, update.ownMarker], ["7", marker]);
  assertEquals(update.unique, true);
  await record({ number: 2, outcome: "delivered", id: "8" });
  await run("inspect", { purpose: "message" }, CALLER);
  assertEquals(host.data.get("inspection-message")?.marker, update.marker);
  // An item that was made again does not change what this one already has.
  host.itemId = "again";
  await run("retry", { purpose: "message" });
  assertEquals((await begin()).ownMarker, update.marker);
});

Deno.test("outputs: retry sends a delivered one again, but never beside another", async () => {
  const { run, begin, record, note } = setUp();
  await refused(run("retry", { purpose: "message" }), "data_invalid");
  await run("render");
  await begin();
  await refused(run("retry", { purpose: "message" }), "not_allowed");
  await record({ number: 1, outcome: "delivered", id: "7" });
  await run("retry", { purpose: "message" });
  assertEquals(note()?.state, "behind");
  assertEquals((await begin()).id, "7");
});

Deno.test("outputs: only its output says what reconcile found", async () => {
  const { host, run, begin, record, stored } = setUp();
  await run("render");
  await begin();
  await record({ number: 1, outcome: "delivered", id: "7" });
  const { revision } = stored();
  const gone = { purpose: "message", revision, found: "gone" };
  const other = { ...CALLER, modelName: "other" };
  for (const by of [undefined, other]) {
    await refused(run("inspect", { purpose: "message" }, by), "not_allowed");
    await refused(run("inspected", gone, by), "not_allowed");
  }
  assertEquals([stored().stuck, host.data.has("reconciled-message")], [
    false,
    false,
  ]);
});

/** An attempt whose time passed before it said anything. */
async function givenUp() {
  const set = setUp();
  await set.run("render");
  const { marker } = await set.begin();
  set.pass(60);
  return { ...set, marker };
}

/** A person must look: nothing is sent, also with new content. */
async function isLeftToAPerson(
  { item, run, begin, note }: ReturnType<typeof setUp>,
  ids: string[],
) {
  for (const title of ["version 0", "another"]) {
    change(item, { title });
    await run("render");
    assertEquals(note()?.state, "stuck");
    const reason = String(note()?.reason);
    assertEquals([...reason.matchAll(/"(\w+)"/g)].map(([, id]) => id), ids);
    assertEquals((await begin()).why, "it is stuck");
  }
  await refused(run("retry", { purpose: "message" }), "not_allowed");
}

Deno.test("outputs: a late report goes to a person, whatever was done since", async () => {
  const id = { number: 1, outcome: "delivered", id: "7" };
  const unsure = { number: 1, outcome: "failed", unsure: true };
  type Set = ReturnType<typeof setUp>;
  const looked = (set: Set) =>
    set.run("retry", { purpose: "message", looked: true });
  const second = async (set: Set, result: Record<string, unknown>) => {
    await looked(set);
    await set.begin();
    await set.record({ number: 2, ...result });
  };
  const since: Record<string, [(set: Set) => Promise<unknown>, string[]]> = {
    "a retry": [(set) => set.run("retry", { purpose: "message" }), []],
    "a look": [looked, []],
    "a given id": [
      (set) => set.run("retry", { purpose: "message", id: "9" }),
      ["9"],
    ],
    "another object": [
      (set) => second(set, { outcome: "delivered", id: "8" }),
      ["8"],
    ],
    "another that may be there": [
      (set) => second(set, { outcome: "failed", unsure: true }),
      [],
    ],
    "another that was given up": [async (set) => {
      await looked(set);
      await set.begin();
      set.pass(60);
      await set.run("retry", { purpose: "message" });
    }, []],
  };
  for (const [what, [act, known]] of Object.entries(since)) {
    for (const late of [id, unsure]) {
      const set = await givenUp();
      await act(set);
      await set.record(late);
      const ids = late === id ? [...known, "7"] : known;
      await isLeftToAPerson(set, ids);
      // The person's word ends it, and one that stays is edited from then on.
      await set.run("retry", { purpose: "message", id: "7" });
      const next = await set.begin();
      assertEquals([next.go, next.id, next.unsure], [true, "7", false], what);
      if (late === id) assertEquals(next.ownMarker, set.marker, what);
      // It reports once.
      await refused(set.record(late), "receipt_invalid");
    }
  }
});

Deno.test("outputs: a late report waits for the attempt under way", async () => {
  for (const second of ["says", "is cut off"]) {
    const set = await givenUp();
    const { run, begin, record, note, pass } = set;
    await run("retry", { purpose: "message", looked: true });
    await begin();
    await record({ number: 1, outcome: "delivered", id: "7" });
    assertEquals(note()?.state, "behind");
    if (second === "says") {
      await record({ number: 2, outcome: "delivered", id: "8" });
      await isLeftToAPerson(set, ["8", "7"]);
    } else {
      // The next run notices.
      pass(60);
      assertEquals((await begin()).go, false);
      await isLeftToAPerson(set, ["7"]);
    }
  }
});

Deno.test("outputs: a late edit goes to a person too", async () => {
  for (
    const late of [
      { outcome: "delivered", id: "7" },
      { outcome: "failed" },
    ]
  ) {
    const set = setUp();
    const { item, run, begin, record, pass } = set;
    await run("render");
    await begin();
    await record({ number: 1, outcome: "delivered", id: "7" });
    for (const title of ["two", "version 0"]) {
      change(item, { title });
      await run("render");
      await begin();
      if (title === "two") pass(60);
    }
    await record({ number: 3, outcome: "delivered", id: "7" });
    await record({ number: 2, ...late });
    await isLeftToAPerson(set, ["7"]);
  }
});

Deno.test("outputs: two late reports change nothing", async () => {
  // It is sure that it made none.
  const none = await givenUp();
  await none.run("retry", { purpose: "message", looked: true });
  await none.record({ number: 1, outcome: "failed", reason: "late" });
  assertEquals(none.note()?.state, "behind");
  assertEquals((await none.begin()).go, true);
  // It made the one a person found.
  const found = await givenUp();
  await found.run("retry", { purpose: "message", id: "7" });
  await found.begin();
  await found.record({ number: 2, outcome: "delivered", id: "7" });
  await found.record({ number: 1, outcome: "delivered", id: "7" });
  assertEquals(found.note()?.state, "delivered");
  await refused(
    found.record({ number: 5, outcome: "failed" }),
    "receipt_invalid",
  );
});

Deno.test("outputs: what the last version saved still works", async () => {
  const { host, run, begin, record, note, pass } = setUp();
  await run("render");
  await begin();
  const state = structuredClone(host.data.get("state-main")) as {
    purposes: Record<string, Record<string, unknown>>;
  };
  for (const name of ["givenUp", "others", "idMade", "isLate"]) {
    delete state.purposes.message[name];
  }
  host.data.set("state-main", state);
  pass(60);
  await run("retry", { purpose: "message", looked: true });
  await record({ number: 1, outcome: "delivered", id: "7" });
  assertEquals(note()?.state, "stuck");
  assert(String(note()?.reason).includes('"7"'));
});

Deno.test("outputs: one purpose that cannot be worked out stops no other", async () => {
  const { item, run, begin, note } = setUp({
    purposes: {
      broken: purpose({ content: { text: "item.fields.missing.x" } }),
      message: purpose(),
      held: purpose({ when: 'item.state == "closed"' }),
    },
  });
  await run("render");
  assertEquals([note("broken")?.state, note("broken")?.reason], [
    "stuck",
    '"content.text" gives no value for this item',
  ]);
  assertEquals(note()?.state, "behind");
  assertEquals(note("held"), undefined);
  assertEquals((await begin("held")).go, false);
  assertEquals((await begin("broken")).go, false);
  await refused(run("retry", { purpose: "broken" }), "data_invalid");
  item.state = "closed";
  change(item, { fields: { missing: { x: "here" } } });
  await run("render");
  assertEquals([note("broken")?.state, note("held")?.state], [
    "behind",
    "behind",
  ]);
});

Deno.test("outputs: a render that was cut off is finished by the next", async () => {
  // The calls a render makes: show, advance, note, note.
  for (let calls = 1; calls <= 4; calls++) {
    const { item, host, run, begin, note } = setUp();
    await run("render");
    change(item, { title: "two" });
    host.dieAfterCall = calls;
    await assertRejects(() => run("render"), Error, "killed");
    assert(note()?.state !== "delivered");
    await run("render");
    assertEquals(note()?.state, "behind");
    assertEquals((await begin()).content, { text: "two" });
  }
});

Deno.test("outputs: only a render that changes something advances the item", async () => {
  const { item, run, begin, note, stored } = setUp();
  let advanced = 0;
  let isWaiting = false;
  const real = item.run.bind(item);
  item.run = (method, ...rest) => {
    if (method !== "advance") return real(method, ...rest);
    advanced++;
    // What swamp says where the item's process leaves it out.
    if (isWaiting) return Promise.reject(new Error("cannot run in approving"));
    return real(method, ...rest);
  };
  /** Renders, and says how often that called the item's advance. */
  const advances = async () => {
    advanced = 0;
    await run("render");
    return advanced;
  };
  assertEquals(await advances(), 1);
  assertEquals(await advances(), 0);
  // One more space.
  change(item, { title: "version 0 " });
  assertEquals([await advances(), await advances()], [1, 0]);

  isWaiting = true;
  assertEquals(await advances(), 0);
  assertEquals(note()?.state, "behind");
  const before = { ...stored() };
  change(item, { title: "version 1" });
  await assertRejects(() => run("render"), Error, "cannot run in approving");
  assertEquals(stored(), before);
  change(item, { title: "version 0 " });
  assertEquals(await advances(), 0);
  assertEquals((await begin()).content, { text: "version 0 " });
  isWaiting = false;

  // Somebody else moved the item on, also back to this very content.
  const { digest, subject } = stored();
  for (const to of ["other", digest]) {
    await real("advance", { kind: "out_message", digest: to, newRound: true });
    assertEquals(await advances(), 1);
    assertEquals(stored().digest, digest);
    assert(stored().subject !== subject);
  }
});

Deno.test("outputs: it needs an open item, and its own name", async () => {
  const { item, run } = setUp();
  item.data.clear();
  await refused(run("render"), "item_not_open");
  const host = new LedgerHost(
    model as unknown as LedgerModel,
    "elsewhere",
    SETTINGS,
    item,
  );
  await refused(
    host.run({ method: "render", arguments: {} }),
    "subject_other_item",
  );
});

Deno.test("outputs: on a remote worker it works out what to show", async () => {
  const { host, run, begin, record, note } = setUp();
  host.remote = true;
  await run("render");
  assertEquals(note()?.state, "behind");
  const { number } = await begin();
  await record({ number, outcome: "delivered", id: "object-1" });
  assertEquals(note()?.state, "delivered");
});
