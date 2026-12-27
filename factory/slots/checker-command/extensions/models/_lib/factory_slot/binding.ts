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

/** A file a checker was told to read, and exactly what it held. */
export interface FileDigest {
  readonly path: string;
  readonly sha256: string;
}

export async function digestFiles(
  dir: string,
  paths: readonly string[],
): Promise<FileDigest[]> {
  return await Promise.all(paths.map(async (path) => {
    const bytes = await Deno.readFile(
      path.startsWith("/") ? path : `${dir}/${path}`,
    );
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const sha256 = [...hash].map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return { path, sha256 };
  }));
}
