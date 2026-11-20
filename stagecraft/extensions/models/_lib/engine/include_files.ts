// Copyright (C) 2026 System Initiative, Inc.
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

import { join, relative, SEPARATOR } from "jsr:@std/path@1.1.4";
import {
  decodeInclude,
  type IncludeRef,
  type IncludeText,
} from "./includes.ts";
import { MAX_REF_BYTES, realPathProblem } from "./repo_paths.ts";
import { parse as parseYaml } from "jsr:@std/yaml@1.0.10";

// Reading the files a factory definition includes (includes.ts) from its
// repository, under the rules every reader keeps (repo_paths.ts).

/** The file-system operations reading includes needs. */
export interface IncludeFiles {
  /** The path with every symlink followed; throws if it does not resolve. */
  realPath(path: string): Promise<string>;
  /** What is at a real path, or null when nothing is. */
  stat(path: string): Promise<{ isFile: boolean; size: number } | null>;
  readFile(path: string): Promise<Uint8Array>;
}

export const denoIncludeFiles: IncludeFiles = {
  realPath: (path) => Deno.realPath(path),
  async stat(path) {
    try {
      const info = await Deno.stat(path);
      return { isFile: info.isFile, size: info.size };
    } catch (error) {
      if (
        error instanceof Deno.errors.NotFound ||
        error instanceof Deno.errors.NotADirectory
      ) return null;
      throw error;
    }
  },
  readFile: (path) => Deno.readFile(path),
};

/** The definition a factory's model definition file holds, as written, or
 * undefined when the text is not YAML or holds none. */
export function writtenDefinition(modelText: string): unknown {
  try {
    const doc = parseYaml(modelText) as {
      globalArguments?: { definition?: unknown };
    } | null;
    return doc?.globalArguments?.definition;
  } catch {
    return undefined;
  }
}

/**
 * Each included file's text, by the path the definition names, read from
 * `repoDir`. A path that does not resolve, resolves outside the repository
 * or into .git or .swamp, is not a regular file, or is too large or not text,
 * maps to its problem. The path's own shape is applyIncludes's to check.
 */
export async function readIncludeTexts(
  refs: readonly IncludeRef[],
  repoDir: string,
  files: IncludeFiles = denoIncludeFiles,
): Promise<Map<string, IncludeText>> {
  const texts = new Map<string, IncludeText>();
  let realRepo: string;
  try {
    realRepo = await files.realPath(repoDir);
  } catch {
    for (const ref of refs) {
      texts.set(ref.path, {
        ok: false,
        problem: `the repository directory ${repoDir} cannot be read`,
      });
    }
    return texts;
  }
  for (const path of new Set(refs.map((r) => r.path))) {
    texts.set(path, await readOne(files, repoDir, realRepo, path));
  }
  return texts;
}

async function readOne(
  files: IncludeFiles,
  repoDir: string,
  realRepo: string,
  path: string,
): Promise<IncludeText> {
  let real: string;
  try {
    real = await files.realPath(join(repoDir, path));
  } catch {
    return { ok: false, problem: "there is no file there in the repository" };
  }
  const problem = realPathProblem(relative(realRepo, real), SEPARATOR);
  if (problem !== null) return { ok: false, problem };
  const info = await files.stat(real);
  if (info === null || !info.isFile) {
    return { ok: false, problem: "it is not a file" };
  }
  if (info.size > MAX_REF_BYTES) {
    return {
      ok: false,
      problem: `it is larger than ${MAX_REF_BYTES / 1024} KB`,
    };
  }
  return decodeInclude(await files.readFile(real));
}
