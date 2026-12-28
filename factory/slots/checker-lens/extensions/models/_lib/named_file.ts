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

import { dirname, join, relative, resolve } from "jsr:@std/path@1.1.4";

/** The path from one folder to what is in it, or nothing for any other. */
export function inside(folder: string, path: string): string | undefined {
  const way = relative(folder, path);
  return way.startsWith("/") || way.split("/")[0] === ".." ? undefined : way;
}

const real = (path: string) => Deno.realPath(path).catch(() => path);

/** Whether a path is in the swamp repository's own folder. */
export async function isInSwamp(
  path: string,
  repoDir: string,
): Promise<boolean> {
  return inside(await real(join(repoDir, ".swamp")), await real(path)) !==
    undefined;
}

/**
 * The first link on the way from the folder that two paths share to one of
 * them. A link right under / is the system's, such as /tmp on macOS.
 */
async function linkTo(path: string, from: string): Promise<string | undefined> {
  let shared = from;
  while (inside(shared, path) === undefined) shared = dirname(shared);
  let at = shared;
  for (const part of inside(shared, path)!.split("/").filter(Boolean)) {
    const above = at;
    at = join(at, part);
    if (above !== "/" && (await Deno.lstat(at)).isSymlink) return at;
  }
}

/**
 * Refuses a working directory that is reached by a link below the swamp
 * repository, or anywhere when that is not on this machine: whoever did the
 * work could have put it there, and the agent would read where it leads.
 */
export async function requireNoLinkTo(
  dir: string,
  repoDir: string | undefined,
): Promise<void> {
  const root = repoDir ? await Deno.realPath(repoDir) : "/";
  const written = repoDir && inside(resolve(repoDir), resolve(dir));
  const path = written === undefined ? resolve(dir) : join(root, written);
  const link = await linkTo(path, root);
  if (link) {
    throw new Error(
      `workingDir is not used, since "${link}" is a link and could lead anywhere. Set it to where the folder is`,
    );
  }
}

export interface Folders {
  /** What the settings' paths are relative to. */
  readonly dir: string;
  /** Where the agent works. */
  readonly agentDir: string;
  /** The swamp repository, where it is on this machine. */
  readonly repoDir?: string;
}

/**
 * Where a file that the settings name is, and whether the agent can read it
 * there. The lens itself can read more than its agent, and whoever did the work
 * may have put a link in the file's place, or in that of a folder above it. So
 * the lens reads no file that it gets to by a link, and none of swamp's own.
 */
export async function findNamed(
  name: string,
  place: string,
  { dir, agentDir, repoDir }: Folders,
): Promise<{ path: string; forAgent: boolean }> {
  const root = await Deno.realPath(dir);
  const written = inside(resolve(dir), resolve(dir, place));
  const path = written === undefined
    ? resolve(root, place)
    : join(root, written);
  if (repoDir && await isInSwamp(path, repoDir)) {
    throw new Error(
      `"${name}" is in the .swamp folder, which has the factory's own records and secrets`,
    );
  }
  const forAgent =
    inside(await Deno.realPath(agentDir), await Deno.realPath(path)) !==
      undefined;
  // The agent reads it itself then, and cannot leave its folder.
  if (forAgent) return { path, forAgent };
  const link = await linkTo(path, root);
  if (link) {
    throw new Error(
      `"${name}" is not read, since "${link}" is a link and could lead anywhere. Name the file by where it is`,
    );
  }
  // One file with two names, of which the other could be any.
  if (((await Deno.stat(path)).nlink ?? 1) > 1) {
    throw new Error(
      `"${name}" is not read, since it is a hard link: the same file has another name, and could be from anywhere. Put a copy in its place`,
    );
  }
  return { path, forAgent };
}
