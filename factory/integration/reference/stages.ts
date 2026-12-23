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
import type { ProcessContext } from "../../_shared/lib/context.ts";
import { requireProcess } from "../../_shared/lib/lifecycle.ts";

const stage = (description: string) => ({
  description,
  arguments: z.object({ state: z.string().optional() }),
  execute: (
    _args: unknown,
    context: ProcessContext & { definition: { name: string } },
  ) => {
    requireProcess(context);
    return Promise.resolve({ dataHandles: [] });
  },
});

export const extension = {
  type: "@swamp/factory/item",
  methods: [{
    scratch_planned: stage("The plan is good"),
    scratch_built: stage("There is a commit to look at"),
    scratch_verified: stage("The tests pass"),
    scratch_done: stage("It does what the plan says"),
    scratch_rework: stage("Back to building"),
    scratch_stalled: stage("A stage failed or went quiet"),
    scratch_resume: stage("A person looked at it"),
  }],
};
