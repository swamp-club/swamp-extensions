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
  claimed,
  DRIVE,
  heldMoves,
  ITEM,
  lines,
  next,
  reviewing,
  withStages,
} from "./drive/set_up.ts";
import { type Repo, until } from "./harness.ts";

/** Gives a behavior another name, as a person does. */
async function rename(repo: Repo, name: string, to: string): Promise<void> {
  await repo.sh(
    `f=$(grep -rl '^name: ${name}$' .swamp/auto-definitions | head -1)
sed 's/^name: ${name}$/name: ${to}/' "$f" > renamed.yaml
swamp behavior edit ${name} --allow-rename < renamed.yaml`,
  );
}
const open = (repo: Repo) =>
  repo.runType("@swamp/factory/item", "open", ITEM, { title: "New" });
const claim = (repo: Repo, more: Record<string, unknown> = {}) =>
  repo.tryType(
    "@swamp/factory/lease",
    "claim",
    `lease-${ITEM}-stage-planning`,
    { item: ITEM, state: "planning", ...more },
  );

Deno.test("a new checker does not pass by what an older one of its name said", () =>
  withStages(async (repo) => {
    const { settings, reviews } = await reviewing(repo);
    const checker = `${ITEM}-tests`;
    const since = new Date(Date.now() - 1000).toISOString();
    const verify = async () => {
      await repo.swamp(
        ...["workflow", "run", "@swamp/factory/verify"],
        ...["--input", `item=${ITEM}`, "--input", "kind=plan"],
        ...["--input", `checkers:json=["${checker}"]`],
        ...["--input", `since=${since}`],
      );
      return (await repo.summary(ITEM, "findings", "plan")).verifiers;
    };
    assertEquals(await verify(), { tests: "pass" });
    // The same one is not asked twice.
    assertEquals(await verify(), { tests: "pass" });
    assertEquals(await reviews(), 1);

    await rename(repo, checker, "old-tests");
    await repo.runType("@swamp/factory/checker-command", "open", checker, {
      ...settings,
      command: ["sh", "-c", "exit 1"],
    });
    assertEquals(await verify(), { tests: "fail" });
  }));

Deno.test("a new item is driven, whatever an older one of its name was in", () =>
  withStages(async (repo) => {
    await repo.must(...DRIVE);
    const older = await next(repo);
    assertEquals(older.state, "approving");
    await rename(repo, ITEM, "acme-old");
    await open(repo);
    await repo.run(ITEM, "acme_next");
    const newer = await next(repo);
    assertEquals([newer.state, newer.action], ["planning", "workflow"]);
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
    // The work of both, which their stage counts by the name.
    assertEquals(await lines(repo, "planning"), [
      ...["start", "end"],
      ...["start", "end"],
    ]);
    assertEquals((await claimed(repo, "planning")).won, true);
    // A stage that was started for the older one comes too late.
    assert(newer.id && newer.id !== older.id);
    const late = await claim(repo, { id: older.id });
    assert(!late.ok);
    assertStringIncludes(late.output, "another one has that name now");
  }));

Deno.test("a new item has not lost the move that an older one of its name lost", () =>
  withStages(
    async (repo) => {
      await Deno.writeTextFile(`${repo.dir}/hold-move`, "");
      const run = repo.start("behavior", "run", ITEM, "acme_planned");
      await until(
        "it moves",
        () => Deno.stat(`${repo.dir}/moving`).then(() => true, () => false),
      );
      run.kill("SIGKILL");
      await run.status;
      await Deno.remove(`${repo.dir}/hold-move`);
      const lost = await claim(repo);
      assertStringIncludes(lost.output, "is being moved by");
      await rename(repo, ITEM, "acme-old");
      await open(repo);
      await repo.must(...DRIVE);
      assertEquals((await next(repo)).state, "approving");
    },
    "2h",
    undefined,
    heldMoves,
  ));
