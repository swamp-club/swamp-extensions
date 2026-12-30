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

import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import { model } from "./healer.ts";

const WORKING = [
  { state: "planning", stage: true, timers: [{ after: "2h" }] },
  {
    state: "approving",
    stage: false,
    timers: [{ after: "1d", maxLate: "2d" }],
  },
];
type Fields = Record<string, unknown>;
type Row = {
  name: string;
  modelId: string;
  modelName: string;
  version: number;
  createdAt: string;
  attributes: Fields;
};
type Look = {
  turn: number;
  items: { id: string; item: string; entry: number }[];
  why: string;
};
interface Report extends Fields {
  ok: boolean;
  why: string;
  lost: { item: string; repair: string }[];
}
/** What each method answers. Not all save an answer. */
interface Answers {
  look: Look;
  try: { go: boolean; why: string };
  failed: undefined;
  report: Report;
  dismiss: undefined;
  alarm: undefined;
}
interface Method {
  arguments: { parse(args: Fields): unknown };
  execute(args: unknown, context: unknown): Promise<unknown>;
}
const ago = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString();

/** A healer beside items that are only records and names. */
function factory(working: unknown = WORKING) {
  const rows = new Map<string, Row[]>();
  const names = new Map<string, string>();
  const data = new Map<string, Fields>();
  /** What swamp fails to answer. */
  const failing = new Set<string>();
  let asked = 0;
  let looked = 0;
  const context = {
    definition: { name: "healer-acme" },
    readResource: (name: string) => Promise.resolve(data.get(name) ?? null),
    writeResource: (_spec: string, name: string, value: Fields) => {
      data.set(name, structuredClone(value));
      return Promise.resolve({ name });
    },
    // As swamp answers these queries.
    queryData: (query: string) => {
      const ids = query.match(/ modelId in (\[.*?\])/)?.[1];
      if (ids && failing.has("ids")) return Promise.reject(new Error("down"));
      const [, name] = query.match(/ name == "(\w+)"/)!;
      const [, prefix] = query.match(/startsWith\("(.*?)"\)/)!;
      const until = query.match(/<= timestamp\("(.+?)"\)/)?.[1];
      return Promise.resolve(
        [...rows.values()].flat().filter((row) =>
          row.name === name && row.modelName.startsWith(prefix) &&
          (!until || row.createdAt <= until) &&
          (!ids || JSON.parse(ids).includes(row.modelId)) &&
          (!query.includes("settled == false") || !row.attributes.settled)
        ),
      );
    },
    readModelData: (item: string) =>
      Promise.resolve(
        [...rows].filter(([id]) => names.get(id) === item)
          .flatMap(([, all]) => all),
      ),
    definitionRepository: {
      findById: (_type: string, id: string) => {
        looked++;
        const name = names.get(id);
        return Promise.resolve(name ? { name } : null);
      },
    },
    runModel: ({ definition }: { definition: string }) => {
      asked++;
      if (definition === "acme-hangs") {
        return Promise.resolve({ ok: false, error: { message: "timed out" } });
      }
      return Promise.resolve({
        ok: true,
        resources: [{ name: "view-next", attributes: { working } }],
      });
    },
  };
  const call = async <M extends keyof Answers>(
    method: M,
    args: Fields,
  ): Promise<Answers[M]> => {
    const { arguments: schema, execute } = model
      .methods[method] as unknown as Method;
    await execute(schema.parse(args), context);
    return data.get(`${method}-main`) as Answers[M];
  };
  /** An item that entered its state so many minutes ago. */
  const add = (id: string, minutes: number, more: {
    state?: string;
    name?: string;
    stored?: string;
    lost?: number;
    version?: number;
  } = {}) => {
    const { state = "planning", version = 1, lost } = more;
    const row = {
      name: "_lifecycle",
      modelId: id,
      modelName: more.stored ?? `acme-${id}`,
      version,
      createdAt: ago(minutes),
      attributes: {
        ...{ state, previousState: null, method: null, runId: "a" },
        ...{ lifecycleOwner: "@acme/process", transitionedAt: ago(minutes) },
      },
    };
    rows.set(id, [
      row,
      ...(lost === undefined ? [] : [{
        ...row,
        name: "_lifecycle_intent",
        createdAt: ago(lost),
        attributes: {
          runId: "b",
          method: "acme_planned",
          from: state,
          to: "approving",
          startedAt: ago(lost),
          settled: false,
        },
      }]),
    ]);
    names.set(id, more.name ?? `acme-${id}`);
  };
  return {
    failing,
    context,
    data,
    names,
    rows,
    add,
    call,
    look: (more: Fields = {}): Promise<Look> =>
      call("look", { prefix: "acme-", next: "acme_next", ...more }),
    /** Tries each and ends the pass, without moving any. */
    drive: async ({ turn, items }: Look) => {
      for (const { item } of items) await call("try", { turn, item });
      return await call("report", { turn });
    },
    counts: () => ({ asked, looked }),
  };
}
const itemsOf = ({ items }: Look) => items.map(({ item }) => item);

Deno.test("healer: finds what a stage or an overdue timer should have moved", async () => {
  const { add, look, counts } = factory();
  add("old", 90);
  add("new", 19);
  add("waits", 60 * 23, { state: "approving" });
  add("overdue", 60 * 25, { state: "approving" });
  add("too-late", 60 * 24 * 4, { state: "approving" });
  add("person", 9_000, { state: "needs_attention" });
  add("done", 9_000, { state: "done" });
  assertEquals(itemsOf(await look()), ["acme-overdue", "acme-old"]);
  assertEquals(counts().asked, 1);
});

Deno.test("healer: a live item is there once, by its present name", async () => {
  const { add, names, look } = factory();
  add("dead", 80);
  names.delete("dead");
  // Its name was used again.
  add("again", 70, { stored: "acme-dead", name: "acme-dead" });
  add("renamed", 60, { stored: "acme-before", name: "acme-now" });
  add("left", 50, { name: "other-1" });
  assertEquals(itemsOf(await look()), ["acme-dead", "acme-now"]);
});

Deno.test("healer: dead ones take no place, and what is left is said", async () => {
  const { add, names, look, data } = factory();
  for (let n = 0; n < 5; n++) {
    add(`dead-${n}`, 90);
    names.delete(`dead-${n}`);
  }
  for (let n = 0; n < 5; n++) add(`live-${n}`, 60 - n);
  assertEquals(itemsOf(await look({ most: 2 })), [
    "acme-live-0",
    "acme-live-1",
  ]);
  assertEquals(data.get("pass-main")!.left, 3);
  assertEquals((data.get("pass-main")!.unknown as string[]).length, 5);
});

Deno.test("healer: a checkout that knows none of the items says so", async () => {
  const { add, names, look, drive } = factory();
  add("a", 90);
  names.clear();
  await assertRejects(() => look(), Error, "knows none of the 1 items");

  // Also when it knows an old one, that needs nothing.
  add("old", 9_000, { state: "done" });
  const report = await drive(await look());
  assertEquals([report.ok, report.unknown], [false, ["acme-a"]]);
  assertStringIncludes(report.why, "swamp datastore config migrate");
  add("known", 80);
  assertEquals((await drive(await look())).ok, true);
});

Deno.test("healer: another repository's items in the datastore are not its own", async () => {
  const { add, look, drive, names, rows, context } = factory();
  add("theirs", 90);
  names.clear();
  Object.assign(rows.get("theirs")![0], { namespace: "other" });
  assertEquals((await drive(await look())).unknown, []);
  add("ours", 90);
  Object.assign(rows.get("ours")![0], { namespace: "mine" });
  Object.assign(context, { dataRepository: { namespace: "mine" } });
  assertEquals(itemsOf(await look()), ["acme-ours"]);
});

Deno.test("healer: one item that does not answer keeps no other from it", async () => {
  const { add, look } = factory();
  add("hangs", 90);
  await assertRejects(() => look(), Error, "timed out");
  add("fine", 80);
  assertEquals(itemsOf(await look()), ["acme-hangs", "acme-fine"]);
});

Deno.test("healer: another item that had its name before counts for nothing", async () => {
  const { add, look, call, context, rows } = factory();
  add("a", 90);
  const read = context.readModelData;
  context.readModelData = async (item) => [
    { ...rows.get("a")![0], modelId: "earlier", version: 7 },
    ...await read(item),
  ];
  const { turn } = await look();
  await call("try", { turn, item: "acme-a" });
  assertEquals((await call("report", { turn })).still, ["acme-a"]);
});

Deno.test("healer: a lost move is not driven, and is said each time", async () => {
  const { add, look, drive, call, rows } = factory();
  add("lost", 90, { lost: 60 });
  add("moving", 90, { lost: 1 });
  add("fine", 90);
  // Swamp leaves a recorded one unsettled as well.
  add("recorded", 80, { lost: 80 });
  rows.get("recorded")![1].attributes.runId = "a";
  for (let n = 0; n < 2; n++) {
    const found = await look();
    assertEquals(itemsOf(found).sort(), ["acme-fine", "acme-recorded"]);
    const { ok, why, lost, moving } = await drive(found);
    assertEquals([ok, lost.length, moving], [false, 1, ["acme-moving"]]);
    assertStringIncludes(why, "swamp behavior lifecycle set acme-lost");
    await assertRejects(() => call("alarm", { why }), Error, "acme-lost");
  }
});

Deno.test("healer: a move that is recorded while it looks is not lost", async () => {
  const { add, look, data, context, rows } = factory();
  add("a", 90, { lost: 60 });
  const read = context.readModelData;
  context.readModelData = (item) => {
    rows.get("a")![0].attributes.runId = "b";
    // Only the query was too early.
    return read(item);
  };
  assertEquals(itemsOf(await look()), []);
  assertEquals(data.get("pass-main")!.lost, []);
});

Deno.test("healer: neither waiting, lost, failing nor new items starve one", async () => {
  const { add, look, drive } = factory();
  for (let n = 0; n < 12; n++) {
    add(`waits-${n}`, 600, { state: "approving" });
    add(`lost-${n}`, 600, { lost: 600 });
    add(`fails-${n}`, 500);
  }
  add("stuck", 60);
  // Those 12 began before it, and nothing else may come first.
  for (let pass = 1; pass <= 2; pass++) {
    for (let n = 0; n < 12; n++) add(`new-${pass}-${n}`, 21);
    const found = await look();
    assertEquals(found.items.length, 10);
    await drive(found);
    assertEquals(itemsOf(found).includes("acme-stuck"), pass === 2);
  }
});

Deno.test("healer: once tried, an item waits behind no endless stream of new ones", async () => {
  const { add, look, drive } = factory();
  add("stuck", 60);
  await drive(await look());
  // Twelve new ones at every pass, each due 21 minutes after it began.
  const real = Date.now;
  const start = real();
  try {
    for (let pass = 1; pass <= 40; pass++) {
      Date.now = () => start + pass * 5 * 60_000;
      for (let n = 0; n < 12; n++) add(`new-${pass}-${n}`, 0);
      const found = await look();
      await drive(found);
      if (itemsOf(found).includes("acme-stuck")) {
        // Nothing that began before its try is left, so it is at once.
        assertEquals(pass <= 5, true, `pass ${pass}`);
        return;
      }
    }
    throw new Error("It starved");
  } finally {
    Date.now = real;
  }
});

Deno.test("healer: one pass at a time, and a dead one is taken over", async () => {
  const { add, look, call, data } = factory();
  add("a", 90);
  const first = await look();
  const second = await look();
  assertEquals([second.turn, second.items], [0, []]);
  assertStringIncludes(second.why, "is running since");
  await call("report", { turn: second.turn });
  assertEquals(data.get("report-none")!.ok, true);
  // Its report ended nothing of the first.
  assertEquals((await call("try", { ...first, item: "acme-a" })).go, true);

  const pass = data.get("pass-main")!;
  data.set("pass-main", {
    ...pass,
    process: { ...pass.process as Fields, started: "long ago" },
  });
  const third = await look();
  assertEquals([third.turn, itemsOf(third)], [2, ["acme-a"]]);
  // The first one, if it still goes on, does nothing more.
  assertEquals((await call("try", { ...first, item: "acme-a" })).go, false);
  await call("failed", { turn: first.turn, item: "acme-a", run: "r" });
  await call("report", { turn: first.turn });
  assertEquals(data.get("report-none")!.ok, false);
  assertEquals(data.has("report-main"), false);
  assertEquals(data.get("pass-main")!.failed, []);
  assertEquals(data.get("pass-main")!.ended, undefined);
});

Deno.test("healer: where nobody can tell, a pass is over after minutes without a sign", async () => {
  const { add, look, data } = factory();
  add("a", 90);
  await look({ minutes: 30 });
  const pass = data.get("pass-main")!;
  const seen = (minutes: number) =>
    data.set("pass-main", {
      ...pass,
      process: { ...pass.process as Fields, computer: "another" },
      until: ago(minutes),
    });
  seen(-1);
  assertEquals((await look()).turn, 0);
  seen(1);
  assertEquals((await look()).turn, 2);
});

Deno.test("healer: says what moved, what did not and what failed", async () => {
  const { add, look, call } = factory();
  for (const id of ["moved", "still", "failed", "overtaken", "missed"]) {
    add(id, 90);
  }
  const { turn, items } = await look();
  assertEquals(items.length, 5);
  for (const id of ["moved", "still", "failed", "overtaken"]) {
    await call("try", { turn, item: `acme-${id}` });
  }
  for (const id of ["failed", "overtaken"]) {
    await call("failed", { turn, item: `acme-${id}`, run: `run-${id}` });
  }
  add("moved", 0, { version: 2 });
  add("overtaken", 0, { version: 2 });
  const { ok, why, ...answer } = await call("report", { turn });
  assertEquals(ok, false);
  assertStringIncludes(why, "workflow history get run-failed");
  assertEquals(answer, {
    tried: ["acme-moved", "acme-still", "acme-failed", "acme-overtaken"],
    moved: ["acme-moved", "acme-overtaken"],
    still: ["acme-still"],
    failed: [{ item: "acme-failed", run: "run-failed" }],
    missed: ["acme-missed"],
    lost: [],
    moving: [],
    unknown: [],
    dismissed: [],
    left: 0,
  });
  // One that a killed pass did not get to was not tried, so it comes first.
  assertEquals(itemsOf(await look())[0], "acme-missed");
});

Deno.test("healer: refuses before it drives anything when it cannot tell", async () => {
  const old = factory(null);
  old.add("a", 90);
  await assertRejects(() => old.look(), Error, "Copy it again");
  const confined = factory();
  confined.add("a", 90);
  confined.context.definitionRepository.findById = () =>
    Promise.reject(new Error("findById is not allowed here"));
  await assertRejects(() => confined.look(), Error, "rights of a caller");
  for (const { data } of [old, confined]) {
    assertEquals(data.has("pass-main"), false);
  }
  await assertRejects(() => old.look({ prefix: 'acme"-' }));
  await assertRejects(() => old.look({ next: "acme_ship" }));
});

Deno.test("healer: with nothing old enough it asks nobody", async () => {
  const { add, look, drive, counts } = factory();
  add("new", 1);
  assertEquals((await drive(await look())).ok, true);
  assertEquals(counts(), { asked: 0, looked: 0 });
});

/** Two that this checkout does not know, and one that it knows and is done. */
function withStrangers() {
  const its = factory();
  its.add("a", 90);
  its.add("b", 80);
  its.add("old", 9_000, { state: "done" });
  for (const id of ["a", "b"]) its.names.delete(id);
  return dismissing(its);
}

/** So many that it does not know, and no other. */
function factoryOf(count: number) {
  const its = factory();
  for (let n = 0; n < count; n++) its.add(`s${n}`, 90);
  its.names.clear();
  return dismissing(its);
}

function dismissing(its: ReturnType<typeof factory>) {
  const pass = async () => await its.drive(await its.look());
  return {
    ...its,
    pass,
    dismiss: (...items: string[]) =>
      its.call("dismiss", { items, reason: "Their clone is gone" }),
    dismissed: async () => {
      const { ok, dismissed, unknown } = await pass();
      return { ok, dismissed, unknown };
    },
  };
}
const A = { id: "a", item: "acme-a" };
const B = { id: "b", item: "acme-b" };

Deno.test("dismiss: a dismissed item fails no pass, and is still said", async () => {
  const { dismiss, dismissed, data } = withStrangers();
  assertEquals((await dismissed()).ok, false);
  await dismiss("a");
  assertEquals(await dismissed(), {
    ok: false,
    dismissed: [A],
    unknown: ["acme-b"],
  });
  await dismiss("b");
  for (let n = 0; n < 2; n++) {
    assertEquals(await dismissed(), {
      ok: true,
      dismissed: [A, B],
      unknown: [],
    });
  }
  const { at, ...kept } = data.get("dismissal-a")!;
  assertEquals(Number.isNaN(Date.parse(at as string)), false);
  assertEquals(kept, {
    ...A,
    state: "planning",
    reason: "Their clone is gone",
    by: { kind: "person", id: "unknown" },
    verified: false,
  });
});

Deno.test("dismiss: also where the checkout knows none of the items", async () => {
  const { add, names, look, dismiss, dismissed, pass } = withStrangers();
  names.clear();
  const error = await assertRejects(() => look(), Error);
  assertStringIncludes(
    error.message,
    `swamp behavior run healer-acme dismiss --input 'items:json=["a","b","old"]' --input reason=`,
  );
  await dismiss("a", "old");
  const left = await assertRejects(() => look(), Error, "none of the 1 items");
  assertStringIncludes(left.message, `'items:json=["b"]' --input reason=`);
  await dismiss("b");
  assertEquals((await dismissed()).ok, true);
  // The rest is not looked over.
  add("c", 70);
  names.delete("c");
  await assertRejects(() => look(), Error, "knows none of the 1 items");
  add("c", 70);
  assertEquals((await pass()).still, ["acme-c"]);
});

Deno.test("dismiss: the failed pass says the command, by ids alone", async () => {
  const { rows, pass } = withStrangers();
  rows.get("a")![0].modelName = "acme-'; echo hi; '";
  const { why } = await pass();
  const command = why.slice(why.indexOf("swamp behavior run"));
  assertEquals(
    command,
    `swamp behavior run healer-acme dismiss --input 'items:json=["a","b"]' --input reason="<why>"`,
  );
});

Deno.test("dismiss: an id that is none is not put into the command", async () => {
  const { add, names, pass } = withStrangers();
  const bad = "x'; echo hi; '";
  add(bad, 95, { stored: "acme-bad" });
  names.delete(bad);
  const { why } = await pass();
  assertEquals(why.includes("echo"), false);
  // Nor counted: no pass could ever name it.
  assertStringIncludes(why, `["a","b"]' --input reason="<why>"`);
  assertEquals(why.includes("without the other"), false);
});

Deno.test("dismiss: an item that moved comes back", async () => {
  const { add, names, dismiss, dismissed, data } = withStrangers();
  await dismiss("a", "b");
  assertEquals((await dismissed()).ok, true);
  // A moment ago, so the pass does not see it yet, and must not forget it.
  add("a", 1, { version: 2 });
  names.delete("a");
  assertEquals(await dismissed(), { ok: true, dismissed: [B], unknown: [] });
  assertEquals(Object.keys(data.get("dismissed-main")!.items as Fields), [
    "a",
    "b",
  ]);
  add("a", 90, { version: 2 });
  names.delete("a");
  assertEquals(await dismissed(), {
    ok: false,
    dismissed: [B],
    unknown: ["acme-a"],
  });
  assertEquals(Object.keys(data.get("dismissed-main")!.items as Fields), ["b"]);
});

Deno.test("dismiss: the id of an item that was deleted is dropped", async () => {
  const { add, names, rows, failing, dismiss, pass, data } = withStrangers();
  await dismiss("a", "b");
  const kept = () =>
    Object.keys(data.get("dismissed-main")!.items as Fields).sort();
  // One that moved a moment ago is there, also under another prefix.
  add("b", 1, { version: 2, stored: "other-b" });
  names.delete("b");
  rows.delete("a");
  failing.add("ids");
  assertEquals((await pass()).ok, true);
  assertEquals(kept(), ["a", "b"]);
  failing.clear();
  assertEquals((await pass()).ok, true);
  assertEquals(kept(), ["b"]);
  // Who dismissed it, and why, stays.
  assertEquals(data.get("dismissal-a")!.item, "acme-a");
});

Deno.test("dismiss: an item whose move is lost after it comes back", async () => {
  const { add, names, dismiss, dismissed } = withStrangers();
  await dismiss("a", "b");
  assertEquals((await dismissed()).ok, true);
  add("a", 90, { lost: 60 });
  names.delete("a");
  assertEquals(await dismissed(), {
    ok: false,
    dismissed: [B],
    unknown: ["acme-a"],
  });
  // It can be dismissed as it is now, and another lost move brings it back.
  await dismiss("a");
  assertEquals((await dismissed()).dismissed, [A, B]);
});

Deno.test("dismiss: swamp settling a recorded move brings nothing back", async () => {
  const { add, names, rows, dismiss, dismissed } = withStrangers();
  add("a", 90, { lost: 90 });
  names.delete("a");
  const [record, intent] = rows.get("a")!;
  record.attributes.runId = intent.attributes.runId;
  await dismiss("a", "b");
  assertEquals((await dismissed()).ok, true);
  intent.attributes.settled = true;
  assertEquals((await dismissed()).dismissed, [A, B]);
});

Deno.test("dismiss: an item that the checkout knows again is driven", async () => {
  const { names, dismiss, pass, data } = withStrangers();
  await dismiss("a", "b");
  names.set("a", "acme-a");
  const { tried, dismissed } = await pass();
  assertEquals([tried, dismissed], [["acme-a"], [B]]);
  // Not known once more, it is not left again without anybody saying so.
  names.delete("a");
  assertEquals((await pass()).ok, false);
  assertEquals(data.has("dismissal-a"), true);
});

Deno.test("dismiss: refuses all when one is known, none or another factory's", async () => {
  const { add, names, dismiss, data, call, context } = withStrangers();
  add("known", 90);
  await assertRejects(() => dismiss("a", "known"), Error, '"acme-known"');
  await assertRejects(() => dismiss("a", "nowhere"), Error, "the id nowhere");
  add("theirs", 90, { stored: "other-1" });
  names.delete("theirs");
  await assertRejects(() => dismiss("a", "theirs"), Error, "the id theirs");
  await assertRejects(() => dismiss());
  // Also when there is such an item.
  for (const bad of ["a b", "a'b", 'a"b']) {
    add(bad, 90, { stored: "acme-bad" });
    names.delete(bad);
    await assertRejects(() => dismiss(bad), Error, "invalid_format");
  }
  await assertRejects(() => call("dismiss", { items: ["a"], reason: " " }));
  // As swamp withholds it where a method has the rights of whoever asked.
  Object.assign(context, {
    definitionRepository: new Proxy({}, {
      get: () => {
        throw new Error("definitionRepository is not allowed here");
      },
    }),
  });
  await assertRejects(() => dismiss("a"), Error, "rights of a caller");
  assertEquals([...data.keys()].filter((it) => it.startsWith("dismiss")), []);
});

Deno.test("dismiss: a pass from before it was there goes on", async () => {
  const { data, look, call } = withStrangers();
  const { turn } = await look();
  const { unknownIds: _, dismissed: __, ...older } = data.get("pass-main")!;
  data.set("pass-main", older);
  const { ok, why, dismissed } = await call("report", { turn });
  assertEquals([ok, dismissed], [false, []]);
  assertEquals(why.includes("dismiss them"), false);
});

Deno.test("dismiss: one renamed to another prefix is neither named nor in the way", async () => {
  const { names, look, dismiss, dismissed } = withStrangers();
  names.clear();
  names.set("old", "other-old");
  const { message } = await assertRejects(() => look(), Error);
  assertStringIncludes(message, `'items:json=["a","b"]' `);
  await dismiss("a", "b");
  assertEquals((await dismissed()).ok, true);
});

Deno.test("dismiss: takes as many at once as the command names", async () => {
  const { add, names, look, dismiss, dismissed } = factoryOf(51);
  const { message } = await assertRejects(() => look(), Error);
  const ids: string[] = JSON.parse(message.match(/json=(\[.*?\])'/)![1]);
  assertEquals(ids.length, 50);
  assertStringIncludes(message, "(without the other 1, which a later pass");
  await assertRejects(() => dismiss(...ids, "s50"), Error, "too_big");
  await dismiss(...ids);
  await dismiss("s50");
  assertEquals((await dismissed()).ok, true);
  add("more", 90);
  names.delete("more");
  await assertRejects(() => look(), Error, `["more"]`);
});

Deno.test("dismiss: only a healer that heal named has it, and says its command", async () => {
  for (const name of ["healer-acme; echo hi", "Healer-acme", "acme"]) {
    const { context, pass, dismiss, data } = withStrangers();
    context.definition.name = name;
    const { ok, why } = await pass();
    assertEquals([ok, why.includes("dismiss")], [false, false]);
    await assertRejects(() => dismiss("a"), Error, "is not named as heal");
    assertEquals(data.has("dismissal-a"), false);
  }
});
