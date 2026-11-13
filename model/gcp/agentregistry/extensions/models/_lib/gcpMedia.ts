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

// Auto-generated media helpers for GCP extension models.
// Do not edit manually. Re-generate with: deno task generate:gcp

import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { Readable } from "node:stream";
import {
  buildUrl,
  type ExplicitGcpCredentials,
  gcpAuthHeaders,
  invalidateGcpCredentials,
  requestRaw,
} from "./gcp.ts";

interface MediaMethodConfig {
  id: string;
  path: string;
  httpMethod: string;
  parameterOrder: readonly string[];
  parameters: Record<string, { location: string; required?: boolean }>;
}

/** Upload details of a method, from its Discovery mediaUpload block. */
export interface MediaUploadSpec {
  /** Upload path from the root URL, e.g. "/upload/storage/v1/b/{bucket}/o" */
  path: string;
  /** Whether the method offers the resumable protocol */
  resumable: boolean;
  /** Whether the simple protocol accepts a metadata part */
  multipart: boolean;
  /** Accepted MIME type patterns */
  accept: readonly string[];
  /** Maximum upload size in bytes */
  maxSize?: number;
}

export interface MediaUploadOptions {
  /** Local file to upload; streamed, never read into memory whole */
  sourcePath: string;
  /** MIME type of the content */
  contentType?: string;
  /** JSON metadata sent with the content (the method's request body) */
  metadata?: Record<string, unknown>;
  /** Refuse a source larger than this many bytes */
  maxBytes?: number;
  /** Bytes per resumable request; a multiple of 256 KiB */
  chunkSizeBytes?: number;
  /** Retries without progress before a resumable upload gives up */
  maxRetries?: number;
  /** Initial backoff before a retry; doubles per failure, capped at 32s */
  retryDelayMs?: number;
}

export interface MediaDownloadOptions {
  /** Fail, rather than truncate, past this many bytes */
  maxBytes?: number;
  /**
   * Add alt=media. True for methods with a JSON response (the media is an
   * alternate representation); false for methods that only return bytes.
   */
  altMedia: boolean;
}

/** Resumable chunks must be a multiple of 256 KiB. */
export const MEDIA_CHUNK_QUANTUM = 256 * 1024;
export const MEDIA_DEFAULT_CHUNK = 8 * 1024 * 1024;
export const MEDIA_DEFAULT_RETRIES = 5;
export const MEDIA_DEFAULT_RETRY_DELAY_MS = 1000;
const MEDIA_MAX_RETRY_DELAY_MS = 32_000;
const MEDIA_ERROR_BODY_LIMIT = 500;
const MEDIA_STREAM_READ_SIZE = 256 * 1024;
/** A simple upload with no socket activity for this long is aborted. */
const MEDIA_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

/**
 * Remove credentials from text bound for an error message: upload_id values
 * (a resumable session URI is a bearer credential for the upload), bearer
 * tokens, OAuth access tokens, and any explicitly known secret. The result is
 * length-capped.
 */
export function mediaRedact(text: string, secrets: readonly string[]): string {
  let out = text;
  for (const secret of secrets) {
    if (secret && secret.length >= 8) {
      out = out.split(secret).join("[REDACTED]");
    }
  }
  out = out
    .replace(/upload_id=[^&\s"'<>)]+/gi, "upload_id=[REDACTED]")
    .replace(/Bearer\s+[A-Za-z0-9._~+\/=-]+/gi, "Bearer [REDACTED]")
    .replace(/ya29\.[A-Za-z0-9._-]+/g, "[REDACTED]")
    .replace(/\s+/g, " ")
    .trim();
  if (out.length > MEDIA_ERROR_BODY_LIMIT) {
    out = out.slice(0, MEDIA_ERROR_BODY_LIMIT) + "... (truncated)";
  }
  return out;
}

function mediaSecrets(credentials?: ExplicitGcpCredentials): string[] {
  const secrets: string[] = [];
  if (credentials?.accessToken) secrets.push(credentials.accessToken);
  const envToken = Deno.env.get("GCP_ACCESS_TOKEN");
  if (envToken) secrets.push(envToken);
  return secrets;
}

async function mediaHttpError(
  label: string,
  resp: Response,
  secrets: readonly string[],
): Promise<Error> {
  let body: string;
  try {
    body = await resp.text();
  } catch {
    body = "(could not read response body)";
  }
  const detail = mediaRedact(body, secrets);
  return new Error(
    label + " failed (HTTP " + resp.status + ")" +
      (detail ? ": " + detail : ""),
  );
}

function mediaNetworkError(
  label: string,
  error: unknown,
  secrets: readonly string[],
): Error {
  const message = error instanceof Error ? error.message : String(error);
  return new Error(
    label + " failed before a response was received: " +
      mediaRedact(message, secrets),
  );
}

/** Whether a MIME type matches one accept pattern (exact, type/wildcard, or any). */
function mediaTypeMatches(contentType: string, pattern: string): boolean {
  const type = contentType.split(";")[0].trim().toLowerCase();
  const p = pattern.trim().toLowerCase();
  if (p === "*/*") return true;
  if (p.endsWith("/*")) return type.startsWith(p.slice(0, -1));
  return type === p;
}

/**
 * The content type to send: the caller's, checked against the method's
 * accept list, or a default the method accepts.
 */
export function resolveMediaContentType(
  accept: readonly string[],
  contentType: string | undefined,
): string {
  if (contentType !== undefined) {
    if (
      accept.length > 0 && !accept.some((p) => mediaTypeMatches(contentType, p))
    ) {
      throw new Error(
        "contentType " + contentType +
          " is not accepted by this method; it accepts: " +
          accept.join(", "),
      );
    }
    return contentType;
  }
  if (
    accept.length === 0 ||
    accept.some((p) => mediaTypeMatches("application/octet-stream", p))
  ) {
    return "application/octet-stream";
  }
  const concrete = accept.filter((p) => !p.includes("*"));
  if (concrete.length === 1) return concrete[0];
  throw new Error(
    "contentType is required for this method; it accepts: " + accept.join(", "),
  );
}

/**
 * URL on the upload endpoint: the API origin plus the Discovery upload path.
 * When baseUrl is a custom endpoint whose path ends with the production
 * service path (a proxy or emulator mounted under a prefix), the prefix is
 * kept, so uploads go where reads and downloads go.
 */
function mediaUploadUrl(
  baseUrl: string,
  defaultBaseUrl: string,
  config: MediaMethodConfig,
  upload: MediaUploadSpec,
  params: Record<string, string>,
  uploadType: string,
): string {
  const endpoint = new URL(baseUrl);
  const endpointPath = endpoint.pathname.replace(/\/+$/, "");
  const defaultPath = new URL(defaultBaseUrl).pathname.replace(/\/+$/, "");
  const prefix = defaultPath !== "" && endpointPath.endsWith(defaultPath)
    ? endpointPath.slice(0, endpointPath.length - defaultPath.length)
    : defaultPath === ""
    ? endpointPath
    : "";
  const url = new URL(
    buildUrl(
      endpoint.origin + prefix,
      { ...config, path: upload.path },
      params,
    ),
  );
  url.searchParams.set("uploadType", uploadType);
  // Return the full resource, as reads do: APIs such as Drive otherwise
  // answer an upload with only a few fields, which would be stored as state.
  if (!url.searchParams.has("fields")) url.searchParams.set("fields", "*");
  return url.toString();
}

/** Read exactly length bytes at offset, failing if the file shrank. */
async function mediaReadChunk(
  file: Deno.FsFile,
  offset: number,
  length: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const buf = new Uint8Array(length);
  await file.seek(offset, Deno.SeekMode.Start);
  let filled = 0;
  while (filled < length) {
    const n = await file.read(buf.subarray(filled));
    if (n === null) {
      throw new Error(
        "Source file shrank during upload; re-run the upload once it is stable",
      );
    }
    filled += n;
  }
  return buf;
}

/**
 * A stream of prefix, then exactly total bytes of the file from offset 0, then
 * suffix. Fails if the file is shorter than total.
 */
function mediaFileStream(
  file: Deno.FsFile,
  total: number,
  prefix: Uint8Array,
  suffix: Uint8Array,
): ReadableStream<Uint8Array> {
  let stage = 0;
  let sent = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (stage === 0) {
        stage = 1;
        await file.seek(0, Deno.SeekMode.Start);
        if (prefix.byteLength > 0) {
          controller.enqueue(prefix);
          return;
        }
      }
      if (stage === 1) {
        if (sent < total) {
          const buf = new Uint8Array(
            Math.min(MEDIA_STREAM_READ_SIZE, total - sent),
          );
          const n = await file.read(buf);
          if (n === null) {
            throw new Error(
              "Source file shrank during upload; re-run the upload once it is stable",
            );
          }
          sent += n;
          controller.enqueue(buf.subarray(0, n));
          return;
        }
        stage = 2;
      }
      if (suffix.byteLength > 0) controller.enqueue(suffix);
      controller.close();
    },
  });
}

/**
 * Send a streamed body with an explicit Content-Length. fetch replaces the
 * Content-Length of a stream body with chunked transfer encoding, which the
 * simple upload protocol does not take, so this goes through node:http(s).
 * Pooling is off (agent: false), so no socket outlives the request. A 401
 * cannot be retried, because the stream has been consumed.
 */
async function mediaSendWithLength(
  method: string,
  url: string,
  headers: Record<string, string>,
  contentLength: number,
  body: ReadableStream<Uint8Array>,
  credentials?: ExplicitGcpCredentials,
): Promise<Response> {
  const auth = await gcpAuthHeaders(credentials);
  const target = new URL(url);
  const send = target.protocol === "https:" ? httpsRequest : httpRequest;
  const resp = await new Promise<Response>((resolve, reject) => {
    const req = send(target, {
      method,
      agent: false,
      headers: {
        ...headers,
        ...auth,
        "Content-Length": String(contentLength),
      },
    }, (res) => {
      const status = res.statusCode ?? 0;
      const respHeaders = new Headers();
      for (const [name, value] of Object.entries(res.headers)) {
        if (value === undefined) continue;
        respHeaders.set(
          name,
          Array.isArray(value) ? value.join(", ") : String(value),
        );
      }
      const nullBody = status === 204 || status === 205 || status === 304;
      if (nullBody) res.resume();
      resolve(
        new Response(
          nullBody
            ? null
            : Readable.toWeb(res) as unknown as ReadableStream<Uint8Array>,
          { status, headers: respHeaders },
        ),
      );
    });
    req.on("error", reject);
    // A server that stops reading, or drops the connection, must not leave
    // the upload waiting forever.
    req.setTimeout(MEDIA_IDLE_TIMEOUT_MS, () => {
      req.destroy(
        new Error(
          "upload stalled: no progress for " + MEDIA_IDLE_TIMEOUT_MS + " ms",
        ),
      );
    });
    const waitForDrain = (): Promise<void> =>
      new Promise<void>((done, fail) => {
        const cleanup = () => {
          req.off("drain", onDrain);
          req.off("close", onClose);
          req.off("error", onClose);
        };
        const onDrain = () => {
          cleanup();
          done();
        };
        const onClose = () => {
          cleanup();
          fail(new Error("connection closed during upload"));
        };
        req.once("drain", onDrain);
        req.once("close", onClose);
        req.once("error", onClose);
      });
    (async () => {
      try {
        for await (const chunk of body) {
          if (!req.write(chunk)) await waitForDrain();
        }
        req.end();
      } catch (error) {
        req.destroy(error instanceof Error ? error : new Error(String(error)));
        reject(error);
      }
    })();
  });
  if (resp.status === 401) {
    await resp.text();
    invalidateGcpCredentials();
    throw new MediaUnretriedAuthError();
  }
  return resp;
}

/** A 401 on a streamed body, which cannot be sent again. */
class MediaUnretriedAuthError extends Error {
  constructor() {
    super(
      "Request was rejected with HTTP 401 after its streamed body was sent; a streamed body cannot be sent again, so it was not retried. Check the credentials and run it again.",
    );
  }
}

/** Parse an upload response body as JSON; an empty body is {}. */
async function mediaJsonResult(
  resp: Response,
  label: string,
  secrets: readonly string[],
): Promise<Record<string, unknown>> {
  return mediaParseJson(await resp.text(), label, secrets);
}

/** Parse upload response text as JSON; an empty body is {}. Throws if not JSON. */
function mediaParseJson(
  text: string,
  label: string,
  secrets: readonly string[],
): Record<string, unknown> {
  if (text.trim() === "") return {};
  try {
    const parsed = JSON.parse(text);
    return typeof parsed === "object" && parsed !== null
      ? parsed as Record<string, unknown>
      : { value: parsed };
  } catch {
    throw new Error(
      label + " returned a body that is not JSON: " +
        mediaRedact(text, secrets),
    );
  }
}

/**
 * Parse a resumable-upload Range header ("bytes=0-524287") into the number of
 * bytes the server has committed. No header means nothing is committed yet.
 */
function mediaCommittedBytes(range: string | null): number {
  if (range === null || range.trim() === "") return 0;
  const match = /^bytes=0-(\d+)$/.exec(range.trim());
  if (!match) {
    throw new Error(
      "Upload returned an unparseable Range header: " + mediaRedact(range, []),
    );
  }
  return Number(match[1]) + 1;
}

function mediaSleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Parse a Retry-After header (delta-seconds or HTTP-date) into milliseconds. */
function mediaRetryAfterMs(header: string | null): number | undefined {
  if (header === null) return undefined;
  const value = header.trim();
  if (/^\d+$/.test(value)) return Number(value) * 1000;
  const date = Date.parse(value);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, date - Date.now());
}

type MediaChunkResult =
  | { kind: "done"; result: Record<string, unknown> }
  | { kind: "incomplete"; committed: number }
  | { kind: "retry"; error: Error; retryAfterMs?: number };

/**
 * Interpret one response from the upload session. Throws on fatal errors;
 * returns "retry" for transient ones.
 */
async function mediaChunkOutcome(
  label: string,
  resp: Response,
  secrets: readonly string[],
): Promise<MediaChunkResult> {
  if (resp.status === 200 || resp.status === 201) {
    // The server may have finalized the upload even if reading this body
    // fails; retrying queries the session status, which returns the result.
    // A body that reads but is not JSON is not transient: it fails as is.
    let text: string;
    try {
      text = await resp.text();
    } catch (error) {
      return {
        kind: "retry",
        error: mediaNetworkError(
          label + " final response read",
          error,
          secrets,
        ),
      };
    }
    return { kind: "done", result: mediaParseJson(text, label, secrets) };
  }
  if (resp.status === 308) {
    const committed = mediaCommittedBytes(resp.headers.get("Range"));
    await resp.body?.cancel();
    return { kind: "incomplete", committed };
  }
  if (resp.status === 404 || resp.status === 410) {
    throw await mediaHttpError(
      label + " (session expired; start the upload again)",
      resp,
      secrets,
    );
  }
  if (resp.status === 429 || resp.status >= 500) {
    const retryAfterMs = mediaRetryAfterMs(resp.headers.get("Retry-After"));
    return {
      kind: "retry",
      error: await mediaHttpError(label + " chunk", resp, secrets),
      retryAfterMs,
    };
  }
  throw await mediaHttpError(label + " chunk", resp, secrets);
}

/** Send a PUT to the session URI, mapping network failures to "retry". */
async function mediaPut(
  label: string,
  sessionUri: string,
  headers: Record<string, string>,
  body: Uint8Array<ArrayBuffer> | undefined,
  secrets: readonly string[],
): Promise<MediaChunkResult> {
  let resp: Response;
  try {
    resp = await fetch(sessionUri, { method: "PUT", headers, body });
  } catch (error) {
    return {
      kind: "retry",
      error: mediaNetworkError(label + " chunk", error, secrets),
    };
  }
  return await mediaChunkOutcome(label, resp, secrets);
}

/**
 * Stream a local file to a resumable upload session. Holds at most one chunk
 * in memory. On transient failure, waits with exponential backoff (or the
 * server's Retry-After), asks the session how many bytes it committed, and
 * resumes from there. The retry budget resets only when the committed offset
 * moves forward.
 */
async function mediaResumableUpload(
  label: string,
  sessionUri: string,
  file: Deno.FsFile,
  total: number,
  chunkSize: number,
  maxRetries: number,
  retryDelayMs: number,
  secrets: readonly string[],
): Promise<Record<string, unknown>> {
  const allSecrets = [sessionUri, ...secrets];
  let offset = 0;
  let progress = 0;
  let failures = 0;
  let pendingStatusQuery = false;

  while (true) {
    const wasStatusQuery = pendingStatusQuery;
    let outcome: MediaChunkResult;
    if (pendingStatusQuery) {
      outcome = await mediaPut(
        label,
        sessionUri,
        { "Content-Range": "bytes */" + total },
        undefined,
        allSecrets,
      );
    } else if (total === 0) {
      outcome = await mediaPut(
        label,
        sessionUri,
        { "Content-Range": "bytes */0" },
        new Uint8Array(0),
        allSecrets,
      );
    } else {
      const end = Math.min(offset + chunkSize, total);
      const chunk = await mediaReadChunk(file, offset, end - offset);
      outcome = await mediaPut(
        label,
        sessionUri,
        { "Content-Range": "bytes " + offset + "-" + (end - 1) + "/" + total },
        chunk,
        allSecrets,
      );
    }

    if (outcome.kind === "done") return outcome.result;

    let failure: Error;
    let retryAfterMs: number | undefined;
    if (outcome.kind === "incomplete") {
      if (outcome.committed > total) {
        throw new Error(
          label + " session reports " + outcome.committed +
            " bytes committed for a " + total + "-byte file",
        );
      }
      offset = outcome.committed;
      if (outcome.committed > progress) {
        progress = outcome.committed;
        failures = 0;
        // Every byte committed but not finalized: ask for the final status
        // rather than sending an empty, invalid range.
        pendingStatusQuery = total > 0 && offset >= total;
        continue;
      }
      if (wasStatusQuery && offset < total) {
        // The status query answered; resend from the committed offset.
        pendingStatusQuery = false;
        continue;
      }
      failure = new Error(
        label + " made no progress at byte " + offset + " of " + total,
      );
    } else {
      failure = outcome.error;
      retryAfterMs = outcome.retryAfterMs;
    }

    failures++;
    if (failures > maxRetries) {
      throw new Error(
        label + " gave up after " + maxRetries + " retries at byte " + offset +
          " of " + total + ". Last error: " + failure.message,
      );
    }
    const backoff = retryDelayMs * 2 ** (failures - 1);
    await mediaSleep(
      Math.min(retryAfterMs ?? backoff, MEDIA_MAX_RETRY_DELAY_MS),
    );
    pendingStatusQuery = true;
  }
}

/**
 * Upload a local file as the media of a method. Uses the resumable protocol
 * when the method offers it (chunked, resuming after transient failures);
 * otherwise a single streamed request: multipart/related when there is
 * metadata, or the bare media when there is none. Size and type limits are
 * checked before any request is sent. Returns the method's JSON response.
 */
export async function uploadMedia(
  baseUrl: string,
  defaultBaseUrl: string,
  config: MediaMethodConfig,
  upload: MediaUploadSpec,
  params: Record<string, string>,
  options: MediaUploadOptions,
  credentials?: ExplicitGcpCredentials,
): Promise<Record<string, unknown>> {
  const label = config.id + " upload";
  const secrets = mediaSecrets(credentials);
  const chunkSize = options.chunkSizeBytes ?? MEDIA_DEFAULT_CHUNK;
  if (chunkSize <= 0 || chunkSize % MEDIA_CHUNK_QUANTUM !== 0) {
    throw new Error(
      "chunkSizeBytes must be a positive multiple of " + MEDIA_CHUNK_QUANTUM +
        " (256 KiB); got " + chunkSize,
    );
  }
  const contentType = resolveMediaContentType(
    upload.accept,
    options.contentType,
  );
  if (
    options.metadata !== undefined && !upload.resumable && !upload.multipart
  ) {
    throw new Error(
      config.id + " does not accept metadata with an upload; omit metadata",
    );
  }

  const file = await Deno.open(options.sourcePath, { read: true });
  try {
    const stat = await file.stat();
    if (!stat.isFile) throw new Error("sourcePath is not a regular file");
    const total = stat.size;
    if (options.maxBytes !== undefined && total > options.maxBytes) {
      throw new Error(
        "Source is " + total + " bytes, over maxBytes " + options.maxBytes +
          "; nothing was uploaded",
      );
    }
    if (upload.maxSize !== undefined && total > upload.maxSize) {
      throw new Error(
        "Source is " + total + " bytes, over the " + upload.maxSize +
          "-byte limit of " + config.id + "; nothing was uploaded",
      );
    }

    if (upload.resumable) {
      const initUrl = mediaUploadUrl(
        baseUrl,
        defaultBaseUrl,
        config,
        upload,
        params,
        "resumable",
      );
      const headers: Record<string, string> = {
        "X-Upload-Content-Type": contentType,
        "X-Upload-Content-Length": String(total),
      };
      let body: string | undefined;
      if (options.metadata !== undefined) {
        headers["Content-Type"] = "application/json; charset=UTF-8";
        body = JSON.stringify(options.metadata);
      }
      let initResp: Response;
      try {
        initResp = await requestRaw(
          config.httpMethod,
          initUrl,
          { headers, body },
          credentials,
        );
      } catch (error) {
        throw mediaNetworkError(label + " session start", error, secrets);
      }
      if (!initResp.ok) {
        throw await mediaHttpError(label + " session start", initResp, secrets);
      }
      await initResp.body?.cancel();
      const sessionUri = initResp.headers.get("Location");
      if (!sessionUri) {
        throw new Error(
          label + " session start returned HTTP " + initResp.status +
            " without a Location header",
        );
      }
      return await mediaResumableUpload(
        label,
        sessionUri,
        file,
        total,
        chunkSize,
        options.maxRetries ?? MEDIA_DEFAULT_RETRIES,
        options.retryDelayMs ?? MEDIA_DEFAULT_RETRY_DELAY_MS,
        secrets,
      );
    }

    // Simple protocol: one streamed request with an explicit Content-Length,
    // computed up front, so no chunked transfer encoding is used.
    const encoder = new TextEncoder();
    let url: string;
    let headers: Record<string, string>;
    let contentLength: number;
    let stream: ReadableStream<Uint8Array>;
    if (options.metadata !== undefined) {
      const boundary = "swamp_media_" + crypto.randomUUID().replace(/-/g, "");
      const prefix = encoder.encode(
        "--" + boundary + "\r\n" +
          "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
          JSON.stringify(options.metadata) + "\r\n" +
          "--" + boundary + "\r\n" +
          "Content-Type: " + contentType + "\r\n\r\n",
      );
      const suffix = encoder.encode("\r\n--" + boundary + "--\r\n");
      url = mediaUploadUrl(
        baseUrl,
        defaultBaseUrl,
        config,
        upload,
        params,
        "multipart",
      );
      headers = {
        "Content-Type": "multipart/related; boundary=" + boundary,
      };
      contentLength = prefix.byteLength + total + suffix.byteLength;
      stream = mediaFileStream(file, total, prefix, suffix);
    } else {
      url = mediaUploadUrl(
        baseUrl,
        defaultBaseUrl,
        config,
        upload,
        params,
        "media",
      );
      headers = { "Content-Type": contentType };
      contentLength = total;
      stream = mediaFileStream(
        file,
        total,
        new Uint8Array(0),
        new Uint8Array(0),
      );
    }
    let resp: Response;
    try {
      resp = await mediaSendWithLength(
        config.httpMethod,
        url,
        headers,
        contentLength,
        stream,
        credentials,
      );
    } catch (error) {
      if (error instanceof MediaUnretriedAuthError) throw error;
      throw mediaNetworkError(label, error, secrets);
    }
    if (!resp.ok) throw await mediaHttpError(label, resp, secrets);
    return await mediaJsonResult(resp, label, secrets);
  } finally {
    file.close();
  }
}

/**
 * Start a media download and return its body as a stream bounded by
 * maxBytes. The stream errors, rather than ending early, when the body is
 * larger than maxBytes or shorter than its Content-Length, so a truncated
 * download is never stored as complete.
 */
export async function downloadMedia(
  baseUrl: string,
  config: MediaMethodConfig,
  params: Record<string, string>,
  options: MediaDownloadOptions,
  credentials?: ExplicitGcpCredentials,
): Promise<{ stream: ReadableStream<Uint8Array>; contentType: string }> {
  const label = config.id + " download";
  const secrets = mediaSecrets(credentials);
  const url = new URL(buildUrl(baseUrl, config, params));
  if (options.altMedia) url.searchParams.set("alt", "media");

  let resp: Response;
  try {
    resp = await requestRaw(config.httpMethod, url.toString(), {}, credentials);
  } catch (error) {
    throw mediaNetworkError(label, error, secrets);
  }
  if (!resp.ok) throw await mediaHttpError(label, resp, secrets);
  if (!resp.body) throw new Error(label + " returned no body");

  // Content-Length counts encoded bytes; fetch decodes gzip, so it is only
  // a byte count to check when the body is not content-encoded.
  const encoding = (resp.headers.get("Content-Encoding") ?? "identity")
    .trim().toLowerCase();
  const lengthHeader = resp.headers.get("Content-Length");
  const expected = encoding === "identity" && lengthHeader !== null &&
      /^\d+$/.test(lengthHeader.trim())
    ? Number(lengthHeader.trim())
    : undefined;
  const maxBytes = options.maxBytes;
  if (maxBytes !== undefined && expected !== undefined && expected > maxBytes) {
    await resp.body.cancel();
    throw new Error(
      label + " is " + expected + " bytes, over maxBytes " + maxBytes +
        "; nothing was downloaded",
    );
  }

  let received = 0;
  const stream = resp.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        received += chunk.byteLength;
        if (maxBytes !== undefined && received > maxBytes) {
          throw new Error(
            label + " exceeded maxBytes " + maxBytes +
              "; aborted rather than truncated",
          );
        }
        controller.enqueue(chunk);
      },
      flush() {
        if (expected !== undefined && received !== expected) {
          throw new Error(
            label + " ended after " + received + " of " + expected + " bytes",
          );
        }
      },
    }),
  );
  return {
    stream,
    contentType: resp.headers.get("Content-Type") ?? "application/octet-stream",
  };
}
