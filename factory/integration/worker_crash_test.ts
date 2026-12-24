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

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  COST,
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { type Repo, until } from "./harness.ts";
import {
  busy,
  gitIn,
  kill,
  readyToWork,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKER = `${ITEM}-worker`;
const CHANGE = `echo changed >tracked.txt; ${DONE}`;

const start = (repo: Repo, subject: string) =>
  repo.start(
    ...["behavior", "run", WORKER, "work", "--input", `subject=${subject}`],
  );

Deno.test("killed while the agent works: the agent ends too, and the next run starts anew", () =>
  withRepo(async (repo) => {
    const { plan, checkout, base } = await readyToWork(repo, ITEM);
    const written = join(repo.dir, "written");
    await placeAgent(
      repo.dir,
      `while :; do echo x >>"${written}"; echo half >tracked.txt; sleep 0.1; done`,
    );
    const run = start(repo, plan);
    await until("the agent works", () => there(written));
    await kill(run);
    await new Promise((resolve) => setTimeout(resolve, 1_500));
    const { size } = await Deno.stat(written);
    await new Promise((resolve) => setTimeout(resolve, 1_000));
    assertEquals((await Deno.stat(written)).size, size, "The agent goes on");
    assertEquals(
      await Deno.readTextFile(join(checkout, "tracked.txt")),
      "one\n",
    );

    await placeAgent(repo.dir, CHANGE);
    await repo.run(WORKER, "work", { subject: plan });
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), base);
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.spent, { costUsd: COST, unknown: 1 });
    assertEquals(await there(`${checkout}-attempts`), false);
  }));

Deno.test("killed between the commit and its record: the next run finishes the same commit for nothing", () =>
  withRepo(async (repo) => {
    const { plan, checkout, base } = await readyToWork(repo, ITEM, {
      budget: { usd: 1, minutes: 5, attempts: 1 },
    });
    const go = join(repo.dir, "go");
    await placeAgent(
      repo.dir,
      `while [ ! -e "${go}" ]; do sleep 0.1; done; ${CHANGE}`,
    );
    const run = start(repo, plan);
    await until("the agent works", async () => await startsOf(repo.dir) === 1);
    const free = await busy(repo, ITEM);
    await Deno.writeTextFile(go, "");
    const head = () => gitIn(checkout, "rev-parse", "HEAD");
    await until("the commit is there", async () => await head() !== base);
    await new Promise((resolve) => setTimeout(resolve, 500));
    await kill(run);
    await free();
    const commit = await head();

    await repo.run(WORKER, "work", { subject: plan });
    assertEquals([await head(), await startsOf(repo.dir)], [commit, 1]);
    const { subject } = await repo.data(ITEM, "subject-commit");
    assertEquals(subject, `commit:${ITEM}@${commit}#1`);
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.spent, { costUsd: COST, unknown: 0 });
  }));

Deno.test("killed while the workspace moves: an edit made since stops the next run, and is never lost", () =>
  withRepo(async (repo) => {
    const { plan, checkout, base } = await readyToWork(repo, ITEM);
    await placeAgent(
      repo.dir,
      `mkdir src; i=0; while [ $i -lt 1500 ]; do echo $i >src/$i; i=$((i+1)); done; ${CHANGE}`,
    );
    const run = start(repo, plan);
    await until(
      "the commit is kept",
      () => there(join(checkout, ".git/refs/factory/work")),
    );
    await kill(run);
    const kept = await gitIn(
      checkout,
      ...["for-each-ref", "--format=%(objectname)", "refs/factory/work"],
    );
    const moved = await gitIn(checkout, "rev-parse", "HEAD");
    assert([base, kept].includes(moved));

    const file = join(checkout, "tracked.txt");
    const before = await Deno.readTextFile(file);
    await Deno.writeTextFile(file, "mine\n");
    const status = await gitIn(checkout, "status", "--porcelain", "-uall");
    const { ok, output } = await repo.try(WORKER, "work", { subject: plan });
    assertEquals(ok, false);
    assertStringIncludes(
      output,
      'Somebody changed the workspace, so it was left as it is: "tracked.txt"',
    );
    assertEquals(await Deno.readTextFile(file), "mine\n");
    assertEquals(
      [
        await gitIn(checkout, "status", "--porcelain", "-uall"),
        await gitIn(checkout, "rev-parse", "HEAD"),
      ],
      [status, moved],
    );

    await Deno.writeTextFile(file, before);
    await repo.run(WORKER, "work", { subject: plan });
    assertEquals(
      [
        await gitIn(checkout, "rev-parse", "HEAD"),
        await gitIn(checkout, "status", "--porcelain"),
        await startsOf(repo.dir),
      ],
      [kept, "", 1],
    );
  }));

Deno.test("killed before the agent, and again before the record: it goes on by itself", () =>
  withRepo(async (repo) => {
    const { plan, checkout } = await readyToWork(repo, ITEM);
    await placeAgent(repo.dir, CHANGE);
    const early = await busy(repo, ITEM);
    const first = start(repo, plan);
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    await kill(first);
    await early();
    assertEquals(await startsOf(repo.dir), 0);

    // The evidence is refused after the item has moved on to the commit.
    await repo.repin(`${ITEM}-evidence`, { requiredEvidence: { plan: [] } });
    await repo.refused(WORKER, "work", { subject: plan }, "commit");
    const head = await gitIn(checkout, "rev-parse", "HEAD");
    const made = await repo.data(ITEM, "subject-commit");
    assertEquals(made.subject, `commit:${ITEM}@${head}#1`);

    await repo.repin(`${ITEM}-evidence`, {
      requiredEvidence: { plan: [], commit: ["work"] },
    });
    await repo.run(WORKER, "work", { subject: plan });
    assertEquals(
      [await gitIn(checkout, "rev-parse", "HEAD"), await startsOf(repo.dir)],
      [head, 1],
    );
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.spent, { costUsd: COST, unknown: 0 });
  }));
