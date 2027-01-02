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
import {
  assert,
  assertEquals,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { assertDraftable, DraftError, draftOf, DraftSchema } from "./draft.ts";
import type { Picked } from "./pick.ts";
import type { Repeat, Repeated } from "./repeats.ts";

type Args = Record<string, unknown>;
const one = (args: Args, i: number, question = `Q${i}?`): Repeated => ({
  id: `answer-${i}`,
  question,
  answer: `A${i}`,
  askedAt: new Date(0).toISOString(),
  calls: [{ tool: "look", arguments: args }],
});
const repeat = (args: readonly Args[], question?: string): Repeat => {
  const alike = args.map((each, i) => one(each, i, question));
  return { pattern: "P", asked: alike[0], alike, checked: alike };
};
const HOSTS = repeat([{ host: "a", depth: 2 }, { host: "b", depth: 2 }, {
  host: "c",
  depth: 2,
}]);
const draft = (over: Partial<Parameters<typeof draftOf>[0]> = {}) =>
  draftOf({
    agent: "helper",
    repeat: HOSTS,
    result: { count: 1 },
    ...over,
  });
const taskOf = (made: ReturnType<typeof draft>) =>
  (made.workflow.jobs as { steps: { task: unknown }[] }[])[0].steps[0].task;
const callsOf = (made: ReturnType<typeof draft>) =>
  (taskOf(made) as { inputs: { calls: { arguments: unknown }[] } }).inputs
    .calls;
const below = (values: readonly (string | number)[]): Picked => ({
  calculations: values.map((value) => ({
    where: [{ field: "free", is: "below", value }],
    then: "count",
  })),
  varied: [0],
});

Deno.test("draftOf: what varied is an input, and the rest is fixed", () => {
  const made = draft({ picked: below([10, 20, 30]) });
  DraftSchema.parse(made);
  assertEquals(taskOf(made), {
    type: "model_method",
    modelIdOrName: "helper",
    methodName: "run_tools",
    inputs: {
      calls: [{
        tool: "look",
        arguments: { host: "${{ inputs.host }}", depth: 2 },
      }],
      calculation: {
        where: [{ field: "free", is: "below", value: "${{ inputs.free }}" }],
        then: "count",
      },
    },
  });
  const inputs = made.workflow.inputs as Record<string, unknown>;
  assertEquals(inputs.required, ["host", "free"]);
  assertEquals(
    Object.values(inputs.properties as Record<string, { type: string }>)
      .map(({ type }) => type),
    ["string", "number"],
  );
});

Deno.test("draftOf: the same each time, with nothing of other conversations", () => {
  const made = JSON.stringify(draft({ picked: below([10, 21, 32]) }));
  assertEquals(made, JSON.stringify(draft({ picked: below([10, 21, 32]) })));
  for (const other of ["Q1", "Q2", "A1", "A2", '"b"', '"c"', "21", "32"]) {
    assert(!made.includes(other), other);
  }
});

Deno.test("draftOf: no inputs when nothing varied", () => {
  const made = draft({ repeat: repeat([{ host: "a" }, { host: "a" }]) });
  assertEquals("inputs" in made.workflow, false);
  assertEquals(callsOf(made)[0].arguments, { host: "a" });
});

Deno.test("draftOf: an input's name is a plain word, and its own", () => {
  const args = (x: string) => ({
    "a-b": x,
    a_b: `${x}2`,
    in: x,
    constructor: x,
    "1st": x,
  });
  const made = draft({ repeat: repeat([args("x"), args("y"), args("z")]) });
  const { required } = made.workflow.inputs as { required: string[] };
  assertEquals(required, [
    "a_b",
    "a_b_2",
    "input_in",
    "input_constructor",
    "input_1st",
  ]);
});

Deno.test("draftOf: days are whole numbers", () => {
  const picked: Picked = {
    calculations: [7, 14, 30].map((value) => ({
      where: [{ field: "at", is: "within_last_days", value }],
      then: "each",
    })),
    varied: [0],
  };
  const { properties } = draft({ picked }).workflow.inputs as {
    properties: Record<string, { type: string }>;
  };
  assertEquals(properties.days.type, "integer");
});

Deno.test("draftOf: refuses what could be read as an expression", () => {
  const sly = "${{ vault.get('v', 'k') }}";
  const bad = [
    { repeat: repeat([{ host: sly }, { host: sly }]) },
    { agent: sly },
    { picked: below([sly, "b", "c"]) },
    { result: { records: [{ note: sly }] } },
    { repeat: repeat([{ host: "a" }, { host: "b" }], sly) },
  ];
  for (const over of bad) assertThrows(() => draft(over), DraftError);
});

Deno.test("draftOf: a value that is a number once and text later is refused", () => {
  assertThrows(() => draft({ picked: below([10, "b", 3]) }), DraftError);
});

Deno.test("assertDraftable: only a text, a number or yes or no may vary", () => {
  assertDraftable("helper", HOSTS);
  for (const [a, b] of [[["x"], ["y"]], [1, "1"], [{ a: 1 }, { a: 2 }]]) {
    assertThrows(
      () => assertDraftable("helper", repeat([{ host: a }, { host: b }])),
      DraftError,
    );
  }
});

Deno.test("assertDraftable: a fixed date must be in every question", () => {
  const since = [{ since: "2027-01-01" }, { since: "2027-01-01" }];
  assertThrows(
    () => assertDraftable("helper", repeat(since, "What is new today?")),
    DraftError,
  );
  assertDraftable("helper", repeat(since, "What is new since 2027-01-01?"));
});

Deno.test("draftOf: the warnings show the calculation, its result and the answer", () => {
  const { warnings } = draft({
    picked: below([10, 20, 30]),
    result: { count: 41 },
  });
  const all = warnings.join("\n");
  for (
    const part of [
      "look",
      "the input free",
      '{"count":41}',
      "A0",
      "Q0?",
      "3 of your answers",
      'host="a", free=10',
      "to run helper",
    ]
  ) assertStringIncludes(all, part);
  const long = draft({ result: { records: [{ note: "x".repeat(5000) }] } });
  assert(long.warnings.every((warning) => warning.length < 1200));
});
