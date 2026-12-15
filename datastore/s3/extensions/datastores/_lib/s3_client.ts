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

/**
 * Thin wrapper around AWS S3 SDK for datastore operations.
 */

// NOTE: The version pin here is load-bearing. Swamp's bundler pulls extension
// sources without the repo's deno.json, so bare specifiers like
// "@aws-sdk/client-s3" don't resolve at bundle time (rule 7 in CLAUDE.md).
// Keep this pin in sync with the version declared in this extension's
// deno.json for consistent type-checking during local dev.
import {
  CopyObjectCommand,
  type CopyObjectCommandOutput,
  DeleteObjectCommand,
  type DeleteObjectCommandOutput,
  GetObjectCommand,
  type GetObjectCommandOutput,
  HeadBucketCommand,
  type HeadBucketCommandOutput,
  HeadObjectCommand,
  type HeadObjectCommandOutput,
  ListObjectsV2Command,
  type ListObjectsV2CommandOutput,
  PutObjectCommand,
  type PutObjectCommandOutput,
  S3Client as AwsS3Client,
} from "npm:@aws-sdk/client-s3@3.1190.0";
import { defaultProvider } from "npm:@aws-sdk/credential-provider-node@3.973.0";
import { Readable } from "node:stream";
import { SpanStatusCode } from "npm:@opentelemetry/api@1.9.0";
import { Attr, getTracer } from "./tracing.ts";

export interface S3ClientConfig {
  bucket: string;
  prefix?: string;
  region?: string;
  /** Custom S3-compatible endpoint URL (e.g., https://nyc3.digitaloceanspaces.com) */
  endpoint?: string;
  /** Use path-style addressing (bucket in path, not subdomain). Default: false. */
  forcePathStyle?: boolean;
  /**
   * Per-request timeout in milliseconds. Defaults to 30s. Every SDK call
   * is guarded by the request handler's `requestTimeout`, a wall-clock limit
   * on the whole request; a `putObject` with `timeoutScalesWithBody` adds its
   * body's size on top (see {@link scaledTimeoutMs}). The caller's signal
   * still aborts any call. Prevents individual operations from hanging
   * indefinitely on network stalls.
   */
  defaultRequestTimeoutMs?: number;
  /**
   * Timeout in milliseconds for each attempt to fetch credentials from the
   * instance or container metadata service. Defaults to 2s; the SDK's own
   * default is 1s. `SWAMP_S3_CREDENTIAL_TIMEOUT_MS` overrides it.
   */
  credentialTimeoutMs?: number;
  /**
   * How many times a failed metadata-service credential fetch is retried.
   * Defaults to 2; the SDK's own default is 0.
   * `SWAMP_S3_CREDENTIAL_MAX_RETRIES` overrides it.
   */
  credentialMaxRetries?: number;
}

const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;
export const DEFAULT_CREDENTIAL_TIMEOUT_MS = 2_000;
export const DEFAULT_CREDENTIAL_MAX_RETRIES = 2;

/** Attempts `S3Client.run` makes when credentials cannot be loaded. */
const CREDENTIAL_RETRY_MAX_ATTEMPTS = 4;
const CREDENTIAL_RETRY_BASE_DELAY_MS = 250;
/**
 * The most time `S3Client.run` spends retrying credential loads, when the
 * request timeout is longer. On a host with no credentials at all and a
 * metadata endpoint that never answers, each load waits out every IMDS
 * timeout; this keeps such a misconfiguration from stalling each operation
 * for a whole request timeout.
 */
const CREDENTIAL_RETRY_BUDGET_MS = 10_000;
/**
 * The shortest gap between two forced credential refreshes of one shared
 * provider. A rejection that persists (a revoked key, a bad secret) would
 * otherwise re-run the whole chain, IMDS included, on every operation.
 */
const FORCED_REFRESH_INTERVAL_MS = 10_000;

type CredentialProvider = ReturnType<typeof defaultProvider>;

/**
 * One credential provider per process for each distinct chain shape, shared
 * by every S3Client (swamp-club #5729).
 *
 * The datastore makes an S3Client for each lock, sync service, store and
 * verifier, and each AWS SDK client otherwise builds its own default chain
 * with its own cache. On an EC2 instance profile that sent IMDS a token PUT
 * and two GETs per client, and with several concurrent runs IMDS throttled
 * them. `defaultProvider` is memoized: concurrent callers share one in-flight
 * resolution, IMDS is asked again only near expiry, a failed resolution is
 * not cached, and a failed refresh near expiry keeps the old credentials.
 *
 * Every request asks the shared provider (it is marked memoized, so the SDK
 * client does not cache its answer again), and the provider answers from its
 * own cache. That lets `S3Client.run` force one refresh when S3 rejects the
 * credentials, so rotated static keys and a changed profile are picked up
 * without restarting a long-running process.
 *
 * The key holds only the non-secret options that shape the chain, never
 * credential values. Entries are never pruned: a process sees one entry per
 * region, profile and credential-file combination it uses, which is a small
 * set in practice.
 */
const sharedCredentialProviders = new Map<string, CredentialProvider>();

export function sharedCredentialProvider(opts: {
  region?: string;
  timeoutMs: number;
  maxRetries: number;
}): CredentialProvider {
  // AWS_PROFILE and the shared file paths select which credentials the chain
  // loads, so a process that changes them gets a provider of its own. Like
  // the rest of the key they are not secret.
  const key = [
    opts.region ?? "",
    opts.timeoutMs,
    opts.maxRetries,
    readEnv("AWS_PROFILE") ?? "",
    readEnv("AWS_CONFIG_FILE") ?? "",
    readEnv("AWS_SHARED_CREDENTIALS_FILE") ?? "",
  ].join("|");
  let provider = sharedCredentialProviders.get(key);
  if (!provider) {
    const chain = defaultProvider({
      timeout: opts.timeoutMs,
      maxRetries: opts.maxRetries,
      // Re-read ~/.aws/config and ~/.aws/credentials whenever the chain runs
      // (first use, near expiry, or a forced refresh), so rotated keys in
      // those files are picked up. The SDK otherwise caches them for the
      // life of the process.
      ignoreCache: true,
      // Providers that call STS (web identity, assume-role profiles) take
      // their region from here when a refresh is forced outside a request.
      ...(opts.region ? { parentClientConfig: { region: opts.region } } : {}),
    });
    provider = Object.assign(
      (options?: Parameters<CredentialProvider>[0]) => chain(options),
      { memoized: true as const },
    );
    sharedCredentialProviders.set(key, provider);
  }
  return provider;
}

/**
 * Forgets every shared credential provider. Tests only: a provider caches
 * static environment credentials for the life of the process, and tests
 * change the environment between cases.
 */
export function resetSharedCredentialProvidersForTests(): void {
  sharedCredentialProviders.clear();
}

/** Reads an env var, or undefined when it is unset or unreadable. */
function readEnv(name: string): string | undefined {
  try {
    return Deno.env.get(name);
  } catch {
    return undefined;
  }
}

/** Forced-refresh bookkeeping for one shared provider. */
interface RefreshState {
  lastForcedAt: number;
  inFlight?: Promise<void>;
}

const refreshStates = new WeakMap<CredentialProvider, RefreshState>();

function refreshStateOf(provider: CredentialProvider): RefreshState {
  let state = refreshStates.get(provider);
  if (!state) {
    state = { lastForcedAt: Number.NEGATIVE_INFINITY };
    refreshStates.set(provider, state);
  }
  return state;
}

type CredentialIdentity = { accessKeyId: string; sessionToken?: string };

/**
 * The credentials each command's last attempt was signed with, keyed by the
 * command. A rejected attempt compares the provider's current answer
 * with these, so it replays whenever the credentials have changed since it
 * was signed, whether a concurrent operation forced a refresh or the
 * provider renewed them near expiry.
 */
const signedIdentities = new WeakMap<object, CredentialIdentity>();

/**
 * The credentials `command`'s last attempt was signed with, if the capture
 * middleware saw them.
 *
 * Exported for unit tests; not part of the public extension API. The capture
 * reads SDK-internal context fields, and a test asserting it still finds them
 * is what keeps an SDK upgrade from silently switching refresh-and-replay off.
 */
export function signedIdentityForTests(
  command: object,
): CredentialIdentity | undefined {
  return signedIdentities.get(command);
}

/**
 * Records the identity the SDK resolved for a request. Exported for unit
 * tests; not part of the public extension API. It is on the context
 * from the serialize step on, so this reads it before the request is signed.
 */
export function installSignedIdentityCapture(client: AwsS3Client): void {
  client.middlewareStack.add(
    (next, context) => (args) => {
      // Smithy keeps the resolved auth scheme, and the command being sent,
      // under its own context key. The middleware's args carry a copy of the
      // input, so the command object is the key.
      const smithy = (context as {
        __smithy_context?: {
          commandInstance?: unknown;
          selectedHttpAuthScheme?: { identity?: unknown };
        };
      }).__smithy_context;
      const identity = smithy?.selectedHttpAuthScheme?.identity as
        | CredentialIdentity
        | undefined;
      const command = smithy?.commandInstance;
      if (identity?.accessKeyId && command && typeof command === "object") {
        signedIdentities.set(command, identity);
      }
      return next(args);
    },
    { step: "finalizeRequest", name: "swampSignedIdentityCapture" },
  );
}

/** The jittered backoff before credential-load attempt `attempt + 1`. */
function credentialRetryDelay(attempt: number): number {
  const raw = CREDENTIAL_RETRY_BASE_DELAY_MS * 2 ** (attempt - 1);
  return Math.floor(raw * (0.75 + Math.random() * 0.5));
}

/** True when two credential answers are the same credentials. */
function sameCredentials(
  a: { accessKeyId: string; sessionToken?: string } | undefined,
  b: { accessKeyId: string; sessionToken?: string } | undefined,
): boolean {
  return a?.accessKeyId === b?.accessKeyId &&
    a?.sessionToken === b?.sessionToken;
}

/** Reads an integer env override, ignoring it when absent or out of range. */
function parseEnvInt(
  name: string,
  min: number,
  max: number,
): number | undefined {
  try {
    const v = Deno.env.get(name);
    if (!v) return undefined;
    const n = Number(v);
    if (!Number.isInteger(n) || n < min || n > max) return undefined;
    return n;
  } catch {
    return undefined;
  }
}

/**
 * The metadata-service credential options a client uses: the env override
 * when it is set and in range, then the config, then the default.
 */
export function resolveCredentialOptions(
  config: Pick<S3ClientConfig, "credentialTimeoutMs" | "credentialMaxRetries">,
): { timeoutMs: number; maxRetries: number } {
  return {
    timeoutMs: parseEnvInt("SWAMP_S3_CREDENTIAL_TIMEOUT_MS", 1000, 60_000) ??
      config.credentialTimeoutMs ?? DEFAULT_CREDENTIAL_TIMEOUT_MS,
    maxRetries: parseEnvInt("SWAMP_S3_CREDENTIAL_MAX_RETRIES", 0, 10) ??
      config.credentialMaxRetries ?? DEFAULT_CREDENTIAL_MAX_RETRIES,
  };
}

/** Resolves after `ms`, or rejects with the signal's reason when it aborts. */
function abortableDelay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

/**
 * The slowest link a size-scaled upload is given time for: swamp's own floor
 * for serve requests. A 16 MiB chunk gets 64 s on top of the flat timeout.
 */
export const UPLOAD_FLOOR_BYTES_PER_SEC = 256 * 1024;

/**
 * A deadline for sending `bytes`: the flat request timeout plus the time the
 * body takes at {@link UPLOAD_FLOOR_BYTES_PER_SEC}.
 */
export function scaledTimeoutMs(baseMs: number, bytes: number): number {
  return baseMs + Math.ceil(bytes * 1000 / UPLOAD_FLOOR_BYTES_PER_SEC);
}

/** Options for {@link S3Client.putObject}. */
export interface PutObjectOptions {
  /**
   * Add the body's size at {@link UPLOAD_FLOOR_BYTES_PER_SEC} to the request
   * timeout, so a large body on a slow link can finish. Off by default.
   */
  timeoutScalesWithBody?: boolean;
}

export interface S3ListEntry {
  key: string;
  size: number;
  etag?: string;
  lastModified?: Date;
}

export interface S3ListResult {
  entries: S3ListEntry[];
  truncated: boolean;
  continuationToken?: string;
}

/** Max bytes of response body displayed in the error preview string. */
const ERROR_BODY_PREVIEW_BYTES = 256;

/**
 * Hard cap on how many bytes we read from an error response body before
 * abandoning the stream. Real S3-compatible error bodies are <10KB; this
 * protects against a buggy/adversarial server returning a huge body on 4xx.
 * If the cap is hit, the SDK deserializer will see a truncated body and
 * fail — we still surface status/requestId/preview, which is enough.
 */
const MAX_ERROR_BODY_BYTES = 64 * 1024;

/**
 * Error thrown by `S3Client` operations. Preserves the original SDK error's
 * `name` (so existing checks like `error.name === "NotFound"` keep working),
 * sets `cause` to the original, and exposes HTTP-level detail that the SDK's
 * XML deserializer normally hides behind a generic "UnknownError".
 */
export class S3OperationError extends Error {
  override readonly name: string;
  readonly httpStatusCode: number | undefined;
  readonly code: string | undefined;
  readonly requestId: string | undefined;
  readonly bodyPreview: string | undefined;

  constructor(
    message: string,
    opts: {
      name: string;
      cause: unknown;
      httpStatusCode: number | undefined;
      code: string | undefined;
      requestId: string | undefined;
      bodyPreview: string | undefined;
    },
  ) {
    super(message, { cause: opts.cause });
    this.name = opts.name;
    this.httpStatusCode = opts.httpStatusCode;
    this.code = opts.code;
    this.requestId = opts.requestId;
    this.bodyPreview = opts.bodyPreview;
  }
}

/**
 * How a failure says an object is missing. `"key"`: S3 named the key itself
 * missing (`NoSuchKey`). `"ambiguous"`: a 404 that cannot tell a missing key
 * from a missing bucket, as a HeadObject answers (no body, so `NotFound`) or
 * a 404 whose body is not XML. `undefined`: not a missing-object answer at
 * all, `NoSuchBucket`, a 403 and every other failure included, which must
 * never read as missing.
 */
export function s3NotFoundKind(
  err: unknown,
): "key" | "ambiguous" | undefined {
  if (!(err instanceof Error)) return undefined;
  const code = err instanceof S3OperationError ? err.code : undefined;
  if (err.name === "NoSuchBucket" || code === "NoSuchBucket") return undefined;
  if (err.name === "NoSuchKey" || code === "NoSuchKey") return "key";
  if (err.name === "NotFound") return "ambiguous";
  if (err instanceof S3OperationError && err.httpStatusCode === 404) {
    return "ambiguous";
  }
  return undefined;
}

/**
 * Settles an ambiguous 404 for `key`: a listing answers 200 only for a bucket
 * that exists, and needs no permission a sync does not already use. Resolves
 * when the bucket is there, so the key is missing; otherwise rejects, a
 * failure of the listing rethrown as it is so a caller still sees an abort,
 * a timeout or the HTTP status.
 */
export async function confirmS3KeyMissing(
  s3: S3Client,
  key: string,
  cause: unknown,
  signal?: AbortSignal,
): Promise<void> {
  try {
    await s3.listObjects(key, undefined, signal);
  } catch (error) {
    if (s3NotFoundKind(error) === undefined) throw error;
    throw new Error(
      `S3 answered 404 for ${JSON.stringify(key)}, but the bucket could not ` +
        `be confirmed, so the object is not known to be missing`,
      { cause },
    );
  }
}

/**
 * Thrown by `putObjectIfMatch` when the endpoint cannot do an If-Match
 * compare-and-swap in either ETag form. Callers treat it like
 * NotImplemented and fall back to unconditional writes. Not an
 * `S3OperationError`, so `isRetryableError` never retries it.
 */
export class IfMatchUnsupportedError extends Error {
  override readonly name = "IfMatchUnsupportedError";
}

/** True when `error` means If-Match compare-and-swap is unavailable. */
export function isIfMatchUnsupported(error: unknown): boolean {
  return error instanceof IfMatchUnsupportedError ||
    (error instanceof Error &&
      (error.name === "NotImplemented" ||
        (error instanceof S3OperationError && error.httpStatusCode === 501)));
}

/** Strips one pair of surrounding double quotes from an ETag. */
export function unquoteETag(etag: string): string {
  return etag.length >= 2 && etag.startsWith('"') && etag.endsWith('"')
    ? etag.slice(1, -1)
    : etag;
}

/**
 * Conditional-write probe objects live under `_control/`, which
 * `isInternalCacheFile` already filters out of cache hydration — an object
 * left behind by a rejected DeleteObject can't surface as a phantom data
 * file.
 */
export const PROBE_PREFIX = "_control/conditional-write-probe-";

/** An ETag that cannot match any live object, for stale If-Match probes. */
export const STALE_ETAG = '"00000000000000000000000000000000"';

const PROBE_BODY = new TextEncoder().encode("swamp conditional-write probe");

type ConditionalPutResult =
  | { outcome: "accepted"; etag?: string }
  /** 412: the precondition did not hold. */
  | { outcome: "rejected" }
  /** 409: a concurrent conditional write to the same key. */
  | { outcome: "conflict" }
  | { outcome: "unsupported"; error: unknown };

import {
  classifyAwsCredentialError,
  deriveAwsErrorCode,
  deriveAwsErrorMessage,
  formatAwsCredentialHint,
  PREFLIGHT_TIMEOUT_MS,
  preflightCredentials as runPreflightCredentials,
} from "./aws_credentials.ts";
export {
  type AwsCredentialErrorKind,
  classifyAwsCredentialError,
  deriveAwsErrorCode,
  deriveAwsErrorMessage,
  formatAwsCredentialHint,
  PREFLIGHT_TIMEOUT_MS,
} from "./aws_credentials.ts";

/**
 * Drain a Node Readable into a Uint8Array, capped at `maxBytes`. The AWS
 * SDK's default Node request handler (used under Deno-npm) returns an
 * IncomingMessage, which is an async-iterable Readable. Returns the
 * collected bytes and whether the stream exceeded the cap.
 */
async function collectBodyBytes(
  body: AsyncIterable<Uint8Array>,
  maxBytes: number,
): Promise<{ bytes: Uint8Array; truncated: boolean }> {
  const chunks: Uint8Array[] = [];
  let total = 0;
  let truncated = false;
  for await (const chunk of body) {
    const bytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
    const remaining = maxBytes - total;
    if (bytes.length > remaining) {
      chunks.push(bytes.subarray(0, remaining));
      total = maxBytes;
      truncated = true;
      break;
    }
    chunks.push(bytes);
    total += bytes.length;
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return { bytes: out, truncated };
}

/** First N bytes of a buffer, decoded as UTF-8 with a truncation suffix. */
function decodePreview(
  bytes: Uint8Array,
  max: number,
  streamTruncated: boolean,
): string {
  const overflow = bytes.length > max;
  const slice = overflow ? bytes.subarray(0, max) : bytes;
  const text = new TextDecoder("utf-8", { fatal: false }).decode(slice);
  if (overflow) return `${text}…(${bytes.length - max}+ more bytes)`;
  if (streamTruncated) return `${text}…(stream exceeded cap)`;
  return text;
}

/**
 * Install a deserialize-step middleware that captures a preview of the
 * response body on error statuses (>= 400) before the SDK's XML
 * deserializer consumes it. The preview is stashed as a non-enumerable
 * `__errorBodyPreview` property on the HttpResponse, which later becomes
 * `error.$response.__errorBodyPreview` on SDK-thrown errors.
 *
 * Uses the SDK's `middlewareStack.add` — `next` and `args` are typed via
 * contextual inference from that signature, so no explicit middleware-type
 * imports are needed.
 */
function installErrorBodyCapture(client: AwsS3Client): void {
  client.middlewareStack.add(
    (next) => async (args) => {
      const result = await next(args);
      const resp = (result as { response?: unknown }).response as {
        statusCode?: number;
        body?: AsyncIterable<Uint8Array> | Uint8Array | null;
      } | undefined;
      if (
        resp && typeof resp.statusCode === "number" &&
        resp.statusCode >= 400 && resp.body != null &&
        typeof (resp.body as { [Symbol.asyncIterator]?: unknown })[
            Symbol.asyncIterator
          ] === "function"
      ) {
        try {
          const { bytes, truncated } = await collectBodyBytes(
            resp.body as AsyncIterable<Uint8Array>,
            MAX_ERROR_BODY_BYTES,
          );
          Object.defineProperty(resp, "__errorBodyPreview", {
            value: decodePreview(bytes, ERROR_BODY_PREVIEW_BYTES, truncated),
            enumerable: false,
            configurable: true,
          });
          // Replay the bytes so the SDK deserializer still runs. If we hit
          // the cap, the replay is truncated — acceptable because we only
          // read a valid-XML error body fully when it's under 64KB.
          resp.body = Readable.from([bytes]);
        } catch {
          // Body capture is best-effort. If we can't buffer, fall through
          // and let the SDK deserializer see whatever it sees.
        }
      }
      return result;
    },
    {
      step: "deserialize",
      priority: "low",
      name: "swampS3ErrorBodyCapture",
    },
  );
}

/**
 * Thin S3 client wrapper for datastore operations.
 */
export class S3Client {
  private readonly client: AwsS3Client;
  private readonly bucket: string;
  private readonly prefix: string;
  private readonly defaultRequestTimeoutMs: number;
  /** How `putObjectIfMatch` sends ETags; see its doc comment. */
  private ifMatchForm: "quoted" | "unquoted" | "unsupported" = "quoted";
  private ifMatchProbe: Promise<"unquoted" | "unsupported"> | undefined;
  /** The process-wide credential provider this client signs with. */
  private readonly credentials: CredentialProvider;
  /** How long `preflightCredentials` waits for credentials to load. */
  private readonly preflightTimeoutMs: number;

  constructor(config: S3ClientConfig) {
    const envTimeout = S3Client.parseEnvTimeout();
    this.defaultRequestTimeoutMs = envTimeout ??
      config.defaultRequestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;

    const credentialOptions = resolveCredentialOptions(config);
    this.credentials = sharedCredentialProvider({
      region: config.region,
      ...credentialOptions,
    });
    this.preflightTimeoutMs = Math.max(
      PREFLIGHT_TIMEOUT_MS,
      Math.min(this.defaultRequestTimeoutMs, CREDENTIAL_RETRY_BUDGET_MS) +
        credentialOptions.timeoutMs,
    );
    this.client = new AwsS3Client({
      region: config.region,
      credentials: this.credentials,
      // Retries live at the cache-sync layer (see s3_cache_sync.ts) where
      // backoff, jitter, and error classification are deterministic and
      // observable. SDK-level retries would obscure that and also fight
      // our per-request timeout (retrying a timed-out request 3× with
      // exponential backoff turns a 30s timeout into minutes of hang).
      maxAttempts: 1,
      // Per-request HTTP timeout: guards against stalled connections at
      // the socket layer. Primary timeout defense — works regardless of
      // whether callers pass an AbortSignal. AWS SDK accepts a plain
      // object here and wraps it into a NodeHttpHandler internally.
      // `throwOnRequestTimeout` promotes the smithy handler's default
      // warn-only behavior to a proper TimeoutError so wrapError can
      // surface it and the retry layer (DEF-2) can classify it.
      requestHandler: {
        requestTimeout: this.defaultRequestTimeoutMs,
        throwOnRequestTimeout: true,
      },
      ...(config.endpoint ? { endpoint: config.endpoint } : {}),
      ...(config.forcePathStyle != null
        ? { forcePathStyle: config.forcePathStyle }
        : {}),
    });
    installErrorBodyCapture(this.client);
    installSignedIdentityCapture(this.client);
    this.bucket = config.bucket;
    this.prefix = config.prefix ?? "";
  }

  private static parseEnvTimeout(): number | undefined {
    try {
      const v = Deno.env.get("SWAMP_S3_REQUEST_TIMEOUT_MS");
      if (!v) return undefined;
      const n = Number(v);
      if (!Number.isFinite(n) || n < 1000 || n > 600_000) return undefined;
      return n;
    } catch {
      return undefined;
    }
  }

  private fullKey(key: string): string {
    return this.prefix ? `${this.prefix}/${key}` : key;
  }

  /**
   * Send an SDK command and rethrow failures as `S3OperationError` with
   * status, code, requestId, body preview, and an auth hint on 401/403.
   * The original error's `name` is preserved so callers that match on
   * `error.name === "NotFound"` / `"PreconditionFailed"` keep working.
   *
   * Overloaded per-command so each call site gets a precisely-typed
   * response without casts.
   */
  private run(
    op: string,
    cmd: HeadBucketCommand,
    signal?: AbortSignal,
  ): Promise<HeadBucketCommandOutput>;
  private run(
    op: string,
    cmd: HeadObjectCommand,
    signal?: AbortSignal,
  ): Promise<HeadObjectCommandOutput>;
  private run(
    op: string,
    cmd: GetObjectCommand,
    signal?: AbortSignal,
  ): Promise<GetObjectCommandOutput>;
  private run(
    op: string,
    cmd: PutObjectCommand,
    signal?: AbortSignal,
    requestTimeoutMs?: number,
  ): Promise<PutObjectCommandOutput>;
  private run(
    op: string,
    cmd: DeleteObjectCommand,
    signal?: AbortSignal,
  ): Promise<DeleteObjectCommandOutput>;
  private run(
    op: string,
    cmd: CopyObjectCommand,
    signal?: AbortSignal,
  ): Promise<CopyObjectCommandOutput>;
  private run(
    op: string,
    cmd: ListObjectsV2Command,
    signal?: AbortSignal,
  ): Promise<ListObjectsV2CommandOutput>;
  private async run(
    op: string,
    cmd:
      | HeadBucketCommand
      | HeadObjectCommand
      | GetObjectCommand
      | PutObjectCommand
      | CopyObjectCommand
      | DeleteObjectCommand
      | ListObjectsV2Command,
    signal?: AbortSignal,
    requestTimeoutMs: number = this.defaultRequestTimeoutMs,
  ): Promise<
    | HeadBucketCommandOutput
    | HeadObjectCommandOutput
    | GetObjectCommandOutput
    | PutObjectCommandOutput
    | CopyObjectCommandOutput
    | DeleteObjectCommandOutput
    | ListObjectsV2CommandOutput
  > {
    return await getTracer().startActiveSpan(`S3 ${op}`, async (span) => {
      span.setAttributes({
        [Attr.RPC_SYSTEM]: "aws-api",
        [Attr.RPC_SERVICE]: "S3",
        [Attr.RPC_METHOD]: op,
        [Attr.AWS_S3_BUCKET]: this.bucket,
      });

      const inputKey = (cmd as { input?: { Key?: string } }).input?.Key;
      if (inputKey) {
        const logicalKey = this.prefix && inputKey.startsWith(this.prefix + "/")
          ? inputKey.slice(this.prefix.length + 1)
          : inputKey;
        span.setAttribute(Attr.AWS_S3_KEY, logicalKey);
      }

      // A per-call requestTimeout replaces the handler's flat one for this
      // request only (smithy HttpHandlerOptions).
      const opts = {
        ...(signal ? { abortSignal: signal } : {}),
        ...(requestTimeoutMs !== this.defaultRequestTimeoutMs
          ? { requestTimeout: requestTimeoutMs }
          : {}),
      };
      // Credentials that cannot be loaded are retried here, where every
      // operation passes (swamp-club #5729). It is safe for every command,
      // conditional writes included: the credential load fails before the
      // request is signed, so nothing reached S3 and the body was never read.
      // Replaying the same command is therefore exact, and bodies are not
      // cloned. Retrying stops after CREDENTIAL_RETRY_MAX_ATTEMPTS, when the
      // caller's signal aborts, or when the next backoff would end past the
      // budget (one request timeout, at most CREDENTIAL_RETRY_BUDGET_MS) since
      // the first attempt. The budget decides whether another attempt starts;
      // it does not cut short a credential load already under way, which can
      // overrun it by one load.
      //
      // Credentials that S3 rejects get one forced refresh: if the provider
      // then answers with different credentials (rotated keys, a changed
      // profile, renewed temporary credentials), the command is replayed once.
      // That is safe for the same reason: S3 refused the request at
      // authentication, before acting on it.
      const credentialDeadline = Date.now() +
        Math.min(requestTimeoutMs, CREDENTIAL_RETRY_BUDGET_MS);
      let refreshedRejected = false;
      try {
        let result:
          | HeadBucketCommandOutput
          | HeadObjectCommandOutput
          | GetObjectCommandOutput
          | PutObjectCommandOutput
          | CopyObjectCommandOutput
          | DeleteObjectCommandOutput
          | ListObjectsV2CommandOutput;

        for (let attempt = 1;; attempt++) {
          try {
            signedIdentities.delete(cmd);
            result = await this.send(cmd, opts);
            break;
          } catch (err) {
            const rejection = refreshedRejected
              ? undefined
              : S3Client.credentialRejection(err);
            if (rejection) {
              refreshedRejected = true;
              if (
                !signal?.aborted &&
                await this.refreshRejectedCredentials(
                  signedIdentities.get(cmd),
                  rejection === "definite",
                  credentialDeadline,
                  signal,
                )
              ) {
                span.addEvent("credential refresh", {
                  "error.message": err instanceof Error
                    ? err.message
                    : String(err),
                });
                continue;
              }
              throw err;
            }
            if (
              attempt >= CREDENTIAL_RETRY_MAX_ATTEMPTS ||
              !S3Client.isCredentialLoadFailure(err)
            ) {
              throw err;
            }
            const delay = credentialRetryDelay(attempt);
            if (Date.now() + delay >= credentialDeadline) throw err;
            span.addEvent("credential retry", {
              "retry.attempt": attempt,
              "error.message": err instanceof Error ? err.message : String(err),
            });
            await abortableDelay(delay, signal);
          }
        }

        const meta = (result as {
          $metadata?: { httpStatusCode?: number; requestId?: string };
        })
          .$metadata;
        if (meta?.httpStatusCode != null) {
          span.setAttribute(
            Attr.HTTP_RESPONSE_STATUS_CODE,
            meta.httpStatusCode,
          );
        }
        if (meta?.requestId) {
          span.setAttribute(Attr.AWS_REQUEST_ID, meta.requestId);
        }

        return result;
      } catch (err) {
        if (err instanceof Error) {
          span.setStatus({ code: SpanStatusCode.ERROR, message: err.message });
          span.recordException(err);
          span.setAttribute(Attr.ERROR_TYPE, err.name);
        }
        throw this.wrapError(op, err, inputKey, requestTimeoutMs);
      } finally {
        span.end();
      }
    });
  }

  /** One SDK send, narrowed per command type for the client's overloads. */
  private send(
    cmd:
      | HeadBucketCommand
      | HeadObjectCommand
      | GetObjectCommand
      | PutObjectCommand
      | CopyObjectCommand
      | DeleteObjectCommand
      | ListObjectsV2Command,
    opts: { abortSignal?: AbortSignal; requestTimeout?: number },
  ): Promise<
    | HeadBucketCommandOutput
    | HeadObjectCommandOutput
    | GetObjectCommandOutput
    | PutObjectCommandOutput
    | CopyObjectCommandOutput
    | DeleteObjectCommandOutput
    | ListObjectsV2CommandOutput
  > {
    if (cmd instanceof HeadBucketCommand) {
      return this.client.send(cmd, opts);
    } else if (cmd instanceof HeadObjectCommand) {
      return this.client.send(cmd, opts);
    } else if (cmd instanceof GetObjectCommand) {
      return this.client.send(cmd, opts);
    } else if (cmd instanceof PutObjectCommand) {
      return this.client.send(cmd, opts);
    } else if (cmd instanceof CopyObjectCommand) {
      return this.client.send(cmd, opts);
    } else if (cmd instanceof DeleteObjectCommand) {
      return this.client.send(cmd, opts);
    } else {
      return this.client.send(cmd, opts);
    }
  }

  /**
   * True when the SDK could not load credentials, so the request was never
   * sent. Such an error carries no HTTP status.
   */
  private static isCredentialLoadFailure(err: unknown): boolean {
    if (!(err instanceof Error)) return false;
    const e = err as Error & { $metadata?: { httpStatusCode?: number } };
    if (e.$metadata?.httpStatusCode != null) return false;
    return classifyAwsCredentialError(
      deriveAwsErrorCode(e),
      undefined,
      deriveAwsErrorMessage(e),
    ) === "credentials-unavailable";
  }

  /**
   * Whether S3 refused the request's credentials themselves, as opposed to
   * what they are allowed to do. "definite": an unknown or rotated key, a bad
   * signature, or expired temporary credentials. "possible": a 403 without a
   * readable error code, which is what a HEAD always returns (it has no body)
   * and which a rejected key and a permission denial (a missing key without
   * s3:ListBucket, say) both produce, whatever the command. AccessDenied is a
   * permission answer and is neither.
   */
  private static credentialRejection(
    err: unknown,
  ): "definite" | "possible" | undefined {
    if (!(err instanceof Error)) return undefined;
    const e = err as Error & { $metadata?: { httpStatusCode?: number } };
    const status = e.$metadata?.httpStatusCode;
    if (status == null) return undefined;
    const code = deriveAwsErrorCode(e);
    if (code === "AccessDenied") return undefined;
    if (
      status === 403 &&
      (code === undefined || code === "Forbidden" || code === "Unknown")
    ) {
      return "possible";
    }
    const kind = classifyAwsCredentialError(
      code,
      status,
      deriveAwsErrorMessage(e),
    );
    return kind === "credentials-rejected" || kind === "token-expired"
      ? "definite"
      : undefined;
  }

  /**
   * Loads credentials through the shared provider with the retry policy of
   * `run`, so the preflight tolerates a slow or briefly failing metadata
   * service as an S3 operation would. The final failure is wrapped like any
   * S3 error, credential hint included.
   */
  private async loadCredentials(signal?: AbortSignal): Promise<void> {
    const deadline = Date.now() +
      Math.min(this.defaultRequestTimeoutMs, CREDENTIAL_RETRY_BUDGET_MS);
    for (let attempt = 1;; attempt++) {
      try {
        await this.credentials();
        return;
      } catch (err) {
        const delay = credentialRetryDelay(attempt);
        if (
          attempt >= CREDENTIAL_RETRY_MAX_ATTEMPTS ||
          !S3Client.isCredentialLoadFailure(err) ||
          Date.now() + delay >= deadline
        ) {
          throw this.wrapError("preflightCredentials", err);
        }
        await abortableDelay(delay, signal);
      }
    }
  }

  /**
   * After S3 rejected the credentials `signedWith`: true when the shared
   * provider now answers with different credentials, so a replay can
   * succeed. When it still answers with the rejected ones and `mayForce`
   * (the rejection was definite), this forces one refresh, coalesced with
   * any already running and at most once per FORCED_REFRESH_INTERVAL_MS per
   * provider. A possible rejection only compares, which costs no request.
   *
   * The wait for a forced refresh ends at `deadline` (the operation's
   * credential retry budget) or when `signal` aborts, whichever is first; the
   * refresh itself carries on for whoever needs it next, and this attempt is
   * not replayed.
   */
  private async refreshRejectedCredentials(
    signedWith: CredentialIdentity | undefined,
    mayForce: boolean,
    deadline: number,
    signal?: AbortSignal,
  ): Promise<boolean> {
    if (!signedWith) return false;
    const changed = async () => {
      try {
        return !sameCredentials(await this.credentials(), signedWith);
      } catch {
        return false;
      }
    };
    if (await changed()) return true;
    if (!mayForce) return false;
    const state = refreshStateOf(this.credentials);
    if (!state.inFlight) {
      if (Date.now() - state.lastForcedAt < FORCED_REFRESH_INTERVAL_MS) {
        return false;
      }
      state.lastForcedAt = Date.now();
      state.inFlight = this.credentials({ forceRefresh: true })
        // A failed chain keeps the old credentials, and the caller's error.
        .then(() => {}, () => {})
        .finally(() => {
          state.inFlight = undefined;
        });
    }
    const waited = new AbortController();
    const stopWaiting = () => waited.abort();
    signal?.addEventListener("abort", stopWaiting, { once: true });
    try {
      const finished = await Promise.race([
        state.inFlight.then(() => true),
        abortableDelay(Math.max(0, deadline - Date.now()), waited.signal)
          .then(() => false, () => false),
      ]);
      if (!finished) return false;
    } finally {
      signal?.removeEventListener("abort", stopWaiting);
      waited.abort();
    }
    return await changed();
  }

  private wrapError(
    op: string,
    err: unknown,
    key?: string,
    timeoutMs: number = this.defaultRequestTimeoutMs,
  ): Error {
    if (!(err instanceof Error)) return new Error(String(err));
    const e = err as Error & {
      $metadata?: { httpStatusCode?: number; requestId?: string };
      $response?: { __errorBodyPreview?: string };
      Code?: string;
    };
    const status = e.$metadata?.httpStatusCode;
    const requestId = e.$metadata?.requestId;
    const code = deriveAwsErrorCode(e);
    const preview = e.$response?.__errorBodyPreview;

    const credentialKind = classifyAwsCredentialError(
      code,
      status,
      deriveAwsErrorMessage(e),
    );
    const credentialHint = formatAwsCredentialHint(
      credentialKind,
      Deno.env.get("AWS_PROFILE"),
      "Datastore",
    );

    const parts: string[] = [];
    // Front-load the swamp-flavoured hint so the user sees the cause and
    // remediation before the SDK's framing of the failure.
    if (credentialHint) parts.push(credentialHint);
    parts.push(`S3 ${op} failed`);
    if (key) parts.push(`key=${key}`);
    // Signal-triggered aborts carry no HTTP status; surface the timeout
    // context so callers can distinguish "timed out" from "service 5xx".
    // `AbortSignal.timeout()` triggers a DOMException with name
    // "TimeoutError"; an external AbortSignal triggers "AbortError".
    if (e.name === "TimeoutError") {
      parts.push(`timed out after ${timeoutMs}ms`);
    } else if (e.name === "AbortError") {
      parts.push("aborted");
    }
    if (status != null) parts.push(`HTTP ${status}`);
    if (code && code !== "Unknown") parts.push(code);
    const rawMsg = e.message && e.message !== "UnknownError" ? e.message : "";
    if (rawMsg) parts.push(`— ${rawMsg}`);
    // The generic 401/403 hint stays as a fallback for non-credential auth
    // failures (e.g. BucketRegionMismatch surfaced as 403). Skip it when the
    // credential classifier already produced a more specific hint.
    if ((status === 401 || status === 403) && credentialKind === "other") {
      parts.push(
        "(check AWS credentials — profile, env vars, or credential provider — and endpoint configuration)",
      );
    }
    if (requestId) parts.push(`[requestId=${requestId}]`);
    if (preview) parts.push(`bodyPreview=${JSON.stringify(preview)}`);

    return new S3OperationError(parts.join(" "), {
      name: e.name,
      cause: e,
      httpStatusCode: status,
      code,
      requestId,
      bodyPreview: preview,
    });
  }

  /** Checks if the bucket exists and is accessible. */
  async headBucket(signal?: AbortSignal): Promise<void> {
    await this.run(
      "headBucket",
      new HeadBucketCommand({ Bucket: this.bucket }),
      signal,
    );
  }

  async preflightCredentials(signal?: AbortSignal): Promise<void> {
    return await getTracer().startActiveSpan(
      "S3 preflightCredentials",
      async (span) => {
        try {
          // Two phases. Loading credentials gets the tolerance this client is
          // configured with (the retry budget plus one more metadata
          // timeout), so a slow metadata service is not cut off at 3s. The
          // bucket probe then runs on cached credentials and keeps the fixed
          // limit, so a stalled endpoint is still caught quickly.
          // When the phase times out, stop its retry loop rather than leave
          // it asking the provider in the background.
          const loading = new AbortController();
          const stopLoading = () => loading.abort();
          signal?.addEventListener("abort", stopLoading, { once: true });
          try {
            await runPreflightCredentials(
              () => this.loadCredentials(loading.signal),
              this.preflightTimeoutMs,
            );
          } finally {
            signal?.removeEventListener("abort", stopLoading);
            loading.abort();
          }
          await runPreflightCredentials(() => this.headBucket(signal));
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const isTimeout = msg.includes("Credential preflight timed out");
          const wrapped = err instanceof S3OperationError
            ? err
            : new S3OperationError(msg, {
              name: isTimeout
                ? "TimeoutError"
                : (err instanceof Error ? err.name : "Error"),
              cause: err,
              httpStatusCode: undefined,
              code: undefined,
              requestId: undefined,
              bodyPreview: undefined,
            });
          span.setStatus({
            code: SpanStatusCode.ERROR,
            message: wrapped.message,
          });
          span.recordException(wrapped);
          span.setAttribute(Attr.ERROR_TYPE, wrapped.name);
          throw wrapped;
        } finally {
          span.end();
        }
      },
    );
  }

  /**
   * Uploads an object to S3. Returns the resulting object's `ETag` when the
   * service surfaces one so callers can fingerprint the write without an
   * extra HEAD roundtrip — used by the sync-state sidecar fast path. The
   * request gets the flat timeout unless `options.timeoutScalesWithBody` is
   * set.
   */
  async putObject(
    key: string,
    body: Uint8Array,
    signal?: AbortSignal,
    options?: PutObjectOptions,
  ): Promise<{ etag?: string }> {
    const response = await this.run(
      "putObject",
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: this.fullKey(key),
        Body: body,
      }),
      signal,
      options?.timeoutScalesWithBody
        ? scaledTimeoutMs(this.defaultRequestTimeoutMs, body.byteLength)
        : this.defaultRequestTimeoutMs,
    );
    return { etag: response.ETag };
  }

  /** Copies an object within the same bucket (server-side, no download). */
  async copyObject(
    sourceKey: string,
    destKey: string,
    signal?: AbortSignal,
  ): Promise<void> {
    await this.run(
      "copyObject",
      new CopyObjectCommand({
        Bucket: this.bucket,
        CopySource: `${this.bucket}/${this.fullKey(sourceKey)}`,
        Key: this.fullKey(destKey),
      }),
      signal,
    );
  }

  /**
   * Refreshes an object's `LastModified` without re-uploading it: a copy of
   * the object onto itself that replaces its user metadata, since S3 refuses
   * a self-copy that changes nothing. One request, no body travels, and the
   * new `LastModified` comes from the server's clock. A missing object
   * rejects as CopyObject does (`NoSuchKey`).
   */
  async touchObject(key: string, signal?: AbortSignal): Promise<void> {
    await this.run(
      "touchObject",
      new CopyObjectCommand({
        Bucket: this.bucket,
        // CopySource is a URL path: each segment encoded, the slashes kept.
        CopySource: `${this.bucket}/${
          this.fullKey(key).split("/").map(encodeURIComponent).join("/")
        }`,
        Key: this.fullKey(key),
        MetadataDirective: "REPLACE",
        Metadata: { "swamp-touched-at": new Date().toISOString() },
      }),
      signal,
    );
  }

  /**
   * Downloads an object from S3. Returns the body bytes alongside the
   * `ETag` from the same GetObject response so callers can fingerprint
   * the exact version they read without a follow-up HEAD. The ETag
   * binding is what closes the fast-path sidecar TOCTOU in cache sync:
   * `markSynced` must record the fingerprint of the bytes we verified
   * against, not a post-facto HEAD that could observe a concurrent
   * writer's push.
   */
  async getObject(
    key: string,
    signal?: AbortSignal,
  ): Promise<{ data: Uint8Array; etag?: string }> {
    const response = await this.run(
      "getObject",
      new GetObjectCommand({
        Bucket: this.bucket,
        Key: this.fullKey(key),
      }),
      signal,
    );
    if (!response.Body) {
      throw new Error(`S3 GetObject returned empty body for key: ${key}`);
    }
    return {
      data: new Uint8Array(await response.Body.transformToByteArray()),
      etag: response.ETag,
    };
  }

  /**
   * Downloads an object from S3 as a stream. Unlike `getObject`, the body
   * is returned as a `ReadableStream` so callers can pipe directly to disk
   * without buffering the entire file in the JS heap.
   */
  async getObjectStream(
    key: string,
    signal?: AbortSignal,
  ): Promise<
    {
      body: ReadableStream<Uint8Array>;
      etag?: string;
      contentLength?: number;
    }
  > {
    const response = await this.run(
      "getObject",
      new GetObjectCommand({
        Bucket: this.bucket,
        Key: this.fullKey(key),
      }),
      signal,
    );
    if (!response.Body) {
      throw new Error(`S3 GetObject returned empty body for key: ${key}`);
    }
    return {
      body: response.Body.transformToWebStream() as ReadableStream<Uint8Array>,
      etag: response.ETag,
      contentLength: response.ContentLength,
    };
  }

  /**
   * Deletes an object from S3. A delete answered `NoSuchKey` counts as done:
   * the object is gone, and S3 itself answers 204 whether or not the key
   * existed. Some stores 404 instead, versitygw's posix backend for one of
   * two concurrent deletes of a key (swamp-club#4583). An ambiguous 404 (no
   * XML body, so a missing bucket or a proxy cannot be ruled out),
   * `NoSuchBucket` and every other failure still reject.
   */
  async deleteObject(key: string, signal?: AbortSignal): Promise<void> {
    try {
      await this.run(
        "deleteObject",
        new DeleteObjectCommand({
          Bucket: this.bucket,
          Key: this.fullKey(key),
        }),
        signal,
      );
    } catch (error) {
      if (s3NotFoundKind(error) === "key") return;
      throw error;
    }
  }

  /**
   * Checks if an object exists in S3. Includes the object's `ETag` when
   * present — callers use it as a content fingerprint for the fast-path
   * short-circuit in the cache sync.
   */
  async headObject(
    key: string,
    signal?: AbortSignal,
  ): Promise<
    {
      exists: boolean;
      size?: number;
      lastModified?: Date;
      etag?: string;
      metadata?: Record<string, string>;
    }
  > {
    try {
      const response = await this.run(
        "headObject",
        new HeadObjectCommand({
          Bucket: this.bucket,
          Key: this.fullKey(key),
        }),
        signal,
      );
      return {
        exists: true,
        size: response.ContentLength,
        lastModified: response.LastModified,
        etag: response.ETag,
        metadata: response.Metadata,
      };
    } catch (error) {
      if (
        error instanceof Error && "name" in error &&
        (error.name === "NotFound" || error.name === "NoSuchKey")
      ) {
        return { exists: false };
      }
      throw error;
    }
  }

  /**
   * Uploads an object only if it does not already exist (conditional write).
   * Uses S3 conditional writes (If-None-Match: *) to atomically check-and-create.
   * Returns true if the write succeeded, false if the object already exists.
   */
  async putObjectConditional(
    key: string,
    body: Uint8Array,
    signal?: AbortSignal,
  ): Promise<boolean> {
    return await getTracer().startActiveSpan(
      "S3 putObjectConditional",
      async (span) => {
        try {
          await this.run(
            "putObjectConditional",
            new PutObjectCommand({
              Bucket: this.bucket,
              Key: this.fullKey(key),
              Body: body,
              IfNoneMatch: "*",
            }),
            signal,
          );
          return true;
        } catch (error) {
          // Match on status too: a non-XML 412 body leaves the SDK unable to
          // parse the error code, so the name alone isn't reliable.
          if (
            error instanceof Error &&
            (error.name === "PreconditionFailed" ||
              error.name === "ConditionalCheckFailed" ||
              error.name === "ConditionalRequestConflict" ||
              (error instanceof S3OperationError &&
                (error.httpStatusCode === 412 || error.httpStatusCode === 409)))
          ) {
            return false;
          }
          throw error;
        } finally {
          span.end();
        }
      },
    );
  }

  /**
   * Compare-and-swap upload. Writes only if the object's current ETag equals
   * `etag` (If-Match), or only if the object is absent when `etag` is null
   * (If-None-Match: *). Returns the new ETag on success and null when the
   * precondition failed. Throws `IfMatchUnsupportedError` when the endpoint
   * cannot do an If-Match compare-and-swap at all; other errors propagate.
   *
   * The ETag goes out exactly as S3 returned it — quoted. Some endpoints
   * (Ceph RGW Squid 19.2.x, swamp-club #2337) answer 412 to a quoted If-Match on
   * PutObject even when it matches, which would make every compare-and-swap
   * look like a lost race. So a 412 is checked against a HEAD: if the object
   * still carries the ETag we sent, the precondition was wrongly rejected,
   * and a one-time probe decides whether the unquoted form is safe to use
   * instead. The success path on endpoints that honour the quoted form is
   * unchanged.
   *
   * `options.metadata` is stored as object metadata on a create (a null
   * `etag`). A compare-and-swap ignores it.
   */
  async putObjectIfMatch(
    key: string,
    body: Uint8Array,
    etag: string | null,
    signal?: AbortSignal,
    options?: { metadata?: Record<string, string> },
  ): Promise<{ etag?: string } | null> {
    if (etag === null) {
      const result = await this.conditionalPut(
        key,
        body,
        { IfNoneMatch: "*" },
        signal,
        options?.metadata,
      );
      if (result.outcome === "unsupported") throw result.error;
      return result.outcome === "accepted" ? { etag: result.etag } : null;
    }

    if (this.ifMatchForm === "unsupported") {
      throw new IfMatchUnsupportedError(
        "the S3 endpoint cannot do an If-Match compare-and-swap",
      );
    }
    const form = this.ifMatchForm;
    const result = await this.conditionalPut(
      key,
      body,
      { IfMatch: form === "unquoted" ? unquoteETag(etag) : etag },
      signal,
    );
    if (result.outcome === "accepted") return { etag: result.etag };
    if (result.outcome === "unsupported") {
      this.ifMatchForm = "unsupported";
      throw new IfMatchUnsupportedError(
        "the S3 endpoint does not implement If-Match on PutObject",
        { cause: result.error },
      );
    }
    if (result.outcome === "conflict" || form === "unquoted") return null;

    // A 412 on the quoted form: a lost race, unless the object still
    // carries the ETag we sent.
    const head = await this.headObject(key, signal);
    if (
      !head.exists || head.etag === undefined ||
      unquoteETag(head.etag) !== unquoteETag(etag)
    ) {
      return null;
    }

    if (await this.resolveIfMatchFallback(signal) === "unsupported") {
      throw new IfMatchUnsupportedError(
        "the S3 endpoint rejected If-Match with the object's current ETag, " +
          "quoted or unquoted",
      );
    }
    const retry = await this.conditionalPut(
      key,
      body,
      { IfMatch: unquoteETag(etag) },
      signal,
    );
    if (retry.outcome === "accepted") return { etag: retry.etag };
    if (retry.outcome === "unsupported") {
      this.ifMatchForm = "unsupported";
      throw new IfMatchUnsupportedError(
        "the S3 endpoint does not implement If-Match on PutObject",
        { cause: retry.error },
      );
    }
    return null;
  }

  /**
   * Reports which If-Match ETag forms the endpoint honours on PutObject,
   * using `key` — an existing throwaway object, which gets overwritten with
   * `body`. `unquoted` is true only when the current ETag is accepted
   * unquoted AND a stale one is still rejected: an endpoint that ignores the
   * unquoted form would otherwise turn every compare-and-swap into a blind
   * overwrite. Returns null when HEAD gives no ETag to test with.
   *
   * Issues raw conditional PUTs only, never `putObjectIfMatch` — the probe
   * runs inside that method's 412 handling and must not re-enter it.
   */
  async classifyIfMatch(
    key: string,
    body: Uint8Array,
    signal?: AbortSignal,
  ): Promise<{ quoted: boolean; unquoted: boolean } | null> {
    let etag = (await this.headObject(key, signal)).etag;
    if (etag === undefined) return null;

    const quotedResult = await this.conditionalPut(
      key,
      body,
      { IfMatch: etag },
      signal,
    );
    const quoted = quotedResult.outcome === "accepted";
    if (quotedResult.outcome === "accepted") {
      etag = quotedResult.etag ?? (await this.headObject(key, signal)).etag;
      if (etag === undefined) return { quoted, unquoted: false };
    }

    const unquotedResult = await this.conditionalPut(
      key,
      body,
      { IfMatch: unquoteETag(etag) },
      signal,
    );
    if (unquotedResult.outcome !== "accepted") {
      return { quoted, unquoted: false };
    }
    const staleResult = await this.conditionalPut(
      key,
      body,
      { IfMatch: unquoteETag(STALE_ETAG) },
      signal,
    );
    return {
      quoted,
      unquoted: staleResult.outcome === "rejected" ||
        staleResult.outcome === "conflict",
    };
  }

  /**
   * Picks the If-Match form to fall back to once the quoted form has been
   * wrongly rejected. Memoized as a promise so parallel shard commits share
   * one probe; a probe that fails is forgotten so the next call retries it.
   */
  private resolveIfMatchFallback(
    signal?: AbortSignal,
  ): Promise<"unquoted" | "unsupported"> {
    this.ifMatchProbe ??= this.probeIfMatchFallback(signal).then(
      (form) => {
        this.ifMatchForm = form;
        return form;
      },
      (error) => {
        this.ifMatchProbe = undefined;
        throw error;
      },
    );
    return this.ifMatchProbe;
  }

  private async probeIfMatchFallback(
    signal?: AbortSignal,
  ): Promise<"unquoted" | "unsupported"> {
    const key = `${PROBE_PREFIX}${crypto.randomUUID()}`;
    try {
      await this.putObject(key, PROBE_BODY, signal);
      const forms = await this.classifyIfMatch(key, PROBE_BODY, signal);
      if (forms === null) {
        throw new Error(
          `Could not test If-Match support: S3 returned no ETag for probe object '${key}'.`,
        );
      }
      // The quoted verdict is ignored on purpose: the real object has just
      // shown the quoted form can't be relied on.
      return forms.unquoted ? "unquoted" : "unsupported";
    } finally {
      // Best-effort, and deliberately without `signal` so an aborted caller
      // still cleans up. `_control/` is filtered from cache hydration, so a
      // leftover can't surface as a data file.
      try {
        await this.deleteObject(key);
      } catch {
        // ignore
      }
    }
  }

  /**
   * One conditional PutObject, with no adaptation: the building block for
   * `putObjectIfMatch` and `classifyIfMatch`.
   */
  private async conditionalPut(
    key: string,
    body: Uint8Array,
    condition: { IfMatch: string } | { IfNoneMatch: "*" },
    signal?: AbortSignal,
    metadata?: Record<string, string>,
  ): Promise<ConditionalPutResult> {
    try {
      const response = await this.run(
        "putObjectIfMatch",
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: this.fullKey(key),
          Body: body,
          ...condition,
          ...(metadata ? { Metadata: metadata } : {}),
        }),
        signal,
      );
      return { outcome: "accepted", etag: response.ETag };
    } catch (error) {
      // Match on status too: a non-XML 412 body leaves the SDK unable to
      // parse the error code, so the name alone isn't reliable.
      if (error instanceof S3OperationError) {
        if (
          error.name === "ConditionalRequestConflict" ||
          error.httpStatusCode === 409
        ) {
          return { outcome: "conflict" };
        }
        if (
          error.name === "PreconditionFailed" || error.httpStatusCode === 412
        ) {
          return { outcome: "rejected" };
        }
      }
      if (isIfMatchUnsupported(error)) {
        return { outcome: "unsupported", error };
      }
      throw error;
    }
  }

  /** Lists objects in S3 with the configured prefix. */
  async listObjects(
    subPrefix?: string,
    continuationToken?: string,
    signal?: AbortSignal,
  ): Promise<S3ListResult> {
    const prefix = subPrefix
      ? this.fullKey(subPrefix)
      : this.prefix
      ? this.prefix + "/"
      : undefined;

    const response = await this.run(
      "listObjects",
      new ListObjectsV2Command({
        Bucket: this.bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      }),
      signal,
    );

    const prefixLen = this.prefix ? this.prefix.length + 1 : 0;
    const entries: S3ListEntry[] = (response.Contents ?? []).map((obj) => ({
      key: obj.Key!.slice(prefixLen),
      size: obj.Size ?? 0,
      etag: obj.ETag,
      lastModified: obj.LastModified,
    }));

    return {
      entries,
      truncated: response.IsTruncated ?? false,
      continuationToken: response.NextContinuationToken,
    };
  }

  /** Lists all objects (handling pagination). */
  async listAllObjects(
    subPrefix?: string,
    signal?: AbortSignal,
  ): Promise<S3ListEntry[]> {
    return await getTracer().startActiveSpan(
      "S3 listAllObjects",
      async (span) => {
        try {
          const all: S3ListEntry[] = [];
          let continuationToken: string | undefined;

          do {
            const result = await this.listObjects(
              subPrefix,
              continuationToken,
              signal,
            );
            all.push(...result.entries);
            continuationToken = result.truncated
              ? result.continuationToken
              : undefined;
          } while (continuationToken);

          return all;
        } catch (err) {
          span.setStatus({
            code: SpanStatusCode.ERROR,
            message: err instanceof Error ? err.message : String(err),
          });
          span.recordException(
            err instanceof Error ? err : new Error(String(err)),
          );
          throw err;
        } finally {
          span.end();
        }
      },
    );
  }

  /**
   * Lists the directories directly under `subPrefix` (which ends with "/"),
   * as logical keys with their trailing slash, handling pagination. One
   * request per 1,000 directories, however many objects each holds.
   */
  async listCommonPrefixes(
    subPrefix: string,
    signal?: AbortSignal,
  ): Promise<string[]> {
    const prefixLen = this.prefix ? this.prefix.length + 1 : 0;
    const out: string[] = [];
    let continuationToken: string | undefined;
    do {
      const response = await this.run(
        "listCommonPrefixes",
        new ListObjectsV2Command({
          Bucket: this.bucket,
          Prefix: this.fullKey(subPrefix),
          Delimiter: "/",
          ContinuationToken: continuationToken,
        }),
        signal,
      );
      for (const entry of response.CommonPrefixes ?? []) {
        if (entry.Prefix) out.push(entry.Prefix.slice(prefixLen));
      }
      continuationToken = response.IsTruncated
        ? response.NextContinuationToken
        : undefined;
    } while (continuationToken);
    return out;
  }
}
