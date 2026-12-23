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
import { errorCodeOf } from "../lib/errors.ts";
import { FakeItem, type SuiteItem } from "./fake_item.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";

/** What the suite needs to know about a ledger that lends out a resource. */
export interface ResourceCase {
  model: LedgerModel;
  /** The ledger's name, which is also its note's source: `lease-acme-42`. */
  name: string;
  /** Valid settings that let anybody break, and minutes it lends for by them. */
  settings: Record<string, unknown>;
  minutes: number;
  /** Valid settings by which nobody may break. */
  stricterSettings: Record<string, unknown>;
  /** Settings the ledger refuses, and the code it refuses them with. */
  badSettings: { settings: Record<string, unknown>; code: string }[];
  /** An item of this name that hears from the ledger; in memory if left out. */
  item?(name: string): SuiteItem;
}

const KIND = "plan";

/** Several items behind one `runModel`, some of which may be gone. */
class Items implements SuiteItem {
  readonly name = "";
  failNoteIn = 0;
  readonly #items: ReadonlyMap<string, SuiteItem>;
  readonly gone = new Set<string>();

  constructor(items: SuiteItem[]) {
    this.#items = new Map(items.map((item) => [item.name, item]));
  }
  of(name: string): SuiteItem {
    return this.#items.get(name)!;
  }
  advance(): never {
    throw new Error("Advance one of the items");
  }
  noteOf(): undefined {}
  call: SuiteItem["call"] = async (options, calledBy) => {
    const fails = this.failNoteIn > 0 && --this.failNoteIn === 0;
    const item = this.#items.get(options.definition);
    if (fails || !item || this.gone.has(options.definition)) {
      const message = fails ? "lock timeout" : "There is no such behavior";
      return { ok: false, error: { message } };
    }
    return await item.call(options, calledBy);
  };
}

/** Runs `test` as if it were this many minutes later, by `Date.now`. */
export async function later<T>(
  minutes: number,
  test: () => Promise<T>,
): Promise<T> {
  const real = Date.now;
  Date.now = () => real() + minutes * 60_000;
  try {
    return await test();
  } finally {
    Date.now = real;
  }
}

/** The code a call was refused with, or undefined when it was not. */
export async function codeOf(run: Promise<void>): Promise<string | undefined> {
  try {
    await run;
  } catch (error) {
    const message = (error as Error).message;
    return errorCodeOf(message) ?? message;
  }
}

/**
 * Runs `ledger@1` on a ledger that is named after a resource instead of an
 * item, and gives it to one holder at a time. The ledger must read the time
 * from `Date.now()`, which the suite moves. Each failure names the rule it
 * broke, as `one holder: ...`.
 */
export async function assertResourceConformance(
  test: ResourceCase,
): Promise<void> {
  const { model, name, minutes } = test;

  async function setUp(settings = test.settings) {
    const items = new Items(
      ["wi-1", "wi-2"].map((id) => test.item?.(id) ?? new FakeItem(id)),
    );
    const subjects = {
      one: await items.of("wi-1").advance(KIND, "v1"),
      two: await items.of("wi-2").advance(KIND, "v1"),
    };
    const host = new LedgerHost(model, name, settings, items);
    const call = (method: string, args: Record<string, unknown> = {}) =>
      host.run({ method, arguments: args });
    const turnOf = (record: string) =>
      host.data.get(record) as { turn: number; subject: string } | undefined;
    return {
      items,
      host,
      call,
      ...subjects,
      acquire: (subject: string) => call("acquire", { subject }),
      noteOf: (id: string) => items.of(id).noteOf(name, KIND),
      last: () => turnOf("lease-main"),
      saved: () => JSON.stringify([...host.data]),
    };
  }
  const held = async () => {
    const it = await setUp();
    await it.acquire(it.one);
    return { ...it, mine: { subject: it.one, turn: 1 } };
  };

  // methods: the ones every caller can count on.
  for (
    const method of [
      ...["open", "repin", "show"],
      ...["acquire", "renew", "release", "break"],
    ]
  ) assert(model.methods[method], `methods: there is no "${method}"`);
  assertEquals(model.methods.show.kind, "read", "methods: show is not a read");

  // one holder: nobody else gets it, not even another run for the same item.
  {
    const { call, acquire, last, noteOf, saved, one, two, mine } = await held();
    assertEquals(last()?.turn, 1, "one holder: the first turn is not 1");
    const before = saved();
    for (const subject of [two, one]) {
      assertEquals(await codeOf(acquire(subject)), "lease_held", "one holder:");
    }
    assertEquals(saved(), before, "one holder: a refused acquire saved data");
    assertEquals(
      noteOf("wi-2"),
      undefined,
      "one holder: a refusal left a note",
    );
    await later(minutes - 1, async () => {
      assertEquals(await codeOf(acquire(two)), "lease_held", "one holder:");
      await call("renew", mine);
    });
    await later(minutes + 1, async () => {
      assertEquals(
        await codeOf(acquire(two)),
        "lease_held",
        "renew: it did not last longer",
      );
    });
  }

  // note and author: what a holder's item is told, and who it was.
  {
    const { call, noteOf, host, mine } = await held();
    const note = noteOf("wi-1");
    assertEquals(
      [note?.current, note?.summary?.held, note?.summary?.turn],
      [true, true, 1],
      "note: it does not say who holds the lease",
    );
    assert(
      Date.parse(String(note?.summary?.until)) > Date.now(),
      "note: it does not say until when",
    );
    const { by, verified } = host.data.get("lease-main") as {
      by: { id: string };
      verified: boolean;
    };
    assertEquals(
      [by.id, verified],
      ["tester", false],
      "author: a user's sign-in must be named and stay unverified",
    );
    await call("release", mine);
    assertEquals(noteOf("wi-1")?.summary?.held, false, "note: still held");
  }

  // old turn: whoever lost the lease can do nothing with it.
  {
    const { call, acquire, last, saved, one, two, mine } = await held();
    await call("release", mine);
    await call("release", mine);
    assertEquals(
      await codeOf(call("renew", mine)),
      "lease_lost",
      "old turn: a released one was renewed",
    );
    await acquire(two);
    assertEquals(last()?.turn, 2, "old turn: the number did not go up");
    const before = saved();
    for (const method of ["renew", "release"]) {
      for (const claim of [mine, { subject: one, turn: 2 }]) {
        assertEquals(
          await codeOf(call(method, claim)),
          "lease_lost",
          `old turn: it could ${method}`,
        );
      }
    }
    assertEquals(saved(), before, "old turn: a refused call saved data");
  }

  // expired: free for the next one, and until then still its holder's.
  {
    const { call, acquire, last, two, mine } = await held();
    await later(minutes + 1, async () => {
      assertEquals(
        await codeOf(call("renew", mine)),
        undefined,
        "expired: its last holder could not go on with it",
      );
      assertEquals(await codeOf(acquire(two)), "lease_held", "expired:");
    });
    await later(2 * minutes + 2, async () => {
      assertEquals(
        await codeOf(acquire(two)),
        undefined,
        "expired: the next one could not acquire it",
      );
      assertEquals(last()?.turn, 2);
      assertEquals(
        await codeOf(call("renew", mine)),
        "lease_lost",
        "expired: it was renewed after somebody took it",
      );
    });
  }

  // ending: it never needs the item, which may be final or gone.
  {
    const ways: [
      string,
      number,
      (it: Awaited<ReturnType<typeof held>>) => Promise<void>,
    ][] = [
      ["release", 0, ({ call, mine }) => call("release", mine)],
      ["break", 0, ({ call }) => call("break", { reason: "stuck" })],
      ["acquire", minutes + 1, () => Promise.resolve()],
    ];
    for (const [way, after, finish] of ways) {
      const it = await held();
      it.items.gone.add("wi-1");
      await later(after, async () => {
        assertEquals(
          await codeOf(finish(it)),
          undefined,
          `ending: ${way} failed since the item was gone`,
        );
        assertEquals(
          await codeOf(it.acquire(it.two)),
          undefined,
          `ending: ${way} did not free it`,
        );
      });
    }
  }

  // note failure: an acquire that failed leaves nobody holding it.
  for (const nth of [1, 2]) {
    const { items, acquire, one, two } = await setUp();
    items.failNoteIn = nth;
    assert(
      await codeOf(acquire(one)),
      `note failure: an acquire whose note ${nth} failed looked finished`,
    );
    assertEquals(
      await codeOf(acquire(two)),
      undefined,
      "note failure: it stayed held",
    );
  }

  // killed: a run cut off anywhere, with or without what it had saved, needs
  // nobody to put it right.
  for (const keeps of [true, false]) {
    for (const nth of [1, 2]) {
      for (const method of ["acquire", "renew", "release"]) {
        const it = await (method === "acquire" ? setUp() : held());
        const { host, call, acquire, noteOf, one, two } = it;
        const mine = { subject: one, turn: 1 };
        const run = () =>
          method === "acquire" ? acquire(one) : call(method, mine);
        const rule = `killed: a ${method} after call ${nth}`;
        Object.assign(host, { dieAfterCall: nth, keepsKilled: keeps });
        const cut = await codeOf(run());
        // A release calls the item only once.
        if (method === "release" && nth === 2) continue;
        assertEquals(cut, "killed", `${rule} was not cut off`);
        if (method !== "acquire") {
          assertEquals(await codeOf(run()), undefined, `${rule} stops it`);
          assertEquals(
            noteOf("wi-1")?.summary?.held,
            method === "renew",
            `${rule} left the wrong note`,
          );
        }
        assertEquals(
          await codeOf(acquire(two)),
          method === "renew" ? "lease_held" : undefined,
          `${rule} decides wrongly who may have it`,
        );
        // With its record lost, nothing is left to correct the note from.
        if (method === "acquire" && keeps) {
          assert(!noteOf("wi-1")?.summary?.held, `${rule} still looks held`);
        }
      }
    }
  }

  // stale: only for a current subject, and no longer once the item moved on.
  {
    const { items, call, acquire, saved, one, mine } = await held();
    await items.of("wi-1").advance(KIND, "v2");
    const before = saved();
    assertEquals(
      await codeOf(call("renew", mine)),
      "subject_not_current",
      "stale: it was renewed for an old version",
    );
    assertEquals(saved(), before, "stale: a refused renew saved data");
    await call("release", mine);
    assertEquals(
      await codeOf(acquire(one)),
      "subject_not_current",
      "stale: it was acquired for an old version",
    );
    assertEquals(
      await codeOf(acquire(`${KIND}:wi-1@v2`)),
      "subject_invalid",
      "stale:",
    );
  }

  // refused: a first acquire that is refused leaves nothing, so the ledger can
  // still be opened.
  {
    const { host, call, acquire } = await setUp({});
    assertEquals(
      await codeOf(acquire(`${KIND}:wi-1@v9#1`)),
      "subject_not_current",
      "refused:",
    );
    assertEquals(host.data.size, 0, "refused: an acquire saved data");
    const { settings } = test;
    assertEquals(await codeOf(call("open", { settings })), undefined);
  }

  // settings: bad ones are refused everywhere.
  for (const { settings, code } of test.badSettings) {
    const rule = `settings: ${JSON.stringify(settings)}`;
    const { host, call, acquire, one } = await setUp(settings);
    assertEquals(await codeOf(acquire(one)), code, rule);
    assertEquals(await codeOf(call("open", { settings })), code, rule);
    assertEquals(await codeOf(call("repin", { settings })), code, rule);
    assertEquals(host.data.size, 0, `${rule}: a refused call saved data`);
  }

  // open, kept and repin: settings are taken once and changed on purpose.
  for (const opened of [true, false]) {
    const { host, call, acquire, one } = await setUp(opened ? {} : undefined);
    const { settings, stricterSettings } = test;
    if (opened) await call("open", { settings });
    await acquire(one);
    await call("open", { settings });
    assertEquals(
      await codeOf(call("open", { settings: stricterSettings })),
      "already_open",
      "open: replaced settings that were in use",
    );
    host.settings = stricterSettings;
    assertEquals(
      await codeOf(call("break", { reason: "kept" })),
      undefined,
      "kept: a run brought its own settings",
    );
    await acquire(one);
    await call("repin", { settings: stricterSettings });
    assertEquals(
      await codeOf(call("break", { reason: "stuck" })),
      "not_allowed",
      "repin: the old rule still counts",
    );
    await call("show");
    assertEquals(host.data.get("view-main")?.settingsVersion, 2, "repin:");
    assertEquals(
      await codeOf(call("open", { settings })),
      "already_open",
      "repin: open accepted the settings from before",
    );
    for (const called of host.called) {
      assert(
        /^wi-[12]\.note$/.test(called),
        `lock order: the ledger called ${called}`,
      );
    }
  }
}
