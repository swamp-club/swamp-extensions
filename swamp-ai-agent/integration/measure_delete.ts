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

/**
 * How long a delete takes when an agent holds many answers, and how many
 * commits it makes. Not a test: run it with counts, such as
 *
 *   deno run -A integration/measure_delete.ts 1000 5000
 *
 * AI_AGENT_TEST_DATASTORE is as in serve_test.ts
 */
import { type Datastore, idIn, Model, withRepo } from "./harness.ts";

const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

/** saves answers in the form `ask` does, without a model */
const SEED = `import { z } from "npm:zod@4.6.7";
import { behavior as agent } from "./swamp_ai_agent.ts";
export const extension = {
  type: "@swamp/swamp-ai-agent",
  methods: [{
    seed: {
      description: "Saves made-up answers, five to a conversation",
      kind: "action",
      arguments: z.object({ count: z.number() }),
      execute: async ({ count }, context) => {
        let after;
        for (let i = 0; i < count; i++) {
          if (i % 5 === 0) after = undefined;
          const id = "answer-" + crypto.randomUUID();
          await context.writeResource("answer", id, agent.resources.answer.schema.parse({
            question: "Seeded question " + i, askedBy: context.initiatedBy,
            askedAt: new Date(1.79e12 + i * 1000).toISOString(),
            ...(after ? { after } : {}), status: "answered",
            answer: "lorem ipsum dolor ".repeat(60), provider: "anthropic",
            model: "claude-test-1", modelCalls: 1, toolCalls: [],
            inputTokens: 500, outputTokens: 300, costUsd: 0.01, estimated: false,
          }));
          after = id;
        }
        return { dataHandles: [] };
      },
    },
  }],
};
`;

await using model = new Model(() => "short");
await withRepo(async (repo) => {
  await Deno.writeTextFile(`${repo.dir}/extensions/behaviors/seed.ts`, SEED);
  await repo.create("@swamp/swamp-ai-agent", "helper", model.settings());
  const commits = async () =>
    Number(
      (await repo.must("datastore", "status")).match(/Commits:\s+(\d+)/)?.[1],
    );
  let have = 0;
  for (const count of Deno.args.map(Number)) {
    while (have < count) {
      const more = Math.min(500, count - have);
      const { ok, output } = await repo.run("helper", "seed", { count: more });
      if (!ok) throw new Error(output);
      have += more;
    }
    const times: Record<string, number[]> = { list: [], delete: [] };
    const made: number[] = [];
    for (let i = 0; i < 3; i++) {
      const timed = async (what: string, ...args: string[]) => {
        const at = performance.now();
        const output = await repo.must("behavior", "run", "helper", ...args);
        times[what].push(Math.round(performance.now() - at));
        return output;
      };
      const output = await timed("list", "conversations", "--json");
      const before = await commits();
      const id = idIn({ ok: true, output });
      await timed("delete", "delete_conversation", "--input", `id=${id}`);
      made.push(await commits() - before);
      have -= 5;
    }
    console.log(
      `${count} answers`,
      JSON.stringify({ ...times, commits: made }),
    );
  }
}, datastore);
