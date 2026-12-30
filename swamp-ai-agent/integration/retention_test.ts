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

import { DatabaseSync } from "node:sqlite";
import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import {
  type Access,
  type Datastore,
  idIn,
  Model,
  runsOf,
  tokensFor,
  until,
  type Values,
  withRepo,
  withServe,
  workflow,
} from "./harness.ts";
import { filesUnder, formsOf, search, textOfObject } from "./stored.ts";

/** as in serve_test.ts */
const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

const mark = (what: string) => `${what}${crypto.randomUUID().slice(0, 8)}`;
const MARKS = [mark("QUESTION"), mark("INPUT"), mark("ANSWER")];
// each twice, as one can be cut in two by the end of a database page
const [QUESTION, INPUT, ANSWER] = MARKS.map((one) =>
  `${one} and once more ${one}`
);

const script = (question: string) =>
  question.includes("HANG")
    ? "HANG" as const
    : question.includes("LOOP")
    ? [{ tool: "look", input: { host: "a" } }]
    : question.includes("LONG")
    ? `${"It goes on. ".repeat(100)}${ANSWER}`
    : `${ANSWER}.`;

const settingsOf = (model: Model, keepAnswersFor: string): Values =>
  model.settings({
    keepAnswersFor,
    limits: { modelCalls: 2 },
    inputSchema: { type: "object", properties: { note: { type: "string" } } },
    tools: [{ name: "look", behavior: "web-1", method: "look_up" }],
    evals: {
      costUsd: 5,
      cases: [{ name: "one", question: "A case", assert: ["false"] }],
    },
  });

/** an answer, a failure, an interrupted question and an eval */
async function use(
  model: Model,
  as: Access,
  agent: string,
  interrupt: boolean,
): Promise<void> {
  const more = { input: { note: INPUT } };
  const answered = await as.ask(agent, `${QUESTION} fine`, more);
  assert(answered.ok, answered.output);
  assert(answered.output.includes(ANSWER), "whoever asked is shown it");
  const failed = await as.ask(agent, `${QUESTION} LOOP`, more);
  assert(!failed.ok && failed.output.includes("limit on model calls"));
  const long = await as.swamp(
    ...["behavior", "run", agent, "ask", "--json"],
    ...["--input", `question=${QUESTION} LONG`],
  );
  assert(long.output.includes(ANSWER), "a long answer is shown whole");
  const evaluated = await as.swamp(
    ...["behavior", "run", agent, "eval", "--json"],
    ...["--input", "failOnFailure:json=false"],
  );
  assert(evaluated.ok, evaluated.output);
  assert(evaluated.output.includes(ANSWER), evaluated.output);
  if (!interrupt) return;
  const before = model.asked.length;
  const run = await as.start(
    ...["behavior", "run", agent, "ask"],
    ...["--input", `question=${QUESTION} HANG`],
  );
  const ended = run.output();
  await until("the question began", () => model.asked.length > before);
  run.kill("SIGINT");
  assertEquals((await ended).success, false);
}

Deno.test("the search reads what is packed, and refuses what it can't read", async () => {
  const [one] = MARKS;
  for (const before of ["", "a", "ab", "abc"]) {
    const packed = btoa(`${before}${one} and more`);
    assert(formsOf(one).some((form) => packed.includes(form)), before);
  }
  assert(formsOf(one).every((form) => form.length > one.length / 2));
  // "abcabcabcabcabcab", as three letters and a match that overlaps itself
  const block = [0x3a, 97, 98, 99, 3, 0, 0];
  const ltx = new Uint8Array(100 + 10 + block.length + 6);
  ltx.set(new TextEncoder().encode("LTX1"));
  const view = new DataView(ltx.buffer);
  view.setUint32(8, 17);
  view.setUint32(100, 1);
  view.setUint16(104, 1);
  view.setUint32(106, block.length);
  ltx.set(block, 110);
  assertEquals(await textOfObject("a.ltx", ltx), "abcabcabcabcabcab");
  const key = "ns/_/token-secrets/encryption-key";
  assertEquals(await textOfObject(key, new Uint8Array(32).fill(0xff)), "");
  for (const [name, size] of [["odd", 32], [key, 33]] as const) {
    await assertRejects(
      () => textOfObject(name, new Uint8Array(size).fill(0xff)),
      Error,
      "in a form this can't read",
    );
  }
});

Deno.test({
  name: "ephemeral: no file or object holds what was asked or answered",
  // the model's server is still closing its connections
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await repo.create("@probe/web", "web-1", { mark: "M" });
      const tokens = await tokensFor(repo, ["boss"]);
      for (const [name, keep] of [["none", "ephemeral"], ["some", "30d"]]) {
        await repo.create(
          "@swamp/swamp-ai-agent",
          name,
          settingsOf(model, keep),
        );
      }
      await use(model, repo, "none", true);
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        await boss.create(
          "@swamp/swamp-ai-agent",
          "served",
          settingsOf(model, "ephemeral"),
        );
        await use(model, boss, "served", false);
        const refused = await boss.ask("served", `${QUESTION} more`, {
          after: `answer-${crypto.randomUUID()}`,
        });
        assert(refused.output.includes("This agent keeps no answers"));
        const list = await boss.run("served", "conversations", {});
        assert(list.ok && !list.output.includes(QUESTION), list.output);
      });
      const { found, looked } = await search(repo, MARKS, datastore);
      assertEquals([...found.values()], [[], [], []]);

      // or the search would prove nothing
      await use(model, repo, "some", false);
      const kept = await search(repo, MARKS, datastore);
      for (const [mark, at] of kept.found) {
        const inBucket = at.filter((name) => name.startsWith("@")).length;
        assert(at.length > inBucket, `${mark} was in no file`);
        if (datastore !== undefined) {
          assert(inBucket > 0, `${mark} in no object`);
        }
      }
      assert(looked.files > 20, `${looked.files} files`);
    }, datastore);
  },
});

/** how many answers of an agent are stored, whoever's they are */
async function answersOf(as: Access, agent: string): Promise<number> {
  const found = await as.must(
    ...["data", "query", "--json"],
    `modelName == "${agent}" && specName == "answer"`,
  );
  return JSON.parse(found.match(/[[{][^]*[\]}]/)![0]).results.length;
}

const asking = (agent: string, gate: boolean) =>
  `jobs:
  - name: main
    steps:
      - name: ask
        task:
          type: behavior
          behavior: ${agent}
          methodName: ask
          inputs:
            question: What is up?
${
    gate
      ? `      - name: gate
        dependsOn:
          - step: ask
            condition: { type: succeeded }
        task:
          type: manual_approval
          prompt: Go on?
`
      : ""
  }      - name: use
        dependsOn:
          - step: ${gate ? "gate" : "ask"}
            condition: { type: succeeded }
        task:
          type: assert
          expr: >-
            data.query('modelName == "${agent}" && specName == "answer" && workflowRunId == "' + run.id + '"').size() == 1
          message: the answer is gone
`;

Deno.test({
  name:
    "in a workflow: ephemeral lasts to the next step, workflow past an approval",
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await repo.create("@probe/web", "web-1", { mark: "M" });
      for (const keep of ["ephemeral", "workflow"]) {
        const settings = settingsOf(model, keep);
        delete settings.inputSchema;
        await repo.create("@swamp/swamp-ai-agent", keep, settings);
        await workflow(repo, `${keep}-plain`, asking(keep, false));
        await repo.must("workflow", "run", `${keep}-plain`);
        await workflow(repo, `${keep}-gated`, asking(keep, true));
        await repo.swamp("workflow", "run", `${keep}-gated`);
        const { ok, output } = await repo.swamp(
          ...["workflow", "approve", `${keep}-gated`, "gate", "--resume"],
        );
        assertEquals(ok, keep === "workflow", output);
        if (!ok) assert(output.includes("the answer is gone"), output);
      }
      // a step's own lifetime wins, and the log says so
      await workflow(
        repo,
        "overruled",
        asking("ephemeral", false).replace(
          "        task:\n",
          "        dataOutputOverrides:\n          - specName: answer\n            lifetime: infinite\n        task:\n",
        ),
      );
      const overruled = await repo.must("workflow", "run", "overruled");
      assert(
        overruled.includes("another lifetime for this: infinite"),
        overruled,
      );
      const stored = await repo.must(
        "data",
        "query",
        'modelName == "ephemeral" && specName == "answer"',
        "--json",
      );
      assertEquals(JSON.parse(stored).results.length, 1);
      // one that a workflow asked for can be read later, and a direct one is not kept
      const direct = await repo.ask("workflow", "Directly?");
      assert(direct.ok, direct.output);
      assert(direct.output.includes("only when a workflow asks"));
      const list = await repo.must(
        "behavior",
        "run",
        "workflow",
        "conversations",
        "--json",
      );
      assert(list.includes("What is up?") && !list.includes("Directly?"));
    }, datastore);
  },
});

Deno.test({
  name:
    "expired: hidden at once, though still stored, and gone for good after data gc",
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await repo.create("@probe/web", "web-1", { mark: "M" });
      await repo.create(
        "@swamp/swamp-ai-agent",
        "short",
        settingsOf(model, "1m"),
      );
      const id = idIn(await repo.ask("short", "First?"));
      const asked = Date.now();
      const list = () =>
        repo.must("behavior", "run", "short", "conversations", "--json");
      assert((await list()).includes("First?"));
      await until(
        "a minute went by",
        () => Date.now() > asked + 61_000,
        90,
      );
      assert(!(await list()).includes("First?"));
      const follow = await repo.ask("short", "Second?", { after: id });
      assert(!follow.ok && follow.output.includes("It may have expired"));
      const stored = () =>
        repo.must("data", "query", `name == "${id}"`, "--json");
      assert((await stored()).includes(id), "swamp still has it");
      await repo.must("data", "gc", "--force");
      assert(!(await stored()).includes("First?"));
    }, datastore);
  },
});

/** as if swamp had saved this record then: in its file, and in the catalog */
async function savedAt(repo: Access, record: string, at: Date) {
  let files = 0;
  for await (const [path, bytes] of filesUnder(join(repo.dir, ".swamp/data"))) {
    if (!path.endsWith(`/${record}/1/metadata.yaml`)) continue;
    const text = new TextDecoder().decode(bytes);
    const aged = text.replace(
      /^createdAt: .*$/m,
      `createdAt: '${at.toISOString()}'`,
    );
    assert(aged !== text);
    await Deno.writeTextFile(path, aged);
    files++;
  }
  let rows = 0n;
  for (const file of ["_catalog_v3.db", "_read_model_v3.db"]) {
    const db = new DatabaseSync(join(repo.dir, ".swamp/_read_model_v3", file));
    const tables = db.prepare(
      "SELECT m.name AS name, t.name AS time, k.name AS key FROM sqlite_master m JOIN pragma_table_info(m.name) t ON lower(replace(t.name, '_', '')) = 'createdat' JOIN pragma_table_info(m.name) k ON k.name IN ('name', 'data_name') WHERE m.type = 'table'",
    ).all();
    for (const { name, time, key } of tables) {
      rows += BigInt(
        db.prepare(`UPDATE "${name}" SET "${time}" = ? WHERE "${key}" = ?`)
          .run(at.toISOString(), record).changes,
      );
    }
    db.close();
  }
  assert(files === 1 && rows > 0n, `${files} files, ${rows} rows`);
}

Deno.test({
  name: "expired: when swamp's own cleanup says so, in each unit",
  // it ages the records by hand, which it can do only in the default datastore
  ignore: datastore !== undefined,
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      const [minute, day] = [60_000, 24 * 60 * 60_000];
      const units: [string, number][] = [
        ["30m", 30 * minute],
        ["2h", 120 * minute],
        ["3d", 3 * day],
        ["1w", 7 * day],
        ["1mo", 30 * day],
        ["1y", 365 * day],
      ];
      const made = [];
      for (const [keep, ms] of units) {
        const settings = settingsOf(model, keep);
        delete settings.tools;
        const agent = `for-${keep}`;
        await repo.create("@swamp/swamp-ai-agent", agent, settings);
        const old = idIn(await repo.ask(agent, "Which is old?"));
        const young = idIn(await repo.ask(agent, "Which is young?"));
        made.push({ agent, ms, old, young });
      }
      // ten minutes to either side of the end
      for (const { ms, old, young } of made) {
        const end = Date.now() - ms;
        await savedAt(repo, old, new Date(end - 10 * minute));
        await savedAt(repo, young, new Date(end + 10 * minute));
      }
      const cleanup = await repo.must("data", "gc", "--dry-run", "--json");
      for (const { agent, old, young } of made) {
        const list = await repo.must(
          ...["behavior", "run", agent, "conversations", "--json"],
        );
        assertEquals(
          [old, young].map((id) => [cleanup.includes(id), list.includes(id)]),
          [[true, false], [false, true]],
          agent,
        );
      }
      // one past its time can still be deleted by whoever asked
      const [{ agent, old }] = made;
      const gone = await repo.run(agent, "delete_conversation", { id: old });
      assert(gone.ok && gone.output.includes("Deleted 1"), gone.output);
    });
  },
});

Deno.test({
  name: "cancelled through a serve: the call is dropped and no answer is saved",
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      const tokens = await tokensFor(repo, ["boss"]);
      const asked = [["ephemeral", QUESTION], ["workflow", INPUT]];
      for (const [keep, question] of asked) {
        await workflow(
          repo,
          `long-${keep}`,
          asking(keep, false).replace("What is up?", `${question} HANG`),
        );
      }
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        for (const [keep] of asked) {
          const name = `long-${keep}`;
          const settings = settingsOf(model, keep);
          delete settings.tools;
          await boss.create("@swamp/swamp-ai-agent", keep, settings);
          const before = model.asked.length;
          const run = await boss.start("workflow", "run", name);
          const output = run.output();
          await until("it is asked", () => model.asked.length > before);
          const [{ runId }] = await runsOf(boss, name);
          await boss.must("workflow", "cancel", name, "--run", runId);
          await until("the call is dropped", () => model.asked[before].gone);
          await output;
          await until(
            "the run has ended",
            async () => (await runsOf(boss, name))[0].status !== "running",
          );
          assertEquals((await runsOf(boss, name))[0].status, "cancelled");
          assertEquals(await answersOf(boss, keep), 0);
          const next = await boss.ask(keep, "What is next?");
          assert(next.ok, next.output);
        }
      });
      // the workflows hold their questions, and the log only the one of an
      // agent that keeps answers when a workflow asks
      const { found } = await search(repo, MARKS, datastore);
      const logs = MARKS.map((mark) =>
        found.get(mark)!.filter((name) => name.endsWith(".log")).length
      );
      assertEquals(logs[0], 0);
      assert(logs[1] > 0, "or the search would prove nothing");
    }, datastore);
  },
});

/** a behavior that asks an agent itself, and says whether it was answered */
const CALLER = `import { z } from "npm:zod@4.6.7";
export const behavior = {
  type: "@probe/caller",
  version: "2026.12.30.1",
  globalArguments: z.object({}),
  resources: {
    heard: {
      description: "What the agent said",
      schema: z.object({ heard: z.string() }),
      lifetime: "1d",
      garbageCollection: 5,
    },
  },
  methods: {
    call: {
      description: "Asks an agent.",
      arguments: z.object({ agent: z.string() }),
      execute: async ({ agent }, context) => {
        const asked = await context.runModel({
          definition: agent,
          method: "ask",
          arguments: { question: "What is up?" },
        });
        const answered = asked.ok &&
          asked.resources[0].attributes.answer.includes("ANSWER");
        return {
          dataHandles: [
            await context.writeResource("heard", "heard-main", {
              heard: answered ? "HEARD" : "NOTHING",
            }),
          ],
        };
      },
    },
  },
};
`;

Deno.test({
  name:
    "called by another behavior: it gets the answer, and only a workflow's is kept with workflow",
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/behaviors/caller.ts"),
        CALLER,
      );
      await repo.create("@probe/caller", "caller", {});
      const calling = (agent: string) =>
        `jobs:
  - name: main
    steps:
      - name: call
        task:
          type: behavior
          behavior: caller
          methodName: call
          inputs:
            agent: ${agent}
`;
      // how many are kept after a direct call, and after one in a workflow
      const kept = { ephemeral: [0, 0], workflow: [0, 1], "30d": [1, 2] };
      for (const [keep, [direct, inWorkflow]] of Object.entries(kept)) {
        const agent = `keeps-${keep}`;
        const settings = settingsOf(model, keep);
        delete settings.tools;
        await repo.create("@swamp/swamp-ai-agent", agent, settings);
        const heard = async () => {
          const found = await repo.must(
            "data",
            "query",
            'modelName == "caller" && specName == "heard"',
            "--select",
            "content",
          );
          assert(found.includes("HEARD"), found);
        };
        await repo.must(
          ...["behavior", "run", "caller", "call"],
          ...["--input", `agent=${agent}`],
        );
        await heard();
        assertEquals(await answersOf(repo, agent), direct, keep);
        await workflow(repo, `calls-${keep}`, calling(agent));
        await repo.must("workflow", "run", `calls-${keep}`);
        await heard();
        assertEquals(await answersOf(repo, agent), inWorkflow, keep);
      }
    }, datastore);
  },
});
