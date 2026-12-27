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

import { assertEquals } from "@std/assert";
import { join } from "@std/path";
import { assertProcessConformance } from "../_shared/testing/process_conformance.ts";
import { gitIn } from "../_shared/testing/checker_conformance.ts";
import { extension, workingStates } from "./reference/process.ts";
import { FAIL, ITEM, onScratchFactory, PASS } from "./reference/set_up.ts";

const NO_TESTS = "The commit needs passing tests.";
const NOT_AS_PLANNED = "The commit must do what the plan says.";

Deno.test("the scratch factory's process passes process@1", () => {
  assertProcessConformance(
    { lifecycle: extension.lifecycle, workingStates },
    "scratch",
  );
});

Deno.test("the scratch factory takes an item from a plan to done", async () => {
  await onScratchFactory(async (repo, { work, answer, commit, verify }) => {
    const shut = (method: string, message: string) =>
      repo.refused(ITEM, method, {}, message);

    await repo.advance(ITEM, "plan", "v1");
    await answer(PASS);
    await verify("plan", "review");
    await repo.run(ITEM, "scratch_planned");

    // Verify: the tests fail, pass, and are about this very commit, whatever
    // the folder holds. What they look for is there, and nobody committed it.
    await repo.advance(ITEM, "commit", await commit("other.txt"));
    await repo.run(ITEM, "scratch_built");
    await Deno.writeTextFile(join(work, "feature.txt"), "");
    assertEquals(await verify("commit", "tests"), { tests: "fail" });
    await shut("scratch_verified", NO_TESTS);
    await repo.run(ITEM, "scratch_rework");
    const old = await gitIn(work, "rev-parse", "HEAD");
    const head = await commit("feature.txt");
    await repo.advance(ITEM, "commit", head);
    await repo.run(ITEM, "scratch_built");
    await gitIn(work, "checkout", "--quiet", old);
    assertEquals(await verify("commit", "tests"), { tests: "pass" });
    await gitIn(work, "checkout", "--quiet", head);
    await repo.run(ITEM, "scratch_verified");

    // Conformance judges the same commit, without running the tests again.
    await shut("scratch_done", NOT_AS_PLANNED);
    await answer("no idea");
    await verify("commit", "conformance");
    await shut("scratch_done", NOT_AS_PLANNED);

    // Its error does not hold up the stage before it, nor does what it finds
    // go unseen there.
    await repo.run(ITEM, "scratch_rework");
    await repo.run(ITEM, "scratch_built");
    await verify("commit", "tests");
    await answer(FAIL);
    await verify("commit", "conformance");
    await shut("scratch_verified", NO_TESTS);
    await answer("no idea");
    assertEquals(await verify("commit", "conformance"), {
      tests: "pass",
      conformance: "error",
    });
    await repo.run(ITEM, "scratch_verified");
    await answer(PASS);
    assertEquals(await verify("commit", "conformance"), {
      tests: "pass",
      conformance: "pass",
    });

    // A second lap over the same commit: the last lap's pass is too old.
    await repo.run(ITEM, "scratch_rework");
    await repo.run(ITEM, "scratch_built");
    await shut("scratch_verified", NO_TESTS);
    await verify("commit", "tests");
    await repo.run(ITEM, "scratch_verified");
    await shut("scratch_done", NOT_AS_PLANNED);
    await verify("commit", "conformance");
    await repo.run(ITEM, "scratch_done");

    await repo.run(ITEM, "summary");
    assertEquals((await repo.data(ITEM, "summary-main")).state, "done");
  });
});
