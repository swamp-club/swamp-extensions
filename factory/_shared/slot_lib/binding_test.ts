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
import { gitIn, newRepository } from "../testing/checker_conformance.ts";
import { digestFiles, gitState, requireCommit } from "./binding.ts";

async function withRepository(
  test: (dir: string, head: string) => Promise<void>,
): Promise<void> {
  const dir = await Deno.makeTempDir();
  try {
    await test(dir, await newRepository(dir));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("binding: a commit must be checked out in full and unchanged", () =>
  withRepository(async (dir, head) => {
    await Deno.writeTextFile(`${dir}/new file.txt`, "");
    assertEquals(await requireCommit(dir, head), {
      head,
      changed: 0,
      untracked: 1,
    });
    await assertRejects(() => requireCommit(dir, head.slice(0, 7)), Error);
    // Staged counts too, as does a file that is gone.
    await gitIn(dir, "add", ".");
    await assertRejects(() => requireCommit(dir, head), Error, "1 changed");
    await gitIn(dir, "reset", "--quiet");
    await Deno.remove(`${dir}/tracked.txt`);
    await assertRejects(() => requireCommit(dir, head), Error, "1 changed");
  }));

Deno.test("binding: inherited GIT_ variables do not point it elsewhere", () =>
  withRepository((dir, head) =>
    withRepository(async (other) => {
      const before = Deno.env.get("GIT_DIR");
      Deno.env.set("GIT_DIR", `${other}/.git`);
      try {
        assertEquals((await gitState(dir)).head, head);
      } finally {
        if (before === undefined) Deno.env.delete("GIT_DIR");
        else Deno.env.set("GIT_DIR", before);
      }
    })
  ));

Deno.test("binding: a folder without a commit is refused", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await assertRejects(() => gitState(dir), Error, "git rev-parse failed");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("digestFiles: names each file and what it held", () =>
  withRepository(async (dir) => {
    const sha256 =
      "2c8b08da5ce60398e1f19af0e5dccc744df274b826abe585eaba68c525434806";
    assertEquals(await digestFiles(dir, ["tracked.txt"]), [
      { path: "tracked.txt", sha256 },
    ]);
    await assertRejects(() => digestFiles(dir, ["gone.txt"]), Error);
  }));
