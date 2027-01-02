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
  Model,
  readmeGrants,
  tokensFor,
  withRepo,
  withServe,
  workflow,
} from "./harness.ts";

const markOf = (behavior: string) => `MARK-${behavior}-KRAM`;

/** every way to hold, or not hold, rights to `web-2` */
interface Person {
  readonly allow: readonly string[];
  readonly deny?: readonly string[];
  readonly methods?: readonly string[];
  /** these rights come from a group they are in */
  readonly group?: readonly string[];
}

/** a mix of all of these; the same people each run */
const MIXED = Object.fromEntries(
  Array.from({ length: 10 }, (_, index): [string, Person] => {
    const bit = (n: number) => ((index + 1) * 2654435761 >>> n) % 2 === 1;
    const some = (n: number) => ["read", "run"].filter((_, i) => bit(n + i));
    return [`mix${index}`, {
      allow: some(5),
      group: some(9),
      deny: bit(13) && bit(17) ? some(21) : [],
      ...(bit(25) ? { methods: ["look_up"] } : {}),
    }];
  }),
);

const PEOPLE: Record<string, Person> = {
  none: { allow: [] },
  reads: { allow: ["read"] },
  runs: { allow: ["run"] },
  both: { allow: ["read", "run"] },
  noread: { allow: ["read", "run"], deny: ["read"] },
  norun: { allow: ["read", "run"], deny: ["run"] },
  nomethod: { allow: ["read", "run"], deny: ["run"], methods: ["look_up"] },
  ...MIXED,
};

const step = (behavior: string, method: string, inputs: unknown) =>
  `jobs:
  - name: main
    steps:
      - name: only
        task:
          type: behavior
          behavior: ${behavior}
          methodName: ${method}
          inputs: ${JSON.stringify(inputs)}
`;

const calling = (tool: string, more: Record<string, unknown> = {}) => ({
  calls: [{ tool, arguments: { host: "a" } }],
  ...more,
});

/** saves these jobs in a workflow that is there, as this person */
async function save(who: Access, boss: Access, name: string, jobs: string) {
  const text = await boss.must("workflow", "get", name, "--json");
  const found = JSON.parse(text.match(/\{[^]*\}/)![0]);
  const id = found.id ?? found.workflow.id;
  const process = new Deno.Command("swamp", {
    args: ["workflow", "edit", name, ...who.through],
    cwd: who.dir,
    stdin: "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  const writer = process.stdin.getWriter();
  await writer.write(
    new TextEncoder().encode(
      `id: ${id}\nname: ${name}\n${jobs}version: 1\n`,
    ),
  );
  await writer.close();
  const { success, stdout, stderr } = await process.output();
  const decoder = new TextDecoder();
  return {
    ok: success,
    output: decoder.decode(stdout) + decoder.decode(stderr),
  };
}

Deno.test({
  name: "run_tools on a serve: nobody gets more than they could by themselves",
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(() => '{"host":"only-this"}');
    await withRepo(async (repo) => {
      for (const behavior of ["web-1", "web-2", "pay-1", "other"]) {
        await repo.create("@probe/web", behavior, { mark: markOf(behavior) });
      }
      const NAMES = ["mine", "shared", "asked", "plain", "outside"];
      for (const name of NAMES) {
        await workflow(repo, name, step("web-1", "look_up", { host: "z" }));
      }
      const people = ["boss", "ann", "mal", ...Object.keys(PEOPLE)];
      const tokens = await tokensFor(repo, people);
      await repo.must("access", "group", "create", "support");
      await repo.must("access", "group", "add-member", "support", "user:ann");
      for (const [who, { group = [] }] of Object.entries(PEOPLE)) {
        if (group.length === 0) continue;
        await repo.must("access", "group", "create", `of-${who}`);
        await repo.must(
          ...["access", "group", "add-member", `of-${who}`, `user:${who}`],
        );
      }
      for (const grant of await readmeGrants()) await repo.must(...grant);
      const grant = (
        who: string,
        actions: readonly string[],
        resource: string,
        effect = "allow",
      ) => ({ subject: `user:${who}`, effect, actions, resource });
      const all = ["read", "write", "run"];
      await Deno.mkdir(`${repo.dir}/grants`, { recursive: true });
      await Deno.writeTextFile(
        `${repo.dir}/grants/people.yaml`,
        JSON.stringify({
          grants: [
            grant("ann", all, "workflow:mine"),
            // may change workflows and run the agents, and not use pay-1
            ...NAMES.slice(1).map((name) =>
              grant("mal", all, `workflow:${name}`)
            ),
            ...["helper", "strict", "off"].map((agent) =>
              grant("mal", ["run"], `behavior:${agent}`)
            ),
            grant("mal", ["read"], "vault:other"),
            ...Object.entries(PEOPLE).flatMap((
              [who, { allow, deny = [], methods, group = [] }],
            ) => [
              grant(who, ["run"], "behavior:helper"),
              grant(who, ["read"], "vault:other"),
              grant(who, ["read"], "data:web-2"),
              ...(allow.length === 0
                ? []
                : [grant(who, allow, "behavior:web-2")]),
              ...(group.length === 0 ? [] : [{
                ...grant(who, group, "behavior:web-2"),
                subject: `group:of-${who}`,
              }]),
              ...(deny.length === 0
                ? []
                : [{ ...grant(who, deny, "behavior:web-2", "deny"), methods }]),
            ]),
          ],
        }),
      );
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        const ann = serve.as("ann");
        const mal = serve.as("mal");
        const tools = ["web-1", "web-2", "pay-1"].map((behavior) => ({
          name: behavior,
          behavior,
          method: "look_up",
        }));
        const outputSchema = {
          type: "object",
          properties: { host: { type: "string" } },
          required: ["host"],
          additionalProperties: false,
        };
        for (
          const [name, more] of Object.entries({
            helper: {},
            strict: { outputSchema },
            off: { offerWorkflows: false },
          })
        ) {
          await boss.create(
            "@swamp/swamp-ai-agent",
            name,
            model.settings({ tools, ...more }),
          );
        }

        await t.step(
          "the README's user saves the step, runs it and sees the result",
          async () => {
            const jobs = step("helper", "run_tools", calling("web-1"));
            const saved = await save(ann, boss, "mine", jobs);
            assert(saved.ok, saved.output);
            const ran = await ann.swamp("workflow", "run", "mine");
            assert(ran.ok, ran.output);
            assertStringIncludes(ran.output, markOf("web-1"));
            assertEquals(model.asked.length, 0);
          },
        );

        await t.step(
          "it gives a tool's data only to who could run the tool",
          async () => {
            const gave: string[] = [];
            const refused: string[] = [];
            for (
              const [name, { allow, group = [], deny = [] }] of Object.entries(
                PEOPLE,
              )
            ) {
              const who = serve.as(name);
              const input = { calls: calling("web-2").calls };
              const [through, direct] = await Promise.all([
                who.run("helper", "run_tools", input),
                who.run("web-2", "look_up", { host: "a" }),
              ]);
              const given = through.output.includes(markOf("web-2"));
              assertEquals(given, through.ok, through.output);
              if (given) {
                assert(direct.ok, `${name} got more than a direct run gives`);
                gave.push(name);
              } else {
                refused.push(name);
                // only who may see the tool is told that they may not run it
                const sees = [...allow, ...group].includes("read") &&
                  !deny.includes("read");
                assertStringIncludes(
                  through.output,
                  sees
                    ? "may not be used with these rights"
                    : "The agent has no tool",
                );
              }
            }
            const mixed = (names: string[]) =>
              names.filter((name) => Object.hasOwn(MIXED, name));
            assertEquals(
              gave.filter((name) => !mixed(gave).includes(name)),
              ["both"],
            );
            // or the mix shows nothing
            assert(mixed(gave).length >= 2, `only ${gave} got it`);
            assert(mixed(refused).length >= 2, `only ${refused} did not`);
          },
        );

        await t.step("nobody reaches past the agent's tools", async () => {
          const jobs = step("helper", "run_tools", calling("other"));
          const saved = await save(mal, boss, "outside", jobs);
          assert(saved.ok, saved.output);
          const ran = await boss.swamp("workflow", "run", "outside");
          assertEquals(ran.ok, false);
          assert(!ran.output.includes("-KRAM"), ran.output);
          // and swamp itself refuses a step on what the author may not run
          const plain = step("pay-1", "look_up", { host: "a" });
          const refused = await save(mal, boss, "plain", plain);
          assertEquals(refused.ok, false, refused.output);
        });

        await t.step(
          "who writes a workflow gets nothing by running it, and sees what others get in its log",
          async () => {
            const logs = async (name: string) =>
              (await mal.swamp("workflow", "history", "logs", name)).output;
            const jobs = step("strict", "run_tools", calling("pay-1"));
            const saved = await save(mal, boss, "shared", jobs);
            assert(saved.ok, saved.output);
            const own = await mal.swamp("workflow", "run", "shared");
            assertEquals(own.ok, false);
            assert(!own.output.includes("-KRAM"), own.output);
            assert(!(await logs("shared")).includes("-KRAM"));
            const ran = await boss.swamp("workflow", "run", "shared");
            assert(ran.ok, ran.output);
            // as the README says: whoever may read a workflow may see its results
            assertStringIncludes(await logs("shared"), markOf("pay-1"));
            const ask = step("strict", "ask", { question: "pay" });
            assert((await save(mal, boss, "asked", ask)).ok);
            const asked = await boss.swamp("workflow", "run", "asked");
            assert(asked.ok, asked.output);
            const log = await logs("asked");
            assertStringIncludes(log, "only-this");
            assert(!log.includes("-KRAM"), log);
          },
        );

        await t.step("an admin can turn it off", async () => {
          const input = { calls: calling("web-1").calls };
          const ran = await boss.run("off", "run_tools", input);
          assertEquals(ran.ok, false);
          assertStringIncludes(ran.output, "offerWorkflows: false");
        });

        await t.step("with a calculation, only its result", async () => {
          const ran = await boss.run("helper", "run_tools", {
            calls: ["web-1", "web-2"].flatMap((tool) => calling(tool).calls),
            calculation: {
              where: [{ field: "mark", is: "equals", value: markOf("web-2") }],
              then: "count",
            },
          });
          assert(ran.ok, ran.output);
          assertStringIncludes(ran.output, '{"count":1}');
        });
      });
    });
  },
});
