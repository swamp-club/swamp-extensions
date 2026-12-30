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

import { z } from "npm:zod@4.6.7";

const count = z.number().int().nonnegative();

/** One thing that was done for an answer, in figures and fixed words only */
export const StepSchema = z.object({
  // any text, as a later version may have others
  kind: z.string().describe("model, tool or correction"),
  at: count.describe("When it began, in milliseconds after the question"),
  ms: count.describe("How long it took"),
  ended: z.string().optional().describe(
    "How a model call ended: tools, answer, or what went wrong",
  ),
  inputTokens: count.optional(),
  outputTokens: count.optional(),
  costUsd: z.number().nonnegative().optional(),
  estimated: z.boolean().optional().describe(
    "The provider didn't say what it used, so these are the most it can have been",
  ),
  call: count.optional().describe("Which of `toolCalls` it is, from 0"),
  chars: count.optional().describe(
    "How many characters of its result the model was given",
  ),
});

export type Step = z.infer<typeof StepSchema>;
