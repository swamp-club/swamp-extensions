import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  type CommandResult,
  firstSwampRun,
  type SwampCommand,
  SwampRunsError,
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
