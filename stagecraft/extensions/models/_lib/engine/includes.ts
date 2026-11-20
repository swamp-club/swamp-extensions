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
  MAX_REF_BYTES,
  normalRepoPath,
  PROMPT_FIELDS,
  type PromptField,
  repoPathProblem,
} from "./repo_paths.ts";
import { sha256 } from "./sha256.ts";

// ---------------------------------------------------------------------------
// Included files (swamp-club #4937): a stage's prompt fields (systemPrompt,
// command, constraints) and each of its skills may be `{ file: <path> }`
// instead of text, a repo-relative path. stagecraft reads the file and puts
// its text in the definition when a work item pins it, so the pinned copy
// holds text, and a running work item never changes when the file does.
//
// A prompt field's file becomes the field's text, byte for byte, so a file
// and the same text written inline pin the same definition and digest. A
// skill's file becomes `{ file, text }`: its subagent is sent the text, where
// a named skill is sent only the name. A bare path string is not an include:
// it stays a string, a pointer the agent reads when it works (the studio
// opens it as a reference).
//
// Pure: the studio resolves a definition in the browser over the texts its
// server sends. Reading the files is the caller's (include_files.ts).
// ---------------------------------------------------------------------------

/** Where a definition names a file. */
export interface IncludeRef {
  /** The value's path in the definition: stages.<i>.work.<field>, or
   * stages.<i>.work.skills.<j>. */
  at: string;
  /** The stage's id, or `#<i>` when it has none. */
  stage: string;
  field: PromptField | "skills";
  /** The skill's index, for a skill. */
  skill?: number;
  /** The path as normalRepoPath gives it. */
  path: string;
}

/** An included value's origin, kept beside the pinned copy. */
export interface IncludeSource extends IncludeRef {
  /** SHA-256 of the text, as `sha256:<hex>`. */
  sha256: string;
}

/** How a factory definition's included files were read. */
export type IncludeOrigin =
  | { from: "none" }
  | { from: "files"; snapshotVersion?: number }
  | {
    from: "snapshot";
    version: number;
    takenAt: string;
    verified: boolean;
    /** Why it is unverified. */
    reason?: string;
  };

/** A file's text, or why it cannot be included. */
export type IncludeText =
  | { ok: true; text: string; sha256: string }
  | { ok: false; problem: string };

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Whether `value` is an include, `{ file: <string> }` and nothing else. */
export function isFileRef(value: unknown): value is { file: string } {
  return isObject(value) && typeof value.file === "string" &&
    Object.keys(value).length === 1;
}

/** Whether `value` looks like an attempt at an include: an object with a
 * `file` key. */
function looksLikeRef(value: unknown): value is Json {
  return isObject(value) && "file" in value;
}

/** Each place a definition names a file, in order. Wrong-shaped includes are
 * left out here and reported by applyIncludes. */
export function includeRefs(definition: unknown): IncludeRef[] {
  const refs: IncludeRef[] = [];
  forEachWork(definition, (work, i, stage) => {
    for (const field of PROMPT_FIELDS) {
      const value = work[field];
      if (isFileRef(value)) {
        refs.push({
          at: `stages.${i}.work.${field}`,
          stage,
          field,
          path: normalRepoPath(value.file),
        });
      }
    }
    if (Array.isArray(work.skills)) {
      work.skills.forEach((entry, j) => {
        if (isFileRef(entry)) {
          refs.push({
            at: `stages.${i}.work.skills.${j}`,
            stage,
            field: "skills",
            skill: j,
            path: normalRepoPath(entry.file),
          });
        }
      });
    }
  });
  return refs;
}

function forEachWork(
  definition: unknown,
  visit: (work: Json, index: number, stage: string) => void,
): void {
  const stages = isObject(definition) ? definition.stages : undefined;
  if (!Array.isArray(stages)) return;
  stages.forEach((stage, i) => {
    if (!isObject(stage) || !isObject(stage.work)) return;
    const id = typeof stage.id === "string" ? stage.id : `#${i}`;
    visit(stage.work, i, id);
  });
}

/** How a problem with an include is named: the stage, the field and the
 * path. */
export function describeRef(ref: IncludeRef): string {
  const field = ref.skill === undefined ? ref.field : `skills[${ref.skill}]`;
  return `stage '${ref.stage}' ${field} (${ref.at}) includes ${ref.path}`;
}

/**
 * A file's bytes as an include's text: refused when larger than
 * MAX_REF_BYTES, not UTF-8, not text (a NUL), or empty or only whitespace. A
 * leading byte-order mark is dropped; nothing else is changed.
 */
export function decodeInclude(bytes: Uint8Array): IncludeText {
  if (bytes.length > MAX_REF_BYTES) {
    return {
      ok: false,
      problem: `it is larger than ${MAX_REF_BYTES / 1024} KB`,
    };
  }
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return { ok: false, problem: "it is not UTF-8 text" };
  }
  return textInclude(text);
}

/** Text already decoded (the studio page gets strings) as an include. */
export function textInclude(text: string): IncludeText {
  if (text.includes("\u0000")) {
    return { ok: false, problem: "it is not a text file" };
  }
  if (text.trim() === "") return { ok: false, problem: "it is empty" };
  return { ok: true, text, sha256: textDigest(text) };
}

/** SHA-256 of a text's UTF-8 bytes, as `sha256:<hex>`. */
export function textDigest(text: string): string {
  return `sha256:${
    Array.from(
      sha256(new TextEncoder().encode(text)),
      (b) => b.toString(16).padStart(2, "0"),
    ).join("")
  }`;
}

/** The result of putting files' texts into a definition. */
export interface Applied {
  /** The definition with every include replaced by its text; unchanged where
   * a file could not be read. */
  definition: unknown;
  sources: IncludeSource[];
  /** Each problem, naming the stage, field and path. */
  problems: string[];
  /** The same problems by where they are (at), for showing in place. */
  issues: { at: string; message: string }[];
}

/**
 * Put each included file's text into `definition` (a copy; the input is not
 * changed). `texts` holds each path includeRefs found; a path missing from it
 * is reported as not read. Wrong-shaped includes are reported too: an object
 * with a `file` key and anything else, or a non-string `file`.
 */
export function applyIncludes(
  definition: unknown,
  texts: ReadonlyMap<string, IncludeText>,
): Applied {
  const copy = structuredClone(definition);
  const sources: IncludeSource[] = [];
  const problems: string[] = [];
  const issues: { at: string; message: string }[] = [];
  const report = (at: string, line: string, message: string) => {
    problems.push(line);
    issues.push({ at, message });
  };
  const shapeProblem = (at: string, stage: string, value: Json) => {
    const extra = Object.keys(value).filter((k) => k !== "file");
    const message = typeof value.file !== "string"
      ? "file must be a path, written { file: <path> }"
      : extra.includes("text")
      ? "text is filled in from the file when a work item starts; " +
        "write { file: <path> } only"
      : `an include is { file: <path> } and nothing else (not ${
        extra.join(", ")
      })`;
    report(at, `stage '${stage}' (${at}): ${message}`, message);
  };
  const resolve = (ref: IncludeRef): string | null => {
    const fail = (why: string) =>
      report(ref.at, `${describeRef(ref)}: ${why}`, `${ref.path}: ${why}`);
    const problem = repoPathProblem(ref.path);
    if (problem !== null) {
      fail(problem);
      return null;
    }
    const found = texts.get(ref.path);
    if (found === undefined) {
      fail("the file was not read");
      return null;
    }
    if (!found.ok) {
      fail(found.problem);
      return null;
    }
    sources.push({ ...ref, sha256: found.sha256 });
    return found.text;
  };
  forEachWork(copy, (work, i, stage) => {
    for (const field of PROMPT_FIELDS) {
      const value = work[field];
      if (isFileRef(value)) {
        const text = resolve({
          at: `stages.${i}.work.${field}`,
          stage,
          field,
          path: normalRepoPath(value.file),
        });
        if (text !== null) work[field] = text;
      } else if (looksLikeRef(value)) {
        shapeProblem(`stages.${i}.work.${field}`, stage, value);
      }
    }
    if (Array.isArray(work.skills)) {
      work.skills = work.skills.map((entry, j) => {
        const at = `stages.${i}.work.skills.${j}`;
        if (isFileRef(entry)) {
          const path = normalRepoPath(entry.file);
          const text = resolve({ at, stage, field: "skills", skill: j, path });
          return text === null ? entry : { file: path, text };
        }
        if (looksLikeRef(entry)) shapeProblem(at, stage, entry);
        return entry;
      });
    }
  });
  return { definition: copy, sources, problems, issues };
}

/**
 * `definition` with each include stood in for by an empty text, for checking
 * its shape without reading files: swamp's own check of the factory's
 * globalArguments, and a load that needs only the structure (the tracker
 * binding, stage ids). Placeholders in a file are checked once it is read.
 */
export function stubIncludes(definition: unknown): unknown {
  if (includeRefs(definition).length === 0) return definition;
  const copy = structuredClone(definition);
  forEachWork(copy, (work) => {
    for (const field of PROMPT_FIELDS) {
      if (isFileRef(work[field])) work[field] = "";
    }
    if (Array.isArray(work.skills)) {
      work.skills = work.skills.map((entry) =>
        isFileRef(entry)
          ? { file: normalRepoPath(entry.file), text: "" }
          : entry
      );
    }
  });
  return copy;
}

/**
 * Parse errors from a resolved definition with the file named where the
 * error is in an included text: `stages.1.work.systemPrompt: ...` gains
 * `(in prompts/plan.md)`.
 */
export function namingFiles(
  errors: string[],
  sources: readonly IncludeSource[],
): string[] {
  return errors.map((line) => {
    const source = sources.find((s) =>
      line.startsWith(`${s.at}:`) || line.startsWith(`${s.at}.`)
    );
    return source === undefined ? line : `${line} (in ${source.path})`;
  });
}
