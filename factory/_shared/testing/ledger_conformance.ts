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
import { z } from "zod";
import { errorCodeOf } from "../lib/errors.ts";
import { ledgerInstanceName, parseSubject } from "../lib/subject.ts";
import { FakeItem, type SuiteItem } from "./fake_item.ts";
import { assertNeverMasked } from "./masked.ts";
import { type Call, LedgerHost, type LedgerModel } from "./ledger_host.ts";

/** What the suite needs to know about a ledger to test it. */
export interface LedgerCase {
  model: LedgerModel;
  /** The ledger's name, which is also its note's source: `findings`. */
  ledger: string;
  /** A subject kind it judges: `plan`. */
  kind: string;
  /** Another one. Leave it out only when the ledger judges a single kind. */
  otherKind?: string;
  /**
   * Valid settings under which a gate stays closed until the `clean` write, by
   * requiring what it records. They differ from what an empty object means.
   */
  settings: Record<string, unknown>;
  /** Valid settings under which the `clean` write leaves the gate closed. */
  stricterSettings: Record<string, unknown>;
  /** Settings the ledger refuses, and the code it refuses them with. */
  badSettings: { settings: Record<string, unknown>; code: string }[];
  /**
   * Settings without something the ledger must be told. It can be created with
   * them, as with none, but `open`, `repin` and every write refuse them.
   */
  incompleteSettings?: Record<string, unknown>[];
  /**
   * Valid settings that say nothing about `kind`. Set it when the ledger needs
   * to be told about each kind of subject: a repin may not drop one it judged.
   */
  settingsWithoutKind?: Record<string, unknown>;
  /** A CEL rule the ledger takes. Leave it out only when it takes none. */
  rule?: {
    /** Whether the rule closes a gate when true, or must be true to open it. */
    sense: "blocks" | "allows";
    /** `settings` with this expression as the rule. */
    settings(expression: string): Record<string, unknown>;
  };
  /** A write about the subject that opens the gate. */
  clean(subject: string): Call;
  /**
   * The write that closes this ledger's gate, or leaves it closed: a blocking
   * finding, or evidence of a kind other than the required one.
   */
  closing(subject: string): Call;
  /**
   * Set it when a closing write leaves the gate closed only until the clean
   * one, and cannot close it again after, as when evidence has been recorded.
   */
  cleanIsFinal?: boolean;
  /**
   * A write that changes what was judged without judging again, such as
   * disposing a finding. It follows `closing`. Leave it out when there is none.
   */
  dispose?(subject: string): Call;
  /**
   * Two writes the settings both require, by two verifiers or of two kinds.
   * The settings must differ from `settings` and from `stricterSettings`: the
   * suite repins to those and then expects `open` with these to be refused.
   */
  pair: {
    settings: Record<string, unknown>;
    first(subject: string): Call;
    second(subject: string): Call;
  };
  /** Whether a gate reading this summary would stay closed. */
  isBlocked(summary: Record<string, unknown>): boolean;
  /** The item to run against; an in-memory one when left out. */
  item?(name: string): SuiteItem;
}

/** What `show` saves as `view-main`, the same shape for every ledger. */
export const LedgerViewSchema = z.object({
  ledger: z.string(),
  item: z.string(),
  settingsVersion: z.number().int().min(1),
  subjects: z.array(z.object({
    subject: z.string(),
    entries: z.array(z.looseObject({
      by: z.object({ kind: z.string(), id: z.string().min(1) }),
      verified: z.boolean(),
      settingsVersion: z.number().int().min(1),
    })),
    summary: z.record(z.string(), z.unknown()),
  })),
});

const ITEM = "wi-1";
/** Parses, and throws whenever it is evaluated. */
const THROWING_RULE = "[1][5] == 1";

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

/** Runs `ledger@1`. Each failure names the rule it broke, as `stale: ...`. */
export async function assertLedgerConformance(test: LedgerCase): Promise<void> {
  const { model, ledger, kind } = test;

  function setUp(settings = test.settings) {
    const item: SuiteItem = test.item?.(ITEM) ?? new FakeItem(ITEM);
    const name = ledgerInstanceName(ITEM, ledger);
    return { item, host: new LedgerHost(model, name, settings, item) };
  }

  function noted(item: SuiteItem, rule: string): Record<string, unknown> {
    const summary = item.noteOf(ledger, kind)?.summary;
    assert(summary, `${rule}: no summary in note-${ledger}-${kind}`);
    return summary;
  }

  async function view(host: LedgerHost) {
    await host.run({ method: "show", arguments: {} });
    const parsed = LedgerViewSchema.safeParse(host.data.get("view-main"));
    assert(
      parsed.success,
      `show: view-main is not a ledger view: ${parsed.error?.message}`,
    );
    return parsed.data;
  }

  // methods: the ones every caller can count on.
  for (const name of ["open", "show", "summary", "repin"]) {
    assert(model.methods[name], `methods: there is no "${name}"`);
  }
  assertEquals(model.methods.show.kind, "read", "methods: show is not a read");
  assert(
    !["read", "list"].includes(model.methods.summary.kind ?? ""),
    "methods: summary writes the note, so it cannot be a read",
  );

  // subject: named in full, and only this item's.
  {
    const { item, host } = setUp();
    await item.advance(kind, "v1");
    for (
      const [subject, code] of [
        [`${kind}:${ITEM}@v1`, "subject_invalid"],
        [`${kind}:other@v1#1`, "subject_other_item"],
      ]
    ) {
      const message = await refusal(host.run(test.clean(subject)));
      assertEquals(
        message && errorCodeOf(message),
        code,
        `subject: "${subject}" was not refused as ${code}`,
      );
    }
    assertEquals(host.data.size, 0, "subject: a refused write saved data");
  }

  // note and author: what a write leaves behind.
  {
    const { item, host } = setUp();
    const subject = await item.advance(kind, "v1");
    await host.run(test.closing(subject));
    assert(
      test.isBlocked(noted(item, "note")),
      "note: the closing write left the gate open",
    );
    await host.run(test.clean(subject));
    assert(
      !test.isBlocked(noted(item, "note")),
      "note: the clean write left the gate closed",
    );
    if (!test.cleanIsFinal) {
      await host.run(test.closing(subject));
      assert(
        test.isBlocked(noted(item, "note")),
        "note: a closing write after a clean one left the gate open",
      );
    }
    const shown = await view(host);
    assertEquals(
      { ledger: shown.ledger, item: shown.item },
      { ledger, item: ITEM },
      "show: names another ledger or item",
    );
    assertEquals(
      shown.subjects.map((s) => s.subject),
      [subject],
      "show: does not list the subject judged",
    );
    assert(shown.subjects[0].entries.length > 0, "show: has no entries");
    for (const entry of shown.subjects[0].entries) {
      assertEquals(
        { id: entry.by.id, verified: entry.verified },
        { id: "tester", verified: false },
        "author: a user's sign-in must be named and stay unverified",
      );
    }
  }

  // stale: an older digest or round never counts, even when a digest returns.
  for (const next of [["v2"], ["v1"], ["v2", "v1"]]) {
    const again = next[0] === "v1";
    const { item, host } = setUp();
    const old = await item.advance(kind, "v1");
    await host.run(test.closing(old));
    await host.run(test.clean(old));
    let subject = old;
    for (const digest of next) {
      subject = await item.advance(kind, digest, again);
    }
    const label = `stale: after ${old} moved to ${subject}`;
    assertEquals(
      item.noteOf(ledger, kind)?.summary,
      undefined,
      `${label}, the old note still has a summary`,
    );
    const saved = JSON.stringify([...host.data]);
    const late = await refusal(host.run(test.closing(old)));
    assertEquals(
      late && errorCodeOf(late),
      "subject_not_current",
      `${label}, a write about the old one was not refused`,
    );
    assertEquals(
      JSON.stringify([...host.data]),
      saved,
      `${label}, a refused write saved data`,
    );
    await host.run({ method: "summary", arguments: { subject } });
    assert(
      test.isBlocked(noted(item, "stale")),
      `${label}, what was said of the old one opened the gate`,
    );
    await host.run(test.clean(subject));
    assert(
      !test.isBlocked(noted(item, "stale")),
      `${label}, a clean write left the gate closed`,
    );
    assertEquals(parseSubject(subject).round, next.length + 1);
  }

  // settings: bad ones, a rule's among them, are refused by the check and,
  // with checks skipped, by the method. A rule that throws closes the gate.
  const bad = [
    ...test.badSettings,
    ...["a ==", "undocumented_variable == 1"].flatMap((expression) =>
      test.rule
        ? [{ settings: test.rule.settings(expression), code: "rule_invalid" }]
        : []
    ),
  ];
  assert(bad.length > 0, "rules: name a rule or some bad settings to refuse");
  for (const { settings, code } of bad) {
    const shown = JSON.stringify(settings);
    const { item, host } = setUp(settings);
    const subject = await item.advance(kind, "v1");
    assert(
      (await host.checkErrors()).length > 0,
      `rules: no check refused ${shown}`,
    );
    const message = await refusal(host.run(test.clean(subject)));
    assertEquals(
      message && errorCodeOf(message),
      code,
      `rules: a run without checks accepted ${shown}`,
    );
    assertEquals(host.data.size, 0, "rules: a refused write saved data");
  }
  if (test.rule) {
    const { item, host } = setUp(test.rule.settings(THROWING_RULE));
    assertEquals(await host.checkErrors(), [], "rules: a valid rule refused");
    await host.run(test.clean(await item.advance(kind, "v1")));
    assert(
      test.isBlocked(noted(item, "rules")),
      "rules: a rule that throws left the gate open",
    );
    const opens = test.rule.sense === "allows" ? "true" : "false";
    for (
      const [expression, blocked] of [[opens, false], [
        opens === "true" ? "false" : "true",
        true,
      ]] as const
    ) {
      const { item, host } = setUp(test.rule.settings(expression));
      await host.run(test.clean(await item.advance(kind, "v1")));
      assertEquals(
        test.isBlocked(noted(item, "rules")),
        blocked,
        `rules: a rule that ${test.rule.sense} was "${expression}"`,
      );
    }
  }

  // incomplete: a ledger can wait for its settings, and does nothing until then.
  for (const settings of test.incompleteSettings ?? []) {
    const shown = JSON.stringify(settings);
    const { item, host } = setUp(settings);
    const subject = await item.advance(kind, "v1");
    assertEquals(
      await host.checkErrors(),
      [],
      `incomplete: ${shown} cannot be created, so it cannot be opened`,
    );
    for (
      const [what, call] of [
        ["open", { method: "open", arguments: { settings } }],
        ["repin", { method: "repin", arguments: { settings } }],
        ["a write", test.clean(subject)],
      ] as const
    ) {
      const message = await refusal(host.run(call));
      assertEquals(
        message && errorCodeOf(message),
        "settings_invalid",
        `incomplete: ${what} accepted ${shown}`,
      );
    }
    assertEquals(host.data.size, 0, "incomplete: a refused call saved data");
  }

  // open: a new ledger takes its settings, once.
  {
    const { item, host } = setUp({});
    const open = (settings: Record<string, unknown>) =>
      host.run({ method: "open", arguments: { settings } });
    for (const { settings, code } of bad) {
      const message = await refusal(open(settings));
      assertEquals(
        message && errorCodeOf(message),
        code,
        `open: accepted ${JSON.stringify(settings)}`,
      );
    }
    await open(test.settings);
    const subject = await item.advance(kind, "v1");
    await host.run(test.clean(subject));
    assertEquals((await view(host)).settingsVersion, 1);
    const saved = JSON.stringify([...host.data]);
    await open(test.settings);
    const message = await refusal(open(test.stricterSettings));
    assertEquals(
      message && errorCodeOf(message),
      "already_open",
      "open: replaced settings that were in use",
    );
    assertEquals(
      JSON.stringify([...host.data]),
      saved,
      "open: opening again changed something",
    );
    await host.run({ method: "summary", arguments: { subject } });
    assert(
      !test.isBlocked(noted(item, "open")),
      "open: the settings were lost",
    );
  }

  // kept: swamp lets one run bring other creation settings, which must not
  // loosen a ledger that has judged something.
  {
    const { item, host } = setUp(test.stricterSettings);
    const subject = await item.advance(kind, "v1");
    await host.run(test.clean(subject));
    host.settings = test.settings;
    await host.run({ method: "summary", arguments: { subject } });
    assert(
      test.isBlocked(noted(item, "kept")),
      "kept: a run with looser creation settings opened the gate",
    );
  }

  // repin: new settings are checked, versioned and applied to the note.
  {
    const { item, host } = setUp();
    const subject = await item.advance(kind, "v1");
    await host.run(test.clean(subject));
    if (test.otherKind) {
      await host.run(test.clean(await item.advance(test.otherKind, "v1")));
    }
    const repin = (settings: Record<string, unknown>) =>
      host.run({ method: "repin", arguments: { settings } });
    for (const { settings, code } of bad) {
      const message = await refusal(repin(settings));
      assertEquals(
        message && errorCodeOf(message),
        code,
        `repin: accepted ${JSON.stringify(settings)}`,
      );
    }
    assertEquals((await view(host)).settingsVersion, 1);
    if (test.settingsWithoutKind) {
      const notes = () =>
        JSON.stringify(
          [kind, test.otherKind ?? kind].map((k) => item.noteOf(ledger, k)),
        );
      const before = [JSON.stringify([...host.data]), notes()];
      const message = await refusal(repin(test.settingsWithoutKind));
      assertEquals(
        message && errorCodeOf(message),
        "settings_invalid",
        `repin: dropped ${kind}, which it has judged`,
      );
      assertEquals(
        [JSON.stringify([...host.data]), notes()],
        before,
        "repin: a refused one changed data or a note",
      );
    }
    await repin(test.stricterSettings);
    assert(
      test.isBlocked(noted(item, "repin")),
      "repin: the note still follows the old rules",
    );
    if (test.otherKind) {
      const other = item.noteOf(ledger, test.otherKind)?.summary;
      assert(
        other && test.isBlocked(other),
        `repin: the note about ${test.otherKind} still follows the old rules`,
      );
    }
    await host.run(test.clean(subject));
    const shown = await view(host);
    assertEquals(shown.settingsVersion, 2, "repin: the version did not move");
    assertEquals(
      shown.subjects.find((s) => s.subject === subject)?.entries.at(-1)
        ?.settingsVersion,
      2,
      "repin: a new entry names the old settings",
    );
    // A stage that brings the old settings must not carry on by the new ones.
    const saved = JSON.stringify([...host.data]);
    const open = (settings: Record<string, unknown>) =>
      host.run({ method: "open", arguments: { settings } });
    assertEquals(
      await refusal(open(test.stricterSettings)),
      undefined,
      "repin: open was refused with the settings in force",
    );
    for (const settings of [test.settings, test.pair.settings]) {
      const other = await refusal(open(settings));
      assertEquals(
        other && errorCodeOf(other),
        "already_open",
        `repin: open accepted ${JSON.stringify(settings)} after it`,
      );
    }
    assertEquals(
      JSON.stringify([...host.data]),
      saved,
      "repin: open changed something after it",
    );
    // lock order: a ledger calls its item and nothing else.
    for (const call of host.called) {
      assert(
        [`${ITEM}.note`, `${ITEM}.advance`].includes(call),
        `lock order: the ledger called ${call}`,
      );
    }
  }

  // freshness: judgedAt is when the oldest judgement the summary relies on was
  // made. Only judging again moves it, so an old lap never looks like this one.
  {
    const { item, host } = setUp();
    const subject = await item.advance(kind, "v1");
    const judgedAt = () => item.noteOf(ledger, kind)?.judgedAt;
    await host.run(test.closing(subject));
    await host.run(test.clean(subject));
    const again: [string, Call][] = [
      ["summary", { method: "summary", arguments: { subject } }],
      ["repin", {
        method: "repin",
        arguments: { settings: test.stricterSettings },
      }],
    ];
    if (test.dispose) {
      await host.run(test.closing(subject));
      again.unshift(["disposing", test.dispose(subject)]);
    }
    const first = judgedAt();
    assert(first, "freshness: the note does not say when it was judged");
    for (const [what, call] of again) {
      await tick();
      await host.run(call);
      const now = judgedAt();
      // Stricter settings may require something nobody has judged yet.
      assert(
        now === first || (what === "repin" && now === null),
        `freshness: ${what} made an old judgement look new`,
      );
    }
  }
  {
    const { item, host } = setUp(test.pair.settings);
    const subject = await item.advance(kind, "v1");
    const judgedAt = () => item.noteOf(ledger, kind)?.judgedAt ?? null;
    await host.run(test.pair.first(subject));
    assertEquals(
      judgedAt(),
      null,
      "freshness: a note is dated before all it requires was judged",
    );
    await tick();
    await host.run(test.pair.second(subject));
    assert(!test.isBlocked(noted(item, "freshness")));
    await tick();
    const lap = new Date().toISOString();
    await tick();
    await host.run(test.pair.first(subject));
    assert(
      (judgedAt() ?? "") < lap,
      "freshness: one new judgement made another's old one look new",
    );
    await host.run(test.pair.second(subject));
    assert(
      (judgedAt() ?? "") > lap,
      "freshness: judging everything again did not move the date",
    );
  }

  // note failure: whichever note call fails, the method fails and an earlier
  // clean note does not keep the gate open over what was saved since.
  for (const method of ["write", "repin"]) {
    const { item, host } = setUp();
    const subject = await item.advance(kind, "v1");
    await host.run(test.clean(subject));
    const call = method === "write" ? test.closing(subject) : {
      method: "repin",
      arguments: { settings: test.stricterSettings },
    };
    const saved = JSON.stringify([...host.data]);
    item.failNoteIn = 1;
    assert(
      await refusal(host.run(call)),
      `note failure: a ${method} whose first note failed looked finished`,
    );
    assertEquals(
      JSON.stringify([...host.data]),
      saved,
      `note failure: a ${method} saved data before its note was pending`,
    );
    item.failNoteIn = 2;
    assert(
      await refusal(host.run(call)),
      `note failure: a ${method} whose last note failed looked finished`,
    );
    assertEquals(
      item.noteOf(ledger, kind)?.summary,
      undefined,
      `note failure: a failed ${method} left the old summary for a gate to read`,
    );
    await host.run({ method: "summary", arguments: { subject } });
    const reported = noted(item, "note failure");
    assert(
      test.isBlocked(reported) || (method === "write" && test.cleanIsFinal),
      `note failure: summary did not report the ${method} that was saved`,
    );
  }

  // masked: nothing is judged by what swamp writes in place of a secret.
  await assertNeverMasked({
    model,
    settings: test.settings,
    given: "argument",
  });
}
