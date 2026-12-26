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
import { gitIn } from "../../../../_shared/testing/checker_conformance.ts";
import type { LedgerModel } from "../../../../_shared/testing/ledger_host.ts";
import {
  type WorkspaceCase,
  World,
} from "../../../../_shared/testing/workspace_conformance.ts";
import { model } from "./workspace_git.ts";

const MB = 1024 * 1024;
const test: WorkspaceCase = {
  model: model as unknown as LedgerModel,
  settings: (common) => common,
};

const randomBytes = (size: number): Uint8Array<ArrayBuffer> => {
  const bytes = new Uint8Array(size);
  for (let i = 0; i < size; i += 65_536) {
    crypto.getRandomValues(bytes.subarray(i, Math.min(size, i + 65_536)));
  }
  return bytes;
};

const committed = async (it: World, name: string, content: Uint8Array) => {
  await Deno.writeFile(`${it.host.path}/${name}`, content);
  return await it.work(name);
};

Deno.test("takes a large commit whole, and refuses one over the limit", async (t) => {
  await t.step(
    "60 MB goes to another machine and to the remote",
    () =>
      World.with(test, async (it) => {
        assertEquals(await it.prepare(), undefined);
        const large = randomBytes(60 * MB);
        const commit = await committed(it, "large.bin", large);
        assertEquals(await it.save(), undefined);
        await it.nextTurn();
        await it.move("two");
        assertEquals(await it.prepare(), undefined);
        const restored = await Deno.readFile(`${it.host.path}/large.bin`);
        assert(
          restored.length === large.length &&
            restored.every((byte, i) => byte === large[i]),
          "The file must come back as it was",
        );
        assertEquals(await it.push(), undefined);
        assertEquals((await it.branches())["wi-1"], commit);
      }),
  );
  await t.step(
    "101 MB is refused, and stays where it is",
    () =>
      World.with(test, async (it) => {
        assertEquals(await it.prepare(), undefined);
        const commit = await committed(it, "large.bin", randomBytes(101 * MB));
        const refused = await it.save();
        assertStringIncludes(refused ?? "", "a save takes at most 100.0 MB");
        assertStringIncludes(refused ?? "", it.host.path);
        assertEquals(it.host.files.length, 0, "Nothing may be saved");
        assertEquals(it.host.records.has("save-main"), false);
        assertEquals(await gitIn(it.host.path, "rev-parse", "HEAD"), commit);
        assert(await it.push(), "It was not saved, so it cannot be pushed");
      }),
  );
});
