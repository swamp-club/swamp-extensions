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
    demo_approve: stage("The plan is good"),
    demo_automate: stage("No person needs to approve the plan"),
    demo_rework: stage("Back to the plan"),
    demo_ship: stage("It is out"),
    demo_stalled: stage("A stage failed or went quiet"),
    demo_resume: stage("A person looked at it"),
  }],
};
