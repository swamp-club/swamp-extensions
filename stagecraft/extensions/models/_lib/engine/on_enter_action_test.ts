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
import { DefinitionSchema } from "./definition_schema.ts";
import {
  type OnEnterCallContext,
  type OnEnterRun,
  type OnEnterRunner,
  type OnEnterSeams,
  RUN_ON_ENTER_WORKFLOW,
  swampOnEnterRunner,
} from "./on_enter_action.ts";
import type { RunModel } from "./publish_after_write.ts";
import { fakeSwamp } from "./fake_swamp.ts";
import { systemEnv } from "./run_ops.ts";
import { contextStore, loadRun } from "./run_store.ts";
import type { RunRecord } from "./run_record.ts";
import {
  advanceMethod,
  describeStatus,
  type MethodContextLike,
  resetMethod,
  runOnEnterMethod,
  startWorkItem,
  type WriteEnv,
} from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// A terminal stage's onEnter call (swamp-club #5095): the definition field,
// the runner with its process boundary faked, and the write path with the
// runner stubbed.
// ---------------------------------------------------------------------------

const ITEM = "fin-1";

/** A work stage, a done stage and a global abandon, both terminal stages
 * with an onEnter call. */
function definition(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: 5,
    stages: [
      {
        id: "work",
        initial: true,
        transitions: [{ name: "finish", to: "done" }],
      },
      {
        id: "done",
        terminal: true,
        tracker: { status: "closed" },
        onEnter: {
          workflow: { name: "clear-dependents" },
          inputsSchema: {
            type: "object",
            properties: { _stagecraft: { type: "object" } },
          },
        },
      },
      {
        id: "abandoned",
        terminal: true,
        tracker: { status: "cancelled" },
        onEnter: {
          behavior: {
            behaviorIdOrName: "board",
            methodName: "comment",
            inputs: { body: "abandoned" },
            passAsInputs: ["issue"],
          },
          let: { issue: 'item.externalRefs["builtin"]' },
        },
      },
    ],
    globalTransitions: [{ name: "abandon", to: "abandoned", manual: true }],
    ...overrides,
  };
}

// --- the definition ----------------------------------------------------------

Deno.test("definition: onEnter is accepted on a terminal stage with one call", () => {
  assert(DefinitionSchema.safeParse(definition()).success);
});

Deno.test("definition: onEnter on a stage that is not terminal is refused, and says the stage's own work does that", () => {
  const def = definition();
  (def.stages[0] as Record<string, unknown>).onEnter = {
    workflow: { name: "x" },
  };
  const parsed = DefinitionSchema.safeParse(def);
  assert(!parsed.success);
  const message = parsed.error.issues.map((i) => i.message).join("\n");
  assert(message.includes("onEnter is for terminal stages"), message);
  assert(message.includes("stage's own work"), message);
});

Deno.test("definition: onEnter takes exactly one of workflow or behavior, and checks its let values", () => {
  for (
    const onEnter of [
      {},
      {
        workflow: { name: "a" },
        behavior: { behaviorIdOrName: "b", methodName: "m" },
      },
    ]
  ) {
    const def = definition();
    (def.stages[1] as Record<string, unknown>).onEnter = onEnter;
    const parsed = DefinitionSchema.safeParse(def);
    assert(!parsed.success);
    assert(
      parsed.error.issues.some((i) =>
        i.message === "onEnter takes one of workflow or behavior"
      ),
    );
  }
  const def = definition();
  (def.stages[1] as Record<string, unknown>).onEnter = {
    workflow: { name: "{{missing}}", passAsInputs: ["nope"] },
  };
  const parsed = DefinitionSchema.safeParse(def);
  assert(!parsed.success);
  const message = parsed.error.issues.map((i) => i.message).join("\n");
  assert(message.includes("{{missing}} is not a declared let value"), message);
  assert(message.includes("'nope' is not a declared let value"), message);
});

// --- the runner ----------------------------------------------------------------

function seams(
  overrides: Partial<OnEnterSeams> = {},
): OnEnterSeams & {
  calls: { args: string[]; env: Record<string, string>; stdin: string }[];
} {
  const calls: {
    args: string[];
    env: Record<string, string>;
    stdin: string;
  }[] = [];
  return {
    calls,
    execPath: () => "/usr/local/bin/swamp",
    env: () => ({
      HOME: "/home/me",
      SWAMP_REPO_DIR: "/somewhere/else",
      SWAMP_SERVE_URL: "ws://serve.example:9090",
    }),
    repoKind: () => Promise.resolve("repo" as const),
    spawn: (_binary, args, env, stdin) => {
      calls.push({ args, env, stdin });
      return Promise.resolve({ code: 0, stdout: "{}", stderr: "" });
    },
    timeoutMs: 1000,
    inProcessLimitMs: 1000,
    ...overrides,
  };
}

const WORKFLOW_CALL: OnEnterCallContext = {
  call: { inputs: { a: 1 }, workflow: "clear-dependents" },
  workItem: ITEM,
  repoDir: "/repo",
};

const BEHAVIOR_CALL: OnEnterCallContext = {
  call: {
    inputs: { body: "x" },
    behavior: { behaviorIdOrName: "board", methodName: "comment" },
  },
  workItem: ITEM,
  repoDir: "/repo",
};

function runModelStub(answer: { ok: boolean; error?: { message: string } }) {
  const calls: Parameters<RunModel>[0][] = [];
  const runModel: RunModel = (options) => {
    calls.push(options);
    return Promise.resolve(answer);
  };
  return { calls, runModel };
}

Deno.test("runner: a workflow runs in a child swamp on the method's repository, its inputs on stdin", async () => {
  const s = seams();
  assertEquals(await swampOnEnterRunner(s)(WORKFLOW_CALL), {
    outcome: "succeeded",
  });
  const [{ args, env, stdin }] = s.calls;
  assertEquals(args, [
    "workflow",
    "run",
    "clear-dependents",
    "--repo-dir",
    "/repo",
    "--stdin",
    "--json",
  ]);
  assertEquals(JSON.parse(stdin), { a: 1 });
  assertEquals(env.SWAMP_REPO_DIR, undefined);
  assertEquals(env.SWAMP_SERVE_URL, undefined);
});

Deno.test("runner: a behavior runs in this process through runModel, on v2 and v3", async () => {
  for (const kind of ["repo", "v3"] as const) {
    const s = seams({ repoKind: () => Promise.resolve(kind) });
    const rm = runModelStub({ ok: true });
    assertEquals(
      await swampOnEnterRunner(s)({ ...BEHAVIOR_CALL, runModel: rm.runModel }),
      { outcome: "succeeded" },
    );
    assertEquals(rm.calls, [{
      definition: "board",
      method: "comment",
      arguments: { body: "x" },
    }]);
    assertEquals(s.calls, []);
  }
});

Deno.test("runner: a behavior runModel refuses for another collective runs in a child swamp instead, literally", async () => {
  const s = seams();
  const rm = runModelStub({
    ok: false,
    error: {
      message: 'Extension "@swamp/stagecraft" cannot invoke behavior type ' +
        "@acme/x: add it to dependencies in manifest.yaml",
    },
  });
  assertEquals(
    await swampOnEnterRunner(s)({ ...BEHAVIOR_CALL, runModel: rm.runModel }),
    { outcome: "succeeded" },
  );
  assertEquals(s.calls[0].args, [
    "model",
    "method",
    "run",
    "board",
    "comment",
    "--literal-inputs",
    "--repo-dir",
    "/repo",
    "--stdin",
    "--json",
  ]);
});

Deno.test("runner: a behavior whose inputs hold ${{ runs in a child swamp, which takes them literally", async () => {
  const s = seams();
  const rm = runModelStub({ ok: true });
  assertEquals(
    await swampOnEnterRunner(s)({
      ...BEHAVIOR_CALL,
      call: {
        ...BEHAVIOR_CALL.call,
        inputs: { body: { text: "see ${{ vault.get(v, k) }}" } },
      },
      runModel: rm.runModel,
    }),
    { outcome: "succeeded" },
  );
  assertEquals(rm.calls, []);
  assert(s.calls[0].args.includes("--literal-inputs"));
});

Deno.test("runner: a failing behavior is failed with its message; one past the limit timed out", async () => {
  const failing = runModelStub({ ok: false, error: { message: "boom\nmore" } });
  assertEquals(
    await swampOnEnterRunner(seams())({
      ...BEHAVIOR_CALL,
      runModel: failing.runModel,
    }),
    { outcome: "failed", reason: "boom" },
  );
  const never: RunModel = () => new Promise(() => {});
  const run = await swampOnEnterRunner(seams({ inProcessLimitMs: 5 }))({
    ...BEHAVIOR_CALL,
    runModel: never,
  });
  assertEquals(run.outcome, "timed_out");
});

Deno.test("runner: on v3 a workflow goes through SWAMP_SERVE_URL, and without one does not run and names run-on-enter", async () => {
  const served = seams({ repoKind: () => Promise.resolve("v3" as const) });
  assertEquals(await swampOnEnterRunner(served)(WORKFLOW_CALL), {
    outcome: "succeeded",
  });
  assertEquals(served.calls[0].args.slice(3, 5), [
    "--server",
    "ws://serve.example:9090",
  ]);
  const alone = seams({
    repoKind: () => Promise.resolve("v3" as const),
    env: () => ({ HOME: "/home/me" }),
  });
  const run = await swampOnEnterRunner(alone)(WORKFLOW_CALL);
  assertEquals(run.outcome, "not_run");
  assert(run.reason?.includes(RUN_ON_ENTER_WORKFLOW), run.reason);
  assertEquals(alone.calls, []);
});

Deno.test("runner: on a worker with no serve nothing runs and it names the unplaced step; with one it goes through it", async () => {
  const worker = { ...BEHAVIOR_CALL, repoDir: undefined };
  const alone = seams({ env: () => ({}) });
  const rm = runModelStub({ ok: false, error: { message: "not here" } });
  const run = await swampOnEnterRunner(alone)({
    ...worker,
    runModel: rm.runModel,
  });
  assertEquals(run.outcome, "not_run");
  assert(run.reason?.includes("unplaced step"), run.reason);
  // runModel answers ok: false on a worker, so it is not asked.
  assertEquals(rm.calls, []);
  const served = seams();
  assertEquals(await swampOnEnterRunner(served)(worker), {
    outcome: "succeeded",
  });
  assert(served.calls[0].args.includes("--server"));
});

Deno.test("runner: a failed child says why; one past the limit timed out", async () => {
  const failed = seams({
    spawn: () =>
      Promise.resolve({
        code: 1,
        stdout: JSON.stringify({ status: "failed", error: "no such workflow" }),
        stderr: "",
      }),
  });
  assertEquals(await swampOnEnterRunner(failed)(WORKFLOW_CALL), {
    outcome: "failed",
    reason: "no such workflow",
  });
  const slow = seams({
    timeoutMs: 5,
    spawn: (_b, _a, _e, _s, signal) =>
      new Promise((_resolve, reject) =>
        signal.addEventListener("abort", () => reject(new Error("aborted")))
      ),
  });
  assertEquals(
    (await swampOnEnterRunner(slow)(WORKFLOW_CALL)).outcome,
    "timed_out",
  );
});

// --- the write path ------------------------------------------------------------

/** A runner stub that answers each call in turn (the last answer repeats). */
function stub(...answers: OnEnterRun[]) {
  const calls: OnEnterCallContext[] = [];
  const runner: OnEnterRunner = (ctx) => {
    calls.push(ctx);
    return Promise.resolve(
      answers[Math.min(calls.length - 1, answers.length - 1)] ??
        { outcome: "succeeded" },
    );
  };
  return { calls, env: { ...systemEnv, onEnter: runner } as WriteEnv };
}

async function started(env: WriteEnv) {
  const swamp = fakeSwamp();
  swamp.factory("fin", definition());
  const ctx = swamp.context(ITEM) as MethodContextLike;
  await startWorkItem(ctx, {
    factory: "fin",
    externalRefs: { builtin: "fin-1" },
  }, env);
  return { swamp, ctx };
}

async function expected(ctx: MethodContextLike, env: WriteEnv) {
  const view = await describeStatus(ctx, env);
  return view.expected;
}

async function runOf(ctx: MethodContextLike): Promise<RunRecord> {
  const run = await loadRun(contextStore(ctx));
  assert(run !== null);
  return run;
}

function onEnterEvents(run: RunRecord) {
  return run.journal.filter((e) => e.type === "on_enter");
}

function lastSummary(swamp: ReturnType<typeof fakeSwamp>): string {
  return String(swamp.logs.at(-1)?.props?.summary);
}

Deno.test("write: a global transition into a terminal stage runs its onEnter once, with the ticket, and journals it", async () => {
  const { calls, env } = stub({ outcome: "succeeded" });
  const { swamp, ctx } = await started(env);
  assertEquals(calls, []);
  await advanceMethod(ctx, {
    transition: "abandon",
    confirm: true,
    ...await expected(ctx, env),
  }, env);
  assertEquals(calls.length, 1);
  assertEquals(calls[0].call, {
    inputs: { body: "abandoned", issue: "fin-1" },
    behavior: { behaviorIdOrName: "board", methodName: "comment" },
  });
  const run = await runOf(ctx);
  assertEquals(run.status, "terminal");
  const events = onEnterEvents(run);
  assertEquals(events.length, 1);
  assertEquals(events[0].outcome, "succeeded");
  assertEquals(events[0].stage, "abandoned");
  assertEquals(events[0].key, `${ITEM}:${run.era}:abandoned:1`);
  assertEquals(events[0].target, "behavior board comment");
  const text = lastSummary(swamp);
  assert(text.includes("onEnter: ran behavior board comment"), text);
  assert(text.includes("onEnter: behavior board comment succeeded"), text);
  assert(text.includes("run summary"), text);
});

Deno.test("write: an advance that journals its onEnter call returns each record once, as swamp requires", async () => {
  const { env } = stub({ outcome: "succeeded" });
  const { ctx } = await started(env);
  const out = await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  const names = (out.dataHandles as { name: string }[]).map((h) => h.name);
  assertEquals(names.length, new Set(names).size, String(names));
  assert(names.includes("run"), String(names));
});

Deno.test("write: _stagecraft carries the work item, ticket, stage, status, transition and key when declared", async () => {
  const { calls, env } = stub({ outcome: "succeeded" });
  const { ctx } = await started(env);
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  const run = await runOf(ctx);
  assertEquals(calls[0].call.workflow, "clear-dependents");
  assertEquals(calls[0].call.inputs._stagecraft, {
    workItem: ITEM,
    factory: "fin",
    stage: "done",
    cycle: 1,
    transition: "finish",
    trackerStatus: "closed",
    ticket: { tracker: "board", kind: "builtin", ref: "fin-1" },
    idempotencyKey: `${ITEM}:${run.era}:done:1`,
  });
});

Deno.test("write: a failing onEnter leaves the item finished and due; run_on_enter retries, then runs nothing", async () => {
  const { calls, env } = stub(
    { outcome: "failed", reason: "tracker down" },
    { outcome: "succeeded" },
  );
  const { swamp, ctx } = await started(env);
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  let run = await runOf(ctx);
  assertEquals(run.status, "terminal");
  assertEquals(run.stage, "done");
  let text = lastSummary(swamp);
  assert(
    text.includes("onEnter: workflow clear-dependents failed: tracker down"),
    text,
  );
  assert(text.includes("run run_on_enter"), text);
  const view = await describeStatus(ctx, env);
  assertEquals(view.onEnter?.due, true);
  assertEquals(view.onEnter?.last?.outcome, "failed");

  await runOnEnterMethod(ctx, {}, env);
  assertEquals(calls.length, 2);
  // The same key on the retry: the call can tell it is the same entry.
  assertEquals(
    (calls[1].call.inputs._stagecraft as Record<string, unknown>)
      .idempotencyKey,
    (calls[0].call.inputs._stagecraft as Record<string, unknown>)
      .idempotencyKey,
  );
  run = await runOf(ctx);
  assertEquals(onEnterEvents(run).map((e) => e.outcome), [
    "failed",
    "succeeded",
  ]);
  assertEquals((await describeStatus(ctx, env)).onEnter?.due, false);

  const journalLength = run.journal.length;
  await runOnEnterMethod(ctx, {}, env);
  assertEquals(calls.length, 2);
  assertEquals((await runOf(ctx)).journal.length, journalLength);
  text = lastSummary(swamp);
  assert(text.includes("already succeeded"), text);
  assert(text.includes("nothing ran"), text);
});

Deno.test("write: a reset and a second finish run the call again under a new key", async () => {
  const { calls, env } = stub({ outcome: "succeeded" });
  const { ctx } = await started(env);
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  await resetMethod(
    ctx,
    { confirm: "reset", ...await expected(ctx, env) },
    env,
  );
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  assertEquals(calls.length, 2);
  const keys = calls.map((c) =>
    (c.call.inputs._stagecraft as Record<string, unknown>).idempotencyKey
  );
  assert(keys[0] !== keys[1], String(keys));
});

Deno.test("write: with no runner nothing runs, and status says the call is waiting", async () => {
  const env = { ...systemEnv } as WriteEnv;
  const { ctx } = await started(env);
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  assertEquals(onEnterEvents(await runOf(ctx)), []);
  const view = await describeStatus(ctx, env);
  assertEquals(view.onEnter, {
    key: view.onEnter!.key,
    due: true,
    last: null,
  });
});

Deno.test("run_on_enter: on a work item still working, it runs nothing and says so", async () => {
  const { calls, env } = stub();
  const { swamp, ctx } = await started(env);
  await runOnEnterMethod(ctx, {}, env);
  assertEquals(calls, []);
  assert(lastSummary(swamp).includes("has not finished"));
});

Deno.test("run_on_enter: prepare writes the due call for the run-on-enter workflow, and record journals its outcome", async () => {
  const env = { ...systemEnv } as WriteEnv;
  const { swamp, ctx } = await started(env);
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  await runOnEnterMethod(ctx, { prepare: true }, env);
  const prepared = await swamp.context(ITEM).readResource?.("on-enter-call");
  const run = await runOf(ctx);
  const key = `${ITEM}:${run.era}:done:1`;
  assertEquals(prepared?.due, true);
  assertEquals(prepared?.workflow, "clear-dependents");
  assertEquals(prepared?.behavior, "");
  assertEquals(prepared?.key, key);
  assertEquals(
    (prepared?.inputs as Record<string, Record<string, unknown>>)._stagecraft
      .idempotencyKey,
    key,
  );
  // prepare runs nothing and journals nothing.
  assertEquals(onEnterEvents(run), []);

  await runOnEnterMethod(ctx, { record: "succeeded", key }, env);
  assertEquals(
    onEnterEvents(await runOf(ctx)).map((e) => e.outcome),
    ["succeeded"],
  );
  await runOnEnterMethod(ctx, { prepare: true }, env);
  const again = await swamp.context(ITEM).readResource?.("on-enter-call");
  assertEquals(again?.due, false);
});

Deno.test("write: a journal write that fails after the call ran is reported, and the advance still prints its status", async () => {
  const { calls, env } = stub({ outcome: "succeeded" });
  const { swamp, ctx } = await started(env);
  const write = ctx.writeResource!.bind(ctx);
  let runWrites = 0;
  (ctx as { writeResource: typeof write }).writeResource = (
    spec,
    name,
    data,
  ) => {
    if (name === "run" && ++runWrites === 2) {
      return Promise.reject(new Error("lock lost"));
    }
    return write(spec, name, data);
  };
  await advanceMethod(ctx, {
    transition: "finish",
    ...await expected(ctx, env),
  }, env);
  assertEquals(calls.length, 1);
  const text = lastSummary(swamp);
  assert(text.includes("onEnter: ran workflow clear-dependents"), text);
  assert(text.includes("onEnter not journaled: lock lost"), text);
  assert(text.includes("terminal at stage 'done'"), text);
});

Deno.test("run_on_enter: prepare journals a call whose let values cannot be resolved", async () => {
  const env = { ...systemEnv } as WriteEnv;
  const swamp = fakeSwamp();
  const def = definition();
  (def.stages[2] as { onEnter: { let: Record<string, string> } }).onEnter
    .let = { issue: "item.nope.missing" };
  swamp.factory("fin", def);
  const ctx = swamp.context(ITEM) as MethodContextLike;
  await startWorkItem(ctx, {
    factory: "fin",
    externalRefs: { builtin: "fin-1" },
  }, env);
  await advanceMethod(ctx, {
    transition: "abandon",
    confirm: true,
    ...await expected(ctx, env),
  }, env);
  await runOnEnterMethod(ctx, { prepare: true }, env);
  const prepared = await swamp.context(ITEM).readResource?.("on-enter-call");
  assertEquals(prepared?.due, false);
  assert(String(prepared?.problem).includes("let 'issue'"));
  const events = onEnterEvents(await runOf(ctx));
  assertEquals(events.map((e) => e.outcome), ["failed"]);
  assert(events[0].reason?.includes("let 'issue'"), events[0].reason);
});
