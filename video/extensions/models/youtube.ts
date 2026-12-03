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
 * `@swamp/video/youtube`: publish a finished take to YouTube. `authorize`
 * gets a refresh token once (OAuth with a loopback redirect, kept in the
 * vault); `upload` sends render's video, captions and thumbnail with
 * describe's title and description.
 *
 * Every upload goes up private. Captions, thumbnail and playlist come next,
 * and only then does a last update set the privacy asked for, so a failure
 * part-way never leaves a public video with pieces missing. A re-run finds
 * the video by its stored id and changes only what changed.
 *
 * @module
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import {
  checkSameRecording,
  requireTakeData,
  resolvePath,
  type VideoContext,
} from "./_lib/context.ts";
import { takeOf } from "./_lib/media.ts";
import { GcsClient } from "./_lib/gcs/client.ts";
import {
  checkSlug,
  checkVersion,
  fileFor,
  sha256File,
  verifyStaged,
  versionUri,
} from "./_lib/staged.ts";
import {
  SessionExpiredError,
  type VideoResource,
  type VideoSnippet,
  type VideoStatus,
  YoutubeApiError,
  YoutubeClient,
} from "./_lib/youtube/client.ts";
import {
  codeFromRedirect,
  consentUrl,
  type Endpoints,
  exchangeCode,
  loopbackRedirectUri,
  newPkce,
  type OAuthClient,
  refreshAccessToken,
  resolveEndpoints,
  waitForRedirect,
} from "./_lib/youtube/oauth.ts";
import { checkMetadata, THUMBNAIL_MAX_BYTES } from "./_lib/youtube/metadata.ts";

export { checkMetadata };

const GlobalArgs = z.object({
  clientId: z.string().min(1).describe(
    "OAuth client id of a Desktop app client in a Google Cloud project with the YouTube Data API v3 enabled",
  ),
  clientSecret: z.string().min(1).meta({ sensitive: true }).describe(
    "That client's secret: ${{ vault.get(<vault>, <key>) }}, never a literal",
  ),
  gcsCredentialsJson: z.string().optional().meta({ sensitive: true })
    .describe(
      "For verify_staged and publish_staged: a service-account key or authorized_user JSON, ${{ vault.get(<vault>, <key>) }}. Empty: Application Default Credentials",
    ),
  gcsEndpoint: z.string().optional().describe(
    "For testing against a fake only: https, or http on 127.0.0.1/localhost",
  ),
  endpoints: z.object({
    auth: z.string(),
    token: z.string(),
    api: z.string(),
    upload: z.string(),
  }).partial().optional().describe(
    "For testing against a stub only: https, or http on 127.0.0.1/localhost",
  ),
});

type Globals = z.infer<typeof GlobalArgs>;

/** Resource names: take names are [a-z0-9_-], so a dot never collides. */
const CREDENTIALS = "oauth.credentials";
const PENDING = "oauth.pending";
const sessionName = (take: string) => `${take}.session`;

export const CredentialsSchema = z.object({
  refreshToken: z.string().meta({ sensitive: true }),
  scope: z.string(),
  channelId: z.string(),
  channelTitle: z.string(),
  authorizedAt: z.string(),
});

export const PendingAuthSchema = z.object({
  verifier: z.string().meta({ sensitive: true }),
  state: z.string(),
  redirectUri: z.string(),
  startedAt: z.string(),
});

export const UploadSessionSchema = z.object({
  /** A resumable session URL: anyone holding it can upload, so it's vaulted. */
  url: z.string().meta({ sensitive: true }),
  take: z.string(),
  videoSha256: z.string(),
  size: z.number(),
  startedAt: z.string(),
});

export const UploadSchema = z.object({
  recording: z.string(),
  take: z.string(),
  videoId: z.string(),
  url: z.string(),
  channelId: z.string(),
  privacyStatus: z.string(),
  publishAt: z.string().optional(),
  uploadStatus: z.string().optional(),
  captionId: z.string().optional(),
  thumbnail: z.enum(["set", "skipped", "none"]),
  thumbnailNote: z.string().optional(),
  playlistId: z.string().optional(),
  playlistItemId: z.string().optional(),
  /** What was last sent, so a re-run sends only what changed. */
  sha256: z.object({
    video: z.string(),
    captions: z.string().optional(),
    thumbnail: z.string().optional(),
    metadata: z.string().optional(),
  }),
  /** The session this video came from, so it is never resumed again. */
  session: z.string().optional(),
  /** A video this one replaced (a new cut), and whether it's hidden yet. */
  previousVideoId: z.string().optional(),
  previousHidden: z.boolean().optional(),
  /** The replaced video's privacy and schedule, kept until it's hidden. */
  inheritPrivacy: z.string().optional(),
  inheritPublishAt: z.string().optional(),
  /** Staged versions only. */
  slug: z.string().optional(),
  version: z.string().optional(),
  manifestSha256: z.string().optional(),
  uploadedAt: z.string(),
  updatedAt: z.string(),
});

type Upload = z.infer<typeof UploadSchema>;

/** What publish_staged records per slug: published.<slug>. */
export const PublishedSchema = UploadSchema.extend({
  slug: z.string(),
  version: z.string(),
  manifestSha256: z.string(),
  videoSha256: z.string(),
});

export const VERIFY_ACTIONS = ["first-upload", "update", "new-cut"] as const;

/** What verify_staged records per slug: verified.<slug>. */
export const VerifiedSchema = z.object({
  slug: z.string(),
  bucket: z.string(),
  version: z.string(),
  uri: z.string(),
  manifestSha256: z.string(),
  /** What publish_staged would do with this version now. */
  action: z.enum(VERIFY_ACTIONS),
  previousVideoId: z.string().optional(),
  title: z.string(),
  videoSha256: z.string(),
  verifiedAt: z.string(),
});

const AuthorizeArgs = z.object({
  port: z.number().int().min(0).max(65535).default(8391).describe(
    "Loopback port for Google's redirect (over ssh: ssh -L <port>:127.0.0.1:<port>)",
  ),
  timeoutSeconds: z.number().positive().default(300),
  listen: z.boolean().default(true).describe(
    "false: log the consent URL and stop; finish with redirectUrl",
  ),
  redirectUrl: z.string().optional().describe(
    "The address the browser was sent to after consent (it may fail to load): finishes a listen=false authorize",
  ),
});

const PRIVACY = ["private", "unlisted", "public"] as const;

const UploadArgs = z.object({
  recordingPath: z.string(),
  render: z.string().default("video-render").describe(
    "The @swamp/video/render instance with the take's video",
  ),
  describe: z.string().default("video-describe").describe(
    "The @swamp/video/describe instance with the take's title and description",
  ),
  privacyStatus: z.enum(["", ...PRIVACY]).default("").describe(
    "Empty: a new upload is private, a re-run keeps the video's current privacy",
  ),
  publishAt: z.string().default("").describe(
    "ISO 8601 time to go public; needs a private video (YouTube's rule). Empty: a re-run keeps any schedule",
  ),
  playlistId: z.string().default(""),
  tags: z.array(z.string()).default([]).describe(
    "Empty: a new upload has none, a re-run keeps the video's tags",
  ),
  categoryId: z.string().default("").describe(
    "YouTube category id. Empty: 28 (Science & Technology) for a new upload, the video's own on a re-run",
  ),
  madeForKids: z.boolean().default(false),
  captionsLanguage: z.string().default("en"),
  captionsName: z.string().default(""),
  newUpload: z.boolean().default(false).describe(
    "Upload a new video when the rendered file changed (YouTube can't replace a video's file); the old video is then made private",
  ),
});

type UploadInput = z.infer<typeof UploadArgs>;

/** How a video is published, whatever it came from. */
type PublishOptions = Omit<
  UploadInput,
  "recordingPath" | "render" | "describe"
>;

const StagedArgs = z.object({
  bucket: z.string().min(1),
  slug: z.string(),
  version: z.string(),
});

const PublishStagedArgs = StagedArgs.extend({
  privacyStatus: z.enum(["", ...PRIVACY]).default("").describe(
    "Empty: a new upload is private, an update keeps the video's current privacy",
  ),
  publishAt: z.string().default("").describe(
    "ISO 8601 time to go public; needs a private video. Empty: an update keeps any schedule",
  ),
  categoryId: z.string().default(""),
  madeForKids: z.boolean().default(false),
  captionsLanguage: z.string().default("en"),
  captionsName: z.string().default(""),
  expectManifestSha256: z.string().default("").describe(
    "The manifestSha256 verify_staged recorded: refuse to publish anything else (what was approved is what goes up)",
  ),
  workDir: z.string().default("").describe(
    "Where the temporary copy of the version goes (it's removed afterwards). Empty: the system temp directory",
  ),
});

function sha256Text(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

async function exists(path: string): Promise<boolean> {
  try {
    return (await Deno.stat(path)).isFile;
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return false;
    throw e;
  }
}

function client(g: Globals): { endpoints: Endpoints; oauth: OAuthClient } {
  return {
    endpoints: resolveEndpoints(g.endpoints),
    oauth: { clientId: g.clientId, clientSecret: g.clientSecret },
  };
}

/** The writable parts of a fetched video, with ours laid over them. */
export function mergeVideo(
  current: VideoResource,
  snippet: VideoSnippet,
  status: VideoStatus,
): VideoResource {
  const keep = <T extends Record<string, unknown>>(
    from: T | undefined,
    keys: string[],
  ) => {
    const out: Record<string, unknown> = {};
    for (const k of keys) if (from?.[k] !== undefined) out[k] = from[k];
    return out;
  };
  const s = {
    ...keep(current.snippet, [
      "title",
      "description",
      "tags",
      "categoryId",
      "defaultLanguage",
      "defaultAudioLanguage",
    ]),
    ...snippet,
  };
  const st: Record<string, unknown> = {
    ...keep(current.status, [
      "privacyStatus",
      "embeddable",
      "license",
      "publicStatsViewable",
      "selfDeclaredMadeForKids",
      "containsSyntheticMedia",
    ]),
    ...status,
  };
  if (st.publishAt === undefined) delete st.publishAt;
  return { id: current.id, snippet: s, status: st };
}

async function authorize(
  args: z.infer<typeof AuthorizeArgs>,
  ctx: VideoContext,
) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const { endpoints, oauth } = client(g);
  let code: string, verifier: string, redirectUri: string;
  if (args.redirectUrl) {
    const pending = await ctx.readResource(PENDING);
    if (!pending) {
      throw new Error(
        "no authorization is waiting for a redirect URL: run authorize with listen=false first",
      );
    }
    const p = PendingAuthSchema.parse(pending);
    code = codeFromRedirect(args.redirectUrl, p.state);
    verifier = p.verifier;
    redirectUri = p.redirectUri;
  } else {
    const pkce = await newPkce();
    if (!args.listen) {
      redirectUri = loopbackRedirectUri(args.port);
      const handle = await ctx.writeResource("pendingAuth", PENDING, {
        verifier: pkce.verifier,
        state: pkce.state,
        redirectUri,
        startedAt: new Date().toISOString(),
      });
      ctx.logger.info(
        `open this URL, consent, then copy the address the browser ends up on ` +
          `(it may fail to load) and run authorize with redirectUrl=<that address>: ` +
          consentUrl(endpoints, oauth.clientId, redirectUri, pkce),
      );
      return { dataHandles: [handle] };
    }
    const got = await waitForRedirect({
      port: args.port,
      state: pkce.state,
      timeoutMs: args.timeoutSeconds * 1000,
      signal: ctx.signal,
      onListening: (uri) =>
        ctx.logger.info(
          `open this URL in a browser and consent (waiting on ${uri}): ` +
            consentUrl(endpoints, oauth.clientId, uri, pkce),
        ),
    });
    code = got.code;
    verifier = pkce.verifier;
    redirectUri = got.redirectUri;
  }
  const tokens = await exchangeCode(
    endpoints,
    oauth,
    code,
    verifier,
    redirectUri,
    ctx.signal,
  );
  const channel = await new YoutubeClient(
    endpoints,
    tokens.accessToken,
    ctx.signal,
  ).myChannel();
  if (!channel) {
    throw new Error(
      "this Google account has no YouTube channel: create one, or authorize with the account that owns it",
    );
  }
  const handle = await ctx.writeResource("credentials", CREDENTIALS, {
    refreshToken: tokens.refreshToken,
    scope: tokens.scope,
    channelId: channel.id,
    channelTitle: channel.title,
    authorizedAt: new Date().toISOString(),
  });
  ctx.logger.info(`authorized for channel ${channel.title} (${channel.id})`);
  return { dataHandles: [handle] };
}

interface Pieces {
  video: string;
  srt?: string;
  thumbnail?: string;
}

/** What one publish works from, wherever it came from. */
interface Source {
  /** The resource the state is kept under: the take, or published.<slug>. */
  stateName: string;
  spec: "upload" | "published";
  /** Recorded on the state: recording and take (and slug/version if staged). */
  base: Pick<
    Upload,
    "recording" | "take" | "slug" | "version" | "manifestSha256"
  >;
  title: string;
  description: string;
  pieces: Pieces;
  prev?: Upload;
}

const publishedName = (slug: string) => `published.${slug}`;
const verifiedName = (slug: string) => `verified.${slug}`;

/** Make a replaced video private (never deleted), and note it's done. */
async function hidePrevious(
  yt: YoutubeClient,
  state: Upload,
  ctx: VideoContext,
): Promise<void> {
  const id = state.previousVideoId;
  if (!id || state.previousHidden) return;
  const old = await yt.getVideo(id);
  if (!old) {
    ctx.logger.warn(
      `the replaced video ${id} is no longer on YouTube: nothing to hide`,
    );
  } else if (old.status?.privacyStatus !== "private" || old.status?.publishAt) {
    await yt.updateVideo(mergeVideo(old, {}, { privacyStatus: "private" }));
    ctx.logger.info(`made the replaced video https://youtu.be/${id} private`);
  }
  state.previousHidden = true;
}

/**
 * Upload or update one video: private first, then captions, thumbnail,
 * playlist, privacy last, then hide any video this one replaced.
 */
async function publish(
  ctx: VideoContext,
  g: Globals,
  src: Source,
  args: PublishOptions,
) {
  const { endpoints, oauth } = client(g);
  const { title, description, pieces, prev } = src;
  // A schedule that already went by is fine on a re-run that repeats it.
  const sameSchedule = !!prev?.publishAt && !!args.publishAt &&
    new Date(prev.publishAt).getTime() === new Date(args.publishAt).getTime();
  checkMetadata(
    title,
    description,
    args.tags,
    args.privacyStatus,
    args.publishAt,
    { allowPast: sameSchedule },
  );
  const creds = await ctx.readResource(CREDENTIALS);
  if (!creds) throw new Error("not authorized: run the authorize method first");
  const { refreshToken, channelId } = CredentialsSchema.parse(creds);

  const hashes = {
    video: await sha256File(pieces.video),
    captions: pieces.srt ? await sha256File(pieces.srt) : undefined,
    thumbnail: pieces.thumbnail
      ? await sha256File(pieces.thumbnail)
      : undefined,
    metadata: sha256Text(JSON.stringify([
      title,
      description,
      args.tags,
      args.categoryId,
      args.madeForKids,
      args.privacyStatus,
      args.publishAt,
    ])),
  };

  const connect = async () =>
    new YoutubeClient(
      endpoints,
      await refreshAccessToken(endpoints, oauth, refreshToken, ctx.signal),
      ctx.signal,
    );
  let yt = await connect();

  let existing = prev ? await yt.getVideo(prev.videoId) : undefined;
  if (prev && !existing) {
    ctx.logger.warn(
      `video ${prev.videoId} is no longer on YouTube: uploading it again`,
    );
  }
  if (existing && prev && prev.sha256.video !== hashes.video) {
    if (!args.newUpload) {
      throw new Error(
        `the rendered video changed since ${prev.url} was uploaded, and YouTube ` +
          "can't replace a video's file: run with newUpload=true to upload a " +
          "new video (the old one is then made private)",
      );
    }
  }
  const rendered = !!prev && prev.sha256.video !== hashes.video;
  if (existing && args.newUpload && !rendered) {
    ctx.logger.info("the video hasn't changed: newUpload ignored");
  }
  let replaced: string | undefined;
  /** A new cut takes the old video's privacy unless one is given. */
  let inherited: VideoStatus | undefined;
  if (existing && prev && args.newUpload && rendered) {
    ctx.logger.info(
      `uploading a new video; the old one, ${prev.url}, is made private once the new one is up`,
    );
    replaced = prev.videoId;
    if (!args.privacyStatus && !args.publishAt) inherited = existing.status;
    existing = undefined;
  } else if (
    !args.privacyStatus && !args.publishAt && prev?.previousVideoId &&
    !prev.previousHidden && prev.inheritPrivacy
  ) {
    // A new cut that failed part-way: finish it with the privacy it was to take.
    inherited = {
      privacyStatus: prev.inheritPrivacy,
      publishAt: prev.inheritPublishAt,
    };
  }
  // ...and a schedule it still had to come.
  const inheritedAt = inherited?.publishAt &&
      new Date(inherited.publishAt).getTime() > Date.now()
    ? inherited.publishAt
    : undefined;
  const publishAt = args.publishAt || inheritedAt || "";
  // A schedule still to come needs a private video; one that already went
  // by has run, so the video keeps what it has now.
  const scheduled = !!publishAt &&
    new Date(publishAt).getTime() > Date.now();
  const privacyNow = existing?.status?.privacyStatus;
  if (
    scheduled && !args.privacyStatus && privacyNow && privacyNow !== "private"
  ) {
    throw new Error(
      `publishAt needs a private video, and ${prev!.url} is ${privacyNow}: ` +
        "pass privacyStatus=private to schedule it again",
    );
  }

  // Tags and category only when given: a re-run keeps the video's own.
  const snippet: VideoSnippet = { title, description };
  if (args.tags.length) snippet.tags = args.tags;
  if (args.categoryId) snippet.categoryId = args.categoryId;
  const now = () => new Date().toISOString();
  const handles: unknown[] = [];
  let state: Upload;
  let current: VideoResource;
  const fresh = !existing;

  if (!existing) {
    // Upload private whatever was asked: privacy is set last.
    const privateVideo = {
      snippet: { ...snippet, categoryId: args.categoryId || "28" },
      status: {
        privacyStatus: "private",
        selfDeclaredMadeForKids: args.madeForKids,
      },
    };
    const { size } = await Deno.stat(pieces.video);
    if (size === 0) throw new Error(`${pieces.video} is empty`);
    const stored = await ctx.readResource(sessionName(src.stateName));
    const saved = stored ? UploadSessionSchema.parse(stored) : undefined;
    let session: string | undefined;
    let sessionStarted: string | undefined;
    if (
      saved && saved.videoSha256 === hashes.video && saved.size === size &&
      saved.startedAt !== prev?.session
    ) {
      session = saved.url;
      sessionStarted = saved.startedAt;
      ctx.logger.info("resuming the earlier upload");
    }
    let uploaded: VideoResource | undefined;
    if (session) {
      try {
        uploaded = await yt.uploadFile(session, pieces.video, size);
      } catch (e) {
        if (!(e instanceof SessionExpiredError)) throw e;
        ctx.logger.info("the earlier upload session expired: starting again");
      }
    }
    if (!uploaded) {
      session = await yt.startUpload(privateVideo, size, "video/mp4");
      sessionStarted = now();
      // Saved before the first byte, so an interrupted run resumes.
      handles.push(
        await ctx.writeResource("uploadSession", sessionName(src.stateName), {
          url: session,
          take: src.base.take,
          videoSha256: hashes.video,
          size,
          startedAt: sessionStarted,
        }),
      );
      ctx.logger.info(`uploading ${pieces.video} (${size} bytes)`);
      uploaded = await yt.uploadFile(session, pieces.video, size);
    }
    current = uploaded;
    // An access token lasts about an hour, which a long upload can outlast.
    yt = await connect();
    // A video replaced earlier and not hidden yet stays owed.
    const owed = !replaced && prev?.previousVideoId && !prev.previousHidden
      ? prev.previousVideoId
      : undefined;
    state = {
      ...src.base,
      videoId: uploaded.id,
      url: `https://youtu.be/${uploaded.id}`,
      channelId,
      privacyStatus: "private",
      uploadStatus: uploaded.status?.uploadStatus,
      thumbnail: "none",
      sha256: { video: hashes.video },
      session: sessionStarted,
      ...(replaced ?? owed
        ? { previousVideoId: replaced ?? owed, previousHidden: false }
        : {}),
      ...(inherited?.privacyStatus
        ? {
          inheritPrivacy: inherited.privacyStatus,
          ...(inheritedAt ? { inheritPublishAt: inheritedAt } : {}),
        }
        : {}),
      uploadedAt: now(),
      updatedAt: now(),
    };
    ctx.logger.info(`uploaded ${state.url} (private)`);
  } else {
    current = existing;
    state = { ...prev!, ...src.base, updatedAt: now() };
  }

  // From here a failure still records what's done, then fails: the video is
  // private (or as it was) and a re-run finishes the missing pieces.
  try {
    if (pieces.srt && (fresh || state.sha256.captions !== hashes.captions)) {
      const bytes = await Deno.readFile(pieces.srt);
      let id: string | undefined;
      if (state.captionId && !fresh) {
        try {
          id = await yt.updateCaption(state.captionId, bytes);
        } catch (e) {
          if (!(e instanceof YoutubeApiError && e.status === 404)) throw e;
        }
      }
      id ??= await yt.insertCaption(
        state.videoId,
        args.captionsLanguage,
        args.captionsName,
        bytes,
      );
      state.captionId = id;
      state.sha256.captions = hashes.captions;
      ctx.logger.info("captions sent");
    }
    if (
      pieces.thumbnail &&
      (fresh || state.sha256.thumbnail !== hashes.thumbnail ||
        state.thumbnail !== "set")
    ) {
      try {
        await yt.setThumbnail(
          state.videoId,
          await Deno.readFile(pieces.thumbnail),
        );
        state.thumbnail = "set";
        state.thumbnailNote = undefined;
        state.sha256.thumbnail = hashes.thumbnail;
        ctx.logger.info("thumbnail set");
      } catch (e) {
        // An unverified channel can't set custom thumbnails; anything else
        // (quota, auth) is a real failure.
        if (
          !(e instanceof YoutubeApiError && e.status === 403 &&
            e.reason === "forbidden" && /thumbnail/i.test(e.detail ?? ""))
        ) throw e;
        state.thumbnail = "skipped";
        state.thumbnailNote =
          "custom thumbnails need a verified channel (youtube.com/verify)";
        ctx.logger.warn(
          `thumbnail skipped: ${state.thumbnailNote}; re-run after verifying`,
        );
      }
    }
    if (args.playlistId && (fresh || state.playlistId !== args.playlistId)) {
      state.playlistItemId = await yt.insertPlaylistItem(
        args.playlistId,
        state.videoId,
      );
      state.playlistId = args.playlistId;
      ctx.logger.info(`added to playlist ${args.playlistId}`);
    }
    // Empty privacy and schedule keep what the video has now.
    const keep = inherited?.privacyStatus ??
      (fresh ? "private" : current.status?.privacyStatus ?? "private");
    const privacy = publishAt && !scheduled ? keep : args.privacyStatus || keep;
    const finalStatus: VideoStatus = {
      privacyStatus: privacy,
      selfDeclaredMadeForKids: args.madeForKids,
      publishAt: scheduled
        ? new Date(publishAt).toISOString()
        : !publishAt && privacy === "private" && !fresh
        ? current.status?.publishAt
        : undefined,
    };
    const unchangedPrivate = fresh && privacy === "private" && !publishAt;
    if (unchangedPrivate) {
      state.sha256.metadata = hashes.metadata;
    } else if (state.sha256.metadata !== hashes.metadata) {
      const updated = await yt.updateVideo(
        mergeVideo(current, snippet, finalStatus),
      );
      state.privacyStatus = updated.status?.privacyStatus ?? privacy;
      state.publishAt = updated.status?.publishAt ?? finalStatus.publishAt;
      state.sha256.metadata = hashes.metadata;
      ctx.logger.info(
        `${state.url} is ${state.privacyStatus}` +
          (state.publishAt ? `, going public at ${state.publishAt}` : ""),
      );
    }
    // Only once the new video is complete does the old one go.
    await hidePrevious(yt, state, ctx);
  } finally {
    state.updatedAt = now();
    handles.push(
      await ctx.writeResource(
        src.spec,
        src.stateName,
        src.spec === "published"
          ? { ...state, videoSha256: state.sha256.video }
          : state,
      ),
    );
  }
  ctx.logger.info(`done: ${state.url}`);
  return { dataHandles: handles };
}

async function upload(args: UploadInput, ctx: VideoContext) {
  const g = GlobalArgs.parse(ctx.globalArgs);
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
  const prevRaw = await ctx.readResource(take.name);
  if (prevRaw) checkSameRecording(prevRaw, take, "this youtube instance");
  const prev = prevRaw ? UploadSchema.parse(prevRaw) : undefined;
  const chapters = (described.chapters as unknown[] | undefined) ?? [];
  if (described.chaptersIncluded === false && chapters.length) {
    ctx.logger.warn(
      "the description has no chapters: video-describe left them out because they don't meet YouTube's rules (first at 0:00, three or more, each 10s+)",
    );
  }
  const pieces: Pieces = { video: String(video.polished) };
  if (!await exists(pieces.video)) {
    throw new Error(`${pieces.video} is missing: render the take again`);
  }
  const srt = String(video.srt ?? "");
  if (srt && await exists(srt)) {
    pieces.srt = srt;
  } else {
    ctx.logger.warn(`no captions file at ${srt}: uploading without captions`);
  }
  const thumb = String(video.thumbnail ?? "");
  if (thumb && await exists(thumb)) {
    const { size } = await Deno.stat(thumb);
    if (size > THUMBNAIL_MAX_BYTES) {
      throw new Error(`${thumb} is over YouTube's 2 MB thumbnail limit`);
    }
    pieces.thumbnail = thumb;
  } else ctx.logger.warn(`no thumbnail at ${thumb}: uploading without one`);
  const { recordingPath: _r, render: _rd, describe: _d, ...opts } = args;
  return await publish(ctx, g, {
    stateName: take.name,
    spec: "upload",
    base: { recording: take.recording, take: take.name },
    title,
    description,
    pieces,
    prev,
  }, opts);
}

function gcsFor(g: Globals, ctx: VideoContext): GcsClient {
  return new GcsClient({
    credentialsJson: g.gcsCredentialsJson || undefined,
    endpoint: g.gcsEndpoint,
    signal: ctx.signal,
  });
}

/** Whether YYYY.MM.DD.N version a comes before b. */
function olderVersion(a: string, b: string): boolean {
  const parts = (v: string) => v.split(".").map(Number);
  const [pa, pb] = [parts(a), parts(b)];
  for (let i = 0; i < 4; i++) {
    if (pa[i] !== pb[i]) return pa[i] < pb[i];
  }
  return false;
}

async function previousPublish(
  ctx: VideoContext,
  slug: string,
): Promise<Upload | undefined> {
  const raw = await ctx.readResource(publishedName(slug));
  return raw ? UploadSchema.parse(raw) : undefined;
}

async function verifyStagedMethod(
  args: z.infer<typeof StagedArgs>,
  ctx: VideoContext,
) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const slug = checkSlug(args.slug);
  const version = checkVersion(args.version);
  const { manifest, manifestSha256 } = await verifyStaged(
    gcsFor(g, ctx),
    args.bucket,
    slug,
    version,
  );
  checkMetadata(manifest.title, manifest.description, manifest.tags, "", "");
  const videoSha256 = fileFor(manifest, "video")!.sha256;
  const prev = await previousPublish(ctx, slug);
  if (prev?.version && olderVersion(version, prev.version)) {
    ctx.logger.warn(
      `${version} is older than ${prev.version}, the version last published for ${slug}`,
    );
  }
  const action = !prev
    ? "first-upload"
    : prev.sha256.video === videoSha256
    ? "update"
    : "new-cut";
  const uri = versionUri(args.bucket, slug, version);
  const handle = await ctx.writeResource("verified", verifiedName(slug), {
    slug,
    bucket: args.bucket,
    version,
    uri,
    manifestSha256,
    action,
    ...(prev ? { previousVideoId: prev.videoId } : {}),
    title: manifest.title,
    videoSha256,
    verifiedAt: new Date().toISOString(),
  });
  ctx.logger.info(
    `${uri} checks out (${manifest.files.length} files): ` +
      (action === "first-upload"
        ? "publishing uploads a new video"
        : action === "update"
        ? `publishing updates ${prev!.url}`
        : `a new cut: publishing uploads a new video (${
          prev!.privacyStatus
        } like the old one, unless privacyStatus says otherwise) and makes ${
          prev!.url
        } private`),
  );
  return { dataHandles: [handle] };
}

async function publishStaged(
  args: z.infer<typeof PublishStagedArgs>,
  ctx: VideoContext,
) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const slug = checkSlug(args.slug);
  const version = checkVersion(args.version);
  const dir = await Deno.makeTempDir({
    dir: args.workDir || undefined,
    prefix: `swamp-video-${slug}-`,
  });
  try {
    const { manifest, manifestSha256, paths } = await verifyStaged(
      gcsFor(g, ctx),
      args.bucket,
      slug,
      version,
      dir,
    );
    if (
      args.expectManifestSha256 && args.expectManifestSha256 !== manifestSha256
    ) {
      throw new Error(
        `${
          versionUri(args.bucket, slug, version)
        } isn't the version that was approved: its manifest SHA-256 is ${manifestSha256}, not ${args.expectManifestSha256}`,
      );
    }
    const prev = await previousPublish(ctx, slug);
    if (prev?.version && olderVersion(version, prev.version)) {
      ctx.logger.warn(
        `publishing ${version}, older than ${prev.version}, the version last published for ${slug}`,
      );
    }
    const videoSha256 = fileFor(manifest, "video")!.sha256;
    return await publish(ctx, g, {
      stateName: publishedName(slug),
      spec: "published",
      base: {
        recording: versionUri(args.bucket, slug, version),
        take: slug,
        slug,
        version,
        manifestSha256,
      },
      title: manifest.title,
      description: manifest.description,
      pieces: {
        video: paths.video!,
        srt: paths.captions,
        thumbnail: paths.thumbnail,
      },
      prev,
    }, {
      privacyStatus: args.privacyStatus,
      publishAt: args.publishAt,
      playlistId: manifest.playlistId ?? "",
      tags: manifest.tags,
      categoryId: args.categoryId,
      madeForKids: args.madeForKids,
      captionsLanguage: args.captionsLanguage,
      captionsName: args.captionsName,
      // A changed video file is a new cut: YouTube can't replace a file.
      newUpload: !!prev && prev.sha256.video !== videoSha256,
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

export const model = {
  type: "@swamp/video/youtube",
  version: "2026.12.03.1",
  globalArguments: GlobalArgs,
  resources: {
    credentials: {
      description: "The OAuth refresh token (vaulted) and the channel it's for",
      schema: CredentialsSchema,
      lifetime: "infinite" as const,
      garbageCollection: 2,
    },
    pendingAuth: {
      description: "An authorize waiting for its pasted redirect URL",
      schema: PendingAuthSchema,
      lifetime: "1d" as const,
      garbageCollection: 2,
    },
    uploadSession: {
      description: "A resumable upload in progress (session URL vaulted)",
      schema: UploadSessionSchema,
      lifetime: "7d" as const,
      garbageCollection: 2,
    },
    upload: {
      description: "The take's video on YouTube and what was sent",
      schema: UploadSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    published: {
      description:
        "A slug's video on YouTube, the staged version it was published from, and the video it replaced",
      schema: PublishedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
    verified: {
      description:
        "A staged version that checked out, its manifest SHA-256, and what publishing it would do",
      schema: VerifiedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
  },
  methods: {
    authorize: {
      description:
        "Get and vault a refresh token for the YouTube Data API (opens a consent URL)",
      arguments: AuthorizeArgs,
      execute: authorize,
    },
    upload: {
      description:
        "Upload a take (private first), then captions, thumbnail, playlist and privacy; a re-run updates what changed",
      arguments: UploadArgs,
      execute: upload,
    },
    verify_staged: {
      description:
        "Check a staged version (manifest, every file's size and SHA-256) and record what publishing it would do",
      arguments: StagedArgs,
      execute: verifyStagedMethod,
    },
    publish_staged: {
      description:
        "Publish a staged version: same video updates the slug's video, a new cut uploads a new one and makes the old one private",
      arguments: PublishStagedArgs,
      execute: publishStaged,
    },
  },
};
