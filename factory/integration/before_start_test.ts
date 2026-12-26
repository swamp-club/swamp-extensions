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

/** What is refused before anything starts, and costs nothing. Real swamp. */
import { assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  answerSignIn,
  DONE,
  placeAgent,
  SIGNED_OUT,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { checksFor, gitIn, readyToWork, withRepo } from "./worker/set_up.ts";

const ITEM = "acme-1";
const STEP = `
inputs:
  properties:
    subject: { type: string }
  required: [subject]
jobs:
  - name: work
    steps:
      - name: work
        labels: { role: builder }
        task:
          type: behavior
          behavior: ${ITEM}-worker
          methodName: work
          inputs: { subject: "\${{ inputs.subject }}" }
`;

Deno.test("on a remote worker: a CLI that is not signed in is refused there, and the only attempt is left", () =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan, base } = await readyToWork(repo, ITEM, {
      budget: { usd: 1, minutes: 5, attempts: 1 },
    }, { path: checkout, worker: "builder" });
    await repo.workflow("remote", STEP);
    await placeAgent(repo.builder, `echo changed >tracked.txt; ${DONE}`);
    await answerSignIn(repo.builder, SIGNED_OUT);
    await repo.withRemote("role=builder", async (run) => {
      const work = () =>
        run("workflow", "run", "remote", "--input", `subject=${plan}`);
      for (let n = 0; n < 2; n++) {
        const { ok, output } = await work();
        assertEquals(ok, false);
        assertStringIncludes(output, "not signed in on this machine");
        assertStringIncludes(output, "auth login");
      }
      assertEquals(await startsOf(repo.builder), 0);
      await answerSignIn(repo.builder);
      const { ok, output } = await work();
      if (!ok) throw new Error(output);
    });
    assertEquals(await startsOf(repo.builder), 1);
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), base);
  }));

Deno.test("without a cache folder of the user's own, a worker and a check of a commit are refused, and say what to set", () =>
  withRepo(async (repo) => {
    const { plan } = await readyToWork(repo, ITEM);
    await placeAgent(repo.dir, `echo 1 >tracked.txt; ${DONE}`);
    await checksFor(repo, ITEM, 1);
    const cache = join(repo.dir, ".cache");
    const refused = async (name: string, method: string, subject: string) => {
      await Deno.chmod(cache, 0o777);
      const { output } = await repo.swamp(
        ...["behavior", "run", name, method, "--input", `subject=${subject}`],
        "--json",
      );
      assertStringIncludes(
        output,
        "no folder that only this user can write to",
      );
      assertStringIncludes(output, "XDG_CACHE_HOME");
      await Deno.chmod(cache, 0o700);
    };
    await refused(`${ITEM}-worker`, "work", plan);
    await repo.run(`${ITEM}-worker`, "work", { subject: plan });
    const { subject } = await repo.data(ITEM, "subject-commit");
    await refused(`${ITEM}-tests`, "check", String(subject));
    await repo.run(`${ITEM}-tests`, "check", { subject: String(subject) });
  }));
