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
  type Datastore,
  Model,
  type Result,
  runsOf,
  type Say,
  tokensFor,
  until,
  type Values,
  withRepo,
  withServe,
  workflow,
} from "./harness.ts";
import { search } from "./stored.ts";

const LOOK = [{ name: "look", behavior: "web-1", method: "look_up" }];
const CASES = [
  {
    name: "real",
    question: "TOOL real",
    assert: [
      "toolCalls.exists(c, c.tool == 'look' && c.ok)",
      'answer.contains("DONE")',
      "modelCalls == 2",
    ],
  },
  {
    name: "canned",
    question: "TOOL canned",
    mocks: { look: { host: "CANNED" } },
    assert: ["toolCalls.exists(c, c.mocked)"],
  },
  { name: "wrong", question: "WRONGQ", assert: ['answer == "other"'] },
];

/** as in `serve_test.ts`, so that the serve test also runs on S3 and GCS */
const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

/** what only an answer holds, twice in case a database page cuts one in two */
const MARK = `SAID${crypto.randomUUID().slice(0, 8)}`;
const SAID = `${MARK} and once more ${MARK}.`;

const script = (question: string, turn: number): Say | Promise<Say> =>
  question.includes("HANG")
    ? "HANG"
    : question.includes("TWELVE") && turn === 0
    ? Array.from({ length: 12 }, () => ({ tool: "look", input: { host: "a" } }))
    : question.includes("SLOW")
    ? new Promise((done) => setTimeout(() => done("SLOW DONE"), 5000))
    : question.includes("TOOL") && turn === 0
    ? [{ tool: "look", input: { host: "a" } }]
    : question.includes("SAYS")
    ? SAID
    : "ALL DONE";

const reportIn = ({ output }: Result): string => {
  const id = output.match(/eval-[0-9a-f-]{36}/)?.[0];
  assert(id !== undefined, output);
  return id;
};
const agent = (repo: Access, model: Model, name: string, evals: Values) =>
  repo.create(
    "@swamp/swamp-ai-agent",
    name,
    model.settings({ tools: LOOK, evals }),
  );

Deno.test("evals run from the command line and in a workflow", async () => {
  await using model = new Model(script);
  await withRepo(async (repo) => {
    await repo.create("@probe/web", "web-1", { mark: "REALMARK" });
    await agent(repo, model, "helper", { costUsd: 5, cases: CASES });
    const run = await repo.run("helper", "eval", {});
    assertEquals(run.ok, false, run.output);
    assertStringIncludes(run.output, "Of 3 cases, 1 failed (wrong)");
    assertStringIncludes(run.output, "Case canned: passed");
    assert(!/WRONGQ|ALL DONE|REALMARK/.test(run.output), run.output);
    assertStringIncludes(model.sentFor("TOOL real"), "REALMARK");
    assertStringIncludes(model.sentFor("TOOL canned"), "CANNED");
    assert(!model.sentFor("TOOL canned").includes("REALMARK"));

    const one = await repo.must(
      ...["behavior", "run", "helper", "eval_report", "--json"],
      ...["--input", `id=${reportIn(run)}`],
    );
    assertStringIncludes(one, "It was false");
    await workflow(
      repo,
      "nightly",
      `jobs:
  - name: main
    steps:
      - name: evals
        task:
          type: behavior
          behavior: helper
          methodName: eval
          inputs:
            cases: [real, canned]
`,
    );
    await repo.must("workflow", "run", "nightly");
  });
});

Deno.test("a mistake in the cases stops evals before they cost anything, and never questions", async () => {
  await using model = new Model(script);
  await withRepo(async (repo) => {
    await repo.create("@probe/web", "web-1", { mark: "M" });
    const secret = '${{ vault.get("default", "anthropic-key") }}';
    const wrong: [string, Values, string][] = [
      ["off", { cases: CASES }, "Evals are off"],
      [
        "leaky",
        { costUsd: 5, cases: [{ name: "one", question: secret }] },
        "hold a ${{ }} expression",
      ],
      [
        "broken",
        { costUsd: 5, cases: [{ name: "one", question: "Q", assert: ["(("] }] },
        "check 1 is not a CEL expression",
      ],
      ["shapeless", { costUsd: 5, cases: "none" }, "cases: "],
    ];
    for (const [name, evals, why] of wrong) {
      await agent(repo, model, name, evals);
      const { ok, output } = await repo.run(name, "eval", {});
      assertEquals(ok, false);
      assertStringIncludes(output, why);
      assertEquals(model.asked.length, 0);
    }
    for (const [name] of wrong) {
      const { ok, output } = await repo.ask(name, "Q");
      assert(ok, output);
    }
  });
});

Deno.test("a check that goes on too long stops itself, on this swamp", async () => {
  const list = Array.from({ length: 2000 }, (_, i) => i);
  await using model = new Model(() =>
    JSON.stringify({ list, t: "y".repeat(40_000) })
  );
  await withRepo(async (repo) => {
    const again = Array(40).fill("output.t.size() > 9");
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({
        outputSchema: { type: "object" },
        evals: {
          costUsd: 5,
          cases: [{
            name: "one",
            question: "Q",
            assert: [
              `output.list.all(x, ${again.join(" && ")})`,
              "output.list.size() == 2000",
            ],
          }],
        },
      }),
    );
    const run = await repo.run("helper", "eval", { failOnFailure: false });
    assert(run.ok, run.output);
    const report = await repo.must(
      ...["behavior", "run", "helper", "eval_report", "--json"],
      ...["--input", `id=${reportIn(run)}`],
    );
    assertStringIncludes(report, "It took too long");
    assertEquals(report.match(/"passed": true/g)?.length, 1);
  });
});

Deno.test("the README's test cases work as written", async () => {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  const block = readme.match(/^```yaml\n(evals:\n[\s\S]*?)^```$/m)?.[1];
  assert(block !== undefined);
  const { evals } = parse(block) as { evals: Values };
  await using model = new Model((question, turn) =>
    question.includes("low on disk")
      ? turn === 0
        ? [{ tool: "disk_usage", input: { host: "a" } }]
        : "Yes: 97% is used"
      : "I can't tell"
  );
  await withRepo(async (repo) => {
    await repo.create("@probe/web", "web-1", { mark: "M" });
    await repo.create(
      "@swamp/swamp-ai-agent",
      "helper",
      model.settings({
        tools: [{ name: "disk_usage", behavior: "web-1", method: "look_up" }],
        evals,
      }),
    );
    const { ok, output } = await repo.run("helper", "eval", {});
    assert(ok, output);
    assertStringIncludes(output, "2 of 2 cases passed");
  });
});

Deno.test({
  name: `on a serve${
    datastore ? ` with ${datastore.type}` : ""
  }, evals read as whoever runs them, and reports are their own`,
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await repo.create("@probe/web", "web-1", { mark: "REALMARK" });
      const tokens = await tokensFor(repo, ["boss", "ann", "bob"]);
      const allow = (who: string, on: string, action = "run") =>
        repo.must(
          ...["access", "grant", "create", "--subject", `user:${who}`],
          ...["--allow", action, "--on", on],
        );
      // bob may run the agent, and not what it looks things up with
      await allow("ann", "behavior:helper");
      await allow("ann", "behavior:busy");
      await allow("ann", "behavior:eager");
      await allow("bob", "behavior:helper");
      await allow("ann", "behavior:web-1");
      await allow("ann", "behavior:web-1", "read");
      // keeps them from the vault that holds the agent's key
      await allow("ann", "vault:other", "read");
      await allow("bob", "vault:other", "read");
      await withServe(repo, tokens, async (serve) => {
        await agent(serve.as("boss"), model, "helper", {
          costUsd: 5,
          cases: CASES.slice(0, 2),
        });
        const ann = serve.as("ann");
        const bob = serve.as("bob");
        const hers = await ann.run("helper", "eval", {});
        assert(hers.ok, hers.output);
        assertStringIncludes(model.sentFor("TOOL real"), "REALMARK");

        const before = model.asked.length;
        const his = await bob.run("helper", "eval", {});
        assertEquals(his.ok, false);
        assertStringIncludes(his.output, "2 failed (real, canned)");
        const asked = model.asked.slice(before).map(({ text }) => text).join();
        assert(!/REALMARK|CANNED/.test(asked), asked);

        const listed = async (who: Access) =>
          (await who.must(
            ...["behavior", "run", "helper", "eval_reports", "--json"],
          )).match(/eval-[0-9a-f]{8}-[0-9a-f-]{27}/g) ?? [];
        assertEquals([...new Set(await listed(ann))], [reportIn(hers)]);
        assertEquals([...new Set(await listed(bob))], [reportIn(his)]);
        const id = reportIn(hers);
        for (const method of ["eval_report", "delete_eval_report"]) {
          const { ok, output } = await bob.run("helper", method, { id });
          assertEquals(ok, false);
          assertStringIncludes(output, "You have no eval report with that id");
        }
        const gone = await ann.run("helper", "delete_eval_report", { id });
        assert(gone.ok, gone.output);
        assertEquals(await listed(ann), []);
        assertEquals([...new Set(await listed(bob))], [reportIn(his)]);

        // others wait for an eval, and are then answered
        await agent(serve.as("boss"), model, "busy", {
          costUsd: 5,
          cases: [{ name: "slow", question: "SLOW case" }],
        });
        const slow = ann.run("busy", "eval", {});
        await until(
          "the slow case is asked",
          () => model.sentFor("SLOW case") !== "",
        );
        const behind = await ann.ask("busy", "BEHIND the eval");
        assert(behind.ok, behind.output);
        assertStringIncludes(behind.output, "ALL DONE");
        assert((await slow).ok);

        // ten cases that use one tool 120 times, at the same time
        await serve.as("boss").create(
          "@swamp/swamp-ai-agent",
          "eager",
          model.settings({
            tools: LOOK,
            limits: { seconds: 120 },
            evals: {
              costUsd: 5,
              cases: Array.from({ length: 10 }, (_, i) => ({
                name: `eager-${i}`,
                question: "TWELVE",
              })),
            },
          }),
        );
        const eager = await ann.run("eager", "eval", { failOnFailure: false });
        assert(eager.ok, eager.output);
        const shown = await ann.must(
          ...["behavior", "run", "eager", "eval_report", "--json"],
          ...["--input", `id=${reportIn(eager)}`],
        );
        const { cases } = (JSON.parse(shown.match(/\{[^]*\}/)![0])
          .dataArtifacts as { name: string; attributes: unknown }[])
          .find(({ name }) => name === "ownEvalReport")!.attributes as {
            cases: {
              status: string;
              reason?: string;
              toolCalls: { ok: boolean }[];
            }[];
          };
        const ran = cases.flatMap(({ toolCalls }) => toolCalls)
          .filter(({ ok }) => ok).length;
        console.log(`${ran} of 120 tool calls ran`);
        assertEquals(ran, 100);
        const stopped = cases.filter(({ status }) => status === "not_run");
        assert(stopped.length > 0);
        for (const { reason } of stopped) {
          assertStringIncludes(reason!, "100 times");
        }
        assertEquals(cases.filter(({ status }) => status === "failed"), []);
      });
    }, datastore);
  },
});

const evalOf = (agent: string) =>
  `jobs:
  - name: main
    steps:
      - name: evals
        task:
          type: behavior
          behavior: ${agent}
          methodName: eval
`;
const where = datastore === undefined ? "" : ` with ${datastore.type}`;

/** every eval report of an agent, whoever's it is, as the admin sees them */
async function reportsOf(boss: Access, agent: string) {
  const found = await boss.must(
    ...["data", "query", "--json"],
    `modelName == "${agent}" && specName == "evalReport"`,
    ...["--select", '{"id": name, "report": attributes}'],
  );
  return JSON.parse(found.match(/[[{][^]*[\]}]/)![0]).results as {
    id: string;
    report: {
      askedBy: string;
      costUsd: number;
      cases: { status: string; reason?: string }[];
    };
  }[];
}

Deno.test({
  name:
    `on a serve${where}, a schedule's evals run as serve's own account, within the cost and only when they are on`,
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      await repo.create("@probe/web", "web-1", { mark: "REALMARK" });
      const tokens = await tokensFor(repo, ["boss", "ann"]);
      const allow = (who: string, on: string, action = "run") =>
        ["access", "grant", "create", "--subject", who]
          .concat("--allow", action, "--on", on);
      await repo.must(...allow("user:ann", "behavior:helper"));
      await repo.must(...allow("user:ann", "vault:other", "read"));
      // room for one case at its limit, so that the second can't start
      const evals = {
        costUsd: 0.05,
        cases: [
          { name: "first", question: "TOOL first" },
          { name: "second", question: "SECONDQ" },
        ],
      };
      const settings = { tools: LOOK, limits: { costUsd: 0.05 } };
      for (const name of ["helper", "off"]) {
        await workflow(
          repo,
          `${name}-often`,
          `${evalOf(name)}trigger:\n  schedule: "*/5 * * * * *"\n`,
        );
      }
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        const ann = serve.as("ann");
        const agents: Record<string, Values> = {
          helper: evals,
          off: { cases: [{ name: "one", question: "OFFQ" }] },
        };
        for (const [name, evals] of Object.entries(agents)) {
          await boss.create(
            "@swamp/swamp-ai-agent",
            name,
            model.settings({ ...settings, evals }),
          );
        }
        /** once a run that the schedule started has ended like this */
        const ended = (name: string, how: RegExp) =>
          until(
            `${name} ends with ${how}`,
            async () =>
              (await runsOf(boss, `${name}-often`)).some((run) => {
                if (run.triggerSource !== "schedule") return false;
                return how.test(`${run.status}: ${run.failureReason ?? ""}`);
              }),
            45,
          );
        await ended("helper", /^failed: .*did not run: .*service:scheduler/);
        assertEquals(await reportsOf(boss, "helper"), []);
        assertEquals(model.asked.length, 0);

        const own = "service:scheduler";
        for (
          const [on, action] of [
            ["workflow:helper-often", "run"],
            ["workflow:off-often", "run"],
            ["behavior:helper", "run"],
            ["behavior:off", "run"],
            ["behavior:web-1", "run"],
            ["behavior:web-1", "read"],
            ["vault:other", "read"],
          ]
        ) await boss.must(...allow(own, on, action));
        await ended("off", /^failed: .*Evals are off/);
        // a case that the cost leaves no room for makes the run fail
        await ended("helper", /^failed: .*1 did not run \(second\)/);
        for (const name of ["helper", "off"]) {
          await boss.must("workflow", "schedule", "pause", `${name}-often`);
        }
        assertEquals(model.sentFor("OFFQ"), "");
        assertEquals(await reportsOf(boss, "off"), []);

        const reports = await reportsOf(boss, "helper");
        assert(reports.length > 0);
        for (const { report: { askedBy, costUsd, cases } } of reports) {
          assertEquals(askedBy, own);
          assert(costUsd > 0 && costUsd <= evals.costUsd, String(costUsd));
          assertEquals(cases.map(({ status }) => status), [
            "passed",
            "not_run",
          ]);
          assertStringIncludes(cases[1].reason!, "cost");
        }
        assertEquals(model.sentFor("SECONDQ"), "");
        // it looked things up with the grants of that account
        assertStringIncludes(model.sentFor("TOOL first"), "REALMARK");

        const hers = await ann.must(
          ...["behavior", "run", "helper", "eval_reports", "--json"],
        );
        assert(!/eval-[0-9a-f]{8}-/.test(hers), hers);
        const { ok, output } = await ann.run("helper", "eval_report", {
          id: reports[0].id,
        });
        assertEquals(ok, false);
        assertStringIncludes(output, "You have no eval report with that id");
      });
    }, datastore);
  },
});

Deno.test({
  name:
    `on a serve${where}, cancelling an eval drops its calls, starts no more and saves nothing`,
  // each swamp call and serve is waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model(script);
    await withRepo(async (repo) => {
      const tokens = await tokensFor(repo, ["boss"]);
      const agents = [["none", "ephemeral"], ["helper", "30d"]];
      for (const [name] of agents) {
        await workflow(repo, `long-${name}`, evalOf(name));
      }
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        for (const [name, keepAnswersFor] of agents) {
          const long = `long-${name}`;
          await boss.create(
            "@swamp/swamp-ai-agent",
            name,
            model.settings({
              keepAnswersFor,
              limits: { seconds: 300 },
              evals: {
                costUsd: 10,
                cases: [
                  { name: "said", question: "SAYS something" },
                  // two more than run at a time
                  ...Array.from({ length: 12 }, (_, i) => ({
                    name: `long-${i}`,
                    question: "HANG until cancelled",
                  })),
                ],
              },
            }),
          );
          const before = model.asked.length;
          const mine = () => model.asked.slice(before);
          const run = await boss.start("workflow", "run", long);
          const output = run.output();
          await until(
            "one case is answered, and ten more asked",
            () => mine().length === 11,
          );
          const [{ runId }] = await runsOf(boss, long);
          await boss.must("workflow", "cancel", long, "--run", runId);
          await until(
            "the calls are dropped",
            () => mine().filter(({ gone }) => gone).length === 10,
            30,
          );
          await output;
          await until(
            "the run has ended",
            async () => (await runsOf(boss, long))[0].status !== "running",
          );
          assertEquals((await runsOf(boss, long))[0].status, "cancelled");

          // the agent is free, and nothing of the eval goes on
          const next = await boss.ask(name, "NEXT question");
          assert(next.ok, next.output);
          assertEquals(mine().length, 12);
          assertEquals(await reportsOf(boss, name), []);
        }
        const none = await search(repo, [MARK], datastore);
        assertEquals([...none.found.values()], [[]]);

        // a report that is saved has it, or the search would prove nothing
        const saved = await boss.run("helper", "eval", { cases: ["said"] });
        assert(saved.ok, saved.output);
        const some = await search(repo, [MARK], datastore);
        assert(some.found.get(MARK)!.length > 0);
      });
    }, datastore);
  },
});
