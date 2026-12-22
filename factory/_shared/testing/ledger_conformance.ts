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
import { FakeItem } from "./fake_item.ts";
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
  /** Valid settings. */
  settings: Record<string, unknown>;
  /** The same settings with this expression as a rule that can block. */
  settingsWithRule(expression: string): Record<string, unknown>;
  /** A write about the subject that leaves a gate open. */
  clean(subject: string): Call;
  /** A write about the subject that closes a gate. */
  blocking(subject: string): Call;
  /** Whether a gate reading this summary would stay closed. */
  isBlocked(summary: Record<string, unknown>): boolean;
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
    const item = new FakeItem(ITEM);
    const name = ledgerInstanceName(ITEM, ledger);
    return { item, host: new LedgerHost(model, name, settings, item) };
  }

  function noted(item: FakeItem, rule: string): Record<string, unknown> {
    const summary = item.summaryOf(ledger, kind);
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
  for (const name of ["show", "summary", "repin"]) {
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
    item.advance(kind, "v1");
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
    const subject = item.advance(kind, "v1");
    await host.run(test.clean(subject));
    assert(
      !test.isBlocked(noted(item, "note")),
      "note: a clean write closed the gate",
    );
    await host.run(test.blocking(subject));
    assert(
      test.isBlocked(noted(item, "note")),
      "note: a blocking write left the gate open",
    );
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
    const old = item.advance(kind, "v1");
    await host.run(test.blocking(old));
    const subject = next.map((digest) => item.advance(kind, digest, again))
      .at(-1)!;
    const label = `stale: after ${old} moved to ${subject}`;
    assertEquals(
      item.summaryOf(ledger, kind),
      undefined,
      `${label}, the old note still has a summary`,
    );
    const saved = JSON.stringify([...host.data]);
    const late = await refusal(host.run(test.blocking(old)));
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
    await host.run(test.clean(subject));
    assert(
      !test.isBlocked(noted(item, "stale")),
      `${label}, what was said of the old one still counts`,
    );
    assertEquals(parseSubject(subject).round, next.length + 1);
  }

  // rules: a bad one is refused by the check and, with checks skipped, by the
  // method; one that throws closes the gate.
  for (const expression of ["a ==", "undocumented_variable == 1"]) {
    const { item, host } = setUp(test.settingsWithRule(expression));
    const subject = item.advance(kind, "v1");
    assert(
      (await host.checkErrors()).length > 0,
      `rules: no check refused "${expression}"`,
    );
    const message = await refusal(host.run(test.clean(subject)));
    assertEquals(
      message && errorCodeOf(message),
      "rule_invalid",
      `rules: a run without checks accepted "${expression}"`,
    );
    assertEquals(host.data.size, 0, "rules: a refused write saved data");
  }
  {
    const { item, host } = setUp(test.settingsWithRule(THROWING_RULE));
    assertEquals(await host.checkErrors(), [], "rules: a valid rule refused");
    await host.run(test.clean(item.advance(kind, "v1")));
    assert(
      test.isBlocked(noted(item, "rules")),
      "rules: a rule that throws left the gate open",
    );
  }

  // repin: new settings are checked, versioned and applied to the note.
  {
    const { item, host } = setUp();
    const subject = item.advance(kind, "v1");
    await host.run(test.clean(subject));
    if (test.otherKind) {
      await host.run(test.clean(item.advance(test.otherKind, "v1")));
    }
    const repin = (expression: string) =>
      host.run({
        method: "repin",
        arguments: { settings: test.settingsWithRule(expression) },
      });
    const message = await refusal(repin("a =="));
    assertEquals(
      message && errorCodeOf(message),
      "rule_invalid",
      "repin: accepted a rule that does not parse",
    );
    assertEquals((await view(host)).settingsVersion, 1);
    await repin("true");
    assert(
      test.isBlocked(noted(item, "repin")),
      "repin: the note still follows the old rules",
    );
    if (test.otherKind) {
      const other = item.summaryOf(ledger, test.otherKind);
      assert(
        other && test.isBlocked(other),
        `repin: the note about ${test.otherKind} still follows the old rules`,
      );
    }
    await host.run(test.clean(subject));
    const shown = await view(host);
    assertEquals(shown.settingsVersion, 2, "repin: the version did not move");
    assertEquals(
      shown.subjects[0].entries.at(-1)?.settingsVersion,
      2,
      "repin: a new entry names the old settings",
    );
    // lock order: a ledger calls its item and nothing else.
    for (const call of host.called) {
      assert(
        [`${ITEM}.note`, `${ITEM}.advance`].includes(call),
        `lock order: the ledger called ${call}`,
      );
    }
  }

  // note failure: whichever note call fails, the method fails and an earlier
  // clean note does not keep the gate open over what was saved since.
  for (const method of ["write", "repin"]) {
    const { item, host } = setUp();
    const subject = item.advance(kind, "v1");
    await host.run(test.clean(subject));
    const call = method === "write" ? test.blocking(subject) : {
      method: "repin",
      arguments: { settings: test.settingsWithRule("true") },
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
      item.summaryOf(ledger, kind),
      undefined,
      `note failure: a failed ${method} left the old summary for a gate to read`,
    );
    await host.run({ method: "summary", arguments: { subject } });
    assert(
      test.isBlocked(noted(item, "note failure")),
      `note failure: summary did not report the ${method} that was saved`,
    );
  }
}
