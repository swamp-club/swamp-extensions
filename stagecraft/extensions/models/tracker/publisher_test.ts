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
import {
  contextStore,
  type FakeSwamp,
  fakeSwamp,
  loadRun,
  startWorkItem,
  testEnv,
} from "../_lib/engine/tracker_testing.ts";
import {
  TRACKED_ITEM,
  trackedDefinition,
  trackedItem,
} from "../_lib/tracker/core/test_support.ts";
import type { TrackerAdapter } from "../_lib/tracker/core/adapter.ts";
import {
  type TrackerContext,
  trackerMethods,
} from "../_lib/tracker/core/tracker_methods.ts";
import { RoundRecordSchema } from "../_lib/tracker/core/round_method.ts";
import { model as publisher } from "./publisher.ts";
import {
  PUBLISH_LIMIT_REACHED,
  PUBLISH_NOT_RUN,
} from "../_lib/engine/tracker.ts";

// The publisher against a tracker written as a separate extension: a model
// with only describe and operate, here over an in-memory tracker. The
// workflow's calls are made by hand, as publish_trace_test.ts does.

const PUBLISHER = "tracker";
const EXTERNAL = "acme-tracker";

/** A third party's tracker model: describe and operate, nothing else. */
function external() {
  const writes: string[] = [];
  const statuses = new Map<string, string>();
  const adapter: TrackerAdapter = {
    tracker: "acme",
    origin: "snapshot",
    capabilities: {},
    create: (draft) => {
      writes.push(`create ${draft.type}: ${draft.title}`);
      return Promise.resolve({
        id: "a-9",
        display: "A-9",
        title: draft.title,
        status: { id: "s", name: "Todo" },
        relations: [],
      });
    },
    fetchIssue: (id) =>
      Promise.resolve({
        id,
        display: id.toUpperCase(),
        title: "A ticket",
        status: { id: "s", name: statuses.get(id) ?? "Todo" },
        relations: [],
      }),
    comment: (id, body) => {
      writes.push(`comment ${id}: ${body.split("\n")[0]}`);
      return Promise.resolve({ id: `c${writes.length}` });
    },
    setStatus: (id, name) => {
      writes.push(`status ${id}: ${name}`);
      statuses.set(id, name);
      return Promise.resolve({ changed: true, status: { id: name, name } });
    },
    relate: () => Promise.reject(new Error("not used")),
    unrelate: () => Promise.reject(new Error("not used")),
  };
  const { describe, operate } = trackerMethods({
    tracker: "acme",
    adapter: () => adapter,
    statuses: () => ({}),
  });
  return { writes, model: { describe, operate } };
}

function setup(swamp: FakeSwamp) {
  swamp.globalArgs.set(PUBLISHER, {
    tracker: EXTERNAL,
    statuses: { in_progress: "Doing", in_review: "Review", shipped: "Done" },
  });
}

type Method = {
  arguments: { parse(v: unknown): unknown };
  execute: (args: never, ctx: TrackerContext) => Promise<unknown>;
};

const call = async (
  method: Method,
  ctx: TrackerContext,
  input: Record<string, unknown>,
) => await method.execute(method.arguments.parse(input) as never, ctx);

/** A shipped workflow's calls, by hand: rounds, each with its operate calls
 * (stopping at the first that failed) and its read, then the check. */
async function byWorkflow(
  swamp: FakeSwamp,
  tracker: ReturnType<typeof external>,
  args: Record<string, unknown>,
  record: string,
) {
  for (let n = 0; n < 20; n++) {
    await call(publisher.methods.round, swamp.context(PUBLISHER), args);
    const state = RoundRecordSchema.parse(
      swamp.resources.get(PUBLISHER)?.get(record)?.at(-1),
    );
    if (state.done) break;
    for (const op of [...state.ops, ...state.reads]) {
      const prev = swamp.resources.get(EXTERNAL)?.get(op.prev)?.at(-1);
      if (op.prev !== "" && prev?.ok !== true) break;
      await call(tracker.model.operate, swamp.context(EXTERNAL), {
        operation: op.operation,
        request: op.request,
        answer: op.answer,
        run: args.run,
      });
    }
  }
  await call(publisher.methods.round, swamp.context(PUBLISHER), {
    ...args,
    check: true,
  });
}

/** The publish workflow's calls, by hand. */
async function publishByWorkflow(
  swamp: FakeSwamp,
  tracker: ReturnType<typeof external>,
  run: string,
) {
  await byWorkflow(
    swamp,
    tracker,
    { kind: "publish", workItem: TRACKED_ITEM, run },
    `round-publish-${run}`,
  );
}

Deno.test("publisher: publishes to a tracker that has only describe and operate, keeping the ledger and cursor itself", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  const item = await trackedItem(swamp, { acme: "a-1" });
  await item.advance("submit");
  await publishByWorkflow(swamp, tracker, "run-1");
  assertEquals(tracker.writes, [
    "comment a-1: **tracked-abcdefgh** started in factory `tracked-factory`, at stage **write**.",
    "comment a-1: **tracked-abcdefgh** entered **review** (cycle 1) by `submit`.",
    "comment a-1: **tracked-abcdefgh** is waiting on a person in **review**:",
    "status a-1: Review",
  ]);
  const own = [...swamp.resources.get(PUBLISHER)?.keys() ?? []];
  assert(own.includes(`cursor-${TRACKED_ITEM}`));
  assert(own.some((name) => name.startsWith("delivery-publish-comment-")));
  const theirs = [...swamp.resources.get(EXTERNAL)?.keys() ?? []];
  assert(theirs.every((n) => n === "description" || n.startsWith("answer-")));

  // A second run finds everything delivered and writes nothing.
  await item.approve("ship-approval");
  await item.advance("ship");
  await publishByWorkflow(swamp, tracker, "run-2");
  assertEquals(tracker.writes.slice(4), [
    "comment a-1: **tracked-abcdefgh**: user:alice approved `ship-approval` in **review**.",
    "comment a-1: **tracked-abcdefgh** finished at **done** by `ship`.",
    "status a-1: Done",
  ]);
  await publishByWorkflow(swamp, tracker, "run-3");
  assertEquals(tracker.writes.length, 7);
});

Deno.test("publisher: refuses a tracker that has not described itself, naming the command", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  await trackedItem(swamp, { acme: "a-1" });
  const error = await assertRejects(() =>
    call(publisher.methods.round, swamp.context(PUBLISHER), {
      kind: "publish",
      workItem: TRACKED_ITEM,
      run: "r",
    })
  );
  assert(
    (error as Error).message.includes(
      `swamp behavior run ${EXTERNAL} describe`,
    ),
  );
});

Deno.test("publisher: refuses a tracker that speaks another contract version", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  const description = swamp.resources.get(EXTERNAL)?.get("description");
  description?.push({ ...description.at(-1), contract: 99 });
  await trackedItem(swamp, { acme: "a-1" });
  const error = await assertRejects(() =>
    call(publisher.methods.round, swamp.context(PUBLISHER), {
      kind: "publish",
      workItem: TRACKED_ITEM,
      run: "r",
    })
  );
  assert((error as Error).message.includes("contract 99"));
});

Deno.test("publisher: create files the ticket on the tracker once, and records its snapshot", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  await byWorkflow(swamp, tracker, {
    kind: "create",
    run: "run-c",
    title: "Broken login",
    type: "bug",
  }, "round-create-run-c");
  assertEquals(tracker.writes, ["create bug: Broken login"]);
  const snapshot = swamp.resources.get(PUBLISHER)?.get("issue-a-9")?.at(-1);
  assertEquals([snapshot?.origin, snapshot?.tracker, snapshot?.title], [
    "snapshot",
    "acme",
    "Broken login",
  ]);
});

Deno.test("publisher: claim reads the ticket from the tracker and reserves a key on the publisher", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  swamp.factory("acme-factory", trackedDefinition(), {
    tracker: PUBLISHER,
  });
  await byWorkflow(swamp, tracker, {
    kind: "claim",
    run: "run-k",
    issue: "a-7",
    factory: "acme-factory",
  }, "round-claim-run-k");
  const claim = swamp.resources.get(PUBLISHER)?.get("ticket-a-7")?.at(-1);
  assertEquals(claim?.key, "a-7");
  assert(swamp.resources.get(PUBLISHER)?.has("issue-a-7"));
  assertEquals(tracker.writes, []);
  // The round's record says what start-from-ticket's start step reads
  // (swamp-club #4987).
  const record = (run: string) =>
    RoundRecordSchema.parse(
      swamp.resources.get(PUBLISHER)?.get(`round-claim-${run}`)?.at(-1),
    ).claim;
  assertEquals(record("run-k"), {
    start: true,
    key: "a-7",
    factory: "acme-factory",
    issue: "a-7",
    display: "A-7",
    title: "A ticket",
    externalRefs: { acme: "a-7", "acme.display": "A-7" },
  });

  // A plain start of the claimed key with no refs takes the claim's ticket
  // from the publisher's index: the binding's kind is the tracker's own.
  await startWorkItem(
    swamp.context("a-7"),
    { factory: "acme-factory" },
    testEnv(),
  );
  const run = await loadRun(contextStore(swamp.context("a-7")));
  assertEquals(run?.externalRefs, { acme: "a-7", "acme.display": "A-7" });

  // Claimed again once started: the work item at work, nothing to start.
  await byWorkflow(swamp, tracker, {
    kind: "claim",
    run: "run-k2",
    issue: "a-7",
  }, "round-claim-run-k2");
  assertEquals(record("run-k2")?.start, false);
  assertEquals(record("run-k2")?.key, "a-7");
  assertEquals(record("run-k2")?.stage, "write");

  // A dry run of another ticket starts nothing either.
  await byWorkflow(swamp, tracker, {
    kind: "claim",
    run: "run-k3",
    issue: "a-8",
    dryRun: true,
  }, "round-claim-run-k3");
  assertEquals(record("run-k3")?.start, false);
  assertEquals(record("run-k3")?.key, undefined);
});

Deno.test("publisher: a round that fails stops its run with no calls left to make, and the check says why", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  const item = await trackedItem(swamp, { acme: "a-1" });
  await item.advance("submit");
  const args = { kind: "publish", workItem: TRACKED_ITEM, run: "run-x" };
  const record = () =>
    RoundRecordSchema.parse(
      swamp.resources.get(PUBLISHER)?.get("round-publish-run-x")?.at(-1),
    );
  await call(publisher.methods.round, swamp.context(PUBLISHER), args);
  const first = record();
  assert(
    first.ops.length + first.reads.length > 0,
    "the first round planned calls",
  );
  // The tracker's description is gone before the next round.
  swamp.resources.get(EXTERNAL)?.delete("description");
  await assertRejects(() =>
    call(publisher.methods.round, swamp.context(PUBLISHER), args)
  );
  const stopped = record();
  assertEquals([stopped.ops, stopped.reads], [[], []]);
  assert(stopped.error?.includes("has not described itself"), stopped.error);
  const check = await assertRejects(() =>
    call(publisher.methods.round, swamp.context(PUBLISHER), {
      ...args,
      check: true,
    })
  );
  assert((check as Error).message.includes("has not described itself"));
});

Deno.test("publisher: a tracker's answer that breaks the contract stops the run, naming what is wrong", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  const item = await trackedItem(swamp, { acme: "a-1" });
  await item.advance("submit");
  // The tracker answers every write with a result that has no id.
  const operate = tracker.model.operate;
  const broken = {
    ...operate,
    execute: async (
      args: Parameters<typeof operate.execute>[0],
      ctx: TrackerContext,
    ) => {
      const out = await operate.execute(args, ctx);
      const name = args.answer;
      const versions = swamp.resources.get(EXTERNAL)?.get(name);
      const last = versions?.at(-1);
      if (last?.ok === true && last.operation === "comment") {
        versions?.push({ ...last, result: { url: "u" } });
      }
      return out;
    },
  };
  const error = await assertRejects(() =>
    byWorkflow(
      swamp,
      { ...tracker, model: { ...tracker.model, operate: broken } },
      { kind: "publish", workItem: TRACKED_ITEM, run: "run-b" },
      "round-publish-run-b",
    )
  );
  assert(
    (error as Error).message.includes(
      "comment answer does not meet the contract",
    ),
    (error as Error).message,
  );
});

// ---------------------------------------------------------------------------
// The publisher's publish (swamp-club #4996): the same run in its own
// process, the tracker's operate called through runModel, as a work-item
// write runs it on a v3 datastore with no serve.
// ---------------------------------------------------------------------------

/** The publisher's context with a runModel that runs the tracker's operate,
 * as swamp's does in the write's process; `answer` replaces what it does. */
function withRunModel(
  swamp: FakeSwamp,
  tracker: ReturnType<typeof external>,
  answer?: (
    options: { definition: string; arguments?: Record<string, unknown> },
  ) => Promise<{ ok: boolean; error?: { message: string } }> | undefined,
) {
  const calls: string[] = [];
  const runModel = async (
    options: {
      definition: string;
      method: string;
      arguments?: Record<string, unknown>;
    },
  ) => {
    calls.push(`${options.definition}.${options.method}`);
    const own = answer?.(options);
    if (own !== undefined) return await own;
    await call(tracker.model.operate, swamp.context(EXTERNAL), {
      ...options.arguments,
    });
    return { ok: true };
  };
  return {
    calls,
    ctx: Object.assign(swamp.context(PUBLISHER), { runModel }),
  };
}

async function publishing(swamp: FakeSwamp) {
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  const item = await trackedItem(swamp, { acme: "a-1" });
  await item.advance("submit");
  return { tracker, item };
}

Deno.test("publisher publish: delivers in its own process what the workflow delivers, calling operate through runModel, and a re-run delivers only what is new", async () => {
  const swamp = fakeSwamp();
  const { tracker, item } = await publishing(swamp);
  const { calls, ctx } = withRunModel(swamp, tracker);
  await call(publisher.methods.publish, ctx, {
    workItem: TRACKED_ITEM,
    quiet: true,
  });
  assertEquals(tracker.writes, [
    "comment a-1: **tracked-abcdefgh** started in factory `tracked-factory`, at stage **write**.",
    "comment a-1: **tracked-abcdefgh** entered **review** (cycle 1) by `submit`.",
    "comment a-1: **tracked-abcdefgh** is waiting on a person in **review**:",
    "status a-1: Review",
  ]);
  assert(calls.length > 0 && calls.every((c) => c === `${EXTERNAL}.operate`));
  assert(
    swamp.resources.get(PUBLISHER)?.has(`cursor-${TRACKED_ITEM}`),
    "the publisher keeps the cursor",
  );

  await item.approve("ship-approval");
  await item.advance("ship");
  await call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM });
  assertEquals(tracker.writes.length, 7);
  await call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM });
  assertEquals(tracker.writes.length, 7, "nothing new");
});

Deno.test("publisher publish: an approval and a dispatch override recorded onBehalfOf by a caller with no principal name the person", async () => {
  const swamp = fakeSwamp();
  setup(swamp);
  const tracker = external();
  await tracker.model.describe.execute({}, swamp.context(EXTERNAL));
  // write is agent work with one dispatch a cycle, so a second dispatch
  // parks for a dispatch override.
  const doc = trackedDefinition() as { stages: Record<string, unknown>[] };
  doc.stages[0] = {
    ...doc.stages[0],
    work: { mode: "interactive", systemPrompt: "Do the work." },
    maxDispatchesPerCycle: 1,
  };
  const item = await trackedItem(swamp, { acme: "a-1" }, doc);
  assert(await item.tryDispatch());
  assert(!(await item.tryDispatch()), "parked at the dispatch cap");
  // A poller turning ticket comments into gate commands: no principal.
  const poller = { initiatedBy: "", onBehalfOf: "Sam" };
  await item.grantDispatch(poller);
  await item.advance("submit");
  await item.approve("ship-approval", poller);
  const { ctx } = withRunModel(swamp, tracker);
  await call(publisher.methods.publish, ctx, {
    workItem: TRACKED_ITEM,
    quiet: true,
  });
  const notices = tracker.writes.filter((w) =>
    w.includes("granted") || w.includes("approved")
  );
  assertEquals(notices, [
    "comment a-1: **tracked-abcdefgh**: `sam` granted a dispatch override in **write**.",
    "comment a-1: **tracked-abcdefgh**: `sam` approved `ship-approval` in **review**.",
  ]);
});

Deno.test("publisher publish: a tracker swamp will not run from stagecraft fails with the not-run marker and writes nothing", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  const { ctx } = withRunModel(swamp, tracker, () =>
    Promise.resolve({
      ok: false,
      error: {
        message: 'Extension "@swamp/stagecraft" cannot invoke behavior ' +
          'type "@acme/t/t" from extension "@acme/t" — add "@acme/t" to ' +
          "dependencies in manifest.yaml.",
      },
    }));
  const error = await assertRejects(() =>
    call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM })
  );
  const message = (error as Error).message;
  assert(message.startsWith(PUBLISH_NOT_RUN), message);
  assert(message.includes("swamp #4997"), message);
  assertEquals(tracker.writes, []);
  // The run's round record says it stopped, as any early stop does.
  const rounds = [...swamp.resources.get(PUBLISHER)?.entries() ?? []].filter((
    [name],
  ) => name.startsWith("round-publish-"));
  assertEquals(rounds.length, 1);
  const stopped = RoundRecordSchema.parse(rounds[0][1].at(-1));
  assert(stopped.error?.includes("swamp #4997"), stopped.error);
  assertEquals([stopped.ops, stopped.reads], [[], []]);
});

Deno.test("publisher publish: a tracker's own failure that uses swamp's words is a failure, not a refusal", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  const { ctx } = withRunModel(swamp, tracker, () =>
    Promise.resolve({
      ok: false,
      error: {
        message: 'upstream said: Extension "x" cannot invoke y from ' +
          'extension "z"',
      },
    }));
  const error = await assertRejects(() =>
    call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM })
  );
  const message = (error as Error).message;
  assert(!message.startsWith(PUBLISH_NOT_RUN), message);
  assert(message.includes(`'${EXTERNAL}' failed its`), message);
});

Deno.test("publisher publish: a time limit too long for a timer is no limit, not an instant one", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  const { ctx } = withRunModel(swamp, tracker);
  await call(publisher.methods.publish, ctx, {
    workItem: TRACKED_ITEM,
    timeLimit: 10 ** 9,
    requestTimeout: 10 ** 9,
  });
  assertEquals(tracker.writes.length, 4, tracker.writes.join("\n"));
});

Deno.test("publisher publish: an operate that throws stops the run, and the check says why", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  const { ctx } = withRunModel(
    swamp,
    tracker,
    () => Promise.resolve({ ok: false, error: { message: "boom" } }),
  );
  const error = await assertRejects(() =>
    call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM })
  );
  assert(
    (error as Error).message.includes(`'${EXTERNAL}' failed its`),
    (error as Error).message,
  );
  assert((error as Error).message.includes("boom"));
});

Deno.test("publisher publish: an operate that does not answer stops at the request timeout; one past the time limit fails with the limit marker; the next publish carries on", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  // Never answers.
  const stalled = withRunModel(swamp, tracker, () => new Promise(() => {}));
  let started = Date.now();
  const late = await assertRejects(() =>
    call(publisher.methods.publish, stalled.ctx, {
      workItem: TRACKED_ITEM,
      timeLimit: 5,
      requestTimeout: 0.05,
    })
  );
  assert(Date.now() - started < 2_000, `took ${Date.now() - started} ms`);
  assert(
    /did not answer its fetch_issue in 0\.05s/.test((late as Error).message),
    (late as Error).message,
  );
  assert(!(late as Error).message.startsWith(PUBLISH_LIMIT_REACHED));

  started = Date.now();
  const limit = await assertRejects(() =>
    call(publisher.methods.publish, stalled.ctx, {
      workItem: TRACKED_ITEM,
      timeLimit: 0.05,
      requestTimeout: 10,
    })
  );
  assert(Date.now() - started < 2_000, `took ${Date.now() - started} ms`);
  assert(
    (limit as Error).message.startsWith(PUBLISH_LIMIT_REACHED),
    (limit as Error).message,
  );
  assertEquals(tracker.writes, []);

  // Each answer slow, but the whole publish past its limit after the first.
  let first = true;
  const slow = withRunModel(swamp, tracker, (options) => {
    if (first) {
      first = false;
      return undefined;
    }
    return new Promise((resolve) =>
      setTimeout(async () => {
        await call(tracker.model.operate, swamp.context(EXTERNAL), {
          ...options.arguments,
        });
        resolve({ ok: true });
      }, 200)
    );
  });
  const partly = await assertRejects(() =>
    call(publisher.methods.publish, slow.ctx, {
      workItem: TRACKED_ITEM,
      timeLimit: 0.1,
    })
  );
  assert((partly as Error).message.startsWith(PUBLISH_LIMIT_REACHED));
  // Let the abandoned call finish, as swamp would not.
  await new Promise((resolve) => setTimeout(resolve, 300));
  const { ctx } = withRunModel(swamp, tracker);
  await call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM });
  assertEquals(tracker.writes.length, 4, tracker.writes.join("\n"));
});

Deno.test("publisher publish: refuses with the not-run marker where the context has no runModel", async () => {
  const swamp = fakeSwamp();
  await publishing(swamp);
  const error = await assertRejects(() =>
    call(publisher.methods.publish, swamp.context(PUBLISHER), {
      workItem: TRACKED_ITEM,
    })
  );
  assert((error as Error).message.startsWith(PUBLISH_NOT_RUN));
});

Deno.test("publisher publish: a runModel that throws is the call failing: the run stops with its record stopped", async () => {
  const swamp = fakeSwamp();
  const { tracker } = await publishing(swamp);
  const { ctx } = withRunModel(
    swamp,
    tracker,
    () => Promise.reject(new Error("socket closed")),
  );
  const error = await assertRejects(() =>
    call(publisher.methods.publish, ctx, { workItem: TRACKED_ITEM })
  );
  assert((error as Error).message.includes("socket closed"));
  const rounds = [...swamp.resources.get(PUBLISHER)?.entries() ?? []].filter((
    [name],
  ) => name.startsWith("round-publish-"));
  const stopped = RoundRecordSchema.parse(rounds[0][1].at(-1));
  assert(stopped.error?.includes("socket closed"), stopped.error);
});
