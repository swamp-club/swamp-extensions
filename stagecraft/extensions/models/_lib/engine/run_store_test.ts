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

import { assert, assertEquals, assertRejects, assertThrows } from "@std/assert";
import { digestOf } from "./canonical.ts";
import { expectedOf, recordDispatch } from "./run_ops.ts";
import {
  ARTIFACT_SPEC,
  committingStore,
  contextStore,
  EVIDENCE_SPEC,
  loadRun,
  memoryStore,
  recordProduct,
  RUN_NAME,
  RUN_SPEC,
  type RunStore,
  startRun,
  update,
  writeCheckpoint,
} from "./run_store.ts";
import {
  ALICE,
  expectNow,
  smallDefinition,
  TEST_TRACKER,
  testEnv,
} from "./test_support.ts";

const DEFINITION = smallDefinition();
const START = {
  key: "wi-1",
  tracker: TEST_TRACKER,
  factory: "team",
  definitionDigest: "sha256:l",
};

Deno.test("startRun: writes the run record once; a second start is refused", async () => {
  const store = memoryStore();
  const env = testEnv();
  assert((await startRun(store, DEFINITION, START, ALICE, env)).ok);
  const again = await startRun(store, DEFINITION, START, ALICE, env);
  assert(!again.ok && again.reason.includes("already started"));
  assertEquals(store.runVersions.length, 1);
});

Deno.test("recordProduct: writes the payload, then commits the run referencing it", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "hello" },
    ALICE,
    env,
  );
  assert(result.ok);
  assertEquals(result.version, 1);
  assertEquals(result.digest, await digestOf({ text: "hello" }));
  assertEquals(store.payloads.get("artifact-summary"), [{ text: "hello" }]);
  const run = await loadRun(store);
  assertEquals(run?.products.artifacts.summary.version, 1);
  assertEquals(run?.products.artifacts.summary.digest, result.digest);
});

/** A memory store that stores every payload string holding `secret` with
 * the secret replaced by ***, as swamp's write redaction does. */
function redactingStore(secret: string) {
  const store = memoryStore();
  const redact = (node: unknown): unknown =>
    typeof node === "string"
      ? node.replaceAll(secret, "***")
      : Array.isArray(node)
      ? node.map(redact)
      : node !== null && typeof node === "object"
      ? Object.fromEntries(
        Object.entries(node).map(([k, v]) => [k, redact(v)]),
      )
      : node;
  const write = store.writePayload;
  store.writePayload = (kind, name, payload) =>
    write(kind, name, redact(payload) as Record<string, unknown>);
  return store;
}

Deno.test("recordProduct: a payload swamp changed on write is refused, and the run is not committed (#4596)", async () => {
  const store = redactingStore("s3cret");
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const before = store.runVersions.length;
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "token s3cret here" },
    ALICE,
    env,
  );
  assert(!result.ok && !result.rejected);
  assert(result.reason.includes("--literal-inputs"), result.reason);
  assert(result.reason.includes("'summary'"), result.reason);
  assert(!result.reason.includes("s3cret"), result.reason);
  // The version is written but referenced by nothing, as after a crash.
  assertEquals(store.payloads.get("artifact-summary"), [{
    text: "token *** here",
  }]);
  assertEquals(store.runVersions.length, before);
  assertEquals((await loadRun(store))?.products.artifacts.summary, undefined);

  // A payload swamp stores as received still commits.
  const clean = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "no secret" },
    ALICE,
    env,
  );
  assert(clean.ok);
  assertEquals(clean.version, 2);
  assertEquals(
    (await loadRun(store))?.products.artifacts.summary.digest,
    await digestOf({ text: "no secret" }),
  );
});

Deno.test("writeCheckpoint: a checkpoint swamp changed on write is refused, and the run is not committed (#4596)", async () => {
  const store = redactingStore("s3cret");
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const dispatched = await update(
    store,
    (run) =>
      recordDispatch(
        run,
        DEFINITION,
        expectedOf(run),
        { inputs: {} },
        ALICE,
        env,
      ),
  );
  assert(dispatched.ok);
  const before = store.runVersions.length;
  const refused = await writeCheckpoint(
    store,
    1,
    { note: "s3cret" },
    ALICE,
    env,
  );
  assert(!refused.ok);
  assert(refused.reason.includes("--literal-inputs"), refused.reason);
  assertEquals(store.runVersions.length, before);
  const written = await writeCheckpoint(store, 1, { step: 2 }, ALICE, env);
  assert(written.ok, written.ok ? "" : written.reason);
  assertEquals(store.runVersions.length, before + 1);
});

Deno.test("recordProduct: onBehalfOf is refused on a product the work records, and kept on evidence a person records (#4596)", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const sam = { ...ALICE, asserted: "sam" };
  const refused = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "hello" },
    sam,
    env,
  );
  assert(!refused.ok && !refused.rejected);
  assert(refused.reason.includes("recordedBy: person"), refused.reason);
  assertEquals(store.payloads.size, 0);

  const byPerson = structuredClone(DEFINITION);
  for (const stage of byPerson.stages) {
    for (const e of stage.evidence ?? []) {
      if (e.name === "pr") e.recordedBy = "person";
    }
  }
  const kept = await recordProduct(
    store,
    byPerson,
    await expectNow(store),
    "evidence",
    "pr",
    { url: "https://example.com/pr/1" },
    sam,
    env,
  );
  assert(kept.ok, JSON.stringify(kept));
  assertEquals((await loadRun(store))?.journal.at(-1)?.actor.asserted, "sam");
});

Deno.test("recordProduct: a payload that cannot be read back is refused, and says so (#4596)", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  store.readPayload = () => Promise.resolve(null);
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "hello" },
    ALICE,
    env,
  );
  assert(!result.ok && !result.rejected);
  assert(result.reason.includes("could not be read back"), result.reason);
  assert(!result.reason.includes("--literal-inputs"), result.reason);
});

Deno.test("recordProduct: an invalid payload is returned as a rejection, kept on the run, and not written", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "" },
    ALICE,
    env,
  );
  assert(!result.ok && result.rejected);
  assert(
    result.errors.some((e) => e.startsWith("text:")),
    result.errors.join(),
  );
  assertEquals(store.payloads.size, 0);
  const run = await loadRun(store);
  assertEquals(run?.validations.artifacts.summary.rejected, { text: "" });
});

Deno.test("recordProduct: a product the stage does not declare writes nothing", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "evidence",
    "test-run",
    { status: "succeeded", runId: "r" },
    ALICE,
    env,
  );
  assert(!result.ok && !result.rejected);
  assertEquals(store.payloads.size, 0);
  assertEquals(store.runVersions.length, 1);
});

Deno.test("commit protocol: a crash after the payload write leaves the run unchanged; the orphan is ignored", async () => {
  const inner = memoryStore();
  const env = testEnv();
  await startRun(inner, DEFINITION, START, ALICE, env);
  let crash = true;
  const crashing: RunStore = {
    ...inner,
    writeRun: (run) => {
      if (crash) return Promise.reject(new Error("process died"));
      return inner.writeRun(run);
    },
  };
  const expected = await expectNow(crashing);
  await assertRejects(() =>
    recordProduct(
      crashing,
      DEFINITION,
      expected,
      "artifact",
      "summary",
      { text: "lost" },
      ALICE,
      env,
    )
  );
  assertEquals(inner.payloads.get("artifact-summary")?.length, 1);
  assertEquals((await loadRun(inner))?.products.artifacts, {});

  crash = false;
  const retried = await recordProduct(
    crashing,
    DEFINITION,
    await expectNow(crashing),
    "artifact",
    "summary",
    { text: "kept" },
    ALICE,
    env,
  );
  assert(retried.ok);
  assertEquals(retried.version, 2);
  const run = await loadRun(inner);
  assertEquals(run?.products.artifacts.summary.version, 2);
  assertEquals(
    run?.journal.filter((e) => e.type === "recorded").length,
    1,
    "the lost write left no event",
  );
});

Deno.test("update: commits only when the operation succeeds", async () => {
  const store = memoryStore();
  const env = testEnv();
  assert(
    !(await update(
      store,
      (run) =>
        recordDispatch(
          run,
          DEFINITION,
          expectedOf(run),
          { inputs: {} },
          ALICE,
          env,
        ),
    )).ok,
  );
  await startRun(store, DEFINITION, START, ALICE, env);
  const ok = await update(
    store,
    (run) =>
      recordDispatch(
        run,
        DEFINITION,
        expectedOf(run),
        { inputs: {} },
        ALICE,
        env,
      ),
  );
  assert(ok.ok);
  assertEquals(store.runVersions.length, 2);
  const refused = await update(store, () => ({ ok: false, reason: "no" }));
  assert(!refused.ok);
  assertEquals(store.runVersions.length, 2);
});

Deno.test("loadRun: a record this runtime cannot read is an error, not a fresh start", async () => {
  const store = memoryStore();
  store.readRun = () => Promise.resolve({ schemaVersion: 99 });
  await assertRejects(() => loadRun(store), Error, "schemaVersion 99");
});

Deno.test("contextStore: fixed record names and the declared spec names", async () => {
  const writes: [string, string][] = [];
  const data = new Map<string, Record<string, unknown>[]>();
  const context = {
    writeResource(spec: string, name: string, value: Record<string, unknown>) {
      writes.push([spec, name]);
      const versions = data.get(name) ?? [];
      versions.push(value);
      data.set(name, versions);
      return Promise.resolve({ version: versions.length });
    },
    readResource(name: string, version?: number) {
      const versions = data.get(name) ?? [];
      return Promise.resolve(
        versions[(version ?? versions.length) - 1] ?? null,
      );
    },
  };
  const store = contextStore(context);
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "a" },
    ALICE,
    env,
  );
  await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "evidence",
    "pr",
    { url: "u" },
    ALICE,
    env,
  );
  assertEquals(writes, [
    [RUN_SPEC, RUN_NAME],
    [ARTIFACT_SPEC, "artifact-summary"],
    [RUN_SPEC, RUN_NAME],
    [EVIDENCE_SPEC, "evidence-pr"],
    [RUN_SPEC, RUN_NAME],
  ]);
  assertEquals(await store.readPayload("artifact", "summary", 1), {
    text: "a",
  });
  assertEquals((await loadRun(store))?.products.evidence.pr.version, 1);
});

Deno.test("contextStore: a context without data access is refused", () => {
  assertThrows(() => contextStore({}), Error, "writeResource");
});

Deno.test("recordProduct: a stale view is refused and nothing is written", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const expected = await expectNow(store);
  const result = await recordProduct(
    store,
    DEFINITION,
    { ...expected, era: "era-0" },
    "artifact",
    "summary",
    { text: "late" },
    ALICE,
    env,
  );
  assert(!result.ok && !result.rejected && result.reason.startsWith("stale:"));
  assertEquals(store.payloads.size, 0);
  assertEquals(store.runVersions.length, 1);
});

Deno.test("recordProduct: a payload with no JSON form is refused, not thrown", async () => {
  const store = memoryStore();
  const env = testEnv();
  await startRun(store, DEFINITION, START, ALICE, env);
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "artifact",
    "summary",
    { text: "t", when: new Uint8Array([1]) },
    ALICE,
    env,
  );
  assert(
    !result.ok && !result.rejected && result.reason.includes("no JSON form"),
  );
  assertEquals(store.payloads.size, 0);
});

Deno.test("committingStore: the run is written first, then afterCommit sees exactly what was committed", async () => {
  const inner = memoryStore();
  const env = testEnv();
  const order: string[] = [];
  const store = committingStore(
    { ...inner, writeRun: (run) => (order.push("run"), inner.writeRun(run)) },
    DEFINITION,
    env,
    (run) => {
      order.push("metrics");
      assertEquals(run, inner.runVersions.at(-1));
      return Promise.resolve();
    },
  );
  const started = await startRun(store, DEFINITION, START, ALICE, env);
  assert(started.ok);
  assertEquals(order, ["run", "metrics"]);
});

Deno.test("committingStore: a crash after the run write leaves metrics one commit behind; the next commit brings them level", async () => {
  const inner = memoryStore();
  const env = testEnv();
  const metrics: number[] = [];
  let crash = false;
  const store = committingStore(inner, DEFINITION, env, (run) => {
    if (crash) return Promise.reject(new Error("process died"));
    metrics.push(run.journal.length);
    return Promise.resolve();
  });
  await startRun(store, DEFINITION, START, ALICE, env);
  crash = true;
  await assertRejects(() =>
    recordProduct(
      store,
      DEFINITION,
      expectedOf(inner.runVersions.at(-1)!),
      "artifact",
      "summary",
      { text: "kept" },
      ALICE,
      env,
    )
  );
  // The run committed; the metrics still name the older journal.
  const committed = (await loadRun(inner))!;
  assertEquals(committed.products.artifacts.summary?.version, 1);
  assert(metrics.at(-1)! < committed.journal.length);
  crash = false;
  await update(store, (run) =>
    recordDispatch(
      run,
      DEFINITION,
      expectedOf(run),
      { inputs: {} },
      ALICE,
      env,
    ));
  assertEquals(metrics.at(-1), (await loadRun(inner))!.journal.length);
});
