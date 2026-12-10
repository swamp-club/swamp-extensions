// Copyright (C) 2026 System Initiative, Inc.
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
  assertMatch,
  assertNotEquals,
} from "@std/assert";
import { join } from "@std/path";
import { digestOf } from "../../extensions/models/_lib/engine/canonical.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  parseDefinition,
} from "../../extensions/models/_lib/engine/definition_schema.ts";
import type { Metrics } from "../../extensions/models/_lib/engine/metrics.ts";
import { MetricsSchema } from "../../extensions/models/_lib/engine/metrics_schema.ts";
import { stopsDefinition } from "../../extensions/models/_lib/engine/test_support.ts";
import {
  BUILD_DEFINITION,
  FACTORY_TYPE,
  readExample,
  type SwampRepo,
  withRepo,
  WORK_ITEM_TYPE,
} from "../harness.ts";

// ---------------------------------------------------------------------------
// The GW-6 smoke run, automated: stagecraft through the installed
// swamp CLI, reading results back from swamp's own storage. Each test gets a
// fresh repo. Needs swamp on PATH; see harness.ts.
// ---------------------------------------------------------------------------

const SHA = "c5aaad329c9ceb4edc0504a98ff5d6e5528ac8fd";

/** The build-swamp-extension example's definition block. */
async function buildDefinition(): Promise<Record<string, unknown>> {
  return (await readExample(BUILD_DEFINITION)).definition;
}

/** A factory named team on build-swamp-extension, and a work item started on
 * it. */
async function started(repo: SwampRepo): Promise<string> {
  await repo.factory("team", await buildDefinition());
  const key = await repo.newKey("team");
  await repo.workItem(key, "start", { factory: "team" });
  return key;
}

function driver(repo: SwampRepo, key: string) {
  return {
    record: async (
      kind: "artifact" | "evidence",
      name: string,
      payload: Record<string, unknown>,
    ) =>
      repo.workItem(key, `record_${kind}`, {
        name,
        payload: JSON.stringify(payload),
        ...await repo.expected(key),
      }),
    go: async (transition: string) =>
      repo.workItem(key, "advance", {
        transition,
        ...await repo.expected(key),
      }),
    approve: async (gateId: string) =>
      repo.workItem(key, "approve", { gateId, ...await repo.expected(key) }),
  };
}

const PLAN = {
  summary: "Add list",
  steps: [{ description: "Add list", files: ["x.ts"] }],
  testingStrategy: "Unit tests",
  versionBump: { needed: true, reason: "New method" },
};

Deno.test("cli: factory validate reports a valid definition, every schema error and graph errors, and start takes a key chosen by hand", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", await buildDefinition());
    const ok = await repo.factoryMethod("team", "validate");
    assert(
      ok.output.includes(
        "factory 'team' is valid",
      ),
      ok.output,
    );
    // start takes any unused name, so a person can choose a key by hand.
    const chosen = await repo.workItem("my-chosen-key", "start", {
      factory: "team",
    });
    assert(chosen.output.includes("started 'my-chosen-key'"), chosen.output);

    const broken = await buildDefinition();
    const stages = broken.stages as {
      work: Record<string, unknown>;
      transitions: unknown[];
    }[];
    // A swamp expression: swamp skips its schema check of a key that holds
    // one, so stagecraft's own check of the raw definition refuses it.
    stages[0].work.systemPrompt = "Plan ${{ model.x }}";
    stages[1].transitions.push({ name: "nowhere", to: "missing" });
    await repo.factory("broken", broken);
    const bad = await repo.factoryMethod("broken", "validate", {
      allowFailure: true,
    });
    assertNotEquals(bad.code, 0);
    assert(
      bad.output.includes("stages.0.work.systemPrompt: contains ${{ }}"),
      bad.output,
    );
    assert(bad.output.includes("targets unknown stage 'missing'"), bad.output);
    const refused = await repo.workItem("broken-item", "start", {
      factory: "broken",
    }, { allowFailure: true });
    assertNotEquals(refused.code, 0);
    assertEquals(await repo.versions("broken-item"), {}, "nothing pinned");

    // A design error the schema accepts: plan can never see the check
    // stage's evidence, so graph analysis fails validate.
    const unsound = await buildDefinition();
    (unsound.stages as { transitions: unknown[] }[])[0].transitions.push({
      name: "shortcut",
      to: "code-review",
      gates: [{ type: "evidence-recorded", config: { name: "checks" } }],
    });
    await repo.factory("unsound", unsound);
    const design = await repo.factoryMethod("unsound", "validate", {
      allowFailure: true,
    });
    assertNotEquals(design.code, 0);
    assert(
      design.output.includes(
        "stages.0.transitions.2 (from stage 'plan'): transition 'shortcut'",
      ),
      design.output,
    );
  });
});

Deno.test("cli: validate runs the factory's saved scenarios and names a failing step", async () => {
  await withRepo(async (repo) => {
    const { definition, scenarios } = await readExample(BUILD_DEFINITION);
    const saved = scenarios.find((s) =>
      (s as { scenario?: unknown }).scenario === "plan-churn"
    );
    assert(saved !== undefined);
    await repo.factory("process", definition, { scenarios: [saved] });
    const ok = await repo.factoryMethod("process", "validate");
    assert(
      ok.output.includes("1 saved scenario(s) passed"),
      ok.output,
    );

    const changed = JSON.parse(
      JSON.stringify(saved).replace(
        "cycle override for 'plan'",
        "needs a reason",
      ),
    );
    await repo.editFactory("process", definition, [changed]);
    const failed = await repo.factoryMethod("process", "validate", {
      allowFailure: true,
    });
    assertNotEquals(failed.code, 0);
    assert(
      failed.output.includes(
        "scenarios.0 (plan-churn) step 16 (move revise): " +
          'expected a refusal mentioning "needs a reason"',
      ),
      failed.output,
    );
  });
});

Deno.test("cli: start, status, a rejected payload and a stale write", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const run = await repo.run(key);
    assertEquals(run.key, key);
    assertEquals(run.stage, "plan");
    assertEquals(run.definition.version, 1);

    const status = await repo.workItem(key, "status");
    assert(status.output.includes("stage 'plan'"), status.output);

    const rejected = await repo.workItem(key, "record_artifact", {
      name: "plan",
      payload: JSON.stringify({ summary: "s" }),
      ...await repo.expected(key),
    }, { allowFailure: true });
    assertNotEquals(rejected.code, 0);
    assert(
      rejected.output.includes("rejected and kept as retry feedback"),
      rejected.output,
    );
    const feedback = (await repo.run(key)).validations.artifacts.plan;
    assertEquals(feedback.rejected, { summary: "s" });
    assert(feedback.errors.length > 0);

    const before = await repo.versions(key);
    const stale = await repo.workItem(key, "record_artifact", {
      name: "plan",
      payload: JSON.stringify(PLAN),
      ...await repo.expected(key),
      expectedCycle: "2",
    }, { allowFailure: true });
    assertNotEquals(stale.code, 0);
    assert(stale.output.includes("stale:"), stale.output);
    assertEquals(
      await repo.versions(key),
      before,
      "a refused write writes nothing",
    );
  });
});

Deno.test("cli: a key with no work item, here or from another repository, names the repository and never suggests start (#4922, #4359)", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    // A typo: one character off.
    const typo = `${key.slice(0, -1)}x`;
    const here = await repo.workItem(typo, "status", {}, {
      allowFailure: true,
    });
    assertNotEquals(here.code, 0);
    assert(
      here.output.includes(
        `no work item '${typo}' in this repository (${repo.dir})`,
      ),
      here.output,
    );
    assert(here.output.includes("--repo-dir <path>"), here.output);
    assert(
      here.output.includes(`Work items here with a similar key: ${key}.`),
      here.output,
    );
    // A write that passes its expectation reaches the same refusal.
    const write = await repo.workItem(typo, "record_artifact", {
      name: "plan",
      payload: "{}",
      ...await repo.expected(key),
    }, { allowFailure: true });
    assert(
      write.output.includes(`no work item '${typo}' in this repository`),
      write.output,
    );
    for (const output of [here.output, write.output]) {
      assert(!output.includes("run start"), output);
    }

    await withRepo(async (other) => {
      const there = await other.workItem(key, "status", {}, {
        allowFailure: true,
      });
      assertNotEquals(there.code, 0);
      assert(
        there.output.includes(
          `no work item '${key}' in this repository (${other.dir}). It may ` +
            "be in another one: run the command from that repository, or " +
            "pass --repo-dir <path>.",
        ),
        there.output,
      );
      assert(!there.output.includes("similar key"), there.output);
      // --repo-dir reaches the work item.
      const reached = await other.swamp([
        "behavior",
        "run",
        WORK_ITEM_TYPE,
        "status",
        key,
        "--repo-dir",
        repo.dir,
      ]);
      assert(reached.output.includes("stage 'plan'"), reached.output);
    });
  });
});

// swamp evaluates a plain --input, so a vault reference in payload text
// reaches the method as the secret, and swamp redacts the secret when it
// stores the payload. The engine reads the stored payload back and refuses one
// that changed, rather than recording a digest the stored version can never
// match (swamp-club #4596). With --literal-inputs the text is data, stored as
// written. The value is made up for the test and stored in a throwaway vault.
Deno.test("cli: a vault reference in a payload is refused unless the inputs are literal, and status stays clean", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const value = "made-up-4596-value-for-this-test";
    await repo.swamp(["vault", "create", "local_encryption", "test-vault"]);
    await repo.swamp(["vault", "put", "test-vault", "TOKEN", value]);
    const mention = "x ${{ vault.get(test-vault, TOKEN) }} y";
    const payload = { ...PLAN, summary: mention };
    const outputs: string[] = [];
    const literal = async (args: string[]) => {
      const expected = await repo.expected(key);
      const result = await repo.swamp([
        "behavior",
        "run",
        WORK_ITEM_TYPE,
        "record_artifact",
        key,
        "--literal-inputs",
        ...args,
        ...Object.entries(expected).flatMap((
          [k, v],
        ) => ["--input", `${k}=${v}`]),
      ]);
      outputs.push(result.output);
      return result;
    };
    const assertClean = async () => {
      const status = await repo.workItem(key, "status", {}, {
        allowFailure: true,
      });
      outputs.push(status.output);
      assertEquals(status.code, 0, status.output);
    };

    // Plain --input: refused, nothing indexed, status clean.
    const plain = await repo.workItem(key, "record_artifact", {
      name: "plan",
      payload: JSON.stringify(payload),
      ...await repo.expected(key),
    }, { allowFailure: true });
    outputs.push(plain.output);
    await assertClean();
    assertNotEquals(plain.code, 0, plain.output);
    assert(plain.output.includes("--literal-inputs"), plain.output);
    assertEquals((await repo.run(key)).products.artifacts.plan, undefined);

    // --literal-inputs, inline: stored as written.
    await literal([
      "--input",
      "name=plan",
      "--input",
      `payload=${JSON.stringify(payload)}`,
    ]);
    await assertClean();
    assertEquals(await repo.data(key, "artifact-plan"), payload);
    const indexed = (await repo.run(key)).products.artifacts.plan;
    assertEquals(indexed.digest, await digestOf(payload));

    // A subagent's result file, a swamp input file of name and payload,
    // recorded as written with --input-file.
    const file = join(repo.dir, "result.json");
    const second = { ...payload, testingStrategy: `${mention} again` };
    await Deno.writeTextFile(
      file,
      JSON.stringify({ name: "plan", payload: second }),
    );
    await literal(["--input-file", file, "--input", "name=plan"]);
    await assertClean();
    assertEquals(await repo.data(key, "artifact-plan"), second);

    // A result file is a whole input file, but it cannot record the work's
    // product on a person's behalf.
    const versions = await repo.versions(key);
    await Deno.writeTextFile(
      file,
      JSON.stringify({ name: "plan", payload: PLAN, onBehalfOf: "sam" }),
    );
    const expected = await repo.expected(key);
    const attributed = await repo.swamp([
      "behavior",
      "run",
      WORK_ITEM_TYPE,
      "record_artifact",
      key,
      "--literal-inputs",
      "--input-file",
      file,
      "--input",
      "name=plan",
      ...Object.entries(expected).flatMap(([k, v]) => ["--input", `${k}=${v}`]),
    ], { allowFailure: true });
    outputs.push(attributed.output);
    assertNotEquals(attributed.code, 0, attributed.output);
    assert(attributed.output.includes("recordedBy: person"), attributed.output);
    assertEquals(await repo.versions(key), versions);

    for (const output of outputs) assert(!output.includes(value));
  });
});

/** Store a made-up secret in a throwaway vault and try to record `name`
 * with a plain --input mentioning it: swamp redacts the secret on write, so
 * the engine refuses the write and the version swamp stored is never indexed
 * (swamp-club #4596). */
async function refusedRedactedWrite(
  repo: SwampRepo,
  key: string,
  name: string,
  payload: Record<string, unknown>,
): Promise<void> {
  await repo.swamp(["vault", "create", "local_encryption", "test-vault"]);
  await repo.swamp([
    "vault",
    "put",
    "test-vault",
    "TOKEN",
    "made-up-4653-value-for-this-test",
  ]);
  const refused = await repo.workItem(key, "record_artifact", {
    name,
    payload: JSON.stringify({
      ...payload,
      summary: "x ${{ vault.get(test-vault, TOKEN) }} y",
    }),
    ...await repo.expected(key),
  }, { allowFailure: true });
  assertNotEquals(refused.code, 0, refused.output);
}

/** The predicate of a printed `swamp data query '<predicate>' ...` read. */
function predicateOf(read: string): string {
  const match = read.match(/swamp data query '([^']+)' --select content/);
  assert(match !== null, read);
  return match[1];
}

async function query(
  repo: SwampRepo,
  predicate: string,
): Promise<Record<string, unknown>> {
  const { stdout } = await repo.swamp([
    "data",
    "query",
    predicate,
    "--select",
    "content",
    "--single",
    "--json",
  ]);
  return JSON.parse(stdout);
}

// A subagent reads an injected product with the command its prompt prints.
// Without a version, swamp's data query gives the latest stored version,
// which may be one the run never accepted: here, a write refused because
// swamp redacted a secret in it. The read names the version the run indexed,
// so the subagent reads what gates judged (swamp-club #4653).
Deno.test("cli: a subagent's read prints the version the run accepted, not a later one the run refused (#4653)", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const { record, go } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await refusedRedactedWrite(repo, key, "plan", PLAN);
    assertEquals((await repo.run(key)).products.artifacts.plan.version, 1);
    await go("submit");

    const resultDir = join(repo.dir, "results");
    await Deno.mkdir(resultDir);
    const dispatched = await repo.workItem(key, "dispatch", {
      resultDir,
      ...await repo.expected(key),
    });
    const read = dispatched.output.split("\n").find((line) =>
      line.startsWith("- plan: swamp data query ")
    );
    assert(read !== undefined, dispatched.output);
    const predicate = predicateOf(read);
    assert(predicate.endsWith(" && version == 1"), read);
    assertEquals(await query(repo, predicate), PLAN);

    // The same read without the version prints the refused write.
    const latest = await query(
      repo,
      predicate.replace(" && version == 1", ""),
    );
    assertEquals(latest.summary, "x *** y");
  });
});

// A dispatch stage with two reviewers: the joined product and both
// subagents' usage go in one write, through swamp's own input handling
// (swamp-club #4949).
Deno.test("cli: one product write records the product and every subagent's usage (#4949)", async () => {
  await withRepo(async (repo) => {
    const definition = await buildDefinition();
    const review = (definition.stages as Record<string, unknown>[])
      .find((s) => s.id === "plan-review");
    assert(review !== undefined);
    review.work = {
      ...(review.work as Record<string, unknown>),
      skills: ["change-review", "adversarial-review"],
    };
    await repo.factory("team", definition);
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const { record, go } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await go("submit");
    const resultDir = join(repo.dir, "results");
    await Deno.mkdir(resultDir);
    const dispatched = await repo.workItem(key, "dispatch", {
      resultDir,
      ...await repo.expected(key),
    });
    assert(dispatched.output.includes("subagent 2 of 2"), dispatched.output);
    const recorded = await repo.workItem(key, "record_artifact", {
      name: "plan-review",
      payload: JSON.stringify({ findings: [] }),
      dispatchId: "1",
      usage: JSON.stringify([
        { subagent: 1, totalTokens: 70000, toolUses: 20, durationMs: 247211 },
        { subagent: 2, totalTokens: 65095, toolUses: 23, durationMs: 200000 },
      ]),
      ...await repo.expected(key),
    });
    assert(
      recorded.output.includes(
        "recorded artifact 'plan-review' version 1; usage for dispatch 1: " +
          "complete",
      ),
      recorded.output,
    );
    const run = await repo.run(key);
    assertEquals(run.dispatches[0].subagentUsage?.length, 2);
    const summary = await repo.workItem(key, "summary");
    assert(
      summary.output.includes(
        "135095 over 1 dispatch(es); 43 tool uses; 4m 7s reported",
      ),
      summary.output,
    );
    // One total for both is refused, saying how to name each.
    const refused = await repo.workItem(key, "record_usage", {
      dispatchId: "1",
      totalTokens: "1",
    }, { allowFailure: true });
    assertNotEquals(refused.code, 0, refused.output);
    assert(
      refused.output.includes(
        "dispatch 1 sent 2 subagents, so each usage record names its subagent",
      ),
      refused.output,
    );
  });
});

// The result is in before the harness reports usage: the product is
// recorded at once with no usage, closing the dispatch, and each subagent's
// usage is recorded later with record_usage, after the item moved on
// (swamp-club #5292).
Deno.test("cli: a product recorded before its usage closes the dispatch; record_usage per subagent after the item moved on completes it (#5292)", async () => {
  await withRepo(async (repo) => {
    const definition = await buildDefinition();
    const review = (definition.stages as Record<string, unknown>[])
      .find((s) => s.id === "plan-review");
    assert(review !== undefined);
    review.work = {
      ...(review.work as Record<string, unknown>),
      skills: ["change-review", "adversarial-review"],
    };
    await repo.factory("team", definition);
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const { record, go, approve } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await go("submit");
    const resultDir = join(repo.dir, "results");
    await Deno.mkdir(resultDir);
    await repo.workItem(key, "dispatch", {
      resultDir,
      ...await repo.expected(key),
    });
    const recorded = await repo.workItem(key, "record_artifact", {
      name: "plan-review",
      payload: JSON.stringify({ findings: [] }),
      ...await repo.expected(key),
    });
    assert(
      recorded.output.includes("recorded artifact 'plan-review' version 1\n"),
      recorded.output,
    );
    let run = await repo.run(key);
    assertEquals(run.dispatches[0].outcome?.value, "succeeded");
    await approve("plan-approval");
    await go("approve");
    assertEquals((await repo.run(key)).stage, "implement");
    const first = await repo.workItem(key, "record_usage", {
      dispatchId: "1",
      subagent: "1",
      totalTokens: "70000",
      toolUses: "20",
    });
    assert(
      first.output.includes(
        "recorded usage for dispatch 1: partial: 1 of 2 subagents reported, " +
          "usage still to come (subagent 1)",
      ),
      first.output,
    );
    let summary = await repo.workItem(key, "summary");
    assert(
      summary.output.includes(
        "70000 over 1 dispatch(es), 1 partial: 1 of 2 subagents reported, " +
          "usage still to come",
      ),
      summary.output,
    );
    let metrics = await repo.data(key, "metrics") as unknown as Metrics;
    assertEquals(metrics.summary.usage.dispatchesPartial, 1);
    assertEquals(metrics.summary.usage.dispatchesPartialEnded, 1);
    assertEquals(metrics.summary.usage.dispatchesPartialClosed, 1);
    const second = await repo.workItem(key, "record_usage", {
      dispatchId: "1",
      subagent: "2",
      totalTokens: "65095",
      toolUses: "23",
    });
    assert(
      second.output.includes(
        "recorded usage for dispatch 1: complete (subagent 2)",
      ),
      second.output,
    );
    summary = await repo.workItem(key, "summary");
    assert(
      summary.output.includes("135095 over 1 dispatch(es); 43 tool uses"),
      summary.output,
    );
    run = await repo.run(key);
    assertEquals(run.dispatches[0].subagentUsage?.length, 2);
    metrics = await repo.data(key, "metrics") as unknown as Metrics;
    assertEquals(metrics.summary.usage.totalTokens, 135095);
    assertEquals(metrics.summary.usage.dispatchesPartial, 0);
    assertEquals(metrics.summary.usage.dispatchesPartialEnded, 0);
    assertEquals(metrics.summary.usage.dispatchesPartialClosed, 0);
  });
});

// A dispatch's output scrolls away; stage prints its subagent prompts as
// sent, so a driver re-reads them without dispatching again, and the
// product write that finishes the work closes the dispatch (#5032).
Deno.test("cli: stage re-reads an open dispatch's subagent prompts as sent, and the product write closes it (#5032)", async () => {
  await withRepo(async (repo) => {
    const definition = await buildDefinition();
    const review = (definition.stages as Record<string, unknown>[])
      .find((s) => s.id === "plan-review");
    assert(review !== undefined);
    review.work = {
      ...(review.work as Record<string, unknown>),
      skills: ["change-review", "adversarial-review"],
    };
    await repo.factory("team", definition);
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const { record, go } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await go("submit");
    const resultDir = join(repo.dir, "results");
    await Deno.mkdir(resultDir);
    const dispatched = await repo.workItem(key, "dispatch", {
      resultDir,
      ...await repo.expected(key),
    });
    assert(
      dispatched.output.includes(
        "to read this dispatch again, run stage --input detail=full",
      ),
      dispatched.output,
    );
    const block = (text: string, n: number) => {
      const start = text.indexOf(`--- subagent ${n} of 2`);
      const endLine = `--- end subagent ${n} prompt ---`;
      const end = text.indexOf(endLine, start);
      assert(start !== -1 && end !== -1, text);
      return text.slice(start, end + endLine.length);
    };
    const reread = await repo.workItem(key, "stage", { detail: "full" });
    for (const n of [1, 2]) {
      assertEquals(block(reread.output, n), block(dispatched.output, n));
    }
    // Reading wrote nothing: still one dispatch, still open.
    let run = await repo.run(key);
    assertEquals(run.dispatches.length, 1);
    assertEquals(run.dispatches[0].outcome, undefined);
    const status = await repo.workItem(key, "status");
    assert(
      status.output.includes("dispatches this cycle 1 of 2"),
      status.output,
    );
    await repo.workItem(key, "record_artifact", {
      name: "plan-review",
      payload: JSON.stringify({ findings: [] }),
      dispatchId: "1",
      usage: JSON.stringify([
        { subagent: 1, totalTokens: 70000 },
        { subagent: 2, totalTokens: 65095 },
      ]),
      ...await repo.expected(key),
    });
    run = await repo.run(key);
    assertEquals(run.dispatches[0].outcome?.value, "succeeded");
    const after = await repo.workItem(key, "status");
    assert(!after.output.includes("open dispatch 1"), after.output);
  });
});

// A workflow stage gets each injected product's indexed version in its
// _stagecraft input, and reads that version with data.version (#4653).
Deno.test("cli: a workflow stage reads the injected product at the version its _stagecraft input names (#4653)", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "draft",
          initial: true,
          artifacts: [{
            name: "plan",
            schema: {
              type: "object",
              required: ["summary"],
              properties: { summary: { type: "string" } },
            },
          }],
          transitions: [{ name: "submit", to: "build" }],
        },
        {
          id: "build",
          work: {
            mode: "workflow",
            workflow: { name: "read-plan" },
            context: { inject: ["plan"] },
            // Lists inject: the opt-in to injected versions.
            inputsSchema: {
              type: "object",
              properties: {
                _stagecraft: {
                  type: "object",
                  properties: { inject: { type: "object" } },
                },
              },
            },
            resultEvidence: "build-run",
          },
          transitions: [{ name: "done", to: "end" }],
        },
        { id: "end", terminal: true },
      ],
    });
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const { record, go } = driver(repo, key);
    await record("artifact", "plan", { summary: "accepted" });
    await refusedRedactedWrite(repo, key, "plan", { summary: "accepted" });
    await go("submit");
    await repo.workItem(key, "dispatch", await repo.expected(key));
    const inputs = (await repo.run(key)).dispatches.at(-1)?.inputs as {
      _stagecraft: {
        inject: Record<string, { record: string; version: number }>;
      };
    };
    assertEquals(inputs._stagecraft.inject.plan.record, "artifact-plan");
    assertEquals(inputs._stagecraft.inject.plan.version, 1);

    const out = join(repo.dir, "read.txt");
    await Deno.mkdir(join(repo.dir, "workflows"), { recursive: true });
    await Deno.writeTextFile(
      join(repo.dir, "workflows", "workflow-read-plan.yaml"),
      JSON.stringify({
        id: crypto.randomUUID(),
        name: "read-plan",
        version: 1,
        inputs: { properties: { _stagecraft: { type: "object" } } },
        jobs: [{
          name: "read",
          steps: [{
            name: "read",
            task: {
              type: "model_method",
              modelType: "command/shell",
              modelName: "read-plan-${{ run.id }}",
              methodName: "execute",
              inputs: {
                run: "printf '%s' '${{ data.version(" +
                  "inputs._stagecraft.workItem, " +
                  "inputs._stagecraft.inject.plan.record, " +
                  "inputs._stagecraft.inject.plan.version" +
                  ").attributes.summary }}' > " + out + "\n",
              },
            },
          }],
        }],
      }),
    );
    const file = join(repo.dir, "inputs.json");
    await Deno.writeTextFile(file, JSON.stringify(inputs));
    await repo.swamp([
      "workflow",
      "run",
      "read-plan",
      "--input-file",
      file,
    ]);
    assertEquals(await Deno.readTextFile(out), "accepted");
  });
});

Deno.test("cli: status, dispatch and writes print their text once, and a write ends with the status that follows it", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const go = driver(repo, key);
    // Run as the skill runs them, without --log, which prints it all twice.
    const once = (output: string, text: string) =>
      assertEquals(output.split(text).length, 2, `${text}\n---\n${output}`);

    const status = await repo.workItem(key, "status");
    once(status.output, `${key}: active at stage 'plan' cycle 1`);
    const dispatched = await repo.workItem(
      key,
      "dispatch",
      await repo.expected(key),
    );
    once(dispatched.output, "dispatch 1 for stage 'plan' cycle 1");
    once(dispatched.output, "Plan the change.");
    const recorded = await go.record("artifact", "plan", PLAN);
    once(recorded.output, "recorded artifact 'plan' version 1");
    once(recorded.output, "  exit submit -> plan-review: ready");
    const advanced = await go.go("submit");
    once(advanced.output, "took 'submit' to stage 'plan-review' cycle 1");
    once(
      advanced.output,
      "  expect: --input expectedStage=plan-review --input expectedCycle=1 " +
        `--input expectedEra=${(await repo.run(key)).era}`,
    );
    assert(
      advanced.output.includes("  exit approve -> implement"),
      advanced.output,
    );
  });
});

Deno.test("cli: stage prints what the current stage expects once, short by default and whole with detail=full (#4956)", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const once = (output: string, text: string) =>
      assertEquals(output.split(text).length, 2, `${text}\n---\n${output}`);
    const short = await repo.workItem(key, "stage");
    once(short.output, `${key}: active at stage 'plan' cycle 1`);
    once(
      short.output,
      "  artifact plan: not recorded; you record it; its schema",
    );
    once(short.output, "  next: dispatch");
    once(
      short.output,
      "  the prompt, every field and every gate's reason: pass --input detail=full",
    );
    assert(!short.output.includes("Plan the change."), short.output);
    // A read: no Data produced box, and nothing written to the run.
    assert(!short.output.includes("Data produced"), short.output);
    const before = (await repo.run(key)).journal.length;
    const full = await repo.workItem(key, "stage", { detail: "full" });
    once(full.output, "  prompt, rendered as dispatch would send it:");
    once(full.output, "Plan the change.");
    once(full.output, "  gate types:");
    assertEquals((await repo.run(key)).journal.length, before);
  });
});

Deno.test("cli: a write prints the short status and no Data produced box; detail=full prints every reason (#4907)", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const go = driver(repo, key);
    const dispatched = await repo.workItem(
      key,
      "dispatch",
      await repo.expected(key),
    );
    for (
      const text of [
        "  exit submit -> plan-review: not ready\n",
        "  needs: artifact plan; approval duplicate-confirmation\n",
        "  next: finish open dispatch 1 and record artifact plan, or close " +
        "it with record_outcome if abandoned\n",
        "  every reason: run status, or pass --input detail=full to a write",
        '\npacket: {"stage":"plan","cycle":1,',
      ]
    ) {
      assert(
        dispatched.output.includes(text),
        `${text}\n---\n${dispatched.output}`,
      );
    }
    assert(!dispatched.output.includes("Data produced"), dispatched.output);
    assert(
      !dispatched.output.includes("has not been recorded"),
      dispatched.output,
    );

    await go.record("artifact", "plan", PLAN);
    const full = await repo.workItem(key, "advance", {
      transition: "submit",
      detail: "full",
      ...await repo.expected(key),
    });
    assert(!full.output.includes("Data produced"), full.output);
    assert(
      full.output.includes(
        "  exit approve -> implement [human: plan-approval]: not ready: " +
          "artifact-fresh: artifact 'plan-review' has not been recorded",
      ),
      full.output,
    );
    assert(!full.output.includes("  next: "), full.output);
    // The records are written all the same, and read with swamp data query.
    assertEquals((await repo.run(key)).stage, "plan-review");
  });
});

Deno.test("cli: start takes externalRefs as a JSON string through --input (#2640)", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", await buildDefinition());
    const key = await repo.newKey("team");
    const refs = { builtin: "board-12", "builtin.display": "board-12" };
    await repo.workItem(key, "start", {
      factory: "team",
      externalRefs: JSON.stringify(refs),
    });
    assertEquals((await repo.run(key)).externalRefs, refs);
  });
});

Deno.test("cli: retarget replaces externalRefs from a JSON string and journals the move", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", await buildDefinition());
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", {
      factory: "team",
      externalRefs: JSON.stringify({ builtin: "board-work-2630" }),
    });
    const before = await repo.run(key);
    const refs = {
      builtin: "board-work-2631",
      "builtin.display": "board-work-2631",
    };
    await repo.workItem(key, "retarget", {
      externalRefs: JSON.stringify(refs),
      reason: "2630 duplicates 2631",
      ...await repo.expected(key),
    });
    const after = await repo.run(key);
    assertEquals(after.externalRefs, refs);
    assertEquals([after.stage, after.era], [before.stage, before.era]);
    const moved = after.journal.at(-1);
    assert(moved?.type === "retargeted");
    assertEquals(moved.from, { builtin: "board-work-2630" });
    assertEquals(moved.reason, "2630 duplicates 2631");
  });
});

Deno.test("cli: record, advance and approve; reset keeps the pin, reset with repin adopts an edited factory", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const { record, go, approve } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await go("submit");
    await record("artifact", "plan-review", { findings: [] });
    await approve("plan-approval");
    await go("approve");
    const moved = await repo.run(key);
    assertEquals(moved.stage, "implement");
    assertEquals(moved.approvals.length, 1);

    const pinned = moved.definition.digest;
    const edited = await buildDefinition();
    edited.description = "edited after start";
    await repo.editFactory("team", edited);

    await repo.workItem(key, "reset", {
      confirm: "reset",
      ...await repo.expected(key),
    });
    const kept = await repo.run(key);
    assertEquals(kept.stage, "plan");
    assertEquals(
      kept.definition.digest,
      pinned,
      "reset keeps the pinned definition",
    );

    await repo.workItem(key, "reset", {
      confirm: "reset",
      repin: "true",
      ...await repo.expected(key),
    });
    const repinned = await repo.run(key);
    assertNotEquals(repinned.definition.digest, pinned);
    assertEquals(repinned.definition.version, 2);
    const copy = await repo.data(key, "definition", 2);
    assertEquals(
      (copy.definition as Record<string, unknown>).description,
      "edited after start",
    );
  });
});

Deno.test("cli: build-swamp-extension from start to release, with every stored version matching its digest", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const { record, go, approve } = driver(repo, key);
    await record("artifact", "plan", PLAN);
    await go("submit");
    await record("artifact", "plan-review", { findings: [] });
    await approve("plan-approval");
    await go("approve");
    await record("artifact", "change-summary", {
      summary: "Added list",
      commit: SHA,
      files: ["x.ts"],
      manifestVersion: "2026.09.28.1",
    });
    await go("submit");
    await record("evidence", "checks", {
      commit: SHA,
      status: "passed",
      results: [{ name: "test", status: "passed" }],
    });
    // The largest safe integer and a fraction, through swamp's storage.
    await record("evidence", "quality", {
      commit: SHA,
      status: "passed",
      allPassed: true,
      rubricVersion: 3,
      earnedPoints: Number.MAX_SAFE_INTEGER,
      percentage: 87.5,
    });
    await go("passed");
    await record("artifact", "code-review", { findings: [] });
    await approve("release-approval");
    await go("accept");
    await record("evidence", "release", {
      via: "registry-push",
      commit: SHA,
      url: "https://swamp-club.com/extensions/@me/thing",
      version: "2026.09.28.1",
    });
    await go("released");

    const run = await repo.run(key);
    assertEquals(run.stage, "done");
    assertEquals(run.status, "terminal");
    const status = await repo.workItem(key, "status");
    assert(status.output.includes("terminal at stage 'done'"), status.output);

    // Each payload version the run indexes, read back from storage, still
    // has the digest taken before it was written.
    const indexed = [
      ...Object.entries(run.products.artifacts).map(([n, r]) =>
        [`artifact-${n}`, r] as const
      ),
      ...Object.entries(run.products.evidence).map(([n, r]) =>
        [`evidence-${n}`, r] as const
      ),
    ];
    assertEquals(indexed.length, 7);
    for (const [name, ref] of indexed) {
      const stored = await repo.data(key, name, ref.version);
      assertEquals(await digestOf(stored), ref.digest, name);
    }
    const quality = await repo.data(
      key,
      "evidence-quality",
      run.products.evidence.quality.version,
    );
    assertEquals(quality.earnedPoints, Number.MAX_SAFE_INTEGER);
    assertEquals(quality.percentage, 87.5);

    // And so does the pinned factory definition.
    assert(run.definition.version !== undefined);
    const pin = await repo.data(key, "definition", run.definition.version);
    assertEquals(pin.digest, run.definition.digest);
    const parsed = parseDefinition(pin.definition);
    assert(parsed.ok);
    assertEquals(await digestOf(parsed.value), run.definition.digest);
  });
});

Deno.test("cli: dispatch, usage, a decline and approvals, then summary: the report, the metrics record and a query across items", async () => {
  await withRepo(async (repo) => {
    // The stops factory definition, with its cooldown cut to a second.
    const definition = stopsDefinition();
    const ship =
      (definition.stages as { id: string; transitions?: unknown[] }[])
        .find((s) => s.id === "ship");
    const release = ship?.transitions?.[0] as {
      gates: { type: string; config: Record<string, unknown> }[];
    };
    release.gates[0].config.seconds = 1;
    await repo.factory("team", definition);
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const wi = driver(repo, key);

    await repo.workItem(key, "dispatch", await repo.expected(key));
    await repo.workItem(key, "record_usage", {
      dispatchId: "1",
      inputTokens: "120",
      outputTokens: "30",
      model: "m1",
    });
    // A harness reports one total for a subagent, with no split.
    await repo.workItem(key, "dispatch", await repo.expected(key));
    await repo.workItem(key, "record_usage", {
      dispatchId: "2",
      totalTokens: "65155",
      toolUses: "4",
      durationMs: "90000",
    });
    await wi.record("artifact", "plan", { text: "the plan" });
    await wi.go("submit");
    await repo.workItem(key, "decline", {
      gateId: "go",
      note: "needs tests",
      ...await repo.expected(key),
    });
    await wi.record("artifact", "review", { text: "tests added" });
    await wi.approve("go");
    await wi.go("approve");
    await wi.record("evidence", "pr", { status: "ok" });
    // Past the cooldown, so the person is what the exit waits on.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    await wi.approve("release-ok");
    await wi.go("release");

    const run = await repo.run(key);
    assertEquals(run.status, "terminal");
    const awaited = run.journal.flatMap((e) =>
      e.type === "awaiting" ? [e.exits.map((x) => x.transition)] : []
    );
    assertEquals(awaited, [["approve"], [], ["approve"], [], ["release"], []]);

    const summary = await repo.workItem(key, "summary");
    assert(summary.output.includes(`# Work item ${key}`), summary.output);

    // The report ran after summary and was stored by swamp.
    const { stdout } = await repo.swamp([
      "report",
      "get",
      "@swamp/stagecraft/work-item-summary",
      "--model",
      key,
      "--json",
    ]);
    const stored = JSON.parse(stdout) as { markdown: string };
    assert(stored.markdown.startsWith(`# Work item ${key}\n`));
    assert(stored.markdown.includes("declined 'go': needs tests"));
    const twin = await repo.data(
      key,
      "report-swamp-stagecraft-work-item-summary-json",
    ) as { metrics: Metrics };

    // The metrics record, at the same journal version as the report.
    const metrics = await repo.data(key, "metrics") as unknown as Metrics;
    assertEquals(metrics.journalVersion, run.journal.length);
    assertEquals(twin.metrics, metrics);
    assertEquals(metrics.status, "terminal");
    assertEquals(
      metrics.eras[0].waits.map((w) => [w.transition, w.endedBy]),
      [["approve", "declined"], ["approve", "approved"], [
        "release",
        "approved",
      ]],
    );
    assertEquals(metrics.summary.rework.declines, 1);
    assertEquals(metrics.summary.dispatches, { count: 2, retries: 1 });
    const usage = metrics.summary.usage;
    assertEquals(usage.totalTokens, 120 + 30 + 65155);
    assertEquals([usage.inputTokens, usage.outputTokens], [120, 30]);
    assertEquals([usage.toolUses, usage.durationMs], [4, 90000]);
    assertEquals([usage.dispatchesWithUsage, usage.dispatchesWithoutUsage], [
      2,
      0,
    ]);

    // Level with the run, so a rebuild writes nothing.
    const rebuilt = await repo.workItem(key, "rebuild_metrics");
    assert(rebuilt.output.includes("metrics are up to date"), rebuilt.output);

    // The dashboard case: every work item's metrics in one query.
    const other = await repo.newKey("team");
    await repo.workItem(other, "start", { factory: "team" });
    const query = await repo.swamp([
      "data",
      "query",
      `modelType == "${WORK_ITEM_TYPE}" && name == "metrics"`,
      "--json",
    ]);
    const found = (JSON.parse(query.stdout) as {
      results: { content: Metrics }[];
    }).results.map((r) => [r.content.key, r.content.status]).sort();
    assertEquals(found, [[key, "terminal"], [other, "active"]].sort());
  });
});

Deno.test("cli: a dispatch refused at the cap journals the park, and a dispatch override ends it", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", stopsDefinition());
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    await repo.workItem(key, "dispatch", await repo.expected(key));
    await repo.workItem(key, "dispatch", await repo.expected(key));
    const refuse = async () => {
      const refused = await repo.workItem(
        key,
        "dispatch",
        await repo.expected(key),
        { allowFailure: true },
      );
      assertNotEquals(refused.code, 0);
      assert(
        refused.output.includes("runaway loop suspected"),
        refused.output,
      );
    };
    // The refused method still keeps the park it wrote.
    await refuse();
    const parked = (await repo.run(key)).journal.at(-1);
    assert(parked?.type === "awaiting", JSON.stringify(parked));
    assertEquals(parked.dispatchOverride, { count: 2, limit: 2, granted: 0 });
    const metrics = await repo.data(key, "metrics") as unknown as Metrics;
    assertEquals(
      metrics.eras[0].waits.map((w) => [w.kind, w.endedBy]),
      [["dispatch-override", null]],
    );
    const status = await repo.workItem(key, "status");
    assert(
      status.output.includes("parked at the dispatch cap"),
      status.output,
    );

    // Parked already: a second refusal writes nothing.
    const before = await repo.versions(key);
    await refuse();
    assertEquals(await repo.versions(key), before);

    await repo.workItem(key, "grant_override", {
      kind: "dispatch",
      ...await repo.expected(key),
    });
    const run = await repo.run(key);
    assertEquals(
      run.journal.slice(-2).map((e) =>
        e.type === "awaiting"
          ? `awaiting ${JSON.stringify(e.dispatchOverride ?? null)}`
          : e.type
      ),
      ["override", "awaiting null"],
    );
    const after = await repo.data(key, "metrics") as unknown as Metrics;
    assertEquals(
      after.eras[0].waits.map((w) => [w.kind, w.endedBy]),
      [["dispatch-override", "overridden"]],
    );
  });
});

/** Every path under `dir`, relative to it, skipping .swamp. */
async function pathsUnder(dir: string, rel = ""): Promise<string[]> {
  const out: string[] = [];
  for await (const entry of Deno.readDir(join(dir, rel))) {
    const path = rel === "" ? entry.name : `${rel}/${entry.name}`;
    if (path === ".swamp") continue;
    out.push(path);
    if (entry.isDirectory) out.push(...await pathsUnder(dir, path));
  }
  return out;
}

Deno.test("cli: a factory holds its definition: created with only its tracker, the definition written in, then validate and start read it", async () => {
  await withRepo(async (repo) => {
    await repo.swamp([
      "behavior",
      "create",
      "@swamp/stagecraft/tracker",
      "board",
      "--global-arg",
      "prefix=board",
      "--json",
    ]);
    // swamp behavior create checks the full schema when a --global-arg is
    // given; a factory with only its tracker passes it.
    await repo.swamp([
      "behavior",
      "create",
      FACTORY_TYPE,
      "team",
      "--global-arg",
      "tracker=board",
      "--json",
    ]);
    const empty = await repo.factoryMethod("team", "validate", {
      allowFailure: true,
    });
    assertNotEquals(empty.code, 0);
    assert(
      empty.output.includes("factory 'team' has no definition"),
      empty.output,
    );

    const { definition, scenarios } = await readExample(BUILD_DEFINITION);
    await repo.editFactory("team", definition, scenarios);
    const checked = await repo.swamp(["behavior", "validate", "team"]);
    assert(checked.output.includes("Result: PASSED"), checked.output);
    const valid = await repo.factoryMethod("team", "validate");
    assert(
      valid.output.includes(
        "factory 'team' is valid",
      ) &&
        valid.output.includes(
          `${scenarios.length} saved scenario(s) passed`,
        ),
      valid.output,
    );

    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    assertEquals(
      (await repo.run(key)).definition.digest,
      await digestOf(definition),
    );
    // One copy, in the model definition: no factory file anywhere.
    const paths = await pathsUnder(repo.dir);
    assertEquals(
      paths.filter((p) => /(^|\/)(factories|scenarios)(\/|$)/.test(p)),
      [],
    );
  });
});

Deno.test("cli: swamp behavior validate reports a schema error in the definition, with its path, and every factory method stops on it", async () => {
  await withRepo(async (repo) => {
    const definition = await buildDefinition();
    (definition.stages as { transitions: unknown[] }[])[1].transitions.push({
      name: "nowhere",
      to: "missing",
    });
    await repo.factory("team", definition);
    const checked = await repo.swamp(["behavior", "validate", "team"], {
      allowFailure: true,
    });
    assertNotEquals(checked.code, 0);
    assertMatch(
      checked.output,
      /targets unknown stage 'missing' at "definition\.stages\.1\.transitions\.\d+\.to"/,
    );
    const run = await repo.factoryMethod("team", "validate", {
      allowFailure: true,
    });
    assertNotEquals(run.code, 0);
    assert(
      run.output.includes("Global arguments validation failed") &&
        run.output.includes("targets unknown stage 'missing'"),
      run.output,
    );
  });
});

Deno.test("cli: swamp behavior validate rejects a definition that names itself: the factory names it", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", { ...await buildDefinition(), name: "other" });
    const checked = await repo.swamp(["behavior", "validate", "team"], {
      allowFailure: true,
    });
    assertNotEquals(checked.code, 0);
    assert(checked.output.includes('"name"'), checked.output);
  });
});

Deno.test("cli: {{name}} placeholders, one named like a swamp namespace, and CEL gates survive a save-and-run round trip", async () => {
  await withRepo(async (repo) => {
    // planSummary renamed run: a swamp namespace, which swamp's template
    // scan would flag were the definition not marked as foreign templates.
    const text = JSON.stringify(await buildDefinition())
      .replaceAll("planSummary", "run");
    const definition = JSON.parse(text) as Record<string, unknown>;
    assert(text.includes("{{run}}") && text.includes('"type":"cel"'));
    await repo.factory("team", definition);
    const checked = await repo.swamp(["behavior", "validate", "team"]);
    assert(checked.output.includes("Result: PASSED"), checked.output);
    assert(!checked.output.includes("Expression paths ✗"), checked.output);
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    const pinned = await repo.data(key, "definition");
    const parsed = parseDefinition(definition);
    assert(parsed.ok);
    assertEquals(pinned.definition, JSON.parse(JSON.stringify(parsed.value)));
  });
});

// The metrics record carries usage per stage visit, cache tokens included,
// and usage recorded after the work item left a visit still lands on it
// (swamp-club #5526). Driven on real swamp through a rework loop: plan,
// plan-review (findings), back to plan, plan-review again.
Deno.test("cli: metrics give each visit of a rework loop its own usage, with cache tokens, late usage on the visit that dispatched (#5526)", async () => {
  await withRepo(async (repo) => {
    const key = await started(repo);
    const { record, go } = driver(repo, key);
    const resultDir = join(repo.dir, "results");
    await Deno.mkdir(resultDir);
    const review = async (findings: Record<string, unknown>[]) => {
      await repo.workItem(key, "dispatch", {
        resultDir,
        ...await repo.expected(key),
      });
      await record("artifact", "plan-review", { findings });
    };
    await record("artifact", "plan", PLAN);
    await go("submit");
    // Review 1 finds a blocking issue; its product goes in at once.
    await review([{ id: "f1", severity: "high", description: "no tests" }]);
    await go("rework");
    await record("artifact", "plan", PLAN);
    await go("submit");
    // Review 2, with its usage on the product write.
    await repo.workItem(key, "dispatch", {
      resultDir,
      ...await repo.expected(key),
    });
    await repo.workItem(key, "record_artifact", {
      name: "plan-review",
      payload: JSON.stringify({ findings: [] }),
      dispatchId: "2",
      usage: JSON.stringify({
        inputTokens: 40,
        outputTokens: 900,
        cacheReadTokens: 20000,
        cacheWriteTokens: 1500,
        model: "claude-opus-5-5",
      }),
      ...await repo.expected(key),
    });
    // Review 1's usage arrives late, after the item moved on, as CLI inputs.
    const late = await repo.workItem(key, "record_usage", {
      dispatchId: "1",
      inputTokens: "30",
      outputTokens: "700",
      cacheReadTokens: "18000",
      cacheWriteTokens: "2500",
      model: "claude-opus-5-5",
    });
    assert(late.output.includes("recorded usage for dispatch 1"), late.output);

    const metrics = await repo.data(key, "metrics") as unknown as Metrics;
    const reviews = metrics.eras[0].visits.filter((v) =>
      v.stage === "plan-review"
    );
    assertEquals(
      reviews.map((v) => [
        v.cycle,
        v.usage.totalTokens,
        v.usage.cacheReadTokens,
        v.usage.cacheWriteTokens,
        v.usage.dispatchesWithCache,
      ]),
      [
        [1, 30 + 700 + 18000 + 2500, 18000, 2500, 1],
        [2, 40 + 900 + 20000 + 1500, 20000, 1500, 1],
      ],
    );
    assertEquals(
      reviews[0].usage.byModel["claude-opus-5-5"].recordsWithCache,
      1,
    );
    const u = metrics.summary.usage;
    assertEquals([u.cacheReadTokens, u.cacheWriteTokens], [38000, 4000]);
    assertEquals([u.dispatchesWithCache, u.dispatchesWithUsage], [2, 2]);
    MetricsSchema.parse(metrics);

    // The summary prints the cache figures.
    const summary = await repo.workItem(key, "summary");
    assert(
      summary.output.includes(
        "(38000 cache read, 4000 cache write over 2 with cache figures)",
      ),
      summary.output,
    );
  });
});

Deno.test("cli: a held work item leaves waiting, refuses dispatch and advance, and comes back on release (#5564)", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", stopsDefinition());
    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    await repo.workItem(key, "record_artifact", {
      name: "plan",
      payload: JSON.stringify({ text: "the plan" }),
      ...await repo.expected(key),
    });
    await repo.workItem(key, "advance", {
      transition: "submit",
      ...await repo.expected(key),
    });
    const waitingKeys = async (inputs: Record<string, string> = {}) => {
      const ran = await repo.factoryMethod("team", "waiting", { inputs });
      return ran.output;
    };
    assert((await waitingKeys()).includes(key), "waiting before the hold");

    const held = await repo.workItem(key, "hold", {
      reason: "waiting on the team's API decision",
      onBehalfOf: "sam",
    });
    assert(held.output.includes("HELD by sam"), held.output);
    assert(held.output.includes("next: the work item is held"), held.output);
    const hidden = await waitingKeys();
    assert(!hidden.includes(`${key}:`), hidden);
    assert(hidden.includes("1 held work item not listed"), hidden);
    const all = await waitingKeys({ includeHeld: "true" });
    assert(all.includes(key) && all.includes("held by sam"), all);

    for (
      const [method, inputs] of [
        ["dispatch", {}],
        ["advance", { transition: "approve" }],
      ] as const
    ) {
      const refused = await repo.workItem(key, method, {
        ...inputs,
        ...await repo.expected(key),
      }, { allowFailure: true });
      assertNotEquals(refused.code, 0, method);
      assert(refused.output.includes("held by sam"), refused.output);
    }
    const run = await repo.run(key);
    assertEquals(run.stage, "review");
    assertEquals(run.dispatches, []);

    const released = await repo.workItem(key, "release", {
      onBehalfOf: "sam",
    });
    assert(!released.output.includes("HELD"), released.output);
    const back = await waitingKeys();
    assert(back.includes(`${key}:`) && !back.includes("held by"), back);
    assertEquals(
      (await repo.run(key)).journal.slice(-2).map((e) => e.type),
      ["held", "released"],
    );
  });
});
