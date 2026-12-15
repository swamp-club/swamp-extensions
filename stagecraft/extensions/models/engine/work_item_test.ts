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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { model } from "./work_item.ts";
import {
  type FakeSwamp,
  fakeSwamp,
  parseExample,
} from "../_lib/engine/fake_swamp.ts";
import { type Env, systemEnv } from "../_lib/engine/run_ops.ts";
import type { RunRecord } from "../_lib/engine/run_record.ts";
import { digestOf } from "../_lib/engine/canonical.ts";
import { contextStore, loadRun } from "../_lib/engine/run_store.ts";
import {
  advanceMethod,
  decide,
  describeStatus,
  dispatch,
  logWrite,
  type MethodContextLike,
  recordProductMethod,
  retargetMethod,
  startedWorkItems,
  startWorkItem,
  summary,
  WORK_ITEM_TYPE,
} from "../_lib/engine/work_item_ops.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  parseDefinition,
} from "../_lib/engine/definition_schema.ts";
import { computeMetrics } from "../_lib/engine/metrics.ts";

function parseDefinitionOrThrow(raw: unknown) {
  const parsed = parseDefinition(raw);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  return parsed.value;
}

const BUILD = new URL(
  "../../../.claude/skills/stagecraft/references/examples/build-swamp-extension.yaml",
  import.meta.url,
);
const ITEM = "build-swamp-extension-abcdefgh";
const SHA = "c5aaad329c9ceb4edc0504a98ff5d6e5528ac8fd";

/** The build-swamp-extension example's definition block. */
async function buildDefinition(): Promise<Record<string, unknown>> {
  return parseExample(await Deno.readTextFile(BUILD)).definition;
}

type MethodName = keyof typeof model.methods;

/** Call a method the way the CLI does: raw inputs through its own schema. */
async function call(
  swamp: FakeSwamp,
  name: MethodName,
  raw: Record<string, unknown> = {},
  instance = ITEM,
) {
  const method = model.methods[name];
  const args = method.arguments.parse(raw);
  const execute = method.execute as (
    args: unknown,
    context: MethodContextLike,
  ) => Promise<unknown>;
  return await execute(args, swamp.context(instance));
}

/** The expectation status reports, as CLI strings. */
async function expected(swamp: FakeSwamp): Promise<Record<string, string>> {
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  return {
    expectedStage: view.expected.expectedStage,
    expectedCycle: String(view.expected.expectedCycle),
    expectedEra: view.expected.expectedEra,
  };
}

async function runOf(swamp: FakeSwamp): Promise<RunRecord> {
  const run = await loadRun(contextStore(swamp.context(ITEM)));
  assert(run !== null);
  return run;
}

async function started(remote = false): Promise<FakeSwamp> {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), { remote });
  await call(swamp, "start", { factory: "team" });
  return swamp;
}

// --- start and the pinned factory definition ------------------------------------

Deno.test("start: pins the factory's definition and starts at its initial stage", async () => {
  const swamp = await started();
  const run = await runOf(swamp);
  assertEquals(run.key, ITEM);
  assertEquals(run.stage, "plan");
  assertEquals(run.definition.version, 1);
  assertEquals(run.factory, "team");
  const first = run.journal[0];
  assert(first.type === "started");
  assertEquals(first.factory, "team");
  const pinned = swamp.resources.get(ITEM)?.get("definition")?.[0];
  assertEquals(pinned?.factory, "team");
  assertEquals(pinned?.digest, run.definition.digest);
  assertEquals(run.journal[0].actor, {
    principal: "user:alice",
    source: "platform",
  });
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(summary.startsWith(`started '${ITEM}' at stage 'plan'`), summary);
  assert(
    summary.includes("(factory 'team'; "),
    summary,
  );
});

Deno.test("start: the pinned copy, as stored, has the digest the run records, so it is checked before any upgrade", async () => {
  // checkPinned digests the stored form before upgrading it (#3194). That
  // holds only if parsing changes nothing the digest sees: no default, no
  // transform. A stored record is JSON, so read it back as JSON.
  const swamp = await started();
  const run = await runOf(swamp);
  const pinned = swamp.resources.get(ITEM)?.get("definition")?.[0];
  const stored = JSON.parse(JSON.stringify(pinned)) as {
    definition: unknown;
  };
  assertEquals(await digestOf(stored.definition), run.definition.digest);
  // And the factory's file as written digests the same: what was written is
  // what is pinned.
  assertEquals(await digestOf(await buildDefinition()), run.definition.digest);
});

Deno.test("start: records the work's title when given, and none when not", async () => {
  const untitled = await runOf(await started());
  assertEquals(untitled.title, undefined);
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await call(swamp, "start", { factory: "team", title: "Add a board view" });
  assertEquals((await runOf(swamp)).title, "Add a board view");
});

Deno.test("status: the title goes beside the key, since a key no longer says what the work is", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await call(swamp, "start", { factory: "team", title: "Add a board view" });
  await call(swamp, "status");
  const text = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    text.startsWith(`${ITEM} (Add a board view): active at stage 'plan'`),
    text,
  );
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.title, "Add a board view");
  // Untitled, the key stands alone.
  const untitled = await started();
  await call(untitled, "status");
  assert(
    String(untitled.logs.at(-1)?.props?.summary).startsWith(
      `${ITEM}: active at stage 'plan'`,
    ),
  );
});

Deno.test("start: refuses an empty title, and writes nothing", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await assertRejects(() =>
    call(swamp, "start", { factory: "team", title: "" })
  );
  assertEquals(swamp.resources.get(ITEM), undefined);
});

// --- the tracker binding -------------------------------------------------------

Deno.test("start: pins the tracker the factory is bound to", async () => {
  const swamp = await started();
  assertEquals((await runOf(swamp)).tracker, {
    instance: "board",
    kind: "builtin",
  });
  const [line] = String(swamp.logs.at(-1)?.props?.summary).split("\n");
  assert(line.endsWith("; tracker 'board')"), line);
});

Deno.test("start: refuses a factory bound to a tracker of another kind, and writes nothing", async () => {
  const swamp = fakeSwamp();
  swamp.definitions.set("board", {
    globalArguments: {},
    type: "@swamp/stagecraft/linear",
  });
  swamp.factory("team", await buildDefinition());
  await assertRejects(
    () => call(swamp, "start", { factory: "team" }),
    Error,
    "its tracker 'board' is a @swamp/stagecraft/linear",
  );
  assertEquals(swamp.versionsWritten(ITEM), 0);
});

/** A work item on a builtin ticket, and a way to set board's cursor for it. */
async function onTicket() {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await call(swamp, "start", {
    factory: "team",
    externalRefs: JSON.stringify({ builtin: "cue-work-abcd" }),
  });
  const cursorAt = async (
    journalVersion: number,
    statusFailed?: { status: string; detail: string },
  ) => {
    await swamp.context("board").writeResource?.("cursor", `cursor-${ITEM}`, {
      workItem: ITEM,
      issue: "cue-work-abcd",
      journalVersion,
      status: null,
      ...(statusFailed === undefined ? {} : { statusFailed }),
      at: "2026-09-30T00:00:00.000Z",
    });
  };
  const statusText = async () => {
    await call(swamp, "status");
    return String(swamp.logs.at(-1)?.props?.summary);
  };
  return { swamp, cursorAt, statusText };
}

Deno.test("status: a ticket never published is behind by the whole journal", async () => {
  const { swamp, statusText } = await onTicket();
  const length = (await runOf(swamp)).journal.length;
  assert(
    (await statusText()).includes(
      `  tracker 'board' behind by ${length} event(s): run publish on it`,
    ),
  );
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.tracker, {
    instance: "board",
    kind: "builtin",
    ticket: true,
    journalLength: length,
    delivered: 0,
    behind: length,
  });
});

Deno.test("status: the lag is the journal past the cursor, and nothing once published", async () => {
  const { swamp, cursorAt, statusText } = await onTicket();
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: JSON.stringify({
      summary: "Add list",
      steps: [{ description: "Add list", files: ["x.ts"] }],
      testingStrategy: "Unit tests",
      versionBump: { needed: true, reason: "New method" },
    }),
    ...await expected(swamp),
  });
  const length = (await runOf(swamp)).journal.length;
  await cursorAt(length - 1);
  assert(
    (await statusText()).includes("  tracker 'board' behind by 1 event(s)"),
  );
  await cursorAt(length);
  assert(!(await statusText()).includes("tracker"));
});

Deno.test("status: a status move publish could not make is shown until a publish makes it", async () => {
  const { swamp, cursorAt, statusText } = await onTicket();
  const length = (await runOf(swamp)).journal.length;
  const failed = {
    status: "in_progress",
    detail: "status key 'in_progress' is not in the statuses global " +
      "argument of tracker 'board' (mapped: open); add it there",
  };
  await cursorAt(length, failed);
  const text = await statusText();
  assert(!text.includes("behind by"), text);
  assert(
    text.includes(
      "  tracker 'board' could not move the ticket to 'in_progress': " +
        `${failed.detail}; fix it, then run publish on it`,
    ),
    text,
  );
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.tracker.statusFailed, failed);

  await cursorAt(length);
  assert(!(await statusText()).includes("tracker"));
});

Deno.test("status: a work item with no ticket on its tracker is never behind", async () => {
  const swamp = await started();
  await call(swamp, "status");
  assert(!String(swamp.logs.at(-1)?.props?.summary).includes("tracker"));
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.tracker.ticket, false);
  assertEquals(view.tracker.behind, 0);
});

Deno.test("status: an unreadable cursor says the lag is unknown, and status still answers", async () => {
  const { swamp, statusText } = await onTicket();
  await swamp.context("board").writeResource?.("cursor", `cursor-${ITEM}`, {
    journalVersion: "three",
  });
  const text = await statusText();
  assert(text.startsWith(`${ITEM}: active at stage 'plan'`), text);
  assert(
    text.includes("  tracker 'board' lag unknown: reading tracker 'board'"),
  );
});

Deno.test("start: reads a factory in the remote-worker shape too", async () => {
  // A remote worker has no repo checkout and receives the factory's model
  // definition as a plain object with _globalArguments.
  const swamp = await started(true);
  assertEquals((await runOf(swamp)).stage, "plan");
  const local = await started();
  assertEquals(
    (await runOf(swamp)).definition.digest,
    (await runOf(local)).definition.digest,
  );
});

Deno.test("start: a second start, a missing factory, or an invalid definition is refused and writes nothing", async () => {
  const swamp = await started();
  await assertRejects(
    () => call(swamp, "start", { factory: "team" }),
    Error,
    "has already started",
  );

  const fresh = fakeSwamp();
  await assertRejects(
    () => call(fresh, "start", { factory: "team" }),
    Error,
    "no factory named 'team'",
  );
  const broken = await buildDefinition();
  // A name of its own is refused: the factory names its definition (#2816).
  broken.name = "team";
  fresh.factory("team", broken);
  await assertRejects(
    () => call(fresh, "start", { factory: "team" }),
    Error,
    "is not a valid definition",
  );
  assertEquals(fresh.versionsWritten(ITEM), 0);
});

Deno.test("start: a factory with no definition yet is refused, saying where to write one", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", undefined);
  await assertRejects(
    () => call(swamp, "start", { factory: "team" }),
    Error,
    "factory 'team' has no definition: write one under " +
      "globalArguments.definition",
  );
  assertEquals(swamp.versionsWritten(ITEM), 0);
});

async function factoryOnly(): Promise<FakeSwamp> {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  return swamp;
}

Deno.test("start: externalRefs as an object (--input-file) or a JSON string (--input) (#2640)", async () => {
  const refs = { builtin: "cue-fix-typo-r2ne", "builtin.display": "cue-fix" };
  for (const externalRefs of [refs, JSON.stringify(refs)]) {
    const swamp = await factoryOnly();
    await call(swamp, "start", { factory: "team", externalRefs });
    assertEquals((await runOf(swamp)).externalRefs, refs);
  }
});

Deno.test("start: refuses externalRefs whose tickets are only on another kind of tracker than the factory's, and writes nothing", async () => {
  const swamp = await factoryOnly();
  await assertRejects(
    () =>
      call(swamp, "start", {
        factory: "team",
        externalRefs: JSON.stringify({ "swamp-club": "2631" }),
      }),
    Error,
    `work item '${ITEM}' names a ticket on swamp-club, but factory 'team' is ` +
      "bound to tracker 'board' (builtin): start it with externalRefs.builtin",
  );
  assertEquals(swamp.versionsWritten(ITEM), 0);
});

Deno.test("start: takes refs that include the bound kind's ticket, and keys that are not a tracker kind", async () => {
  for (
    const refs of [
      { builtin: "cue-fix-typo-r2ne", linear: "7d2b8c4e" },
      { other: "X1" },
      { "linear.display": "ABC-1" },
    ] as Record<string, string>[]
  ) {
    const swamp = await factoryOnly();
    await call(swamp, "start", {
      factory: "team",
      externalRefs: JSON.stringify(refs),
    });
    assertEquals((await runOf(swamp)).externalRefs, refs);
  }
});

Deno.test("start: externalRefs that are not a JSON object of strings are refused and write nothing", async () => {
  for (
    const [externalRefs, message] of [
      ["{not json", "externalRefs is not valid JSON"],
      ['["ABC-1"]', "externalRefs must be a JSON object"],
      ['{"linear":1}', "externalRefs values must be strings; not: linear"],
    ]
  ) {
    const swamp = await factoryOnly();
    await assertRejects(
      () => call(swamp, "start", { factory: "team", externalRefs }),
      Error,
      message,
    );
    assertEquals(swamp.versionsWritten(ITEM), 0);
  }
});

Deno.test("pinning: editing the factory does not change a running work item; reset with repin adopts the edit", async () => {
  const swamp = await started();
  const before = (await runOf(swamp)).definition.digest;
  const edited = await buildDefinition();
  edited.description = "edited after start";
  swamp.factory("team", edited);

  await call(swamp, "reset", { confirm: "reset", ...await expected(swamp) });
  assertEquals(
    (await runOf(swamp)).definition.digest,
    before,
    "reset keeps the pinned definition",
  );

  await call(swamp, "reset", {
    confirm: "reset",
    repin: "true",
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  assert(run.definition.digest !== before);
  assertEquals(run.definition.version, 2);
  assertEquals(run.factory, "team", "a repin keeps the factory");
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.definition.digest, run.definition.digest);
  const last = run.journal.at(-1);
  assert(
    last?.type === "reset" && last.repinned?.version === 2,
    "the reset event records the repin",
  );
});

Deno.test("reset: needs confirm=reset", async () => {
  const swamp = await started();
  await assertRejects(
    async () =>
      call(swamp, "reset", { confirm: "yes", ...await expected(swamp) }),
    Error,
    "confirm=reset",
  );
});

// --- writes ------------------------------------------------------------------

Deno.test("record_artifact: a rejected payload is kept as feedback, then the call fails", async () => {
  const swamp = await started();
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan",
        payload: JSON.stringify({ summary: "s" }),
        ...await expected(swamp),
      }),
    Error,
    "rejected and kept as retry feedback",
  );
  const run = await runOf(swamp);
  assertEquals(run.validations.artifacts.plan.rejected, { summary: "s" });
  await call(swamp, "status");
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes("  rejected artifact 'plan' (stage 'plan' cycle 1): "),
    summary,
  );
});

Deno.test("writes: a stale expectation is refused and writes nothing", async () => {
  const swamp = await started();
  const before = swamp.versionsWritten(ITEM);
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan",
        payload: "{}",
        ...await expected(swamp),
        expectedCycle: "2",
      }),
    Error,
    "stale:",
  );
  assertEquals(swamp.versionsWritten(ITEM), before);
});

Deno.test("dispatch: reports the packet, and the dispatch cap refuses a third", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  const logged = swamp.logs.at(-1)?.props;
  assertEquals(logged?.dispatchId, 1);
  assert(String(logged?.summary).includes("Plan the change."));
  // Short by default: the packet on one line.
  assert(
    String(logged?.summary).includes('\npacket: {"stage":"plan","cycle":1,'),
    String(logged?.summary),
  );
  await call(swamp, "dispatch", { ...await expected(swamp), detail: "full" });
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      'packet: {\n  "stage": "plan"',
    ),
    String(swamp.logs.at(-1)?.props?.summary),
  );
  await assertRejects(
    async () => call(swamp, "dispatch", await expected(swamp)),
    Error,
    "runaway loop suspected",
  );
  await call(swamp, "grant_override", {
    kind: "dispatch",
    ...await expected(swamp),
  });
  await call(swamp, "dispatch", await expected(swamp));
  await assertRejects(
    () => call(swamp, "record_usage", { dispatchId: "3", inputTokens: "100" }),
    Error,
    "totalTokens",
  );
  await call(swamp, "record_usage", {
    dispatchId: "3",
    totalTokens: "65155",
    toolUses: "4",
    durationMs: "90000",
  });
  assertEquals((await runOf(swamp)).dispatches[2].usage, {
    totalTokens: 65155,
    toolUses: 4,
    durationMs: 90000,
    attested: true,
  });
});

async function atPlanReview(): Promise<FakeSwamp> {
  const swamp = await started();
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: JSON.stringify({
      summary: "Add a list method",
      steps: [{ description: "d", files: ["a.ts"] }],
      testingStrategy: "t",
      versionBump: { needed: false, reason: "r" },
    }),
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  return swamp;
}

Deno.test("dispatch: a dispatch stage records the subagent prompts it prints", async () => {
  const swamp = await atPlanReview();
  // resultDir is given: the model's default makes a temp directory, which
  // the unit tests have no permission for. It must exist; nothing is
  // written there by dispatch itself.
  await assertRejects(
    async () =>
      call(swamp, "dispatch", {
        resultDir: "/no/such/dir",
        ...await expected(swamp),
      }),
    Error,
    "is not an existing directory",
  );
  const dir = fromFileUrl(new URL(".", import.meta.url)).replace(/\/$/, "");
  await call(swamp, "dispatch", {
    resultDir: dir,
    ...await expected(swamp),
  });
  const logged = swamp.logs.at(-1)?.props;
  const summary = String(logged?.summary);
  const recorded = (await runOf(swamp)).dispatches[0];
  assertEquals(recorded.subagentPrompts?.length, 1);
  const [sent] = recorded.subagentPrompts ?? [];
  assertEquals(logged?.subagentPrompts, recorded.subagentPrompts);
  assert(sent.prompt.startsWith(recorded.prompt ?? "-"), sent.prompt);
  assert(summary.includes(sent.prompt), summary);
  assertEquals(sent.resultPaths, {
    "plan-review": `${dir}/${ITEM}-d1-1-plan-review.json`,
  });
  // The rendered prompt is printed once, inside the subagent prompt.
  assertEquals(summary.split("Try to refute this plan:").length, 2, summary);
  // The status follows the last prompt, so sending the prompts as they are
  // never sends it.
  const statusAt = summary.indexOf(`\n${ITEM}: active at stage 'plan-review'`);
  assert(statusAt > summary.lastIndexOf("--- end subagent 1 prompt ---"));
});

// --- a key with no work item (swamp-club #4922, #4359) -------------------------

Deno.test("no work item: writes, status and summary under an unknown key say where they looked, list similar keys and never suggest start", async () => {
  const swamp = await started();
  await call(swamp, "start", { factory: "team" }, "cue-15-cue-board");
  // swamp keeps a definition for each instance a method ran under.
  for (const name of [ITEM, "cue-15-cue-board"]) {
    swamp.definitions.set(name, { globalArguments: {}, type: WORK_ITEM_TYPE });
  }
  const expectation = await expected(swamp);
  const attempts: [MethodName, Record<string, unknown>][] = [
    ["status", {}],
    ["summary", {}],
    ["record_artifact", { name: "plan", payload: "{}", ...expectation }],
    ["advance", { transition: "submit", ...expectation }],
  ];
  for (const [method, raw] of attempts) {
    const error = await assertRejects(
      () => call(swamp, method, raw, "cue-15"),
      Error,
    );
    assertEquals(
      error.message,
      "no work item 'cue-15' in this repository. It may be in another " +
        "one: run the command from that repository, or pass --repo-dir " +
        "<path>. Work items here with a similar key: cue-15-cue-board.",
      method,
    );
    assert(!/\bstart\b/.test(error.message), error.message);
  }
  assertEquals(swamp.versionsWritten("cue-15"), 0, "nothing written");
  // A typo one edit away is found too.
  const typo = await assertRejects(
    () => call(swamp, "status", {}, `${ITEM.slice(0, -1)}x`),
    Error,
  );
  assert(typo.message.endsWith(`similar key: ${ITEM}.`), typo.message);
});

Deno.test("no work item: a key a tracker has claimed and not started says so, and names the start command claim printed", async () => {
  const swamp = await started();
  swamp.definitions.set("board", { globalArguments: {}, type: "other" });
  await swamp.context("board").writeResource?.("ticket", "ticket-cue-7", {
    tracker: "builtin",
    issue: "cue-7",
    display: "cue-7",
    key: "cue-7",
    factory: "team",
    claimedAt: "2026-11-19T00:00:00.000Z",
    previous: [],
  });
  const error = await assertRejects(
    () => call(swamp, "status", {}, "cue-7"),
    Error,
  );
  assertEquals(
    error.message,
    "work item 'cue-7' has not started: it is claimed as 'cue-7' by " +
      "tracker 'board' (ticket cue-7); run the start command claim " +
      "printed, or claim the ticket again to print it",
  );
});

Deno.test("no work item: nothing similar, or a query that fails, leaves the list out", async () => {
  const swamp = await started();
  const plain = "no work item 'zzz-1' in this repository. It may be in " +
    "another one: run the command from that repository, or pass " +
    "--repo-dir <path>.";
  await assertRejects(() => call(swamp, "status", {}, "zzz-1"), Error, plain);
  const ctx = swamp.context("zzz-1");
  ctx.queryData = () => Promise.reject(new Error("query down"));
  const error = await assertRejects(
    () => describeStatus(ctx, systemEnv),
    Error,
  );
  assertEquals(error.message, plain);
});

Deno.test("started work items: this repository's work items whose latest run names them, from one query that asks for the latest", async () => {
  const predicates: string[] = [];
  const run = (modelName: string, modelId: string, key = modelName) => ({
    modelName,
    modelId,
    name: "run",
    version: 3,
    content: { key },
  });
  const ids: Record<string, { id?: string; type: string }> = {
    "cue-1": { id: "id-1", type: WORK_ITEM_TYPE },
    "cue-2": { id: "id-2", type: WORK_ITEM_TYPE },
    "cue-3": { id: "id-3", type: WORK_ITEM_TYPE },
    "cue-4": { id: "id-4", type: "@acme/other" },
    "cue-6": { type: WORK_ITEM_TYPE },
  };
  const keys = await startedWorkItems({
    queryData: (predicate) => {
      predicates.push(predicate);
      return Promise.resolve([
        run("cue-1", "id-1"),
        // Another repository sharing the datastore: same name, other id.
        run("cue-2", "id-of-another-repo"),
        // Data swamp attributes to a name from an earlier definition.
        run("cue-3", "id-3", "cue-30"),
        // This repository has the name under another type.
        run("cue-4", "id-4"),
        // No definition here at all.
        run("cue-5", "id-5"),
        // A remote worker's definition carries no id: kept.
        { ...run("cue-6", "id-6"), content: JSON.stringify({ key: "cue-6" }) },
        run("cue-1", "id-1"),
      ]);
    },
    definitionRepository: {
      findByNameGlobal: (name) => {
        const found = ids[name];
        return Promise.resolve(
          found === undefined ? null : {
            definition: found.id === undefined ? {} : { id: found.id },
            type: found.type,
          },
        );
      },
    },
  });
  assertEquals(keys.sort(), ["cue-1", "cue-6"]);
  assertEquals(predicates, [
    `modelType == "${WORK_ITEM_TYPE}" && specName == "run" && ` +
    'name == "run" && isLatest == true',
  ]);
});

// --- what a write prints ----------------------------------------------------------

/** A write's log: its own line, then exactly what status prints next. */
async function assertEndsWithStatus(swamp: FakeSwamp, line: string) {
  const written = swamp.logs.at(-1)?.props;
  const summary = String(written?.summary);
  await call(swamp, "status");
  const read = swamp.logs.at(-1)?.props;
  assert(summary.startsWith(line), summary);
  assert(summary.endsWith(`\n${String(read?.summary)}`), summary);
  assertEquals(written?.status, read?.status);
}

Deno.test("writes: with detail=full each write ends with the status status prints", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await call(swamp, "start", { factory: "team", detail: "full" });
  await assertEndsWithStatus(swamp, `started '${ITEM}' at stage 'plan'`);
  await call(swamp, "dispatch", { ...await expected(swamp), detail: "full" });
  await assertEndsWithStatus(swamp, "dispatch 1 for stage 'plan' cycle 1");
  await call(swamp, "record_usage", {
    dispatchId: "1",
    totalTokens: "10",
    detail: "full",
  });
  await assertEndsWithStatus(swamp, "recorded usage for dispatch 1");
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: JSON.stringify({
      summary: "Add a list method",
      steps: [{ description: "d", files: ["a.ts"] }],
      testingStrategy: "t",
      versionBump: { needed: false, reason: "r" },
    }),
    ...await expected(swamp),
    detail: "full",
  });
  await assertEndsWithStatus(swamp, "recorded artifact 'plan' version 1");
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "  exit submit -> plan-review: ready",
    ),
  );
  await call(swamp, "grant_override", {
    kind: "dispatch",
    ...await expected(swamp),
    detail: "full",
  });
  await assertEndsWithStatus(swamp, "granted dispatch override 1");
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
    detail: "full",
  });
  await assertEndsWithStatus(
    swamp,
    "took 'submit' to stage 'plan-review' cycle 1",
  );
  await call(swamp, "reset", {
    confirm: "reset",
    ...await expected(swamp),
    detail: "full",
  });
  await assertEndsWithStatus(swamp, "reset: new era ");
});

Deno.test("writes: a status that cannot be read after a committed write is reported, not thrown", async () => {
  const swamp = await atPlanReview();
  const ctx = swamp.context(ITEM);
  const store = {
    ...contextStore(ctx),
    readPayload: () => Promise.reject(new Error("store down")),
  };
  const run = await runOf(swamp);
  const pinned = {
    factory: "team",
    digest: run.definition.digest,
    definition: await buildDefinition(),
  } as Parameters<typeof logWrite>[3]["pinned"];
  await logWrite(
    ctx,
    "took 'x'",
    { a: 1 },
    { store, run, pinned },
    systemEnv,
    undefined,
  );
  const props = swamp.logs.at(-1)?.props;
  assertEquals(
    props?.summary,
    "took 'x'\nstatus could not be read after this write: store down; " +
      "run status",
  );
  assertEquals(props?.a, 1);
});

Deno.test("dispatch: without resultDir a dispatch stage gets a new directory; other stages none", async () => {
  const made: string[] = [];
  const removed: string[] = [];
  const makeDir = {
    make: () => {
      made.push("/tmp/stagecraft-x");
      return Promise.resolve("/tmp/stagecraft-x");
    },
    remove: (dir: string) => {
      removed.push(dir);
      return Promise.resolve();
    },
    exists: (dir: string) => Promise.resolve(dir === "/mine"),
  };
  const plan = await started();
  await dispatch(
    plan.context(ITEM),
    await expectedArgs(plan),
    systemEnv,
    makeDir,
  );
  assertEquals(made, [], "an interactive stage has no result files");
  assertEquals((await runOf(plan)).dispatches[0].subagentPrompts, undefined);

  const review = await atPlanReview();
  await dispatch(
    review.context(ITEM),
    await expectedArgs(review),
    systemEnv,
    makeDir,
  );
  assertEquals(made.length, 1);
  assertEquals(
    (await runOf(review)).dispatches[0].subagentPrompts?.[0].resultPaths,
    { "plan-review": `/tmp/stagecraft-x/${ITEM}-d1-1-plan-review.json` },
  );
  assertEquals(removed, []);

  // A refused dispatch removes the directory it made, and only that one.
  const stale = { ...await expectedArgs(review), expectedCycle: 9 };
  await assertRejects(
    () =>
      dispatch(
        review.context(ITEM),
        stale,
        systemEnv,
        makeDir,
      ),
    Error,
    "stale:",
  );
  assertEquals(removed, ["/tmp/stagecraft-x"]);
  await assertRejects(
    () =>
      dispatch(
        review.context(ITEM),
        { ...stale, resultDir: "/mine" },
        systemEnv,
        makeDir,
      ),
    Error,
    "stale:",
  );
  assertEquals(removed, ["/tmp/stagecraft-x"], "a given resultDir is kept");

  // A store failure records nothing either, so the made directory goes too.
  const failing = review.context(ITEM);
  failing.writeResource = () => Promise.reject(new Error("store down"));
  removed.length = 0;
  await assertRejects(
    async () =>
      dispatch(failing, await expectedArgs(review), systemEnv, makeDir),
    Error,
    "store down",
  );
  assertEquals(removed, ["/tmp/stagecraft-x"]);
});

Deno.test("dispatch: a dispatch refused at the cap journals the park once, until a dispatch override is granted", async () => {
  const removed: string[] = [];
  const makeDir = {
    make: () => Promise.resolve("/tmp/stagecraft-x"),
    remove: (dir: string) => {
      removed.push(dir);
      return Promise.resolve();
    },
    exists: () => Promise.resolve(false),
  };
  const swamp = await atPlanReview();
  const ctx = () => swamp.context(ITEM);
  await dispatch(ctx(), await expectedArgs(swamp), systemEnv, makeDir);
  await dispatch(ctx(), await expectedArgs(swamp), systemEnv, makeDir);
  assertEquals(removed, []);
  const refuse = async () =>
    await assertRejects(
      async () =>
        dispatch(ctx(), await expectedArgs(swamp), systemEnv, makeDir),
      Error,
      "runaway loop suspected: stage 'plan-review' cycle 1 has had 2 " +
        "dispatch(es), its limit is 2; a person must grant a dispatch " +
        "override to dispatch again",
    );
  await refuse();
  assertEquals(removed, ["/tmp/stagecraft-x"]);
  const parked = (await runOf(swamp)).journal.at(-1);
  assert(parked?.type === "awaiting");
  assertEquals(parked.dispatchOverride, { count: 2, limit: 2, granted: 0 });
  const metrics = swamp.resources.get(ITEM)?.get("metrics")?.at(-1) as {
    eras: { waits: { kind: string; until: string | null }[] }[];
  };
  assertEquals(
    metrics.eras[0].waits.map((w) => [w.kind, w.until]),
    [["dispatch-override", null]],
  );
  await call(swamp, "status");
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "  parked at the dispatch cap: waiting on a person to grant a " +
        "dispatch override",
    ),
  );

  // Refused again: parked already, so nothing is written.
  const before = swamp.versionsWritten(ITEM);
  await refuse();
  assertEquals(swamp.versionsWritten(ITEM), before);

  await call(swamp, "grant_override", {
    kind: "dispatch",
    ...await expected(swamp),
  });
  const cleared = (await runOf(swamp)).journal.slice(-2);
  assertEquals(cleared.map((e) => e.type), ["override", "awaiting"]);
  assert(cleared[1].type === "awaiting");
  assertEquals(cleared[1].dispatchOverride, undefined);
  await call(swamp, "status");
  assert(
    !String(swamp.logs.at(-1)?.props?.summary).includes("parked at"),
  );
});

Deno.test("dispatch: a park that cannot be written is reported after the cap's refusal", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "dispatch", await expected(swamp));
  const failing = swamp.context(ITEM);
  failing.writeResource = () => Promise.reject(new Error("store down"));
  const error = await assertRejects(
    async () => dispatch(failing, await expectedArgs(swamp), systemEnv),
    Error,
  );
  assert(error.message.startsWith("runaway loop suspected"), error.message);
  assert(
    error.message.endsWith(
      "\n(the park could not be journaled: store down)",
    ),
    error.message,
  );
});

Deno.test("dispatch: a relative resultDir is refused, since each reader would resolve it differently", async () => {
  const swamp = await atPlanReview();
  await assertRejects(
    async () =>
      call(swamp, "dispatch", {
        resultDir: "scratch",
        ...await expected(swamp),
      }),
    Error,
    "must be an absolute path",
  );
  assertEquals((await runOf(swamp)).dispatches, []);
});

async function expectedArgs(swamp: FakeSwamp) {
  const e = await expected(swamp);
  return {
    expectedStage: e.expectedStage,
    expectedCycle: Number(e.expectedCycle),
    expectedEra: e.expectedEra,
  };
}

Deno.test("status: a read method that logs where the work item is and what is ready", async () => {
  const swamp = await started();
  await call(swamp, "status");
  assertEquals(model.methods.status.kind, "read");
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(summary.includes(`${ITEM}: active at stage 'plan' cycle 1`), summary);
  assert(
    summary.includes(
      "exit submit -> plan-review: not ready: artifact-exists: artifact 'plan' has not been recorded",
    ),
    summary,
  );
  assert(
    summary.includes("  work: interactive; dispatches this cycle 0 of 2"),
    summary,
  );
});

Deno.test("status: names each exit's human gates, global exits included, and the evidence a person records", async () => {
  const swamp = await started();
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: JSON.stringify({
      summary: "s",
      steps: [{ description: "d", files: ["a.ts"] }],
      testingStrategy: "t",
      versionBump: { needed: false, reason: "r" },
    }),
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });

  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(
    Object.fromEntries(
      view.exits.map((e) => [e.name, [e.humanGates, e.humanGatesNotRequired]]),
    ),
    {
      approve: [["plan-approval"], []],
      rework: [[], []],
      revise: [[], []],
      abandon: [["abandon-confirmation"], []],
    },
  );

  await call(swamp, "status");
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes("exit approve -> implement [human: plan-approval]: "),
    summary,
  );
  assert(
    summary.includes(
      "exit revise -> plan (manual): not ready: evidence-recorded: evidence 'plan-feedback' has not been recorded",
    ),
    summary,
  );
  assert(summary.includes("\n  a person records: plan-feedback"), summary);
  assertEquals(view.personRecords, ["plan-feedback"]);
  assert(
    summary.includes(
      "exit abandon -> abandoned (global) [human: abandon-confirmation]: ",
    ),
    summary,
  );

  // A conditional approval is required only while its when is true; one whose
  // when cannot be evaluated counts as required, so the driver stops and asks.
  const conditional = fakeSwamp();
  conditional.factory("team", {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "review",
        initial: true,
        artifacts: [{ name: "plan", schema: { type: "object" } }],
        transitions: ["now", "later", "broken"].map((name) => ({
          name,
          to: "done",
          gates: [{
            type: "human-approval",
            config: {
              id: name,
              when: name === "now"
                ? "true"
                : name === "later"
                ? "false"
                : 'artifacts["plan"].payload.risky',
            },
          }],
        })),
      },
      { id: "done", terminal: true },
    ],
  });
  await call(conditional, "start", { factory: "team" }, "conditional-a");
  const gates = await describeStatus(
    conditional.context("conditional-a"),
    systemEnv,
  );
  assertEquals(
    Object.fromEntries(
      gates.exits.map((e) => [e.name, [e.humanGates, e.humanGatesNotRequired]]),
    ),
    {
      now: [["now"], []],
      later: [[], ["later"]],
      broken: [["broken"], []],
    },
  );
  await call(conditional, "status", {}, "conditional-a");
  const lines = String(conditional.logs.at(-1)?.props?.summary);
  assert(lines.includes("exit now -> done [human: now]: not ready"), lines);
  assert(
    lines.includes(
      "exit later -> done [approval not required now: later]: ready",
    ),
    lines,
  );
  assert(
    lines.includes(
      "exit broken -> done [human: broken]: not ready: human-approval: when: could not evaluate",
    ),
    lines,
  );
});

// --- a whole run through the methods ------------------------------------------

Deno.test("build-swamp-extension: start to release through the methods, with CLI string inputs", async () => {
  const swamp = await started();
  const record = async (
    kind: "artifact" | "evidence",
    name: string,
    payload: Record<string, unknown>,
  ) =>
    call(swamp, kind === "artifact" ? "record_artifact" : "record_evidence", {
      name,
      payload: JSON.stringify(payload),
      ...await expected(swamp),
    });
  const go = async (transition: string) =>
    call(swamp, "advance", { transition, ...await expected(swamp) });
  const approve = async (gateId: string) =>
    call(swamp, "approve", { gateId, ...await expected(swamp) });

  await record("artifact", "plan", {
    summary: "Add list",
    steps: [{ description: "Add list", files: ["x.ts"] }],
    testingStrategy: "Unit tests",
    versionBump: { needed: true, reason: "New method" },
  });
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
  await record("evidence", "quality", {
    commit: SHA,
    status: "passed",
    allPassed: true,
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

  const run = await runOf(swamp);
  assertEquals(run.stage, "done");
  assertEquals(run.status, "terminal");
  await call(swamp, "status");
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "terminal at stage 'done'",
    ),
  );
});

Deno.test("work item: the model's literal type is WORK_ITEM_TYPE", () => {
  assertEquals(model.type, WORK_ITEM_TYPE);
});

Deno.test("status: a run naming no pinned definition version fails clearly", async () => {
  const swamp = await started();
  const runs = swamp.resources.get(ITEM)?.get("run");
  assert(runs !== undefined);
  const latest = structuredClone(runs.at(-1)) as {
    definition: Record<string, unknown>;
  };
  delete latest.definition.version;
  runs.push(latest);
  await assertRejects(
    () => call(swamp, "status"),
    Error,
    "the run names no pinned definition version",
  );
});

Deno.test("build-swamp-extension: plan to done through the work-item operations, with CLI string inputs, retargeted on the way", async () => {
  // This calls the operations the methods wrap, with the methods' own
  // argument schemas and a clock the test moves.
  const item = "build-swamp-extension-abcdefgh";
  let ms = Date.UTC(2026, 8, 28, 12, 0, 0);
  const env: Env = {
    now: () => new Date(ms += 1000).toISOString(),
    newEra: () => "era-1",
  };
  const swamp = fakeSwamp();
  swamp.factory(
    "team",
    parseExample(
      await Deno.readTextFile(
        new URL(
          "../../../.claude/skills/stagecraft/references/examples/build-swamp-extension.yaml",
          import.meta.url,
        ),
      ),
    ).definition,
  );
  const ctx = () => swamp.context(item);
  const { methods } = model;
  const expectation = async () => {
    const view = await describeStatus(ctx(), env);
    return {
      expectedStage: view.expected.expectedStage,
      expectedCycle: String(view.expected.expectedCycle),
      expectedEra: view.expected.expectedEra,
    };
  };
  const record = async (
    kind: "artifact" | "evidence",
    name: string,
    payload: Record<string, unknown>,
  ) =>
    recordProductMethod(
      ctx(),
      kind,
      (kind === "artifact" ? methods.record_artifact : methods.record_evidence)
        .arguments.parse({
          name,
          payload: JSON.stringify(payload),
          ...await expectation(),
        }),
      env,
    );
  const go = async (transition: string) =>
    advanceMethod(
      ctx(),
      methods.advance.arguments.parse({
        transition,
        ...await expectation(),
      }),
      env,
    );
  const approve = async (gateId: string) =>
    decide(
      ctx(),
      "approve",
      methods.approve.arguments.parse({ gateId, ...await expectation() }),
      env,
    );

  await startWorkItem(
    ctx(),
    methods.start.arguments.parse({
      factory: "team",
      externalRefs: JSON.stringify({ builtin: "ext-add-list-r2ne" }),
    }),
    env,
  );
  await record("artifact", "plan", {
    summary: "Add list",
    steps: [{ description: "Add list", files: ["x.ts"] }],
    testingStrategy: "Unit tests",
    versionBump: { needed: true, reason: "New method" },
  });
  await go("submit");
  await record("artifact", "plan-review", { findings: [] });
  await approve("plan-approval");
  await go("approve");

  // Retarget mid-lifecycle (a duplicate's work moving to its primary): the
  // refs and the journal change, and nothing a gate or a cycle reads does.
  const before = await loadRun(contextStore(ctx()));
  assert(before !== null);
  const exitsBefore = (await describeStatus(ctx(), env)).exits;
  await retargetMethod(
    ctx(),
    methods.retarget.arguments.parse({
      externalRefs: '{"builtin": "ext-list-k3xq"}',
      reason: "ext-add-list-r2ne duplicates ext-list-k3xq",
      onBehalfOf: "seth",
      ...await expectation(),
    }),
    env,
  );
  const after = await loadRun(contextStore(ctx()));
  assert(after !== null);
  assertEquals(after.externalRefs, { builtin: "ext-list-k3xq" });
  for (
    const field of [
      "stage",
      "status",
      "era",
      "entries",
      "products",
      "approvals",
      "dispatches",
      "overrides",
    ] as const
  ) {
    assertEquals(after[field], before[field], field);
  }
  assertEquals((await describeStatus(ctx(), env)).exits, exitsBefore);
  const moved = after.journal.at(-1);
  assert(moved?.type === "retargeted");
  assertEquals(moved.from, { builtin: "ext-add-list-r2ne" });
  assertEquals(moved.reason, "ext-add-list-r2ne duplicates ext-list-k3xq");
  assertEquals(moved.actor.asserted, "seth");
  assertEquals([moved.stage, moved.cycle], ["implement", 1]);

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
  await record("evidence", "quality", {
    commit: SHA,
    status: "passed",
    allPassed: true,
  });
  await go("passed");
  await record("artifact", "code-review", { findings: [] });
  await approve("release-approval");
  await go("accept");
  await record("evidence", "release", {
    via: "registry-push",
    commit: SHA,
    url: "https://registry.example.com/extensions/@me/thing",
    version: "2026.09.28.1",
  });
  await go("released");

  const run = await loadRun(contextStore(ctx()));
  assert(run !== null);
  assertEquals(run.stage, "done");
  assertEquals(run.status, "terminal");
  assertEquals(run.externalRefs, { builtin: "ext-list-k3xq" });
  await summary(ctx(), env);
  const markdown = String(swamp.logs.at(-1)?.props?.summary);
  for (
    const expected of [
      "- **Tracker:** builtin ext-list-k3xq",
      "- **Previously:** builtin ext-add-list-r2ne",
    ]
  ) {
    assert(markdown.includes(expected), `missing ${expected}\n${markdown}`);
  }
});

Deno.test("build-and-deploy: one later build carried by two work items, recorded and approved on each, and the summary names the approver", async () => {
  // Two merges land in a row; the first does not build until the second, a
  // fix, lands. One build of the later commit carries both, and each work
  // item records it and needs its own approval.
  let ms = Date.UTC(2026, 11, 7, 12, 0, 0);
  const env: Env = {
    now: () => new Date(ms += 1000).toISOString(),
    newEra: () => "era-1",
  };
  const swamp = fakeSwamp();
  swamp.factory(
    "deploys",
    parseExample(
      await Deno.readTextFile(
        new URL(
          "../../../.claude/skills/stagecraft/references/examples/build-and-deploy.yaml",
          import.meta.url,
        ),
      ),
    ).definition,
  );
  const { methods } = model;
  const broken = "1".repeat(40);
  const fix = "2".repeat(40);
  const build = "3".repeat(40);
  const image = {
    commit: build,
    reference: "registry.example.com/app@sha256:abcd",
    builtFrom: "descendant",
    carries: [broken, fix],
  };

  const drive = (item: string) => {
    const ctx = (principal?: string) => swamp.context(item, principal);
    const expectation = async () => {
      const view = await describeStatus(ctx(), env);
      return {
        expectedStage: view.expected.expectedStage,
        expectedCycle: String(view.expected.expectedCycle),
        expectedEra: view.expected.expectedEra,
      };
    };
    return {
      ctx,
      start: async () =>
        await startWorkItem(
          ctx(),
          methods.start.arguments.parse({ factory: "deploys" }),
          env,
        ),
      record: async (
        kind: "artifact" | "evidence",
        name: string,
        payload: Record<string, unknown>,
      ) =>
        await recordProductMethod(
          ctx(),
          kind,
          (kind === "artifact"
            ? methods.record_artifact
            : methods.record_evidence)
            .arguments.parse({
              name,
              payload: JSON.stringify(payload),
              ...await expectation(),
            }),
          env,
        ),
      go: async (transition: string) =>
        await advanceMethod(
          ctx(),
          methods.advance.arguments.parse({
            transition,
            ...await expectation(),
          }),
          env,
        ),
      approve: async (gateId: string, principal: string) =>
        await decide(
          ctx(principal),
          "approve",
          methods.approve.arguments.parse({
            gateId,
            note: `build ${build.slice(0, 7)} contains the merge`,
            ...await expectation(),
          }),
          env,
        ),
    };
  };

  for (const [item, mergeCommit] of [["deploy-a", broken], ["deploy-b", fix]]) {
    const w = drive(item);
    await w.start();
    await w.record("evidence", "merge", {
      pullRequest: `https://example.com/pulls/${item}`,
      mergeCommit,
    });
    await w.go("merged");
    await w.record("artifact", "image", image);
    await assertRejects(
      () => w.go("packaged"),
      Error,
      "awaiting approval 'descendant-build'",
    );
    await w.approve("descendant-build", "user:dana");
    await w.go("packaged");
    await w.record("evidence", "deploy-result", {
      commit: build,
      environment: "production",
      status: "healthy",
    });
    await w.go("deployed");

    const run = await loadRun(contextStore(w.ctx()));
    assert(run !== null);
    assertEquals(run.stage, "done", item);
    const approval = run.journal.find((e) => e.type === "approval");
    assert(approval?.type === "approval", item);
    assertEquals(approval.gateId, "descendant-build");
    assertEquals(approval.actor.principal, "user:dana");
    await summary(w.ctx(), env);
    const markdown = String(swamp.logs.at(-1)?.props?.summary);
    const line = markdown.split("\n").find((l) =>
      l.includes("approved 'descendant-build'")
    );
    assert(
      line !== undefined && line.includes("user:dana") &&
        line.includes(`build ${build.slice(0, 7)} contains the merge`),
      `${item}: no approver line\n${markdown}`,
    );
  }
});

/** The yaml block of REFERENCE.md's "A land that was rebased or squashed". */
async function landCheckStage(): Promise<Record<string, unknown>> {
  const text = await Deno.readTextFile(
    new URL("../../../REFERENCE.md", import.meta.url),
  );
  const section = text.split("\n### A land that was rebased or squashed\n")[1];
  assert(section !== undefined, "REFERENCE.md has no land-check section");
  const block = section.split("\n```yaml\n")[1]?.split("\n```\n")[0];
  assert(block !== undefined, "the land-check section has no yaml block");
  return parseExample(`definition:\n${block.replace(/^/gm, "  ")}`, null)
    .definition;
}

Deno.test("REFERENCE land-check recipe: equal lists release, differing or reordered lists wait on a person, and no record yet is not yet", async () => {
  const swamp = fakeSwamp();
  swamp.factory(
    "lands",
    {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      description: "REFERENCE.md's land check on a one-stage release.",
      stages: [
        {
          id: "release",
          initial: true,
          description: "Land the reviewed commit and record the land check.",
          work: { mode: "interactive" },
          ...await landCheckStage(),
        },
        { id: "done", terminal: true },
      ],
    },
  );
  const { methods } = model;
  const reviewed = "1".repeat(40);
  const preLand = "2".repeat(40);
  const landed = "3".repeat(40);
  const changes = [
    `a.txt 100644 ${"a".repeat(40)}`,
    `b.txt 100644 ${"b".repeat(40)}`,
    `main.txt 000000 ${"0".repeat(40)}`,
  ];

  const drive = (item: string) => {
    const ctx = (principal?: string) => swamp.context(item, principal);
    const expectation = async () => {
      const view = await describeStatus(ctx(), systemEnv);
      return {
        expectedStage: view.expected.expectedStage,
        expectedCycle: String(view.expected.expectedCycle),
        expectedEra: view.expected.expectedEra,
      };
    };
    return {
      ctx,
      start: async () =>
        await startWorkItem(
          ctx(),
          methods.start.arguments.parse({ factory: "lands" }),
          systemEnv,
        ),
      check: async (landedChanges: string[]) =>
        await recordProductMethod(
          ctx(),
          "evidence",
          methods.record_evidence.arguments.parse({
            name: "land-check",
            payload: JSON.stringify({
              reviewed,
              preLand,
              landed,
              reviewedChanges: changes,
              landedChanges,
            }),
            ...await expectation(),
          }),
          systemEnv,
        ),
      go: async () =>
        await advanceMethod(
          ctx(),
          methods.advance.arguments.parse({
            transition: "released",
            ...await expectation(),
          }),
          systemEnv,
        ),
      approve: async () =>
        await decide(
          ctx("user:dana"),
          "approve",
          methods.approve.arguments.parse({
            gateId: "land-differs",
            note: "main also changed b.txt; the landed blob holds both",
            ...await expectation(),
          }),
          systemEnv,
        ),
    };
  };
  const stageOf = async (item: string) =>
    (await loadRun(contextStore(drive(item).ctx())))?.stage;

  // The same changes landed: no person is asked.
  const same = drive("land-same");
  await same.start();
  // No land check yet reads as not yet: the approval's guarded when does not
  // fail to evaluate.
  const notYet = await assertRejects(() => same.go(), Error, "land-check");
  assert(!notYet.message.includes("when:"), notYet.message);
  await same.check([...changes]);
  await same.go();
  assertEquals(await stageOf("land-same"), "done");

  // One blob differs, or the same entries come in another order: a person
  // decides.
  const differing = [
    changes[0],
    `b.txt 100644 ${"c".repeat(40)}`,
    changes[2],
  ];
  for (
    const [item, landedChanges] of [
      ["land-differs", differing],
      ["land-reordered", [changes[1], changes[0], changes[2]]],
    ] as const
  ) {
    const w = drive(item);
    await w.start();
    await w.check([...landedChanges]);
    await assertRejects(
      () => w.go(),
      Error,
      "awaiting approval 'land-differs'",
    );
    await w.approve();
    await w.go();
    assertEquals(await stageOf(item), "done", item);
  }
});

Deno.test("retarget: refused on a finished work item, and needs a reason and new refs", async () => {
  const swamp = await started();
  const refs = '{"linear": "b"}';
  await assertRejects(
    async () =>
      await call(swamp, "retarget", {
        externalRefs: "{}",
        reason: "moved",
        ...await expected(swamp),
      }),
    Error,
    "at least one",
  );
  await assertRejects(
    async () =>
      await call(swamp, "retarget", {
        externalRefs: refs,
        ...await expected(swamp),
      }),
  );
  await assertRejects(
    async () =>
      await call(swamp, "retarget", {
        externalRefs: refs,
        reason: "moved",
        ...await expected(swamp),
        expectedCycle: "9",
      }),
    Error,
    "stale",
  );
  await call(swamp, "approve", {
    gateId: "abandon-confirmation",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "abandon",
    ...await expected(swamp),
  });
  await assertRejects(
    async () =>
      await call(swamp, "retarget", {
        externalRefs: refs,
        reason: "moved",
        ...await expected(swamp),
      }),
    Error,
    "finished",
  );
  assertEquals((await runOf(swamp)).externalRefs, {});
});

// --- the dispatch lifecycle (swamp-club #3144) ---------------------------------

Deno.test("dispatch lifecycle: a restarted driver finds its dead dispatch, supersedes it and resumes from its checkpoint", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  await call(swamp, "record_checkpoint", {
    dispatchId: "1",
    payload: JSON.stringify({ session: "s-1", step: 4 }),
  });
  const checkpoints = swamp.resources.get(ITEM)?.get("checkpoint-d1");
  assertEquals(checkpoints?.length, 1);

  // The scan: open dispatches under the driver's id.
  await call(swamp, "open_dispatches", { driverId: "w1" });
  const listed = swamp.logs.at(-1)?.props;
  assertEquals(listed?.open, [
    {
      id: 1,
      at: (await runOf(swamp)).dispatches[0].at,
      driverId: "w1",
      mode: "interactive",
      checkpointVersion: 1,
    },
  ]);
  const writes = swamp.versionsWritten(ITEM);
  await call(swamp, "open_dispatches", { driverId: "w2" });
  assert(
    String(swamp.logs.at(-1)?.props?.summary).startsWith(
      "no open dispatches for driver 'w2'",
    ),
  );
  assertEquals(swamp.versionsWritten(ITEM), writes);

  await call(swamp, "dispatch", {
    driverId: "w1",
    supersedes: "1",
    ...await expected(swamp),
  });
  const packet = swamp.logs.at(-1)?.props?.packet as {
    dispatchId: number;
    resume: { fromDispatch: number; version: number } | null;
  };
  assertEquals(packet.dispatchId, 2);
  assertEquals(packet.resume?.fromDispatch, 1);
  assertEquals(packet.resume?.version, 1);
  const run = await runOf(swamp);
  assertEquals(run.dispatches[0].outcome?.value, "interrupted");
  assertEquals(run.dispatches[0].outcome?.supersededBy, 2);

  // A late checkpoint from the dead work is refused.
  await assertRejects(
    () =>
      call(swamp, "record_checkpoint", {
        dispatchId: "1",
        payload: JSON.stringify({ step: 5 }),
      }),
    Error,
    "dispatch 1 is closed (interrupted)",
  );
  await call(swamp, "record_outcome", {
    dispatchId: "2",
    outcome: "succeeded",
  });
  await assertRejects(
    () => call(swamp, "record_outcome", { dispatchId: "2", outcome: "failed" }),
    Error,
    "already has an outcome (succeeded)",
  );
  await call(swamp, "status");
  const status = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    status.includes("dispatches this cycle 1 of 2; interruptions 1 of 3"),
    status,
  );
});

Deno.test("dispatch lifecycle: past maxInterruptionsPerCycle a superseding dispatch closes its target and parks", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  for (const id of ["1", "2", "3"]) {
    await call(swamp, "dispatch", {
      driverId: "w1",
      supersedes: id,
      ...await expected(swamp),
    });
  }
  await assertRejects(
    async () =>
      call(swamp, "dispatch", {
        driverId: "w1",
        supersedes: "4",
        ...await expected(swamp),
      }),
    Error,
    "restart loop suspected: stage 'plan' cycle 1 has had 4 interrupted",
  );
  const run = await runOf(swamp);
  assertEquals(run.dispatches[3].outcome?.value, "interrupted");
  const parked = run.journal.at(-1);
  assert(parked?.type === "awaiting");
  assertEquals(parked.dispatchOverride?.interruptions, { count: 4, limit: 3 });
  // The scan no longer finds it, so a driver cannot loop on it.
  await call(swamp, "open_dispatches", { driverId: "w1" });
  assertEquals(swamp.logs.at(-1)?.props?.open, []);
  await call(swamp, "status");
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "parked at the interruption cap",
    ),
  );
  await call(swamp, "grant_override", {
    kind: "dispatch",
    ...await expected(swamp),
  });
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
});

// --- a work item pinned before a format change (#3190) ---------------------------

const CALL_STAGES_V1 = new URL(
  "../../../testdata/definition-versions/v1/call-stages.yaml",
  import.meta.url,
);

Deno.test("dispatch: a work item pinned at schemaVersion 1 dispatches, records and advances after the upgrade, sending what v1 sent", async () => {
  const v1 = parseExample(await Deno.readTextFile(CALL_STAGES_V1)).definition;
  assertEquals(v1.schemaVersion, 1);
  const swamp = fakeSwamp();
  swamp.factory("team", v1);
  await call(swamp, "start", { factory: "team" });
  const [instance] = [...swamp.resources.keys()];
  // Make it a work item claimed before this stagecraft: its pinned copy is
  // the v1 form, and its run records that copy's digest.
  const digest = await digestOf(v1);
  const items = swamp.resources.get(instance);
  const pinned = items?.get("definition");
  const runs = items?.get("run");
  assert(pinned !== undefined && runs !== undefined);
  pinned[0] = { factory: "team", digest, definition: v1 };
  const latest = runs[runs.length - 1] as unknown as RunRecord;
  runs[runs.length - 1] = {
    ...latest,
    definition: { ...latest.definition, digest },
  } as unknown as Record<string, unknown>;
  const expectation = async () => {
    const view = await describeStatus(swamp.context(instance), systemEnv);
    return {
      expectedStage: view.expected.expectedStage,
      expectedCycle: String(view.expected.expectedCycle),
      expectedEra: view.expected.expectedEra,
    };
  };
  await call(swamp, "dispatch", await expectation(), instance);
  const run = await loadRun(contextStore(swamp.context(instance)));
  assert(run !== null);
  // v1 sent the literal inputs and every binding; so does the upgrade.
  assertEquals(run.dispatches[0].inputs, {
    depth: 2,
    workItem: instance,
    feedback: null,
  });
  assertEquals(run.dispatches[0].behavior, {
    behaviorIdOrName: "@acme/planner",
    methodName: "generate",
  });
  // It records and advances on the upgraded copy, and the workflow stage
  // sends its one binding, now passed.
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: JSON.stringify({ ref: "main" }),
    ...await expectation(),
  }, instance);
  await call(swamp, "advance", {
    transition: "submit",
    ...await expectation(),
  }, instance);
  await call(swamp, "dispatch", await expectation(), instance);
  const after = await loadRun(contextStore(swamp.context(instance)));
  assert(after !== null);
  assertEquals(after.stage, "test");
  assertEquals(after.dispatches[1].inputs, { ref: "main" });
  assertEquals(after.dispatches[1].workflow, "@acme/run-tests");
  // The pinned copy is never rewritten.
  assertEquals(pinned[0].definition, v1);
});

Deno.test("work item: its upgrades end at its version and change no arguments", () => {
  // swamp refuses a model whose last upgrade is not its version; the
  // repository's upgrade gate does not see models under engine/ yet
  // (swamp-club #3201), so this is the check.
  assertEquals(model.upgrades.at(-1)?.toVersion, model.version);
  const args = { anything: "kept" };
  for (const upgrade of model.upgrades) {
    assertEquals(upgrade.upgradeAttributes(args), args);
  }
});

// --- the short status a write prints (swamp-club #4907) ---------------------------

const STARTER = new URL(
  "../../../.claude/skills/stagecraft/references/examples/starter.yaml",
  import.meta.url,
);

const FULL_HINT =
  "  every reason: run status, or pass --input detail=full to a write";

/** The text the last write logged, as lines. */
function lastLines(swamp: FakeSwamp): string[] {
  return String(swamp.logs.at(-1)?.props?.summary).split("\n");
}

/** The next line the last write printed. */
function nextLine(swamp: FakeSwamp): string | undefined {
  return lastLines(swamp).find((l) => l.startsWith("  next: "));
}

const PLAN = JSON.stringify({
  summary: "Add a list method",
  steps: [{ description: "d", files: ["a.ts"] }],
  testingStrategy: "t",
  versionBump: { needed: false, reason: "r" },
});

/** Result directories that touch no disk, for a dispatch stage. */
const noDirs = {
  make: () => Promise.resolve("/tmp/stagecraft-x"),
  remove: () => Promise.resolve(),
  exists: () => Promise.resolve(true),
};

Deno.test("writes: short by default: plain reasons become one needs line, then the next step and how to get every reason", async () => {
  const swamp = await started();
  const written = swamp.logs.at(-1)?.props;
  const lines = lastLines(swamp);
  assertEquals(
    lines[0],
    `started '${ITEM}' at stage 'plan' (factory 'team'; tracker 'board')`,
  );
  // No ticket on the bound tracker: said, so the ticket's silence is not a
  // surprise later (swamp-club #4987).
  assert(
    lines[1].startsWith(`warning: '${ITEM}' has no ticket on tracker 'board'`),
    lines[1],
  );
  assertEquals(lines[2], `${ITEM}: active at stage 'plan' cycle 1`);
  assert(
    lines[3].startsWith("  expect: --input expectedStage=plan "),
    lines[3],
  );
  assert(
    lines.includes("  exit submit -> plan-review: not ready"),
    lines.join("\n"),
  );
  // A reason that is not a plain one is kept, as written.
  assert(
    lines.includes(
      "  exit duplicate -> duplicate [human: duplicate-confirmation]: not " +
        "ready: cel: this work item is on the primary ticket now; plan it here",
    ),
    lines.join("\n"),
  );
  // abandon is a global escape: its approval is no need of the stage, so it
  // stays off the needs line, and its own line names it (swamp-club #4916,
  // carried over from #4907's review).
  assert(
    lines.includes(
      "  exit abandon -> abandoned (global) [human: abandon-confirmation]: " +
        "not ready: needs approval abandon-confirmation",
    ),
    lines.join("\n"),
  );
  assert(
    lines.includes("  needs: artifact plan; approval duplicate-confirmation"),
    lines.join("\n"),
  );
  assertEquals(lines.at(-2), "  next: dispatch");
  assertEquals(lines.at(-1), FULL_HINT);
  assert(!lines.join("\n").includes("has not been recorded"), lines.join("\n"));
  // status still prints every reason, and the structured status is the same.
  await call(swamp, "status");
  const read = swamp.logs.at(-1)?.props;
  assert(
    String(read?.summary).includes(
      "  exit submit -> plan-review: not ready: artifact-exists: artifact " +
        "'plan' has not been recorded",
    ),
    String(read?.summary),
  );
  assertEquals(written?.status, read?.status);
});

Deno.test("writes: the next step takes an exit only by rule 5, and leaves every person's decision to a person", async () => {
  const swamp = await started();
  assertEquals(nextLine(swamp), "  next: dispatch");
  await call(swamp, "dispatch", await expected(swamp));
  assertEquals(
    nextLine(swamp),
    "  next: finish open dispatch 1 and record artifact plan, or close it " +
      "with record_outcome if abandoned",
  );
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  // One ready exit, neither manual nor human-gated: the driver's own step.
  assertEquals(nextLine(swamp), "  next: advance --input transition=submit");
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  // The person may give feedback at any time: offered beside the work.
  assertEquals(
    nextLine(swamp),
    "  next: dispatch; or a person decides: evidence plan-feedback",
  );
  // A person's evidence opens the manual revise: it is not the driver's
  // exit, so the stage's work still comes next.
  await call(swamp, "record_evidence", {
    name: "plan-feedback",
    payload: JSON.stringify({ feedback: "tighter" }),
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp).includes("  exit revise -> plan (manual): ready"),
    lastLines(swamp).join("\n"),
  );
  // The work still comes first; the open revise is named as the person's.
  assertEquals(
    nextLine(swamp),
    "  next: dispatch; or a person decides: exit revise (manual)",
  );
  await dispatch(
    swamp.context(ITEM),
    await expectedArgs(swamp),
    systemEnv,
    noDirs,
  );
  assertEquals(
    nextLine(swamp),
    "  next: finish open dispatch 2 and record artifact plan-review, or " +
      "close it with record_outcome if abandoned; or a person decides: " +
      "exit revise (manual)",
  );
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: JSON.stringify({ findings: [] }),
    ...await expected(swamp),
  });
  // The person's feedback opened the manual revise: offered, never taken.
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: approval plan-approval, exit revise (manual)",
  );
  await call(swamp, "approve", {
    gateId: "plan-approval",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  // A human-gated exit ready: still the person's to take, with the manual
  // revise the feedback opened beside it.
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: exit approve, exit revise (manual)",
  );
});

Deno.test("writes: the next step at the dispatch cap, and on a terminal work item", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "dispatch", await expected(swamp));
  await assertRejects(
    async () => call(swamp, "dispatch", await expected(swamp)),
    Error,
    "runaway loop suspected",
  );
  await call(swamp, "record_usage", { dispatchId: "2", totalTokens: "10" });
  assert(
    lastLines(swamp).some((l) => l.startsWith("  parked at the dispatch cap")),
    lastLines(swamp).join("\n"),
  );
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: a dispatch override (the dispatch cap is " +
      "reached; an abandoned open dispatch frees its slot when closed with " +
      "record_outcome outcome=interrupted)",
  );
  // Two open at the cap: status says how to close one nobody will finish.
  assert(
    lastLines(swamp).some((l) =>
      l.startsWith("  an open dispatch nobody will finish closes with")
    ),
    lastLines(swamp).join("\n"),
  );
  await call(swamp, "approve", {
    gateId: "abandon-confirmation",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "abandon",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  const next = nextLine(swamp) ?? "";
  assert(next.startsWith("  next: the work item is "), next);
  assert(next.endsWith("; run summary"), next);
});

Deno.test("writes: a short status keeps rejections and tracker lines as written", async () => {
  const { swamp } = await onTicket();
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan",
        payload: JSON.stringify({ summary: "s" }),
        ...await expected(swamp),
      }),
    Error,
    "rejected and kept as retry feedback",
  );
  await call(swamp, "dispatch", await expected(swamp));
  const text = lastLines(swamp).join("\n");
  assert(
    text.includes("\n  rejected artifact 'plan' (stage 'plan' cycle 1): "),
    text,
  );
  assert(text.includes("\n  tracker 'board' behind by "), text);
});

Deno.test("dispatch: the short and the full form print every prompt as recorded, unchanged", async () => {
  // An interactive stage: the stage's prompt, then the packet.
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  const shortText = String(swamp.logs.at(-1)?.props?.summary);
  await call(swamp, "dispatch", { ...await expected(swamp), detail: "full" });
  const fullText = String(swamp.logs.at(-1)?.props?.summary);
  const run = await runOf(swamp);
  const prompt = run.dispatches[0].prompt;
  assert(prompt !== undefined && prompt.length > 0);
  assertEquals(run.dispatches[1].prompt, prompt);
  assert(
    shortText.includes(`\n${prompt}\npacket: {"stage":"plan",`),
    shortText,
  );
  assert(
    fullText.includes(`\n${prompt}\npacket: {\n  "stage": "plan",`),
    fullText,
  );
  // The short packet keeps each product's schema for the driver to record
  // against, on one line.
  const packetLine = shortText.split("\n").find((l) =>
    l.startsWith("packet: ")
  );
  const packet = JSON.parse(String(packetLine).slice("packet: ".length));
  assertEquals(packet.workItem, undefined);
  assertEquals(packet.ready, undefined);
  assert(
    packet.products.some((p: { schema?: unknown }) => p.schema !== undefined),
  );

  // A dispatch stage: each subagent prompt between its start and end lines.
  const review = await atPlanReview();
  const args = await expectedArgs(review);
  await dispatch(review.context(ITEM), args, systemEnv, noDirs);
  const shortReview = String(review.logs.at(-1)?.props?.summary);
  await dispatch(
    review.context(ITEM),
    { ...args, detail: "full" },
    systemEnv,
    noDirs,
  );
  const fullReview = String(review.logs.at(-1)?.props?.summary);
  const sent = (await runOf(review)).dispatches.map((d) => d.subagentPrompts);
  for (
    const [text, prompts] of [[shortReview, sent[0]], [
      fullReview,
      sent[1],
    ]] as const
  ) {
    assert(prompts !== undefined && prompts.length > 0);
    prompts.forEach((p, i) => {
      assert(
        text.includes(
          `prompt; send it as it is ---\n${p.prompt}--- end subagent ${
            i + 1
          } prompt ---`,
        ),
        text,
      );
    });
  }
});

Deno.test("writes: a typical short advance and dispatch status is a few hundred characters", async () => {
  // The text after the write's own line (and after a dispatch's prompts):
  // the status a driver reads.
  const statusPart = (swamp: FakeSwamp) => {
    const text = String(swamp.logs.at(-1)?.props?.summary);
    return text.slice(text.indexOf(`\n${ITEM}: `) + 1);
  };
  for (const example of [BUILD, STARTER]) {
    const swamp = fakeSwamp();
    swamp.factory(
      "team",
      parseExample(await Deno.readTextFile(example)).definition,
    );
    await call(swamp, "start", { factory: "team" });
    await call(swamp, "dispatch", await expected(swamp));
    const dispatched = statusPart(swamp);
    await call(swamp, "record_artifact", {
      name: "plan",
      payload: PLAN,
      ...await expected(swamp),
    });
    await call(swamp, "advance", {
      transition: "submit",
      ...await expected(swamp),
    });
    const advanced = statusPart(swamp);
    assert(
      dispatched.length < 800,
      `${example}: ${dispatched.length}\n${dispatched}`,
    );
    assert(
      advanced.length < 800,
      `${example}: ${advanced.length}\n${advanced}`,
    );
    await call(swamp, "status");
    const full = String(swamp.logs.at(-1)?.props?.summary);
    assert(advanced.length < full.length, `${advanced}\n---\n${full}`);
  }
});

Deno.test("writes: a packet that cannot be built is the next step only while the stage's work is owed", async () => {
  const definition = await buildDefinition();
  const stages = definition.stages as {
    id: string;
    work?: { let?: Record<string, string> };
  }[];
  const review = stages.find((s) => s.id === "plan-review");
  assert(review?.work?.let !== undefined);
  // A let value no plan has: plan-review's packet cannot be built.
  review.work.let.planSummary = 'artifacts["plan"].payload.missing';
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp).some((l) => l.startsWith("  dispatch not ready: ")),
    lastLines(swamp).join("\n"),
  );
  assertEquals(
    nextLine(swamp),
    "  next: fix what dispatch not ready names, then dispatch; or a person " +
      "decides: evidence plan-feedback",
  );
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: JSON.stringify({ findings: [] }),
    ...await expected(swamp),
  });
  // The review is in: what is left is the person's.
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: approval plan-approval, evidence plan-feedback",
  );
});

Deno.test("writes: after a decline, the ready manual exit is the person's choice, not 'no exit is ready'", async () => {
  const swamp = await atPlanReview();
  await dispatch(
    swamp.context(ITEM),
    await expectedArgs(swamp),
    systemEnv,
    noDirs,
  );
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: JSON.stringify({ findings: [] }),
    ...await expected(swamp),
  });
  await call(swamp, "decline", {
    gateId: "plan-approval",
    note: "The README must be in the plan.",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await call(swamp, "record_evidence", {
    name: "plan-feedback",
    payload: JSON.stringify({ feedback: "The README must be in the plan." }),
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  const lines = lastLines(swamp);
  assert(
    lines.includes("  exit revise -> plan (manual): ready"),
    lines.join("\n"),
  );
  // The decline is not a plain reason: it stays on its exit's line.
  assert(
    lines.some((l) =>
      l.startsWith(
        "  exit approve -> implement [human: plan-approval]: not ready: ",
      ) &&
      l.includes("was declined by")
    ),
    lines.join("\n"),
  );
  // Approving again, once the decline is addressed, is the person's too.
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: approval plan-approval, exit revise (manual)",
  );
});

Deno.test("writes: next offers no approval whose exit another gate also closes; needs still names it", async () => {
  const definition = await buildDefinition();
  const stages = definition.stages as {
    id: string;
    transitions?: { name: string; gates?: unknown[] }[];
  }[];
  const approve = stages.find((s) => s.id === "plan-review")?.transitions
    ?.find((t) => t.name === "approve");
  assert(approve?.gates !== undefined);
  approve.gates.push({
    type: "cel",
    config: { expr: "false", message: "held for this test" },
  });
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: JSON.stringify({ findings: [] }),
    ...await expected(swamp),
  });
  const lines = lastLines(swamp);
  assert(
    lines.includes(
      "  exit approve -> implement [human: plan-approval]: not ready: cel: " +
        "held for this test",
    ),
    lines.join("\n"),
  );
  assert(
    lines.includes("  needs: evidence plan-feedback; approval plan-approval"),
    lines.join("\n"),
  );
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: evidence plan-feedback",
  );
});

Deno.test("writes: when the only exit that needs a product is cycle-limited, next asks for the override, not the work", async () => {
  // s enters b once; b's limit is one entry, so a's way into b, which also
  // needs artifact z, waits on a cycle override whatever is recorded.
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "A cycle-limited way forward.",
    stages: [
      {
        id: "s",
        initial: true,
        transitions: [{ name: "start", to: "b" }],
      },
      {
        id: "b",
        maxCycles: 1,
        transitions: [
          { name: "back", to: "a" },
          { name: "finish", to: "done" },
        ],
      },
      {
        id: "a",
        work: { mode: "interactive" },
        artifacts: [{ name: "z", schema: { type: "object" } }],
        transitions: [
          {
            name: "go",
            to: "b",
            gates: [{ type: "artifact-exists", config: { artifact: "z" } }],
          },
        ],
      },
      { id: "done", terminal: true },
    ],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "advance", {
    transition: "start",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "back",
    ...await expected(swamp),
  });
  const lines = lastLines(swamp);
  const go = lines.find((l) => l.startsWith("  exit go -> b: not ready: "));
  assert(
    go?.includes("cycle limit: stage 'b' has been entered"),
    lines.join("\n"),
  );
  assert(!String(go).includes("has not been recorded"), String(go));
  assert(lines.includes("  needs: artifact z"), lines.join("\n"));
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: a cycle override for 'b'",
  );
});

Deno.test("writes: when an exit waits only on a product this stage's work does not record, next names it", async () => {
  // a's way out needs evidence y, which only stage b records: a's work owes
  // nothing, and the exit line says only "not ready".
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "An exit that waits on another stage's evidence.",
    stages: [
      {
        id: "a",
        initial: true,
        work: { mode: "interactive" },
        transitions: [
          {
            name: "go",
            to: "b",
            gates: [{ type: "evidence-recorded", config: { name: "y" } }],
          },
        ],
      },
      {
        id: "b",
        evidence: [{ name: "y", schema: { type: "object" } }],
        transitions: [{ name: "finish", to: "done" }],
      },
      { id: "done", terminal: true },
    ],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  const lines = lastLines(swamp);
  assert(lines.includes("  exit go -> b: not ready"), lines.join("\n"));
  assert(lines.includes("  needs: evidence y"), lines.join("\n"));
  assertEquals(
    nextLine(swamp),
    "  next: no exit is ready: it waits on evidence y",
  );
});

Deno.test("writes: past the interruption cap, next asks for a dispatch override, not a dispatch", async () => {
  const definition = await buildDefinition();
  const plan = (definition.stages as { id: string }[]).find((s) =>
    s.id === "plan"
  ) as Record<string, unknown>;
  plan.maxInterruptionsPerCycle = 1;
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  for (const id of ["1", "2"]) {
    await call(swamp, "dispatch", await expected(swamp));
    await call(swamp, "record_outcome", {
      dispatchId: id,
      outcome: "interrupted",
    });
  }
  // Two interrupted, none counted: the plain count alone would allow one.
  const cap = (await describeStatus(swamp.context(ITEM), systemEnv))
    .dispatchCap;
  assert(cap !== null && !cap.allowed && cap.count === 0, JSON.stringify(cap));
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: a dispatch override (the dispatch cap is reached)",
  );
});

Deno.test("writes: an approval that is not plain (one of two) is still the person's next decision", async () => {
  const definition = await buildDefinition();
  const stages = definition.stages as {
    id: string;
    transitions?: {
      name: string;
      gates?: { type: string; config: Record<string, unknown> }[];
    }[];
  }[];
  const gate = stages.find((s) => s.id === "plan-review")?.transitions
    ?.find((t) => t.name === "approve")?.gates
    ?.find((g) => g.type === "human-approval");
  assert(gate !== undefined);
  gate.config.minApprovals = 2;
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: JSON.stringify({ findings: [] }),
    ...await expected(swamp),
  });
  const lines = lastLines(swamp);
  // Its reason says more than "waiting" (two approvers), so it is printed.
  assert(
    lines.some((l) =>
      l.startsWith("  exit approve -> implement [human: plan-approval]: ") &&
      l.includes("(0/2)")
    ),
    lines.join("\n"),
  );
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: approval plan-approval, evidence plan-feedback",
  );
});

Deno.test("writes: next offers no approval whose exit also waits on a product this stage does not record", async () => {
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "An approval beside another stage's artifact.",
    stages: [
      {
        id: "a",
        initial: true,
        work: { mode: "interactive" },
        transitions: [
          {
            name: "go",
            to: "b",
            gates: [
              { type: "artifact-exists", config: { artifact: "y" } },
              { type: "human-approval", config: { id: "ok" } },
            ],
          },
        ],
      },
      {
        id: "b",
        artifacts: [{ name: "y", schema: { type: "object" } }],
        transitions: [{ name: "finish", to: "done" }],
      },
      { id: "done", terminal: true },
    ],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  const lines = lastLines(swamp);
  assert(lines.includes("  needs: artifact y; approval ok"), lines.join("\n"));
  assertEquals(
    nextLine(swamp),
    "  next: no exit is ready: it waits on artifact y",
  );
});

Deno.test("writes: an ungated global exit is the person's, never the driver's advance", async () => {
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "A global abort with no gate.",
    stages: [
      {
        id: "a",
        initial: true,
        work: { mode: "interactive" },
        artifacts: [{ name: "z", schema: { type: "object" } }],
        transitions: [
          {
            name: "go",
            to: "done",
            gates: [{ type: "artifact-exists", config: { artifact: "z" } }],
          },
        ],
      },
      { id: "done", terminal: true },
      { id: "aborted", terminal: true },
    ],
    globalTransitions: [{ name: "abort", to: "aborted" }],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  assert(
    lastLines(swamp).includes("  exit abort -> aborted (global): ready"),
    lastLines(swamp).join("\n"),
  );
  assertEquals(
    nextLine(swamp),
    "  next: dispatch; or a person decides: exit abort (global)",
  );
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "record_artifact", {
    name: "z",
    payload: "{}",
    ...await expected(swamp),
  });
  // go is the one exit that is the driver's; the ready abort does not count.
  assertEquals(
    nextLine(swamp),
    "  next: advance --input transition=go; or a person decides: exit abort " +
      "(global)",
  );
});

Deno.test("writes: the logged status carries each exit as status_view reports it, and whether it is global", async () => {
  const swamp = await started();
  const status = swamp.logs.at(-1)?.props?.status as {
    exits: Record<string, unknown>[];
  };
  for (const exit of status.exits) {
    assertEquals(Object.keys(exit).sort(), [
      "failures",
      "global",
      "humanGates",
      "humanGatesNotRequired",
      "manual",
      "name",
      "ready",
      "to",
    ]);
  }
});

Deno.test("writes: a ready global exit never hides the cycle override or what the exits wait on", async () => {
  // The round-7 case: a's only way on is cycle-limited, and an ungated abort
  // is always ready. next names both, as the person's decisions.
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "A cycle-limited way forward beside a global abort.",
    stages: [
      { id: "s", initial: true, transitions: [{ name: "start", to: "b" }] },
      {
        id: "b",
        maxCycles: 1,
        transitions: [{ name: "back", to: "a" }, {
          name: "finish",
          to: "done",
        }],
      },
      {
        id: "a",
        work: { mode: "interactive" },
        artifacts: [{ name: "z", schema: { type: "object" } }],
        transitions: [{
          name: "go",
          to: "b",
          gates: [{ type: "artifact-exists", config: { artifact: "z" } }],
        }],
      },
      { id: "done", terminal: true },
      { id: "aborted", terminal: true },
    ],
    globalTransitions: [{ name: "abort", to: "aborted" }],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "advance", {
    transition: "start",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "back",
    ...await expected(swamp),
  });
  assertEquals(
    nextLine(swamp),
    "  next: a person decides: exit abort (global), a cycle override for 'b'",
  );
});

Deno.test("writes: a ready global exit never hides what an exit waits on from another stage", async () => {
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    description: "Another stage's evidence beside a global abort.",
    stages: [
      {
        id: "a",
        initial: true,
        work: { mode: "interactive" },
        transitions: [{
          name: "go",
          to: "b",
          gates: [{ type: "evidence-recorded", config: { name: "y" } }],
        }],
      },
      {
        id: "b",
        evidence: [{ name: "y", schema: { type: "object" } }],
        transitions: [{ name: "finish", to: "done" }],
      },
      { id: "done", terminal: true },
      { id: "aborted", terminal: true },
    ],
    globalTransitions: [{ name: "abort", to: "aborted" }],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  assertEquals(
    nextLine(swamp),
    "  next: no exit is ready: it waits on evidence y; or a person decides: " +
      "exit abort (global)",
  );
});

// --- usage on the product write, per subagent (#4949) -----------------------

/** At plan-review, whose dispatch sends one prompt per reviewer skill. */
async function atTwoReviewers(): Promise<FakeSwamp> {
  const definition = await buildDefinition();
  const stages = definition.stages as Array<Record<string, unknown>>;
  const review = stages.find((s) => s.id === "plan-review");
  assert(review !== undefined);
  review.work = {
    ...(review.work as Record<string, unknown>),
    skills: ["change-review", "adversarial-review"],
  };
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  const dir = fromFileUrl(new URL(".", import.meta.url)).replace(/\/$/, "");
  await call(swamp, "dispatch", { resultDir: dir, ...await expected(swamp) });
  assertEquals((await runOf(swamp)).dispatches[0].subagentPrompts?.length, 2);
  return swamp;
}

const FINDINGS = JSON.stringify({ findings: [] });

Deno.test("usage: one product write carries every subagent's usage, and the dispatch is complete", async () => {
  const swamp = await atTwoReviewers();
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: FINDINGS,
    dispatchId: "1",
    usage: JSON.stringify([
      { subagent: 1, totalTokens: 70000, toolUses: 20, durationMs: 247211 },
      { subagent: 2, totalTokens: 65095, toolUses: 23, durationMs: 200000 },
    ]),
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  assertEquals(run.products.artifacts["plan-review"]?.version, 1);
  assertEquals(run.dispatches[0].subagentUsage?.map((u) => u.subagent), [
    1,
    2,
  ]);
  const types = run.journal.map((e) => e.type);
  const at = types.lastIndexOf("recorded");
  assertEquals(types.slice(at, at + 2), ["recorded", "usage"]);
  assert(
    lastLines(swamp)[0].endsWith("; usage for dispatch 1: complete"),
    lastLines(swamp)[0],
  );
  await call(swamp, "summary");
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes(
      "- **Tokens (attested):** 135095 over 1 dispatch(es); 43 tool uses; " +
        "4m 7s reported;",
    ),
    summary,
  );
  assert(summary.includes("complete (2 of 2 subagents)"), summary);
  assert(!summary.includes("partial"), summary);
});

Deno.test("usage: recorded before every subagent finishes, the dispatch is partial until the last", async () => {
  const swamp = await atTwoReviewers();
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "1",
    totalTokens: "70000",
    toolUses: "20",
  });
  assert(
    lastLines(swamp)[0].startsWith(
      "recorded usage for dispatch 1: partial: 1 of 2 subagents reported",
    ),
    lastLines(swamp)[0],
  );
  await call(swamp, "summary");
  let summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes(
      "70000 over 1 dispatch(es), 1 partial: 1 of 2 subagents reported, " +
        "usage still to come",
    ),
    summary,
  );
  // The second subagent comes with the product.
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: FINDINGS,
    dispatchId: "1",
    usage: { subagent: 2, totalTokens: 65095, toolUses: 23 },
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp)[0].endsWith("usage for dispatch 1: complete"),
    lastLines(swamp)[0],
  );
  await call(swamp, "summary");
  summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(summary.includes("135095 over 1 dispatch(es); 43 tool uses"), summary);
  assert(summary.includes("partial: 1 of 2 subagents reported"), summary);
  assert(summary.includes("complete (2 of 2 subagents)"), summary);
});

Deno.test("usage: one total for several subagents is refused, as is a subagent twice", async () => {
  const swamp = await atTwoReviewers();
  await assertRejects(
    () => call(swamp, "record_usage", { dispatchId: "1", totalTokens: "10" }),
    Error,
    "dispatch 1 sent 2 subagents, so each usage record names its subagent",
  );
  await assertRejects(
    () =>
      call(swamp, "record_usage", {
        dispatchId: "1",
        subagent: "3",
        totalTokens: "10",
      }),
    Error,
    "there is no subagent 3",
  );
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "2",
    totalTokens: "10",
  });
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: FINDINGS,
        dispatchId: "1",
        usage: JSON.stringify([
          { subagent: 1, totalTokens: 5 },
          { subagent: 2, totalTokens: 10 },
        ]),
        ...await expected(swamp),
      }),
    Error,
    "dispatch 1 already has usage for subagent 2",
  );
  // A refused usage writes nothing: no product, no payload version.
  const run = await runOf(swamp);
  assertEquals(run.products.artifacts["plan-review"], undefined);
  assertEquals(
    swamp.resources.get(ITEM)?.get("artifact-plan-review"),
    undefined,
  );
  assertEquals(run.dispatches[0].subagentUsage?.length, 1);
});

Deno.test("usage: a product write needs dispatchId and usage together, and its own dispatch", async () => {
  const swamp = await atTwoReviewers();
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: FINDINGS,
        usage: { subagent: 1, totalTokens: 5 },
        ...await expected(swamp),
      }),
    Error,
    "usage needs dispatchId",
  );
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: FINDINGS,
        dispatchId: "1",
        ...await expected(swamp),
      }),
    Error,
    "give usage too",
  );
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: FINDINGS,
        dispatchId: "1",
        usage: "{not json",
        ...await expected(swamp),
      }),
    Error,
    "usage is not valid JSON",
  );
  // Back at plan, the plan-review dispatch is an earlier entry's.
  await call(swamp, "record_evidence", {
    name: "plan-feedback",
    payload: JSON.stringify({ feedback: "smaller" }),
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "revise",
    confirm: "true",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan",
        payload: PLAN,
        dispatchId: "1",
        usage: { subagent: 1, totalTokens: 5 },
        ...await expected(swamp),
      }),
    Error,
    "dispatch 1 is not in the current stage and cycle",
  );
  // record_usage still takes it.
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "1",
    totalTokens: "5",
  });
});

Deno.test("usage: a rejected payload records no usage; the fixed write carries it", async () => {
  const swamp = await atTwoReviewers();
  const usage = JSON.stringify([
    { subagent: 1, totalTokens: 5 },
    { subagent: 2, totalTokens: 6 },
  ]);
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: JSON.stringify({ findings: "none" }),
        dispatchId: "1",
        usage,
        ...await expected(swamp),
      }),
    Error,
    "Its usage for dispatch 1 was not recorded",
  );
  assertEquals((await runOf(swamp)).dispatches[0].subagentUsage, undefined);
  // A rejection is kept as feedback even when the usage would be refused.
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: JSON.stringify({ findings: "still none" }),
        dispatchId: "9",
        usage,
        ...await expected(swamp),
      }),
    Error,
    "was rejected and kept as retry feedback",
  );
  assertEquals(
    (await runOf(swamp)).validations.artifacts["plan-review"]?.rejected,
    { findings: "still none" },
  );
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: FINDINGS,
    dispatchId: "1",
    usage,
    ...await expected(swamp),
  });
  assertEquals((await runOf(swamp)).dispatches[0].subagentUsage?.length, 2);
});

Deno.test("usage: a dispatch with no subagent prompts takes one record on its product write", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    dispatchId: "1",
    usage: { totalTokens: 900, model: "m1" },
    ...await expected(swamp),
  });
  assertEquals((await runOf(swamp)).dispatches[0].usage, {
    totalTokens: 900,
    model: "m1",
    attested: true,
  });
  await assertRejects(
    () =>
      call(swamp, "record_usage", {
        dispatchId: "1",
        subagent: "1",
        totalTokens: "1",
      }),
    Error,
    "already has usage recorded",
  );
});

// --- onBehalfOf, recorded consistently (#4949) -------------------------------

Deno.test("onBehalfOf: spelled two ways, it is one person in the journal and the summary", async () => {
  const swamp = await atPlanReview();
  await call(swamp, "record_evidence", {
    name: "plan-feedback",
    payload: JSON.stringify({ feedback: "smaller" }),
    onBehalfOf: " Sam ",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "revise",
    confirm: "true",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  const asserted = run.journal.slice(-3).map((e) => e.actor.asserted)
    .filter((a) => a !== undefined);
  assertEquals([...new Set(asserted)], ["sam"]);
});

Deno.test("onBehalfOf: a person's decision written without it says so; the driver's own advance does not", async () => {
  const swamp = await started();
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  assert(
    !lastLines(swamp).some((l) => l.startsWith("no onBehalfOf")),
    lastLines(swamp).join("\n"),
  );
  await call(swamp, "record_evidence", {
    name: "plan-feedback",
    payload: JSON.stringify({ feedback: "smaller" }),
    ...await expected(swamp),
  });
  const line = "no onBehalfOf: the journal names only user:alice for this ";
  assert(
    lastLines(swamp)[1].startsWith(`${line}person's evidence.`),
    lastLines(swamp).join("\n"),
  );
  await call(swamp, "advance", {
    transition: "revise",
    confirm: "true",
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp)[1].startsWith(`${line}exit.`),
    lastLines(swamp).join("\n"),
  );
  await call(swamp, "grant_override", {
    kind: "dispatch",
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp)[1].startsWith(`${line}override.`),
    lastLines(swamp).join("\n"),
  );
  await call(swamp, "grant_override", {
    kind: "dispatch",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  assert(
    !lastLines(swamp).some((l) => l.startsWith("no onBehalfOf")),
    lastLines(swamp).join("\n"),
  );
});

Deno.test("usage: a product recorded with no usage closes its dispatch; record_usage per subagent after the item moved on makes it complete (#5292)", async () => {
  const swamp = await atTwoReviewers();
  // The result is in before either subagent's usage: record it at once.
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: FINDINGS,
    ...await expected(swamp),
  });
  assertEquals(
    lastLines(swamp)[0],
    "recorded artifact 'plan-review' version 1",
  );
  let run = await runOf(swamp);
  assertEquals(run.dispatches[0].outcome?.value, "succeeded");
  assertEquals(run.dispatches[0].subagentUsage, undefined);
  await call(swamp, "approve", {
    gateId: "plan-approval",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "approve",
    ...await expected(swamp),
  });
  assertEquals((await runOf(swamp)).stage, "implement");
  // The first report comes late: the dispatch is closed and left, and its
  // usage is partial, never final.
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "1",
    totalTokens: "70000",
    toolUses: "20",
  });
  assertEquals(
    lastLines(swamp)[0],
    "recorded usage for dispatch 1: partial: 1 of 2 subagents reported, " +
      "usage still to come (subagent 1)",
  );
  await call(swamp, "summary");
  let summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes(
      "70000 over 1 dispatch(es), 1 partial: 1 of 2 subagents reported, " +
        "usage still to come",
    ),
    summary,
  );
  assert(!summary.includes("dispatch ended"), summary);
  run = await runOf(swamp);
  let metrics = computeMetrics(
    run,
    parseDefinitionOrThrow(await buildDefinition()),
  );
  assertEquals(metrics.summary.usage.dispatchesPartial, 1);
  assertEquals(metrics.summary.usage.dispatchesPartialEnded, 1);
  // The second report completes it.
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "2",
    totalTokens: "65095",
    toolUses: "23",
  });
  assertEquals(
    lastLines(swamp)[0],
    "recorded usage for dispatch 1: complete (subagent 2)",
  );
  await call(swamp, "summary");
  summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(summary.includes("135095 over 1 dispatch(es); 43 tool uses"), summary);
  assert(!summary.includes("1 partial"), summary);
  run = await runOf(swamp);
  assertEquals(run.dispatches[0].outcome?.value, "succeeded");
  metrics = computeMetrics(
    run,
    parseDefinitionOrThrow(await buildDefinition()),
  );
  assertEquals(metrics.summary.usage.totalTokens, 135095);
  assertEquals(metrics.summary.usage.dispatchesPartial, 0);
  assertEquals(metrics.summary.usage.dispatchesPartialEnded, 0);
});

Deno.test("usage: a closed dispatch with reports missing reads usage still to come, never final", async () => {
  const swamp = await atTwoReviewers();
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "1",
    totalTokens: "70000",
  });
  await call(swamp, "record_outcome", { dispatchId: "1", outcome: "failed" });
  await call(swamp, "summary");
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.includes(
      "70000 over 1 dispatch(es), 1 partial: 1 of 2 subagents reported, " +
        "usage still to come",
    ),
    summary,
  );
  assert(!summary.includes("dispatch ended"), summary);
  // A later report for the closed dispatch still completes it.
  await call(swamp, "record_usage", {
    dispatchId: "1",
    subagent: "2",
    totalTokens: "5",
  });
  assert(
    lastLines(swamp)[0].startsWith(
      "recorded usage for dispatch 1: complete",
    ),
    lastLines(swamp)[0],
  );
});

Deno.test("onBehalfOf: a global exit taken without it says so", async () => {
  const swamp = await started();
  await call(swamp, "approve", {
    gateId: "abandon-confirmation",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "abandon",
    ...await expected(swamp),
  });
  assert(
    lastLines(swamp)[1].startsWith(
      "no onBehalfOf: the journal names only user:alice for this exit.",
    ),
    lastLines(swamp).join("\n"),
  );
});

// --- re-reading and closing a dispatch (swamp-club #5032) --------------------

Deno.test("dispatch: names stage as the re-read before any prompt, and dispatching again still starts another attempt", async () => {
  const swamp = await atTwoReviewers();
  const printed = String(swamp.logs.at(-1)?.props?.summary);
  const reread = printed.indexOf(
    "\nto read this dispatch again, run stage --input detail=full; " +
      "dispatch again starts another attempt and counts against the cap",
  );
  assert(reread !== -1, printed);
  assert(reread < printed.indexOf("--- subagent 1 of 2"), printed);
  // The re-read prints each prompt between the lines dispatch printed it
  // with, exactly as sent, so a driver copies it from there instead.
  await call(swamp, "stage", { detail: "full" });
  const full = String(swamp.logs.at(-1)?.props?.summary);
  const recorded = (await runOf(swamp)).dispatches[0].subagentPrompts ?? [];
  assertEquals(recorded.length, 2);
  for (const [i, s] of recorded.entries()) {
    const block = `--- subagent ${i + 1} of 2 (${s.skill}) prompt; send it ` +
      `as it is ---\n${s.prompt}--- end subagent ${i + 1} prompt ---`;
    assert(printed.includes(block), printed);
    assert(full.includes(`\n${block}`), full);
  }
  assert(full.includes("  subagent prompts, as sent with dispatch 1:"), full);
  // next follows the last end line, so it is never sent.
  assert(
    full.indexOf("\n  next: ") > full.lastIndexOf("--- end subagent 2 prompt"),
    full,
  );
  const logged = swamp.logs.at(-1)?.props?.stage as {
    subagents: { prompt: string }[];
    subagentsDispatchId: number | null;
  };
  assertEquals(logged.subagentsDispatchId, 1);
  assertEquals(
    logged.subagents.map((s) => s.prompt),
    recorded.map((s) => s.prompt),
  );
  // Short names them and says how to print them, without their text.
  await call(swamp, "stage");
  const short = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    short.includes(
      "  subagent prompts: 2, as sent with dispatch 1; detail=full prints " +
        "them to send as they are",
    ),
    short,
  );
  assert(!short.includes(recorded[0].prompt), short);
  // dispatch keeps its meaning: another call is another attempt.
  const dir = fromFileUrl(new URL(".", import.meta.url)).replace(/\/$/, "");
  await call(swamp, "dispatch", { resultDir: dir, ...await expected(swamp) });
  assertEquals(swamp.logs.at(-1)?.props?.dispatchId, 2);
  assert(
    lastLines(swamp).includes("  work: dispatch; dispatches this cycle 2 of 2"),
    lastLines(swamp).join("\n"),
  );
  // With two open, the re-read is the newest one's.
  await call(swamp, "stage", { detail: "full" });
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "  subagent prompts, as sent with dispatch 2:",
    ),
  );
});

Deno.test("stage: no subagent prompts with no dispatch open, or for a stage that sends none", async () => {
  const swamp = await atPlanReview();
  await call(swamp, "stage", { detail: "full" });
  let text = String(swamp.logs.at(-1)?.props?.summary);
  assert(!text.includes("subagent prompts"), text);
  // An interactive stage's open dispatch has its prompt, not subagents'.
  const interactive = await started();
  await call(interactive, "dispatch", await expected(interactive));
  for (const detail of ["short", "full"]) {
    await call(interactive, "stage", { detail });
    text = String(interactive.logs.at(-1)?.props?.summary);
    assert(!text.includes("subagent prompts"), text);
    assert(text.includes("as sent with dispatch 1"), text);
  }
});

Deno.test("closing: a product write with its usage that completes the stage's work closes the dispatch as succeeded, in the same commit", async () => {
  const swamp = await atTwoReviewers();
  // A payload its schema rejects closes nothing.
  await assertRejects(
    async () =>
      call(swamp, "record_artifact", {
        name: "plan-review",
        payload: JSON.stringify({ findings: "none" }),
        dispatchId: "1",
        usage: JSON.stringify([
          { subagent: 1, totalTokens: 1 },
          { subagent: 2, totalTokens: 1 },
        ]),
        ...await expected(swamp),
      }),
    Error,
    "was rejected",
  );
  assertEquals((await runOf(swamp)).dispatches[0].outcome, undefined);
  await call(swamp, "record_artifact", {
    name: "plan-review",
    payload: FINDINGS,
    dispatchId: "1",
    usage: JSON.stringify([
      { subagent: 1, totalTokens: 70000 },
      { subagent: 2, totalTokens: 65095 },
    ]),
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  assertEquals(run.dispatches[0].outcome?.value, "succeeded");
  const types = run.journal.map((e) => e.type);
  const at = types.lastIndexOf("recorded");
  assertEquals(types.slice(at, at + 3), ["recorded", "usage", "outcome"]);
  // No longer listed as open; the outcome is set once.
  assert(
    !lastLines(swamp).some((l) => l.startsWith("  open dispatch")),
    lastLines(swamp).join("\n"),
  );
  await assertRejects(
    () => call(swamp, "record_outcome", { dispatchId: "1", outcome: "failed" }),
    Error,
    "already has an outcome (succeeded)",
  );
  // Metrics count it as succeeded, not as an entry left with no outcome.
  const plan = computeMetrics(
    run,
    parseDefinitionOrThrow(await buildDefinition()),
  )
    .eras[0].dispatches.find((d) => d.stage === "plan-review");
  assertEquals(plan?.outcomes.succeeded, 1);
  assertEquals(plan?.outcomes.open, 0);
});

Deno.test("closing: record_usage alone never closes a dispatch", async () => {
  const swamp = await atTwoReviewers();
  for (const subagent of ["1", "2"]) {
    await call(swamp, "record_usage", {
      dispatchId: "1",
      subagent,
      totalTokens: "10",
    });
  }
  assertEquals((await runOf(swamp)).dispatches[0].outcome, undefined);
  assert(
    lastLines(swamp).some((l) => l.startsWith("  open dispatch 1 since")),
    lastLines(swamp).join("\n"),
  );
});

Deno.test("closing: interactive work with no dispatchId closes the entry's only open dispatch, and counts only products recorded after it opened", async () => {
  const swamp = await started();
  // The plan recorded before the dispatch does not finish it.
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  await call(swamp, "dispatch", await expected(swamp));
  assertEquals((await runOf(swamp)).dispatches[0].outcome, undefined);
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  assertEquals((await runOf(swamp)).dispatches[0].outcome?.value, "succeeded");
});

Deno.test("closing: with two dispatches open, a write naming neither closes neither", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "record_artifact", {
    name: "plan",
    payload: PLAN,
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  assertEquals(run.dispatches.map((d) => d.outcome), [undefined, undefined]);
  // Status says how to close the one nobody will finish.
  assert(
    lastLines(swamp).some((l) =>
      l.startsWith(
        "  an open dispatch nobody will finish closes with record_outcome",
      )
    ),
    lastLines(swamp).join("\n"),
  );
});

Deno.test("closing: an orphan open dispatch at the cap closes with record_outcome interrupted, freeing its slot and lifting the park", async () => {
  // The issue's record: a second dispatch run to re-read the packet, the
  // cap reached, a third refused and parked. Records written before this
  // change look the same.
  const swamp = await started();
  await call(swamp, "dispatch", await expected(swamp));
  await call(swamp, "dispatch", await expected(swamp));
  await assertRejects(
    async () => call(swamp, "dispatch", await expected(swamp)),
    Error,
    "runaway loop suspected",
  );
  await call(swamp, "status");
  let text = String(swamp.logs.at(-1)?.props?.summary);
  assert(text.includes("  parked at the dispatch cap"), text);
  assert(
    text.includes(
      "  an open dispatch nobody will finish closes with record_outcome " +
        "--input dispatchId=<id> --input outcome=failed (or interrupted, " +
        "which does not count against the dispatch cap)",
    ),
    text,
  );
  await call(swamp, "record_outcome", {
    dispatchId: "2",
    outcome: "interrupted",
    reason: "dispatched again only to re-read the packet",
  });
  text = lastLines(swamp).join("\n");
  assert(!text.includes("parked at the dispatch cap"), text);
  assert(
    text.includes(
      "  work: interactive; dispatches this cycle 1 of 2; interruptions 1 of 3",
    ),
    text,
  );
  assert(!text.includes("nobody will finish"), text);
  await call(swamp, "dispatch", await expected(swamp));
  assertEquals(swamp.logs.at(-1)?.props?.dispatchId, 3);
});

// --- holds (swamp-club #5564) ---------------------------------------------------

Deno.test("hold: status shows the hold and stops the driver; dispatch is refused until release", async () => {
  const swamp = await started();
  const before = (await runOf(swamp)).journal.length;
  await call(swamp, "hold", {
    reason: "waiting on the team's API decision",
    onBehalfOf: "Sam",
  });
  const wrote = String(swamp.logs.at(-1)?.props?.summary);
  assert(wrote.startsWith("held\n"), wrote);
  assert(!wrote.includes("no onBehalfOf"), wrote);
  assert(
    wrote.includes(
      "HELD by sam (via user:alice) since ",
    ) && wrote.includes(": waiting on the team's API decision"),
    wrote,
  );
  assert(wrote.includes("next: the work item is held by sam"), wrote);
  const run = await runOf(swamp);
  assertEquals(run.journal.length, before + 1);
  assertEquals(run.stage, "plan");

  await call(swamp, "status");
  const status = swamp.logs.at(-1)?.props?.status as {
    hold: { reason: string; since: string; by: string } | null;
  };
  assertEquals(status.hold?.reason, "waiting on the team's API decision");
  assertEquals(status.hold?.by, "sam (via user:alice)");
  await call(swamp, "stage");
  const stage = swamp.logs.at(-1)?.props?.stage as {
    hold: { reason: string } | null;
    next: string;
  };
  assertEquals(stage.hold?.reason, "waiting on the team's API decision");
  assert(stage.next.startsWith("the work item is held"), stage.next);

  await assertRejects(
    async () =>
      await call(swamp, "dispatch", {
        driverId: "w1",
        ...await expected(swamp),
      }),
    Error,
    "held by sam (via user:alice)",
  );
  assertEquals((await runOf(swamp)).dispatches, []);

  // The same reason again writes nothing.
  await call(swamp, "hold", {
    reason: "waiting on the team's API decision",
    onBehalfOf: "sam",
  });
  assert(
    String(swamp.logs.at(-1)?.props?.summary).startsWith(
      "already held for this reason; nothing written",
    ),
  );
  assertEquals((await runOf(swamp)).journal.length, before + 1);

  await call(swamp, "release", { ...await expected(swamp) });
  const released = String(swamp.logs.at(-1)?.props?.summary);
  assert(released.startsWith("released"), released);
  assert(released.includes("no onBehalfOf"), released);
  assert(!released.includes("HELD"), released);
  await call(swamp, "release");
  assert(
    String(swamp.logs.at(-1)?.props?.summary).startsWith(
      "not held; nothing written",
    ),
  );
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  assertEquals((await runOf(swamp)).dispatches.length, 1);
});

Deno.test("hold: the expectation is all three or none, and a finished work item cannot be held", async () => {
  const swamp = await started();
  await assertRejects(
    async () =>
      await call(swamp, "hold", { reason: "r", expectedStage: "plan" }),
    Error,
    "or none",
  );
  await assertRejects(
    async () =>
      await call(swamp, "hold", {
        reason: "r",
        ...await expected(swamp),
        expectedCycle: "9",
      }),
    Error,
    "stale",
  );
  await assertRejects(async () => await call(swamp, "hold", {}));
  await call(swamp, "approve", {
    gateId: "abandon-confirmation",
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "abandon",
    ...await expected(swamp),
  });
  await assertRejects(
    async () => await call(swamp, "hold", { reason: "r" }),
    Error,
    "only an active work item",
  );
});

// --- the next step as data (swamp-club #5402) ----------------------------------

Deno.test("next: writes the next record, the data the next: line is rendered from, and writes nothing again until it changes", async () => {
  const swamp = await started();
  await call(swamp, "next");
  const records = () => swamp.resources.get(ITEM)?.get("next") ?? [];
  assertEquals(records().length, 1);
  const first = records()[0] as { kind: string; text: string };
  assertEquals(first.kind, "dispatch");
  assertEquals(swamp.logs.at(-1)?.props?.written, true);
  // status --json carries the same record, and its short next: line is it.
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(view.next, first);

  const writes = swamp.versionsWritten(ITEM);
  await call(swamp, "next");
  assertEquals(records().length, 1);
  assertEquals(swamp.versionsWritten(ITEM), writes);
  assertEquals(swamp.logs.at(-1)?.props?.written, false);
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "unchanged since the last next record",
    ),
  );

  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  await call(swamp, "next");
  assertEquals(records().length, 2);
  const second = records()[1] as {
    kind: string;
    openDispatch: { id: number; driverId: string };
  };
  assertEquals(second.kind, "finish-dispatch");
  assertEquals(second.openDispatch.id, 1);
  assertEquals(second.openDispatch.driverId, "w1");
  assertEquals(model.methods.next.kind, "read");
});

Deno.test("next: with a driverId writes that driver's own next-<driverId> record, leaves the shared one alone, and writes nothing again until it changes (#5746)", async () => {
  const swamp = await started();
  const named = (name: string) => swamp.resources.get(ITEM)?.get(name) ?? [];
  await call(swamp, "next");
  assertEquals(named("next").length, 1);

  await call(swamp, "next", { driverId: "nightly" });
  assertEquals(named("next-nightly").length, 1);
  assertEquals(named("next-nightly")[0], named("next")[0]);
  assertEquals(swamp.logs.at(-1)?.props?.written, true);
  // Its own spec, so data.latest(item, "next") stays unambiguous in swamp.
  const specs = await swamp.context(ITEM).readModelData?.(ITEM, "driver-next");
  assertEquals(specs?.map((r) => r.name), ["next-nightly"]);

  const writes = swamp.versionsWritten(ITEM);
  await call(swamp, "next", { driverId: "nightly" });
  assertEquals(swamp.versionsWritten(ITEM), writes);
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      "unchanged since the last next-nightly record",
    ),
  );

  // The answer changes: only the driver that reads again sees it. The
  // shared record and another driver's stay as they were.
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  await call(swamp, "next", { driverId: "hook" });
  assertEquals(named("next-hook").length, 1);
  assertEquals(
    (named("next-hook")[0] as { kind: string }).kind,
    "finish-dispatch",
  );
  assertEquals(named("next").length, 1);
  assertEquals(named("next-nightly").length, 1);
  assertEquals((named("next-nightly")[0] as { kind: string }).kind, "dispatch");
});

Deno.test("next: a driverId swamp would refuse in a data name is refused before anything is read; any other is taken (#5746)", async () => {
  const swamp = await started();
  for (const driverId of ["ci/main", "a..b", "a\\b", "x\0y"]) {
    await assertRejects(
      async () => await call(swamp, "next", { driverId }),
      Error,
      "must not contain",
    );
  }
  // Ids 2026.12.11.1 took keep working.
  for (const driverId of ["Sweep-Team", "ci.finish", "x".repeat(80)]) {
    await call(swamp, "next", { driverId });
    assertEquals(swamp.resources.get(ITEM)?.has(`next-${driverId}`), true);
  }
});

Deno.test("next: stage --json carries the record beside its next: line", async () => {
  const swamp = await started();
  await call(swamp, "stage");
  const read = swamp.logs.at(-1)?.props?.stage as {
    next: string;
    nextStep: { kind: string; text: string };
  };
  assertEquals(read.nextStep.kind, "dispatch");
  assertEquals(read.nextStep.text, read.next);
});

Deno.test("dispatch exclusive: refused, writing nothing, while another dispatch of the stage is open; the one it supersedes aside", async () => {
  const swamp = await started();
  await call(swamp, "dispatch", { driverId: "w1", ...await expected(swamp) });
  const writes = swamp.versionsWritten(ITEM);
  await assertRejects(
    async () =>
      await call(swamp, "dispatch", {
        driverId: "w2",
        exclusive: "true",
        ...await expected(swamp),
      }),
    Error,
    "exclusive: dispatch 1 of stage 'plan' is open (driver 'w1'); nothing " +
      "was dispatched",
  );
  assertEquals(swamp.versionsWritten(ITEM), writes);
  await call(swamp, "dispatch", {
    driverId: "w1",
    supersedes: "1",
    exclusive: "true",
    ...await expected(swamp),
  });
  const run = await runOf(swamp);
  assertEquals(run.dispatches.map((d) => d.outcome?.value ?? "open"), [
    "interrupted",
    "open",
  ]);
});
