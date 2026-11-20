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

// The files a factory definition refers to, read for the studio's field box
// (DESIGN.md, "The field explorer"). A request still names a factory, never a
// path: the server reads the factory's model definition file, takes the path
// its stage's prompt field names, or the skill its stages list, and serves
// that file only if it is in the repo, outside .git and .swamp, with every
// symlink followed, and is text of a size a person reads.

import { isAbsolute, join, relative, SEPARATOR } from "jsr:@std/path@1.1.4";
import { parse as parseYaml } from "jsr:@std/yaml@1.0.10";
import type { RepoFiles } from "./studio_files.ts";
export type { RefText } from "./file_refs.ts";
import {
  fileReference,
  inHiddenDir,
  isSkillName,
  MAX_REF_BYTES,
  PROMPT_FIELDS,
  type RefText,
  skillCandidates,
} from "./file_refs.ts";

export { MAX_REF_BYTES };

/** Why a reference can't be shown, with the HTTP status to answer. */
export class RefError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

type Json = Record<string, unknown>;
const isObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** The factory definition's stages, read from its model definition file. */
function stagesOf(modelText: string): Json[] {
  let doc: unknown;
  try {
    doc = parseYaml(modelText);
  } catch {
    throw new RefError(422, "the model definition file is not valid YAML");
  }
  const definition = isObject(doc) && isObject(doc.globalArguments)
    ? doc.globalArguments.definition
    : undefined;
  const stages = isObject(definition) ? definition.stages : undefined;
  return Array.isArray(stages) ? stages.filter(isObject) : [];
}

/**
 * The real path of a repo-relative file, null when nothing is there:
 * refused when it resolves outside the repo or into a hidden folder, is not
 * a file, or is larger than maxBytes (checked before it is read). The theme
 * and its font files (studio_theme.ts) are read by the same rules.
 */
export async function repoFileAt(
  files: RepoFiles,
  repoDir: string,
  path: string,
  maxBytes: number,
  tooLarge: string,
): Promise<string | null> {
  let realRepo: string;
  let real: string;
  try {
    realRepo = await files.realPath(repoDir);
    real = await files.realPath(join(repoDir, path));
  } catch {
    return null;
  }
  const rel = relative(realRepo, real);
  const segments = rel.split(SEPARATOR);
  if (
    rel === "" || isAbsolute(rel) || segments[0] === ".." ||
    inHiddenDir(segments)
  ) {
    throw new RefError(403, `${path} is not a file in this repo`);
  }
  const kind = await files.lstat(real);
  if (kind?.isFile !== true) return null;
  // Refused by its size before it is read, so a large file is never loaded.
  if (kind.size > maxBytes) {
    throw new RefError(
      413,
      `${path} is larger than ${maxBytes / 1024} KB; ${tooLarge}`,
    );
  }
  return real;
}

/**
 * Reads a repo-relative file the definition names: refused when it
 * resolves outside the repo or into a hidden folder, is not a file, is too
 * large, or is not text.
 */
async function repoText(
  files: RepoFiles,
  repoDir: string,
  path: string,
): Promise<RefText | null> {
  const real = await repoFileAt(
    files,
    repoDir,
    path,
    MAX_REF_BYTES,
    "open it in an editor",
  );
  if (real === null) return null;
  const text = await files.readTextFile(real);
  if (text.includes("\u0000")) {
    throw new RefError(415, `${path} is not a text file`);
  }
  return { path, text };
}

/** The file a stage's prompt field names, as GET
 * /api/factories/<factory>/refs/<stage>/<field> answers it. */
export async function promptFile(
  files: RepoFiles,
  repoDir: string,
  modelText: string,
  stageId: string,
  field: string,
): Promise<RefText> {
  if (!(PROMPT_FIELDS as readonly string[]).includes(field)) {
    throw new RefError(404, `${field} is not a prompt field`);
  }
  const stage = stagesOf(modelText).find((s) => s.id === stageId);
  if (stage === undefined) {
    throw new RefError(404, `no stage named '${stageId}'`);
  }
  const value = isObject(stage.work) ? stage.work[field] : undefined;
  const path = typeof value === "string" ? fileReference(value) : null;
  if (path === null) {
    throw new RefError(404, `${stageId}'s ${field} does not name a file`);
  }
  const found = await repoText(files, repoDir, path);
  if (found === null) {
    throw new RefError(404, `there is no file at ${path} in this repo`);
  }
  return found;
}

/** A skill the factory lists, from the repo, as GET
 * /api/factories/<factory>/skills/<name> answers it. */
export async function skillFile(
  files: RepoFiles,
  repoDir: string,
  modelText: string,
  name: string,
): Promise<RefText> {
  const listed = stagesOf(modelText).some((s) =>
    isObject(s.work) && Array.isArray(s.work.skills) &&
    s.work.skills.includes(name)
  );
  if (!listed || !isSkillName(name)) {
    throw new RefError(404, `the factory lists no skill named '${name}'`);
  }
  let topDirs: string[];
  try {
    topDirs = await files.readDir(repoDir);
  } catch (e) {
    throw new RefError(
      500,
      `could not list the repo's folders to find skill '${name}': ${
        e instanceof Error ? e.message : String(e)
      }`,
    );
  }
  const candidates = skillCandidates(name, topDirs);
  const found: RefText[] = [];
  for (const path of candidates) {
    const text = await repoText(files, repoDir, path).catch(() => null);
    if (text !== null) found.push(text);
  }
  if (found.length === 0) {
    throw new RefError(
      404,
      `no skills/${name}/SKILL.md in this repo; the agent finds the skill ` +
        "where its skills are installed",
    );
  }
  const [first, ...rest] = found;
  return rest.length > 0 ? { ...first, also: rest.map((r) => r.path) } : first;
}
