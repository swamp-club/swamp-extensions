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
  datastoreIsV3,
  failureReason,
  ON_A_WORKER,
  PUBLISH_IN_PROCESS_LIMIT_MS,
  PUBLISH_LIMIT_REACHED,
  PUBLISH_NOT_RUN,
  PUBLISH_REQUEST_TIMEOUT_MS,
  publishLines,
  publishRoute,
  type PublishRunner,
  type PublishSeams,
  type RunModel,
  swampPublishRunner,
} from "./publish_after_write.ts";
import { fakeSwamp, parseExample } from "./fake_swamp.ts";
import { systemEnv } from "./run_ops.ts";
import { contextStore, loadRun } from "./run_store.ts";
import {
  describeStatus,
  type MethodContextLike,
  publishAfterWrite,
  recordProductMethod,
  startWorkItem,
  type WriteEnv,
} from "./work_item_ops.ts";
import { PUBLISH_WORK_ITEM_WORKFLOW } from "./tracker_binding.ts";

// ---------------------------------------------------------------------------
// Publishing after a write (swamp-club #4916): the runner, with its process
// boundary faked, and the write path, with the runner stubbed.
// ---------------------------------------------------------------------------

const MINIMAL = new URL(
  "../../../../.claude/skills/stagecraft/references/examples/minimal.yaml",
  import.meta.url,
);
const ITEM = "small-1";

/** A runner's seams: a swamp binary, a repository, and a recorded spawn. */
function seams(
  overrides: Partial<PublishSeams> = {},
): PublishSeams & { calls: { args: string[]; env: Record<string, string> }[] } {
  const calls: { args: string[]; env: Record<string, string> }[] = [];
  return {
    calls,
    execPath: () => "/usr/local/bin/swamp",
    env: () => ({
      HOME: "/home/me",
      SWAMP_API_KEY: "kept",
      SWAMP_REPO_DIR: "/somewhere/else",
      SWAMP_WORKFLOWS_DIR: "/somewhere/else/workflows",
      SWAMP_SERVE_URL: "ws://serve.example:9090",
    }),
    repoKind: () => Promise.resolve("repo" as const),
    spawn: (_binary, args, env) => {
      calls.push({ args, env });
      return Promise.resolve({ code: 0, stdout: "{}", stderr: "" });
    },
    timeoutMs: 1000,
    ...overrides,
  };
}

// A tracker written as a separate extension: its publish runs in a child
// swamp process. A tracker stagecraft ships publishes through runModel.
const CALL = {
  instance: "notes-pub",
  kind: "notes",
  workItem: ITEM,
  repoDir: "/repo",
};

Deno.test("runner: runs publish-work-item on the method's repository, and only it", async () => {
  const s = seams();
  assertEquals(await swampPublishRunner(s)(CALL), { outcome: "published" });
  const [{ args, env }] = s.calls;
  assertEquals(args, [
    "workflow",
    "run",
    PUBLISH_WORK_ITEM_WORKFLOW,
    "--repo-dir",
    "/repo",
    "--input",
    "tracker=notes-pub",
    "--input",
    `workItem=${ITEM}`,
    "--json",
  ]);
  // A stray repository, workflows directory or server would send it elsewhere.
  assertEquals(env.SWAMP_REPO_DIR, undefined);
  assertEquals(env.SWAMP_WORKFLOWS_DIR, undefined);
  assertEquals(env.SWAMP_SERVE_URL, undefined);
  assertEquals(env.SWAMP_API_KEY, "kept");
  assertEquals(env.HOME, "/home/me");
});

/** A runModel that records its calls and answers as told. */
function runModelStub(answer: { ok: boolean; error?: { message: string } }) {
  const calls: Parameters<RunModel>[0][] = [];
  const runModel: RunModel = (options) => {
    calls.push(options);
    return Promise.resolve(answer);
  };
  return { calls, runModel };
}

Deno.test("runner: a tracker stagecraft ships publishes in the write's process through runModel, quietly, on v2 and v3", async () => {
  for (const kind of ["repo", "v3"] as const) {
    const s = seams({ repoKind: () => Promise.resolve(kind) });
    const rm = runModelStub({ ok: true });
    assertEquals(
      await swampPublishRunner(s)({
        ...CALL,
        instance: "board",
        kind: "builtin",
        runModel: rm.runModel,
      }),
      { outcome: "published" },
    );
    assertEquals(rm.calls, [{
      definition: "board",
      method: "publish",
      // Bounded (swamp-club #4983): 30 s for the publish, 10 s a request.
      arguments: {
        workItem: ITEM,
        quiet: true,
        timeLimit: 30,
        requestTimeout: 10,
      },
    }]);
    // No child process.
    assertEquals(s.calls, []);
  }
});

Deno.test("runner: a runModel failure is the write's failure line, never a throw", async () => {
  const rm = runModelStub({
    ok: false,
    error: { message: "builtin invalid: could not move\nmore" },
  });
  assertEquals(
    await swampPublishRunner(seams())({
      ...CALL,
      kind: "linear",
      runModel: rm.runModel,
    }),
    { outcome: "failed", reason: "builtin invalid: could not move" },
  );
  const throwing: RunModel = () => Promise.reject(new Error("boom"));
  assertEquals(
    await swampPublishRunner(seams())({
      ...CALL,
      kind: "swamp-club",
      runModel: throwing,
    }),
    { outcome: "failed", reason: "boom" },
  );
});

Deno.test("runner: a publish that ran past its time limit did not finish in 30s, returned or thrown", async () => {
  assertEquals(PUBLISH_IN_PROCESS_LIMIT_MS, 30_000);
  assertEquals(PUBLISH_REQUEST_TIMEOUT_MS, 10_000);
  const message = `${PUBLISH_LIMIT_REACHED} (30s): linear upstream: ` +
    "could not reach http://127.0.0.1:1/graphql";
  const rm = runModelStub({ ok: false, error: { message } });
  assertEquals(
    await swampPublishRunner(seams())({
      ...CALL,
      kind: "linear",
      runModel: rm.runModel,
    }),
    { outcome: "timed_out", seconds: 30 },
  );
  // swamp may wrap the method's message; the marker still finds it.
  const throwing: RunModel = () =>
    Promise.reject(new Error(`method publish failed: ${message}`));
  assertEquals(
    await swampPublishRunner(seams())({
      ...CALL,
      kind: "swamp-club",
      runModel: throwing,
    }),
    { outcome: "timed_out", seconds: 30 },
  );
});

Deno.test("runner: a shipped tracker on a worker, or with no runModel, and a separate-extension tracker run the child", async () => {
  const onWorker = seams({ repoKind: () => Promise.resolve("none" as const) });
  const rm = runModelStub({ ok: true });
  await swampPublishRunner(onWorker)({
    ...CALL,
    kind: "builtin",
    runModel: rm.runModel,
  });
  assertEquals(rm.calls, []);
  assertEquals(onWorker.calls[0].args.slice(3, 5), [
    "--server",
    "ws://serve.example:9090",
  ]);
  const noRunModel = seams();
  await swampPublishRunner(noRunModel)({ ...CALL, kind: "builtin" });
  assertEquals(noRunModel.calls.length, 1);
  const external = seams();
  const rm2 = runModelStub({ ok: true });
  await swampPublishRunner(external)({ ...CALL, runModel: rm2.runModel });
  assertEquals(rm2.calls, []);
  assertEquals(external.calls.length, 1);
});

Deno.test("runner: on a worker (no repository) it publishes through the serve SWAMP_SERVE_URL names", async () => {
  const s = seams({ repoKind: () => Promise.resolve("none" as const) });
  assertEquals(
    await swampPublishRunner(s)({ ...CALL, repoDir: "/tmp/swamp-dispatch-x" }),
    { outcome: "published" },
  );
  const [{ args, env }] = s.calls;
  assertEquals(args.slice(3, 5), ["--server", "ws://serve.example:9090"]);
  assertEquals(env.SWAMP_REPO_DIR, undefined);
  assertEquals(env.SWAMP_SERVE_URL, "ws://serve.example:9090");
});

Deno.test("runner: a publish through the serve that fails (a serve that needs a token) names the unplaced publish step", async () => {
  const s = seams({
    repoKind: () => Promise.resolve("none" as const),
    spawn: () =>
      Promise.resolve({
        code: 1,
        stdout: "",
        stderr: JSON.stringify({ error: "Authentication failed" }),
      }),
  });
  assertEquals(await swampPublishRunner(s)(CALL), {
    outcome: "failed",
    reason: `Authentication failed${ON_A_WORKER}`,
  });
});

Deno.test("runner: with no repository and no SWAMP_SERVE_URL it does not run, and says what to set", async () => {
  const s = seams({
    repoKind: () => Promise.resolve("none" as const),
    env: () => ({ HOME: "/home/me" }),
  });
  const outcome = await swampPublishRunner(s)(CALL);
  assertEquals(outcome.outcome, "not_run");
  assert(outcome.reason?.includes("set it on the worker host"), outcome.reason);
  assert(outcome.reason?.includes("unplaced step"), outcome.reason);
  assertEquals(s.calls, []);
  assertEquals(
    publishRoute(undefined, "none", {}),
    { notRun: outcome.reason ?? "" },
  );
});

Deno.test("runner: a v3 datastore, one writing process at a time, publishes through the serve or says why not", async () => {
  const through = seams({ repoKind: () => Promise.resolve("v3" as const) });
  assertEquals(await swampPublishRunner(through)(CALL), {
    outcome: "published",
  });
  assertEquals(through.calls[0].args.slice(3, 5), [
    "--server",
    "ws://serve.example:9090",
  ]);
  const alone = seams({
    repoKind: () => Promise.resolve("v3" as const),
    env: () => ({ HOME: "/home/me" }),
  });
  // With no runModel either (the context gives none), nothing can publish.
  const outcome = await swampPublishRunner(alone)(CALL);
  assertEquals(outcome.outcome, "not_run");
  assert(outcome.reason?.includes("datastore is v3"), outcome.reason);
  assert(outcome.reason?.includes("no runModel"), outcome.reason);
  assertEquals(alone.calls, []);
  // A v3 serve that fails the call is not a worker's: no worker hint.
  const failing = seams({
    repoKind: () => Promise.resolve("v3" as const),
    spawn: () => Promise.resolve({ code: 1, stdout: "", stderr: "boom" }),
  });
  assertEquals(await swampPublishRunner(failing)(CALL), {
    outcome: "failed",
    reason: "boom",
  });
});

Deno.test("runner: a separate-extension tracker on a v3 datastore with no serve publishes in the write's process through the publisher's publish, bounded as the shipped trackers are", async () => {
  const alone = seams({
    repoKind: () => Promise.resolve("v3" as const),
    env: () => ({ HOME: "/home/me", SWAMP_SERVE_URL: "" }),
  });
  const rm = runModelStub({ ok: true });
  assertEquals(
    await swampPublishRunner(alone)({ ...CALL, runModel: rm.runModel }),
    { outcome: "published" },
  );
  assertEquals(rm.calls, [{
    definition: "notes-pub",
    method: "publish",
    arguments: {
      workItem: ITEM,
      quiet: true,
      timeLimit: 30,
      requestTimeout: 10,
    },
  }]);
  assertEquals(alone.calls, []);

  // With a serve to take it, and on v2, the child publishes as before.
  for (const kind of ["v3", "repo"] as const) {
    const s = seams({ repoKind: () => Promise.resolve(kind) });
    const other = runModelStub({ ok: true });
    await swampPublishRunner(s)({ ...CALL, runModel: other.runModel });
    assertEquals(other.calls, [], kind);
    assertEquals(s.calls.length, 1, kind);
  }
});

Deno.test("runner: in the write's process, a tracker swamp will not run is not published, saying why; past the limit it did not finish", async () => {
  const alone = () =>
    seams({
      repoKind: () => Promise.resolve("v3" as const),
      env: () => ({ HOME: "/home/me" }),
    });
  const refused = runModelStub({
    ok: false,
    error: {
      message: `${PUBLISH_NOT_RUN} swamp will not run tracker 'notes' from ` +
        'stagecraft in this process (Extension "@swamp/stagecraft" cannot ' +
        "invoke ...)",
    },
  });
  const outcome = await swampPublishRunner(alone())({
    ...CALL,
    runModel: refused.runModel,
  });
  assertEquals(outcome.outcome, "not_run");
  assert(
    outcome.reason?.startsWith("swamp will not run tracker 'notes'"),
    outcome.reason,
  );
  assert(outcome.reason?.includes("run publish after the write"));

  // The marker only counts leading the message: quoted by a tracker's own
  // failure, it is a failure.
  const quoted = runModelStub({
    ok: false,
    error: {
      message: `tracker 'notes' failed its comment: ${PUBLISH_NOT_RUN} x`,
    },
  });
  assertEquals(
    (await swampPublishRunner(alone())({ ...CALL, runModel: quoted.runModel }))
      .outcome,
    "failed",
  );

  const late = runModelStub({
    ok: false,
    error: { message: `${PUBLISH_LIMIT_REACHED} (30s): its comment` },
  });
  assertEquals(
    await swampPublishRunner(alone())({ ...CALL, runModel: late.runModel }),
    { outcome: "timed_out", seconds: 30 },
  );
});

Deno.test("datastoreIsV3: format 3 inside the datastore block, and only there", () => {
  assertEquals(
    datastoreIsV3("repoId: x\ndatastore:\n  type: filesystem\n  format: 3\n"),
    true,
  );
  assertEquals(datastoreIsV3("datastore:\n  type: s3\n  format: '3'\n"), true);
  assertEquals(datastoreIsV3("datastore:\n  type: filesystem\n"), false);
  assertEquals(
    datastoreIsV3("format: 3\ndatastore:\n  type: x\nother:\n  format: 3\n"),
    false,
  );
  assertEquals(datastoreIsV3("repoId: x\n"), false);
});

Deno.test("runner: under deno rather than swamp it does not run", async () => {
  const s = seams({ execPath: () => "/usr/bin/deno" });
  assertEquals((await swampPublishRunner(s)(CALL)).outcome, "not_run");
  assertEquals(s.calls, []);
});

Deno.test("runner: a failed run reports the first failed step's error", async () => {
  const stdout = JSON.stringify({
    status: "failed",
    jobs: [{
      name: "check",
      status: "failed",
      steps: [{
        name: "check",
        status: "failed",
        error: "status key 'in_review' is not in the statuses\nmore",
      }],
    }],
  });
  const s = seams({
    spawn: () => Promise.resolve({ code: 1, stdout, stderr: "" }),
  });
  assertEquals(await swampPublishRunner(s)(CALL), {
    outcome: "failed",
    reason: "status key 'in_review' is not in the statuses",
  });
  // swamp's error envelope on stderr, and plain text, when there is no run.
  assertEquals(
    failureReason(
      "",
      JSON.stringify({ error: "Workflow not found", code: "x" }),
    ),
    "Workflow not found",
  );
  assertEquals(failureReason("", "line one\nlast words\n"), "last words");
  // A failed step in a workflow run's JSON names its error as errorMessage.
  assertEquals(
    failureReason(
      JSON.stringify(
        {
          status: "failed",
          jobs: [{
            status: "failed",
            steps: [{ status: "failed", errorMessage: "No such key: x" }],
          }],
        },
        null,
        2,
      ),
      "",
    ),
    "No such key: x",
  );
  // After a workflow's step events on stderr, one JSON line each.
  assertEquals(
    failureReason(
      JSON.stringify({ status: "failed" }),
      '{"step":"a","status":"skipped"}\n{"step":"b","status":"skipped"}\n' +
        '{\n  "error": "Workflow execution failed: No such key",\n' +
        '  "code": "workflow_execution_failed"\n}\n',
    ),
    "Workflow execution failed: No such key",
  );
  // After --server's banner, the envelope pretty-printed.
  assertEquals(
    failureReason(
      "",
      '     Remote   ws://x:1\n{\n  "error": "Authentication failed",\n  "code": "auth"\n}\n',
    ),
    "Authentication failed",
  );
});

Deno.test("runner: a run past its bound is stopped and reported as such", async () => {
  const s = seams({
    timeoutMs: 10,
    spawn: (_b, _a, _e, signal) =>
      new Promise((_resolve, reject) =>
        signal.addEventListener("abort", () => reject(new Error("killed")))
      ),
  });
  assertEquals(await swampPublishRunner(s)(CALL), { outcome: "timed_out" });
});

Deno.test("publishLines: one line per publish, saying how it went", () => {
  assertEquals(
    publishLines([
      { instance: "board", outcome: "published" },
      { instance: "lab", outcome: "failed", reason: "upstream: 500" },
      { instance: "old", outcome: "timed_out" },
      { instance: "lin", outcome: "timed_out", seconds: 30 },
      { instance: "w", outcome: "not_run", reason: "no repository" },
    ]),
    [
      "published to tracker 'board'",
      "publish to tracker 'lab' failed: upstream: 500",
      "publish to tracker 'old' did not finish in 90s; the next publish " +
      "carries on from what it delivered",
      "publish to tracker 'lin' did not finish in 30s; the next publish " +
      "carries on from what it delivered",
      "not published to tracker 'w': no repository",
    ],
  );
});

// --- the write path, with the runner stubbed -----------------------------------

/** A runner that records its calls and answers as told. */
function stub(answer: Awaited<ReturnType<PublishRunner>> = {
  outcome: "published",
}) {
  const calls: Parameters<PublishRunner>[0][] = [];
  const runner: PublishRunner = (call) => {
    calls.push(call);
    return Promise.resolve(answer);
  };
  return { calls, env: { ...systemEnv, publish: runner } as WriteEnv };
}

/** A work item started on the minimal example; with a ticket unless not. */
async function startedOn(
  env: WriteEnv,
  options: { ticket?: boolean; manual?: boolean } = {},
) {
  const swamp = fakeSwamp();
  swamp.factory(
    "small",
    parseExample(await Deno.readTextFile(MINIMAL)).definition,
  );
  if (options.manual === true) {
    const factory = swamp.definitions.get("small") as {
      globalArguments: Record<string, unknown>;
    };
    factory.globalArguments.publish = "manual";
  }
  const ctx = swamp.context(ITEM) as MethodContextLike;
  await startWorkItem(ctx, {
    factory: "small",
    ...(options.ticket === false ? {} : { externalRefs: { builtin: "cue-1" } }),
  }, env);
  return { swamp, ctx };
}

function lastSummary(swamp: ReturnType<typeof fakeSwamp>): string {
  return String(swamp.logs.at(-1)?.props?.summary);
}

Deno.test("write: a write with events waiting publishes to the bound tracker and says so", async () => {
  const { calls, env } = stub();
  const { swamp } = await startedOn(env);
  assertEquals(calls, [{
    instance: "board",
    kind: "builtin",
    workItem: ITEM,
    repoDir: undefined,
  }]);
  const lines = lastSummary(swamp).split("\n");
  assertEquals(lines[1], "published to tracker 'board'");
  assertEquals(swamp.logs.at(-1)?.props?.publish, [
    { instance: "board", outcome: "published" },
  ]);
});

Deno.test("write: nothing waiting, no ticket, or a manual factory runs no publish", async () => {
  const noTicket = stub();
  await startedOn(noTicket.env, { ticket: false });
  assertEquals(noTicket.calls, []);

  const manual = stub();
  const { swamp } = await startedOn(manual.env, { manual: true });
  assertEquals(manual.calls, []);
  assert(lastSummary(swamp).includes("tracker 'board' behind by"));

  // A cursor level with the journal: nothing to publish.
  const level = stub();
  const on = await startedOn(level.env);
  const run = await loadRun(contextStore(on.ctx));
  await on.swamp.context("board").writeResource?.("cursor", `cursor-${ITEM}`, {
    workItem: ITEM,
    issue: "cue-1",
    journalVersion: run?.journal.length ?? 0,
    status: null,
    at: "2026-11-19T00:00:00.000Z",
  });
  level.calls.length = 0;
  assertEquals(
    await publishAfterWrite(on.ctx, run!, level.env),
    [],
  );
  assertEquals(level.calls, []);
});

Deno.test("write: a failed publish keeps the write and says what failed, beside the lag", async () => {
  const { env } = stub({ outcome: "failed", reason: "upstream: Linear 500" });
  const { swamp, ctx } = await startedOn(env);
  // The start is recorded.
  const run = await loadRun(contextStore(ctx));
  assertEquals(run?.key, ITEM);
  const text = lastSummary(swamp);
  assert(text.startsWith(`started '${ITEM}'`), text);
  assert(
    text.includes("publish to tracker 'board' failed: upstream: Linear 500"),
    text,
  );
  assert(text.includes("tracker 'board' behind by"), text);
});

Deno.test("write: a rejected payload, kept as feedback, publishes before the refusal", async () => {
  const { calls, env } = stub();
  const { ctx } = await startedOn(env);
  calls.length = 0;
  const view = await describeStatus(ctx, systemEnv);
  const definition = parseExample(await Deno.readTextFile(MINIMAL))
    .definition as { stages: { id: string; artifacts?: { name: string }[] }[] };
  const artifact = definition.stages.find((s) => s.id === view.stage)
    ?.artifacts?.[0]?.name;
  assert(artifact !== undefined, "the first stage records an artifact");
  const error = await assertRejects(() =>
    recordProductMethod(ctx, "artifact", {
      name: artifact,
      payload: { "not-a-field": 1 },
      expectedStage: view.expected.expectedStage,
      expectedCycle: view.expected.expectedCycle,
      expectedEra: view.expected.expectedEra,
    }, env)
  );
  assert(error instanceof Error);
  assert(error.message.includes("was rejected and kept"), error.message);
  assert(error.message.includes("published to tracker 'board'"), error.message);
  assertEquals(calls.length, 1);
});
