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
 * Upload one file through a V4-signed resumable start URL: POST it with
 * exactly the headers it was signed for, then send the file to the session
 * it returns a chunk at a time. No Google credentials: the URL is the
 * permission, and it can only create its own object (the precondition is
 * checked when the session starts and again when the last chunk lands).
 *
 * Errors name the object, never the URL or the session: both let anyone
 * holding them upload.
 *
 * @module
 */

import type { UploadUrl } from "../staged.ts";

let requestTimeoutMs = 60_000;

/** Tests only: a short request time limit, so a hung request fails fast. */
export function setUploadRequestTimeout(ms: number): void {
  requestTimeoutMs = ms;
}

export function resetUploadRequestTimeout(): void {
  requestTimeoutMs = 60_000;
}
/**
 * A chunk's time limit allows for an uplink down to about 16 KB/s (8 MiB in
 * under ten minutes), on top of the request's own minute.
 */
const MIN_BYTES_PER_MS = 16;
/** Answers worth asking the session where it stands and going on. */
const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);
/**
 * Tries in a row before giving up. Waits double from retryDelayMs up to
 * MAX_RETRY_DELAY_MS: about three and a half minutes of waiting in all,
 * enough for a dropped wifi link to come back.
 */
const MAX_RETRIES = 10;
const MAX_RETRY_DELAY_MS = 30_000;
/** Times a session may lose bytes it had confirmed before we give up. */
const MAX_SETBACKS = 3;
let retryDelayMs = 1000;

function backoff(attempt: number): Promise<void> {
  const ms = Math.min(retryDelayMs * 2 ** attempt, MAX_RETRY_DELAY_MS);
  return new Promise((r) => setTimeout(r, ms));
}

/** Tests only: no waiting between retries. */
export function setUploadRetryDelay(ms: number): void {
  retryDelayMs = ms;
}

export function resetUploadRetryDelay(): void {
  retryDelayMs = 1000;
}

/** Upload chunk size: a multiple of 256 KiB, as resumable uploads require. */
let chunkSize = 8 * 1024 * 1024;

/** Tests only: smaller chunks so a small file takes several requests. */
export function setUploadChunkSize(bytes: number): void {
  if (bytes % (256 * 1024) !== 0) {
    throw new Error("chunk size must be a multiple of 256 KiB");
  }
  chunkSize = bytes;
}

export function resetUploadChunkSize(): void {
  chunkSize = 8 * 1024 * 1024;
}

/** The object is already there: a create-only URL never replaces one. */
export class ObjectExistsError extends Error {
  constructor(readonly object: string) {
    super(`${object} already exists`);
    this.name = "ObjectExistsError";
  }
}

export class SignedUploadError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "SignedUploadError";
  }
}

/** Where the bytes come from: a file on disk or bytes in memory. */
export type UploadSource =
  | { path: string }
  | { bytes: Uint8Array<ArrayBuffer> };

/** Cloud Storage's XML error: <Code> and <Message>, which carry no secret. */
async function failure(
  res: Response,
  what: string,
): Promise<SignedUploadError> {
  const text = await res.text().catch(() => "");
  const code = text.match(/<Code>([^<]*)<\/Code>/)?.[1];
  const message = text.match(/<Message>([^<]*)<\/Message>/)?.[1];
  const reason = code
    ? `${code}${message ? `: ${message}` : ""}`
    : `HTTP ${res.status}`;
  const hint = res.status === 400 || res.status === 401 || res.status === 403
    ? " (the URL may have expired or been signed for something else: ask ops for new upload URLs)"
    : "";
  return new SignedUploadError(
    `${what} failed (${res.status}): ${reason}${hint}`,
    res.status,
  );
}

async function send(
  url: string,
  init: RequestInit,
  signal: AbortSignal,
  timeoutMs = requestTimeoutMs,
): Promise<Response> {
  try {
    return await fetch(url, {
      ...init,
      signal: AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)]),
    });
  } catch (e) {
    if (signal.aborted) throw e;
    // A fetch error can quote the URL: say what failed without it.
    throw new SignedUploadError(
      `the request couldn't be sent (${(e as Error).name})`,
      0,
    );
  }
}

interface Reader {
  size: number;
  read(offset: number, into: Uint8Array): Promise<number>;
  close(): void;
}

async function open(source: UploadSource): Promise<Reader> {
  if ("bytes" in source) {
    const b = source.bytes;
    return {
      size: b.length,
      read: (offset, into) => {
        const n = Math.min(into.length, b.length - offset);
        into.set(b.subarray(offset, offset + n));
        return Promise.resolve(n);
      },
      close: () => {},
    };
  }
  const { size } = await Deno.stat(source.path);
  const file = await Deno.open(source.path, { read: true });
  return {
    size,
    read: async (offset, into) => {
      await file.seek(offset, Deno.SeekMode.Start);
      let n = 0;
      while (n < into.length && offset + n < size) {
        const got = await file.read(into.subarray(n));
        if (got === null) break;
        n += got;
      }
      return n;
    },
    close: () => file.close(),
  };
}

/**
 * The next byte to send, from a 308's Range header ("bytes=0-N"). Cloud
 * Storage leaves the header out when it kept nothing, so no header means
 * start again from byte 0.
 */
function keptFrom(res: Response): number {
  const kept = res.headers.get("Range")?.match(/bytes=0-(\d+)/)?.[1];
  return kept === undefined ? 0 : Number(kept) + 1;
}

/**
 * Upload `source` through `target`, a signed resumable start. `object`
 * names it in messages (gs://bucket/name).
 */
export async function uploadSigned(
  target: UploadUrl,
  source: UploadSource,
  object: string,
  signal: AbortSignal,
): Promise<void> {
  // Nothing exists until a session finishes, so a failed start is simply
  // tried again, like a failed chunk.
  let start: Response;
  for (let attempt = 0;; attempt++) {
    let why: string;
    try {
      start = await send(target.url, {
        method: target.method,
        headers: target.headers,
      }, signal);
      if (!RETRYABLE.has(start.status)) break;
      await start.body?.cancel();
      why = `HTTP ${start.status}`;
    } catch (e) {
      if (!(e instanceof SignedUploadError)) throw e;
      why = e.message;
    }
    if (attempt >= MAX_RETRIES) {
      throw new SignedUploadError(
        `starting the upload of ${object}: gave up after ${MAX_RETRIES} retries (${why})`,
        0,
      );
    }
    await backoff(attempt);
  }
  if (start.status === 412) {
    await start.body?.cancel();
    throw new ObjectExistsError(object);
  }
  if (!start.ok) {
    throw await failure(start, `starting the upload of ${object}`);
  }
  await start.body?.cancel();
  const session = start.headers.get("Location");
  if (!session) {
    throw new SignedUploadError(`no upload session for ${object}`, 0);
  }
  const reader = await open(source);
  try {
    const size = reader.size;
    const buf = new Uint8Array(chunkSize);
    let offset = 0;
    let stalls = 0;
    let retries = 0;
    /** What the session last said it kept. */
    let kept = 0;
    let setbacks = 0;
    const everyByteSent = () =>
      new SignedUploadError(
        `${object}: every byte was sent but the upload didn't finish`,
        308,
      );
    /**
     * A session that now keeps less than it last said lost data: going back
     * is fine a few times, not for ever. Catching up afterwards is progress,
     * not another loss. True if `next` went back.
     */
    const setback = (next: number): boolean => {
      const before = kept;
      kept = next;
      if (next >= before) return false;
      setbacks++;
      if (setbacks >= MAX_SETBACKS) {
        throw new SignedUploadError(
          `${object}: Cloud Storage lost what it had kept ${setbacks} times (back to byte ${next} from ${before})`,
          308,
        );
      }
      return true;
    };
    /**
     * After a dropped request or a 5xx: wait, then ask the session how much
     * it kept, up to MAX_RETRIES in a row. Undefined means it's finished.
     */
    const recover = async (why: string): Promise<number | undefined> => {
      while (true) {
        retries++;
        if (retries > MAX_RETRIES) {
          throw new SignedUploadError(
            `uploading ${object}: gave up after ${MAX_RETRIES} retries (${why})`,
            0,
          );
        }
        await backoff(retries - 1);
        let res: Response;
        try {
          res = await send(session, {
            method: "PUT",
            headers: { "Content-Range": `bytes */${size}` },
          }, signal);
        } catch (e) {
          if (!(e instanceof SignedUploadError)) throw e;
          why = e.message;
          continue;
        }
        if (res.status === 412) {
          await res.body?.cancel();
          throw new ObjectExistsError(object);
        }
        if (res.status === 200 || res.status === 201) {
          await res.body?.cancel();
          return undefined;
        }
        if (res.status === 308) {
          await res.body?.cancel();
          const at = keptFrom(res);
          // Every byte is there, so the session should have finished.
          if (size > 0 && at >= size) throw everyByteSent();
          setback(at);
          return at;
        }
        if (RETRYABLE.has(res.status)) {
          await res.body?.cancel();
          why = `HTTP ${res.status}`;
          continue;
        }
        throw await failure(res, `resuming the upload of ${object}`);
      }
    };
    while (true) {
      const n = await reader.read(offset, buf);
      const last = offset + n >= size;
      const range = size === 0
        ? "bytes */0"
        : `bytes ${offset}-${offset + n - 1}/${last ? size : "*"}`;
      let res: Response;
      try {
        res = await send(
          session,
          {
            method: "PUT",
            headers: { "Content-Range": range },
            body: buf.slice(0, n),
          },
          signal,
          requestTimeoutMs + Math.ceil(n / MIN_BYTES_PER_MS),
        );
      } catch (e) {
        if (!(e instanceof SignedUploadError)) throw e;
        const at = await recover(e.message);
        if (at === undefined) return;
        offset = at;
        continue;
      }
      if (RETRYABLE.has(res.status)) {
        await res.body?.cancel();
        const at = await recover(`HTTP ${res.status}`);
        if (at === undefined) return;
        offset = at;
        continue;
      }
      if (res.status === 412) {
        await res.body?.cancel();
        throw new ObjectExistsError(object);
      }
      if (res.status === 200 || res.status === 201) {
        await res.body?.cancel();
        return;
      }
      if (res.status !== 308) {
        throw await failure(res, `uploading ${object}`);
      }
      await res.body?.cancel();
      retries = 0;
      const next = keptFrom(res);
      if (last && next >= size) throw everyByteSent();
      // Resending from where it stands is fine; making no headway three
      // times in a row is not. Losing ground is counted on its own.
      if (setback(next)) stalls = 0;
      else stalls = next <= offset ? stalls + 1 : 0;
      if (stalls >= 3) {
        throw new SignedUploadError(
          `${object}: Cloud Storage keeps taking none of the chunk at byte ${offset}`,
          308,
        );
      }
      offset = next;
    }
  } finally {
    reader.close();
  }
}
