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

import { assert, assertEquals, assertThrows } from "@std/assert";
import { z } from "zod";
import {
  allStageFields,
  fieldsOf,
  GATE_TYPES,
  STAGE_FIELDS,
  stageField,
  WORK_FIELDS,
} from "./field_docs.ts";
import {
  FIELD_GROUPS,
  GateSchema,
  maxCyclesFor,
  maxDispatchesFor,
  maxInterruptionsFor,
  type StageSpec,
  WORK_MODES,
  type WorkMode,
  WorkSchema,
} from "./definition_schema.ts";
import { describeGate } from "./design_view.ts";
import { SEVERITIES } from "./payload_schema.ts";

Deno.test("field docs: every field a stage may hold has a description", () => {
  const missing = allStageFields().filter((f) => f.description.trim() === "")
    .map((f) => f.path);
  assertEquals(missing, [], "write a description with doc() in the schema");
  const untold = GATE_TYPES.filter((v) => !v.description).map((v) => v.tag);
  assertEquals(untold, [], "every gate type is described");
});

Deno.test("field docs: paths are unique, gate fields carry their type", () => {
  const paths = allStageFields().map((f) => f.path);
  assertEquals(paths.length, new Set(paths).size);
  assert(paths.includes("transitions[].gates[human-approval].config.when"));
  assert(paths.includes("transitions[].gates[cel].config.expr"));
});

Deno.test("field docs: declared defaults are the ones the engine applies", () => {
  const bare: StageSpec = { id: "s" };
  const engine: Record<string, number> = {
    maxCycles: maxCyclesFor(bare),
    maxDispatchesPerCycle: maxDispatchesFor(bare),
    maxInterruptionsPerCycle: maxInterruptionsFor(bare),
  };
  for (const [name, value] of Object.entries(engine)) {
    assertEquals(stageField(name)?.default, value, name);
  }
  // design_view's gate text reads the same default as the gate evaluator.
  const approvals = describeGate({
    type: "human-approval",
    config: { id: "go" },
  });
  const minApprovals = GATE_TYPES.find((v) => v.tag === "human-approval")!
    .fields.find((f) => f.name === "config")!.fields!
    .find((f) => f.name === "minApprovals")!;
  assertEquals(
    approvals.text,
    describeGate({
      type: "human-approval",
      config: { id: "go", minApprovals: Number(minApprovals.default) },
    }).text,
  );
});

// One valid value per work field, so each can be tried under every mode.
const SAMPLES: Record<string, unknown> = {
  description: "d",
  skills: ["a"],
  systemPrompt: "p",
  command: "c",
  constraints: "k",
  context: { inject: ["plan"] },
  workflow: { name: "wf" },
  behavior: { behaviorIdOrName: "b", methodName: "run" },
  let: { n: "item.key" },
  inputsSchema: { type: "object" },
  resultEvidence: "outcome",
};

/** The base a mode needs before another field is tried on it. */
const base = (mode: WorkMode): Record<string, unknown> => ({
  mode,
  ...(mode === "workflow" ? { workflow: SAMPLES.workflow } : {}),
  ...(mode === "behavior" ? { behavior: SAMPLES.behavior } : {}),
});

Deno.test("field docs: a field's modes are the modes the schema accepts it in", () => {
  for (const field of WORK_FIELDS) {
    if (field.name === "mode") continue;
    assert(
      Object.hasOwn(SAMPLES, field.name),
      `add a sample value for work.${field.name} to this test`,
    );
    const accepted = WORK_MODES.filter((mode) =>
      WorkSchema.safeParse({ ...base(mode), [field.name]: SAMPLES[field.name] })
        .success
    );
    assertEquals(accepted, field.modes ?? [...WORK_MODES], field.path);
    if (field.requiredInModes) {
      for (const mode of field.modes!) {
        const without = base(mode);
        delete without[field.name];
        assert(
          !WorkSchema.safeParse(without).success,
          `${field.path} is required in mode ${mode}`,
        );
      }
    }
  }
});

Deno.test("field docs: allowed values are the ones the schema parses", () => {
  assertEquals(stageField("work.mode")?.values, [...WORK_MODES]);
  const blocking = GATE_TYPES.find((g) => g.tag === "findings-clear")!.fields
    .find((f) => f.name === "config")!.fields!
    .find((f) => f.name === "blocking")!;
  assertEquals(blocking.values, [...SEVERITIES]);
  assertEquals(
    GATE_TYPES.map((g) => g.tag),
    GateSchema.options.map((o) => o.shape.type.value),
  );
  assertEquals(stageField("tracker.entries")?.fields?.[0].values, [
    "enter",
    "dispatch",
  ]);
});

Deno.test("field docs: stage and work fields name an explorer group; nested ones don't", () => {
  for (const f of [...STAGE_FIELDS, ...WORK_FIELDS]) {
    assert(f.group !== undefined, `${f.path} has no group`);
    assert(FIELD_GROUPS.includes(f.group));
  }
  const nested = allStageFields().filter((f) =>
    !STAGE_FIELDS.includes(f) && !WORK_FIELDS.includes(f) &&
    f.group !== undefined
  );
  assertEquals(nested.map((f) => f.path), []);
});

Deno.test("field docs: a schema shape the catalogue can't read fails loudly", () => {
  assertThrows(
    () => fieldsOf(z.strictObject({ at: z.date() })),
    Error,
    "unhandled zod type 'date'",
  );
  assertThrows(() => fieldsOf(z.string()), Error, "is not an object");
});
