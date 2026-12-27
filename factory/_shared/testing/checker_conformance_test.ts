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

import { assertRejects } from "@std/assert";
import {
  assertCheckerConformance,
  type CheckerCase,
} from "./checker_conformance.ts";
import { type Flaw, testChecker } from "./test_checker.ts";

function checker(how: Parameters<typeof testChecker>[0]): CheckerCase {
  const ends = (answer: string) => ({
    settings: { verifier: "tests", answer },
  });
  return {
    model: testChecker(how),
    verifier: "tests",
    pass: ends("pass"),
    fail: ends("fail"),
    swapped: ends("fail"),
    skip: ends("skipped"),
    error: ends("error"),
    moves: ends("move"),
    looks: ends("look"),
  };
}

Deno.test("checker@1: a checker built on the shared code passes", () =>
  assertCheckerConformance(checker("shared")));

Deno.test("checker@1: one that keeps the contract by hand passes too", () =>
  assertCheckerConformance(checker("by hand")));

const FLAWS: Record<Flaw, string> = {
  "accepts old settings after a repin": "pinned: open must refuse its first",
  "passes on error": "error: a check that cannot run",
  "keeps no run record": "record: no run record",
  "names no version": "version:",
  "checks when opened": "open:",
  "has no open": "open:",
  "follows the settings of each run": "pinned: a run that brings other",
  "does not say by which settings": "pinned: the run record",
  "checks the wrong commit": "commit: another commit",
  "misses a commit that moves": "commit: one that moves",
  "checks the live folder": "commit: it must look at the commit's files",
  "changes the live folder": "commit: a check must leave",
  "records evidence first": "order:",
  "proves a refused answer": "there must be no evidence",
  "calls an error evidence": "must leave no evidence",
  "carries on without evidence": "ledgers: when evidence",
  "does not say who": "by:",
  "names findings anew": "repeat: the same findings",
  "accepts any subject": "subject:",
  "skips without a trace": "skip:",
  "judges a changed file": "expected: a file somebody changed",
  "checks an empty folder": "place: a check without a workingDir",
  "needs its answers in full": "remote: expectedFiles",
};

for (const [flaw, message] of Object.entries(FLAWS)) {
  Deno.test(`checker@1: refuses a checker that ${flaw}`, async () => {
    await assertRejects(
      () => assertCheckerConformance(checker(flaw as Flaw)),
      Error,
      message,
    );
  });
}
