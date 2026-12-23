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

interface LookupContext {
  definitionRepository: { findByNameGlobal(name: string): Promise<unknown> };
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
}

/** Looks a behavior up the way checker-lens looks for its runner. */
export const model = {
  type: "@demo/lookup",
  version: "2026.12.23.1",
  globalArguments: z.object({}),
  resources: {
    found: {
      description: "Whether it was found",
      schema: z.object({ found: z.boolean() }),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    find: {
      description: "Look for a behavior",
      arguments: z.object({ name: z.string() }),
      execute: async ({ name }: { name: string }, context: LookupContext) => {
        const found = await context.definitionRepository.findByNameGlobal(name);
        return {
          dataHandles: [
            await context.writeResource("found", "found-main", {
              found: Boolean(found),
            }),
          ],
        };
      },
    },
  },
};
