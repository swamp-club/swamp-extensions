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
/** An item goes through its stages with no `swamp serve`. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  claimed,
  DRIVE,
  hold,
  ITEM,
  letGo,
  lines,
  next,
  runsOf,
  stage,
  triedAgain,
  withStages,
} from "./drive/set_up.ts";
import { until } from "./harness.ts";

Deno.test("drive takes an item to a person, and on to its end", () =>
  withStages(async (repo) => {
    await repo.must(...DRIVE);
    assertEquals(
      [(await next(repo)).state, (await next(repo)).action],
      ["approving", "wait"],
    );
    // Asked again while a person looks at it, it does nothing.
    await repo.must(...DRIVE);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    await repo.run(ITEM, "acme_approve");
    await repo.must(...DRIVE);
    assertEquals(
      [(await next(repo)).state, (await next(repo)).action],
      ["done", "ended"],
    );
    assertEquals(await lines(repo, "building"), ["start", "end"]);
  }));

Deno.test("two drives and a stage by hand do its work once", () =>
  withStages(async (repo) => {
    const all = await Promise.all([
      repo.swamp(...DRIVE),
      repo.swamp(...DRIVE),
      repo.swamp("workflow", "run", "acme-planning", "--input", `item=${ITEM}`),
    ]);
    for (const { ok, output } of all) assert(ok, output);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    assertEquals((await next(repo)).state, "approving");
  }));

Deno.test("killed in a stage's work, the next drive takes it over at once", () =>
  withStages(async (repo) => {
    await hold(repo);
    const run = repo.start(...DRIVE);
    await until(
      "the work starts",
      async () => (await lines(repo, "planning")).length > 0,
    );
    run.kill("SIGKILL");
    await run.status;
    await letGo(repo);
    await repo.must(...DRIVE);
    assertEquals(await lines(repo, "planning"), ["start", "start", "end"]);
    assertStringIncludes(
      (await claimed(repo)).tookOver as string,
      `process ${run.pid} is gone`,
    );
    assertEquals((await next(repo)).state, "approving");
    await repo.must("run", "doctor", "--fix");
    const runs = await runsOf(repo);
    assertEquals(runs.filter(({ status }) => status === "running"), []);
  }));

Deno.test("a stage that keeps failing ends up in front of a person", () =>
  withStages(async (repo) => {
    await repo.must("workflow", "delete", "acme-planning", "--force");
    await repo.workflow(
      "acme-planning",
      triedAgain(await stage("planning", "acme_planned")),
    );
    await Deno.writeTextFile(join(repo.dir, "fail"), "");
    for (let n = 1; n <= 3; n++) {
      const { ok, output } = await repo.swamp(...DRIVE);
      assertEquals(ok, false);
      assertStringIncludes(output, "The work failed");
      assertEquals((await next(repo)).action, "stopped", `drive ${n}`);
      assertEquals((await lines(repo, "planning")).length, n);
    }
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "needs_attention");
    assertStringIncludes((await claimed(repo)).why as string, "3 times");
    assertEquals((await lines(repo, "planning")).length, 3);
  }));

Deno.test("an overdue timer goes before its stage", () =>
  withStages(async (repo) => {
    await new Promise((resolve) => setTimeout(resolve, 61_000));
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "needs_attention");
    assertEquals(await lines(repo, "planning"), []);
  }, "1m"));

Deno.test("a timer that drive saw before the item moved is refused", () =>
  withStages(async (repo) => {
    const since = async () =>
      (await repo.data(ITEM, "_lifecycle")).transitionedAt as string;
    const seen = await since();
    // It leaves the state and comes back, so only the time tells them apart.
    await repo.run(ITEM, "acme_stalled", { state: "planning" });
    await repo.run(ITEM, "acme_resume");
    await repo.refused(ITEM, "acme_stalled", { since: seen }, "is not met");
    assertEquals((await repo.data(ITEM, "_lifecycle")).state, "planning");
    await repo.run(ITEM, "acme_stalled", { since: await since() });
    assertEquals(
      (await repo.data(ITEM, "_lifecycle")).state,
      "needs_attention",
    );
  }));

Deno.test("a cancelled stage gives its claim back, also under serve", () =>
  withStages(async (repo) => {
    const lease = async () => {
      const { turn, ended } = await repo.data(
        `lease-${ITEM}-stage-planning`,
        "lease-main",
      );
      return [turn, (ended as { cause: string } | undefined)?.cause];
    };
    const cancel = async (
      start: (...args: string[]) => Deno.ChildProcess,
      starts: number,
    ) => {
      const run = start(
        ...["workflow", "run", "acme-planning", "--input", `item=${ITEM}`],
      );
      await until(
        "the work starts",
        async () => (await lines(repo, "planning")).length === starts,
      );
      // Serve may have started one of its own, and only one has the stage.
      const { runId } = (await runsOf(repo, "acme-planning"))
        .find(({ status }) => status === "running")!;
      const asked = start("workflow", "cancel", "--run", runId);
      assertEquals((await asked.status).success, true);
      await run.status;
      await until(
        "the claim is given back",
        async () => (await lease())[1] === "released",
      );
      assertEquals(await lease(), [starts, "released"]);
      assertEquals(
        (await repo.data(ITEM, "_lifecycle")).state,
        "needs_attention",
      );
    };
    await hold(repo);
    await cancel((...args) => repo.start(...args), 1);
    await repo.run(ITEM, "acme_resume");
    await repo.crashing(({ client }) => cancel(client, 2));
    await repo.run(ITEM, "acme_resume");
    await letGo(repo);
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
  }));
