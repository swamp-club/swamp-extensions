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

// For tests only: this file is not in the manifest and is never published.

import { assert } from "@std/assert";
import { Repo } from "../../integration/harness.ts";

const FOLDER = new URL("../extensions/workflows/", import.meta.url);

Deno.test("every workflow is valid to the installed swamp", async () => {
  await Repo.with(async (repo) => {
    for await (const { name } of Deno.readDir(FOLDER)) {
      const text = await Deno.readTextFile(new URL(name, FOLDER));
      const workflow = text.match(/^name: "(.+)"$/m)?.[1];
      assert(workflow, `${name} has no name`);
      await repo.must("workflow", "validate", workflow);
    }
  }, {});
});
