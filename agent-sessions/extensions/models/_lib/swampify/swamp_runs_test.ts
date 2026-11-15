import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  chooseRuns,
  type CommandResult,
  type DataQuery,
  runTokens,
  type SwampCommand,
  type SwampifyTarget,
  type SwampRun,
  swampRuns,
  SwampRunsError,
  usageTokens,
} from "./swamp_runs.ts";

// Synthetic CLI replies only.

function stub(stdout: string, success = true) {
  const calls: (readonly string[])[] = [];
  const swamp: SwampCommand = (args) => {
    calls.push(args);
    return Promise.resolve({ success, stdout } as CommandResult);
  };
  return { swamp, calls };
}

/** The target's first settled run, as compare reads it. */
async function firstSwampRun(
  target: SwampifyTarget,
  repoDir: string,
  swamp: SwampCommand,
  since?: string,
): Promise<SwampRun | undefined> {
  return (await swampRuns(target, repoDir, swamp, since))[0];
}

const BEHAVIOR = { kind: "behavior" as const, name: "synthetic-report" };
const WORKFLOW = { kind: "workflow" as const, name: "synthetic-flow" };

Deno.test("swamp runs: with a since time, earlier runs of a reused name are not the first", async () => {
  const { swamp } = stub(JSON.stringify({
    query: "synthetic-report",
    results: [
      {
        modelName: "synthetic-report",
        status: "succeeded",
        startedAt: "2026-10-01T10:00:00.000Z",
        durationMs: 5,
      },
      {
        modelName: "synthetic-report",
        status: "failed",
        startedAt: "2026-11-02T10:00:00.000Z",
        durationMs: 300,
      },
    ],
  }));
  assertEquals((await firstSwampRun(BEHAVIOR, "/r", swamp))?.wallMs, 5);
  assertEquals(
    await firstSwampRun(BEHAVIOR, "/r", swamp, "2026-11-02T09:00:00.000Z"),
    {
      startedAt: "2026-11-02T10:00:00.000Z",
      wallMs: 300,
      outcome: "failed",
    },
  );
});

Deno.test("swamp runs: a behavior's first settled run, by its own name, from model output search", async () => {
  const { swamp, calls } = stub(
    "banner line\n" + JSON.stringify({
      query: "synthetic-report",
      results: [
        {
          modelName: "synthetic-report",
          status: "succeeded",
          startedAt: "2026-11-03T10:00:00.000Z",
          durationMs: 900,
        },
        {
          modelName: "synthetic-report",
          status: "running",
          startedAt: "2026-11-01T09:00:00.000Z",
        },
        {
          modelName: "synthetic-report",
          status: "failed",
          startedAt: "2026-11-02T10:00:00.000Z",
          durationMs: 300,
        },
        {
          modelName: "synthetic-report-2",
          status: "succeeded",
          startedAt: "2026-10-01T10:00:00.000Z",
          durationMs: 5,
        },
      ],
    }),
  );
  assertEquals(await firstSwampRun(BEHAVIOR, "/repo", swamp), {
    startedAt: "2026-11-02T10:00:00.000Z",
    wallMs: 300,
    outcome: "failed",
  });
  assertEquals(calls[0], [
    "model",
    "output",
    "search",
    "synthetic-report",
    "--json",
    "--no-telemetry",
    "--repo-dir",
    "/repo",
  ]);
});

Deno.test("swamp runs: a workflow's first run from its history, a cancelled run counting as failed", async () => {
  const { swamp, calls } = stub(JSON.stringify({
    results: [
      {
        workflowName: "synthetic-flow",
        status: "succeeded",
        startedAt: "2026-11-04T10:00:00.000Z",
        duration: 1000,
      },
      {
        workflowName: "synthetic-flow",
        status: "cancelled",
        startedAt: "2026-11-03T10:00:00.000Z",
        completedAt: "2026-11-03T10:00:02.500Z",
      },
    ],
  }));
  assertEquals(await firstSwampRun(WORKFLOW, "/repo", swamp), {
    startedAt: "2026-11-03T10:00:00.000Z",
    wallMs: 2500,
    outcome: "failed",
  });
  assertEquals(calls[0].slice(0, 5), [
    "workflow",
    "history",
    "search",
    "--workflow",
    "synthetic-flow",
  ]);
});

Deno.test("swamp runs: no run yet is undefined", async () => {
  const { swamp } = stub(JSON.stringify({ results: [] }));
  assertEquals(await firstSwampRun(BEHAVIOR, "/repo", swamp), undefined);
});

Deno.test("swamp runs: a failing, missing or malformed CLI refuses with what went wrong", async () => {
  await assertRejects(
    () => firstSwampRun(BEHAVIOR, "/r", stub("{}", false).swamp),
    SwampRunsError,
    "failed",
  );
  await assertRejects(
    () => firstSwampRun(BEHAVIOR, "/r", stub("no json here").swamp),
    SwampRunsError,
    "no JSON",
  );
  await assertRejects(
    () => firstSwampRun(BEHAVIOR, "/r", stub('{"results": [').swamp),
    SwampRunsError,
    "malformed",
  );
  await assertRejects(
    () => firstSwampRun(BEHAVIOR, "/r", stub('{"query": "x"}').swamp),
    SwampRunsError,
    "no results",
  );
  const missing: SwampCommand = () => Promise.reject(new Error("not found"));
  await assertRejects(
    () => firstSwampRun(BEHAVIOR, "/r", missing),
    SwampRunsError,
    "Cannot run",
  );
});

Deno.test("swamp runs: rows with a bad time or a negative duration are skipped or read as zero", async () => {
  const { swamp } = stub(JSON.stringify({
    results: [
      {
        modelName: "synthetic-report",
        status: "succeeded",
        startedAt: "not a time",
        durationMs: 1,
      },
      {
        modelName: "synthetic-report",
        status: "succeeded",
        startedAt: "2026-11-05T00:00:00.000Z",
        durationMs: -4,
      },
      "not a row",
    ],
  }));
  assertEquals(await firstSwampRun(BEHAVIOR, "/r", swamp), {
    startedAt: "2026-11-05T00:00:00.000Z",
    wallMs: 0,
    outcome: "succeeded",
  });
});

// --- first and latest runs ---------------------------------------------------

const at = (
  startedAt: string,
  outcome: SwampRun["outcome"],
  runId?: string,
) => ({
  startedAt,
  wallMs: 10,
  outcome,
  ...(runId ? { runId } : {}),
});

Deno.test("swamp runs: the latest successful run is kept beside the first only when it is another run", () => {
  const failed = at("2026-11-02T10:00:00.000Z", "failed", "r1");
  const fixed = at("2026-11-03T10:00:00.000Z", "succeeded", "r2");
  const broke = at("2026-11-04T10:00:00.000Z", "failed", "r3");
  assertEquals(chooseRuns([]), undefined);
  assertEquals(chooseRuns([fixed]), { first: fixed });
  assertEquals(chooseRuns([failed]), { first: failed });
  assertEquals(chooseRuns([failed, fixed, broke]), {
    first: failed,
    latest: fixed,
  });
});

Deno.test("swamp runs: a workflow's runs carry their run ids, oldest first", async () => {
  const { swamp } = stub(JSON.stringify({
    results: [
      {
        runId: "r2",
        workflowName: "synthetic-flow",
        status: "succeeded",
        startedAt: "2026-11-04T10:00:00.000Z",
        duration: 1000,
      },
      {
        runId: "r1",
        workflowName: "synthetic-flow",
        status: "failed",
        startedAt: "2026-11-03T10:00:00.000Z",
        duration: 500,
      },
    ],
  }));
  const runs = await swampRuns(WORKFLOW, "/repo", swamp);
  assertEquals(runs.map((r) => r.runId), ["r1", "r2"]);
});

// --- model tokens ------------------------------------------------------------

const USAGE = {
  model: "synthetic-model",
  inputTokens: 100,
  outputTokens: 20,
  cacheReadTokens: 1000,
  cacheWriteTokens: 50,
  costUsd: 0.01,
};

Deno.test("swamp runs: a result's tokens come from its usage; no usage, or none of its counts, is unrecorded", () => {
  assertEquals(usageTokens(USAGE), {
    input: 100,
    output: 20,
    cacheRead: 1000,
    cacheWrite: 50,
  });
  // a CLI that reports only some counts has the others read as zero
  assertEquals(usageTokens({ outputTokens: 7 }), {
    input: 0,
    output: 7,
    cacheRead: 0,
    cacheWrite: 0,
  });
  assertEquals(usageTokens(null), undefined);
  assertEquals(usageTokens({ costUsd: 1, numTurns: 2 }), undefined);
  assertEquals(usageTokens({ inputTokens: -1 }), undefined);
  assertEquals(usageTokens([1]), undefined);
});

/** A swamp CLI answering history search and get by run id. */
function historyStub(
  runs: { runId: string; startedAt: string; parent?: string }[],
): { swamp: SwampCommand; calls: (readonly string[])[] } {
  const calls: (readonly string[])[] = [];
  const swamp: SwampCommand = (args) => {
    calls.push(args);
    if (args[2] === "search") {
      return Promise.resolve({
        success: true,
        stdout: JSON.stringify({
          results: runs.map((r) => ({
            runId: r.runId,
            workflowName: "x",
            status: "succeeded",
            startedAt: r.startedAt,
          })),
        }),
      });
    }
    const run = runs.find((r) => r.runId === args[3]);
    return Promise.resolve({
      success: true,
      stdout: JSON.stringify({
        id: args[3],
        ...(run?.parent
          ? { parentRun: { runId: run.parent, stepName: "nested" } }
          : {}),
      }),
    });
  };
  return { swamp, calls };
}

/** A data query over agent-runner results, as the host answers the select. */
function resultsQuery(
  rows: { run: string; model: string; at: string; usage: unknown }[],
): { query: DataQuery; predicates: string[] } {
  const predicates: string[] = [];
  const query: DataQuery = (predicate) => {
    predicates.push(predicate);
    const ids = /workflowRunId in \[(.*?)\]/.exec(predicate)?.[1];
    const model = /modelName == "(.*?)"/.exec(predicate)?.[1];
    return Promise.resolve(
      rows.filter((r) =>
        (ids === undefined || ids.includes(JSON.stringify(r.run))) &&
        (model === undefined || r.model === model)
      ),
    );
  };
  return { query, predicates };
}

Deno.test("swamp runs: a workflow run's model tokens sum its agent-runner steps, nested runs included", async () => {
  const run = {
    startedAt: "2026-11-03T10:00:00.000Z",
    wallMs: 60_000,
    outcome: "succeeded" as const,
    runId: "top",
  };
  const { swamp } = historyStub([
    { runId: "top", startedAt: run.startedAt },
    { runId: "child", startedAt: "2026-11-03T10:00:05.000Z", parent: "top" },
    { runId: "grand", startedAt: "2026-11-03T10:00:06.000Z", parent: "child" },
    // started inside the run's time but not nested in it
    { runId: "stranger", startedAt: "2026-11-03T10:00:07.000Z" },
    // nested in another run, outside this one's time
    { runId: "later", startedAt: "2026-11-03T11:00:00.000Z", parent: "top" },
  ]);
  const { query, predicates } = resultsQuery([
    { run: "top", model: "ask", at: "2026-11-03T10:00:30.000Z", usage: USAGE },
    {
      run: "child",
      model: "ask",
      at: "2026-11-03T10:00:31.000Z",
      usage: USAGE,
    },
    { run: "grand", model: "ask", at: "2026-11-03T10:00:32.000Z", usage: null },
    {
      run: "stranger",
      model: "ask",
      at: "2026-11-03T10:00:33.000Z",
      usage: USAGE,
    },
  ]);
  const t = await runTokens(WORKFLOW, run, "/repo", swamp, query);
  assertEquals(t, {
    tokens: { input: 200, output: 40, cacheRead: 2000, cacheWrite: 100 },
    modelSteps: 3,
    unrecordedSteps: 1,
  });
  assertEquals(predicates.length, 1);
  assertEquals(
    predicates[0],
    'modelType == "@swamp/agent-runner" && specName in ["runResult", "reviewResult"] && workflowRunId in ["child", "grand", "top"]',
  );
});

Deno.test("swamp runs: a workflow with no model steps, and a behavior that is not an agent-runner, use no model tokens", async () => {
  const run = {
    startedAt: "2026-11-03T10:00:00.000Z",
    wallMs: 1000,
    outcome: "succeeded" as const,
    runId: "top",
  };
  const zero = {
    tokens: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    modelSteps: 0,
    unrecordedSteps: 0,
  };
  const { swamp } = historyStub([{ runId: "top", startedAt: run.startedAt }]);
  assertEquals(
    await runTokens(WORKFLOW, run, "/repo", swamp, resultsQuery([]).query),
    zero,
  );
  const { runId: _, ...methodRun } = run;
  assertEquals(
    await runTokens(
      BEHAVIOR,
      methodRun,
      "/repo",
      swamp,
      resultsQuery([]).query,
    ),
    zero,
  );
});

Deno.test("swamp runs: an agent-runner behavior's method run counts the results it wrote inside its time", async () => {
  const run = {
    startedAt: "2026-11-03T10:00:00.000Z",
    wallMs: 5000,
    outcome: "succeeded" as const,
  };
  const { query } = resultsQuery([
    {
      run: "",
      model: BEHAVIOR.name,
      at: "2026-11-03T10:00:05.400Z",
      usage: USAGE,
    },
    {
      run: "",
      model: BEHAVIOR.name,
      at: "2026-11-03T09:00:00.000Z",
      usage: USAGE,
    },
    { run: "", model: "other", at: "2026-11-03T10:00:01.000Z", usage: USAGE },
  ]);
  const t = await runTokens(BEHAVIOR, run, "/repo", stub("{}").swamp, query);
  assertEquals(t.modelSteps, 1);
  assertEquals(t.tokens.input, 100);
});
