// Copyright (C) 2026 System Initiative, Inc.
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
import {
  celProducts,
  flowOf,
  letInputs,
  productFlow,
  sourcesOf,
  usesByStage,
} from "./flow.ts";
import { EXAMPLES, loadOk } from "./test_support.ts";
import type { FactoryDefinition } from "../../extensions/models/_lib/engine/definition_schema.ts";

const DEF = {
  schemaVersion: 5,
  stages: [
    {
      id: "plan",
      initial: true,
      work: { mode: "interactive" },
      artifacts: [{ name: "plan", schema: { type: "object" } }],
      transitions: [{
        name: "submit",
        to: "review",
        gates: [{ type: "artifact-exists", config: { artifact: "plan" } }],
      }],
      tracker: {
        entries: [{
          on: { record: "plan" },
          step: "planned",
          emoji: "📝",
          summary: "x",
        }],
      },
    },
    {
      id: "review",
      work: {
        mode: "dispatch",
        context: { inject: ["plan", "ci"], optional: ["ci"] },
        let: { summary: 'artifacts["plan"].payload.summary' },
      },
      artifacts: [{ name: "review", kind: "findings", reviews: "plan" }],
      transitions: [
        {
          name: "approve",
          to: "done",
          gates: [
            {
              type: "findings-clear",
              config: { artifact: "review", blocking: ["high"] },
            },
            {
              type: "human-approval",
              config: { id: "go", when: "has(evidence.ci)" },
            },
          ],
        },
      ],
    },
    { id: "done", terminal: true },
  ],
  globalTransitions: [{
    name: "abandon",
    to: "done",
    gates: [{
      type: "cel",
      config: { expr: 'artifacts.plan.payload.x == "y"' },
    }],
  }],
} as unknown as FactoryDefinition;

Deno.test("flow: a product's uses, from injects, gates, CEL, reviews and ticket entries", () => {
  const flows = productFlow(DEF);
  const plan = flowOf(flows, "artifact", "plan")!;
  assertEquals(plan.recordedBy, ["plan"]);
  assertEquals(plan.uses, [
    { stage: "plan", what: "ticket entry planned" },
    { stage: "plan", exit: "submit", what: "artifact-exists gate" },
    { stage: "review", what: "injects" },
    { stage: "review", what: "let summary" },
    { stage: "review", what: "reviewed by review" },
    { stage: null, exit: "abandon", what: "cel gate" },
  ]);
  const review = flowOf(flows, "artifact", "review")!;
  assertEquals(review.uses, [
    { stage: "review", exit: "approve", what: "findings-clear gate" },
  ]);
  // Injected and read in a when, but recorded by no stage.
  const ci = flowOf(flows, "evidence", "ci")!;
  assertEquals(ci.recordedBy, []);
  assertEquals(ci.uses, [
    { stage: "review", what: "injects, optional" },
    { stage: "review", exit: "approve", what: "an approval's when" },
  ]);
});

Deno.test("flow: a stage's inputs say where they come from", () => {
  const flows = productFlow(DEF);
  assertEquals(sourcesOf(flows, "plan"), ["plan"]);
  assertEquals(sourcesOf(flows, "ci"), []);
  assertEquals(sourcesOf(flows, "nothing"), []);
  assertEquals(letInputs(DEF.stages[1], flows), [{
    name: "plan",
    from: ["plan"],
  }]);
  assertEquals(celProducts("not cel ((("), []);
});

Deno.test("flow: on every example, every product a stage declares has a flow", async () => {
  for (const name of EXAMPLES) {
    const loaded = await loadOk(name);
    assert(loaded.ok);
    const flows = productFlow(loaded.definition);
    for (const stage of loaded.definition.stages) {
      for (const a of stage.artifacts ?? []) {
        assert(
          flowOf(flows, "artifact", a.name)?.recordedBy.includes(stage.id),
        );
      }
      for (const e of stage.evidence ?? []) {
        assert(
          flowOf(flows, "evidence", e.name)?.recordedBy.includes(stage.id),
        );
      }
    }
  }
});

Deno.test("flow: uses group by stage, each stage once, in the order it first reads", () => {
  const plan = flowOf(productFlow(DEF), "artifact", "plan")!;
  assertEquals(usesByStage(plan.uses), [
    {
      stage: "plan",
      uses: [
        { what: "ticket entry planned", exits: [] },
        { what: "artifact-exists gate", exits: ["submit"] },
      ],
    },
    {
      stage: "review",
      uses: [
        { what: "injects", exits: [] },
        { what: "let summary", exits: [] },
        { what: "reviewed by review", exits: [] },
      ],
    },
    { stage: null, uses: [{ what: "cel gate", exits: ["abandon"] }] },
  ]);
  // One kind of gate on two exits is one use, naming both.
  assertEquals(
    usesByStage([
      { stage: "t", exit: "passed", what: "evidence-recorded gate" },
      { stage: "t", exit: "failed", what: "evidence-recorded gate" },
    ]),
    [{
      stage: "t",
      uses: [{ what: "evidence-recorded gate", exits: ["passed", "failed"] }],
    }],
  );
});
