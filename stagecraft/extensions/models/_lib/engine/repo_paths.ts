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

import {
  HIDDEN_DIRS,
  inHiddenDir,
  MAX_REF_BYTES,
  PROMPT_FIELDS,
  type PromptField,
} from "./file_refs.ts";

// ---------------------------------------------------------------------------
// Files a factory definition names in its repository: the rules every reader
// keeps, so the studio shows only what stagecraft would read and stagecraft
// reads only what the studio would show. A path is repo-relative, with
// forward slashes; it never leaves the repository, even through a symlink,
// and never reaches into .git or .swamp; the file is a regular file of text
// a person reads, at most MAX_REF_BYTES. Pure: the checks that touch the file
// system take the real paths their caller resolved. The constants are the
// studio's reference rules (file_refs.ts, swamp-club #4938).
// ---------------------------------------------------------------------------

export { HIDDEN_DIRS, MAX_REF_BYTES, PROMPT_FIELDS, type PromptField };

/**
 * Why `path`, as a definition writes it, cannot name a file in the repository,
 * or null when it can: it must be relative, with forward slashes, no empty,
 * `.` or `..` segment, no NUL, and not under .git or .swamp. A leading `./`
 * is allowed and dropped by `normalRepoPath`.
 */
export function repoPathProblem(path: string): string | null {
  const normal = normalRepoPath(path);
  if (normal === "") return "the path is empty";
  if (normal.includes("\u0000")) return "the path has a NUL character";
  if (normal.includes("\\")) return "write the path with forward slashes";
  if (normal.startsWith("/") || /^[A-Za-z]:/.test(normal)) {
    return "the path must be relative to the repository, not absolute";
  }
  const parts = normal.split("/");
  if (parts.some((p) => p === "" || p === "." || p === "..")) {
    return "the path may not have an empty, '.' or '..' segment, so it " +
      "stays inside the repository";
  }
  if (inHiddenDir(parts)) {
    return `the path may not go through ${HIDDEN_DIRS.join(" or ")}`;
  }
  return null;
}

/** `path` with spaces around it and a leading `./` dropped. */
export function normalRepoPath(path: string): string {
  return path.trim().replace(/^(\.\/)+/, "");
}

/**
 * Why a resolved file is not one the repository may serve, or null when it
 * is: `relativeToRepo` is the file's real path (every symlink followed)
 * relative to the repository's real path, with the platform's separator.
 */
export function realPathProblem(
  relativeToRepo: string,
  separator: string,
): string | null {
  const first = relativeToRepo.split(separator)[0];
  if (
    relativeToRepo === "" || first === ".." ||
    /^([A-Za-z]:|[\\/])/.test(relativeToRepo)
  ) {
    return "it resolves outside the repository (through a symlink)";
  }
  if (inHiddenDir(relativeToRepo.split(separator))) {
    return `it resolves into ${HIDDEN_DIRS.join(" or ")}`;
  }
  return null;
}
