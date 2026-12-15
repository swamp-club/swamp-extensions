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

import { assert, assertEquals } from "@std/assert";
import { digestOf } from "./canonical.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";
import { evaluateGates, makeGateEvaluator } from "./gates.ts";
import type { Actor } from "./journal.ts";
import { advance, expectedOf, reset } from "./run_ops.ts";
import type { RunRecord } from "./run_record.ts";
import {
  loadRun,
  memoryStore,
  payloadName,
  recordProduct,
  type RunStore,
  startRun,
  update,
} from "./run_store.ts";
import {
  applyRepairs,
  type Divergence,
  divergencesOf,
  type ItemPayloads,
  readPayloads,
} from "./product_check.ts";
import {
  ALICE,
  expectNow,
  settableEnv,
  smallDefinition,
  TEST_TRACKER,
} from "./test_support.ts";

const START = {
  key: "wi-1",
  tracker: TEST_TRACKER,
  factory: "team",
  definitionDigest: "sha256:l",
};

const SAM: Actor = { ...ALICE, asserted: "sam" };

/** A memory store that keeps, per payload record, when each version was
 * written: the time the env's clock said, as swamp's createdAt. */
function timedStore(env: { now(): string }) {
  const base = memoryStore();
  const times = new Map<string, string[]>();
  const store: RunStore = {
    ...base,
    writePayload: async (kind, name, payload) => {
      const version = await base.writePayload(kind, name, payload);
      const key = payloadName(kind, name);
      const list = times.get(key) ?? [];
      list[version - 1] = env.now();
      times.set(key, list);
      return version;
    },
  };
  /** What the data query gives the check: the latest version of each
   * record, and every version, by record@version. */
  const payloads = (): ItemPayloads => {
    const latest = new Map();
    const exact = new Map();
    for (const [record, versions] of base.payloads) {
      versions.forEach((payload, i) => {
        const row = {
          version: i + 1,
          createdAt: times.get(record)?.[i] ?? null,
          payload: payload as Record<string, unknown>,
        };
        exact.set(`${record}@${i + 1}`, row);
        if (i === versions.length - 1) latest.set(record, row);
      });
    }
    return { latest, exact };
  };
  return { store, base, payloads };
}

async function runOf(store: RunStore): Promise<RunRecord> {
  const run = await loadRun(store);
  assert(run !== null);
  return run;
}

/**
 * The 5519 shape: a product is recorded, then a run record version that
 * never saw the write is committed over it. The payload version stays; no
 * run record version after references it.
 */
async function lostSummary(definition = smallDefinition()) {
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  assert((await startRun(t.store, definition, START, ALICE, env)).ok);
  const before = await runOf(t.store);
  env.at("2026-12-01T10:05:00.000Z");
  const recorded = await recordProduct(
    t.store,
    definition,
    expectedOf(before),
    "artifact",
    "summary",
    { text: "the summary" },
    ALICE,
    env,
  );
  assert(recorded.ok);
  // Another clone, having read the run before the write, commits its own
  // version over it.
  await t.base.writeRun(before);
  env.at("2026-12-01T11:00:00.000Z");
  return { env, ...t, definition };
}

function unreferenced(divergences: Divergence[]) {
  return divergences.filter((d) => d.type === "unreferenced");
}

Deno.test("divergencesOf: a payload version a later run record version dropped is unreferenced, and repairable where it was written", async () => {
  const { store, payloads, definition } = await lostSummary();
  const run = await runOf(store);
  assertEquals(run.products.artifacts.summary, undefined);
  const found = await divergencesOf(run, definition, payloads());
  assertEquals(found, [{
    type: "unreferenced",
    kind: "artifact",
    name: "summary",
    version: 1,
    writtenAt: "2026-12-01T10:05:00.000Z",
    indexedVersion: null,
    repair: {
      ok: true,
      ref: {
        version: 1,
        digest: await digestOf({ text: "the summary" }),
        stage: "write",
        cycle: 1,
        at: "2026-12-01T10:05:00.000Z",
      },
    },
  }]);
});

Deno.test("applyRepairs: re-references the payload in one commit with a repaired event, so its gate passes; again it writes nothing", async () => {
  const { store, base, payloads, definition, env } = await lostSummary();
  const submit = definition.stages[0].transitions![0];
  const gateBefore = await evaluateGates(
    await runOf(store),
    definition,
    submit,
    store,
    env,
  );
  assertEquals(gateBefore.map((g) => g.reason), [
    "artifact 'summary' has not been recorded",
  ]);
  const versions = base.runVersions.length;
  const result = await update(
    store,
    (run) => applyRepairs(run, definition, payloads(), {}, undefined, SAM, env),
  );
  assert(result.ok);
  assertEquals(result.value.map((d) => [d.kind, d.name, d.version]), [
    ["artifact", "summary", 1],
  ]);
  assertEquals(base.runVersions.length, versions + 1);
  const run = await runOf(store);
  assertEquals(run.products.artifacts.summary?.version, 1);
  assertEquals(run.journal.at(-1), {
    type: "repaired",
    kind: "artifact",
    name: "summary",
    version: 1,
    digest: await digestOf({ text: "the summary" }),
    writtenAt: "2026-12-01T10:05:00.000Z",
    at: "2026-12-01T11:00:00.000Z",
    era: run.era,
    stage: "write",
    cycle: 1,
    actor: SAM,
  });
  const gateAfter = await evaluateGates(run, definition, submit, store, env);
  assertEquals(gateAfter.map((g) => g.pass), [true]);
  // Nothing left: the check is clear, and a second repair writes nothing.
  assertEquals(await divergencesOf(run, definition, payloads()), []);
  const again = await applyRepairs(
    run,
    definition,
    payloads(),
    {},
    undefined,
    SAM,
    env,
  );
  assert(again.ok);
  assertEquals(again.value, []);
  assertEquals(again.run, run);
});

Deno.test("applyRepairs: a repaired product carries on: advance passes its gate", async () => {
  const { store, payloads, definition, env } = await lostSummary();
  await update(
    store,
    (run) => applyRepairs(run, definition, payloads(), {}, undefined, SAM, env),
  );
  const moved = await update(
    store,
    async (run) =>
      await advance(
        run,
        definition,
        expectedOf(run),
        { transition: "submit" },
        makeGateEvaluator(definition, store, env),
        ALICE,
        env,
      ),
  );
  assert(moved.ok, moved.ok ? "" : moved.reason);
  assertEquals((await runOf(store)).stage, "review");
});

Deno.test("divergencesOf: a payload written before the current era began is not repaired", async () => {
  const { store, payloads, definition, env } = await lostSummary();
  await update(
    store,
    (run) => reset(run, definition, expectedOf(run), ALICE, env),
  );
  const [found] = unreferenced(
    await divergencesOf(await runOf(store), definition, payloads()),
  );
  assert(!found.repair.ok);
  assertEquals(
    found.repair.reason,
    "written 2026-12-01T10:05:00.000Z, before the current era began " +
      "(2026-12-01T11:00:00.000Z); a repair only restores the current era's " +
      "products",
  );
});

Deno.test("divergencesOf: a payload written while the stage did not declare it is refused, naming the stage", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "artifact",
    "summary",
    { text: "first" },
    ALICE,
    env,
  );
  env.at("2026-12-01T10:02:00.000Z");
  await update(t.store, (run) =>
    advance(
      run,
      definition,
      expectedOf(run),
      { transition: "submit" },
      makeGateEvaluator(definition, t.store, env),
      ALICE,
      env,
    ));
  // A summary payload stored while at review, which does not declare it,
  // that no commit references (a crash before the commit, say).
  env.at("2026-12-01T10:03:00.000Z");
  await t.store.writePayload("artifact", "summary", { text: "stray" });
  const [found] = unreferenced(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
  );
  assertEquals(found.version, 2);
  assertEquals(found.indexedVersion, 1);
  assert(!found.repair.ok);
  assertEquals(
    found.repair.reason,
    "written 2026-12-01T10:03:00.000Z in stage 'review' cycle 1: stage " +
      "'review' does not declare artifact 'summary'",
  );
});

/** A pr evidence recorded at `prAt` and lost, then an advance at
 * `advanceAt` on the run without it. */
async function lostPrThenAdvance(prAt: string, advanceAt: string) {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "artifact",
    "summary",
    { text: "first" },
    ALICE,
    env,
  );
  const beforePr = await runOf(t.store);
  env.at(prAt);
  await recordProduct(
    t.store,
    definition,
    expectedOf(beforePr),
    "evidence",
    "pr",
    { url: "https://example.test/pr/1" },
    ALICE,
    env,
  );
  await t.base.writeRun(beforePr);
  env.at(advanceAt);
  await update(t.store, (run) =>
    advance(
      run,
      definition,
      expectedOf(run),
      { transition: "submit" },
      makeGateEvaluator(definition, t.store, env),
      ALICE,
      env,
    ));
  env.at("2026-12-01T10:30:00.000Z");
  const [found] = unreferenced(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
  );
  return found;
}

Deno.test("divergencesOf: placement follows the journal: a payload written in an earlier stage of the era is repaired as that stage's", async () => {
  const found = await lostPrThenAdvance(
    "2026-12-01T10:02:00.000Z",
    "2026-12-01T10:03:00.000Z",
  );
  assert(found.repair.ok);
  assertEquals(
    [found.repair.ref.stage, found.repair.ref.cycle],
    ["write", 1],
  );
});

Deno.test("divergencesOf: a payload stored at the instant of an advance belongs to the entry that began then", async () => {
  // So a clone whose clock ran behind can place a payload in the next
  // stage; that stage does not declare it here, so it is refused.
  const found = await lostPrThenAdvance(
    "2026-12-01T10:02:00.000Z",
    "2026-12-01T10:02:00.000Z",
  );
  assert(!found.repair.ok);
  assertEquals(
    found.repair.reason,
    "written 2026-12-01T10:02:00.000Z in stage 'review' cycle 1: stage " +
      "'review' does not declare evidence 'pr'",
  );
});

Deno.test("divergencesOf: a payload that fails its schema is refused", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await t.store.writePayload("artifact", "summary", { text: "" });
  const [found] = unreferenced(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
  );
  assert(!found.repair.ok);
  assert(
    found.repair.reason.startsWith(
      "written 2026-12-01T10:01:00.000Z in stage 'write' cycle 1, but it " +
        "does not match the artifact's schema: ",
    ),
    found.repair.reason,
  );
});

Deno.test("divergencesOf: a version swamp gave no time for is not placed", async () => {
  const { store, payloads, definition } = await lostSummary();
  const rows = payloads();
  const row = rows.latest.get("artifact-summary")!;
  rows.latest.set("artifact-summary", { ...row, createdAt: null });
  const [found] = unreferenced(
    await divergencesOf(await runOf(store), definition, rows),
  );
  assert(!found.repair.ok);
  assertEquals(
    found.repair.reason,
    "swamp gave no time for it, so the stage it was written in is unknown",
  );
});

Deno.test("divergencesOf: an indexed version that cannot be read is missing, and one whose stored digest differs is changed; neither is repaired", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  for (
    const [kind, name, payload] of [
      ["artifact", "summary", { text: "kept" }],
      ["evidence", "pr", { url: "https://example.test/pr/1" }],
    ] as const
  ) {
    await recordProduct(
      t.store,
      definition,
      await expectNow(t.store),
      kind,
      name,
      payload,
      ALICE,
      env,
    );
  }
  t.base.payloads.delete("artifact-summary");
  t.base.payloads.set("evidence-pr", [{ url: "https://example.test/pr/2" }]);
  const run = await runOf(t.store);
  const found = await divergencesOf(run, definition, t.payloads());
  assertEquals(found, [
    { type: "missing", kind: "artifact", name: "summary", version: 1 },
    {
      type: "changed",
      kind: "evidence",
      name: "pr",
      version: 1,
      indexedDigest: run.products.evidence.pr.digest,
      storedDigest: await digestOf({ url: "https://example.test/pr/2" }),
    },
  ]);
  const repair = await applyRepairs(
    run,
    definition,
    t.payloads(),
    {},
    undefined,
    ALICE,
    env,
  );
  assert(repair.ok);
  assertEquals(repair.value, []);
});

Deno.test("divergencesOf: an older version the run once referenced is not a divergence, in this era or an earlier one", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  for (const text of ["one", "two"]) {
    await recordProduct(
      t.store,
      definition,
      await expectNow(t.store),
      "artifact",
      "summary",
      { text },
      ALICE,
      env,
    );
  }
  assertEquals(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
    [],
  );
  await update(
    t.store,
    (run) => reset(run, definition, expectedOf(run), ALICE, env),
  );
  // The old era's latest is referenced by its recorded event.
  assertEquals(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
    [],
  );
});

Deno.test("applyRepairs: a selection takes one product; the rest stay listed", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await t.store.writePayload("artifact", "summary", { text: "lost" });
  await t.store.writePayload("evidence", "pr", { url: "https://e.test/1" });
  const result = await update(t.store, (run) =>
    applyRepairs(
      run,
      definition,
      t.payloads(),
      { kind: "evidence", name: "pr" },
      undefined,
      ALICE,
      env,
    ));
  assert(result.ok);
  assertEquals(result.value.map((d) => d.name), ["pr"]);
  const left = unreferenced(
    await divergencesOf(await runOf(t.store), definition, t.payloads()),
  );
  assertEquals(left.map((d) => d.name), ["summary"]);
});

Deno.test("applyRepairs: refuses a finished work item, and a stale expectation", async () => {
  const { store, payloads, definition, env } = await lostSummary();
  const run = await runOf(store);
  const stale = await applyRepairs(
    run,
    definition,
    payloads(),
    {},
    { stage: "review", cycle: 1, era: run.era },
    ALICE,
    env,
  );
  assert(!stale.ok);
  assert(stale.reason.startsWith("stale: "), stale.reason);
  await update(store, (r) =>
    advance(
      r,
      definition,
      expectedOf(r),
      { transition: "abort" },
      makeGateEvaluator(definition, store, env),
      ALICE,
      env,
    ));
  const finished = await runOf(store);
  assertEquals(finished.status, "terminal");
  const refused = await applyRepairs(
    finished,
    definition,
    payloads(),
    {},
    undefined,
    ALICE,
    env,
  );
  assert(!refused.ok);
  assertEquals(
    refused.reason,
    "the work item finished at stage 'aborted'; a repair only restores an " +
      "active work item's products",
  );
});

Deno.test("applyRepairs: a rejection older than the repaired version is cleared; a newer one stays", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "artifact",
    "summary",
    { text: "" },
    ALICE,
    env,
  );
  env.at("2026-12-01T10:02:00.000Z");
  await t.store.writePayload("artifact", "summary", { text: "fixed" });
  env.at("2026-12-01T10:03:00.000Z");
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "evidence",
    "pr",
    { url: 3 },
    ALICE,
    env,
  );
  await t.store.writePayload("evidence", "pr", { url: "https://e.test/1" });
  // The pr payload was written before its rejection: placed by an older
  // clock, say. Its rejection stays.
  const rows = t.payloads();
  const pr = rows.latest.get("evidence-pr")!;
  rows.latest.set("evidence-pr", {
    ...pr,
    createdAt: "2026-12-01T10:02:30.000Z",
  });
  const result = await update(
    t.store,
    (run) => applyRepairs(run, definition, rows, {}, undefined, ALICE, env),
  );
  assert(result.ok);
  const run = await runOf(t.store);
  assertEquals(run.validations.artifacts.summary, undefined);
  assert(run.validations.evidence.pr !== undefined);
});

/** plan -> review, where plan-review reviews plan and review's exit checks
 * it is fresh. */
function reviewDefinition(): FactoryDefinition {
  const result = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "plan",
        initial: true,
        work: { mode: "interactive", systemPrompt: "Plan." },
        artifacts: [
          {
            name: "plan",
            schema: {
              type: "object",
              required: ["text"],
              properties: { text: { type: "string" } },
            },
          },
          {
            name: "plan-review",
            reviews: "plan",
            schema: {
              type: "object",
              required: ["ok"],
              properties: { ok: { type: "boolean" } },
            },
          },
        ],
        transitions: [{
          name: "done",
          to: "done",
          gates: [{
            type: "artifact-fresh",
            config: { artifact: "plan-review" },
          }],
        }],
      },
      { id: "done", terminal: true },
    ],
  });
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

Deno.test("applyRepairs: a review takes its subject when the subject was recorded before it, also when both are repaired at once", async () => {
  const definition = reviewDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await t.store.writePayload("artifact", "plan", { text: "p" });
  env.at("2026-12-01T10:02:00.000Z");
  await t.store.writePayload("artifact", "plan-review", { ok: true });
  env.at("2026-12-01T10:10:00.000Z");
  const result = await update(
    t.store,
    (run) =>
      applyRepairs(run, definition, t.payloads(), {}, undefined, ALICE, env),
  );
  assert(result.ok);
  assertEquals(result.value.map((d) => d.name), ["plan", "plan-review"]);
  const run = await runOf(t.store);
  assertEquals(run.products.artifacts["plan-review"].subject, {
    name: "plan",
    version: 1,
    digest: await digestOf({ text: "p" }),
  });
  const gates = await evaluateGates(
    run,
    definition,
    definition.stages[0].transitions![0],
    t.store,
    env,
  );
  assertEquals(gates.map((g) => g.pass), [true]);
});

Deno.test("applyRepairs: a review written before its subject's current version takes no subject, so artifact-fresh asks for it again", async () => {
  const definition = reviewDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  env.at("2026-12-01T10:01:00.000Z");
  await t.store.writePayload("artifact", "plan-review", { ok: true });
  env.at("2026-12-01T10:02:00.000Z");
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "artifact",
    "plan",
    { text: "p" },
    ALICE,
    env,
  );
  env.at("2026-12-01T10:10:00.000Z");
  const result = await update(
    t.store,
    (run) =>
      applyRepairs(run, definition, t.payloads(), {}, undefined, ALICE, env),
  );
  assert(result.ok);
  const run = await runOf(t.store);
  assertEquals(run.products.artifacts["plan-review"].subject, undefined);
  const [gate] = await evaluateGates(
    run,
    definition,
    definition.stages[0].transitions![0],
    t.store,
    env,
  );
  assert(!gate.pass);
});

Deno.test("readPayloads: reads latest versions and exact indexed ones, keeping rows of the run's own instance", async () => {
  const definition = smallDefinition();
  const env = settableEnv("2026-12-01T10:00:00.000Z");
  const t = timedStore(env);
  await startRun(t.store, definition, START, ALICE, env);
  await recordProduct(
    t.store,
    definition,
    await expectNow(t.store),
    "artifact",
    "summary",
    { text: "indexed" },
    ALICE,
    env,
  );
  const run = await runOf(t.store);
  const rows = [
    // swamp gives the latest of each record unless a predicate names a
    // version.
    {
      modelName: "wi-1",
      modelId: "id-1",
      name: "artifact-summary",
      version: 2,
      createdAt: "2026-12-01T10:05:00.000Z",
      content: { text: "lost" },
    },
    // Another instance under the same name (deleted and made again).
    {
      modelName: "wi-1",
      modelId: "id-old",
      name: "evidence-pr",
      version: 4,
      createdAt: "2026-11-01T10:05:00.000Z",
      content: { url: "x" },
    },
  ];
  const exact = {
    modelName: "wi-1",
    modelId: "id-1",
    name: "artifact-summary",
    version: 1,
    createdAt: "2026-12-01T10:00:00.000Z",
    content: { text: "indexed" },
  };
  const predicates: string[] = [];
  const query = (predicate: string) => {
    predicates.push(predicate);
    return Promise.resolve(predicate.includes("version ==") ? [exact] : rows);
  };
  const read = (await readPayloads(query, [{
    run,
    definition,
    modelId: "id-1",
  }])).get("wi-1")!;
  assertEquals([...read.latest.keys()], ["artifact-summary"]);
  assertEquals(
    read.latest.get("artifact-summary")?.createdAt,
    rows[0].createdAt,
  );
  assertEquals(read.exact.get("artifact-summary@1")?.payload, {
    text: "indexed",
  });
  assertEquals(predicates, [
    'modelName in ["wi-1"] && name in ["artifact-summary", "evidence-pr", ' +
    '"evidence-test-run"]',
    '(modelName == "wi-1" && name == "artifact-summary" && version == 1)',
  ]);
});
