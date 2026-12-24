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
  const dir = await Deno.makeTempDir({ dir: parent });
  try {
    await test(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}
