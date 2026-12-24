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
import { type Repo, until } from "./harness.ts";
import {
  COST,
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import {
  busy,
  countsUp,
  gitIn,
  kill,
  outcomeOf,
  readyToWork,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKER = `${ITEM}-worker`;
const VERIFY = "@swamp/factory/verify";

/** Starts verify on a commit whose check fails, with a worker to repair it. */
async function repairing(repo: Repo, passes: number, agent: string) {
  const opened = await readyToWork(repo, ITEM);
  await countsUp(repo, ITEM, passes);
  await repo.run(WORKER, "work", { subject: opened.plan });
  const failed = await gitIn(opened.checkout, "rev-parse", "HEAD");
  await placeAgent(repo.dir, agent);
  const run = repo.start(
    ...["workflow", "run", VERIFY, "--input", `item=${ITEM}`],
    ...["--input", "kind=commit", "--input", `repairWith=${WORKER}`],
    ...["--input", `checkers:json=["${ITEM}-tests"]`],
  );
  await until("the repair works", async () => await startsOf(repo.dir) === 2);
  return { ...opened, failed, run };
}

/** Goes on with the run that was killed. */
async function resume(repo: Repo): Promise<void> {
  const recovered = await repo.must("workflow", "recover", VERIFY);
  const id = recovered.match(/--run ([0-9a-f-]{36})/)?.[1];
  assert(id, recovered);
  await repo.must("workflow", "resume", VERIFY, "--run", id);
}

const COUNT = `wc -c <"$here/starts" | tr -d ' ' >tracked.txt; ${DONE}`;

Deno.test("verify killed while the repair works: going on starts it anew, on the same commit", () =>
  withRepo(async (repo) => {
    const { checkout, failed, run } = await repairing(repo, 3, "sleep 60");
    await kill(run);
    await placeAgent(repo.dir, COUNT);
    await resume(repo);
    assertEquals((await outcomeOf(repo, ITEM)).result, "pass");
    assertEquals(
      [await startsOf(repo.dir), await gitIn(checkout, "rev-parse", "HEAD^")],
      [3, failed],
    );
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.spent, { costUsd: 2 * COST, unknown: 1 });
  }));

for (const by of ["going on with it", "work on the plan"]) {
  Deno.test(`verify killed once the repair is committed: ${by} finishes that commit for nothing`, () =>
    withRepo(async (repo) => {
      const go = join(repo.dir, "go");
      const { plan, checkout, failed, run } = await repairing(
        repo,
        2,
        `while [ ! -e "${go}" ]; do sleep 0.1; done; ${COUNT}`,
      );
      const free = await busy(repo, ITEM);
      await Deno.writeTextFile(go, "");
      const head = () => gitIn(checkout, "rev-parse", "HEAD");
      await until("the repair is there", async () => await head() !== failed);
      await new Promise((resolve) => setTimeout(resolve, 500));
      await kill(run);
      await free();
      const repaired = await head();
      assertEquals(
        (await repo.data(ITEM, "subject-commit")).digest,
        failed,
      );

      if (by === "work on the plan") {
        await repo.run(WORKER, "work", { subject: plan });
      } else {
        await resume(repo);
        assertEquals((await outcomeOf(repo, ITEM)).result, "pass");
      }
      assertEquals(
        [
          await startsOf(repo.dir),
          await head(),
          (await repo.data(ITEM, "subject-commit")).digest,
          await gitIn(checkout, "rev-parse", "HEAD^"),
          await there(`${checkout}-attempts`),
        ],
        [2, repaired, repaired, failed, false],
      );
      const work = await workOn(repo, ITEM, "commit");
      assertEquals(work?.spent, { costUsd: 2 * COST, unknown: 0 });
    }));
}
