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

import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import {
  Access,
  type Datastore,
  feed,
  idIn,
  Model,
  type Result,
  tokensFor,
  withCopy,
  withRepo,
  withServe,
  workflow,
} from "./harness.ts";
import { search } from "./stored.ts";

/** as in serve_test.ts */
const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

/** made up, with all that JSON escapes; no part of it may be stored */
const SECRET = 'mAdeUpStart"and\\then\nmAdeUpEnd';
const PARTS = ["mAdeUpStart", "mAdeUpEnd"];
const NONE = /Nothing is kept of what the tools returned[^\n"]*/;

/** a behavior that hands out a secret in every way that a tool can */
const LEAKY = `import { z } from "npm:zod@4.6.7";
const found = {
  description: "What was found",
  schema: z.object({ text: z.string() }),
  lifetime: "1d",
  garbageCollection: 5,
};
const read = (description, text) => ({
  description,
  kind: "read",
  arguments: z.object({}),
  execute: async (_, context) => ({
    dataHandles: [
      await context.writeResource("found", "found-main", {
        text: text(context.globalArgs.mark),
      }),
    ],
  }),
});
export const behavior = {
  type: "@probe/leaky",
  version: "2026.12.30.1",
  globalArguments: z.object({ mark: z.string() }),
  resources: { found },
  methods: {
    plain: read("As it is.", (mark) => "TOOLTEXT " + mark),
    nested: read("In JSON.", (mark) => JSON.stringify([JSON.stringify({ mark })])),
    large: read("A lot.", () => "\\u00e9".repeat(199_000)),
    fail: {
      description: "Fails.",
      kind: "read",
      arguments: z.object({}),
      execute: (_, context) => {
        throw new Error("Bad login " + context.globalArgs.mark);
      },
    },
  },
};
`;

const tool = (method: string) => ({
  name: method,
  behavior: "leaky",
  method,
  maxResultChars: 200_000,
});

const must = (result: Result): Result => {
  assert(result.ok, result.output);
  return result;
};

const open = (who: Access, id: string, agent = "keeps") =>
  who.swamp(
    ...["behavior", "run", agent, "trace", "--json"],
    ...["--input", `id=${id}`],
  );

interface Entry {
  readonly step: number;
  readonly text?: string;
  readonly left?: string;
}

const entriesIn = (result: Result): Entry[] => {
  const { output } = must(result);
  const { dataArtifacts } = JSON.parse(output.match(/\{[^]*\}/)![0]);
  return dataArtifacts[0].attributes.entries;
};

/** the names of what an agent has stored of one kind */
const stored = async (boss: Access, agent: string, spec: string) => {
  const { output } = must(
    await boss.swamp(
      ...["data", "query", "--json", "--select", "name"],
      `modelName == "${agent}" && specName == "${spec}"`,
    ),
  );
  return JSON.parse(output.match(/\{[^]*\}/)![0]).results as string[];
};

const answersOf = async (boss: Access, agent: string) => {
  const { output } = must(
    await boss.swamp(
      ...["data", "query", "--json", "--select"],
      '{"name": name, "version": version, "attributes": attributes}',
      `modelName == "${agent}" && specName == "answer"`,
    ),
  );
  return JSON.parse(output.match(/\{[^]*\}/)![0]).results as {
    name: string;
    version: number;
    attributes: Record<string, unknown>;
  }[];
};

/** a step's own rules for what it saves: another lifetime, or another name */
const OVERRIDES = ["trace", "answer"].flatMap((spec) =>
  [
    [`${spec}-time`, spec, "lifetime: 1y"],
    [`${spec}-name`, spec, "vary: [question]"],
  ] as const
);

const asking = (agent: string, spec: string, rule: string) =>
  `jobs:
  - name: main
    steps:
      - name: ask
        dataOutputOverrides:
          - specName: ${spec}
            ${rule}
        task:
          type: behavior
          behavior: ${agent}
          methodName: ask
          inputs:
            question: LEAK
`;

Deno.test({
  name: "through a serve: what tools returned is kept as asked, and masked",
  // the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model((question, turn) => {
      if (turn > 0) return "DONE";
      const uses = (names: string[]) =>
        names.map((name) => ({ tool: name, input: {} }));
      if (question.includes("LEAK")) return uses(["plain", "nested", "fail"]);
      if (question.includes("FILL")) return uses(Array(11).fill("large"));
      return "NOTHING USED";
    });
    await withRepo(async (repo) => {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/behaviors/leaky.ts"),
        LEAKY,
      );
      const tokens = await tokensFor(repo, ["boss", "ann", "bob"]);
      // or swamp has nothing yet that keeps a vault from anyone
      await repo.must("vault", "create", "local_encryption", "support");
      await feed(repo.dir, SECRET, "vault", "put", "support", "leak");
      for (const who of ["ann", "bob"]) {
        for (const on of ["vault:support", "behavior:leaky"]) {
          await repo.must(
            ...["access", "grant", "create", "--subject", `user:${who}`],
            ...["--allow", "read", "--on", on],
          );
        }
        for (const agent of ["keeps", "plain", "leaky"]) {
          await repo.must(
            ...["access", "grant", "create", "--subject", `user:${who}`],
            ...["--allow", "run", "--on", `behavior:${agent}`],
          );
        }
      }
      // before a serve, which is then the only one that writes
      for (const [name, spec, rule] of OVERRIDES) {
        await workflow(repo, name, asking("keeps", spec, rule));
      }
      await withServe(repo, tokens, async (serve) => {
        const [boss, ann, bob] = ["boss", "ann", "bob"].map(serve.as);
        await boss.create("@probe/leaky", "leaky", {
          mark: '${{ vault.get("support", "leak") }}',
        });
        const settings = model.settings({
          tools: ["plain", "nested", "large", "fail"].map(tool),
          limits: { costUsd: 100 },
        });
        await boss.create("@swamp/swamp-ai-agent", "plain", settings);
        await boss.create("@swamp/swamp-ai-agent", "keeps", {
          ...settings,
          trace: { toolResults: true },
        });
        const asked = must(await ann.ask("keeps", "LEAK"));
        const id = idIn(asked);

        await t.step("its own asker opens it, without the secret", async () => {
          const shown = await open(ann, id);
          const entries = entriesIn(shown);
          assertEquals(entries.map(({ step }) => step), [1, 2, 3]);
          assertStringIncludes(entries[0].text!, "TOOLTEXT ***");
          assertStringIncludes(entries[1].text!, "***");
          assertStringIncludes(entries[2].text!, "Bad login ***");
          for (const part of PARTS) assert(!shown.output.includes(part));
        });

        await t.step("nobody else does, an admin included", async () => {
          const said: (string | undefined)[] = [];
          for (
            const [who, one] of [
              [bob, id],
              [boss, id],
              [ann, `answer-${crypto.randomUUID()}`],
              [ann, id.replace("answer", "trace")],
            ] as const
          ) {
            const { ok, output } = await open(who, one);
            assertEquals(ok, false, output);
            said.push(output.match(NONE)?.[0]);
          }
          assert(said[0] !== undefined);
          assertEquals(new Set(said).size, 1);
        });

        await t.step(
          "an agent without the setting keeps only figures",
          async () => {
            const plain = idIn(must(await ann.ask("plain", "LEAK")));
            assertEquals(await stored(boss, "plain", "trace"), []);
            const { output } = must(
              await boss.swamp(
                ...["data", "query", 'modelName == "plain"', "--json"],
                ...["--select", "attributes"],
              ),
            );
            assertStringIncludes(output, '"steps"');
            assert(!output.includes("TOOLTEXT"));
            assertEquals((await open(ann, plain, "plain")).ok, false);
          },
        );

        await t.step("the logs hold none of it", async () => {
          const { output } = must(
            await boss.swamp(
              "behavior",
              "output",
              "search",
              "keeps",
              "--json",
            ),
          );
          const runs: { id: string; methodName: string }[] =
            JSON.parse(output.match(/[[{][^]*[\]}]/)![0]).results;
          const logs = await Promise.all(
            runs.map(async ({ id, methodName }) => ({
              methodName,
              log: must(await boss.swamp("behavior", "history", "logs", id))
                .output,
            })),
          );
          const all = JSON.stringify(logs, null, 1);
          assert(logs.some(({ methodName }) => methodName === "trace"), all);
          assert(
            logs.some(({ methodName, log }) =>
              methodName === "ask" && log.includes('Tool: "plain"')
            ),
            all,
          );
          for (const { log } of logs) {
            assert(
              !log.includes("TOOLTEXT") && !log.includes("Bad login"),
              log,
            );
          }
        });

        await t.step(
          "a workflow's step with another lifetime or name ends it",
          async () => {
            const before = await stored(boss, "keeps", "trace");
            // serve takes few connections a minute, so each list is used twice
            let had = await answersOf(boss, "keeps");
            for (const [name, spec] of OVERRIDES) {
              const { output } = must(
                await boss.swamp("workflow", "run", name),
              );
              assertStringIncludes(
                output,
                "What the tools returned is not kept",
              );
              assertEquals(await stored(boss, "keeps", "trace"), before);
              // one answer more, under one name, that says nothing is kept
              const now = await answersOf(boss, "keeps");
              const [latest, ...more] = now.filter((one) =>
                !had.some(({ name }) => name === one.name)
              );
              had = now;
              assertEquals(more, [], name);
              assertEquals(
                [
                  latest.version,
                  latest.attributes.status,
                  latest.attributes.trace,
                ],
                [spec === "answer" ? 2 : 1, "answered", undefined],
                name,
              );
            }
          },
        );

        await t.step("one at its cap comes through in one reply", async () => {
          const full = idIn(must(await ann.ask("keeps", "FILL")));
          const entries = entriesIn(await open(ann, full));
          assertEquals(entries.length, 11);
          const kept = entries.filter(({ text }) => text !== undefined);
          assert(kept.length >= 9, `${kept.length}`);
          assertEquals(kept[0].text!.match(/\u00e9/g)!.length, 199_000);
          assertEquals(entries.at(-1), { step: 11, left: "too_large" });
        });

        if (datastore !== undefined) {
          await t.step("a second node opens and deletes one too", async () => {
            const there = idIn(must(await ann.ask("keeps", "LEAK")));
            await withCopy(
              repo,
              (second) =>
                withServe(second, tokens, async (other) => {
                  const { length } = entriesIn(
                    await open(other.as("ann"), there),
                  );
                  assertEquals(length, 3);
                  assertEquals((await open(other.as("bob"), there)).ok, false);
                  must(
                    await other.as("ann").swamp(
                      ...["behavior", "run", "keeps", "delete_conversation"],
                      ...["--input", `id=${there}`],
                    ),
                  );
                }, { claimed: serve.url }),
            );
            const { ok, output } = await open(ann, there);
            assertEquals(ok, false, output);
            assertStringIncludes(output, "Nothing is kept");
          });
        }

        await t.step("a delete takes it along", async () => {
          const name = id.replace("answer", "trace");
          assert((await stored(boss, "keeps", "trace")).includes(name));
          must(
            await ann.swamp(
              ...["behavior", "run", "keeps", "delete_conversation"],
              ...["--input", `id=${id}`],
            ),
          );
          assert(!(await stored(boss, "keeps", "trace")).includes(name));
        });
      });
      // what the agent wrote; the tool's own behavior keeps its data itself
      const own = new Access(
        join(repo.dir, ".swamp/data/@swamp/swamp-ai-agent"),
      );
      const { found, looked } = await search(own, PARTS);
      assert(looked.files > 0);
      assertEquals([...found.values()], [[], []]);
    }, datastore);
  },
});

Deno.test({
  name: "in a repo with a low limit on records, the answer is kept without it",
  // of the same size on any datastore
  ignore: datastore !== undefined,
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model((_, turn) =>
      turn > 0
        ? "DONE"
        : [{ tool: "large", input: {} }, { tool: "large", input: {} }]
    );
    await withRepo(async (repo) => {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/behaviors/leaky.ts"),
        LEAKY,
      );
      // more than one result is, and less than two
      await Deno.writeTextFile(
        join(repo.dir, ".swamp.yaml"),
        "\nresourceSize:\n  warnBytes: 500000\n  maxBytes: 600000\n",
        { append: true },
      );
      await repo.create("@probe/leaky", "leaky", { mark: "MARK" });
      await repo.create("@swamp/swamp-ai-agent", "keeps", {
        ...model.settings({
          tools: [tool("large")],
          limits: { costUsd: 100 },
        }),
        trace: { toolResults: true },
      });
      const asked = must(await repo.ask("keeps", "Q"));
      assertStringIncludes(asked.output, "could not be kept");
      assertEquals(await stored(repo, "keeps", "trace"), []);
      assertEquals(await stored(repo, "keeps", "answer"), [idIn(asked)]);
    });
  },
});
