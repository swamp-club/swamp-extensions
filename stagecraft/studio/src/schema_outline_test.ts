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
  schemaOutline,
  schemaSummary,
} from "../../extensions/models/_lib/engine/schema_outline.ts";
import { EXAMPLES, loadOk } from "./test_support.ts";

Deno.test("schema outline: an object's fields, with types, required and descriptions", () => {
  const outline = schemaOutline({
    type: "object",
    required: ["summary"],
    additionalProperties: false,
    properties: {
      summary: { type: "string", minLength: 1, description: "One line." },
      status: { enum: ["succeeded", "failed"] },
      count: { type: "integer", minimum: 0 },
    },
  });
  assertEquals(outline.summary, "object, no other fields");
  assertEquals(outline.fields.map((f) => [f.name, f.type, f.required]), [
    ["summary", "string", true],
    ["status", "one of succeeded, failed", false],
    ["count", "integer ≥ 0", false],
  ]);
  assertEquals(outline.fields[0].description, "One line.");
  assertEquals(outline.fields[0].notes, ["at least 1 character"]);
  assertEquals(
    schemaSummary({ type: "object", properties: { a: {} } }),
    "object · 1 field",
  );
});

Deno.test("schema outline: an array of objects lists the items' fields under it", () => {
  const outline = schemaOutline({
    type: "object",
    properties: {
      findings: {
        type: "array",
        items: {
          type: "object",
          required: ["id"],
          properties: { id: { type: "string" }, ok: { type: "boolean" } },
        },
      },
    },
  });
  const findings = outline.fields[0];
  assertEquals(findings.type, "array of object");
  assertEquals(findings.children.map((c) => [c.name, c.required]), [
    ["id", true],
    ["ok", false],
  ]);
});

Deno.test("schema outline: refs, unions, consts and boolean schemas read in words", () => {
  const outline = schemaOutline({
    type: "object",
    properties: {
      a: { $ref: "#/$defs/thing" },
      b: { oneOf: [{ type: "string" }, { type: "null" }] },
      c: { const: "x" },
      d: true,
      e: { type: ["string", "null"], format: "uri" },
    },
  });
  assertEquals(outline.fields.map((f) => f.type), [
    "see #/$defs/thing",
    "one of: string | null",
    "exactly x",
    "any",
    "string or null",
  ]);
  assertEquals(outline.fields[4].notes, ["format uri"]);
});

Deno.test("schema outline: a self-nesting schema stops listing", () => {
  // deno-lint-ignore no-explicit-any
  const node: any = { type: "object", properties: {} };
  node.properties.child = node;
  let depth = 0;
  for (
    let at = schemaOutline(node).fields;
    at.length > 0;
    at = at[0].children
  ) {
    depth++;
  }
  assert(depth <= 6);
});

Deno.test("schema outline: every payload schema in the examples outlines", async () => {
  for (const name of EXAMPLES) {
    const loaded = await loadOk(name);
    assert(loaded.ok);
    for (const stage of loaded.definition.stages) {
      for (const p of [...stage.artifacts ?? [], ...stage.evidence ?? []]) {
        if (p.schema === undefined) continue;
        const outline = schemaOutline(p.schema);
        assert(outline.summary.startsWith("object"), `${name}/${p.name}`);
      }
    }
  }
});
