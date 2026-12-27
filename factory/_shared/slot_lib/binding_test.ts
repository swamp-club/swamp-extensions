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

import { assertEquals, assertRejects } from "@std/assert";
import { newRepository } from "../testing/checker_conformance.ts";
import { digestFiles } from "./binding.ts";

async function withRepository(
  test: (dir: string) => Promise<void>,
): Promise<void> {
  const dir = await Deno.makeTempDir();
  try {
    await newRepository(dir);
    await test(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("digestFiles: names each file and what it held", () =>
  withRepository(async (dir) => {
    const sha256 =
      "2c8b08da5ce60398e1f19af0e5dccc744df274b826abe585eaba68c525434806";
    assertEquals(await digestFiles(dir, ["tracked.txt"]), [
      { path: "tracked.txt", sha256 },
    ]);
    await assertRejects(() => digestFiles(dir, ["gone.txt"]), Error);
  }));
