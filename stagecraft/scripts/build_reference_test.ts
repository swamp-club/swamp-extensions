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
  readStudioCss,
  spliceReference,
  stageFieldsMarkdown,
  themeTokensMarkdown,
} from "./build_reference.ts";
import { THEME_TOKENS } from "../extensions/models/_lib/engine/studio_theme_tokens.ts";
import { allStageFields } from "../extensions/models/_lib/engine/field_docs.ts";

Deno.test("reference: REFERENCE.md's stage fields match the schema's descriptions", async () => {
  const text = await readReference();
  assert(
    text === spliceReference(text, await readStudioCss()),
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

Deno.test("reference: every theme token has a row with its built-in values (swamp-club #4939)", async () => {
  const markdown = themeTokensMarkdown(await readStudioCss());
  for (const token of THEME_TOKENS) {
    assert(markdown.includes(`| \`${token.name}\` |`), token.name);
  }
  assert(markdown.includes("| `--accent` | colour | `#199e00` | `#39ff14` |"));
  assert(markdown.includes("| `--glow` | number (0 to 1) | `.7` | `1` |"));
});
