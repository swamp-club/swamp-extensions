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

function marks(flaw?: Flaw): LedgerCase {
  const mark = (subject: string, blocks: boolean) => ({
    method: "record",
    arguments: { subject, title: "a mark", blocks },
  });
  return {
    model: testLedger(flaw),
    ledger: "marks",
    kind: "plan",
    otherKind: "commit",
    settings: {},
    settingsWithRule: (expression) => ({ blockWhen: expression }),
    clean: (subject) => mark(subject, false),
    blocking: (subject) => mark(subject, true),
    isBlocked: (summary) => summary.blocking !== 0,
  };
}

Deno.test("ledger@1: a ledger built only from the shared code passes", async () => {
  await assertLedgerConformance(marks());
});

const FLAWS: Record<Flaw, string> = {
  "accepts any item": "subject:",
  "calls another ledger": "lock order:",
  "counts stale entries": "stale:",
  "has no show": "methods:",
  "hides a failed note": "note failure:",
  "ignores the author": "author:",
  "keeps the note on repin": "repin:",
  "keeps the old note while saving": "note failure:",
  "opens on a throwing rule": "rules:",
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
