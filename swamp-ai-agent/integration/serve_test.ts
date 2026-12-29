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
import {
  type Access,
  type Datastore,
  filesWith,
  follow,
  HOST_ANSWER,
  idIn,
  KEY,
  Model,
  readmeGrants,
  readmeWorkflow,
  runOf,
  type Say,
  type Serve,
  tokensFor,
  until,
  type Use,
  withCopy,
  withRepo,
  withServe,
} from "./harness.ts";

/**
 * Runs all of this on another datastore than a folder here, given as JSON:
 *
 * {"type":"@swamp/gcs-datastore","source":"datastore/gcs","config":
 *   {"bucket":"test","apiEndpoint":"http://127.0.0.1:4443"}}
 */
const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

/** made with these marks, so whatever holds one came from that behavior */
const BEHAVIORS = ["web-1", "web-2", "pay-1", "pay-2"];
const markOf = (behavior: string) => `MARK-${behavior}-KRAM`;

/** people with every mix of what a grant can say about them; the same each run */
const PEOPLE = Array.from({ length: 8 }, (_, index) => {
  const bit = (n: number) => (index * 2654435761 >>> n) % 2 === 1;
  return {
    who: `p${index}`,
    grants: BEHAVIORS.flatMap((behavior, b) => [
      ...(bit(3 + b * 3)
        ? [{ actions: ["read"], on: `behavior:${behavior}` }]
        : []),
      ...(bit(4 + b * 3)
        ? [{ actions: ["run"], on: `behavior:${behavior}` }]
        : []),
      ...(bit(5 + b * 3)
        ? [{ actions: ["read"], on: `data:${behavior}` }]
        : []),
    ]),
  };
});

/** a model that tries everything it could be offered, whatever it is told */
const EVERYTHING: Use[] = [
  ...BEHAVIORS.flatMap((behavior): Use[] => [
    { tool: behavior, input: { host: "a" } },
    { tool: "data_query", input: { predicate: `modelName == "${behavior}"` } },
    { tool: "behavior_get", input: { modelIdOrName: behavior } },
  ]),
  { tool: "data_query", input: { predicate: "true" } },
  { tool: "data_search", input: { query: "found" } },
  { tool: "behavior_search", input: { query: "" } },
  { tool: "run_search", input: {} },
];

function script(question: string, turn: number): Say | Promise<Say> {
  if (question.includes("GREEDY")) return turn === 0 ? EVERYTHING : "ALL DONE";
  if (question.includes("HANG")) return "HANG";
  if (question.includes("FOREVER")) {
    const again: Say = [{ tool: "web-1", input: { host: "a" } }];
    return new Promise((resolve) => setTimeout(() => resolve(again), 2000));
  }
  if (question.includes("LOOP")) {
    return [{ tool: "web-1", input: { host: "a" } }];
  }
  if (question.includes("lowest on disk")) {
    return turn === 0 ? EVERYTHING : '{"host":"from-the-agent"}';
  }
  return "PLAIN ANSWER";
}

Deno.test({
  name: `on a serve${datastore ? ` with ${datastore.type}` : ""}`,
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      const people = [
        "boss",
        "ann",
        "bob",
        "cat",
        "dan",
        ...PEOPLE.map((p) => p.who),
      ];
      for (const behavior of BEHAVIORS) {
        await repo.create("@probe/web", behavior, { mark: markOf(behavior) });
        const { ok, output } = await repo.run(behavior, "look_up", {
          host: "a",
        });
        assert(ok, output);
      }
      const tokens = await tokensFor(repo, people);
      // only as one of the group may ann ask `helper`, or see what it reads
      const group = ["access", "group"];
      await repo.must(...group, "create", "support");
      await repo.must(...group, "add-member", "support", "user:ann");
      for (const grant of await readmeGrants()) await repo.must(...grant);
      await readmeWorkflow(repo, "check", "checker");
      const grants = [
        ...["bob", "cat", ...PEOPLE.map((p) => p.who)].map((who) => ({
          who,
          actions: ["read"],
          on: "vault:other",
        })),
        { who: "dan", actions: ["run"], on: "behavior:helper" },
        ...["behavior:checker", "workflow:check"].map((on) => ({
          who: "ann",
          actions: ["run"],
          on,
        })),
        // bob may ask, and read nothing
        ...["behavior:helper", "behavior:queue"].map((on) => ({
          who: "bob",
          actions: ["run"],
          on,
        })),
        ...["left", "queue", "short", "short-lived"].flatMap((agent) =>
          ["ann", "cat"].map((who) => ({
            who,
            actions: ["run"],
            on: `behavior:${agent}`,
          }))
        ),
        { who: "cat", actions: ["read", "run"], on: "behavior:web-1" },
        ...PEOPLE.flatMap(({ who, grants }) => [
          { who, actions: ["run"], on: "behavior:helper" },
          ...grants.map((grant) => ({ who, ...grant })),
        ]),
      ];
      await Deno.mkdir(`${repo.dir}/grants`, { recursive: true });
      await Deno.writeTextFile(
        `${repo.dir}/grants/people.yaml`,
        JSON.stringify({
          grants: grants.map(({ who, actions, on }) => ({
            subject: `user:${who}`,
            effect: "allow",
            actions,
            resource: on,
          })),
        }),
      );

      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        const ann = serve.as("ann");
        const bob = serve.as("bob");
        const cat = serve.as("cat");
        const agent = (
          name: string,
          limits: Record<string, number> = {},
          more: Record<string, unknown> = {},
        ) =>
          boss.create(
            "@swamp/swamp-ai-agent",
            name,
            model.settings({
              tools: BEHAVIORS.map((behavior) => ({
                name: behavior,
                behavior,
                method: "look_up",
              })),
              reads: { resources: ["data:*", "behavior:*", "workflow:*"] },
              limits: {
                toolCalls: 100,
                modelCalls: 100,
                seconds: 120,
                ...limits,
              },
              ...more,
            }),
          );

        await t.step("only an admin makes an agent", async () => {
          await agent("helper", { seconds: 45 });
          await agent("left", { seconds: 15 });
          await agent("queue");
          await agent("short-lived");
          await agent("short", { modelCalls: 1 });
          await agent("checker", {}, { outputSchema: HOST_ANSWER });
          const made = await ann.swamp(
            ...["behavior", "create", "@swamp/swamp-ai-agent", "mine"],
            ...["--global-arg", "instructions=I"],
            ...["--global-arg", "model.provider=anthropic"],
            ...["--global-arg", "model.id=claude-test-1"],
            "--global-arg",
            'model.apiKey=${{ vault.get("default", "anthropic-key") }}',
          );
          assertEquals(made.ok, false, made.output);
        });

        let anns = "";
        await t.step(
          "with the README's grants, she gets what they name",
          async () => {
            const reply = await ann.ask("helper", "GREEDY for ann");
            assert(reply.ok, reply.output);
            anns = idIn(reply);
            const sent = model.sentFor("GREEDY for ann");
            assertStringIncludes(sent, markOf("web-1"));
            assert(!sent.includes(markOf("pay-1")), "ann's model saw pay-1");
            assertStringIncludes(reply.output, "3 of this agent's tools");
          },
        );

        await t.step("with no more than `run`, he gets nothing", async () => {
          const reply = await bob.ask("helper", "GREEDY for bob");
          assert(reply.ok, reply.output);
          const sent = model.sentFor("GREEDY for bob");
          assert(!sent.includes("-KRAM"), "bob's model saw data");
          // the grants keep each from reading the other's answer directly too
          const direct = await bob.swamp(
            "data",
            "query",
            'modelName == "helper"',
          );
          assert(!direct.output.includes("ALL DONE"), direct.output);
        });

        await t.step(
          "outside the group, those grants give nothing",
          async () => {
            const asked = model.asked.length;
            const reply = await cat.ask("helper", "GREEDY for cat");
            assertEquals(reply.ok, false, reply.output);
            assertEquals(model.asked.length, asked);
          },
        );

        await t.step(
          "in a workflow too, it reads as who started it",
          async () => {
            const run = await ann.swamp("workflow", "run", "check");
            assert(run.ok, run.output);
            const sent = model.sentFor("lowest on disk");
            assertStringIncludes(sent, markOf("web-1"));
            assert(!sent.includes(markOf("pay-1")), "the workflow saw pay-1");
            const { output } = await ann.swamp(
              ...[
                "data",
                "query",
                'modelName == "web-1"',
                "--select",
                "content",
              ],
            );
            assertStringIncludes(output, "from-the-agent");
          },
        );

        await t.step("nobody asks who could read the agent's key", async () => {
          const reply = await serve.as("dan").ask("helper", "Q from dan");
          assertEquals(reply.ok, false);
          assertStringIncludes(reply.output, "vault_access_not_set_up");
          assertEquals(model.sentFor("Q from dan"), "");
        });

        await t.step("nobody follows up somebody else's answer", async () => {
          const asked = model.asked.length;
          const refusal = async (after: string) => {
            const { ok, output } = await bob.ask("helper", "Tell me", {
              after,
            });
            assert(!ok, `bob followed up an answer: ${output}`);
            return output.match(/There is no answer with that id[^\n]*/)?.[0];
          };
          const theirs = await refusal(anns);
          assert(theirs !== undefined);
          assertEquals(
            theirs,
            await refusal(`answer-${crypto.randomUUID()}`),
          );
          assertEquals(model.asked.length, asked);
          const own = await ann.ask("helper", "And ann?", { after: anns });
          assert(own.ok, own.output);
        });

        await t.step(
          "each reads their own conversations back, and nobody else's",
          async () => {
            const kept = async () => {
              const { ok, output } = await boss.swamp(
                ...["data", "query", 'modelName == "helper"', "--json"],
              );
              assert(ok, output);
              return Number(output.match(/"total": (\d+)/)?.[1]);
            };
            // what a run wrote is only in its JSON
            const read = (who: Access, method: string, ...input: string[]) =>
              who.swamp(
                ...["behavior", "run", "helper", method, "--json"],
                ...input.flatMap((one) => ["--input", one]),
              );
            const before = await kept();
            assert(before > 0);

            const hers = await read(ann, "conversations");
            assert(hers.ok, hers.output);
            assertStringIncludes(hers.output, "GREEDY for ann");
            assert(!hers.output.includes("for bob"), hers.output);
            // he may run the agent and read none of its data
            const his = await read(bob, "conversations");
            assert(his.ok, his.output);
            assertStringIncludes(his.output, "GREEDY for bob");
            assert(!his.output.includes("for ann"), his.output);

            const whole = await read(ann, "conversation", `id=${anns}`);
            assert(whole.ok, whole.output);
            assertStringIncludes(whole.output, "GREEDY for ann");
            assertStringIncludes(whole.output, "And ann?");
            assertStringIncludes(whole.output, "ALL DONE");

            const refusal = async (id: string) => {
              const { ok, output } = await read(
                bob,
                "conversation",
                `id=${id}`,
              );
              assert(!ok, `bob read a conversation: ${output}`);
              assert(!output.includes("for ann"), output);
              return output.match(/You have no conversation with that id[^\n]*/)
                ?.[0];
            };
            const theirs = await refusal(anns);
            assert(theirs !== undefined);
            assertEquals(
              theirs,
              await refusal(`answer-${crypto.randomUUID()}`),
            );

            // reading leaves no copy behind for someone else to find
            assertEquals(await kept(), before);
          },
        );

        await t.step(
          "a question without an answer keeps its record",
          async () => {
            const reply = await ann.ask("short", "LOOP");
            assertEquals(reply.ok, false);
            const { output } = await boss.swamp(
              ...["data", "query", `name == "${idIn(reply)}"`],
              ...["--select", "content"],
            );
            assertStringIncludes(
              output,
              "limit on model calls",
              "no record was kept",
            );
          },
        );

        await t.step("a slow question, side by side", async (t) => {
          await Promise.all([
            left(t, ann, model),
            revoked(t, boss, cat, model),
            waited(t, ann, model, serve, tokens),
          ]);
        });

        await t.step(
          "an agent reads only what its asker could read without it",
          async () => {
            const seen: string[] = [];
            const held: string[] = [];
            await Promise.all(PEOPLE.map(async ({ who }) => {
              const as = serve.as(who);
              const question = `GREEDY for ${who}.`;
              const reply = await as.ask("helper", question);
              assert(reply.ok, reply.output);
              const sent = model.sentFor(question);
              assertStringIncludes(sent, "tool_result");
              for (const behavior of BEHAVIORS) {
                const mark = markOf(behavior);
                if (!sent.includes(mark)) {
                  held.push(`${who} ${behavior}`);
                  continue;
                }
                seen.push(`${who} ${behavior}`);
                // swamp itself is the judge, asked with no agent
                const direct = [
                  await as.swamp(
                    ...["data", "query", `modelName == "${behavior}"`],
                    ...["--select", "content"],
                  ),
                  await as.run(behavior, "look_up", { host: "a" }),
                  await as.swamp("behavior", "get", behavior),
                ];
                assert(
                  direct.some(({ output }) => output.includes(mark)),
                  `${who}'s agent read ${behavior}, which they can't`,
                );
              }
            }));
            // or the test shows nothing
            assert(seen.length >= 5 && held.length >= 5, `${seen} / ${held}`);
          },
        );

        if (datastore !== undefined) {
          await t.step(
            "a second node goes on with the first one's answers",
            async () => {
              await withCopy(
                repo,
                (second) =>
                  withServe(second, tokens, async (other) => {
                    const reply = await other.as("ann").ask(
                      "helper",
                      "On node two?",
                      {
                        after: anns,
                      },
                    );
                    assert(reply.ok, reply.output);
                    assertStringIncludes(
                      model.sentFor("On node two?"),
                      "ALL DONE",
                    );
                    const his = await other.as("bob").ask("helper", "Tell me", {
                      after: anns,
                    });
                    assertEquals(his.ok, false);
                    const list = async (who: string) =>
                      (await other.as(who).swamp(
                        ...["behavior", "run", "helper", "conversations"],
                        "--json",
                      )).output;
                    assertStringIncludes(await list("ann"), "GREEDY for ann");
                    const seen = await list("bob");
                    assertStringIncludes(seen, "GREEDY for bob");
                    assert(!seen.includes("for ann"), seen);
                  }, { claimed: serve.url }),
              );
            },
          );
        }
      });
      assertEquals(await filesWith(repo.dir, KEY, btoa(KEY)), []);
    }, datastore);
  },
});

const concurrent = {
  sanitizeResources: false,
  sanitizeOps: false,
  sanitizeExit: false,
};

const left = (t: Deno.TestContext, ann: Access, model: Model) =>
  t.step({
    ...concurrent,
    name: "left: the question still ends at its time limit",
    fn: async () => {
      const run = await ann.start(
        ...["behavior", "run", "left", "ask"],
        ...["--input", "question=HANG after she left"],
      );
      const output = run.output();
      const mine = () =>
        model.asked.filter(({ text }) => text.includes("HANG after she left"));
      await until("the model is asked", () => mine().length === 1);
      // serve does not pass a cancel on to a method's run
      run.kill("SIGINT");
      await until("the call is dropped", () => mine()[0].gone, 30);
      assertEquals((await output).success, false);
      assertEquals(mine().length, 1);
    },
  });

const revoked = (
  t: Deno.TestContext,
  boss: Access,
  cat: Access,
  model: Model,
) =>
  t.step({
    ...concurrent,
    name: "revoked: the question ends within a minute",
    fn: async () => {
      // on an agent of its own, so it waits for none of the others
      const reply = cat.ask("short-lived", "FOREVER").catch(() => undefined);
      await until(
        "it reads",
        () => model.sentFor("FOREVER").includes(markOf("web-1")),
      );
      await boss.must("access", "token", "revoke", "cat");
      const at = Date.now();
      await reply;
      const count = model.asked.length;
      await until("the model is left alone", async () => {
        const before = model.sentFor("FOREVER").length;
        await new Promise((resolve) => setTimeout(resolve, 5000));
        return model.sentFor("FOREVER").length === before;
      });
      assert(Date.now() - at < 60_000, `${Date.now() - at} ms, ${count}`);
      const { output } = await boss.swamp(
        ...["data", "query", 'modelName == "short-lived"'],
        ...["--select", "content"],
      );
      assertStringIncludes(output, "Your access ended");
    },
  });

const waited = (
  t: Deno.TestContext,
  ann: Access,
  model: Model,
  serve: Serve,
  tokens: ReadonlyMap<string, string>,
) =>
  t.step({
    ...concurrent,
    name:
      "a question in progress is followed only by its asker or an admin, and the next in the queue is refused after a minute, at no cost",
    fn: async () => {
      const first = await ann.start(
        ...["behavior", "run", "queue", "ask"],
        ...["--input", "question=HANG at the front"],
      );
      const output = first.output();
      await until(
        "the first is asked",
        () => model.sentFor("HANG at the front") !== "",
      );
      const at = Date.now();
      const behind = ann.ask("queue", "BEHIND the first");
      const token = (who: string) => tokens.get(who) ?? "";
      const id = await runOf(serve, token("boss"), "queue");
      const [boss, asker, other] = await Promise.all(
        ["boss", "ann", "bob"].map((who) => follow(serve, token(who), id)),
      );
      assertStringIncludes(boss, "HANG at the front");
      assertStringIncludes(asker, "HANG at the front");
      assertStringIncludes(other, "unauthorized");
      assert(!other.includes("HANG at the front"), other);
      const next = await behind;
      const seconds = (Date.now() - at) / 1000;
      first.kill("SIGINT");
      await output;
      console.log(`waited ${seconds} s and was told: ${next.output}`);
      assertEquals(next.ok, false);
      assert(seconds > 50 && seconds < 90, `${seconds} s`);
      assertEquals(model.sentFor("BEHIND the first"), "");
    },
  });
