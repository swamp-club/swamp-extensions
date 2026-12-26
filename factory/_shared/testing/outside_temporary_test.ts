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
import { removeStale, withFolder } from "./outside_temporary.ts";

Deno.test("removeStale: removes old folders of the tests, and nothing else", () =>
  withFolder(async (top) => {
    const stale = ["factory-test-0a1b", "factory-it-0a1b"];
    const others = ["0a1b", "factory-test-", "factory-test-mine", "mine"];
    const file = "factory-test-ff";
    const fresh = "factory-test-2c3d";
    for (const name of [...stale, ...others, fresh]) {
      await Deno.mkdir(`${top}/${name}/inside`, { recursive: true });
    }
    await Deno.writeTextFile(`${top}/${file}`, "");
    const old = new Date(Date.now() - 7 * 60 * 60_000);
    for (const name of [...stale, ...others, file]) {
      await Deno.utime(`${top}/${name}`, old, old);
    }
    await removeStale(top);
    const left = (await Array.fromAsync(Deno.readDir(top))).map((e) => e.name);
    assertEquals(left.sort(), [...others, file, fresh].sort());
  }));
