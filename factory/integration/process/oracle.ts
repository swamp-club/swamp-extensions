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
import {
  DecideArguments,
  type DeciderContext,
  runDecide,
  runResource,
} from "../../_shared/slot_lib/decider.ts";

const Settings = z.object({
  outcome: z.string(),
  confidence: z.number(),
  unavailable: z.boolean().default(false),
});

/** Stands in for an AI that decides. */
export const model = {
  type: "@demo/oracle",
  version: "2026.12.23.1",
  globalArguments: Settings,
  resources: { run: runResource },
  methods: {
    open: {
      description: "Create it without deciding anything",
      arguments: z.object({}),
      execute: () => Promise.resolve({ dataHandles: [] }),
    },
    decide: {
      description: "Answer a question",
      arguments: DecideArguments,
      execute: (args: DecideArguments, context: DeciderContext) =>
        runDecide(context, {
          ...args,
          by: { kind: "agent" },
          work: () => {
            const { unavailable, ...answer } = Settings.parse(
              context.globalArgs,
            );
            if (unavailable) throw new Error("503 from the model");
            return { ...answer, model: "oracle-1" };
          },
        }),
    },
  },
};
