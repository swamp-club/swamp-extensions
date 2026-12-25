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

import { assert, assertEquals } from "@std/assert";
import { assertNeverMasked } from "./masked.ts";
import { z } from "zod";
import { errorCodeOf } from "../lib/errors.ts";
import { type LedgerModel } from "./ledger_host.ts";
import { DeliverySchema, IntakeSchema } from "../slot_lib/source.ts";
import { SlotHost } from "./slot_host.ts";

/** One event, for a source to be given as its sender would. */
export interface Happened {
  id: string;
  signal: string;
  status: "firing" | "resolved";
  /** Minutes since the case's own start. */
  minute: number;
  title?: string;
}

/** What the suite needs to know about a source to test it. */
export interface SourceCase {
  model: LedgerModel;
  /** Valid settings, with a window of 60 minutes. */
  settings: Record<string, unknown>;
  /** Other valid ones. */
  otherSettings: Record<string, unknown>;
  /** Settings the source refuses. */
  badSettings: Record<string, unknown>[];
  /** The payload that says all of these happened. */
  payload(events: readonly Happened[]): unknown;
  /** Payloads that hold a good event and one that lacks something. */
  badPayloads: unknown[];
}

const START = Date.parse("2026-01-01T00:00:00Z");
const NAME = "alerts";
type Delivery = z.infer<typeof DeliverySchema>;

/** Stops a method just before one of its writes, as a kill would. */
class Killed extends Error {}

class SourceHost extends SlotHost {
  writes = 0;
  killBefore = Infinity;

  constructor(readonly test: SourceCase, settings = test.settings) {
    super(NAME, { model: guarded(test.model, () => this), settings });
  }

  async receive(delivery: string, ...events: Happened[]): Promise<Delivery> {
    await this.run("receive", {
      payload: this.test.payload(events),
      delivery,
    });
    return this.delivered(delivery);
  }

  delivered(delivery: string): Delivery {
    const record = this.records.get(`delivery-${delivery}`);
    assert(record, `delivery: it saved no "delivery-${delivery}"`);
    return DeliverySchema.parse(record.attributes);
  }

  intake(item: string) {
    return IntakeSchema.parse(this.records.get(`intake-${item}`)?.attributes);
  }

  /** Everything saved, without the settings. */
  saved(): string {
    return JSON.stringify(
      [...this.records].filter(([name]) => !name.startsWith("settings-"))
        .map(([name, { attributes }]) => [name, attributes]),
    );
  }
}

/** The model with every write counted, so a run can be killed at one. */
function guarded(model: LedgerModel, host: () => SourceHost): LedgerModel {
  return {
    ...model,
    methods: Object.fromEntries(
      Object.entries(model.methods).map(([name, method]) => [name, {
        ...method,
        execute: (args: never, context: never) => {
          const { writeResource, ...rest } = context as {
            writeResource(...args: unknown[]): Promise<unknown>;
          };
          return method.execute(args, {
            ...rest,
            writeResource: (...write: unknown[]) => {
              const it = host();
              if (++it.writes >= it.killBefore) throw new Killed("killed");
              return writeResource(...write);
            },
          } as never);
        },
      }]),
    ),
  };
}

async function refusal(run: Promise<unknown>): Promise<string | undefined> {
  try {
    await run;
    return undefined;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/** Runs `source@1`. Each failure names the rule it broke, as `repeat: ...`. */
export async function assertSourceConformance(test: SourceCase): Promise<void> {
  const fresh = async (settings = test.settings) => {
    const host = new SourceHost(test, settings);
    await host.run("open");
    return host;
  };
  const event = (
    id: string,
    minute: number,
    status: Happened["status"] = "firing",
    signal = "disk",
  ): Happened => ({ id, minute, status, signal });
  const onlyItem = ({ items }: Delivery, rule: string) => {
    assertEquals(items.length, 1, `${rule}: expected one item`);
    return items[0].item;
  };

  // methods: the ones every workflow can count on.
  for (const name of ["open", "receive", "resolve", "undelivered", "repin"]) {
    assert(test.model.methods[name], `methods: there is no "${name}"`);
  }

  // names: swamp fills an argument nobody gave from the setting of that name.
  for (const [name, method] of Object.entries(test.model.methods)) {
    const { shape } = method.arguments as unknown as { shape: object };
    for (const argument of Object.keys(shape)) {
      assert(
        !Object.hasOwn(test.settings, argument),
        `names: ${name} takes "${argument}", which is also a setting`,
      );
    }
  }

  // open: nothing is taken in before it, and it takes its settings once.
  {
    const host = new SourceHost(test);
    assert(
      await refusal(host.receive("d1", event("a", 0))),
      "open: it took a payload before it was opened",
    );
    assertEquals(host.records.size, 0, "open: a refused payload saved data");
    await host.run("open");
    await host.run("open");
    host.settings = test.otherSettings;
    assertEquals(
      errorCodeOf(await refusal(host.run("open")) ?? ""),
      "already_open",
      "open: replaced settings that were in use",
    );
    await host.run("repin", { settings: test.otherSettings });
    await host.run("open");
    host.settings = test.settings;
    assertEquals(
      errorCodeOf(await refusal(host.run("open")) ?? ""),
      "already_open",
      "open: accepted the settings from before a repin",
    );
    for (const settings of test.badSettings) {
      const bad = await refusal((async () => {
        await new SourceHost(test, settings).run("open");
      })());
      assert(bad, `open: accepted ${JSON.stringify(settings)}`);
      assert(
        await refusal(host.run("repin", { settings })),
        `repin: accepted ${JSON.stringify(settings)}`,
      );
    }
  }

  // event and record: what comes in is saved, and nothing else is called.
  {
    const host = await fresh();
    const delivery = await host.receive("d1", {
      ...event("a", 0),
      title: "Disk full",
    });
    const item = onlyItem(delivery, "record");
    const [touched] = delivery.items;
    assertEquals(
      [touched.accepted, touched.receipt.behavior, delivery.accepted],
      [1, NAME, 1],
      "record: the delivery does not say what was new",
    );
    const { version } = host.records.get(touched.receipt.name)!;
    assertEquals(
      touched.receipt.version,
      version,
      "record: the receipt names another version",
    );
    const intake = host.intake(item);
    assertEquals(
      [intake.item, intake.seq, intake.signals.disk?.status],
      [item, 1, "firing"],
      "event: it was not saved as it happened",
    );
    assertEquals(
      intake.events[0].untrusted.title,
      "Disk full",
      "event: the sender's text is not under untrusted",
    );
    assertEquals(host.called, [], "record: it called something");
  }

  // refused: one event that cannot be read refuses them all, and saves nothing.
  for (const payload of [...test.badPayloads, null, undefined, "text", 7]) {
    const host = await fresh();
    assert(
      await refusal(host.run("receive", { payload, delivery: "d1" })),
      `refused: it accepted ${JSON.stringify(payload)}`,
    );
    assertEquals(host.saved(), "[]", "refused: a refused payload saved data");
  }

  // repeat: the same event again adds nothing, and is still handed on.
  {
    const host = await fresh();
    const first = onlyItem(await host.receive("d1", event("a", 0)), "repeat");
    const before = JSON.stringify(host.intake(first));
    const again = await host.receive("d2", event("a", 0), event("a", 0));
    assertEquals(
      [onlyItem(again, "repeat"), again.accepted, again.repeated],
      [first, 0, 2],
      "repeat: the same event counted twice",
    );
    assertEquals(
      JSON.stringify(host.intake(first)),
      before,
      "repeat: the same event changed something",
    );
  }

  // window: a signal keeps its item until the window after it resolved is over.
  for (
    const [minute, joins] of [[11, true], [69, true], [70, true], [71, false]]
  ) {
    const host = await fresh();
    const first = onlyItem(await host.receive("d1", event("a", 0)), "window");
    await host.receive("d2", event("b", 10, "resolved"));
    const late = await host.receive("d3", event("c", Number(minute)));
    const rule = `window: ${Number(minute) - 10} minutes after it resolved`;
    assertEquals(onlyItem(late, rule) === first, joins, rule);
    const { events } = host.intake(onlyItem(late, rule));
    assertEquals(events.at(-1)?.reopened, joins, `${rule}, reopened is wrong`);
    // A late repeat still belongs to the item it was on.
    const repeat = await host.receive("d4", event("b", 10, "resolved"));
    assertEquals(
      [onlyItem(repeat, rule), repeat.accepted],
      [first, 0],
      `${rule}, a repeat went to another item`,
    );
  }
  {
    const host = await fresh();
    const first = onlyItem(await host.receive("d1", event("a", 0)), "window");
    assertEquals(
      onlyItem(await host.receive("d2", event("b", 10_000)), "window"),
      first,
      "window: an item still firing was left for a new one",
    );
  }

  // late: an event older than the last one changes no status.
  {
    const host = await fresh();
    const item = onlyItem(
      await host.receive("d1", event("a", 0), event("b", 20, "resolved")),
      "late",
    );
    await host.receive("d2", event("c", 5));
    const { signals, seq } = host.intake(item);
    assertEquals(
      [signals.disk.status, seq],
      ["resolved", 3],
      "late: an older event changed the status, or was not kept",
    );
  }

  // unmatched: a resolution of something unknown opens nothing.
  {
    const host = await fresh();
    const { items, unmatched } = await host.receive(
      "d1",
      event("a", 0, "resolved"),
    );
    assertEquals(
      [items.length, unmatched.length],
      [0, 1],
      "unmatched: a resolved event opened an item, or was not reported",
    );
  }

  // apart: signals never cross, whatever order they arrive in.
  {
    const host = await fresh();
    const both = await host.receive(
      "d1",
      event("a", 0),
      event("b", 0, "firing", "cpu"),
    );
    assertEquals(both.items.length, 2, "apart: two signals share an item");
    const other = await fresh();
    const cpu = await other.receive("d1", event("b", 0, "firing", "cpu"));
    const disk = await other.receive("d2", event("a", 0));
    assertEquals(
      [disk, cpu].map((d) => onlyItem(d, "apart")),
      both.items.map(({ item }) => item),
      "apart: an item's name depends on the order things arrive in",
    );
  }

  // resolve: a person closing an item starts its window.
  {
    const host = await fresh();
    const item = onlyItem(await host.receive("d1", event("a", 0)), "resolve");
    for (const [delivery, accepted] of [["d2", 1], ["d3", 0]] as const) {
      await host.run("resolve", { item, delivery });
      assertEquals(
        host.delivered(delivery).items.map((i) => [i.item, i.accepted]),
        [[item, accepted]],
        "resolve: it was not handed on, or counted twice",
      );
    }
    const intake = host.intake(item);
    assertEquals(
      [intake.signals.disk.status, intake.events.at(-1)?.byHand],
      ["resolved", true],
      "resolve: something is still firing",
    );
    assert(
      await refusal(host.run("resolve", { item: "other-1", delivery: "d4" })),
      "resolve: it accepted an item it doesn't have",
    );
  }

  // killed: stopped before any of its writes, the same call again ends the same.
  {
    const start = [event("a", 0), event("b", 10, "resolved")];
    // New items for one signal, one after another, and a first for another.
    const next = [
      event("c", 500),
      event("d", 510, "resolved"),
      event("e", 1000),
      event("f", 1010, "resolved"),
      event("g", 1500),
      event("h", 500, "firing", "cpu"),
    ];
    const plain = await fresh();
    await plain.receive("d1", ...start);
    await plain.receive("d2", ...next);
    const shape = (host: SourceHost) =>
      [...host.records.values()].flatMap(({ name, attributes }) => {
        if (!name.startsWith("intake-")) return [];
        const { item, seq, seen, signals } = IntakeSchema.parse(attributes);
        return [
          JSON.stringify([
            item,
            seq,
            seen,
            Object.entries(signals).map(([id, { status, at }]) => [
              id,
              status,
              at,
            ]),
          ]),
        ];
      }).sort();
    for (let nth = 1;; nth++) {
      const host = await fresh();
      await host.receive("d1", ...start);
      host.writes = 0;
      host.killBefore = nth;
      const died = await refusal(host.receive("d2", ...next));
      host.killBefore = Infinity;
      const again = await host.receive("d2", ...next);
      assertEquals(
        shape(host),
        shape(plain),
        `killed: before write ${nth}, trying again came to something else`,
      );
      assertEquals(
        again.items.map(({ item }) => item).sort(),
        plain.delivered("d2").items.map(({ item }) => item).sort(),
        `killed: before write ${nth}, trying again did not hand everything on`,
      );
      if (!died) {
        assert(nth > 3, "killed: it saves in fewer steps than this can test");
        break;
      }
    }
  }

  // killed: nor may an item lose anything when run after run is stopped.
  for (let nth = 1, died = true; died; nth++) {
    const host = await fresh();
    await host.receive("d1", event("a0", 0), event("b0", 10, "resolved"));
    died = false;
    const had = new Map<string, string[]>();
    for (let round = 1; round <= 4; round++) {
      host.writes = 0;
      // The last one is left to finish.
      host.killBefore = round < 4 ? nth : Infinity;
      const run = host.receive(
        `d${round + 1}`,
        event(`a${round}`, round * 500),
        event(`b${round}`, round * 500 + 10, "resolved"),
      );
      if (await refusal(run)) died = true;
      for (const { name, attributes } of host.records.values()) {
        if (!name.startsWith("intake-")) continue;
        const { seen } = IntakeSchema.parse(attributes);
        const lost = (had.get(name) ?? []).filter((id) => !seen.includes(id));
        assertEquals(
          lost,
          [],
          `killed: ${name} lost events after ${round} runs, each stopped before write ${nth}`,
        );
        had.set(name, seen);
      }
    }
    assert(nth < 100, "killed: it never finishes");
  }

  // time: one that does not sort like the others is refused.
  {
    const host = await fresh();
    const beyond = (Date.parse("+055840-01-01T00:00:00Z") - START) / 60_000;
    assert(
      await refusal(host.receive("d1", event("a", beyond))),
      "time: it accepted a year past 9999",
    );
    assertEquals(host.saved(), "[]", "time: a refused payload saved data");
  }

  // masked: no event is judged by what swamp writes in place of a secret.
  await assertNeverMasked({
    model: test.model,
    settings: test.settings,
    given: "created",
  });
}
