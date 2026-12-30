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
/** Stuck items that no checkout knows any more, and leaving them. */
import { assertEquals, assertStringIncludes } from "@std/assert";
import { ITEM, withStages } from "./drive/set_up.ts";
import { HEAL, reported } from "./drive/heal.ts";
import type { Repo } from "./harness.ts";

const HEALER = "healer-acme";

/** Its behavior is gone from this checkout, as after its clone was deleted. */
async function forget(repo: Repo, item: string): Promise<string> {
  await repo.sh(
    `f=$(grep -rl '^name: ${item}$' .swamp/auto-definitions models 2>/dev/null)
     mkdir -p gone && mv "$f" 'gone/${item}' && printf %s "$f" > 'gone/${item}.path'`,
  );
  const { id } = JSON.parse(await Deno.readTextFile(`${repo.dir}/ids`))[item];
  return id;
}
const known = (repo: Repo, item: string) =>
  repo.sh(`mv 'gone/${item}' "$(cat 'gone/${item}.path')"`);

/** Opens these items besides the first one, and keeps the ids of all. */
async function open(repo: Repo, ...items: string[]) {
  const ids: Record<string, { id: string }> = {};
  for (const item of [ITEM, ...items]) {
    if (item !== ITEM) {
      await repo.runType("@swamp/factory/item", "open", item, { title: "Fix" });
    }
    const { id } = JSON.parse(
      await repo.must("behavior", "get", item, "--json"),
    );
    ids[item] = { id };
  }
  await Deno.writeTextFile(`${repo.dir}/ids`, JSON.stringify(ids));
}
const commandIn = (output: string) =>
  output.match(
    /swamp behavior run \S+ dismiss --input '[^']+' --input reason="<why>"/,
  )
    ?.[0];

Deno.test("the command of a failed heal dismisses what no checkout knows", () =>
  withStages(async (repo) => {
    await open(repo);
    const id = await forget(repo, ITEM);
    const failed = await repo.swamp(...HEAL);
    assertEquals(failed.ok, false);
    const command = commandIn(failed.output);
    assertStringIncludes(command ?? failed.output, `["${id}"]`);
    // As a person copies it from there.
    await repo.sh(command!);
    await repo.must(...HEAL);
    assertEquals((await reported(repo)).dismissed, [{ id, item: ITEM }]);
    const { reason } = await repo.data(HEALER, `dismissal-${id}`);
    assertEquals(reason, "<why>");

    // The README's way to take them all back.
    await repo.must("data", "delete", HEALER, "dismissed-main", "--force");
    assertEquals(commandIn((await repo.swamp(...HEAL)).output), command);
    await repo.sh(command!);

    await known(repo, ITEM);
    await repo.must(...HEAL);
    const { moved, dismissed } = await reported(repo);
    assertEquals([moved, dismissed], [[ITEM], []]);
  }));

Deno.test("a pass drops the id of a dismissed item that was deleted", () =>
  withStages(async (repo) => {
    await open(repo, "acme-2");
    const ids = [await forget(repo, ITEM), await forget(repo, "acme-2")];
    await repo.swamp(...HEAL);
    await repo.run(HEALER, "dismiss", { items: ids, reason: "Gone" });
    const kept = async () =>
      Object.keys((await repo.data(HEALER, "dismissed-main")).items as object)
        .sort();
    await repo.must(...HEAL);
    assertEquals(await kept(), ids.toSorted());
    // In the checkout that knows it.
    await known(repo, ITEM);
    await repo.must("behavior", "delete", ITEM, "--force");
    await repo.must(...HEAL);
    assertEquals(await kept(), [ids[1]]);
    assertEquals((await repo.data(HEALER, `dismissal-${ids[0]}`)).item, ITEM);
  }));

Deno.test("dismissals at once, and beside passes, are all kept", () =>
  withStages(async (repo) => {
    const items = ["acme-2", "acme-3", "acme-4", "acme-5"];
    await open(repo, ...items);
    // So that there is a healer.
    await repo.must(...HEAL);
    const ids: string[] = [];
    for (const item of items) ids.push(await forget(repo, item));
    const passes = async () => {
      for (let n = 0; n < 3; n++) await repo.swamp(...HEAL);
    };
    await Promise.all([
      passes(),
      ...ids.map((id) =>
        repo.run(HEALER, "dismiss", { items: [id], reason: "Gone" })
      ),
    ]);
    const kept = await repo.data(HEALER, "dismissed-main");
    assertEquals(Object.keys(kept.items as object).sort(), ids.toSorted());
    await repo.must(...HEAL);
    const { ok, dismissed } = await reported(repo);
    assertEquals([ok, (dismissed as unknown[]).length], [true, 4]);
  }));

Deno.test("dismiss refuses an item that the checkout knows", () =>
  withStages(async (repo) => {
    await open(repo);
    await repo.must(...HEAL);
    const { [ITEM]: { id } } = JSON.parse(
      await Deno.readTextFile(`${repo.dir}/ids`),
    );
    await repo.refused(
      HEALER,
      "dismiss",
      { items: [id], reason: "Gone" },
      `This checkout knows "${ITEM}"`,
    );
  }));
