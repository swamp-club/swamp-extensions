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
import { FAIL, ITEM, onScratchFactory, PASS } from "./reference/set_up.ts";

const NO_REVIEW = "The plan needs a clean review.";

Deno.test("the scratch factory reviews a plan, with any model", async () => {
  await onScratchFactory(async (repo, { answer, verify }) => {
    const shut = (method: string, message: string) =>
      repo.refused(ITEM, method, {}, message);
    const answeredBy = async () => {
      await repo.run(`${ITEM}-findings`, "show");
      const { subjects } = await repo.data(`${ITEM}-findings`, "view-main") as {
        subjects: { entries: { by: { model?: string } }[] }[];
      };
      return subjects.at(-1)!.entries[0].by.model;
    };

    // Plan review: refused, then passed, and void for the next version.
    await repo.advance(ITEM, "plan", "v1");
    await shut("scratch_planned", NO_REVIEW);
    await answer(FAIL);
    assertEquals(await verify("plan", "review"), { review: "fail" });
    await shut("scratch_planned", NO_REVIEW);
    await repo.advance(ITEM, "plan", "v2");
    await answer(PASS);
    assertEquals(await verify("plan", "review"), { review: "pass" });
    assertEquals(await answeredBy(), "model-a");
    await repo.advance(ITEM, "plan", "v3");
    await shut("scratch_planned", NO_REVIEW);

    // Another model: one setting, and nothing else in the factory changes.
    await repo.repin(`${ITEM}-review`, { model: "model-b" });
    assertEquals(await verify("plan", "review"), { review: "pass" });
    assertEquals(await answeredBy(), "model-b");
    await repo.run(ITEM, "scratch_planned");
  });
});

Deno.test("reviews side by side each have a runner of their own", async () => {
  await onScratchFactory(async (repo, { answer, lens }) => {
    await answer(PASS);
    const dir = join(repo.dir, "running");
    await Deno.mkdir(dir);
    const names = ["speed", "safety"];
    for (const name of names) {
      await lens(name, "Is it good?", {
        type: "@demo/runner",
        settings: {
          answers: join(repo.dir, "answer.json"),
          together: { dir, runs: 2 },
        },
      });
      // Creating one checks nothing.
      await repo.run(`${ITEM}-${name}`, "open");
    }
    await repo.advance(ITEM, "plan", "v1");
    const { ok, output } = await repo.verify(
      ITEM,
      "plan",
      names.map((name) => `${ITEM}-${name}`),
    );
    assert(ok, output);
    const { verifiers } = await repo.summary(ITEM, "findings", "plan");
    assertEquals(verifiers, { speed: "pass", safety: "pass" }, output);

    // The runner follows the lens's settings, not the ones it was made with.
    const other = join(repo.dir, "other.json");
    await Deno.writeTextFile(other, JSON.stringify(FAIL));
    await repo.repin(`${ITEM}-speed`, {
      runner: { type: "@demo/runner", settings: { answers: other } },
    });
    await repo.run(`${ITEM}-speed`, "check", { subject: `plan:${ITEM}@v1#1` });
    assertEquals(
      (await repo.summary(ITEM, "findings", "plan")).verifiers,
      { speed: "fail", safety: "pass" },
    );
  });
});
