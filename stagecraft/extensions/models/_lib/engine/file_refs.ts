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

// The files a factory definition refers to, which the studio shows on a
// click: a prompt field whose whole value is a repo-relative file path (such
// as `constraints: agent-constraints/planning-conventions.md`), and a skill,
// found by name in the repo. The page and the studio server both use these
// rules, so the server serves only what the page would offer, and only what
// the definition names. Pure.

/** A referenced file as the studio server sends it to the page. */
export interface RefText {
  /** Repo-relative, with forward slashes. */
  path: string;
  text: string;
  /** Other places the same skill is, which the agent might use instead. */
  also?: string[];
}

/** The work fields whose value may name a file. */
export const PROMPT_FIELDS = [
  "systemPrompt",
  "command",
  "constraints",
] as const;

export type PromptField = typeof PROMPT_FIELDS[number];

/** A relative path with an extension, of ordinary path characters. */
const PATH = /^[A-Za-z0-9_@-][A-Za-z0-9._@/-]*\.[A-Za-z0-9]{1,10}$/;

/** Larger files are not read: a prompt or a skill is read, not scanned. */
export const MAX_REF_BYTES = 256 * 1024;

/** Folders never shown, whatever a definition names. */
export const HIDDEN_DIRS = [".git", ".swamp"] as const;

/** Whether a path goes through a hidden folder, at any depth and in any
 * case (a case-insensitive file system opens .Git as .git). */
export const inHiddenDir = (segments: readonly string[]): boolean =>
  segments.some((p) =>
    (HIDDEN_DIRS as readonly string[]).includes(p.toLowerCase())
  );

/**
 * The repo-relative file a prompt value names, when its whole value (spaces
 * around it aside) is one relative path with an extension; else null. An
 * absolute path, a URL, a `..` segment, a `{{name}}` placeholder or a hidden
 * folder (.git, .swamp) is never a reference.
 */
export function fileReference(text: string): string | null {
  const path = text.trim().replace(/^\.\//, "");
  if (path.length === 0 || path.length > 300 || !PATH.test(path)) return null;
  const parts = path.split("/");
  if (parts.some((p) => p === "" || p === "." || p === "..")) return null;
  if (inHiddenDir(parts)) return null;
  return path;
}

/** A skill name the studio looks up: one path segment. */
const SKILL_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;

export const isSkillName = (name: string): boolean =>
  SKILL_NAME.test(name) && !name.includes("..");

/**
 * Where a skill's file may be in the repo, best first, for any agent: the
 * Agent Skills layout, `<dir>/skills/<name>/SKILL.md`, at the repo's root
 * and under each of its top-level folders whose name starts with a dot
 * (.agents, .claude, .codex and so on), hidden folders aside. `topDirs` are
 * the repo root's folder names.
 */
export function skillCandidates(
  name: string,
  topDirs: readonly string[],
): string[] {
  if (!isSkillName(name)) return [];
  const dotDirs = topDirs
    .filter((d) => d.startsWith(".") && !inHiddenDir([d]))
    .sort();
  return [
    `skills/${name}/SKILL.md`,
    ...dotDirs.map((d) => `${d}/skills/${name}/SKILL.md`),
  ];
}
