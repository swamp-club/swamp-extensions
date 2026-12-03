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
 * The slice of the Cloud Storage JSON API that staging uses: list the
 * prefixes under a prefix, create an object only if it doesn't exist
 * (ifGenerationMatch=0), and read an object as a stream. Nothing here
 * overwrites or deletes.
 *
 * @module
 */

import { gcsTokenSource, type TokenSource } from "./auth.ts";

const GCS_BASE = "https://storage.googleapis.com";
const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);
const REQUEST_TIMEOUT_MS = 60_000;

/** Upload chunk size: a multiple of 256 KiB, as resumable uploads require. */
let chunkSize = 8 * 1024 * 1024;

/** Tests only: smaller chunks so a small file takes several requests. */
export function setGcsChunkSize(bytes: number): void {
  if (bytes % (256 * 1024) !== 0) {
    throw new Error("chunk size must be a multiple of 256 KiB");
  }
  chunkSize = bytes;
}

export function resetGcsChunkSize(): void {
  chunkSize = 8 * 1024 * 1024;
}

/** The object is already there: create-only writes never replace one. */
export class GcsAlreadyExistsError extends Error {
  constructor(readonly object: string) {
    super(`gs://${object} already exists`);
    this.name = "GcsAlreadyExistsError";
  }
}

export class GcsError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "GcsError";
  }
}

/** A GCS endpoint override must be https, or http on this machine (a fake). */
export function resolveGcsEndpoint(override: string | undefined): string {
  const value = override || GCS_BASE;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("gcsEndpoint is not a URL");
  }
  const local = url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname);
  if (url.protocol !== "https:" && !local) {
    throw new Error(
      "gcsEndpoint must be https, or http on 127.0.0.1/localhost",
    );
  }
  return value.replace(/\/+$/, "");
}

export interface GcsOptions {
  credentialsJson?: string;
  endpoint?: string;
  signal: AbortSignal;
}

async function failure(res: Response, what: string): Promise<GcsError> {
  const text = await res.text().catch(() => "");
  let message = text.slice(0, 300);
  try {
    message = JSON.parse(text)?.error?.message ?? message;
  } catch {
    // not JSON: keep the start of the body
  }
  return new GcsError(`${what} failed (${res.status}): ${message}`, res.status);
}

export class GcsClient {
  private readonly base: string;
  private readonly token: TokenSource;
  private readonly signal: AbortSignal;

  constructor(opts: GcsOptions, token?: TokenSource) {
    this.base = resolveGcsEndpoint(opts.endpoint);
    this.signal = opts.signal;
    this.token = token ?? gcsTokenSource(opts.credentialsJson, opts.signal);
  }

  private async send(
    url: string,
    init: RequestInit,
    timeoutMs = REQUEST_TIMEOUT_MS,
  ): Promise<Response> {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${await this.token()}`);
    return await fetch(url, {
      ...init,
      headers,
      signal: AbortSignal.any([this.signal, AbortSignal.timeout(timeoutMs)]),
    });
  }

  private objectUrl(bucket: string, name: string): string {
    return `${this.base}/storage/v1/b/${encodeURIComponent(bucket)}/o/${
      encodeURIComponent(name)
    }`;
  }

  private uploadUrl(bucket: string, params: Record<string, string>): string {
    const q = new URLSearchParams({ ...params, ifGenerationMatch: "0" });
    return `${this.base}/upload/storage/v1/b/${
      encodeURIComponent(bucket)
    }/o?${q}`;
  }

  /** The "directories" directly under `prefix` (each ending in /). */
  async listPrefixes(bucket: string, prefix: string): Promise<string[]> {
    const out: string[] = [];
    let pageToken: string | undefined;
    do {
      const q = new URLSearchParams({
        prefix,
        delimiter: "/",
        fields: "prefixes,nextPageToken",
      });
      if (pageToken) q.set("pageToken", pageToken);
      const res = await this.send(
        `${this.base}/storage/v1/b/${encodeURIComponent(bucket)}/o?${q}`,
        {},
      );
      if (!res.ok) throw await failure(res, `listing gs://${bucket}/${prefix}`);
      const body = await res.json() as {
        prefixes?: string[];
        nextPageToken?: string;
      };
      out.push(...(body.prefixes ?? []));
      pageToken = body.nextPageToken;
    } while (pageToken);
    return out;
  }

  /** Create `name` from bytes; fails with GcsAlreadyExistsError if it exists. */
  async createFromBytes(
    bucket: string,
    name: string,
    bytes: Uint8Array<ArrayBuffer>,
    contentType: string,
  ): Promise<void> {
    const res = await this.send(
      this.uploadUrl(bucket, { uploadType: "media", name }),
      {
        method: "POST",
        headers: { "Content-Type": contentType },
        body: bytes,
      },
    );
    if (res.status === 412) {
      await res.body?.cancel();
      throw new GcsAlreadyExistsError(`${bucket}/${name}`);
    }
    if (!res.ok) throw await failure(res, `writing gs://${bucket}/${name}`);
    await res.body?.cancel();
  }

  /**
   * Create `name` from a file with a resumable upload, a chunk at a time.
   * The precondition is checked when the session starts and again when the
   * last chunk lands.
   */
  async createFromFile(
    bucket: string,
    name: string,
    path: string,
    contentType: string,
  ): Promise<void> {
    const { size } = await Deno.stat(path);
    const start = await this.send(
      this.uploadUrl(bucket, { uploadType: "resumable", name }),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
          "X-Upload-Content-Type": contentType,
          "X-Upload-Content-Length": String(size),
        },
        body: JSON.stringify({ name, contentType }),
      },
    );
    if (start.status === 412) {
      await start.body?.cancel();
      throw new GcsAlreadyExistsError(`${bucket}/${name}`);
    }
    if (!start.ok) {
      throw await failure(
        start,
        `starting the upload of gs://${bucket}/${name}`,
      );
    }
    await start.body?.cancel();
    const session = start.headers.get("Location");
    if (!session) {
      throw new GcsError(`no upload session for gs://${bucket}/${name}`, 0);
    }
    const file = await Deno.open(path, { read: true });
    try {
      let offset = 0;
      const buf = new Uint8Array(chunkSize);
      while (offset < size || size === 0) {
        let n = 0;
        while (n < buf.length && offset + n < size) {
          const got = await file.read(buf.subarray(n));
          if (got === null) break;
          n += got;
        }
        const last = offset + n >= size;
        const range = size === 0
          ? "bytes */0"
          : `bytes ${offset}-${offset + n - 1}/${last ? size : "*"}`;
        const res = await this.send(session, {
          method: "PUT",
          headers: { "Content-Range": range },
          body: buf.slice(0, n),
        }, REQUEST_TIMEOUT_MS + Math.ceil(n / 256));
        if (res.status === 412) {
          await res.body?.cancel();
          throw new GcsAlreadyExistsError(`${bucket}/${name}`);
        }
        if (last) {
          if (!res.ok) {
            throw await failure(res, `finishing gs://${bucket}/${name}`);
          }
          await res.body?.cancel();
          return;
        }
        if (res.status !== 308) {
          throw await failure(res, `uploading gs://${bucket}/${name}`);
        }
        await res.body?.cancel();
        // The range GCS kept: resend from there if it took less.
        const kept = res.headers.get("Range")?.match(/bytes=0-(\d+)/)?.[1];
        const next = kept === undefined ? 0 : Number(kept) + 1;
        if (next !== offset + n) await file.seek(next, Deno.SeekMode.Start);
        offset = next;
      }
    } finally {
      file.close();
    }
  }

  /** An object's bytes as a stream; undefined when there's no such object. */
  async read(
    bucket: string,
    name: string,
  ): Promise<ReadableStream<Uint8Array> | undefined> {
    const res = await this.send(
      `${this.objectUrl(bucket, name)}?alt=media`,
      {},
      // A large video streams for longer than one request's usual bound;
      // the caller's signal still cancels it.
      24 * 60 * 60 * 1000,
    );
    if (res.status === 404) {
      await res.body?.cancel();
      return undefined;
    }
    if (!res.ok) throw await failure(res, `reading gs://${bucket}/${name}`);
    return res.body ?? new ReadableStream({ start: (c) => c.close() });
  }
}
