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
 * A staged version of a video in Cloud Storage: the contract between
 * `@swamp/video/stage` (a workstation writes it, through upload URLs ops
 * signs) and ops' `@swamp/staff/youtube` (signs the URLs, then checks and
 * publishes the version). The shared fixture in testdata/staged-contract
 * holds one example of each side's JSON; ops' test suite has the same bytes.
 *
 * Layout: `<slug>/<version>/` in the bucket, holding up to five files and a
 * `manifest.json` written last. A version is `YYYY.MM.DD.N` in UTC, picked
 * by ops when it signs. Every URL can only create its own object, so a
 * version never changes once written.
 *
 * @module
 */

import { createHash } from "node:crypto";
import { z } from "zod";

export const MANIFEST = "manifest.json";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLUG_MAX = 100;
const VERSION_RE = /^(\d{4})\.(\d{2})\.(\d{2})\.([1-9]\d*)$/;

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
  return `${checkSlug(slug)}/${checkVersion(version)}/`;
}

export function versionUri(
  bucket: string,
  slug: string,
  version: string,
): string {
  return `gs://${bucket}/${versionPrefix(slug, version)}`;
}

export const FILE_ROLES = [
  "video",
  "captions",
  "transcript",
  "thumbnail",
  "edit",
] as const;
export type FileRole = typeof FILE_ROLES[number];

/** Each role's one file name and content type, in upload order. */
export const STAGED_FILES: Record<FileRole, { name: string; type: string }> = {
  video: { name: "video.mp4", type: "video/mp4" },
  captions: { name: "captions.srt", type: "application/x-subrip" },
  transcript: { name: "transcript.json", type: "application/json" },
  thumbnail: { name: "thumbnail.jpg", type: "image/jpeg" },
  edit: { name: "edit.txt", type: "text/plain; charset=utf-8" },
};
export const MANIFEST_TYPE = "application/json";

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
  /** What was uploaded; never manifest.json itself. */
  files: z.array(StagedFileSchema),
  createdAt: z.string(),
});

export type Manifest = z.infer<typeof ManifestSchema>;
export type StagedFile = z.infer<typeof StagedFileSchema>;

/** The manifest's own rules, beyond its shape. */
export function checkManifest(m: Manifest): void {
  const problems: string[] = [];
  checkSlug(m.slug);
  checkVersion(m.version);
  for (const role of FILE_ROLES) {
    const listed = m.files.filter((f) => f.role === role);
    if (role === "video" ? listed.length !== 1 : listed.length > 1) {
      problems.push(
        role === "video"
          ? `it lists ${listed.length} videos, not one`
          : `it lists ${listed.length} ${role} files`,
      );
    }
    for (const f of listed) {
      if (f.name !== STAGED_FILES[role].name) {
        problems.push(
          `its ${role} is ${f.name}, not ${STAGED_FILES[role].name}`,
        );
      }
    }
  }
  if (problems.length) {
    throw new Error(
      `manifest for ${m.slug} ${m.version} is invalid: ${problems.join("; ")}`,
    );
  }
}

/**
 * The URL set's roles are the file roles plus "manifest", for the
 * manifest.json entry. The manifest's own files[] never lists itself, so it
 * has no such role: the difference is deliberate.
 */
export const URL_ROLES = [...FILE_ROLES, "manifest"] as const;
export type UrlRole = typeof URL_ROLES[number];

export const UploadUrlSchema = z.object({
  name: z.string(),
  role: z.enum(URL_ROLES),
  /** A V4-signed resumable upload start. */
  method: z.literal("POST"),
  url: z.string(),
  /** Every header the signature covers, to be sent exactly. */
  headers: z.record(z.string(), z.string()),
});

/**
 * What ops' sign_upload_urls records for one slug, and what stage takes:
 * one create-only URL per file, all six, manifest.json last.
 */
export const UploadUrlsSchema = z.object({
  bucket: z.string().min(1),
  slug: z.string(),
  version: z.string(),
  expiresAt: z.string(),
  files: z.array(UploadUrlSchema),
});

export type UploadUrl = z.infer<typeof UploadUrlSchema>;
export type UploadUrls = z.infer<typeof UploadUrlsSchema>;

const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

const GCS_HOST = "storage.googleapis.com";

/**
 * A URL must be Cloud Storage's path-style https address of exactly this
 * object, so the gs:// address stage records is where the bytes went. http
 * on loopback is the test fake.
 */
function urlProblem(raw: string, path: string): string | undefined {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return "isn't a URL";
  }
  const local = url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname);
  if (!local && (url.protocol !== "https:" || url.hostname !== GCS_HOST)) {
    return `isn't ${GCS_HOST} over https`;
  }
  if (url.pathname !== `/${path}`) {
    return `isn't for ${path}`;
  }
  return undefined;
}

/**
 * Read a URL set handed over as JSON: the bare record, or `swamp data get
 * --json` output with the record under `content`. Problems are named by
 * file, never by URL: a URL is a short-lived credential.
 */
export function parseUploadUrls(text: string, now = new Date()): UploadUrls {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("uploadUrls is not JSON");
  }
  if (
    raw && typeof raw === "object" && !("files" in raw) && "content" in raw
  ) {
    raw = (raw as { content: unknown }).content;
  }
  const parsed = UploadUrlsSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `uploadUrls isn't an upload URL set: ${
        parsed.error.issues.map((i) =>
          `${i.path.filter((p) => p !== "url").join(".")}: ${i.message}`
        ).join("; ")
      }`,
    );
  }
  const set = parsed.data;
  checkSlug(set.slug);
  checkVersion(set.version);
  const problems: string[] = [];
  const expected: { role: UrlRole; name: string; type: string }[] = [
    ...FILE_ROLES.map((role) => ({ role, ...STAGED_FILES[role] })),
    { role: "manifest", name: MANIFEST, type: MANIFEST_TYPE },
  ];
  for (const want of expected) {
    const got = set.files.filter((f) => f.role === want.role);
    if (got.length !== 1) {
      problems.push(`it has ${got.length} ${want.role} URLs, not one`);
      continue;
    }
    const f = got[0];
    if (f.name !== want.name) {
      problems.push(`its ${want.role} is ${f.name}, not ${want.name}`);
    }
    const bad = urlProblem(
      f.url,
      `${set.bucket}/${set.slug}/${set.version}/${want.name}`,
    );
    if (bad) problems.push(`the ${want.name} URL ${bad}`);
    const h = Object.fromEntries(
      Object.entries(f.headers).map(([k, v]) => [k.toLowerCase(), v]),
    );
    if (h["content-type"] !== want.type) {
      problems.push(`the ${want.name} URL isn't signed for ${want.type}`);
    }
    if (h["x-goog-if-generation-match"] !== "0") {
      problems.push(`the ${want.name} URL isn't create-only`);
    }
    if (h["x-goog-resumable"] !== "start") {
      problems.push(`the ${want.name} URL doesn't start a resumable upload`);
    }
  }
  if (set.files.at(-1)?.role !== "manifest") {
    problems.push("manifest.json isn't last");
  }
  if (problems.length) {
    throw new Error(
      `uploadUrls for ${set.slug} ${set.version} is wrong: ${
        problems.join("; ")
      }`,
    );
  }
  const expires = Date.parse(set.expiresAt);
  if (Number.isNaN(expires)) {
    throw new Error(`uploadUrls' expiresAt ${set.expiresAt} isn't a time`);
  }
  if (expires <= now.getTime()) {
    throw new Error(
      `the upload URLs for ${set.slug} ${set.version} expired at ${set.expiresAt}: ask ops for new ones`,
    );
  }
  return set;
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
