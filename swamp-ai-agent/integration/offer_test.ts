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
  type Access,
  idIn,
  Model,
  readmeGrants,
  runsOf,
  type Say,
  testDatastore,
  tokensFor,
  until,
  withCopy,
  withRepo,
  withServe,
  workflow,
} from "./harness.ts";

const SERVERS = [
  { name: "db-1", free: 4 },
  { name: "web-1", free: 15 },
  { name: "web-2", free: 55 },
];

const FLEET = `import { z } from "npm:zod@4.6.7";
const list = {
  description: "The servers",
  schema: z.object({ servers: z.array(z.record(z.string(), z.unknown())) }),
  lifetime: "1d",
  garbageCollection: 5,
};
export const behavior = {
  type: "@probe/fleet",
  version: "2026.12.29.1",
  globalArguments: z.object({}),
  resources: { list },
  methods: {
    servers: {
      description: "Lists the servers.",
      kind: "list",
      arguments: z.object({}),
      execute: async (_, context) => ({
        dataHandles: [
          await context.writeResource("list", "list-main", {
            servers: ${JSON.stringify(SERVERS)},
          }),
        ],
      }),
    },
  },
};
`;

const PICK = {
  where: [{
    field: "free",
    is: "below",
    always: null,
    perQuestion: [60, 20, 10],
  }],
  then: "each",
  field: null,
  by: null,
};

/** answers as a model would, and picks the calculation when asked to */
function script(question: string, turn: number): Say {
  if (question.includes("Somebody asked the same kind of question")) {
    const asked = [...question.matchAll(/under (\d+)%/g)].map(([, n]) =>
      Number(n)
    );
    return JSON.stringify({
      ...PICK,
      where: [{ ...PICK.where[0], perQuestion: asked }],
    });
  }
  if (turn === 0) return [{ tool: "servers", input: {} }];
  const most = Number(/under (\d+)%/.exec(question)?.[1]);
  return `They are: ${
    SERVERS.filter(({ free }) => free < most).map(({ name }) => name).join(", ")
  }.`;
}

async function withFleet(repo: Access, name: string): Promise<void> {
  await Deno.writeTextFile(
    join(repo.dir, "extensions/behaviors/fleet.ts"),
    FLEET,
  );
  await repo.create("@probe/fleet", name, {});
}

const jsonIn = (output: string) => JSON.parse(output.match(/\{[^]*\}/)![0]);

/** asks it of three amounts, and gives the last answer */
async function thrice(who: Access, agent = "helper") {
  const replies = [];
  for (const most of [10, 20, 60]) {
    const reply = await who.ask(agent, `Which are under ${most}% free?`);
    assert(reply.ok, reply.output);
    replies.push(reply);
  }
  return replies;
}

Deno.test("from a question asked three times to a saved workflow that needs no model", async () => {
  await using model = new Model(script);
  await withRepo(async (repo) => {
    await withFleet(repo, "fleet");
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({
        tools: [{ name: "servers", behavior: "fleet", method: "servers" }],
      }),
    );
    const [first, second, third] = await thrice(repo);
    for (const { output } of [first, second]) {
      assert(!output.includes("workflow create"), output);
    }
    const id = idIn(third);
    assertStringIncludes(
      third.output,
      `swamp workflow create <name> --from helper.draft --input id=${id}`,
    );
    const { length } = model.asked;
    assertEquals(length, 7);

    const create = [
      ...["workflow", "create", "low-disk", "--from", "helper.draft"],
      ...["--input", `id=${id}`],
    ];
    const shown = jsonIn(await repo.must(...create, "--json"));
    assertEquals(jsonIn(await repo.must(...create, "--json")), shown);
    const text = JSON.stringify(shown);
    assertStringIncludes(text, '\\"free\\" is below the input free');
    await repo.must(...create, "--digest", shown.digest);
    await repo.must("workflow", "validate", "low-disk");
    const ran = await repo.must(
      ...["workflow", "run", "low-disk", "--input", "free:json=20"],
    );
    assertStringIncludes(ran, "db-1");
    assertStringIncludes(ran, "web-1");
    assert(!ran.includes("web-2"), ran);

    // the same pattern is not looked at again, and its answer has no offer
    const [fourth] = await thrice(repo);
    assert(!fourth.output.includes("workflow create"), fourth.output);
    assertEquals(model.asked.length, length + 6);

    const read = await repo.must(
      ...["behavior", "run", "helper", "conversation"],
      ...["--input", `id=${id}`, "--json"],
    );
    assertStringIncludes(read, "--from helper.draft");
    await repo.must(
      ...["behavior", "run", "helper", "delete_conversation"],
      ...["--input", `id=${id}`],
    );
    const gone = await repo.swamp(...create, "--json");
    assertEquals(gone.ok, false);
    assertStringIncludes(gone.output, "You have no draft");
    const drafts = jsonIn(
      await repo.must(
        ...["data", "query", 'specName == "draft"', "--json"],
      ),
    );
    assertEquals(drafts.results, []);
  });
});

/** runs the tool, on a schedule or after somebody's approval */
const LOOK_UP = `        task:
          type: behavior
          behavior: helper
          methodName: run_tools
          inputs: {"calls":[{"tool":"servers","arguments":{}}]}
`;
const SCHEDULED = `jobs:
  - name: main
    steps:
      - name: only
${LOOK_UP}trigger:
  schedule: "*/5 * * * * *"
`;
const GATED = `jobs:
  - name: main
    steps:
      - name: gate
        task:
          type: manual_approval
          prompt: "Go on?"
      - name: only
        dependsOn:
          - step: gate
            condition:
              type: succeeded
${LOOK_UP}`;

Deno.test({
  name:
    "offers on a serve: saved as the README's user, and run with the runner's rights",
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await withFleet(repo, "web-1");
      await workflow(repo, "often", SCHEDULED);
      await workflow(repo, "gated", GATED);
      const tokens = await tokensFor(repo, ["boss", "ann", "bob", "eve"]);
      await repo.must("access", "group", "create", "support");
      for (const who of ["ann", "bob"]) {
        await repo.must(
          ...["access", "group", "add-member", "support", `user:${who}`],
        );
      }
      for (const grant of await readmeGrants()) await repo.must(...grant);
      const allow = (who: string, actions: string, on: string) => [
        ...["access", "grant", "create", "--subject", who],
        ...["--allow", actions, "--on", on],
      ];
      for (
        const grant of [
          allow("user:ann", "read,write,run", "workflow:low-disk"),
          allow("user:ann", "read,write,run", "workflow:low-disk-2"),
          // may ask, and may not see the agent itself
          allow("user:eve", "run", "behavior:helper"),
          allow("user:eve", "read,run", "behavior:web-1"),
          allow("user:eve", "read", "vault:other"),
          // may start this one, and not use the tool
          allow("user:bob", "read,run", "workflow:gated"),
        ]
      ) await repo.must(...grant);
      await repo.must(
        ...["access", "grant", "create", "--subject", "user:bob"],
        ...["--deny", "run", "--on", "behavior:web-1"],
      );
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        const ann = serve.as("ann");
        const tools = [{
          name: "servers",
          behavior: "web-1",
          method: "servers",
        }];
        await boss.create(
          "@swamp/swamp-ai-agent",
          "helper",
          model.settings({ tools }),
        );

        let create: string[] = [];
        await t.step("she is offered it, saves it and runs it", async () => {
          const [first, , third] = await thrice(ann);
          assert(!first.output.includes("workflow create"), first.output);
          assertStringIncludes(third.output, "--from helper.draft");
          create = [
            ...["workflow", "create", "low-disk", "--from", "helper.draft"],
            ...["--input", `id=${idIn(third)}`],
          ];
          const shown = jsonIn(await ann.must(...create, "--json"));
          await ann.must(...create, "--digest", shown.digest);
          const asked = model.asked.length;
          const ran = await ann.must(
            ...["workflow", "run", "low-disk", "--input", "free:json=20"],
          );
          assertStringIncludes(ran, "web-1");
          assert(!ran.includes("web-2"), ran);
          assertEquals(model.asked.length, asked);
        });

        await t.step("her draft is nobody else's", async () => {
          const theirs = await serve.as("bob").swamp(...create, "--json");
          assertEquals(theirs.ok, false);
          assertStringIncludes(theirs.output, "You have no draft");
        });

        if (testDatastore() !== undefined) {
          await t.step("a second node has her draft and workflow", async () => {
            await withCopy(
              repo,
              (second) =>
                withServe(second, tokens, async (other) => {
                  const her = other.as("ann");
                  const again = [...create];
                  again[2] = "low-disk-2";
                  const shown = jsonIn(await her.must(...again, "--json"));
                  assertEquals(typeof shown.digest, "string");
                  const ran = await her.must(
                    ...[
                      "workflow",
                      "run",
                      "low-disk",
                      "--input",
                      "free:json=20",
                    ],
                  );
                  assertStringIncludes(ran, "web-1");
                  const theirs = await other.as("bob").swamp(
                    ...again,
                    "--json",
                  );
                  assertStringIncludes(theirs.output, "You have no draft");
                }, { claimed: serve.url }),
            );
          });
        }

        await t.step(
          "without read on the agent: no offer, and nothing is run or paid for",
          async () => {
            const before = model.asked.length;
            const replies = await thrice(serve.as("eve"));
            for (const { output } of replies) {
              assert(!output.includes("workflow create"), output);
            }
            // two for each question, and none to pick a calculation
            assertEquals(model.asked.length, before + 6);
          },
        );

        await t.step(
          "after an approval it still has only the rights of who started it",
          async () => {
            const bob = serve.as("bob");
            await bob.swamp("workflow", "run", "gated");
            const [{ runId }] = await runsOf(boss, "gated");
            await boss.must(
              ...["workflow", "approve", "gated", "gate", "--run", runId],
            );
            await boss.swamp("workflow", "resume", "gated", "--run", runId);
            await until(
              "the gated run ends",
              async () =>
                /failed|succeeded/.test(
                  (await runsOf(boss, "gated"))[0].status,
                ),
              30,
            );
            const [ended] = await runsOf(boss, "gated");
            assertEquals(ended.runId, runId);
            assertEquals(ended.status, "failed");
            assertStringIncludes(
              ended.failureReason ?? "",
              "The tool servers may not be used with these rights",
            );
            const logs = await boss.must(
              ...["workflow", "history", "logs", "gated"],
            );
            // whoever approved it may use the tool, and that changes nothing
            assertStringIncludes(logs, "is refused for user:bob");
            assert(!logs.includes("db-1"), logs);
          },
        );

        await t.step("on a schedule it needs grants of its own", async () => {
          const ended = (how: RegExp) =>
            until(
              `a scheduled run ends with ${how}`,
              async () =>
                (await runsOf(boss, "often")).some((
                  { triggerSource, status, failureReason = "" },
                ) =>
                  triggerSource === "schedule" &&
                  how.test(`${status}: ${failureReason}`)
                ),
              45,
            );
          await ended(/^failed: .*service:scheduler/);
          const own = "service:scheduler";
          for (
            const [actions, on] of [
              ["run", "workflow:often"],
              ["run", "behavior:helper"],
              ["read,run", "behavior:web-1"],
              ["read", "vault:other"],
            ]
          ) await boss.must(...allow(own, actions, on));
          await ended(/^succeeded: /);
          await boss.must("workflow", "schedule", "pause", "often");
        });
      });
    }, testDatastore());
  },
});
