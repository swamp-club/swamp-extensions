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
import { DONE, placeAgent } from "../slots/worker-agent/testing/stand_in.ts";
import { gitIn, readyToWork, withRepo, workOn } from "./worker/set_up.ts";

const ITEM = "acme-1";
const STEP = `inputs:
  properties:
    subject: { type: string }
  required: [subject]
jobs:
  - name: work
    steps:
      - name: work
        labels: { role: builder }
        writes: true
        task:
          type: behavior
          behavior: ${ITEM}-worker
          methodName: work
          inputs: { subject: "\${{ inputs.subject }}" }
`;

Deno.test("on a remote worker: works there, and tells the item here", () =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan, base } = await readyToWork(repo, ITEM, {}, {
      path: checkout,
      worker: "builder",
    });
    await repo.workflow("remote", STEP);
    // The agent's CLI is kept beside the workspace, so only there.
    await placeAgent(
      join(repo.dir, "work/.agent-cli"),
      `echo changed >tracked.txt; ${DONE}`,
    );
    await repo.withRemote("role=builder", async (run) => {
      const { ok, output } = await run(
        ...["workflow", "run", "remote", "--input", `subject=${plan}`],
      );
      if (!ok) throw new Error(output);
    });
    const head = await gitIn(checkout, "rev-parse", "HEAD");
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), base);
    const { subject } = await repo.data(ITEM, "subject-commit");
    assertEquals(subject, `commit:${ITEM}@${head}#1`);
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.paths, ["tracked.txt"]);
  }));
