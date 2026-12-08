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

import { isAbsolute, join, relative, SEPARATOR } from "jsr:@std/path@1.1.4";
import type { PathKind } from "./studio_files.ts";

// ---------------------------------------------------------------------------
// The repository files studio serve hands its page, under the rules a swamp
// app's file.read and file.list keep (swamp's packages/app-sdk/repo_files.ts
// and src/domain/apps/repo_file_reader.ts, mirrored here): the studio page
// runs the same in the dashboard and under studio serve, so serve answers
// its file requests as the dashboard would.
//
// - A path is relative, in one spelling: no empty, '.' or '..' segment, no
//   control character, backslash or colon, no segment ending in a dot or a
//   space or shaped like a short name (GIT~1).
// - It must match one of the app's files: patterns (STUDIO_APP_FILES, the
//   patterns the app's app.yaml declares).
// - Never served, compared without case: a .git segment, any segment
//   starting .swamp, the root's vaults/, and secret-looking names (.env,
//   .env.*, *.pem, *.key, *.p12, *.pfx, id_rsa and the other SSH keys,
//   .npmrc, .netrc, .pgpass).
// - The real path, symlinks followed, must stay inside the repo's real root
//   and pass the same exclusions; only regular files; at most 2 MiB; text
//   must be UTF-8.
// ---------------------------------------------------------------------------

/** The files: patterns the studio app declares (extensions/apps/studio/app.yaml). */
export const STUDIO_APP_FILES: readonly string[] = [
  "models/@swamp/stagecraft/factory/**/*.yaml",
  "skills/*/SKILL.md",
  ".*/skills/*/SKILL.md",
  "**/*.md",
  "**/*.css",
  "**/*.woff2",
];

/** The file system the reader uses, so the tests run it on an in-memory repo. */
export interface AppFs {
  /** The path with every symlink followed; throws if it does not resolve. */
  realPath(path: string): Promise<string>;
  /** What is at the path itself, or null. */
  lstat(path: string): Promise<(PathKind & { mtime?: Date | null }) | null>;
  readFile(path: string): Promise<Uint8Array>;
  /** The entries of a folder, links not followed. */
  entries(
    path: string,
  ): Promise<
    {
      name: string;
      isFile: boolean;
      isDirectory: boolean;
      isSymlink: boolean;
    }[]
  >;
}

export const denoAppFs: AppFs = {
  realPath: (path) => Deno.realPath(path),
  async lstat(path) {
    try {
      const info = await Deno.lstat(path);
      return {
        isFile: info.isFile,
        isDirectory: info.isDirectory,
        isSymlink: info.isSymlink,
        size: info.size,
        mtime: info.mtime,
      };
    } catch {
      return null;
    }
  },
  readFile: (path) => Deno.readFile(path),
  async entries(path) {
    const out = [];
    for await (const e of Deno.readDir(path)) {
      out.push({
        name: e.name,
        isFile: e.isFile,
        isDirectory: e.isDirectory,
        isSymlink: e.isSymlink,
      });
    }
    return out;
  },
};

export const FILE_READ_MAX_BYTES = 2 * 1024 * 1024;
export const FILE_LIST_MAX_ENTRIES = 5000;
export const FILE_LIST_MAX_VISITED = 50_000;
export const FILE_PATH_MAX_LENGTH = 1024;

export type AppFileErrorCode =
  | "file_refused"
  | "file_not_found"
  | "file_too_large"
  | "file_not_text"
  | "invalid_request";

/** A refusal whose message names the requested path, never a host path. */
export class AppFileError extends Error {
  constructor(readonly code: AppFileErrorCode, message: string) {
    super(message);
    this.name = "AppFileError";
  }
}

function segmentProblem(segment: string): string | null {
  if (segment === "") return "has an empty segment";
  if (segment === "." || segment === "..") return "has a . or .. segment";
  if (
    [...segment].some((c) => c < " " || c === "\u007f") ||
    /[\\:]/.test(segment)
  ) {
    return "has a control character, backslash or colon";
  }
  if (/[. ]$/.test(segment)) return "has a segment ending in a dot or space";
  if (/~\d/.test(segment)) return "has a segment shaped like a short name";
  return null;
}

/** Why a path is not in the one spelling served, or null. */
export function repoPathProblem(path: unknown): string | null {
  if (typeof path !== "string" || path === "") {
    return "A file path must be a non-empty string.";
  }
  if (path.length > FILE_PATH_MAX_LENGTH) {
    return `A file path may be at most ${FILE_PATH_MAX_LENGTH} characters.`;
  }
  if (path.startsWith("/")) {
    return "A file path is relative to the repository root.";
  }
  for (const segment of path.split("/")) {
    const problem = segmentProblem(segment);
    if (problem !== null) return `The file path ${problem}.`;
  }
  return null;
}

const SECRET_NAMES: readonly RegExp[] = [
  /^\.env$/,
  /^\.env\./,
  /\.pem$/,
  /\.key$/,
  /\.p12$/,
  /\.pfx$/,
  /^id_(rsa|dsa|ecdsa|ed25519)/,
  /^\.npmrc$/,
  /^\.netrc$/,
  /^\.pgpass$/,
];

/** Why a path is never served, or null; compared without case. */
export function excludedReason(path: string): string | null {
  const segments = path.toLowerCase().split("/");
  if (segments.some((s) => s === ".git" || s === ".swamp")) {
    return "Files under .git and .swamp are never served.";
  }
  if (segments.some((s) => s.startsWith(".swamp"))) {
    return "Swamp's own files (.swamp.yaml and other .swamp names) are never served.";
  }
  if (segments[0] === "vaults") return "Files under vaults/ are never served.";
  if (segments.some((s) => SECRET_NAMES.some((name) => name.test(s)))) {
    return "Secret files (.env, keys, certificates, credentials) are never served.";
  }
  return null;
}

function matchesSegment(name: string, glob: string): boolean {
  let n = 0;
  let g = 0;
  let star = -1;
  let resume = 0;
  while (n < name.length) {
    if (g < glob.length && (glob[g] === "?" || glob[g] === name[n])) {
      n++;
      g++;
    } else if (g < glob.length && glob[g] === "*") {
      star = g++;
      resume = n;
    } else if (star !== -1) {
      g = star + 1;
      n = ++resume;
    } else {
      return false;
    }
  }
  while (g < glob.length && glob[g] === "*") g++;
  return g === glob.length;
}

/** `*` and `?` stay within a segment; `**` spans any number of them. */
export function matchesPattern(path: string, pattern: string): boolean {
  const parts = path.split("/");
  const globs = pattern.split("/");
  const memo = new Map<number, boolean>();
  const match = (gi: number, pi: number): boolean => {
    const key = gi * (parts.length + 1) + pi;
    const known = memo.get(key);
    if (known !== undefined) return known;
    let result: boolean;
    if (gi === globs.length) result = pi === parts.length;
    else if (globs[gi] === "**") {
      result = match(gi + 1, pi) || (pi < parts.length && match(gi, pi + 1));
    } else {
      result = pi < parts.length && matchesSegment(parts[pi], globs[gi]) &&
        match(gi + 1, pi + 1);
    }
    memo.set(key, result);
    return result;
  };
  return match(0, 0);
}

/** Whether a file below `dir` could match, so a listing skips folders. */
function reachesBelow(dir: string, pattern: string): boolean {
  if (dir === "") return true;
  const parts = dir.split("/");
  const globs = pattern.split("/");
  for (let i = 0; i < parts.length; i++) {
    if (i >= globs.length - 1) return globs[i] === "**";
    if (globs[i] === "**") return true;
    if (!matchesSegment(parts[i], globs[i])) return false;
  }
  return true;
}

/** The folder a listing starts from: the segments before a wildcard. */
function patternRoot(pattern: string): string {
  const literal: string[] = [];
  for (const segment of pattern.split("/").slice(0, -1)) {
    if (segment.includes("*") || segment.includes("?")) break;
    literal.push(segment);
  }
  return literal.join("/");
}

/** A path as the app may read it, or the refusal. */
export function checkAppPath(
  path: unknown,
  patterns: readonly string[] = STUDIO_APP_FILES,
): string {
  const problem = repoPathProblem(path);
  if (problem !== null) throw new AppFileError("invalid_request", problem);
  const p = path as string;
  const excluded = excludedReason(p);
  if (excluded !== null) throw new AppFileError("file_refused", excluded);
  if (!patterns.some((pattern) => matchesPattern(p, pattern))) {
    throw new AppFileError(
      "file_refused",
      `The studio may not read ${p}: no files: pattern in its app.yaml matches it.`,
    );
  }
  return p;
}

const toPosix = (rel: string) =>
  SEPARATOR === "/" ? rel : rel.split(SEPARATOR).join("/");

function insideRoot(root: string, path: string): string | null {
  const rel = relative(root, path);
  if (rel === "" || rel === ".." || rel.startsWith(`..${SEPARATOR}`)) {
    return null;
  }
  return isAbsolute(rel) ? null : toPosix(rel);
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    bytes as Uint8Array<ArrayBuffer>,
  );
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function toBase64(bytes: Uint8Array): string {
  let raw = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    raw += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(raw);
}

export interface AppFileRead {
  path: string;
  size: number;
  mtime: string | null;
  digest: string;
  encoding: "text" | "bytes";
  unchanged: boolean;
  content?: string;
}

/** file.read, as serve answers it. */
export async function readAppFile(
  fs: AppFs,
  repoDir: string,
  input: { path?: unknown; encoding?: unknown; ifDigest?: unknown },
  patterns: readonly string[] = STUDIO_APP_FILES,
  maxBytes = FILE_READ_MAX_BYTES,
): Promise<AppFileRead> {
  const path = checkAppPath(input.path, patterns);
  const encoding = input.encoding === "bytes" ? "bytes" : "text";
  const missing = () =>
    new AppFileError("file_not_found", `${path} is not a file in the repo.`);
  let real: string;
  let root: string;
  try {
    root = await fs.realPath(repoDir);
    real = await fs.realPath(join(repoDir, ...path.split("/")));
  } catch {
    throw missing();
  }
  const rel = insideRoot(root, real);
  if (rel === null) {
    throw new AppFileError("file_refused", `${path} leads outside the repo.`);
  }
  const excluded = excludedReason(rel);
  if (excluded !== null) throw new AppFileError("file_refused", excluded);
  // A link is followed only to a file the patterns also allow (stricter than
  // swamp's reader, since studio serve has no sign-in).
  if (!patterns.some((p) => matchesPattern(rel, p))) {
    throw new AppFileError(
      "file_refused",
      `${path} leads to a file the studio does not read.`,
    );
  }
  // Only a regular file: a FIFO would block the read, a folder has no text.
  const info = await fs.lstat(real);
  if (info === null || !info.isFile) throw missing();
  const tooLarge = () =>
    new AppFileError("file_too_large", `${path} is over ${maxBytes} bytes.`);
  if (info.size > maxBytes) throw tooLarge();
  const bytes = await fs.readFile(real);
  if (bytes.length > maxBytes) throw tooLarge();
  const digest = await sha256Hex(bytes);
  const base = {
    path,
    size: bytes.length,
    mtime: info.mtime?.toISOString() ?? null,
    digest,
    encoding,
  } as const;
  if (input.ifDigest === digest) return { ...base, unchanged: true };
  if (encoding === "bytes") {
    return { ...base, unchanged: false, content: toBase64(bytes) };
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ...base, unchanged: false, content: text };
  } catch {
    throw new AppFileError("file_not_text", `${path} is not UTF-8 text.`);
  }
}

export interface AppFileList {
  files: { path: string; size: number; mtime: string | null }[];
  truncated: boolean;
}

/** file.list, as serve answers it: never into excluded or linked folders. */
export async function listAppFiles(
  fs: AppFs,
  repoDir: string,
  input: { patterns?: unknown },
  patterns: readonly string[] = STUDIO_APP_FILES,
): Promise<AppFileList> {
  let asked: string[];
  if (input.patterns === undefined) asked = [...patterns];
  else if (
    Array.isArray(input.patterns) && input.patterns.length > 0 &&
    input.patterns.every((p) => typeof p === "string" && patterns.includes(p))
  ) asked = [...new Set(input.patterns as string[])];
  else {
    throw new AppFileError(
      "file_refused",
      "patterns must list some of the studio's files: patterns.",
    );
  }
  const root = await fs.realPath(repoDir);
  const found = new Map<string, { size: number; mtime: string | null }>();
  let visited = 0;
  let truncated = false;
  const walk = async (dir: string): Promise<void> => {
    if (truncated) return;
    let entries: Awaited<ReturnType<AppFs["entries"]>>;
    try {
      entries = await fs.entries(
        dir === "" ? root : join(root, ...dir.split("/")),
      );
    } catch {
      return;
    }
    entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const e of entries) {
      if (++visited > FILE_LIST_MAX_VISITED) {
        truncated = true;
        return;
      }
      const path = dir === "" ? e.name : `${dir}/${e.name}`;
      if (repoPathProblem(path) !== null || excludedReason(path) !== null) {
        continue;
      }
      if (e.isDirectory) {
        if (asked.some((p) => reachesBelow(path, p))) await walk(path);
        continue;
      }
      if (!asked.some((p) => matchesPattern(path, p))) continue;
      const full = join(root, ...path.split("/"));
      const real = await fs.realPath(full).catch(() => null);
      const rel = real === null ? null : insideRoot(root, real);
      if (rel === null || excludedReason(rel) !== null) continue;
      if (!patterns.some((p) => matchesPattern(rel, p))) continue;
      const info = await fs.lstat(real!);
      if (info === null || !info.isFile) continue;
      found.set(path, {
        size: info.size,
        mtime: info.mtime?.toISOString() ?? null,
      });
      if (found.size >= FILE_LIST_MAX_ENTRIES) {
        truncated = true;
        return;
      }
      if (truncated) return;
    }
  };
  const starts = [...new Set(asked.map(patternRoot))].sort();
  for (const start of starts) {
    if (start !== "" && excludedReason(start) !== null) continue;
    // A listing never walks a linked folder, the start included.
    if (
      start !== "" &&
      (await fs.lstat(join(root, ...start.split("/"))))?.isDirectory !== true
    ) continue;
    if (
      starts.some((s) => s !== start && (s === "" || start.startsWith(`${s}/`)))
    ) {
      continue; // A shorter start already walks it.
    }
    await walk(start);
  }
  return {
    files: [...found].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map((
      [path, f],
    ) => ({ path, ...f })),
    truncated,
  };
}
