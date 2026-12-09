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
  METRICS_BEGIN,
  METRICS_END,
  metricsFieldsMarkdown,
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
  const text = `before\n${BEGIN}\nold\n${END}\nmiddle\n` +
    `${METRICS_BEGIN}\nold\n${METRICS_END}\nafter\n`;
  const next = spliceReference(text);
  assert(next.startsWith(`before\n${BEGIN}\n\n`));
  assert(next.includes(`\n\n${END}\nmiddle\n${METRICS_BEGIN}\n\n`));
  assert(next.endsWith(`\n\n${METRICS_END}\nafter\n`));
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

Deno.test("reference: every metrics field has a described row (swamp-club #5526)", () => {
  const markdown = metricsFieldsMarkdown();
  for (
    const path of [
      "schemaVersion",
      "visits",
      "usage",
      "cacheReadTokens",
      "dispatchesWithCache",
      "dispatchesPartialClosed",
      "recordsWithCache",
      "rework.reviewRounds.<name>.rounds",
      "dispatches[].outcomes",
    ]
  ) {
    assert(markdown.includes(`| \`${path}\` |`), path);
  }
  // No row without a description.
  for (const line of markdown.split("\n")) {
    if (!line.startsWith("| `")) continue;
    assert(!line.endsWith("|  |"), `undescribed: ${line}`);
  }
  // A field holding a named part links to its table.
  assert(
    markdown.includes(
      "| `usage` | [a usage block](#a-usage-block) |",
    ),
  );
});
