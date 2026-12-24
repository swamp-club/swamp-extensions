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

import { z } from "npm:zod@4.6.7";

/** As a file system that ignores case, or how letters are composed, sees it. */
export const folded = (text: string): string =>
  text.normalize("NFC").toLowerCase();

function isPlain(segments: readonly string[]): boolean {
  return segments.every((segment) =>
    !["", ".", "..", ".git"].includes(folded(segment))
  );
}

/** Which files the agent may change: `src/**`, `docs/*.md`, `go.mod`. */
export const PatternSchema = z.string().refine(
  // deno-lint-ignore no-control-regex
  (text) => !/[[\]{}!?\\\x00-\x1f]/.test(text),
  "of the special characters, only * and ** can be used",
).refine(
  (text) =>
    isPlain(text.split("/")) &&
    text.split("/").every((s) => s === "**" || !s.includes("**")),
  'a path in the repository, without "..", ".git" or an extra "/", and with ** only as a whole folder',
);

/** A path setup reads. A folder ends with "/". */
export const InputSchema = z.string().refine(
  // deno-lint-ignore no-control-regex
  (text) => !/[*[\]{}!?\\\x00-\x1f]/.test(text),
  "a plain path, without wildcards",
).refine(
  (text) => isPlain(text.replace(/\/$/, "").split("/")),
  'a path in the repository, without "..", ".git" or an extra "/"',
);

function segmentMatches(pattern: string, name: string): boolean {
  const literal = pattern.split("*").map((part) =>
    part.replaceAll(/[.+^$()|\\]/g, "\\$&")
  );
  return new RegExp(`^${literal.join("[^]*")}$`, "u").test(name);
}

function matches(pattern: string, path: string): boolean {
  // What is in a folder is not the folder itself, which could become a file.
  const [wanted, given] = [
    pattern.replace(/(^|\/)\*\*$/, "$1**/*").split("/"),
    path.split("/"),
  ];
  // reached[i]: the pattern's first p segments match the path's first i
  let reached = given.map(() => false);
  reached = [true, ...reached];
  for (const segment of wanted) {
    const next = reached.map(() => false);
    for (let i = 0; i <= given.length; i++) {
      if (segment === "**") next[i] = reached[i] || (i > 0 && next[i - 1]);
      else {
        next[i] = i > 0 && reached[i - 1] &&
          segmentMatches(segment, given[i - 1]);
      }
    }
    reached = next;
  }
  return reached[given.length];
}

export function inScope(scope: readonly string[], path: string): boolean {
  return scope.some((pattern) => matches(pattern, path));
}

/**
 * Whether a pattern could let the agent decide what is at a path that setup
 * reads: at the path, below it when it is a folder, or in place of a folder
 * above it.
 */
export function couldReach(pattern: string, input: string): boolean {
  const isFolder = input.endsWith("/");
  const wanted = folded(pattern).split("/");
  const given = folded(input).replace(/\/$/, "").split("/");
  const from = (p: number, i: number): boolean => {
    if (i === given.length) {
      return isFolder || wanted.slice(p).every((segment) => segment === "**");
    }
    if (p === wanted.length) return i > 0;
    if (wanted[p] === "**") return from(p + 1, i) || from(p, i + 1);
    return segmentMatches(wanted[p], given[i]) && from(p + 1, i + 1);
  };
  return from(0, 0);
}
