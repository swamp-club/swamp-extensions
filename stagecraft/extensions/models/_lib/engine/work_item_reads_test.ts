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

import { assert, assertEquals, assertThrows } from "@std/assert";
import { digestOf, jsonSafe } from "./canonical.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";
import {
  acceptProduct,
  advance,
  type Env,
  expectedOf,
  hold,
  lastAwaitingEvent,
  parkAtDispatchCap,
  recordDispatch,
  release,
  start,
} from "./run_ops.ts";
import type { RunRecord } from "./run_record.ts";
import {
  BATCH_SIZE,
  boardCard,
  cachedStore,
  enteredAt,
  pinnedDefinitions,
  prefetchPayloads,
  type QueryData,
  queryStore,
  readBoard,
  readRun,
  readRuns,
  readWaiting,
  runsPredicate,
  versionSignature,
  waitingOf,
} from "./work_item_reads.ts";
import type { BoardCard, Park } from "./studio_cards.ts";
import { waitingLines } from "./waiting.ts";
import {
  definitionItem,
  matchesQuery,
  type RecordStore,
  recordStore,
} from "./studio_work_items_testing.ts";
import { parse } from "npm:@marcbachmann/cel-js@7.6.1";
import { matches, NO_FILTER } from "../../../../studio/src/board.ts";
import {
  ALICE,
  PASS,
  settableEnv,
  smallDefinition,
  TEST_TRACKER,
} from "./test_support.ts";

// The fake swamp's queryData knows no modelType or attributes, so these tests
// stub the query with a CEL matcher (matchesQuery) over the record's fields
// and attributes, latest versions only unless the predicate names a version,
// and swamp's list projection. The real query is exercised by the studio's
// integration test.

interface Stored {
  modelName: string;
  modelType: string;
  name: string;
  version: number;
  isLatest: boolean;
  attributes: Record<string, unknown>;
}

const WORK_ITEM = "@swamp/stagecraft/work-item";

function stubQuery(records: Stored[]): QueryData & { asked: string[] } {
  const asked: string[] = [];
  const query = (predicate: string, select?: string) => {
    asked.push(predicate);
    // Refuse what does not parse even when no record is stored.
    parse(predicate);
    const hits = records.filter((r) => matchesQuery(predicate, r));
    if (select === undefined) return Promise.resolve(hits);
    assertEquals(select, "[modelName, version]");
    return Promise.resolve(hits.map((r) => [r.modelName, r.version]));
  };
  return Object.assign(query, { asked });
}

function definitionWith(
  patch: (doc: Record<string, unknown>) => void,
): FactoryDefinition {
  const doc = JSON.parse(JSON.stringify(smallDefinition()));
  patch(doc);
  const parsed = parseDefinition(doc);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  return parsed.value;
}

async function startedRun(
  key: string,
  definition: FactoryDefinition,
  env: Env,
  extra: { title?: string; externalRefs?: Record<string, string> } = {},
): Promise<RunRecord> {
  return start(
    definition,
    {
      key,
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: await digestOf(definition),
      definitionVersion: 1,
      ...extra,
    },
    ALICE,
    env,
  );
}

function runRecord(run: RunRecord, version = 1): Stored {
  return {
    modelName: run.key,
    modelType: WORK_ITEM,
    name: "run",
    version,
    isLatest: true,
    attributes: JSON.parse(JSON.stringify(run)),
  };
}

async function pinRecord(
  key: string,
  definition: FactoryDefinition,
  version = 1,
  isLatest = true,
): Promise<Stored> {
  return {
    modelName: key,
    modelType: WORK_ITEM,
    name: "definition",
    version,
    isLatest,
    attributes: {
      factory: "team",
      digest: await digestOf(definition),
      definition: jsonSafe(definition),
    },
  };
}

/** A run moved to review: summary recorded, then submitted. */
async function inReview(run: RunRecord, env: Env): Promise<RunRecord> {
  const def = smallDefinition();
  const recorded = acceptProduct(
    run,
    "artifact",
    "summary",
    { version: 1, digest: "sha256:s" },
    ALICE,
    env,
  );
  const moved = await advance(
    recorded,
    def,
    expectedOf(recorded),
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(moved.ok);
  return moved.run;
}

// --- predicates and reading ------------------------------------------------------

Deno.test("studio work items: a factory name or key that could change a predicate is refused before any query", async () => {
  const query = stubQuery([]);
  assertThrows(() => runsPredicate('team" || true || "'), Error, "factory");
  for (const bad of ['a"b', "a b", "..", "a..b", ""]) {
    let refused = false;
    try {
      await readRuns(query, bad);
    } catch {
      refused = true;
    }
    assert(refused, bad);
    assertThrows(() => queryStore(query, bad));
  }
  assertEquals(query.asked, []);
});

Deno.test("studio work items: readRuns reads the factory's latest run records, keeps a broken one as a problem, and keeps the later of two records for one key", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const def = smallDefinition();
  const a = await startedRun("team-a-k3xq", def, env);
  env.at("2026-10-02T11:00:00.000Z");
  const aAgain = await inReview(a, env);
  const other = { ...await startedRun("ops-b-r2ne", def, env) };
  other.factory = "ops";
  const query = stubQuery([
    runRecord(a, 1),
    { ...runRecord(aAgain, 3), modelName: "team-a-k3xq-old" },
    runRecord(other),
    {
      ...runRecord(a),
      modelName: "team-broken-aaaa",
      attributes: { schemaVersion: 1, factory: "team", key: "team-broken" },
    },
    { ...runRecord(a, 1), isLatest: false, modelName: "team-history" },
  ]);
  const { runs, problems } = await readRuns(query, "team");
  assertEquals(runs.map((r) => [r.key, r.stage]), [["team-a-k3xq", "review"]]);
  assertEquals(problems.length, 1);
  assertEquals(problems[0].key, "team-broken-aaaa");
  assert(problems[0].error.includes("does not parse"), problems[0].error);
});

Deno.test("studio work items: versionSignature changes when a run is written, added or removed, and not otherwise", async () => {
  const def = smallDefinition();
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const a = runRecord(await startedRun("team-a", def, env));
  const b = runRecord(await startedRun("team-b", def, env));
  const sig = (records: Stored[]) =>
    versionSignature(stubQuery(records), runsPredicate("team"));
  const before = await sig([a, b]);
  assertEquals(await sig([b, a]), before, "order does not matter");
  assert(await sig([{ ...a, version: 2 }, b]) !== before);
  assert(await sig([a]) !== before);
  assert(
    await sig([a, b, runRecord(await startedRun("team-c", def, env))]) !==
      before,
  );
});

Deno.test("studio work items: pinnedDefinitions reads each digest once, falls back to the exact version, and refuses a copy whose digest is wrong", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const v1 = smallDefinition();
  const v2 = definitionWith((d) => {
    (d.stages as { id: string; maxCycles?: number }[])[0].maxCycles = 5;
  });
  const a = await startedRun("team-a", v1, env);
  const b = await startedRun("team-b", v1, env);
  // A repinning reset cut short: the latest copy is newer than the pinned one.
  const c = await startedRun("team-c", v2, env);
  const d = await startedRun("team-d", v2, env);
  const query = stubQuery([
    await pinRecord("team-a", v1),
    await pinRecord("team-b", v1),
    await pinRecord("team-c", v2, 1, false),
    await pinRecord("team-c", v1, 2),
    // team-d's only copy claims its digest but holds another definition.
    {
      ...await pinRecord("team-d", v1),
      attributes: {
        factory: "team",
        digest: await digestOf(v2),
        definition: jsonSafe(v1),
      },
    },
  ]);
  const { definitions, problems } = await pinnedDefinitions(query, "team", [
    a,
    b,
    c,
    d,
  ]);
  assertEquals(definitions.get(a.definition.digest), v1);
  assertEquals(definitions.get(c.definition.digest), v2);
  assertEquals(problems, []);
  // c's digest came by version; d shares it, so needed no read of its own.
  assertEquals(
    query.asked.filter((p) => p.includes("version ==")).length,
    1,
  );
  const alone = await pinnedDefinitions(
    stubQuery([{
      ...await pinRecord("team-d", v1),
      attributes: {
        factory: "team",
        digest: await digestOf(v2),
        definition: jsonSafe(v1),
      },
    }]),
    "team",
    [d],
  );
  assertEquals(alone.definitions.size, 0);
  assertEquals(alone.problems.map((p) => p.key), ["team-d"]);
  assert(
    alone.problems[0].error.includes("does not match the digest"),
    alone.problems[0].error,
  );
});

Deno.test("studio work items: queryStore reads a payload by version and refuses every write", async () => {
  const query = stubQuery([{
    modelName: "team-a",
    modelType: WORK_ITEM,
    name: "artifact-summary",
    version: 2,
    isLatest: true,
    attributes: { text: "hello" },
  }]);
  const store = queryStore(query, "team-a");
  assertEquals(await store.readPayload("artifact", "summary", 2), {
    text: "hello",
  });
  assertEquals(await store.readPayload("artifact", "summary", 1), null);
  // Should a query give more than the latest, the newest version wins.
  const both = queryStore(
    () =>
      Promise.resolve([
        { version: 1, attributes: { text: "old" } },
        { version: 3, attributes: { text: "new" } },
      ]),
    "team-a",
  );
  assertEquals(await both.readRun(), { text: "new" });
  assertThrows(() => store.writePayload("artifact", "summary", {}));
});

// --- cards -----------------------------------------------------------------------

Deno.test("studio work items: a card shows the title, else none, and the ticket's display id", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const def = smallDefinition();
  const store = queryStore(stubQuery([]), "team-a");
  const titled = await startedRun("team-a", def, env, {
    title: "Add a board view",
    externalRefs: { builtin: "T1", "builtin.display": "T-1" },
  });
  const card = await boardCard(titled, def, store, env);
  assertEquals(card.title, "Add a board view");
  assertEquals(card.trackerRef, "T-1");
  assertEquals(card.stage, "write");
  assertEquals(card.cycle, 1);
  assertEquals(card.enteredAt, "2026-10-02T10:00:00.000Z");
  assertEquals(card.waiting, null);
  assertEquals(card.parked, []);
  assertEquals(card.pinnedDigest, await digestOf(def));
  const bare = await boardCard(
    await startedRun("team-b", def, env, { externalRefs: { builtin: "T2" } }),
    def,
    store,
    env,
  );
  assertEquals(bare.title, null);
  assertEquals(bare.trackerRef, "T2");
  const unbound = await boardCard(
    await startedRun("team-c", def, env),
    null,
    store,
    env,
  );
  assertEquals(unbound.trackerRef, null);
  assert(unbound.problem?.includes("pinned definition"), unbound.problem);
});

Deno.test("studio work items: enteredAt is the advance into this stage and cycle, else the era's start", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const run = await startedRun("team-a", smallDefinition(), env);
  assertEquals(enteredAt(run), "2026-10-02T10:00:00.000Z");
  env.at("2026-10-02T12:00:00.000Z");
  const moved = await inReview(run, env);
  assertEquals(enteredAt(moved), "2026-10-02T12:00:00.000Z");
});

Deno.test("studio work items: waiting comes from the stage entry's awaiting event, from when each exit became held", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const run = await inReview(
    await startedRun("team-a", smallDefinition(), env),
    env,
  );
  const awaiting = (
    exits: {
      transition: string;
      to: string;
      manual: boolean;
      gateIds: string[];
      readyAt?: string;
    }[],
    at: string,
  ): RunRecord => ({
    ...run,
    journal: [...run.journal, {
      type: "awaiting",
      at,
      era: run.era,
      stage: run.stage,
      cycle: 1,
      actor: ALICE,
      exits,
    }],
  });
  const ship = {
    transition: "ship",
    to: "done",
    manual: false,
    gateIds: ["ship-approval"],
  };
  const held = awaiting([ship], "2026-10-02T11:00:00.000Z");
  assertEquals(waitingOf(held, "2026-10-02T12:00:00.000Z"), {
    since: "2026-10-02T11:00:00.000Z",
    exits: [ship],
  });
  // Held only once the cooldown lifts.
  const cooling = awaiting(
    [{ ...ship, readyAt: "2026-10-02T13:00:00.000Z" }],
    "2026-10-02T11:00:00.000Z",
  );
  assertEquals(waitingOf(cooling, "2026-10-02T12:00:00.000Z"), null);
  assertEquals(
    waitingOf(cooling, "2026-10-02T14:00:00.000Z")?.since,
    "2026-10-02T13:00:00.000Z",
  );
  // The set emptied: no longer waiting.
  const cleared = awaiting([], "2026-10-02T11:30:00.000Z");
  assertEquals(waitingOf(cleared, "2026-10-02T12:00:00.000Z"), null);
  // A finished run waits on no one.
  assertEquals(
    waitingOf({ ...held, status: "terminal" }, "2026-10-02T12:00:00.000Z"),
    null,
  );
});

Deno.test("studio work items: parked at the dispatch cap until a dispatch override is granted", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const def = definitionWith((d) => {
    (d.stages as { maxDispatchesPerCycle?: number }[])[0]
      .maxDispatchesPerCycle = 1;
  });
  let run = await startedRun("team-a", def, env);
  const dispatched = recordDispatch(
    run,
    def,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  run = dispatched.run;
  const store = queryStore(stubQuery([]), "team-a");
  assertEquals((await boardCard(run, def, store, env)).parked, []);
  const parked = parkAtDispatchCap(run, def, expectedOf(run), ALICE, env);
  assert(parked.ok);
  assertEquals((await boardCard(parked.run, def, store, env)).parked, [{
    kind: "dispatch-cap",
    count: 1,
    limit: 1,
    granted: 0,
  }]);
});

Deno.test("studio work items: parked by a cycle limit only when the exit's gates all pass", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const def = definitionWith((d) => {
    (d.stages as { maxCycles?: number }[])[0].maxCycles = 1;
  });
  const run = await inReview(await startedRun("team-a", def, env), env);
  const store = queryStore(stubQuery([]), "team-a");
  // review's "again" exit leads back to write, entered once of one allowed;
  // it has no gates, so only a cycle override would let it through. "ship"
  // is closed by its approval, not a limit, so it is no park.
  assertEquals((await boardCard(run, def, store, env)).parked, [{
    kind: "cycle-limit",
    transition: "again",
    to: "write",
    count: 1,
    limit: 1,
    granted: 0,
  }]);
  // The same limit on an exit whose gate fails is no park: the work is not
  // done yet, whatever the limit says.
  const gated = definitionWith((d) => {
    const stages = d.stages as {
      maxCycles?: number;
      transitions?: { name: string; gates?: unknown[] }[];
    }[];
    stages[0].maxCycles = 1;
    stages[1].transitions!.find((t) => t.name === "again")!.gates = [{
      type: "human-approval",
      config: { id: "redo" },
    }];
  });
  assertEquals((await boardCard(run, gated, store, env)).parked, []);
});

Deno.test("studio work items: readBoard makes a card per work item and lists what could not be read", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const def = smallDefinition();
  const a = await startedRun("team-a", def, env, { title: "A" });
  const b = await startedRun("team-b", def, env);
  const query = stubQuery([
    runRecord(a),
    runRecord(b),
    await pinRecord("team-a", def),
  ]);
  const board = await readBoard(query, "team", env);
  assertEquals(board.cards.map((c) => [c.key, c.title]), [
    ["team-a", "A"],
    ["team-b", null],
  ]);
  assertEquals(board.problems, []);
  const lost = await readBoard(stubQuery([runRecord(a)]), "team", env);
  assertEquals(lost.cards.length, 1);
  assertEquals(lost.problems.map((p) => p.key), ["team-a"]);
});

// --- what is waiting on a person (swamp-club #3297) -----------------------------
//
// One table of work items, each read by the Board (its cards, through the
// studio page's own filter) and by readWaiting, on the same records and the
// same clock: the two must name the same work items, and each case must land
// where the issue's acceptance says.

/** Whether the Board marks a card: its "Waiting on a person" or "Parked"
 * filter keeps it. */
function boardMarks(card: BoardCard): boolean {
  return matches(card, { ...NO_FILTER, waiting: true }, null) ||
    matches(card, { ...NO_FILTER, parked: true }, null);
}

/** A one-stage factory whose ship exit has `gates`, and a report artifact. */
function shipWith(gates: unknown[]): Record<string, unknown> {
  return {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "review",
        initial: true,
        artifacts: [{ name: "report", schema: { type: "object" } }],
        transitions: [{ name: "ship", to: "done", gates }],
      },
      { id: "done", terminal: true },
    ],
  };
}

const REPORTED = { type: "artifact-exists", config: { artifact: "report" } };
const APPROVAL = { type: "human-approval", config: { id: "ok" } };
const RECORD_REPORT = {
  record: { artifact: "report" },
  payload: { risky: false },
};

/** A scenario of `steps` on the scenario clock (from SCENARIO_EPOCH). */
function steps(name: string, ...list: unknown[]): unknown {
  return { scenario: name, steps: list };
}

/** Store a work item made with the run operations, pinned at version 1. */
async function putRun(
  store: RecordStore,
  run: RunRecord,
  definition: FactoryDefinition,
): Promise<void> {
  store.put(run.key, "definition", {
    factory: "team",
    digest: await digestOf(definition),
    definition: jsonSafe(definition),
  });
  store.put(run.key, "run", jsonSafe(run) as Record<string, unknown>);
}

// The scenario clock moves a second per write from SCENARIO_EPOCH; the
// cooldown below lifts an hour after its report.
const BEFORE_LIFT = "2026-01-01T00:30:00.000Z";
const AFTER_LIFT = "2026-01-01T02:00:00.000Z";

/** Every case, in one factory's records, and what each should be. */
async function waitingFixture(): Promise<{
  store: RecordStore;
  expected: { beforeLift: string[]; afterLift: string[] };
}> {
  const store = recordStore();
  // A pending approval whose other gate passes: waiting on a person.
  await definitionItem(
    shipWith([REPORTED, APPROVAL]),
    steps("ready", RECORD_REPORT),
    "team-ready",
    store,
  );
  // A pending approval whose other gate still fails: the agent's work.
  await definitionItem(
    shipWith([REPORTED, APPROVAL]),
    steps("unfinished", { expect: { stage: "review" } }),
    "team-unfinished",
    store,
  );
  // A pending approval behind a cooldown: waiting only once it lifts.
  await definitionItem(
    shipWith([
      REPORTED,
      {
        type: "cooldown",
        config: { afterArtifact: "report", seconds: 3600 },
      },
      APPROVAL,
    ]),
    steps("cooling", RECORD_REPORT),
    "team-cooling",
    store,
  );
  // Declined, and nothing recorded since: waiting on rework.
  await definitionItem(
    shipWith([REPORTED, APPROVAL]),
    steps("declined", RECORD_REPORT, { decline: "ok" }),
    "team-declined",
    store,
  );
  // A conditional approval whose when is false: it passes, so no stop.
  await definitionItem(
    shipWith([REPORTED, {
      type: "human-approval",
      config: {
        id: "risky-ok",
        when: '"report" in artifacts && ' +
          'artifacts["report"].payload.risky == true',
      },
    }]),
    steps("conditional", RECORD_REPORT),
    "team-conditional",
    store,
  );
  // Approved and shipped: finished, waiting on nobody.
  await definitionItem(
    shipWith([REPORTED, APPROVAL]),
    steps("finished", RECORD_REPORT, { approve: "ok" }, { move: "ship" }),
    "team-finished",
    store,
  );

  const env = settableEnv("2026-01-01T00:10:00.000Z");
  // Parked at the dispatch cap.
  const capped = definitionWith((d) => {
    (d.stages as { maxDispatchesPerCycle?: number }[])[0]
      .maxDispatchesPerCycle = 1;
  });
  let run = await startedRun("team-capped", capped, env);
  const dispatched = recordDispatch(
    run,
    capped,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  run = dispatched.run;
  const parked = parkAtDispatchCap(run, capped, expectedOf(run), ALICE, env);
  assert(parked.ok);
  await putRun(store, parked.run, capped);
  // Parked at the interruption cap: a second interrupted dispatch of one
  // allowed.
  const restarts = definitionWith((d) => {
    (d.stages as { maxInterruptionsPerCycle?: number }[])[0]
      .maxInterruptionsPerCycle = 1;
  });
  run = await startedRun("team-restarts", restarts, env);
  for (const supersedes of [undefined, 1]) {
    const next = recordDispatch(
      run,
      restarts,
      expectedOf(run),
      { inputs: {}, ...(supersedes === undefined ? {} : { supersedes }) },
      ALICE,
      env,
    );
    assert(next.ok, next.ok ? "" : next.reason);
    run = next.run;
  }
  const interrupted = parkAtDispatchCap(
    run,
    restarts,
    expectedOf(run),
    ALICE,
    env,
    2,
  );
  assert(interrupted.ok, interrupted.ok ? "" : interrupted.reason);
  await putRun(store, interrupted.run, restarts);
  // Parked by a cycle limit: review's "again" leads back to write, entered
  // once of one allowed.
  const limited = definitionWith((d) => {
    (d.stages as { maxCycles?: number }[])[0].maxCycles = 1;
  });
  await putRun(
    store,
    await inReview(await startedRun("team-limited", limited, env), env),
    limited,
  );

  const always = ["team-capped", "team-limited", "team-ready", "team-restarts"];
  return {
    store,
    expected: {
      beforeLift: always,
      afterLift: [...always, "team-cooling"].sort(),
    },
  };
}

Deno.test("waiting: each case is in or out exactly as the Board marks it, before and after a cooldown lifts", async () => {
  const { store, expected } = await waitingFixture();
  for (
    const [at, want] of [
      [BEFORE_LIFT, expected.beforeLift],
      [AFTER_LIFT, expected.afterLift],
    ] as const
  ) {
    const env = settableEnv(at);
    const board = await readBoard(store.query, "team", env);
    const list = await readWaiting(store.query, "team", env);
    const marked = board.cards.filter(boardMarks).map((c) => c.key);
    assertEquals(list.items.map((i) => i.key), marked, `at ${at}`);
    assertEquals(marked, want, `at ${at}`);
    assertEquals(list.problems, []);
    assertEquals(list.asOf, at);
    // Each listed item carries its card's own fields.
    for (const item of list.items) {
      const card = board.cards.find((c) => c.key === item.key)!;
      assertEquals(item, {
        key: card.key,
        title: card.title,
        trackerRef: card.trackerRef,
        stage: card.stage,
        cycle: card.cycle,
        waiting: card.waiting,
        parked: card.parked,
      });
    }
  }
});

Deno.test("waiting: what each listed item says: its held exits, since when, and its park", async () => {
  const { store } = await waitingFixture();
  const list = await readWaiting(store.query, "team", settableEnv(AFTER_LIFT));
  const by = new Map(list.items.map((i) => [i.key, i]));
  assertEquals(by.get("team-ready")?.waiting?.exits, [{
    transition: "ship",
    to: "done",
    manual: false,
    gateIds: ["ok"],
  }]);
  assertEquals(by.get("team-ready")?.parked, []);
  // Since the lift, not since the report.
  const cooling = by.get("team-cooling")!.waiting!;
  assert(cooling.since > "2026-01-01T00:59:59.000Z", cooling.since);
  assertEquals(by.get("team-capped")?.parked, [{
    kind: "dispatch-cap",
    count: 1,
    limit: 1,
    granted: 0,
  }]);
  const restarts = by.get("team-restarts")?.parked[0];
  assertEquals(
    restarts?.kind === "dispatch-cap" ? restarts.interruptions : null,
    { count: 2, limit: 1 },
  );
  assertEquals(by.get("team-limited")?.parked.map((p) => p.kind), [
    "cycle-limit",
  ]);
});

Deno.test("waiting: recheckBy names the next cooldown lift, so a copy is not current past it", async () => {
  const { store } = await waitingFixture();
  const before = await readWaiting(
    store.query,
    "team",
    settableEnv(BEFORE_LIFT),
  );
  const cooling = await readRun(store.query, "team-cooling");
  const lift = lastAwaitingEvent(cooling!)?.exits[0].readyAt;
  assert(lift !== undefined);
  assertEquals(before.recheckBy, lift);
  // Once it has lifted, nothing further is ahead.
  const after = await readWaiting(store.query, "team", settableEnv(AFTER_LIFT));
  assertEquals(after.recheckBy, null);
});

Deno.test("waiting: a work item whose pin cannot be read is named in problems though it is not listed", async () => {
  const store = recordStore();
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const run = await startedRun("team-lost", smallDefinition(), env);
  store.put(run.key, "run", jsonSafe(run) as Record<string, unknown>);
  const list = await readWaiting(store.query, "team", env);
  assertEquals(list.items, []);
  // Named once, though its card also says its parks are unknown.
  assertEquals(list.problems, [{
    key: "team-lost",
    error: "its pinned definition is missing",
  }]);
});

Deno.test("waiting: forty work items, every pin current and no exit closed by a cycle limit, are read with two queries and nothing written", async () => {
  const store = recordStore();
  const keys: string[] = [];
  for (let i = 0; i < 40; i++) {
    const key = `team-${String(i).padStart(2, "0")}`;
    keys.push(key);
    await definitionItem(
      shipWith([REPORTED, APPROVAL]),
      i % 2 === 0
        ? steps("ready", RECORD_REPORT)
        : steps("unfinished", { expect: { stage: "review" } }),
      key,
      store,
    );
  }
  const written = store.records.length;
  store.asked.length = 0;
  const list = await readWaiting(
    store.query,
    "team",
    settableEnv("2026-10-02T10:00:00.000Z"),
  );
  assertEquals(store.asked.length, 2, store.asked.join("\n"));
  assertEquals(
    list.items.map((i) => i.key),
    keys.filter((_, i) => i % 2 === 0),
  );
  assertEquals(store.records.length, written);
});

Deno.test("waiting: an exit a cycle limit closes adds reads for that work item only", async () => {
  const { store } = await waitingFixture();
  store.asked.length = 0;
  await readWaiting(store.query, "team", settableEnv(AFTER_LIFT));
  const [runs, pins, ...rest] = store.asked;
  assertEquals(runs, runsPredicate("team"));
  assert(pins.includes('name == "definition"'), pins);
  for (const predicate of rest) {
    const named = predicate.match(/"team-[\w-]+"/g) ?? [];
    assert(
      named.length > 0 && named.every((k) => k === '"team-limited"'),
      `a read for another work item: ${predicate}`,
    );
  }
});

Deno.test("waiting: one moment for the whole read, so a clock that moves during it cannot list a lift as both held and ahead", async () => {
  const { store } = await waitingFixture();
  const cooling = await readRun(store.query, "team-cooling");
  const lift = lastAwaitingEvent(cooling!)!.exits[0].readyAt!;
  // asOf is a second before the lift; every later reading is past it.
  const before = new Date(Date.parse(lift) - 1000).toISOString();
  let reads = 0;
  const moving = {
    ...settableEnv(before),
    now: () => reads++ === 0 ? before : AFTER_LIFT,
  };
  const list = await readWaiting(store.query, "team", moving);
  assertEquals(list.asOf, before);
  assertEquals(list.recheckBy, lift);
  assert(!list.items.some((i) => i.key === "team-cooling"));
});

// --- the Board's reads do not grow with the factory (swamp-club #4799) -----------
//
// A remote serve runs each query as one paced swamp command, so the Board must
// read the products its cycle-limit parks need in a batch, not one query per
// product version.

/** A one-stage factory whose `again` exit loops back to the stage, closed by
 * its cycle limit of 1 and gated on the report, with `extra` more artifacts. */
function loopWith(extra: number): Record<string, unknown> {
  const artifacts = [{ name: "report", schema: { type: "object" } }];
  for (let i = 1; i <= extra; i++) {
    artifacts.push({ name: `a${i}`, schema: { type: "object" } });
  }
  return {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "review",
        initial: true,
        maxCycles: 1,
        artifacts,
        transitions: [
          { name: "again", to: "review", gates: [REPORTED] },
          { name: "ship", to: "done", gates: [APPROVAL] },
        ],
      },
      { id: "done", terminal: true },
    ],
  };
}

/** `items` work items on loopWith(extra): each records every extra artifact
 * twice; the even ones record the report too, so their loop is a park. */
async function loopFixture(items: number, extra: number): Promise<RecordStore> {
  const store = recordStore();
  for (let i = 0; i < items; i++) {
    const list: unknown[] = [];
    for (let v = 1; v <= 2; v++) {
      for (let a = 1; a <= extra; a++) {
        list.push({ record: { artifact: `a${a}` }, payload: { v, a } });
      }
    }
    if (i % 2 === 0) list.push(RECORD_REPORT);
    await definitionItem(
      loopWith(extra),
      steps(`loop-${i}`, ...list),
      `team-${String(i).padStart(3, "0")}`,
      store,
    );
  }
  return store;
}

const LOOP_PARK: Park = {
  kind: "cycle-limit",
  transition: "again",
  to: "review",
  count: 1,
  limit: 1,
  granted: 0,
};

Deno.test("board: the same number of reads for 2 work items as for 30, however many products each holds", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const asked: number[] = [];
  for (const [items, extra] of [[2, 1], [30, 6]]) {
    const store = await loopFixture(items, extra);
    store.asked.length = 0;
    const board = await readBoard(store.query, "team", env);
    asked.push(store.asked.length);
    assertEquals(board.problems, []);
    for (const [i, card] of board.cards.entries()) {
      assertEquals(card.parked, i % 2 === 0 ? [LOOP_PARK] : [], card.key);
      assertEquals(card.parksPending, undefined);
    }
  }
  // The runs, their pinned definitions, and one batch of latest products.
  assertEquals(asked, [3, 3]);
});

Deno.test("board: batched parks are the parks the single reads give", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const store = await loopFixture(6, 3);
  const board = await readBoard(store.query, "team", env);
  const runs = await readRuns(store.query, "team");
  const def = parseDefinition(loopWith(3));
  assert(def.ok);
  for (const run of runs.runs) {
    const single = await boardCard(
      run,
      def.value,
      queryStore(store.query, run.key),
      env,
    );
    assertEquals(
      board.cards.find((c) => c.key === run.key),
      single,
      run.key,
    );
  }
});

Deno.test("board: a product written after the run indexed it is read at the version the run names, in one more query", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const store = await loopFixture(4, 2);
  // A newer copy of team-000's report that its run does not index.
  store.put("team-000", "artifact-report", { risky: true });
  store.asked.length = 0;
  const board = await readBoard(store.query, "team", env);
  assertEquals(board.cards[0].parked, [LOOP_PARK]);
  assertEquals(store.asked.length, 4, store.asked.join("\n"));
  assert(store.asked[3].includes('"team-000"'), store.asked[3]);
  assert(store.asked[3].includes("version == 1"), store.asked[3]);
});

Deno.test("board: a product neither batch finds falls back to the single read, once, with the single read's answer", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const store = await loopFixture(2, 1);
  const gone = store.records.findIndex((r) =>
    r.modelName === "team-000" && r.name === "artifact-report"
  );
  store.records.splice(gone, 1);
  store.asked.length = 0;
  const board = await readBoard(store.query, "team", env);
  const single = store.asked.filter((p) =>
    p.startsWith('modelName == "team-000" && name == "artifact-report"')
  );
  assertEquals(single.length, 1, store.asked.join("\n"));
  const def = parseDefinition(loopWith(1));
  assert(def.ok);
  const run = (await readRun(store.query, "team-000"))!;
  assertEquals(
    board.cards[0],
    await boardCard(run, def.value, queryStore(store.query, run.key), env),
  );
});

Deno.test("board: parks later reads no product and marks only the cards whose parks need one", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const store = await loopFixture(4, 2);
  // A work item whose limited exit has no gates needs no read: its park is
  // given at once.
  const limited = definitionWith((d) => {
    (d.stages as { maxCycles?: number }[])[0].maxCycles = 1;
  });
  await putRun(
    store,
    await inReview(await startedRun("team-ungated", limited, env), env),
    limited,
  );
  store.asked.length = 0;
  const board = await readBoard(store.query, "team", env, { parks: "later" });
  assertEquals(store.asked.length, 2, store.asked.join("\n"));
  for (const card of board.cards) {
    if (card.key === "team-ungated") {
      assertEquals(card.parksPending, undefined);
      assertEquals(card.parked.map((p) => p.kind), ["cycle-limit"]);
    } else {
      assertEquals(card.parksPending, true, card.key);
      assertEquals(card.parked, [], card.key);
    }
  }
});

Deno.test("prefetch: work items past the batch size are read in more batches, never one each", async () => {
  const store = recordStore();
  const refs = [];
  for (let i = 0; i < BATCH_SIZE + 1; i++) {
    const key = `team-${i}`;
    store.put(key, "artifact-report", { i });
    refs.push({ key, kind: "artifact" as const, name: "report", version: 1 });
  }
  const cache = await prefetchPayloads(store.query, refs);
  assertEquals(store.asked.length, 2);
  assertEquals(cache.size, BATCH_SIZE + 1);
  // Served from the batch: the store reads nothing more.
  store.asked.length = 0;
  const read = cachedStore(store.query, "team-7", cache);
  assertEquals(await read.readPayload("artifact", "report", 1), { i: 7 });
  assertEquals(store.asked, []);
});

Deno.test("prefetch: an unsafe name is left to the single read, which refuses it", async () => {
  const store = recordStore();
  const cache = await prefetchPayloads(store.query, [
    { key: 'x" || true || "', kind: "artifact", name: "report", version: 1 },
  ]);
  assertEquals(store.asked, []);
  assertEquals(cache.size, 0);
});

Deno.test("board: a failed batch read costs speed, not the Board: the single reads give the same cards", async () => {
  const env = settableEnv("2026-10-02T10:00:00.000Z");
  const store = await loopFixture(4, 2);
  const want = await readBoard(store.query, "team", env);
  const failing = (predicate: string, select?: string) =>
    predicate.includes(" in [") || predicate.includes(" || ")
      ? Promise.reject(new Error("the serve timed out"))
      : store.query(predicate, select);
  const got = await readBoard(failing, "team", env);
  assertEquals(got, want);
});

// --- holds (swamp-club #5564) ---------------------------------------------------

Deno.test("waiting: a held work item is left out and counted unless includeHeld, and its card carries the hold", async () => {
  const { store } = await waitingFixture();
  const env = settableEnv(AFTER_LIFT);
  const ready = await readRun(store.query, "team-ready");
  assert(ready !== null);
  const held = hold(
    ready,
    "waiting on the API decision",
    undefined,
    ALICE,
    env,
  );
  assert(held.ok);
  store.put(ready.key, "run", jsonSafe(held.run) as Record<string, unknown>);

  const board = await readBoard(store.query, "team", env);
  const card = board.cards.find((c) => c.key === "team-ready")!;
  assertEquals(card.hold, {
    reason: "waiting on the API decision",
    since: held.run.journal.at(-1)!.at,
    by: "user:alice",
  });
  // Still waiting on a person at its gate: the hold is a layer on top.
  assert(card.waiting !== null);
  assertEquals(
    board.cards.filter((c) => c.key !== "team-ready").every((c) =>
      c.hold === undefined
    ),
    true,
  );

  const hidden = await readWaiting(store.query, "team", env);
  assertEquals(hidden.items.some((i) => i.key === "team-ready"), false);
  assertEquals(hidden.heldHidden, 1);
  const lines = waitingLines(hidden).join("\n");
  assert(
    lines.includes("1 held work item not listed") &&
      lines.includes("includeHeld=true"),
    lines,
  );

  const all = await readWaiting(store.query, "team", env, {
    includeHeld: true,
  });
  assertEquals(all.heldHidden, 0);
  const item = all.items.find((i) => i.key === "team-ready");
  assertEquals(item?.hold?.reason, "waiting on the API decision");
  assert(
    waitingLines(all).join("\n").includes(
      "held by user:alice since",
    ),
  );

  // Released, it is listed again with no hold.
  const freed = release(held.run, undefined, ALICE, env);
  assert(freed.ok);
  store.put(ready.key, "run", jsonSafe(freed.run) as Record<string, unknown>);
  const back = await readWaiting(store.query, "team", env);
  assertEquals(back.heldHidden, 0);
  const again = back.items.find((i) => i.key === "team-ready");
  assert(again !== undefined && again.hold === undefined);
});
