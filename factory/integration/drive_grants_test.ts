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
import { assertEquals, assertStringIncludes } from "@std/assert";
import { ITEM, withStages } from "./drive/set_up.ts";
import type { Repo } from "./harness.ts";

/** Runs drive as somebody who may run it, and only ask the item what is next. */
async function drivenBy(
  repo: Repo,
  who: string,
  next: string,
  flags: string[],
): Promise<{ output: string; state: unknown }> {
  const grant = (on: string, ...more: string[]) =>
    repo.must(
      ...["access", "grant", "create", "--subject", `user:${who}`],
      ...["--allow", "run", "--on", on, ...more],
    );
  await grant("workflow:@swamp/factory/drive");
  await grant(`behavior:${ITEM}`, "--methods", "acme_next");
  let output = "";
  await repo.serve({ [who]: "nothing" }, async (_as, run) => {
    ({ output } = await run(
      who,
      ...["workflow", "run", "@swamp/factory/drive"],
      ...["--input", `item=${ITEM}`, "--input", `next=${next}`],
    ));
  }, flags);
  return { output, state: (await repo.data(ITEM, "_lifecycle")).state };
}

Deno.test("under serve, who may run drive can move an item only as its process says", () =>
  withStages(async (repo) => {
    const explicit = ["--steps-require-explicit-grant"];
    const asked = await drivenBy(repo, "anna", "acme_next", explicit);
    // It may ask, and the stage it then wants to start is not for it.
    assertStringIncludes(asked.output, "'run' on workflow:acme-planning");
    assertEquals(asked.state, "planning");

    // Without that flag the grant for drive covers its steps. So drive itself
    // takes no method that could move the item.
    const refused = await drivenBy(repo, "ben", "acme_stalled", []);
    assertStringIncludes(refused.output, "next must match the pattern");
    assertEquals(refused.state, "planning", refused.output);
    const approving = await drivenBy(repo, "carla", "acme_next", []);
    assertEquals(approving.state, "approving", approving.output);
  }));
