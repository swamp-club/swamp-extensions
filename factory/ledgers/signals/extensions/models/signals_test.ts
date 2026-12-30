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
import { assertMakerConformance } from "../../../../_shared/testing/maker_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import type { CalledBy, DataRecord } from "./_lib/factory/context.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./signals.ts";

const SOURCE = { type: "@swamp/factory/source-payload", name: "grafana" };
const SETTINGS = { source: SOURCE };
const START = Date.parse("2026-01-01T00:00:00Z");
const time = (minute: number) =>
  new Date(START + minute * 60_000).toISOString();

/** The real item, called by type: its own settings come with the call. */
class CalledItem extends RealItem {
  override call(options: {
    definition: string;
    method: string;
    arguments?: Record<string, unknown>;
  }, calledBy?: CalledBy) {
    const { noteSources, ...args } = options.arguments ?? {};
    if (noteSources) this.settings = { noteSources };
    return super.call({ ...options, arguments: args }, calledBy);
  }
}

type Happened = [
  signal: string,
  status: "firing" | "resolved",
  more?: Record<string, unknown>,
];

/** The source's record after these events, as `source@1` saves it. */
function intake(events: readonly Happened[], item = "wi-1") {
  const signals: Record<string, Record<string, unknown>> = {};
  const all = events.map(([signal, status, more], i) => {
    const isNewSignal = !(signal in signals);
    signals[signal] = {
      status,
      at: time(i),
      firstSeen: signals[signal]?.firstSeen ?? time(i),
      lastSeen: time(i),
    };
    return {
      id: `event ${i + 1}`,
      signal,
      status,
      at: time(i),
      receivedAt: time(i),
      seq: i + 1,
      isNewSignal,
      reopened: false,
      late: false,
      untrusted: { title: "Disk full", fields: { n: i }, cut: false },
      ...more,
    };
  });
  return { item, seq: all.length, signals, events: all };
}

function save(
  host: LedgerHost,
  version: number,
  attributes: Record<string, unknown>,
  more: Partial<DataRecord> = {},
): void {
  const records = host.records.get("grafana") ?? [];
  records.push({
    name: "intake-wi-1",
    version,
    modelType: SOURCE.type,
    createdAt: time(version),
    attributes,
    ...more,
  });
  host.records.set("grafana", records);
}

const record = (version: number, more: Record<string, unknown> = {}) => ({
  method: "record",
  arguments: {
    receipt: { behavior: "grafana", name: "intake-wi-1", version, ...more },
  },
});

function setUp(settings: Record<string, unknown> = SETTINGS) {
  const item = new CalledItem("wi-1");
  const host = new LedgerHost(model, "wi-1-signals", settings, item);
  const summary = () => {
    const note = item.noteOf("signals", "event");
    assert(note?.summary, "no summary");
    return note.summary;
  };
  return { item, host, summary };
}

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

Deno.test("signals: passes ledger@1 against the real item", async () => {
  const happened: Happened[] = [
    ["disk", "firing"],
    ["disk", "resolved"],
    ["disk", "firing"],
  ];
  await assertMakerConformance({
    model,
    ledger: "signals",
    kind: "event",
    item: (name) => new CalledItem(name),
    settings: SETTINGS,
    stricterSettings: {
      source: SOURCE,
      item: { noteSources: ["@local/approval"] },
    },
    badSettings: [
      { settings: { source: "grafana" }, code: "settings_invalid" },
      {
        settings: { source: { ...SOURCE, type: "Not A Type" } },
        code: "settings_invalid",
      },
    ],
    incompleteSettings: [{}, { item: {} }],
    prepare: (host) =>
      happened.forEach((_, i) =>
        save(host, i + 1, intake(happened.slice(0, i + 1)))
      ),
    method: "record",
    write: (version) => record(version),
    repeats: true,
    calls: ["show", "open"],
    isBlocked: ({ count }) => typeof count !== "number",
  });
});

Deno.test("signals: opens the item for the first event, and once", async () => {
  const { item, host } = setUp();
  save(host, 1, intake([["disk", "firing"]]));
  save(host, 2, intake([["disk", "firing"], ["disk", "resolved"]]));
  await host.run(record(1));
  const opened = item.data.get("item-main");
  assertEquals(
    [opened?.title, opened?.source],
    ["Disk full", { slot: "grafana", ref: "disk" }],
  );
  // The first call must move no state (swamp-club#6370).
  assertEquals(host.called[0], "wi-1.show");
  await host.run(record(2));
  assertEquals(host.called.filter((c) => c === "wi-1.open").length, 1);
});

Deno.test("signals: the note says what is still firing", async () => {
  const { host, summary } = setUp();
  save(host, 1, intake([["disk", "firing"], ["cpu", "firing"]]));
  save(
    host,
    2,
    intake([["disk", "firing"], ["cpu", "firing"], ["disk", "resolved"]]),
  );
  save(
    host,
    3,
    intake([
      ["disk", "firing"],
      ["cpu", "firing"],
      ["disk", "resolved"],
      ["cpu", "resolved"],
    ]),
  );
  const seen = [];
  for (const version of [1, 2, 3]) {
    await host.run(record(version));
    const { firing, resolved, allResolved, count, event } = summary();
    seen.push([
      firing,
      resolved,
      allResolved,
      count,
      (event as { isNewSignal: boolean }).isNewSignal,
    ]);
  }
  assertEquals(seen, [
    [2, 0, false, 2, true],
    [1, 1, false, 3, false],
    [0, 2, true, 4, false],
  ]);
});

Deno.test("signals: a later record makes good one that never arrived", async () => {
  const { host, summary } = setUp();
  const events: Happened[] = [
    ["disk", "firing"],
    ["disk", "resolved"],
    ["disk", "firing"],
  ];
  save(host, 1, intake(events.slice(0, 1)));
  save(host, 3, intake(events));
  await host.run(record(3));
  assertEquals([summary().count, summary().firing], [3, 1]);
  assertEquals((host.data.get("state-main")?.events as unknown[]).length, 3);
  // The one that comes late has nothing new, so it calls nobody.
  const calls = host.called.length;
  await host.run(record(1));
  assertEquals([summary().count, host.called.length], [3, calls]);
});

Deno.test("signals: a version swamp no longer keeps is read from a later one", async () => {
  const { host, summary } = setUp();
  save(host, 30, intake([["disk", "firing"], ["disk", "resolved"]]));
  await host.run(record(2));
  assertEquals(summary().count, 2);
  // An older one than named would miss what the receipt is about.
  await refused(host.run(record(31)), "receipt_invalid");
});

Deno.test("signals: a source that had the name before counts for nothing", async () => {
  const { host, summary } = setUp();
  const older = { modelId: "the older one", createdAt: time(59) };
  const lost = intake([["disk", "firing"], ["disk", "resolved"]]);
  save(host, 1, lost, older);
  save(host, 4, lost, older);
  await refused(host.run(record(1)), "receipt_invalid");
  save(host, 1, intake([["disk", "firing"]]));
  await host.run(record(1));
  assertEquals(summary().count, 1);

  const { host: confined } = setUp();
  save(confined, 1, intake([["disk", "firing"]]));
  confined.looksUp = false;
  await refused(confined.run(record(1)), "receipt_invalid");
});

Deno.test("signals: takes only its own source's records about this item", async () => {
  const good = intake([["disk", "firing"]]);
  for (
    const [name, call, more, attributes] of [
      ["another behavior", record(1, { behavior: "other" }), {}, good],
      ["no version", record(1, { version: undefined }), {}, good],
      ["another type", record(1), { modelType: "@local/fake" }, good],
      ["another item", record(1), {}, { ...good, item: "wi-2" }],
      ["no events", record(1), {}, { ...good, events: [] }],
      ["another record", record(1, { name: "intake-wi-2" }), {}, good],
    ] as const
  ) {
    const { host } = setUp();
    save(host, 1, attributes, more);
    await refused(host.run(call), "receipt_invalid");
    assertEquals([host.data.size, host.called], [0, []], name);
  }
});

Deno.test("signals: keeps what the sender wrote apart", async () => {
  const { item, host, summary } = setUp();
  save(
    host,
    1,
    intake([["disk", "firing", {
      untrusted: {
        title: "  ",
        url: "https://x",
        fields: { note: "HOSTILE" },
        cut: true,
      },
    }]]),
  );
  await host.run(record(1));
  const { untrusted, ...rest } = summary();
  assertEquals(untrusted, {
    title: "  ",
    url: "https://x",
    fields: { note: "HOSTILE" },
    cut: true,
  });
  assert(!JSON.stringify(rest).includes("HOSTILE"));
  assertEquals(item.data.get("item-main")?.title, "disk");
});

Deno.test("signals: a failure at any call is finished by the same call", async () => {
  class Failing extends CalledItem {
    left = Infinity;
    override call(...args: Parameters<CalledItem["call"]>) {
      if (--this.left < 0) {
        return Promise.resolve({
          ok: false as const,
          error: { message: "killed" },
        });
      }
      return super.call(...args);
    }
  }
  // show, open, advance, a pending note, and the note.
  for (let nth = 0; nth < 5; nth++) {
    const item = new Failing("wi-1");
    const host = new LedgerHost(model, "wi-1-signals", SETTINGS, item);
    save(host, 1, intake([["disk", "firing"]]));
    save(host, 2, intake([["disk", "firing"], ["disk", "resolved"]]));
    item.left = nth;
    await assertRejects(() => host.run(record(1)), Error, "killed");
    assertEquals(item.noteOf("signals", "event")?.summary, undefined);
    assertEquals(host.data.has("reported-main"), false);
    item.left = Infinity;
    await host.run(record(1));
    assertEquals(item.noteOf("signals", "event")?.summary?.count, 1);
    // The second event: show, advance, pending, note. No old note may stand.
    item.left = Math.min(nth, 3);
    await assertRejects(() => host.run(record(2)), Error, "killed");
    if (nth >= 2) {
      assertEquals(item.noteOf("signals", "event")?.summary, undefined);
    }
    item.left = Infinity;
    await host.run(record(2));
    assertEquals(item.noteOf("signals", "event")?.summary?.allResolved, true);
    assertEquals(host.data.get("reported-main")?.seq, 2);
  }
});

Deno.test("signals: a note stays small however many signals there are", async () => {
  const { host, summary } = setUp();
  save(
    host,
    1,
    intake(Array.from({ length: 80 }, (_, i) => [`s${i}`, "firing"])),
  );
  await host.run(record(1));
  assertEquals(
    [summary().firing, (summary().signals as unknown[]).length, summary().more],
    [80, 50, 30],
  );
});

Deno.test("signals: prepare saves nothing and calls nobody", async () => {
  const { host } = setUp();
  await host.run({ method: "prepare", arguments: {} });
  assertEquals([host.data.size, host.called], [0, []]);
});

Deno.test("signals: says how many events it could not get", async () => {
  const { host, summary } = setUp();
  const all: Happened[] = Array.from(
    { length: 60 },
    (_, i) => ["disk", i % 2 ? "resolved" : "firing"],
  );
  save(host, 1, intake(all.slice(0, 1)));
  await host.run(record(1));
  assertEquals([summary().count, summary().missed], [1, 0]);
  // A source keeps only its newest events in full.
  const late = intake(all);
  save(host, 60, { ...late, events: late.events.slice(-50) });
  await host.run(record(60));
  assertEquals(
    [summary().count, summary().missed, summary().firstSeen],
    [60, 9, time(0)],
  );
});

Deno.test("signals: knows when the first came, though it is late itself", async () => {
  const { host, summary } = setUp();
  const late = intake(Array.from({ length: 60 }, () => ["disk", "firing"]));
  save(host, 60, { ...late, events: late.events.slice(-50) });
  await host.run(record(60));
  assertEquals([summary().missed, summary().firstSeen], [10, time(0)]);
});

Deno.test("signals: on a remote worker the item is opened once", async () => {
  const { host, summary } = setUp();
  host.remote = true;
  save(host, 1, intake([["disk", "firing"]]));
  save(host, 2, intake([["disk", "firing"], ["disk", "resolved"]]));
  await host.run(record(1));
  assertEquals(summary().firing, 1);
  await host.run(record(2));
  assertEquals([summary().firing, summary().count], [0, 2]);
  assertEquals(
    host.called.filter((call) => call.endsWith(".open")).length,
    1,
  );
});
