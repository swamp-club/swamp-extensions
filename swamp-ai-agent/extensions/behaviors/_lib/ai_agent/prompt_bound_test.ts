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

import { assert } from "jsr:@std/assert@1.0.19";
import { PromptBound } from "./prompt_bound.ts";

Deno.test("PromptBound: counts every part that is sent before the first reply", () => {
  const prompt = { instructions: "I", rule: "R", tools: [], messages: [] };
  const least = new PromptBound().of(prompt);
  const long = "x".repeat(10_000);
  for (
    const part of [
      { instructions: long },
      { rule: long },
      { tools: [{ name: "look", description: long, inputSchema: {} }] },
      { messages: [{ from: "caller" as const, text: long }] },
    ]
  ) {
    const bound = new PromptBound().of({ ...prompt, ...part });
    // or the most that a call could cost is more than what was held for it
    assert(bound >= least + 9_999, `${Object.keys(part)}: ${bound}`);
  }
});
