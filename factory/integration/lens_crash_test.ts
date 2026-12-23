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
import { until } from "./harness.ts";
import { ITEM, LENS, onScratchFactory, PASS } from "./reference/set_up.ts";

const REVIEW = `${ITEM}-review`;

for (const opened of [true, false]) {
  const first = opened ? "after open" : "as its first use";
  Deno.test(`a lens killed in its first review, ${first}, does it again`, async () => {
    await onScratchFactory(async (repo, { answer }) => {
      await answer(PASS);
      const together = join(repo.dir, "together");
      await Deno.mkdir(together);
      const settings = {
        verifier: "review",
        model: "model-a",
        prompt: "Can this plan go wrong?",
        runner: {
          type: "@demo/runner",
          settings: {
            answers: join(repo.dir, "answer.json"),
            // It waits for a second run, so the crash lands in the first.
            together: { dir: together, runs: 2 },
          },
        },
      };
      await repo.must("behavior", "delete", REVIEW, "--force");
      if (opened) await repo.runType(LENS, "open", REVIEW, settings);
      else await repo.create(LENS, REVIEW, settings);
      const subject = await repo.advance(ITEM, "plan", "v1");
      const check = ["check", "--input", `subject=${subject}`];

      await repo.crashing(async ({ client, restart }) => {
        client("behavior", "run", REVIEW, ...check);
        await until(
          "the review starts",
          () => [...Deno.readDirSync(together)].length === 1,
        );
        await restart();
        // Its runner outlived the crash. Nothing else says who made it.
        await repo.must("behavior", "get", `${REVIEW}-runner`);
        const { made } = opened
          ? await repo.data(REVIEW, "runner-main")
          : { made: false };
        assertEquals(made, false);
        const again = client("behavior", "run", REVIEW, ...check);
        assert((await again.status).success);
      });
      assertEquals(
        (await repo.summary(ITEM, "findings", "plan")).verifiers,
        { review: "pass" },
      );
      assertEquals((await repo.data(REVIEW, "runner-main")).made, true);
      await repo.run(REVIEW, "open");
    });
  });
}
