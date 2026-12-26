// Copyright (C) 2026 Elder Swamp Club, Inc.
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
import { stringify } from "@std/yaml";
import { Repo } from "./harness.ts";

const COMMAND = "@swamp/factory/checker-command";
const ITEM = "demo-1";
/** As from Europe to the west of America. */
const ROUND_TRIP_MS = 165;

/** Which steps of the last run ended. */
async function stepsOf(repo: Repo): Promise<string[]> {
  const found = await repo.must(
    ...["workflow", "history", "search", "@swamp/factory/verify", "--json"],
  );
  const { results } = JSON.parse(found) as { results: { runId: string }[] };
  const run = JSON.parse(
    await repo.must(
      ...["workflow", "history", "get", results[0].runId, "--json"],
    ),
  ) as {
    jobs: {
      steps: { name: string; status: string }[];
    }[];
  };
  return run.jobs.flatMap(({ steps }) => steps)
    .filter(({ status }) => status !== "skipped")
    .map(({ name }) => name);
}

/** Each step that serve sent to a worker, in order, from serve's own log. */
async function sentToWorker(repo: Repo): Promise<string[]> {
  const steps: string[] = [];
  for await (const { name } of Deno.readDir(repo.dir)) {
    if (!/^serve-.*\.log$/.test(name)) continue;
    const log = await Deno.readTextFile(join(repo.dir, name));
    for (
      const [, step] of log.matchAll(
        /Dispatching .*\(step "([^"]+)"\) to worker "builder"/g,
      )
    ) steps.push(step);
  }
  return steps;
}

Deno.test("verify on a remote worker far away: only checks and repairs run there", () =>
  Repo.with(async (repo) => {
    const work = join(repo.dir, "work.txt");
    const places = join(repo.dir, "places.txt");
    await Deno.writeTextFile(work, "");
    await Deno.writeTextFile(places, "");
    await repo.create("@swamp/factory/item", ITEM);
    await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
    await repo.create("@swamp/factory/evidence", `${ITEM}-evidence`);
    await repo.run(ITEM, "open", { title: "Fix it" });
    await repo.run(`${ITEM}-findings`, "open", {
      settings: { requiredVerifiers: { plan: ["one"] } },
    });
    await repo.run(`${ITEM}-evidence`, "open", {
      settings: { requiredEvidence: { plan: [] } },
    });
    await repo.advance(ITEM, "plan", "v1");
    // Passes after one repair, and says on which machine it ran.
    await repo.create(COMMAND, `${ITEM}-one`, {
      verifier: "one",
      command: [
        ...["sh", "-c"],
        `echo "$XDG_CACHE_HOME" >>${places}; test $(wc -l <${work}) -ge 1`,
      ],
      env: ["XDG_CACHE_HOME"],
      workingDir: repo.dir,
    });
    await repo.create("@demo/worker", `${ITEM}-worker`, { file: work });
    await repo.workflow(
      "stage",
      stringify({
        jobs: [{
          name: "stage",
          steps: [{
            name: "verify",
            labels: { role: "builder" },
            writes: true,
            task: {
              type: "workflow",
              workflowIdOrName: "@swamp/factory/verify",
              inputs: {
                item: ITEM,
                kind: "plan",
                checkers: [`${ITEM}-one`],
                repairWith: `${ITEM}-worker`,
              },
            },
          }],
        }],
      }),
    );
    await repo.withRemote("role=builder", async (run) => {
      const verify = async () => {
        const { ok, output } = await run("workflow", "run", "stage");
        assert(ok, output);
        const { result, why } = await repo.data(
          `${ITEM}-findings`,
          "outcome-main",
        );
        assertEquals([result, why], ["pass", "1 passed"], output);
        return await stepsOf(repo);
      };
      const names = await verify();
      assert(names.includes("repair-1"), names.join());
      assert(names.includes("outcome-2"), names.join());
      assert(!names.some((name) => name.endsWith("-3")), names.join());

      const passed = await verify();
      assertEquals(passed.sort(), [
        ...[`check-${ITEM}-one`, "evidence", "findings", "look", "look-0"],
        ...["look-1", "outcome-1", "repairer", "result"],
      ]);
      // Every other step only reads or writes notes, next to the repository.
      const check = `check-${ITEM}-one`;
      assertEquals(await sentToWorker(repo), [
        ...[check, "repair-1", `recheck-1-${ITEM}-one`],
        check,
      ]);
    }, { roundTripMs: ROUND_TRIP_MS });
    const ran = (await Deno.readTextFile(places)).trim().split("\n");
    assertEquals(ran, Array(3).fill(join(repo.builder, ".cache")));
  }));
