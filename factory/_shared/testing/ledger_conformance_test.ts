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

import { assertEquals, assertRejects } from "@std/assert";
import {
  assertLedgerConformance,
  type LedgerCase,
} from "./ledger_conformance.ts";
import { type Flaw, testLedger } from "./test_ledger.ts";

function marks(flaw?: Flaw, sense: "blocks" | "allows" = "blocks"): LedgerCase {
  const mark = (subject: string, blocks: boolean, title = "a mark") => ({
    method: "record",
    arguments: { subject, title, blocks },
  });
  const rule = sense === "blocks" ? "blockWhen" : "allowWhen";
  return {
    model: testLedger(flaw),
    ledger: "marks",
    kind: "plan",
    otherKind: "commit",
    settings: { required: ["a mark"] },
    stricterSettings: { required: [], blockWhen: "true" },
    incompleteSettings: [{}, { blockWhen: "false" }],
    settingsWithoutKind: { required: [], kinds: ["other"] },
    badSettings: [{ settings: { unknown: 1 }, code: "settings_invalid" }],
    rule: {
      sense,
      settings: (expression) => ({ required: [], [rule]: expression }),
    },
    clean: (subject) => mark(subject, false),
    closing: (subject) => mark(subject, true),
    dispose: (subject) => ({
      method: "dispose",
      arguments: { subject, title: "a mark" },
    }),
    pair: {
      settings: { required: ["one", "two"] },
      first: (subject) => mark(subject, false, "one"),
      second: (subject) => mark(subject, false, "two"),
    },
    isBlocked: (summary) =>
      summary.blocking !== 0 || (summary.missing as string[]).length > 0,
  };
}

Deno.test("ledger@1: a ledger built only from the shared code passes", async () => {
  await assertLedgerConformance(marks());
});

Deno.test("ledger@1: a rule that must be true to open a gate passes too", async () => {
  await assertLedgerConformance(marks(undefined, "allows"));
});

const FLAWS: Record<Flaw, string> = {
  "accepts old settings after a repin": "repin:",
  "accepts any item": "subject:",
  "accepts incomplete settings": "incomplete:",
  "calls another ledger": "lock order:",
  "counts stale entries": "stale:",
  "dates a note by its newest entry": "freshness:",
  "drops a judged kind on repin": "repin:",
  "drops a judged kind too late": "repin:",
  "follows another run's settings": "kept:",
  "has no open": "methods:",
  "has no show": "methods:",
  "hides a failed note": "note failure:",
  "ignores the author": "author:",
  "judges again on dispose": "freshness:",
  "judges again on summary": "freshness:",
  "keeps the note on repin": "repin:",
  "keeps the old note while saving": "note failure:",
  "open undoes a repin": "repin:",
  "opens on a throwing rule": "rules:",
  "opens over other settings": "open:",
  "refuses open after a repin": "repin:",
  "repins one kind only": "repin:",
  "skips rules in methods": "rules:",
  "writes no note": "note:",
};

for (const [flaw, rule] of Object.entries(FLAWS)) {
  Deno.test(`ledger@1: a ledger that ${flaw} fails "${rule}"`, async () => {
    const error = await assertRejects(
      () => assertLedgerConformance(marks(flaw as Flaw)),
      Error,
    );
    // assertEquals puts its own words before the message it is given.
    const message = error.message.replace(/^Values are not equal: /, "");
    assertEquals(message.slice(0, rule.length), rule, error.message);
  });
}
