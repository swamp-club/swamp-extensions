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
  answers: z.string().optional(),
  /**
   * Compares the work with this plan instead, relative to the working
   * directory: every step needs a file named after it.
   */
  plan: z.string().optional(),
  /** Waits to answer until this many runs are under way at once. */
  together: z.object({ dir: z.string(), runs: z.number() }).optional(),
});

async function compared(
  plan: string,
  prompt: string,
  dir: string,
): Promise<string> {
  // It reads what it is told to, as an agent would.
  const name = `/${plan.split("/").pop()}`;
  const [, path] = [...prompt.matchAll(/^- (.*)$/gm)]
    .find(([, path]) => path.endsWith(name))!;
  const text = await Deno.readTextFile(
    path.startsWith("/") ? path : `${dir}/${path}`,
  );
  const done = [...Deno.readDirSync(dir)].map(({ name }) => name);
  const findings = [...text.matchAll(/^\d+\. \*\*(.+?)\*\*/gm)]
    .filter(([, id]) => !done.includes(`${id}.txt`))
    .map(([, id]) => ({
      rule: "plan-step",
      severity: "high",
      title: `The step ${id} was not done`,
      detail: "",
      file: null,
      line: null,
    }));
  const verdict = findings.length > 0 ? "fail" : "pass";
  return JSON.stringify({ verdict, reason: null, findings });
}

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
        sandbox: z.literal("required"),
        workingDir: z.string(),
        outputSchema: z.record(z.string(), z.unknown()),
        model: z.string().optional(),
      }),
      execute: async (
        args: { model?: string; prompt: string; workingDir: string },
        context: {
          globalArgs: Record<string, unknown>;
          writeResource(
            spec: string,
            name: string,
            data: Record<string, unknown>,
          ): Promise<unknown>;
        },
      ) => {
        const { answers, plan, together } = Settings.parse(context.globalArgs);
        if (together) {
          await Deno.writeTextFile(
            `${together.dir}/${crypto.randomUUID()}`,
            "",
          );
          const until = Date.now() + 45_000;
          while ([...Deno.readDirSync(together.dir)].length < together.runs) {
            if (Date.now() > until) throw new Error("No other run came");
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
        }
        const handle = await context.writeResource(
          "runResult",
          `run-${crypto.randomUUID()}`,
          {
            output: plan
              ? await compared(plan, args.prompt, args.workingDir)
              : await Deno.readTextFile(answers!),
            exitCode: 0,
            sandboxed: true,
            usage: { model: args.model ?? "default" },
          },
        );
        return { dataHandles: [handle] };
      },
    },
  },
};
