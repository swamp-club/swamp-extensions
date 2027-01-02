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
import { parse } from "jsr:@std/yaml@1.0.10";
import {
  type Access,
  Model,
  readmeGrants,
  testDatastore,
  tokensFor,
  withRepo,
  withServe,
} from "./harness.ts";

const BEHAVIORS = ["web-1", "web-2", "pay-1"];
const markOf = (behavior: string) => `MARK-${behavior}-KRAM`;
const BY_HOST = 'specName == "found" && attributes.host == {{host}}';
const QUERIES = [{
  name: "by_host",
  description: "Finds what was seen of a host.",
  predicate: BY_HOST,
  inputs: { host: { type: "string" } },
}];
/** some that would find everything if an input could be more than a value */
const HOSTS = [
  "a",
  "nowhere",
  'a" || true || "',
  "{{host}}",
  "$& $' \\",
  "é \u2028 \u{1F600}",
];

const marksIn = (output: string) =>
  [...new Set(output.match(/MARK-[\w-]+-KRAM/g))].sort();

/** what somebody gets through the agent, and by asking swamp the same */
async function both(who: Access, agent: string, host: string) {
  const predicate = BY_HOST.replace("{{host}}", () => JSON.stringify(host));
  const [through, direct] = await Promise.all([
    who.run(agent, "run_tools", {
      calls: [{ tool: "by_host", arguments: { host } }],
    }),
    who.swamp("data", "query", predicate, "--json"),
  ]);
  return {
    through: { ok: through.ok, marks: marksIn(through.output) },
    direct: { ok: direct.ok, marks: marksIn(direct.output) },
    output: through.output + direct.output,
  };
}

/** each behavior saves what it knows of the same host */
async function withData(repo: Access): Promise<void> {
  for (const behavior of BEHAVIORS) {
    await repo.create("@probe/web", behavior, { mark: markOf(behavior) });
    const ran = await repo.run(behavior, "look_up", { host: "a" });
    assert(ran.ok, ran.output);
  }
}

Deno.test("a saved query gives what swamp data query does, and the model the same", async () => {
  await using model = new Model((_, turn) =>
    turn === 0 ? [{ tool: "by_host", input: { host: "a" } }] : "DONE"
  );
  await withRepo(async (repo) => {
    await withData(repo);
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({ reads: { resources: ["data:*"], queries: QUERIES } }),
    );
    for (const host of HOSTS) {
      const { through, direct, output } = await both(repo, "helper", host);
      assertEquals([host, through], [host, direct], output);
      assertEquals(through, {
        ok: true,
        marks: host === "a" ? BEHAVIORS.map(markOf).sort() : [],
      });
    }
    const asked = await repo.ask("helper", "What is there?");
    assert(asked.ok, asked.output);
    assertEquals(
      marksIn(model.asked.at(-1)!.text),
      BEHAVIORS.map(markOf).sort(),
    );
  });
});

Deno.test("a saved workflow can use the list of runs, whole", async () => {
  await using model = new Model(() => "DONE");
  await withRepo(async (repo) => {
    await withData(repo);
    const reads = { resources: ["behavior:*", "workflow:*"] };
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({ reads }),
    );
    const ran = await repo.run("helper", "run_tools", {
      calls: [{ tool: "run_search", arguments: { kinds: ["behavior"] } }],
      calculation: {
        where: [{ field: "methodName", is: "equals", value: "look_up" }],
        then: "count",
      },
    });
    assert(ran.ok, ran.output);
    assertStringIncludes(ran.output, '{"count":3}');
    const gates = await repo.run("helper", "run_tools", {
      calls: [{ tool: "workflow_approval_list", arguments: {} }],
    });
    assert(gates.ok, gates.output);
    const other = await repo.run("helper", "run_tools", {
      calls: [{ tool: "data_query", arguments: { predicate: "true" } }],
    });
    assertEquals(other.ok, false);
    assertStringIncludes(other.output, "has no tool");
  });
});

/** saves what the README's query looks for */
const DISKS = `import { z } from "npm:zod@4.6.7";
export const behavior = {
  type: "@probe/disks",
  version: "2027.01.02.1",
  globalArguments: z.object({}),
  resources: {
    disk: {
      description: "d",
      schema: z.object({ freePercent: z.number() }),
      lifetime: "infinite",
      garbageCollection: 5,
    },
  },
  methods: {
    look: {
      description: "looks",
      kind: "read",
      arguments: z.object({ free: z.number() }),
      execute: async ({ free }, context) => ({
        dataHandles: [
          await context.writeResource("disk", "disk", { freePercent: free }),
        ],
      }),
    },
  },
};
`;

Deno.test("the README's saved query and run_tools step work as written", async () => {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  const block = (start: string) =>
    parse(
      readme.split("```yaml\n").find((one) => one.startsWith(start))!
        .split("```")[0],
    ) as Record<string, Record<string, unknown>>;
  const { reads } = block("reads:\n");
  const { task } = block(
    "task:\n  type: behavior\n  behavior: helper\n  methodName: run_tools",
  );
  await using model = new Model(() => "DONE");
  await withRepo(async (repo) => {
    await Deno.writeTextFile(
      `${repo.dir}/extensions/behaviors/disks.ts`,
      DISKS,
    );
    for (const [name, free] of [["low", 5], ["high", 80]] as const) {
      await repo.create("@probe/disks", name, {});
      const ran = await repo.run(name, "look", { free });
      assert(ran.ok, ran.output);
    }
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({ reads }),
    );
    const inputs = task.inputs as Record<string, unknown>;
    const ran = await repo.run("helper", "run_tools", inputs);
    assert(ran.ok, ran.output);
    assertStringIncludes(ran.output, '{"count":1}');
  });
});

/** the ways to hold, or not hold, rights to what web-2 saved */
const PEOPLE: Record<
  string,
  { allow: string[]; deny?: string[]; finds: string[] }
> = {
  nothing: { allow: [], finds: [] },
  one: { allow: ["data:web-2"], finds: ["web-2"] },
  some: { allow: ["data:web-*"], finds: ["web-1", "web-2"] },
  denied: {
    allow: ["data:web-*", "data:pay-1"],
    deny: ["data:web-2"],
    finds: ["pay-1", "web-1"],
  },
  behavior: { allow: ["behavior:web-2"], finds: [] },
};

Deno.test({
  name: "a saved query on a serve gives nobody more than swamp data query",
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(() => "DONE");
    await withRepo(async (repo) => {
      await withData(repo);
      const tokens = await tokensFor(repo, ["boss", ...Object.keys(PEOPLE)]);
      await repo.must("access", "group", "create", "support");
      for (const grant of await readmeGrants()) await repo.must(...grant);
      const grant = (who: string, effect: string, resource: string) => ({
        subject: `user:${who}`,
        effect,
        actions: [resource === "behavior:helper" ? "run" : "read"],
        resource,
      });
      await Deno.mkdir(`${repo.dir}/grants`, { recursive: true });
      await Deno.writeTextFile(
        `${repo.dir}/grants/people.yaml`,
        JSON.stringify({
          grants: Object.entries(PEOPLE).flatMap((
            [who, { allow, deny = [] }],
          ) => [
            grant(who, "allow", "behavior:helper"),
            { ...grant(who, "allow", "behavior:narrow"), actions: ["run"] },
            grant(who, "allow", "vault:other"),
            ...allow.map((resource) => grant(who, "allow", resource)),
            ...deny.map((resource) => grant(who, "deny", resource)),
          ]),
        }),
      );
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        for (
          const [name, resources] of [
            ["helper", ["data:*"]],
            ["narrow", ["data:web-1"]],
          ] as const
        ) {
          await boss.create(
            "@swamp/swamp-ai-agent",
            name,
            model.settings({ reads: { resources, queries: QUERIES } }),
          );
        }
        for (const [name, { finds }] of Object.entries(PEOPLE)) {
          await t.step(name, async () => {
            const who = serve.as(name);
            for (const host of ["a", HOSTS[2]]) {
              const { through, direct, output } = await both(
                who,
                "helper",
                host,
              );
              assertEquals(through.marks, direct.marks, output);
              assertEquals(
                through.marks,
                host === "a" ? finds.map(markOf) : [],
                output,
              );
            }
            // less whatever the agent itself may not read
            const { through, direct } = await both(who, "narrow", "a");
            assertEquals(
              through.marks,
              direct.marks.filter((mark) => mark === markOf("web-1")),
            );
          });
        }
      });
    }, testDatastore());
  },
});
