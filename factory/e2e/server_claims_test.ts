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
import {
  hold,
  ITEM,
  lines,
  reviewing,
  runsOf,
  withStages,
} from "../integration/drive/set_up.ts";
import { until } from "../integration/harness.ts";
import {
  aWhile,
  claims,
  isGoing,
  moved,
  STARTED,
  verified,
  VERIFY,
} from "./server.ts";

Deno.test("a stage lost its claim in a repair: only the one that has it repairs, one at a time", () =>
  withStages(async (repo) => {
    const [fixed, held] = ["fixed", "hold-repair"].map((name) =>
      join(repo.dir, name)
    );
    await repo.create("@demo/worker", `${ITEM}-worker`, {
      file: fixed,
      hold: held,
    });
    await reviewing(
      repo,
      (whole) =>
        whole.replace(
          /^( *)kind: plan$/m,
          "$&\n$1repairWith: \${{ inputs.item }}-worker",
        ),
      fixed,
    );
    await Deno.writeTextFile(held, "");
    const log = async () =>
      (await Deno.readTextFile(`${fixed}-log`).catch(() => ""))
        .split("\n").filter(Boolean).map((line) => line.split(" "));
    const starts = async () =>
      (await log()).filter(([word]) => word === "start").length;
    await repo.crashing(async ({ client, redeploy }) => {
      client(...STARTED["by hand"]);
      await until("the first repairs", async () => await starts() === 1);
      const [{ runId }] = await runsOf(repo, VERIFY);
      // Another has the claim before serve is back, and dies with it.
      await redeploy(() =>
        repo.runType(
          "@swamp/factory/lease",
          "claim",
          `lease-${ITEM}-stage-planning`,
          { item: ITEM, state: "planning", minutes: 60 },
        ).then(() => {})
      );
      await until(
        "the first verify ends",
        async () =>
          (await runsOf(repo, VERIFY)).find((run) => run.runId === runId)
            ?.status === "succeeded",
        180,
      );
      assertEquals(await starts(), 1, await claims(repo));
      const other = client(...STARTED["by hand"]).status;
      await until("the other repairs", async () => await starts() === 2, 180);
      // Longer than serve takes to go on with what was cut off.
      await aWhile(40_000);
      await Deno.remove(held);
      await other;
      await moved(repo);
      await verified(repo);
      const all = await log();
      const words = all.filter(([word]) => word !== "beat");
      console.log(words.join("\n"), await claims(repo));
      const [[, a], [, b]] = words;
      assertEquals(words, [["start", a], ["start", b], ["end", b]]);
      const second = all.findIndex(([, run]) => run === b);
      assert(all.slice(second).every(([, run]) => run === b));
      assertEquals(await Deno.readTextFile(fixed), "fixed\n");
      const { verifiers } = await repo.summary(ITEM, "findings", "plan");
      assertEquals(verifiers, { tests: "pass" });
    });
  }));

Deno.test("a server is killed in a stage again and again: after maxClaims a person looks", () =>
  withStages(async (repo) => {
    await hold(repo);
    await repo.crashing(async ({ restart }) => {
      for (const starts of [1, 2, 3]) {
        await until(`start ${starts}`, isGoing(repo, starts));
        await restart();
      }
      await until(
        "the item waits for a person",
        async () =>
          (await repo.data(ITEM, "_lifecycle")).state === "needs_attention",
      );
      assertEquals(await lines(repo, "planning"), ["start", "start", "start"]);
    });
  }));
