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
 * `@swamp/video/stage`: put a finished, described take in Cloud Storage as a
 * new version for ops to publish, through upload URLs ops signed. The
 * polished video, and the captions, transcript, thumbnail and edit.txt when
 * there are any, go to `<slug>/<version>/`, then a `manifest.json` with the
 * title, description, chapters and each file's SHA-256 and size. Every URL
 * can only create its own object, so a version never changes once staged.
 * No Google or YouTube credentials are needed here: the URLs are the
 * permission, and they are never logged or recorded.
 *
 * @module
 */

import { z } from "zod";
import {
  readTakeData,
  requireTakeData,
  resolvePath,
  type VideoContext,
} from "./_lib/context.ts";
import { takeOf } from "./_lib/media.ts";
import { ObjectExistsError, uploadSigned } from "./_lib/gcs/signed_upload.ts";
import { swampBinary, swampJson } from "./_lib/swamp_cli.ts";
import { checkMetadata, THUMBNAIL_MAX_BYTES } from "./_lib/youtube/metadata.ts";
import {
  checkManifest,
  checkSlug,
  FILE_ROLES,
  type FileRole,
  MANIFEST,
  type Manifest,
  parseUploadUrls,
  sha256File,
  sha256Hex,
  STAGED_FILES,
  type StagedFile,
  versionPrefix,
  versionUri,
} from "./_lib/staged.ts";

const StageArgs = z.object({
  recordingPath: z.string(),
  uploadUrls: z.string().default("").meta({ sensitive: true }).describe(
    "The upload URL set ops signed, as JSON: ${{ vault.get(<local vault>, <key>) }}. The bare record or swamp data get --json output. Or pass fetchFrom",
  ),
  fetchFrom: z.string().default("").describe(
    "Read the URL set from ops itself instead, e.g. https://ops.swamp-club.com, with the stored login; it is held in memory only. Needs slug",
  ),
  signer: z.string().regex(
    /^[A-Za-z0-9][A-Za-z0-9._-]*$/,
    "must be a swamp instance name",
  ).default("marketing-youtube-signer").describe(
    "fetchFrom: the ops instance whose uploadUrls.<slug> holds the URL set",
  ),
  slug: z.string().default("").describe(
    "The slug the URLs are for, as a check ([a-z0-9-]). Empty: the URL set's. Required with fetchFrom",
  ),
  render: z.string().default("video-render").describe(
    "The @swamp/video/render instance with the take's video",
  ),
  describe: z.string().default("video-describe").describe(
    "The @swamp/video/describe instance with the take's title and description",
  ),
  edit: z.string().default("video-edit").describe(
    "The @swamp/video/edit instance whose edit.txt goes up with the video; empty: none",
  ),
  tags: z.array(z.string()).default([]),
  playlistId: z.string().default(""),
});

export const StagedSchema = z.object({
  slug: z.string(),
  recording: z.string(),
  take: z.string(),
  bucket: z.string(),
  version: z.string(),
  uri: z.string(),
  manifestSha256: z.string(),
  files: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      sha256: z.string(),
      bytes: z.number(),
    }),
  ),
  stagedAt: z.string(),
});

async function isFile(path: string): Promise<boolean> {
  try {
    return (await Deno.stat(path)).isFile;
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return false;
    throw e;
  }
}

const GlobalArgs = z.object({
  swamp: z.string().default("").describe(
    "fetchFrom: the swamp binary to call (empty: the one running this method)",
  ),
});

/**
 * The URL set, passed in or read from ops. Read from ops it is only ever in
 * this function's locals and the parsed result: never logged or recorded.
 */
async function uploadUrlsText(
  args: z.infer<typeof StageArgs>,
  ctx: VideoContext,
): Promise<string> {
  if ((args.uploadUrls !== "") === (args.fetchFrom !== "")) {
    throw new Error(
      "pass either uploadUrls or fetchFrom, not both or neither",
    );
  }
  if (args.uploadUrls) return args.uploadUrls;
  if (!args.slug) {
    throw new Error("fetchFrom needs slug: the URL set is read by slug");
  }
  const slug = checkSlug(args.slug);
  const g = GlobalArgs.parse(ctx.globalArgs);
  ctx.logger.info(`reading the upload URLs for ${slug} from ${args.fetchFrom}`);
  const record = await swampJson({
    swamp: swampBinary(g.swamp),
    server: args.fetchFrom,
    args: ["data", "get", args.signer, `uploadUrls.${slug}`],
    what: `reading ${args.signer} uploadUrls.${slug}`,
    signal: ctx.signal,
  });
  return JSON.stringify(record);
}

async function stage(args: z.infer<typeof StageArgs>, ctx: VideoContext) {
  const urls = parseUploadUrls(await uploadUrlsText(args, ctx));
  if (args.slug && checkSlug(args.slug) !== urls.slug) {
    throw new Error(
      `the upload URLs are for ${urls.slug}, not ${args.slug}: ask ops for URLs for ${args.slug}`,
    );
  }
  const slug = urls.slug;
  const take = takeOf(resolvePath(ctx, args.recordingPath));
  const video = await requireTakeData(
    ctx,
    args.render,
    "video",
    take,
    "render the take first (video-edit or video-recut)",
  );
  const described = await requireTakeData(
    ctx,
    args.describe,
    "youtube",
    take,
    "write its title and description first (video-describe)",
  );
  const title = String(described.title ?? "");
  const description = String(described.description ?? "");
  checkMetadata(title, description, args.tags, "", "");
  const included = described.chaptersIncluded !== false;
  const chapters = included
    ? ((described.chapters as { at: number; title: string }[] | undefined) ??
      []).map((c) => ({ at: c.at, title: c.title }))
    : [];

  const local: Partial<Record<FileRole, string>> = {};
  const polished = String(video.polished ?? "");
  if (!await isFile(polished)) {
    throw new Error(`${polished} is missing: render the take again`);
  }
  local.video = polished;
  const optional = async (role: FileRole, path: string, what: string) => {
    if (path && await isFile(path)) local[role] = path;
    else ctx.logger.warn(`no ${what} at ${path || "(none)"}: staging without`);
  };
  await optional("captions", String(video.srt ?? ""), "captions file");
  await optional(
    "transcript",
    `${take.workDir}/transcript.raw.json`,
    "transcript",
  );
  await optional("thumbnail", String(video.thumbnail ?? ""), "thumbnail");
  if (
    local.thumbnail &&
    (await Deno.stat(local.thumbnail)).size > THUMBNAIL_MAX_BYTES
  ) {
    throw new Error(
      `${local.thumbnail} is over YouTube's 2 MB thumbnail limit`,
    );
  }
  if (args.edit) {
    const editList = await readTakeData(ctx, args.edit, "editList", take);
    await optional(
      "edit",
      String(editList?.editFile ?? `${take.workDir}/edit.txt`),
      "edit.txt",
    );
  }

  const files: StagedFile[] = [];
  for (const role of FILE_ROLES) {
    const path = local[role];
    if (!path) continue;
    files.push({
      name: STAGED_FILES[role].name,
      role,
      sha256: await sha256File(path),
      bytes: (await Deno.stat(path)).size,
    });
  }
  const manifest: Manifest = {
    schemaVersion: 1,
    slug,
    version: urls.version,
    title,
    description,
    chapters,
    tags: args.tags,
    ...(args.playlistId ? { playlistId: args.playlistId } : {}),
    files,
    createdAt: new Date().toISOString(),
  };
  checkManifest(manifest);
  const raw = new TextEncoder().encode(
    JSON.stringify(manifest, null, 2) + "\n",
  );

  const prefix = versionPrefix(slug, urls.version);
  const uri = versionUri(urls.bucket, slug, urls.version);
  const target = (role: FileRole | "manifest") =>
    urls.files.find((f) => f.role === role)!;
  try {
    // The video first: if ops handed the same version out twice, the
    // second stage stops here, before writing anything else.
    for (const f of files) {
      const path = local[f.role]!;
      ctx.logger.info(
        `uploading ${path} to ${uri}${f.name} (${f.bytes} bytes)`,
      );
      await uploadSigned(
        target(f.role),
        { path },
        `${uri}${f.name}`,
        ctx.signal,
      );
    }
    await uploadSigned(
      target("manifest"),
      { bytes: raw },
      `${uri}${MANIFEST}`,
      ctx.signal,
    );
  } catch (e) {
    if (e instanceof ObjectExistsError) {
      throw new Error(
        `${e.object} already exists: version ${urls.version} was taken, by someone else's stage or by an earlier run of this one that stopped part-way. URLs can only create, so ask ops for new upload URLs`,
      );
    }
    throw e;
  }
  const handle = await ctx.writeResource("staged", slug, {
    slug,
    recording: take.recording,
    take: take.name,
    bucket: urls.bucket,
    version: urls.version,
    uri,
    manifestSha256: sha256Hex(raw),
    files,
    stagedAt: manifest.createdAt,
  });
  ctx.logger.info(
    `staged ${slug} ${urls.version} at gs://${urls.bucket}/${prefix}`,
  );
  return { dataHandles: [handle] };
}

export const model = {
  type: "@swamp/video/stage",
  version: "2026.12.03.2",
  globalArguments: GlobalArgs,
  upgrades: [
    {
      toVersion: "2026.12.03.2",
      description:
        "Stage through ops' signed upload URLs: the Google credentials and endpoint go",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { gcsCredentialsJson: _c, gcsEndpoint: _e, ...rest } = old;
        return rest;
      },
    },
  ],
  resources: {
    staged: {
      description: "The latest version staged for a slug, and where it is",
      schema: StagedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
  },
  methods: {
    stage: {
      description:
        "Upload a described take through ops' signed upload URLs as a new, immutable version (video, captions, transcript, thumbnail, edit.txt, then manifest.json)",
      arguments: StageArgs,
      execute: stage,
    },
  },
};
