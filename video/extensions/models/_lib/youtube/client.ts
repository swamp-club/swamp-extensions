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
 * A small YouTube Data API v3 client over fetch: just the calls publishing
 * a take needs, including the resumable upload protocol. The GCP codegen
 * can't send media yet (swamp-club#4450); when it can, this file is what a
 * generated model would replace.
 *
 * Errors carry the HTTP status and Google's reason, never the access token
 * or an upload session URL.
 *
 * @module
 */

import type { Endpoints } from "./oauth.ts";

export interface VideoSnippet {
  title?: string;
  description?: string;
  tags?: string[];
  categoryId?: string;
  defaultLanguage?: string;
  defaultAudioLanguage?: string;
  [key: string]: unknown;
}

export interface VideoStatus {
  privacyStatus?: string;
  publishAt?: string;
  uploadStatus?: string;
  embeddable?: boolean;
  license?: string;
  publicStatsViewable?: boolean;
  selfDeclaredMadeForKids?: boolean;
  containsSyntheticMedia?: boolean;
  [key: string]: unknown;
}

export interface VideoResource {
  id: string;
  snippet?: VideoSnippet;
  status?: VideoStatus;
}

export class YoutubeApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly reason?: string,
    /** Google's own message, when it sent one. */
    readonly detail?: string,
  ) {
    super(message);
    this.name = "YoutubeApiError";
  }
}

/** The upload session is gone (expired or unknown): start a new one. */
export class SessionExpiredError extends Error {
  constructor() {
    super("the upload session expired");
    this.name = "SessionExpiredError";
  }
}

export interface UploadTuning {
  /** Bytes per PUT; a multiple of 256 KiB. */
  chunkSize: number;
  /** Retries of one chunk after a 5xx or network error. */
  maxRetries: number;
  /** First backoff; doubles each retry. */
  retryDelayMs: number;
}

const DEFAULT_TUNING: UploadTuning = {
  chunkSize: 8 * 1024 * 1024,
  maxRetries: 5,
  retryDelayMs: 1000,
};

let tuning: UploadTuning = { ...DEFAULT_TUNING };

/** Tests shrink chunks and backoff; production uses the defaults. */
export function setUploadTuning(t: Partial<UploadTuning>): void {
  tuning = { ...tuning, ...t };
}

export function resetUploadTuning(): void {
  tuning = { ...DEFAULT_TUNING };
}

const RETRYABLE = new Set([500, 502, 503, 504]);

function preview(text: string): string {
  const plain = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > 200 ? `${plain.slice(0, 200)}…` : plain;
}

const HINTS: Record<string, string> = {
  quotaExceeded:
    "the project's daily YouTube API quota is used up; it resets at midnight Pacific time. Re-run then",
  uploadLimitExceeded:
    "the channel has hit YouTube's upload limit for now; re-run later",
  authError:
    "the access token was refused; run again (it gets a fresh one), and if it keeps failing, run authorize again",
  forbidden: "this account isn't allowed to do that on this video",
};

/** An error naming what failed, from Google's JSON or any other body. */
export async function apiError(
  res: Response,
  what: string,
): Promise<YoutubeApiError> {
  const text = await res.text();
  let reason: string | undefined;
  let message: string | undefined;
  try {
    const body = JSON.parse(text);
    const e = body?.error;
    if (e && typeof e === "object") {
      message = typeof e.message === "string" ? e.message : undefined;
      const first = Array.isArray(e.errors) ? e.errors[0] : undefined;
      reason = typeof first?.reason === "string"
        ? first.reason
        : typeof e.status === "string"
        ? e.status
        : undefined;
    } else if (typeof e === "string") {
      reason = e;
      message = typeof body.error_description === "string"
        ? body.error_description
        : undefined;
    }
  } catch { /* not JSON: an HTML page or plain text */ }
  if (!reason && res.status === 401) reason = "authError";
  const detail = message ?? (preview(text) || res.statusText || "no body");
  const hint = reason && HINTS[reason] ? `. ${HINTS[reason]}` : "";
  return new YoutubeApiError(
    `${what}: HTTP ${res.status}${
      reason ? ` ${reason}` : ""
    }: ${detail}${hint}`,
    res.status,
    reason,
    message,
  );
}

function multipart(
  metadata: unknown,
  media: Uint8Array,
  mediaType: string,
): { body: Uint8Array; contentType: string } {
  const boundary = `swamp-${crypto.randomUUID()}`;
  const enc = new TextEncoder();
  const head = enc.encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${JSON.stringify(metadata)}\r\n` +
      `--${boundary}\r\nContent-Type: ${mediaType}\r\n\r\n`,
  );
  const tail = enc.encode(`\r\n--${boundary}--\r\n`);
  const body = new Uint8Array(head.length + media.length + tail.length);
  body.set(head, 0);
  body.set(media, head.length);
  body.set(tail, head.length + media.length);
  return { body, contentType: `multipart/related; boundary=${boundary}` };
}

async function readChunk(
  path: string,
  offset: number,
  length: number,
): Promise<Uint8Array> {
  const file = await Deno.open(path, { read: true });
  try {
    await file.seek(offset, Deno.SeekMode.Start);
    const buf = new Uint8Array(length);
    let got = 0;
    while (got < length) {
      const n = await file.read(buf.subarray(got));
      if (n === null) break;
      got += n;
    }
    if (got !== length) {
      throw new Error(`${path} changed size during the upload`);
    }
    return buf;
  } finally {
    file.close();
  }
}

/** The next byte to send, from a 308's Range header ("bytes=0-N"). */
function nextOffset(res: Response): number {
  const range = res.headers.get("range");
  const m = range?.match(/bytes=0-(\d+)/);
  return m ? Number(m[1]) + 1 : 0;
}

export class YoutubeClient {
  constructor(
    private readonly endpoints: Endpoints,
    private readonly accessToken: string,
    private readonly signal?: AbortSignal,
  ) {}

  private headers(extra: Record<string, string> = {}): Headers {
    return new Headers({
      authorization: `Bearer ${this.accessToken}`,
      ...extra,
    });
  }

  private async send(
    what: string,
    url: string,
    init: { method: string; json?: unknown; body?: Uint8Array; type?: string },
  ): Promise<Response> {
    const headers = this.headers();
    let body: BodyInit | undefined;
    if (init.json !== undefined) {
      headers.set("content-type", "application/json; charset=UTF-8");
      body = JSON.stringify(init.json);
    } else if (init.body) {
      headers.set("content-type", init.type ?? "application/octet-stream");
      body = init.body as BodyInit;
    }
    try {
      return await fetch(url, {
        method: init.method,
        headers,
        body,
        signal: this.signal,
      });
    } catch (e) {
      if (this.signal?.aborted) throw e;
      throw new YoutubeApiError(
        `${what}: couldn't reach YouTube (${(e as Error).name})`,
        0,
        "network",
      );
    }
  }

  private async json<T>(
    what: string,
    url: string,
    init: { method: string; json?: unknown; body?: Uint8Array; type?: string },
  ): Promise<T> {
    const res = await this.send(what, url, init);
    if (!res.ok) throw await apiError(res, what);
    return await res.json() as T;
  }

  /** The authorized account's channel, if it has one. */
  async myChannel(): Promise<{ id: string; title: string } | undefined> {
    const body = await this.json<
      { items?: { id: string; snippet?: { title?: string } }[] }
    >(
      "channels.list",
      `${this.endpoints.api}/channels?part=snippet&mine=true`,
      { method: "GET" },
    );
    const c = body.items?.[0];
    return c ? { id: c.id, title: c.snippet?.title ?? "" } : undefined;
  }

  async getVideo(id: string): Promise<VideoResource | undefined> {
    const body = await this.json<{ items?: VideoResource[] }>(
      "videos.list",
      `${this.endpoints.api}/videos?part=snippet,status&id=${
        encodeURIComponent(id)
      }`,
      { method: "GET" },
    );
    return body.items?.[0];
  }

  async updateVideo(video: VideoResource): Promise<VideoResource> {
    return await this.json<VideoResource>(
      "videos.update",
      `${this.endpoints.api}/videos?part=snippet,status`,
      { method: "PUT", json: video },
    );
  }

  /** Start a resumable videos.insert; returns the session URL. */
  async startUpload(
    video: Omit<VideoResource, "id">,
    size: number,
    contentType: string,
  ): Promise<string> {
    const what = "videos.insert";
    const headers = this.headers({
      "content-type": "application/json; charset=UTF-8",
      "x-upload-content-length": String(size),
      "x-upload-content-type": contentType,
    });
    let res: Response;
    try {
      res = await fetch(
        `${this.endpoints.upload}/videos?uploadType=resumable&part=snippet,status`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(video),
          signal: this.signal,
        },
      );
    } catch (e) {
      if (this.signal?.aborted) throw e;
      throw new YoutubeApiError(
        `${what}: couldn't reach YouTube (${(e as Error).name})`,
        0,
        "network",
      );
    }
    if (!res.ok) throw await apiError(res, what);
    await res.body?.cancel();
    const location = res.headers.get("location");
    if (!location) {
      throw new YoutubeApiError(`${what}: no upload session returned`, 200);
    }
    return location;
  }

  /**
   * Where an upload session stands: the next byte to send, or the finished
   * video when YouTube already has every byte.
   */
  async uploadStatus(
    session: string,
    size: number,
  ): Promise<{ offset: number } | { video: VideoResource }> {
    let res: Response;
    try {
      res = await fetch(session, {
        method: "PUT",
        headers: this.headers({ "content-range": `bytes */${size}` }),
        signal: this.signal,
      });
    } catch (e) {
      if (this.signal?.aborted) throw e;
      throw new YoutubeApiError(
        `videos.insert: couldn't reach YouTube (${(e as Error).name})`,
        0,
        "network",
      );
    }
    if (res.status === 200 || res.status === 201) {
      return { video: await res.json() as VideoResource };
    }
    await res.body?.cancel();
    if (res.status === 308) return { offset: nextOffset(res) };
    if (res.status === 404 || res.status === 410) {
      throw new SessionExpiredError();
    }
    if (RETRYABLE.has(res.status)) {
      throw new YoutubeApiError(
        `videos.insert: HTTP ${res.status} checking the upload`,
        res.status,
        "backendError",
      );
    }
    throw new YoutubeApiError(
      `videos.insert: HTTP ${res.status} checking the upload`,
      res.status,
    );
  }

  /**
   * Send `path` to an upload session from wherever it stands, retrying a
   * chunk after a 5xx or a dropped connection. Returns the new video.
   */
  async uploadFile(
    session: string,
    path: string,
    size: number,
    onProgress?: (sent: number) => void,
  ): Promise<VideoResource> {
    const { chunkSize, maxRetries, retryDelayMs } = tuning;
    let retries = 0;
    let failure = "";
    const retryable = (e: unknown) =>
      e instanceof YoutubeApiError &&
      (e.status === 0 || RETRYABLE.has(e.status));
    // Where the session stands; a 5xx or dropped connection waits and asks
    // again, up to maxRetries in a row.
    const status = async (): Promise<number | VideoResource> => {
      while (true) {
        if (failure) {
          retries++;
          if (retries > maxRetries) {
            throw new YoutubeApiError(
              `videos.insert: gave up after ${maxRetries} retries (${failure}); ` +
                "re-run to resume the upload",
              0,
              "retriesExhausted",
            );
          }
          await new Promise((r) =>
            setTimeout(r, retryDelayMs * 2 ** (retries - 1))
          );
        }
        try {
          const s = await this.uploadStatus(session, size);
          return "video" in s ? s.video : s.offset;
        } catch (e) {
          if (!retryable(e)) throw e;
          failure = (e as Error).message;
        }
      }
    };
    let at = await status();
    while (true) {
      if (typeof at !== "number") return at;
      const offset = at;
      const end = Math.min(offset + chunkSize, size);
      const chunk = await readChunk(path, offset, end - offset);
      let res: Response;
      try {
        res = await fetch(session, {
          method: "PUT",
          headers: this.headers({
            "content-range": `bytes ${offset}-${end - 1}/${size}`,
          }),
          body: chunk as BodyInit,
          signal: this.signal,
        });
      } catch (e) {
        if (this.signal?.aborted) throw e;
        failure = (e as Error).name;
        at = await status();
        continue;
      }
      if (res.status === 200 || res.status === 201) {
        return await res.json() as VideoResource;
      }
      if (!RETRYABLE.has(res.status) && ![308, 404, 410].includes(res.status)) {
        throw await apiError(res, "videos.insert");
      }
      await res.body?.cancel();
      if (res.status === 308) {
        const next = nextOffset(res);
        if (next <= offset) {
          // No bytes taken: counts against the retries like a 5xx.
          failure = "no progress";
          at = await status();
          continue;
        }
        at = next;
        retries = 0;
        failure = "";
        onProgress?.(at);
        continue;
      }
      if (res.status === 404 || res.status === 410) {
        throw new SessionExpiredError();
      }
      failure = `HTTP ${res.status}`;
      at = await status();
    }
  }

  async insertCaption(
    videoId: string,
    language: string,
    name: string,
    srt: Uint8Array,
  ): Promise<string> {
    const { body, contentType } = multipart(
      { snippet: { videoId, language, name, isDraft: false } },
      srt,
      "application/octet-stream",
    );
    const res = await this.json<{ id: string }>(
      "captions.insert",
      `${this.endpoints.upload}/captions?uploadType=multipart&part=snippet`,
      { method: "POST", body, type: contentType },
    );
    return res.id;
  }

  async updateCaption(id: string, srt: Uint8Array): Promise<string> {
    const { body, contentType } = multipart(
      { id, snippet: { isDraft: false } },
      srt,
      "application/octet-stream",
    );
    const res = await this.json<{ id: string }>(
      "captions.update",
      `${this.endpoints.upload}/captions?uploadType=multipart&part=snippet`,
      { method: "PUT", body, type: contentType },
    );
    return res.id;
  }

  async setThumbnail(videoId: string, jpeg: Uint8Array): Promise<void> {
    await this.json<unknown>(
      "thumbnails.set",
      `${this.endpoints.upload}/thumbnails/set?uploadType=media&videoId=${
        encodeURIComponent(videoId)
      }`,
      { method: "POST", body: jpeg, type: "image/jpeg" },
    );
  }

  async insertPlaylistItem(
    playlistId: string,
    videoId: string,
  ): Promise<string> {
    const res = await this.json<{ id: string }>(
      "playlistItems.insert",
      `${this.endpoints.api}/playlistItems?part=snippet`,
      {
        method: "POST",
        json: {
          snippet: {
            playlistId,
            resourceId: { kind: "youtube#video", videoId },
          },
        },
      },
    );
    return res.id;
  }
}
