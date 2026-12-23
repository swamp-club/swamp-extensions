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

const Run = z.object({
  subject: z.string(),
  evidence: z.object({ kind: z.string(), name: z.string() }),
  verdict: z.literal("pass"),
  exitCode: z.number(),
});

interface RunContext {
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
}

/** Stands in for a checker: it saves a record that says what it ran. */
export const model = {
  type: "@demo/tests",
  version: "2026.12.22.1",
  globalArguments: z.object({}),
  resources: {
    run: {
      description: "One run",
      schema: Run,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    check: {
      description: "Run the tests",
      arguments: z.object({ subject: z.string() }),
      execute: async (args: { subject: string }, context: RunContext) => ({
        dataHandles: [
          await context.writeResource("run", "run-main", {
            subject: args.subject,
            evidence: { kind: "check_run", name: "tests" },
            verdict: "pass",
            exitCode: 0,
          }),
        ],
      }),
    },
  },
};
