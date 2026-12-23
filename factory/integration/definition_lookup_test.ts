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
import { filesOf, Repo } from "./harness.ts";

Deno.test("swamp still lets a method look up a behavior that never ran", async () => {
  await Repo.with(async (repo) => {
    await repo.create("@demo/lookup", "lookup");
    await repo.create("@swamp/factory/item", "unused");
    const found = async (name: string) => {
      await repo.run("lookup", "find", { name });
      return (await repo.data("lookup", "found-main")).found;
    };
    assertEquals(await found("nobody"), false);
    assertEquals(await found("unused"), true);
  }, await filesOf("process", "lookup.ts"));
});
