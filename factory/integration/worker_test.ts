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
import {
  COST,
  DONE,
  FAILED,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { join } from "@std/path";
import {
  atForge,
  gitIn,
  openItem,
  readmeStage,
  readyToWork,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

Deno.test("the README's stage carries out a plan, checks the commit and gives the workspace back", async () => {
  await withRepo(async (repo) => {
    const stage = await readmeStage(join(repo.dir, "forge"));
    await repo.workflow("stage", stage);
    const run = (item: string) =>
      repo.swamp("workflow", "run", "stage", "--input", `item=${item}`);
    const cause = async (item: string) =>
      ((await repo.data(`lease-${item}`, "lease-main")).ended as {
        cause: string;
      }).cause;
    const set = async (item: string) => {
      const opened = await openItem(repo, item);
      await repo.runType(
        "@swamp/factory/findings",
        "open",
        `${item}-findings`,
        {
          settings: { requiredVerifiers: { commit: ["tests"] } },
        },
      );
      await repo.runType(
        "@swamp/factory/evidence",
        "repin",
        `${item}-evidence`,
        {
          settings: { requiredEvidence: { plan: [], commit: ["work"] } },
        },
      );
      const test = "test -f src/new\n";
      return { ...opened, ...await atForge(repo, item, opened.checkout, test) };
    };

    await placeAgent(repo.dir, `mkdir src; echo n >src/new; ${DONE}`);
    const { checkout, plan } = await set("acme-42");
    const first = await run("acme-42");
    assert(first.ok, first.output);
    const head = await gitIn(checkout, "rev-parse", "HEAD");
    const { subject } = await repo.data("acme-42", "subject-commit");
    assertEquals(subject, `commit:acme-42@${head}#1`);
    const { verifiers } = await repo.summary("acme-42", "findings", "commit");
    assertEquals(verifiers, { tests: "pass" });
    const work = await workOn(repo, "acme-42", "commit");
    assertEquals([work?.plan, work?.paths], [plan, ["src/new"]]);
    assertEquals(await cause("acme-42"), "released");

    // The agent fails: the stage does, and the workspace is free all the same.
    await placeAgent(repo.dir, FAILED);
    const other = await set("acme-43");
    const second = await run("acme-43");
    assertEquals(second.ok, false);
    assertStringIncludes(second.output, "The work was not done");
    assertEquals(
      await gitIn(other.checkout, "rev-parse", "HEAD"),
      other.base,
    );
    const spent = (await workOn(repo, "acme-43", "plan"))?.spent;
    assertEquals(spent, { costUsd: COST, unknown: 0 });
    assertEquals(await cause("acme-43"), "released");
    await repo.run("acme-43-worker", "tidy");
    await repo.run("acme-43-workspace", "tidy");
    assertEquals(await there(other.checkout), false);

    // A workspace that cannot be made keeps nobody waiting either.
    const third = await set("acme-44");
    await Deno.remove(third.remote, { recursive: true });
    const failed = await run("acme-44");
    assertEquals(failed.ok, false);
    assertStringIncludes(failed.output, "git ls-remote failed");
    assertEquals(await cause("acme-44"), "released");
  });
});

Deno.test("a worker refuses, and starts no agent, without approval, lease or attempts", async () => {
  await withRepo(async (repo) => {
    await placeAgent(repo.dir, FAILED);
    const worker = "acme-1-worker";
    const { plan } = await readyToWork(repo, "acme-1", {
      budget: { usd: 1, minutes: 5, attempts: 1 },
    });
    const refused = (message: string) =>
      repo.refused(worker, "work", { subject: plan }, message);

    await repo.run(worker, "open");
    await repo.repin(worker, { approvedWhen: "notes.decision.approved" });
    await refused("[factory:not_allowed]");
    await repo.repin(worker, { approvedWhen: "true", lease: "lease-other" });
    await refused("lease-other");
    await repo.repin(worker, { lease: "lease-acme-1" });
    await repo.run("lease-acme-1", "release", { subject: plan, turn: 1 });
    await refused("Acquire it first");
    assertEquals(await startsOf(repo.dir), 0);

    await repo.run("lease-acme-1", "acquire", { subject: plan });
    await refused("It could not");
    await refused("All 1 attempts");
    assertEquals(await startsOf(repo.dir), 1);
  });
});
