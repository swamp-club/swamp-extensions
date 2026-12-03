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
 * new version for ops to publish. The polished video, captions and
 * thumbnail go to `videos/<slug>/<version>/`, then a `manifest.json` with
 * the title, description, chapters and each file's SHA-256. Every object is
 * created only if it doesn't exist, so a version never changes once staged.
 * No YouTube credentials are needed here.
 *
 * @module
 */

import { z } from "zod";
import {
  requireTakeData,
  resolvePath,
  type VideoContext,
} from "./_lib/context.ts";
import { takeOf } from "./_lib/media.ts";
import { GcsAlreadyExistsError, GcsClient } from "./_lib/gcs/client.ts";
import { checkMetadata, THUMBNAIL_MAX_BYTES } from "./_lib/youtube/metadata.ts";
import {
  checkSlug,
  type FileRole,
  MANIFEST,
  type Manifest,
  nextVersion,
  sha256File,
  sha256Hex,
  slugFromTake,
  type StagedFile,
  versionPrefix,
  versionsIn,
  versionUri,
} from "./_lib/staged.ts";

const GlobalArgs = z.object({
  gcsCredentialsJson: z.string().optional().meta({ sensitive: true })
    .describe(
      "A service-account key or authorized_user JSON: ${{ vault.get(<vault>, <key>) }}. Empty: Application Default Credentials (gcloud auth application-default login)",
    ),
  gcsEndpoint: z.string().optional().describe(
    "For testing against a fake only: https, or http on 127.0.0.1/localhost",
  ),
});

const StageArgs = z.object({
  recordingPath: z.string(),
  bucket: z.string().min(1).describe("The Cloud Storage bucket to stage in"),
  slug: z.string().default("").describe(
    "Ties every version to one YouTube video ([a-z0-9-]). Empty: the take name",
  ),
  render: z.string().default("video-render").describe(
    "The @swamp/video/render instance with the take's video",
  ),
  describe: z.string().default("video-describe").describe(
    "The @swamp/video/describe instance with the take's title and description",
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

/** How many times a stage moves on when another took its version. */
const MAX_ATTEMPTS = 5;

const NAMES: Record<FileRole, { name: string; type: string }> = {
  video: { name: "video.mp4", type: "video/mp4" },
  captions: { name: "captions.srt", type: "application/x-subrip" },
  thumbnail: { name: "thumbnail.jpg", type: "image/jpeg" },
};

async function isFile(path: string): Promise<boolean> {
  try {
    return (await Deno.stat(path)).isFile;
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return false;
    throw e;
  }
}

async function stage(args: z.infer<typeof StageArgs>, ctx: VideoContext) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const take = takeOf(resolvePath(ctx, args.recordingPath));
  const slug = checkSlug(args.slug || slugFromTake(take.name));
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
  const srt = String(video.srt ?? "");
  if (srt && await isFile(srt)) local.captions = srt;
  else ctx.logger.warn(`no captions file at ${srt}: staging without captions`);
  const thumb = String(video.thumbnail ?? "");
  if (thumb && await isFile(thumb)) {
    if ((await Deno.stat(thumb)).size > THUMBNAIL_MAX_BYTES) {
      throw new Error(`${thumb} is over YouTube's 2 MB thumbnail limit`);
    }
    local.thumbnail = thumb;
  } else ctx.logger.warn(`no thumbnail at ${thumb}: staging without one`);

  const files: StagedFile[] = [];
  for (const role of ["video", "captions", "thumbnail"] as const) {
    const path = local[role];
    if (!path) continue;
    files.push({
      name: NAMES[role].name,
      role,
      sha256: await sha256File(path),
      bytes: (await Deno.stat(path)).size,
    });
  }

  const gcs = new GcsClient({
    credentialsJson: g.gcsCredentialsJson || undefined,
    endpoint: g.gcsEndpoint,
    signal: ctx.signal,
  });
  for (let attempt = 1;; attempt++) {
    const existing = versionsIn(
      await gcs.listPrefixes(args.bucket, `videos/${slug}/`),
      slug,
    );
    const version = nextVersion(existing);
    const prefix = versionPrefix(slug, version);
    const uri = versionUri(args.bucket, slug, version);
    try {
      // The video first: a stage racing for the same version loses here,
      // before writing anything else.
      for (const f of files) {
        const path = local[f.role]!;
        if (f.role === "video") {
          ctx.logger.info(
            `uploading ${path} to ${uri}${f.name} (${f.bytes} bytes)`,
          );
          await gcs.createFromFile(
            args.bucket,
            prefix + f.name,
            path,
            NAMES[f.role].type,
          );
        } else {
          await gcs.createFromBytes(
            args.bucket,
            prefix + f.name,
            await Deno.readFile(path),
            NAMES[f.role].type,
          );
        }
      }
    } catch (e) {
      if (
        e instanceof GcsAlreadyExistsError &&
        e.object === `${args.bucket}/${prefix}${NAMES.video.name}` &&
        attempt < MAX_ATTEMPTS
      ) {
        ctx.logger.info(
          `${version} was taken by another stage: trying the next`,
        );
        continue;
      }
      throw e;
    }
    const manifest: Manifest = {
      schemaVersion: 1,
      slug,
      version,
      title,
      description,
      chapters,
      tags: args.tags,
      ...(args.playlistId ? { playlistId: args.playlistId } : {}),
      files,
      createdAt: new Date().toISOString(),
    };
    const raw = new TextEncoder().encode(
      JSON.stringify(manifest, null, 2) + "\n",
    );
    await gcs.createFromBytes(
      args.bucket,
      prefix + MANIFEST,
      raw,
      "application/json",
    );
    const handle = await ctx.writeResource("staged", slug, {
      slug,
      recording: take.recording,
      take: take.name,
      bucket: args.bucket,
      version,
      uri,
      manifestSha256: sha256Hex(raw),
      files,
      stagedAt: manifest.createdAt,
    });
    ctx.logger.info(`staged ${slug} ${version} at ${uri}`);
    return { dataHandles: [handle] };
  }
}

export const model = {
  type: "@swamp/video/stage",
  version: "2026.12.03.1",
  globalArguments: GlobalArgs,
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
        "Upload a described take to Cloud Storage as a new, immutable version (video, captions, thumbnail, manifest.json last)",
      arguments: StageArgs,
      execute: stage,
    },
  },
};
