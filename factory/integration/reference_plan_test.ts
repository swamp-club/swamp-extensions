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
import type { Repo } from "./harness.ts";
import {
  FAIL,
  ITEM,
  LENS,
  onScratchFactory,
  PASS,
} from "./reference/set_up.ts";

const NO_REVIEW = "The plan needs a clean review.";

/** Changes one setting of a behavior, as a person editing its file would. */
async function setModel(repo: Repo, behavior: string, model: string) {
  const dir = join(repo.dir, "models", LENS);
  for await (const { name } of Deno.readDir(dir)) {
    const text = await Deno.readTextFile(join(dir, name));
    if (!text.includes(`name: ${behavior}\n`)) continue;
    assert(text.includes("model: model-a\n"), text);
    await Deno.writeTextFile(
      join(dir, name),
      text.replace("model: model-a\n", `model: ${model}\n`),
    );
    return;
  }
  throw new Error(`No file for "${behavior}"`);
}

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
    await setModel(repo, `${ITEM}-review`, "model-b");
    assertEquals(await verify("plan", "review"), { review: "pass" });
    assertEquals(await answeredBy(), "model-b");
    await repo.run(ITEM, "scratch_planned");
  });
});
