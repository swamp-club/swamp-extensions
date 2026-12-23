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

const Settings = z.object({
  /** The file its next answer is read from. */
  answers: z.string(),
});

/**
 * Stands in for `@swamp/agent-runner`, so no test calls a live model. The
 * checker-lens tests hold the same call to the real runner's schemas.
 */
export const model = {
  type: "@demo/runner",
  version: "2026.12.22.1",
  globalArguments: Settings,
  resources: {
    runResult: {
      description: "What the agent answered",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    run: {
      description: "Answer from a file",
      arguments: z.object({
        prompt: z.string(),
        readOnly: z.literal(true),
        persistSession: z.literal(false),
        workingDir: z.string(),
        outputSchema: z.record(z.string(), z.unknown()),
        model: z.string().optional(),
      }),
      execute: async (
        args: { model?: string },
        context: {
          globalArgs: Record<string, unknown>;
          writeResource(
            spec: string,
            name: string,
            data: Record<string, unknown>,
          ): Promise<unknown>;
        },
      ) => {
        const { answers } = Settings.parse(context.globalArgs);
        const handle = await context.writeResource(
          "runResult",
          `run-${crypto.randomUUID()}`,
          {
            output: await Deno.readTextFile(answers),
            exitCode: 0,
            usage: { model: args.model ?? "default" },
          },
        );
        return { dataHandles: [handle] };
      },
    },
  },
};
