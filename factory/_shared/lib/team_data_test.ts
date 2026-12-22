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

import { assertEquals, assertThrows } from "@std/assert";
import { FactoryError } from "./errors.ts";
import {
  SUPPORTED_FORMATS,
  SUPPORTED_KEYWORDS,
  TeamData,
} from "./team_data.ts";

function field(schema: Record<string, unknown>): TeamData {
  return TeamData.compile({
    dataSchema: {
      version: "1",
      schema: { type: "object", properties: { f: schema }, required: ["f"] },
    },
  });
}

function accepts(data: TeamData, value: unknown): boolean {
  try {
    data.validate({ f: value });
    return true;
  } catch (error) {
    assertEquals((error as FactoryError).code, "data_invalid");
    return false;
  }
}

/** For each supported keyword: its value, one value it allows, one it refuses. */
const number: Record<string, [unknown, unknown, unknown]> = {
  const: [2, 2, 3],
  enum: [[1, 2], 2, 3],
  exclusiveMaximum: [3, 2, 3],
  exclusiveMinimum: [3, 4, 3],
  maximum: [3, 3, 4],
  minimum: [3, 3, 2],
  multipleOf: [2, 4, 3],
};
const PROOFS: Record<string, Record<string, [unknown, unknown, unknown]>> = {
  object: {
    additionalProperties: [false, {}, { extra: 1 }],
    properties: [{ a: { type: "string" } }, { a: "x" }, { a: 1 }],
    required: [["a"], { a: "x" }, {}],
  },
  array: {
    items: [{ type: "string" }, ["a"], [1]],
    maxItems: [1, ["a"], ["a", "b"]],
    minItems: [1, ["a"], []],
    uniqueItems: [true, ["a", "b"], ["a", "a"]],
  },
  string: {
    const: ["a", "a", "b"],
    enum: [["a", "b"], "a", "c"],
    format: ["date", "2026-01-31", "soon"],
    maxLength: [2, "ab", "abc"],
    minLength: [2, "ab", "a"],
    pattern: ["^a", "ab", "b"],
  },
  number,
  integer: number,
  boolean: { const: [true, true, false], enum: [[true], true, false] },
  null: {},
};
/** What a keyword needs beside it to be a valid schema. */
const BESIDE: Record<string, Record<string, unknown>> = {
  required: { properties: { a: { type: "string" } } },
  array: { items: { type: "string" } },
};

Deno.test("team data: every supported keyword is enforced", () => {
  for (const [type, keywords] of Object.entries(SUPPORTED_KEYWORDS)) {
    assertEquals(Object.keys(PROOFS[type]).sort(), [...keywords].sort(), type);
    for (const [keyword, [value, good, bad]] of Object.entries(PROOFS[type])) {
      const data = field({
        type,
        ...BESIDE[type],
        ...BESIDE[keyword],
        [keyword]: value,
      });
      assertEquals(accepts(data, good), true, `${type}.${keyword} good`);
      assertEquals(accepts(data, bad), false, `${type}.${keyword} bad`);
    }
  }
  const wrong = { a: 1 };
  for (const type of Object.keys(SUPPORTED_KEYWORDS)) {
    if (type === "object") continue;
    assertEquals(accepts(field({ type, ...BESIDE[type] }), wrong), false, type);
  }
  assertEquals(accepts(field({ type: "integer" }), 1.5), false);
});

Deno.test("team data: every supported format and combiner is enforced", () => {
  for (const format of SUPPORTED_FORMATS) {
    assertEquals(accepts(field({ type: "string", format }), "nope"), false);
  }
  const either = field({ anyOf: [{ type: "string" }, { type: "null" }] });
  assertEquals([accepts(either, null), accepts(either, 1)], [true, false]);
  const both = field({
    allOf: [{ type: "number", minimum: 1 }, { type: "number", maximum: 3 }],
  });
  assertEquals([accepts(both, 2), accepts(both, 4)], [true, false]);
  const typed = field({
    type: "object",
    additionalProperties: { type: "number" },
  });
  assertEquals([accepts(typed, { a: 1 }), accepts(typed, { a: "x" })], [
    true,
    false,
  ]);
});

Deno.test("team data: a schema that would be partly ignored is refused", () => {
  for (
    const schema of [
      { minimum: 5 },
      { type: ["string", "null"] },
      { type: "text" },
      { type: "string", minimum: 5 },
      { type: "number", minLength: 5 },
      { type: "number", minimun: 5 },
      { type: "string", format: "postcode" },
      { type: "array", maxItems: 1 },
      { type: "array", items: { type: "string" }, contains: {} },
      { type: "object", required: ["a"] },
      { type: "object", properties: { a: { type: "nope" } } },
      { type: "object", additionalProperties: { minimum: 1 } },
      { anyOf: [{ type: "string" }], type: "string" },
      { anyOf: [] },
      { not: { type: "string" } },
      { type: "string", sensitive: true },
      { type: "string", minLength: "5" },
      { type: "string", format: ["date"] },
      { type: "object", properties: { 1: { type: "null" } }, required: [1] },
      { type: "string", maxLength: -1 },
      { type: "string", pattern: "(" },
      { type: "string", pattern: "^\\p{L}+$" },
      { type: "string", enum: "a" },
      { type: "string", enum: [] },
      { type: "string", const: null },
      { type: "number", maximum: "10" },
      { type: "number", exclusiveMaximum: true, maximum: 3 },
      { type: "number", multipleOf: 0 },
      { type: "array", items: { type: "string" }, uniqueItems: "yes" },
      {
        type: "string",
        $schema: "https://json-schema.org/draft/2020-12/schema",
      },
      true,
    ]
  ) {
    const error = assertThrows(
      () => field(schema as Record<string, unknown>),
      FactoryError,
      undefined,
      JSON.stringify(schema),
    );
    assertEquals(error.code, "schema_unsupported");
  }
  assertThrows(
    () =>
      TeamData.compile({
        dataSchema: { version: "1", schema: { type: "string" } },
      }),
    FactoryError,
    "must have type object",
  );
  const draft = (name: string) =>
    TeamData.compile({
      dataSchema: {
        version: "1",
        schema: { $schema: `https://json-schema.org/${name}`, type: "object" },
      },
    });
  draft("draft/2020-12/schema");
  assertThrows(() => draft("draft-04/schema#"), FactoryError, "$schema");
});

Deno.test("team data: a refusal names the field and never its value", () => {
  const data = field({ type: "string", enum: ["a"], description: "One of a" });
  const error = assertThrows(
    () => data.validate({ f: "s3cret-value" }),
    FactoryError,
  );
  assertEquals(error.message.includes("f ("), true);
  assertEquals(error.message.includes("s3cret-value"), false);
});

Deno.test("team data: a kind's schema replaces the common one", () => {
  const schema = (name: string) => ({
    type: "object",
    properties: { [name]: { type: "string" } },
    required: [name],
  });
  const data = TeamData.compile({
    dataSchema: { version: "1", schema: schema("note") },
    kindSchemas: { deploy: { version: "7", schema: schema("env") } },
  });
  assertEquals(data.validate({ env: "prod" }, "deploy"), "7");
  assertEquals(data.validate({ note: "x" }, "merge"), "1");
  assertEquals(data.validate({ note: "x" }), "1");
  assertThrows(() => data.validate({ note: "x" }, "deploy"), FactoryError);
  assertThrows(() => data.validate(undefined), FactoryError);
  assertEquals(TeamData.compile({}).validate({ any: 1 }), undefined);
});
