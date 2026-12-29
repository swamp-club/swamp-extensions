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

import { describe, expect, test } from "bun:test";
import {
  blockerIn,
  formState,
  inputFields,
  inputRequired,
  readForm,
  validateInput,
} from "./input.ts";

const schema = {
  type: "object",
  properties: {
    teamId: { type: "integer", minimum: 1, description: "MLB team id" },
    team: { type: ["string", "null"] },
    severity: { type: "string", enum: ["low", "high"], default: "low" },
    spoken: { type: "boolean" },
    seasons: { type: "array", items: { type: "integer" } },
    tags: { type: "array", items: { type: "string" } },
    filter: { type: "object", properties: { a: { type: "number" } } },
  },
  required: ["teamId"],
  additionalProperties: false,
};

describe("input form", () => {
  test("one field per property, by what it holds", () => {
    expect(inputFields(schema).map((f) => [f.name, f.kind, f.required]))
      .toEqual([
        ["teamId", "integer", true],
        ["team", "text", false],
        ["severity", "enum", false],
        ["spoken", "boolean", false],
        ["seasons", "list", false],
        ["tags", "list", false],
        ["filter", "json", false],
      ]);
    expect(inputFields({ type: "string" })).toEqual([]);
    expect(inputRequired(schema)).toBe(true);
    expect(inputRequired({ type: "object", properties: {} })).toBe(false);
  });

  test("starts from the defaults, or from a value sent before", () => {
    const fields = inputFields(schema);
    expect(formState(fields).severity).toBe("low");
    const again = formState(fields, {
      teamId: 113,
      seasons: [1975, 1976],
      filter: { a: 1 },
      spoken: true,
    });
    expect(again.teamId).toBe("113");
    expect(again.seasons).toBe("1975\n1976");
    expect(again.spoken).toBe(true);
    expect(again.severity).toBeUndefined();
    expect(readForm(fields, again).value).toEqual({
      teamId: 113,
      seasons: [1975, 1976],
      filter: { a: 1 },
      spoken: true,
    });
  });

  test("reads each field into its type, and names what it can't read", () => {
    const fields = inputFields(schema);
    const { value, errors } = readForm(fields, {
      teamId: " 147 ",
      team: "",
      severity: "high",
      seasons: "1927\n\n1928",
      tags: "a\nb",
      filter: "{oops",
    });
    expect(value).toEqual({
      teamId: 147,
      severity: "high",
      seasons: [1927, 1928],
      tags: ["a", "b"],
    });
    expect(errors).toEqual({ filter: "not valid JSON" });
    expect(readForm(fields, { teamId: "1.5" }).errors.teamId).toBe(
      "not a whole number",
    );
    expect(readForm(fields, { seasons: "1927\nlate" }).errors.seasons).toBe(
      "late: not a number",
    );
  });

  test("says which fields are missing, once nothing else is wrong", () => {
    const two = { ...schema, required: ["teamId", "team"] };
    expect(blockerIn(validateInput(two, {}))).toBe("Needs teamId, team");
    expect(blockerIn(validateInput(two, { teamId: 0 }))).toBe(
      "The input has problems to fix",
    );
  });

  test("checks against the schema as the agent does, by property", () => {
    expect(validateInput(schema, { teamId: 113 })).toEqual({});
    expect(validateInput(schema, {})).toEqual({ teamId: "required" });
    expect(validateInput(schema, { teamId: 0 })).toEqual({
      teamId: "0 is less than 1",
    });
    expect(validateInput(schema, { teamId: "x" })).toEqual({
      teamId: "should be a whole number",
    });
    expect(validateInput(schema, { teamId: 1, severity: "mid" })).toEqual({
      severity: "one of low, high",
    });
    expect(validateInput(schema, { teamId: 1, other: 2 })).toEqual({
      other: "not a property of this input",
    });
    expect(validateInput(schema, { teamId: 1, tags: ["a", 2] })).toEqual({
      tags: "item 2: should be string",
    });
  });
});
