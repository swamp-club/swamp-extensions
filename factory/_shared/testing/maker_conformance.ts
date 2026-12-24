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

import { assert, assertEquals, assertNotEquals } from "@std/assert";
import { errorCodeOf } from "../lib/errors.ts";
import { ledgerInstanceName, parseSubject } from "../lib/subject.ts";
import { FakeItem, type SuiteItem } from "./fake_item.ts";
import { LedgerViewSchema } from "./ledger_conformance.ts";
import { type Call, LedgerHost, type LedgerModel } from "./ledger_host.ts";

/** What the suite needs to know about a ledger that makes its own versions. */
export interface MakerCase {
  model: LedgerModel;
  /** The ledger's name, which is also its note's source: `plan`. */
  ledger: string;
  /** The kind of subject it makes. */
  kind: string;
  /** Valid settings under which every version `write` makes opens a gate. */
  settings: Record<string, unknown>;
  /** Valid settings under which none of them does, nor could be written. */
  stricterSettings: Record<string, unknown>;
  /** Settings the ledger refuses, and the code it refuses them with. */
  badSettings: { settings: Record<string, unknown>; code: string }[];
  /** Settings it can be created with, and refuses to work by. */
  incompleteSettings: Record<string, unknown>[];
  /** Writes a version. The same number is the same version. */
  write(version: number): Call;
  /** Whether a gate reading this summary would stay closed. */
  isBlocked(summary: Record<string, unknown>): boolean;
  /** The item to run against; an in-memory one when left out. */
  item?(name: string): SuiteItem;
  /** The method that makes a version, when it is not `write`. */
  method?: string;
  /** Gives a new host what the ledger reads, such as another's records. */
  prepare?(host: LedgerHost): void;
  /**
   * Set it when a version is something that happened, so an old one again is a
   * repeat: it changes nothing, where a plan gone back to is a new round. The
   * settings then say nothing about what opens a gate, so `stricterSettings`
   * are only other ones.
   */
  repeats?: true;
  /** Methods of the item it calls besides `note` and `advance`. */
  calls?: readonly string[];
}

const ITEM = "wi-1";

/** Long enough for the next timestamp to be a later one. */
const tick = () => new Promise((resolve) => setTimeout(resolve, 3));

async function refusal(run: Promise<void>): Promise<string | undefined> {
  try {
    await run;
    return undefined;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}
const codeOf = async (run: Promise<void>) =>
  errorCodeOf(await refusal(run) ?? "");

/**
 * Runs `ledger@1` on a ledger whose own write makes a version of something the
 * item's current one, as the plan ledger's does. `assertLedgerConformance` is
 * for the others, which judge a subject somebody else made current. Each
 * failure names the rule it broke, as `version: ...`.
 */
export async function assertMakerConformance(test: MakerCase): Promise<void> {
  const { model, ledger, kind } = test;

  function setUp(settings = test.settings) {
    const item: SuiteItem = test.item?.(ITEM) ?? new FakeItem(ITEM);
    const name = ledgerInstanceName(ITEM, ledger);
    const host = new LedgerHost(model, name, settings, item);
    test.prepare?.(host);
    const call = (method: string, args: Record<string, unknown> = {}) =>
      host.run({ method, arguments: args });
    const note = () => item.noteOf(ledger, kind);
    const summary = (rule: string) => {
      const found = note()?.summary;
      assert(found, `${rule}: no summary in note-${ledger}-${kind}`);
      return found;
    };
    const saved = () => JSON.stringify([...host.data]);
    return { item, host, call, note, summary, saved };
  }
  const written = async (settings = test.settings) => {
    const it = setUp(settings);
    await it.host.run(test.write(1));
    const subject = it.note()?.subject;
    assert(subject, "note: a write left no note");
    return { ...it, subject };
  };

  // methods: the ones every caller can count on.
  const write = test.method ?? "write";
  for (const name of ["open", write, "show", "summary", "repin"]) {
    assert(model.methods[name], `methods: there is no "${name}"`);
  }
  assertEquals(model.methods.show.kind, "read", "methods: show is not a read");

  // note, show and author: what a write leaves behind.
  {
    const { host, call, note, summary, subject } = await written();
    assert(!test.isBlocked(summary("note")), "note: a write left it blocked");
    assertEquals(note()?.current, true, "note: a write made nothing current");
    await call("show");
    const view = LedgerViewSchema.safeParse(host.data.get("view-main"));
    assert(
      view.success,
      `show: view-main is not a ledger view: ${view.error?.message}`,
    );
    assertEquals(
      [view.data.ledger, view.data.item, view.data.subjects.length],
      [ledger, ITEM, 1],
      "show: names another ledger or item, or not the one version",
    );
    assertEquals(view.data.subjects[0].subject, subject);
    const [entry] = view.data.subjects[0].entries;
    assertEquals(
      [entry?.by.id, entry?.verified],
      ["tester", false],
      "author: a user's sign-in must be named and stay unverified",
    );
  }

  // version: the same one keeps what was said of it; another voids it all.
  {
    const { item, host, call, note, subject } = await written();
    const judge = (about: string) =>
      item.call({
        definition: ITEM,
        method: "note",
        arguments: {
          source: "findings",
          subject: about,
          summary: { blocking: 0 },
          judgedAt: new Date().toISOString(),
        },
      }, {
        modelType: "@swamp/factory/findings",
        modelName: `${ITEM}-findings`,
      });
    const reviewed = () => item.noteOf("findings", kind)?.summary !== undefined;
    const judged = await judge(subject);
    assert(judged.ok, "version: the item refused a note about it");
    const first = note()?.judgedAt;
    await tick();
    await host.run(test.write(1));
    assertEquals(
      [note()?.subject, reviewed()],
      [subject, true],
      "version: writing the same one again made a new one",
    );
    assertEquals(
      note()?.judgedAt,
      first,
      "version: writing the same one again made it look new",
    );
    await tick();
    await call("summary", { subject });
    assertEquals(
      note()?.judgedAt,
      first,
      "freshness: summary made an old version look new",
    );

    await host.run(test.write(2));
    const second = note()?.subject ?? "";
    assertNotEquals(
      parseSubject(second).digest,
      parseSubject(subject).digest,
      "version: another one has the same digest",
    );
    assertEquals(reviewed(), false, "version: a review of the last one counts");
    assertEquals(
      await codeOf(call("summary", { subject })),
      "subject_not_current",
      "stale: the note about an old version was written again",
    );
    assert((await judge(second)).ok);
    const before = JSON.stringify([...host.data, note()]);
    await host.run(test.write(1));
    if (test.repeats) {
      assertEquals(
        [note()?.subject, reviewed(), JSON.stringify([...host.data, note()])],
        [second, true, before],
        "repeat: an old version again changed something",
      );
    } else {
      assertEquals(
        [parseSubject(note()?.subject ?? "").round, reviewed()],
        [3, false],
        "stale: going back to an old version brought its reviews back",
      );
    }
  }

  // lost: a crash can remove what a write saved and leave the item as it was.
  {
    const { item, host, note, subject } = await written();
    const before = new Map(host.data);
    await host.run(test.write(2));
    const lost = note()?.subject;
    host.data.clear();
    for (const [name, data] of before) host.data.set(name, data);
    await host.run(test.write(3));
    assertNotEquals(
      note()?.subject,
      lost,
      "lost: a version took the place of one lost in a crash, with its reviews",
    );
    assertNotEquals(note()?.subject, subject);
    assertEquals(item.noteOf(ledger, kind)?.current, true);
  }

  // subject: named in full, and only this item's.
  {
    const { call, saved } = await written();
    const before = saved();
    for (
      const [subject, code] of [
        [`${kind}:${ITEM}@v1`, "subject_invalid"],
        [`${kind}:other@v1#1`, "subject_other_item"],
      ]
    ) {
      assertEquals(
        await codeOf(call("summary", { subject })),
        code,
        "subject:",
      );
    }
    assertEquals(saved(), before, "subject: a refused call saved data");
  }

  // settings: bad and incomplete ones are refused everywhere.
  const refused = [
    ...test.badSettings.map((bad) => ({ ...bad, checked: true })),
    ...test.incompleteSettings.map((settings) => ({
      settings,
      code: "settings_invalid",
      checked: false,
    })),
  ];
  for (const { settings, code, checked } of refused) {
    const rule = `settings: ${JSON.stringify(settings)}`;
    const { host, call } = setUp(settings);
    assertEquals(
      (await host.checkErrors()).length > 0,
      checked,
      `${rule}: the check is wrong about creating it`,
    );
    assertEquals(await codeOf(host.run(test.write(1))), code, rule);
    assertEquals(await codeOf(call("open", { settings })), code, rule);
    assertEquals(await codeOf(call("repin", { settings })), code, rule);
    assertEquals(host.data.size, 0, `${rule}: a refused call saved data`);
  }

  // open and kept: settings are taken once, and no run brings others.
  {
    const { host, call, summary, saved } = setUp({});
    await call("open", { settings: test.settings });
    assertEquals(
      await refusal(host.run(test.write(1))),
      undefined,
      "open: the settings were lost",
    );
    const before = saved();
    await call("open", { settings: test.settings });
    assertEquals(
      await codeOf(call("open", { settings: test.stricterSettings })),
      "already_open",
      "open: replaced settings that were in use",
    );
    assertEquals(saved(), before, "open: opening again changed something");
    host.settings = test.stricterSettings;
    await host.run(test.write(2));
    assert(!test.isBlocked(summary("kept")));
    const direct = await written();
    direct.host.settings = test.stricterSettings;
    assertEquals(
      await refusal(direct.host.run(test.write(2))),
      undefined,
      "kept: a run brought its own settings",
    );
  }

  // repin: new settings are versioned and applied to the note at once.
  {
    const { host, call, note, summary, subject, saved } = await written();
    const judgedAt = note()?.judgedAt;
    await tick();
    await call("repin", { settings: test.stricterSettings });
    assert(
      test.repeats || test.isBlocked(summary("repin")),
      "repin: the note still follows the old rules",
    );
    assertEquals(
      note()?.judgedAt,
      judgedAt,
      "freshness: repin made an old version look new",
    );
    await call("show");
    assertEquals(host.data.get("view-main")?.settingsVersion, 2, "repin:");
    const before = saved();
    await call("open", { settings: test.stricterSettings });
    assertEquals(
      await codeOf(call("open", { settings: test.settings })),
      "already_open",
      "repin: open accepted the settings from before",
    );
    assertEquals(saved(), before, "repin: open changed something after it");
    await call("repin", { settings: test.settings });
    await call("summary", { subject });
    assert(!test.isBlocked(summary("repin")), "repin: could not be undone");
    for (const called of host.called) {
      assert(
        ["note", "advance", ...test.calls ?? []].some((method) =>
          called === `${ITEM}.${method}`
        ),
        `lock order: the ledger called ${called}`,
      );
    }
  }

  // note failure: the method fails too, and leaves no summary for a gate.
  for (const method of test.repeats ? ["write"] : ["write", "repin"]) {
    for (const nth of [1, 2]) {
      const { item, host, call, note, summary } = await written();
      item.failNoteIn = nth;
      assert(
        await refusal(
          method === "write"
            ? host.run(test.write(2))
            : call("repin", { settings: test.stricterSettings }),
        ),
        `note failure: a ${method} whose note ${nth} failed looked finished`,
      );
      if (nth === 1 && method === "repin") continue;
      assertEquals(
        note()?.summary,
        undefined,
        `note failure: a failed ${method} left the old summary for a gate`,
      );
      // Trying again finishes it.
      if (method === "write") await host.run(test.write(2));
      else await call("repin", { settings: test.stricterSettings });
      assertEquals(
        test.isBlocked(summary("note failure")),
        method === "repin",
      );
    }
  }
}
