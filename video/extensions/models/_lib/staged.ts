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

/**
 * A staged version of a video in Cloud Storage, the contract between
 * `@swamp/video/stage` (a workstation writes it) and the youtube behavior's
 * verify_staged and publish_staged (ops reads it).
 *
 * Layout: `videos/<slug>/<version>/`, holding the files and a
 * `manifest.json` written last. A version is `YYYY.MM.DD.N` in UTC. Every
 * object is created only if it doesn't exist, so a version never changes
 * once written; a prefix without manifest.json is a stage that died
 * part-way, and is neither published nor reused.
 *
 * @module
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import type { GcsClient } from "./gcs/client.ts";

export const MANIFEST = "manifest.json";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLUG_MAX = 100;
const VERSION_RE = /^(\d{4})\.(\d{2})\.(\d{2})\.([1-9]\d*)$/;
const FILE_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/** A take name ([a-z0-9_-]) as a slug ([a-z0-9-]). */
export function slugFromTake(take: string): string {
  return take.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX).replace(/-+$/, "") || "video";
}

export function checkSlug(slug: string): string {
  if (!SLUG_RE.test(slug) || slug.length > SLUG_MAX) {
    throw new Error(
      `slug ${
        JSON.stringify(slug)
      } must be lowercase letters, digits and single hyphens ([a-z0-9-], at most ${SLUG_MAX})`,
    );
  }
  return slug;
}

export function checkVersion(version: string): string {
  if (!VERSION_RE.test(version)) {
    throw new Error(
      `version ${
        JSON.stringify(version)
      } is not YYYY.MM.DD.N (e.g. 2026.12.03.1)`,
    );
  }
  return version;
}

export function versionPrefix(slug: string, version: string): string {
  return `videos/${checkSlug(slug)}/${checkVersion(version)}/`;
}

export function versionUri(
  bucket: string,
  slug: string,
  version: string,
): string {
  return `gs://${bucket}/${versionPrefix(slug, version)}`;
}

/**
 * The next version on `now`'s UTC date: one past the highest N any prefix
 * already has that day, written or half-written.
 */
export function nextVersion(existing: string[], now = new Date()): string {
  const day = now.toISOString().slice(0, 10).replaceAll("-", ".");
  let n = 0;
  for (const v of existing) {
    const m = v.match(VERSION_RE);
    if (m && `${m[1]}.${m[2]}.${m[3]}` === day) n = Math.max(n, Number(m[4]));
  }
  return `${day}.${n + 1}`;
}

/** Version names from the prefixes listed under videos/<slug>/. */
export function versionsIn(prefixes: string[], slug: string): string[] {
  const base = `videos/${slug}/`;
  return prefixes.filter((p) => p.startsWith(base))
    .map((p) => p.slice(base.length).replace(/\/$/, ""))
    .filter((v) => VERSION_RE.test(v));
}

export const FILE_ROLES = ["video", "captions", "thumbnail"] as const;
export type FileRole = typeof FILE_ROLES[number];

export const StagedFileSchema = z.object({
  name: z.string(),
  role: z.enum(FILE_ROLES),
  sha256: z.string().regex(/^[0-9a-f]{64}$/),
  bytes: z.number().int().nonnegative(),
});

export const ManifestSchema = z.object({
  schemaVersion: z.literal(1),
  slug: z.string(),
  version: z.string(),
  title: z.string(),
  description: z.string(),
  /** Only when the description has them; seconds into the finished video. */
  chapters: z.array(z.object({ at: z.number(), title: z.string() })),
  tags: z.array(z.string()),
  playlistId: z.string().optional(),
  files: z.array(StagedFileSchema),
  createdAt: z.string(),
});

export type Manifest = z.infer<typeof ManifestSchema>;
export type StagedFile = z.infer<typeof StagedFileSchema>;

/** The manifest's own rules, beyond its shape. */
export function checkManifest(
  m: Manifest,
  slug: string,
  version: string,
): void {
  const problems: string[] = [];
  if (m.slug !== slug) problems.push(`its slug is ${m.slug}, not ${slug}`);
  if (m.version !== version) {
    problems.push(`its version is ${m.version}, not ${version}`);
  }
  const names = new Set<string>();
  for (const f of m.files) {
    if (!FILE_RE.test(f.name) || f.name.includes("..") || f.name === MANIFEST) {
      problems.push(
        `file name ${JSON.stringify(f.name)} isn't a plain file name`,
      );
    }
    if (names.has(f.name)) problems.push(`${f.name} is listed twice`);
    names.add(f.name);
  }
  for (const role of FILE_ROLES) {
    const n = m.files.filter((f) => f.role === role).length;
    if (role === "video" ? n !== 1 : n > 1) {
      problems.push(
        role === "video"
          ? `it lists ${n} videos, not one`
          : `it lists ${n} ${role} files`,
      );
    }
  }
  if (problems.length) {
    throw new Error(
      `manifest for ${slug} ${version} is invalid: ${problems.join("; ")}`,
    );
  }
}

export function fileFor(m: Manifest, role: FileRole): StagedFile | undefined {
  return m.files.find((f) => f.role === role);
}

export function sha256Hex(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

export async function sha256File(path: string): Promise<string> {
  const hash = createHash("sha256");
  const file = await Deno.open(path, { read: true });
  for await (const chunk of file.readable) hash.update(chunk);
  return hash.digest("hex");
}

async function readAll(
  stream: ReadableStream<Uint8Array>,
): Promise<Uint8Array> {
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export interface VerifiedVersion {
  manifest: Manifest;
  manifestSha256: string;
  /** Role -> local path, when files were written to a directory. */
  paths: Partial<Record<FileRole, string>>;
}

/**
 * Check a staged version: its manifest, then every file's size and
 * SHA-256, streamed. With `dir`, each file is also written there.
 */
export async function verifyStaged(
  gcs: GcsClient,
  bucket: string,
  slug: string,
  version: string,
  dir?: string,
): Promise<VerifiedVersion> {
  const prefix = versionPrefix(slug, version);
  const uri = `gs://${bucket}/${prefix}`;
  const stream = await gcs.read(bucket, prefix + MANIFEST);
  if (!stream) {
    throw new Error(
      `${uri} is not staged: it has no ${MANIFEST} (the version doesn't exist, or its stage didn't finish)`,
    );
  }
  const raw = await readAll(stream);
  const manifestSha256 = sha256Hex(raw);
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    throw new Error(`${uri}${MANIFEST} is not JSON`);
  }
  const result = ManifestSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error(
      `${uri}${MANIFEST} doesn't match the manifest schema: ${
        result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; ")
      }`,
    );
  }
  const manifest = result.data;
  checkManifest(manifest, slug, version);
  const paths: Partial<Record<FileRole, string>> = {};
  for (const f of manifest.files) {
    const body = await gcs.read(bucket, prefix + f.name);
    if (!body) {
      throw new Error(`${uri}${f.name} is in the manifest but missing`);
    }
    const hash = createHash("sha256");
    let bytes = 0;
    const path = dir ? `${dir}/${f.name}` : undefined;
    const out = path
      ? await Deno.open(path, { write: true, createNew: true })
      : undefined;
    try {
      for await (const chunk of body) {
        hash.update(chunk);
        bytes += chunk.length;
        // Stop at once on more than the manifest says: no filling the disk.
        if (bytes > f.bytes) break;
        if (out) {
          let off = 0;
          while (off < chunk.length) {
            off += await out.write(chunk.subarray(off));
          }
        }
      }
    } finally {
      out?.close();
    }
    if (bytes !== f.bytes) {
      throw new Error(
        bytes > f.bytes
          ? `${uri}${f.name} is larger than the ${f.bytes} bytes the manifest says`
          : `${uri}${f.name} is ${bytes} bytes; the manifest says ${f.bytes}`,
      );
    }
    const got = hash.digest("hex");
    if (got !== f.sha256) {
      throw new Error(
        `${uri}${f.name} doesn't match the manifest's SHA-256 (got ${got})`,
      );
    }
    if (path) paths[f.role] = path;
  }
  return { manifest, manifestSha256, paths };
}
