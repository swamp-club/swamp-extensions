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
  assertDeciderConformance,
  type DeciderCase,
} from "./decider_conformance.ts";
import { type Flaw, MODEL, testDecider } from "./test_decider.ts";

function decider(how: Parameters<typeof testDecider>[0]): DeciderCase {
  return {
    model: testDecider(how),
    question: "safe_to_automate",
    outcomes: ["yes", "no"],
    decides: {
      settings: { answer: "yes" },
      inputs: { lines: 20 },
      outcome: "yes",
    },
    swapped: { settings: { answer: "no" }, outcome: "no" },
    cannot: {
      "a model that is not there": {
        settings: { answer: "yes", fails: "unavailable" },
      },
      "a model that takes too long": {
        settings: { answer: "yes", fails: "timeout" },
      },
    },
    ai: {
      model: MODEL,
      unsure: { settings: { answer: "yes", confidence: 0.6 } },
    },
  };
}

Deno.test("decider@1: an AI decider built on the shared code passes", () =>
  assertDeciderConformance(decider("shared")));

Deno.test("decider@1: one that keeps the contract by hand passes too", () =>
  assertDeciderConformance(decider("by hand")));

const FLAWS: Record<Flaw, string> = {
  "accepts old settings after a repin": "pinned: open must refuse its first",
  "guesses on error": "cannot: a model that is not there",
  "keeps no run record": "does not exist",
  "names no version": "version:",
  "decides when opened": "open:",
  "has no open": "open:",
  "follows the settings of each run": "pinned: a run that brings other",
  "does not say by which settings": "pinned: the run record",
  "poses as a rule": "by:",
  "names no model": "by: it must name the model",
  "hides its confidence": "record: what it decided",
  "is always sure": "confidence: an unsure answer must say so",
  "decides without the item": "cannot: an item it could not read",
  "drops a refused answer": "refused: an answer refused once",
  "hides what it saw": "basis:",
  "shows old notes": "basis:",
  "accepts any subject": "subject:",
  "hides that it did not answer": "cannot: a model that is not there",
  "drops what it was told": "inputs: the run record",
  "takes a secret": "inputs: one named like a secret",
  "needs its answers in full": "remote:",
};

for (const [flaw, message] of Object.entries(FLAWS)) {
  Deno.test(`decider@1: refuses a decider that ${flaw}`, async () => {
    await assertRejects(
      () => assertDeciderConformance(decider(flaw as Flaw)),
      Error,
      message,
    );
  });
}
