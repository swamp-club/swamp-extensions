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

async function isTemporary(dir: string): Promise<boolean> {
  for (const name of [Deno.env.get("TMPDIR"), "/tmp", "/var/tmp"]) {
    const temporary = name && await Deno.realPath(name).catch(() => undefined);
    if (temporary && `${dir}/`.startsWith(`${temporary}/`)) return true;
  }
  return false;
}

/** The names of the folders made here, and of a repository's clones beside it. */
const OURS = /^factory-(test|it)-[0-9a-f]+$/;
/** No run of the tests lasts this long, and others may run at the same time. */
const STALE_MS = 6 * 60 * 60_000;

/** Removes what killed runs left. */
export async function removeStale(parent: string): Promise<void> {
  for await (const { name, isDirectory } of Deno.readDir(parent)) {
    if (!isDirectory || !OURS.test(name)) continue;
    const dir = `${parent}/${name}`;
    try {
      const { mtime } = await Deno.lstat(dir);
      if (!mtime || Date.now() - mtime.getTime() < STALE_MS) continue;
      await Deno.remove(dir, { recursive: true });
    } catch {
      // Another run was faster, or it stays for the next one.
    }
  }
}

let cleaned = false;

/**
 * Runs `test` with a new folder that is in no temporary folder: a workspace
 * may not be in one, since every sandbox lets an agent write there. Git and
 * Deno's tools ignore `.test/`. Where the tests themselves run in a temporary
 * folder, as when a pull request is verified, it is in the user's cache.
 */
export async function withFolder(
  test: (dir: string) => Promise<void>,
): Promise<void> {
  const here = await Deno.realPath(Deno.cwd());
  const parent = await isTemporary(here)
    ? `${Deno.env.get("HOME")}/.cache/swamp-factory-tests`
    : `${here}/.test`;
  await Deno.mkdir(parent, { recursive: true });
  if (!cleaned) {
    cleaned = true;
    await removeStale(parent);
  }
  const dir = await Deno.makeTempDir({ dir: parent, prefix: "factory-test-" });
  try {
    await test(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}
