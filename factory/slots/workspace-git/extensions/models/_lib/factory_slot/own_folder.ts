// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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

import { isAbsolute, join, relative } from "jsr:@std/path@1.1.4";

/** The temporary folder a path is in, where every sandbox lets an agent write. */
export async function temporaryAround(
  dir: string,
): Promise<string | undefined> {
  const real = await Deno.realPath(dir);
  const named = ["TMPDIR", "TMP", "TEMP"].flatMap((name) =>
    Deno.env.get(name) ?? []
  );
  for (const folder of [...named, "/tmp", "/var/tmp"]) {
    const temporary = await Deno.realPath(folder).catch(() => undefined);
    if (temporary === undefined) continue;
    const inside = relative(temporary, real);
    if (!isAbsolute(inside) && inside.split("/")[0] !== "..") return folder;
  }
}

/**
 * The kit's folder in this user's cache, unless somebody else, or an agent's
 * sandbox, could write to it.
 */
export async function ownFolder(): Promise<string | undefined> {
  const home = Deno.env.get("HOME");
  const usual = Deno.build.os === "darwin" ? "Library/Caches" : ".cache";
  const cache = Deno.env.get("XDG_CACHE_HOME") || (home && join(home, usual));
  if (!cache || !isAbsolute(cache)) return;
  const folder = join(cache, "swamp-factory");
  try {
    await Deno.mkdir(folder, { recursive: true, mode: 0o700 });
    // Who can write to the folder above could put another one in its place.
    for (const dir of [folder, await Deno.realPath(cache)]) {
      const { isDirectory, mode, uid } = await Deno.lstat(dir);
      const isOwn = isDirectory && uid === Deno.uid() &&
        ((mode ?? 0o777) & 0o022) === 0;
      if (!isOwn) return undefined;
    }
    return await temporaryAround(folder) ? undefined : folder;
  } catch {
    // It cannot be used, for example because the home folder is read-only.
    return undefined;
  }
}
