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
import { join } from "@std/path";
import { stringify as stringifyYaml } from "@std/yaml";
import { type SwampRepo, withRepo } from "../harness.ts";
import { stop, swampServe } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// Driving work items with no session (swamp-club #5402), on the real engine:
// the shipped drive workflow takes a work item through a workflow stage and a
// behavior stage by its next record, stops at a human gate, and writes
// nothing when woken again with nothing changed.
// ---------------------------------------------------------------------------

/** The workflow the build stage runs: it appends a line to a log file. */
function buildWorkflow(log: string, fail = false) {
  return {
    id: "c0ffee00-5402-4abc-8def-000000000001",
    name: "build-it",
    version: 1,
    jobs: [{
      name: "build",
      steps: [{
        name: "build",
        task: {
          type: "model_method",
          modelType: "command/shell",
          modelName: "builder",
          methodName: "execute",
          inputs: {
            run: fail ? `echo broke >> ${log}; exit 3` : `echo built >> ${log}`,
          },
        },
      }],
    }],
  };
}

const DEFINITION = {
  schemaVersion: 5,
  stages: [
    {
      id: "build",
      initial: true,
      work: {
        mode: "workflow",
        workflow: { name: "build-it" },
        resultEvidence: "build-run",
      },
      transitions: [
        {
          name: "built",
          to: "announce",
          gates: [{
            type: "evidence-recorded",
            config: {
              name: "build-run",
              requireField: { status: "succeeded" },
            },
          }],
        },
        {
          name: "broke",
          to: "triage",
          gates: [{
            type: "evidence-recorded",
            config: { name: "build-run", requireField: { status: "failed" } },
          }],
        },
      ],
    },
    {
      id: "announce",
      work: {
        mode: "behavior",
        behavior: {
          behaviorIdOrName: "board",
          methodName: "comment",
          passAsInputs: ["issue", "body"],
        },
        // A value from run data that holds swamp's expression opener: the
        // definition refuses it written in, but data can carry it.
        let: {
          issue: 'item.externalRefs["builtin"]',
          body: '"Built: $" + "{{ 1 + 1 }} ready for review."',
        },
        resultEvidence: "announce-run",
      },
      transitions: [{
        name: "announced",
        to: "review",
        gates: [{
          type: "evidence-recorded",
          config: {
            name: "announce-run",
            requireField: { status: "succeeded" },
          },
        }],
      }],
    },
    {
      id: "triage",
      transitions: [{ name: "retry", to: "build", manual: true }],
    },
    {
      id: "review",
      transitions: [{
        name: "ship",
        to: "done",
        gates: [{ type: "human-approval", config: { id: "ship-ok" } }],
      }],
    },
    { id: "done", terminal: true },
  ],
};

async function setUp(
  repo: SwampRepo,
  fail = false,
  factory = "ship",
): Promise<string> {
  const log = join(repo.dir, "build-log.txt");
  const dir = join(repo.dir, "workflows");
  await Deno.mkdir(dir, { recursive: true });
  await Deno.writeTextFile(
    join(dir, "workflow-build-it.yaml"),
    stringifyYaml(buildWorkflow(log, fail)),
  );
  await repo.factory(factory, DEFINITION);
  return log;
}

/** File a built-in ticket on 'board' and start its work item; the key. */
async function startedItem(
  repo: SwampRepo,
  factory = "ship",
): Promise<string> {
  const { output } = await repo.swamp([
    "behavior",
    "run",
    "board",
    "create",
    "--input",
    "title=Add a list method",
    "--input",
    "body=b",
    "--input",
    "type=feature",
    "--json",
  ]);
  const id = output.match(/board-\d+/)?.[0];
  if (id === undefined) throw new Error(output);
  await repo.workItem(id, "start", {
    factory,
    externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
  });
  return id;
}

async function drive(repo: SwampRepo, id: string, driverId = "sweep") {
  return await repo.swamp([
    "workflow",
    "run",
    "@swamp/stagecraft/drive",
    "--input",
    `workItem=${id}`,
    "--input",
    `driverId=${driverId}`,
    "--json",
  ], { allowFailure: true });
}

async function lines(log: string): Promise<string[]> {
  try {
    return (await Deno.readTextFile(log)).split("\n").filter((l) => l !== "");
  } catch {
    return [];
  }
}

Deno.test("drive: takes a work item through a workflow stage and a behavior stage, stops at the human gate, and writes nothing when woken again", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);

    const first = await drive(repo, id);
    assertEquals(first.code, 0, first.output);
    let run = await repo.run(id);
    assertEquals(run.stage, "announce", first.output);
    assertEquals(await lines(log), ["built"]);
    const build = run.dispatches.find((d) => d.stage === "build");
    assertEquals(build?.driverId, "sweep");
    assertEquals(build?.outcome?.value, "succeeded");
    const evidence = await repo.data(id, "evidence-build-run");
    assertEquals(evidence.status, "succeeded");
    assert(typeof evidence.runId === "string" && evidence.runId !== "");

    const second = await drive(repo, id);
    assertEquals(second.code, 0, second.output);
    run = await repo.run(id);
    assertEquals(run.stage, "review", second.output);
    const { stdout } = await repo.swamp([
      "data",
      "query",
      `modelName == "board" && name.startsWith("comment-${id}-")`,
      "--select",
      "content",
      "--json",
    ]);
    // Text in a call's inputs is data: swamp does not evaluate it again.
    assert(stdout.includes("Built: ${{ 1 + 1 }} ready for review."), stdout);

    // At the human gate the next step is a person's: drive writes nothing,
    // the next record included, however often it is woken.
    const third = await drive(repo, id);
    assertEquals(third.code, 0, third.output);
    const next = await repo.data(id, "next-sweep");
    assertEquals(next.kind, "person");
    assertEquals(next.person, [{ kind: "approval", name: "ship-ok" }]);
    const before = await repo.versions(id);
    const journal = (await repo.run(id)).journal.length;
    const fourth = await drive(repo, id);
    assertEquals(fourth.code, 0, fourth.output);
    assertEquals(await repo.versions(id), before);
    assertEquals((await repo.run(id)).journal.length, journal);
    assertEquals(await lines(log), ["built"]);
  });
});

Deno.test("drive: supersedes the dispatch its own driverId left open, and leaves another driver's alone", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    // A sweep run that died after dispatching: its dispatch stays open.
    await repo.workItem(id, "dispatch", {
      driverId: "agent",
      ...await repo.expected(id),
    });
    const journal = (await repo.run(id)).journal.length;
    const left = await drive(repo, id);
    assertEquals(left.code, 0, left.output);
    assertEquals((await repo.run(id)).journal.length, journal);
    assertEquals((await repo.data(id, "next-sweep")).kind, "finish-dispatch");
    assertEquals(await lines(log), []);

    await repo.workItem(id, "record_outcome", {
      dispatchId: "1",
      outcome: "interrupted",
    });
    await repo.workItem(id, "dispatch", {
      driverId: "sweep",
      ...await repo.expected(id),
    });
    const taken = await drive(repo, id);
    assertEquals(taken.code, 0, taken.output);
    const run = await repo.run(id);
    assertEquals(run.stage, "announce", taken.output);
    const dead = run.dispatches.find((d) => d.id === 2);
    assertEquals(dead?.outcome?.value, "interrupted");
    assertEquals(dead?.outcome?.supersededBy, 3);
    assertEquals(
      run.dispatches.find((d) => d.id === 3)?.outcome?.value,
      "succeeded",
    );
    assertEquals(await lines(log), ["built"]);
  });
});

Deno.test("drive: two drives woken at once dispatch the work once", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    const runs = await Promise.all([
      drive(repo, id, "sweep"),
      drive(repo, id, "webhook"),
    ]);
    // One may lose the race: its dispatch is refused, while the other's is
    // open (exclusive) or once the work item has moved on (stale), and its
    // run says so.
    for (const r of runs.filter((r) => r.code !== 0)) {
      assert(
        r.output.includes("exclusive: dispatch") ||
          r.output.includes("stale: the work item is at stage"),
        r.output,
      );
    }
    const run = await repo.run(id);
    assertEquals(run.dispatches.filter((d) => d.stage === "build").length, 1);
    assertEquals(await lines(log), ["built"]);
    // When the second drive starts only after the first has finished (a
    // loaded machine), it reads the moved item and takes announce: still one
    // build, so still the work dispatched once.
    assert(["announce", "review"].includes(run.stage), run.stage);
  });
});

Deno.test("drive: a held work item is left alone", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    await repo.workItem(id, "hold", {
      reason: "waiting on the team's API decision",
      onBehalfOf: "sam",
    });
    const journal = (await repo.run(id)).journal.length;
    const out = await drive(repo, id);
    assertEquals(out.code, 0, out.output);
    assertEquals((await repo.run(id)).journal.length, journal);
    assertEquals((await repo.data(id, "next-sweep")).kind, "held");
    assertEquals(await lines(log), []);
  });
});

Deno.test("drive: a failing call records failed evidence, takes the factory's exit for it, and stops at the person's retry", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo, true);
    const id = await startedItem(repo);
    const out = await drive(repo, id);
    // The call failed, which drive-call recorded: the drive run itself is fine.
    assertEquals(out.code, 0, out.output);
    const run = await repo.run(id);
    assertEquals(run.stage, "triage", out.output);
    assertEquals((await repo.data(id, "evidence-build-run")).status, "failed");
    const next = await repo.data(id, "next-sweep");
    assertEquals(next.kind, "person");
    const journal = run.journal.length;
    const again = await drive(repo, id);
    assertEquals(again.code, 0, again.output);
    assertEquals((await repo.run(id)).journal.length, journal);
    assertEquals(await lines(log), ["broke"]);
  });
});

Deno.test("drive: a stage whose result schema refuses what drive records is left alone: no dispatch, no call, not drivable, and validate warns (#5746)", async () => {
  await withRepo(async (repo) => {
    const log = join(repo.dir, "build-log.txt");
    const dir = join(repo.dir, "workflows");
    await Deno.mkdir(dir, { recursive: true });
    await Deno.writeTextFile(
      join(dir, "workflow-build-it.yaml"),
      stringifyYaml(buildWorkflow(log)),
    );
    // The stage's result evidence asks for a field drive does not record.
    const definition = structuredClone(DEFINITION) as {
      stages: Record<string, unknown>[];
    };
    definition.stages[0].evidence = [{
      name: "build-run",
      schema: {
        type: "object",
        required: ["status", "runId", "artifactUrl"],
      },
    }];
    await repo.factory("ship", definition);
    const validate = await repo.factoryMethod("ship", "validate", {
      allowFailure: true,
    });
    assert(
      validate.output.includes(
        "refuses what @swamp/stagecraft/drive records (status and runId)",
      ),
      validate.output,
    );
    const id = await startedItem(repo);
    const journal = (await repo.run(id)).journal.length;
    for (let i = 0; i < 2; i++) {
      const out = await drive(repo, id);
      assertEquals(out.code, 0, out.output);
    }
    const run = await repo.run(id);
    assertEquals(run.journal.length, journal);
    assertEquals(run.dispatches, []);
    assertEquals(await lines(log), []);
    const next = await repo.data(id, "next-sweep");
    assertEquals(next.kind, "dispatch");
    assert(
      String(next.resultRefused).includes("artifactUrl"),
      JSON.stringify(next),
    );
    const turn = await repo.swamp([
      "behavior",
      "run",
      "ship",
      "driver_turn",
      "--input",
      "driverId=sweep",
      "--json",
    ]);
    assertEquals(turn.code, 0, turn.output);
    const list = await repo.data("ship", "driver-turn");
    assertEquals(
      (list.items as { key: string; drivable: boolean }[]).map((
        i,
      ) => [i.key, i.drivable]),
      [[id, false]],
    );
  });
});

Deno.test("drive: two drivers work one item while someone else runs next, and neither is refused for a stale read (#5746)", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    // A person and a third driver read the next step over and over while
    // the two drivers work: on 2026.12.11.1 each such read rewrote the one
    // record the drivers acted on.
    let reading = true;
    const readers = ["", "driverId=dashboard"].map(async (input) => {
      let n = 0;
      while (reading) {
        await repo.swamp(
          [
            "behavior",
            "run",
            id,
            "next",
            ...(input === "" ? [] : ["--input", input]),
            "--json",
          ],
          { allowFailure: true },
        );
        n++;
      }
      return n;
    });
    try {
      // CI.webhook: an id 2026.12.11.1 took, which still works.
      // Staggered: woken in the same instant, one would lose the dispatch
      // race by design (exclusive), which is not a stale read.
      const first = await drive(repo, id, "sweep");
      assertEquals(first.code, 0, first.output);
      assertEquals((await repo.run(id)).stage, "announce", first.output);
      const second = await drive(repo, id, "CI.webhook");
      assertEquals(second.code, 0, second.output);
      assertEquals((await repo.run(id)).stage, "review", second.output);
      for (const out of [first, second]) {
        assert(!out.output.includes("stale:"), out.output);
      }
    } finally {
      reading = false;
    }
    assert((await Promise.all(readers)).every((n) => n > 0));
    const run = await repo.run(id);
    // Each dispatch closed by its own call, none interrupted.
    assertEquals(
      run.dispatches.map((d) => [d.stage, d.driverId, d.outcome?.value]),
      [["build", "sweep", "succeeded"], [
        "announce",
        "CI.webhook",
        "succeeded",
      ]],
    );
    assertEquals(await lines(log), ["built"]);
    // Each driver read only its own record.
    assertEquals((await repo.data(id, "next-sweep")).stage, "announce");
    assertEquals((await repo.data(id, "next-CI.webhook")).kind, "person");
    // sweep's own record catches up once on its next wake (the item moved
    // since it last read); after that, woken with nothing changed, neither
    // driver writes anything.
    const wake = async () => {
      for (const driverId of ["sweep", "CI.webhook"]) {
        const out = await drive(repo, id, driverId);
        assertEquals(out.code, 0, out.output);
      }
    };
    await wake();
    assertEquals((await repo.data(id, "next-sweep")).kind, "person");
    const before = await repo.versions(id);
    await wake();
    assertEquals(await repo.versions(id), before);
  });
});

Deno.test("drive: a duplicate delivery under one driverId runs the call at most twice and never takes a wrong step (#5746)", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    const runs = await Promise.all([
      drive(repo, id, "hook"),
      drive(repo, id, "hook"),
    ]);
    // The documented worst case: the second delivery takes the first's open
    // dispatch for dead and supersedes it, or loses the dispatch race.
    for (const r of runs.filter((r) => r.code !== 0)) {
      assert(
        r.output.includes("exclusive: dispatch") ||
          r.output.includes("stale: the work item is at stage") ||
          // "no dispatch N to supersede", "only an open dispatch can be
          // superseded": the other delivery closed it first.
          r.output.includes("supersede"),
        r.output,
      );
    }
    // Both deliveries share one record, so one can rewrite it between the
    // other's steps: the advance may be left for the next wake (seen once
    // in 8 runs: evidence recorded, dispatch closed, stage still build). A
    // second delivery that starts after the first has finished takes
    // announce: a right step too.
    let run = await repo.run(id);
    assert(["build", "announce", "review"].includes(run.stage), run.stage);
    if (run.stage === "build") {
      const next = await drive(repo, id, "hook");
      assertEquals(next.code, 0, next.output);
      run = await repo.run(id);
      assertEquals(run.stage, "announce", next.output);
    }
    const built = await lines(log);
    assert(built.length >= 1 && built.length <= 2, built.join(","));
    const build = run.dispatches.filter((d) => d.stage === "build");
    assertEquals(
      build.filter((d) => d.outcome?.value === "succeeded").length,
      1,
    );
    assert(
      build.every((d) =>
        d.outcome?.value === "succeeded" || d.outcome?.value === "interrupted"
      ),
      JSON.stringify(build),
    );
  });
});

Deno.test("drive: driver_turn leaves a held item's cooldown out of recheckBy (#5746)", async () => {
  await withRepo(async (repo) => {
    const definition = structuredClone(DEFINITION) as {
      stages: { transitions?: { gates?: unknown[] }[] }[];
    };
    // build-run starts a long cooldown before 'built' opens.
    definition.stages[0].transitions![0].gates!.push({
      type: "cooldown",
      config: { afterEvidence: "build-run", seconds: 86400 },
    });
    await repo.factory("ship", definition);
    const id = await startedItem(repo);
    await repo.workItem(id, "record_evidence", {
      name: "build-run",
      payload: JSON.stringify({ status: "succeeded", runId: "r1" }),
      ...await repo.expected(id),
    });
    const turn = async () => {
      const out = await repo.swamp([
        "behavior",
        "run",
        "ship",
        "driver_turn",
        "--json",
      ]);
      assertEquals(out.code, 0, out.output);
      return await repo.data("ship", "driver-turn");
    };
    assert((await turn()).recheckBy !== null);
    await repo.workItem(id, "hold", { reason: "legal", onBehalfOf: "sam" });
    const held = await turn();
    assertEquals(held.recheckBy, null);
    assertEquals(held.heldHidden, 1);
  });
});

Deno.test("drive: on a v3 datastore it takes a work item to its human gate as a local workflow", async () => {
  const store = await Deno.makeTempDir({ prefix: "stagecraft-v3-" });
  try {
    await withRepo(async (repo) => {
      await repo.swamp([
        "datastore",
        "setup",
        "filesystem",
        "--path",
        store,
        "--format",
        "3",
        "--json",
      ]);
      const log = await setUp(repo);
      const id = await startedItem(repo);
      for (let i = 0; i < 3; i++) {
        const out = await drive(repo, id);
        assertEquals(out.code, 0, out.output);
      }
      assertEquals((await repo.run(id)).stage, "review");
      assertEquals((await repo.data(id, "next-sweep")).kind, "person");
      const before = await repo.versions(id);
      assertEquals((await drive(repo, id)).code, 0);
      assertEquals(await repo.versions(id), before);
      assertEquals(await lines(log), ["built"]);
    });
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
});

const EXAMPLES = new URL(
  "../../.claude/skills/stagecraft/references/examples/",
  import.meta.url,
);

/** Wait until `done` holds, polling, or fail after `ms`. */
async function until(
  what: string,
  done: () => Promise<boolean>,
  ms = 120_000,
): Promise<void> {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await done()) return;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`timed out waiting for ${what}`);
}

async function sweepOnServe(v3: boolean) {
  const store = await Deno.makeTempDir({ prefix: "stagecraft-v3-" });
  try {
    await withRepo(async (repo) => {
      if (v3) {
        await repo.swamp([
          "datastore",
          "setup",
          "filesystem",
          "--path",
          store,
          "--format",
          "3",
          "--json",
        ]);
      }
      const log = await setUp(repo, false, "team");
      const dead = await startedItem(repo, "team");
      const held = await startedItem(repo, "team");
      // A sweep run that died after dispatching, before swamp serve restarted.
      await repo.workItem(dead, "dispatch", {
        driverId: "sweep-team",
        ...await repo.expected(dead),
      });
      await repo.workItem(held, "hold", {
        reason: "waiting on a local run",
        onBehalfOf: "sam",
      });
      const heldJournal = (await repo.run(held)).journal.length;
      // The example, every two seconds instead of every minute.
      const sweep =
        (await Deno.readTextFile(new URL("workflows/sweep.yaml", EXAMPLES)))
          .replace('schedule: "0 * * * * *"', 'schedule: "*/2 * * * * *"');
      assert(sweep.includes("*/2"), "the example's schedule moved");
      await Deno.writeTextFile(
        join(repo.dir, "workflows", "workflow-sweep-team.yaml"),
        sweep,
      );
      const serve = await swampServe(repo);
      try {
        await until(
          `${dead} to reach review`,
          async () => (await repo.run(dead)).stage === "review",
        );
        const run = await repo.run(dead);
        assertEquals(run.dispatches[0].outcome?.value, "interrupted");
        assertEquals(run.dispatches[0].outcome?.supersededBy, 2);
        assertEquals(await lines(log), ["built"]);
        // Woken again and again with nothing changed: it writes nothing.
        const before = await repo.versions(dead);
        const journal = run.journal.length;
        await new Promise((resolve) => setTimeout(resolve, 8000));
        assertEquals(await repo.versions(dead), before);
        assertEquals((await repo.run(dead)).journal.length, journal);
        assertEquals((await repo.run(held)).journal.length, heldJournal);
        assertEquals((await repo.run(held)).stage, "build");
        const list = await repo.data("team", "driver-turn");
        assertEquals(list.items, []);
        assertEquals(list.heldHidden, 1);
      } finally {
        await stop(serve.child, serve.outputs);
      }
    });
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
}

Deno.test("drive: the example sweep on swamp serve drives work items with no session, supersedes its own dead dispatch, leaves a held one, and stops at the human gate", async () => {
  await sweepOnServe(false);
});

Deno.test("drive: the example sweep on swamp serve does the same on a v3 datastore", async () => {
  await sweepOnServe(true);
});
