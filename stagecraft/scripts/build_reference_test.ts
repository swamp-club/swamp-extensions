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
import {
  BEGIN,
  END,
  readReference,
  spliceReference,
  stageFieldsMarkdown,
} from "./build_reference.ts";
import { allStageFields } from "../extensions/models/_lib/engine/field_docs.ts";

Deno.test("reference: REFERENCE.md's stage fields match the schema's descriptions", async () => {
  const text = await readReference();
  assert(
    text === spliceReference(text),
    "REFERENCE.md's stage fields are stale: run deno task build:reference " +
      "in stagecraft/",
  );
});

Deno.test("reference: every documented field has a row", () => {
  const markdown = stageFieldsMarkdown();
  for (const field of allStageFields()) {
    assert(
      markdown.includes(field.description.slice(0, 40)),
      `${field.path} is missing from the generated tables`,
    );
  }
});

Deno.test("reference: splicing keeps the text around the markers", () => {
  const text = `before\n${BEGIN}\nold\n${END}\nafter\n`;
  const next = spliceReference(text);
  assert(next.startsWith(`before\n${BEGIN}\n\n`));
  assert(next.endsWith(`\n\n${END}\nafter\n`));
  assertEquals(spliceReference(next), next);
  assertThrows(() => spliceReference("no markers"), Error, "markers");
});
