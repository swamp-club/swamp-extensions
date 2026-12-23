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

const Risk = z.object({ level: z.string(), certainty: z.number() });
const Total = z.object({ words: z.number() });

/**
 * Stands in for a team's own classifier. It has nothing in common with
 * typesafe-ai: other arguments, a level with a percentage, and two records.
 */
export const model = {
  type: "@demo/classifier",
  version: "2026.12.23.1",
  globalArguments: z.object({ riskyWord: z.string().default("billing") }),
  resources: {
    risk: {
      description: "How risky a text is",
      schema: Risk,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    total: {
      description: "How much was read",
      schema: Total,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: {
    rate: {
      description: "Say how risky a text is",
      arguments: z.object({ text: z.string() }),
      execute: async (args: { text: string }, context: {
        globalArgs: { riskyWord: string };
        writeResource(
          spec: string,
          name: string,
          data: Record<string, unknown>,
        ): Promise<unknown>;
      }) => {
        const risky = args.text.includes(context.globalArgs.riskyWord);
        return {
          dataHandles: [
            await context.writeResource("total", "total-main", {
              words: args.text.split(" ").length,
            }),
            await context.writeResource("risk", "risk-main", {
              level: risky ? "HIGH" : "LOW",
              certainty: 97,
            }),
          ],
        };
      },
    },
  },
};
