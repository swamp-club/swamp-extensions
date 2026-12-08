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
import { type SwampRepo, withRepo, WORK_ITEM_TYPE } from "../harness.ts";
import { parseExample } from "../../extensions/models/_lib/engine/fake_swamp.ts";
import { stop, swampServe } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// A terminal stage's onEnter call on the real engine (swamp-club #5095): a
// global transition into a terminal stage runs a repository workflow once,
// and run_on_enter then runs nothing; a finish runs a built-in tracker method
// in the write's process; through a serve the call runs too; on a v3
// datastore a workflow call waits for the shipped run-on-enter workflow,
// which runs it at top level.
// ---------------------------------------------------------------------------

/** The workflow the abandoned stage calls: it appends its idempotency key to
 * a log file, so a test counts how often it ran. */
function logWorkflow() {
  return {
    id: "c0ffee00-5095-4abc-8def-000000000001",
    name: "log-finish",
    version: 1,
    inputs: {
      properties: {
        _stagecraft: { type: "object" },
        log: { type: "string" },
      },
      required: ["_stagecraft", "log"],
    },
    jobs: [{
      name: "log",
      steps: [{
        name: "log",
        task: {
          type: "model_method",
          modelType: "command/shell",
          modelName: "finish-log",
          methodName: "execute",
          inputs: {
            run: 'echo "${{ inputs._stagecraft.idempotencyKey }} ' +
              "${{ inputs._stagecraft.transition }} " +
              '${{ inputs._stagecraft.trackerStatus }}" >> ${{ inputs.log }}',
          },
        },
      }],
    }],
  };
}

function definition(log: string) {
  return {
    schemaVersion: 5,
    stages: [
      {
        id: "work",
        initial: true,
        tracker: { status: "in_progress" },
        transitions: [{ name: "finish", to: "done" }],
      },
      {
        id: "done",
        terminal: true,
        tracker: { status: "closed" },
        onEnter: {
          behavior: {
            behaviorIdOrName: "board",
            methodName: "comment",
            inputs: { body: "Finished: dependents can go ahead." },
            passAsInputs: ["issue"],
          },
          let: { issue: 'item.externalRefs["builtin"]' },
        },
      },
      {
        id: "abandoned",
        terminal: true,
        tracker: { status: "closed" },
        onEnter: {
          workflow: { name: "log-finish", inputs: { log } },
          inputsSchema: {
            type: "object",
            properties: { _stagecraft: { type: "object" } },
          },
        },
      },
    ],
    globalTransitions: [{ name: "abandon", to: "abandoned", manual: true }],
  };
}

async function setUp(repo: SwampRepo): Promise<string> {
  const log = join(repo.dir, "finish-log.txt");
  const dir = join(repo.dir, "workflows");
  await Deno.mkdir(dir, { recursive: true });
  await Deno.writeTextFile(
    join(dir, "workflow-log-finish.yaml"),
    stringifyYaml(logWorkflow()),
  );
  await repo.factory("fin", definition(log));
  return log;
}

/** File a built-in ticket on 'board' and start its work item; the key. */
async function startedItem(repo: SwampRepo): Promise<string> {
  const { output } = await repo.swamp([
    "behavior",
    "run",
    "board",
    "create",
    "--input",
    "title=Retire the old importer",
    "--input",
    "body=b",
    "--input",
    "type=feature",
    "--json",
  ]);
  const id = output.match(/board-\d+/)?.[0];
  if (id === undefined) throw new Error(output);
  await repo.workItem(id, "start", {
    factory: "fin",
    externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
  });
  return id;
}

async function lines(log: string): Promise<string[]> {
  try {
    return (await Deno.readTextFile(log)).split("\n").filter((l) => l !== "");
  } catch {
    return [];
  }
}

Deno.test("onEnter: a global transition into a terminal stage runs its workflow once; run_on_enter then runs nothing", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    const advanced = await repo.workItem(id, "advance", {
      transition: "abandon",
      confirm: "true",
      ...await repo.expected(id),
    });
    assert(
      advanced.output.includes("onEnter: ran workflow log-finish"),
      advanced.output,
    );
    const run = await repo.run(id);
    assertEquals(run.status, "terminal");
    const key = `${id}:${run.era}:abandoned:1`;
    assertEquals(await lines(log), [`${key} abandon closed`]);
    const events = run.journal.filter((e) => e.type === "on_enter");
    assertEquals(events.map((e) => [e.type, e.outcome]), [
      ["on_enter", "succeeded"],
    ]);

    const again = await repo.workItem(id, "run_on_enter");
    assert(again.output.includes("already succeeded"), again.output);
    assert(again.output.includes("nothing ran"), again.output);
    assertEquals((await lines(log)).length, 1);
    assertEquals(
      (await repo.run(id)).journal.length,
      run.journal.length,
    );
  });
});

Deno.test("onEnter: a call that fails leaves the item finished; run_on_enter retries it once it can run", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const workflow = join(repo.dir, "workflows", "workflow-log-finish.yaml");
    const text = await Deno.readTextFile(workflow);
    await Deno.remove(workflow);
    const id = await startedItem(repo);
    const advanced = await repo.workItem(id, "advance", {
      transition: "abandon",
      confirm: "true",
      ...await repo.expected(id),
    });
    assert(
      advanced.output.includes("onEnter: workflow log-finish failed"),
      advanced.output,
    );
    assertEquals((await repo.run(id)).status, "terminal");
    const status = await repo.workItem(id, "status");
    assert(status.output.includes("run run_on_enter"), status.output);

    await Deno.writeTextFile(workflow, text);
    const retried = await repo.workItem(id, "run_on_enter");
    assert(
      retried.output.includes("onEnter: ran workflow log-finish"),
      retried.output,
    );
    const again = await repo.workItem(id, "run_on_enter");
    assert(again.output.includes("nothing ran"), again.output);
    assertEquals((await lines(log)).length, 1);
    const run = await repo.run(id);
    assertEquals(
      run.journal.flatMap((e) => e.type === "on_enter" ? [e.outcome] : []),
      ["failed", "succeeded"],
    );
  });
});

Deno.test("onEnter: a finish runs a built-in tracker method in the write's own process", async () => {
  await withRepo(async (repo) => {
    await setUp(repo);
    const id = await startedItem(repo);
    const advanced = await repo.workItem(id, "advance", {
      transition: "finish",
      ...await repo.expected(id),
    });
    assert(
      advanced.output.includes("onEnter: ran behavior board comment"),
      advanced.output,
    );
    const { stdout } = await repo.swamp([
      "data",
      "query",
      `modelName == "board" && name.startsWith("comment-${id}-")`,
      "--select",
      "content",
      "--json",
    ]);
    assert(
      stdout.includes("Finished: dependents can go ahead."),
      stdout,
    );
  });
});

Deno.test("onEnter: a write through a serve runs the call", async () => {
  await withRepo(async (repo) => {
    const log = await setUp(repo);
    const id = await startedItem(repo);
    const serve = await swampServe(repo);
    try {
      const expected = await repo.expected(id);
      const advanced = await repo.swamp([
        "behavior",
        "run",
        WORK_ITEM_TYPE,
        "advance",
        id,
        "--input",
        "transition=abandon",
        "--input",
        "confirm=true",
        ...Object.entries(expected).flatMap(([k, v]) => [
          "--input",
          `${k}=${v}`,
        ]),
        "--server",
        serve.url.replace(/^http/, "ws"),
      ]);
      assert(
        advanced.output.includes("onEnter: ran workflow log-finish"),
        advanced.output,
      );
    } finally {
      await stop(serve.child, serve.outputs);
    }
    assertEquals((await lines(log)).length, 1);
  });
});

Deno.test("onEnter: on a v3 datastore a workflow call waits for run-on-enter, which runs it once", async () => {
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
      const advanced = await repo.workItem(id, "advance", {
        transition: "abandon",
        confirm: "true",
        ...await repo.expected(id),
      });
      assert(advanced.output.includes("did not run"), advanced.output);
      assert(
        advanced.output.includes("@swamp/stagecraft/run-on-enter"),
        advanced.output,
      );
      assertEquals(await lines(log), []);
      const status = await repo.workItem(id, "status");
      assert(status.output.includes("run run_on_enter"), status.output);

      for (let i = 0; i < 2; i++) {
        await repo.swamp([
          "workflow",
          "run",
          "@swamp/stagecraft/run-on-enter",
          "--input",
          `workItem=${id}`,
          "--json",
        ]);
      }
      const run = await repo.run(id);
      assertEquals((await lines(log)).length, 1);
      assertEquals(
        run.journal.filter((e) => e.type === "on_enter").map((e) =>
          e.type === "on_enter" ? e.outcome : ""
        ),
        ["not_run", "succeeded"],
      );
    });
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
});

const EXAMPLES = new URL(
  "../../.claude/skills/stagecraft/references/examples/",
  import.meta.url,
);

Deno.test("onEnter: the respect-dependencies example releases the tickets an abandoned one blocks", async () => {
  await withRepo(async (repo) => {
    const dir = join(repo.dir, "workflows");
    await Deno.mkdir(dir, { recursive: true });
    await Deno.copyFile(
      new URL("workflows/clear-dependents.yaml", EXAMPLES),
      join(dir, "workflow-clear-dependents.yaml"),
    );
    const { definition } = parseExample(
      await Deno.readTextFile(new URL("respect-dependencies.yaml", EXAMPLES)),
    );
    await repo.factory("deps", definition);
    const file = async (title: string) => {
      const { output } = await repo.swamp([
        "behavior",
        "run",
        "board",
        "create",
        "--input",
        `title=${title}`,
        "--input",
        "body=b",
        "--input",
        "type=feature",
        "--json",
      ]);
      const id = output.match(/board-\d+/)?.[0];
      if (id === undefined) throw new Error(output);
      return id;
    };
    const blocker = await file("Retire the old importer");
    const dependent = await file("Ship the new importer");
    const loner = await file("Unrelated work");
    await repo.swamp([
      "behavior",
      "run",
      "board",
      "relate",
      "--input",
      `issue=${dependent}`,
      "--input",
      "type=blocked_by",
      "--input",
      `to=${blocker}`,
      "--json",
    ]);
    assertEquals(
      ((await repo.data("board", `issue-${dependent}`)).relations as {
        type: string;
      }[]).map((r) => r.type),
      ["blocked_by"],
    );
    for (const id of [blocker, loner]) {
      await repo.workItem(id, "start", {
        factory: "deps",
        externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
      });
      const advanced = await repo.workItem(id, "advance", {
        transition: "abandon",
        confirm: "true",
        ...await repo.expected(id),
      });
      assert(
        advanced.output.includes("onEnter: ran workflow clear-dependents"),
        advanced.output,
      );
    }
    // The relation was kept on both tickets; unrelate removed it from both.
    for (const id of [dependent, blocker]) {
      const issue = await repo.data("board", `issue-${id}`);
      assertEquals(issue.relations, [], JSON.stringify(issue));
    }
    const { stdout } = await repo.swamp([
      "data",
      "query",
      `modelName == "board" && name.startsWith("comment-${dependent}-")`,
      "--select",
      "content",
      "--json",
    ]);
    assert(
      stdout.includes(`${blocker} ended at abandoned`),
      stdout,
    );
  });
});
