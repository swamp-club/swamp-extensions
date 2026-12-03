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

import { assertEquals } from "jsr:@std/assert@1.0.19";
import { z } from "zod";
import { StageSchema } from "./contract.ts";
import { StageSchema as BrandStage } from "../../../../brand/extensions/models/_lib/contract.ts";
import { stageLayout } from "../../../../brand/extensions/models/_lib/templates.ts";
import { LAYOUT } from "./testing.ts";

/** A JSON Schema with the human descriptions left out. */
function shape(schema: z.ZodType): unknown {
  return JSON.parse(
    JSON.stringify(z.toJSONSchema(schema)),
    (key, value) => key === "description" ? undefined : value,
  );
}

// obs keeps a copy (extensions can't import each other); this fails when
// @swamp/video/brand changes the stage, so obs follows.
Deno.test("the stage is @swamp/video/brand's", () => {
  assertEquals(shape(StageSchema), shape(BrandStage));
});

Deno.test("the tests' layout is brand's default stage layout", () => {
  assertEquals(LAYOUT, stageLayout(0.8, 300));
});
