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

// Shared ARM client for @swamp/azure models. Copied verbatim into each
// generated extension as extensions/models/_lib/azure.ts by
// codegen/azure/libGenerator.ts; edit this file, never the copies.
//
// - API version: chosen at run time per endpoint, resource type and
//   operation: the newest stable version both the model and the cloud's
//   provider registration have, else the newest shared preview version.
// - Auth: accessToken global arg or AZURE_ACCESS_TOKEN, then client
//   credentials (AZURE_TENANT_ID/CLIENT_ID/CLIENT_SECRET), then the Azure CLI.
//   Tokens are cached until shortly before they expire; a 401 refreshes once.
// - Long-running operations: polls Azure-AsyncOperation, else Location,
//   whenever either header is present, until a deadline.
// - Paging: follows nextLink.

export interface ResourceDescriptor {
  provider: string;
  resourceType: string;
  instancePath: string;
  pathParams: Record<string, string>;
  knownApiVersions: string[];
  fieldVersions: [string, string | null, string | null][];
  /** The read (GET) operation, used to store state after a change. */
  read?: OpDescriptor;
}

/**
 * How create or update builds its request body from the global arguments:
 * `schema` parses them into exactly the fields that body takes (any
 * zod-compatible parser); `raw` names one global argument sent as is; neither
 * means no body.
 */
export interface BodySpec {
  schema?: { parse(value: unknown): unknown };
  raw?: string;
}

/**
 * Drops keys an open model knows but this body doesn't take (create-only
 * fields in an update), before its unknown keys are passed through.
 */
export function dropKeys(keys: string[]): (value: unknown) => unknown {
  return (value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return value;
    }
    const out = { ...(value as Record<string, unknown>) };
    for (const k of keys) delete out[k];
    return out;
  };
}

/** The request body create or update sends. */
export function buildBody(
  spec: BodySpec,
  globalArgs: Record<string, unknown>,
): unknown {
  // Global arguments may hold values structuredClone refuses (swamp's own
  // wrappers); the body is plain JSON, so it is copied as JSON.
  const json = (v: unknown) =>
    v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  if (spec.raw !== undefined) return json(globalArgs[spec.raw]);
  if (!spec.schema) return undefined;
  return json(spec.schema.parse(globalArgs));
}

/** A method argument and the name it has on the wire. */
export interface ArgMapping {
  arg: string;
  wire: string;
}

export interface OpDescriptor {
  verb: string;
  path: string;
  lro: boolean;
  query: ArgMapping[];
  bodyFields: ArgMapping[] | null;
  bodyArg: string | null;
  returnsBody: boolean;
  /** API versions that have this operation, newest first. */
  versions: string[];
  /**
   * Path parameters this operation spells differently from the instance path,
   * or has on its own: parameter -> global or method argument name.
   */
  pathArgs?: Record<string, string>;
  /** Request headers from method arguments (If-Match, ...). */
  headers?: ArgMapping[];
  /**
   * Path parameters that may span segments or be empty ({parentResourcePath}:
   * servers/myserver, or empty for a top-level resource).
   */
  spanArgs?: string[];
}

/** The part of swamp's method context the generated models use. */
export interface ModelContext {
  globalArgs: Record<string, unknown>;
  writeResource: (
    spec: string,
    name: string,
    data: Record<string, unknown>,
    options?: { lifecycle: "deleted" },
  ) => Promise<unknown>;
  modelId?: string;
  dataOutputOverrides?: { specName: string; resolvedVarySuffix?: string }[];
  /** Missing on older versions of swamp */
  queryData?: (predicate: string) => Promise<unknown[]>;
  logger?: { info: (msg: string, props?: Record<string, unknown>) => void };
}

type Json = Record<string, unknown>;

const PROVIDERS_API_VERSION = "2021-04-01";
const DEFAULT_ENDPOINT = "https://management.azure.com";
/** Refresh a cached token this long before it expires. */
const TOKEN_MARGIN_MS = 5 * 60 * 1000;
/** Longest wait between polls, whatever Retry-After says. */
const MAX_POLL_SECONDS = 60;
const DEFAULT_POLL_SECONDS = 5;

/** Longest a single request may take; AZURE_REQUEST_TIMEOUT_SECONDS overrides. */
function requestTimeoutMs(): number {
  const s = Number(Deno.env.get("AZURE_REQUEST_TIMEOUT_SECONDS") ?? "");
  return (Number.isFinite(s) && s > 0 ? s : 300) * 1000;
}

/** A failure to get any answer: network error or request timeout. */
function isNetworkFailure(e: unknown): boolean {
  return e instanceof TypeError ||
    (e instanceof DOMException &&
      (e.name === "TimeoutError" || e.name === "AbortError"));
}

/** Seconds between polls when the service doesn't say; AZURE_POLL_SECONDS overrides. */
function defaultPollSeconds(): number {
  const s = Number(Deno.env.get("AZURE_POLL_SECONDS") ?? "");
  return Number.isFinite(s) && s >= 0 && Deno.env.has("AZURE_POLL_SECONDS")
    ? s
    : DEFAULT_POLL_SECONDS;
}
/** Consecutive 429/5xx answers tolerated while polling. */
const MAX_TRANSIENT_POLLS = 10;

/** A provisioningState that means the operation failed. */
function isFailedState(state: string): boolean {
  return /failed$/.test(state) || state === "canceled" || state === "cancelled";
}

/**
 * A provisioningState still in progress. Anything else (Succeeded, Disabled,
 * Ready, ...) is final; failure states are checked first.
 */
/** Settled states that happen to end in "ing". */
const SETTLED_ING = new Set(["running", "warning", "missing", "existing"]);

/**
 * In progress: Accepted, InProgress, Pending, NotStarted, or a verb in
 * progress (Creating, Updating, Deleting, Upgrading, ...). Resource providers
 * add their own (Reimaging, Configuring), so "-ing" is the rule, less the
 * settled states that only look like it.
 */
function isInProgressState(state: string): boolean {
  if (SETTLED_ING.has(state)) return false;
  return /[a-z]{2,}ing$/.test(state) ||
    ["accepted", "inprogress", "pending", "notstarted"].includes(state);
}

const CLOUD_RESOURCES: Record<string, string> = {
  "management.azure.com": "https://management.azure.com/",
  "management.chinacloudapi.cn": "https://management.chinacloudapi.cn/",
  "management.usgovcloudapi.net": "https://management.usgovcloudapi.net/",
};

function endpointOf(g: Record<string, unknown>): string {
  const e = (g.endpoint as string | undefined) ??
    Deno.env.get("AZURE_ARM_ENDPOINT") ??
    Deno.env.get("AZURE_RESOURCE_MANAGER_ENDPOINT") ?? DEFAULT_ENDPOINT;
  return e.replace(/\/+$/, "");
}

function log(ctx: ModelContext, msg: string, props?: Record<string, unknown>) {
  if (ctx.logger) ctx.logger.info(msg, props);
}

/** Seconds a long-running operation may take; AZURE_LRO_TIMEOUT_SECONDS overrides. */
function lroDeadline(): number {
  const s = Number(Deno.env.get("AZURE_LRO_TIMEOUT_SECONDS") ?? "");
  return Date.now() + (Number.isFinite(s) && s > 0 ? s : 4 * 3600) * 1000;
}

// ---------------------------------------------------------------- auth

const tokenCache = new Map<string, { token: string; expiresAt: number }>();

/** Token audience for the endpoint's cloud; AZURE_RESOURCE_MANAGER_AUDIENCE overrides. */
function audienceOf(endpoint: string): string {
  const env = Deno.env.get("AZURE_RESOURCE_MANAGER_AUDIENCE");
  if (env) return env.replace(/\/+$/, "") + "/";
  return CLOUD_RESOURCES[new URL(endpoint).host] ?? `${endpoint}/`;
}

function explicitToken(g: Record<string, unknown>): string | undefined {
  return (g.accessToken as string | undefined) ??
    Deno.env.get("AZURE_ACCESS_TOKEN");
}

/**
 * Credential chain, in order:
 * 1. accessToken global argument, or AZURE_ACCESS_TOKEN (used as given)
 * 2. client credentials: AZURE_TENANT_ID + AZURE_CLIENT_ID + AZURE_CLIENT_SECRET,
 *    against AZURE_AUTHORITY_HOST (default https://login.microsoftonline.com)
 * 3. the Azure CLI (`az account get-access-token`)
 */
async function token(g: Record<string, unknown>): Promise<string> {
  const explicit = explicitToken(g);
  if (explicit) return explicit;
  const resource = audienceOf(endpointOf(g));
  const cached = tokenCache.get(resource);
  if (cached && cached.expiresAt - TOKEN_MARGIN_MS > Date.now()) {
    return cached.token;
  }
  const fresh = await clientCredentialsToken(resource) ??
    await cliToken(resource);
  tokenCache.set(resource, fresh);
  return fresh.token;
}

function dropToken(g: Record<string, unknown>): boolean {
  if (explicitToken(g)) return false;
  return tokenCache.delete(audienceOf(endpointOf(g)));
}

async function clientCredentialsToken(
  resource: string,
): Promise<{ token: string; expiresAt: number } | null> {
  const tenant = Deno.env.get("AZURE_TENANT_ID");
  const clientId = Deno.env.get("AZURE_CLIENT_ID");
  const secret = Deno.env.get("AZURE_CLIENT_SECRET");
  if (!tenant || !clientId || !secret) return null;
  const authority = (Deno.env.get("AZURE_AUTHORITY_HOST") ??
    "https://login.microsoftonline.com").replace(/\/+$/, "");
  const res = await fetch(`${authority}/${tenant}/oauth2/v2.0/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: secret,
      scope: `${resource}.default`,
    }),
    signal: AbortSignal.timeout(requestTimeoutMs()),
  });
  // An error page may not be JSON: report the status rather than a parse error.
  const json = await res.json().catch(() => ({})) as {
    access_token?: string;
    expires_in?: number | string;
    error?: string;
    error_description?: string;
  };
  if (!res.ok || !json.access_token) {
    throw new Error(
      `client-credentials sign-in failed at ${authority}: ${
        json.error ?? res.status
      } ${json.error_description ?? ""}`,
    );
  }
  const seconds = Number(json.expires_in ?? 3600);
  return {
    token: json.access_token,
    expiresAt: Date.now() + (Number.isFinite(seconds) ? seconds : 3600) * 1000,
  };
}

async function cliToken(
  resource: string,
): Promise<{ token: string; expiresAt: number }> {
  const out = await new Deno.Command("az", {
    args: [
      "account",
      "get-access-token",
      "--resource",
      resource,
      "-o",
      "json",
    ],
    stdout: "piped",
    stderr: "piped",
  }).output().catch(() => null);
  if (!out?.success) {
    throw new Error(
      "no Azure credentials: set accessToken or AZURE_ACCESS_TOKEN, set " +
        "AZURE_TENANT_ID/AZURE_CLIENT_ID/AZURE_CLIENT_SECRET, or run 'az login'" +
        (out ? ` (${new TextDecoder().decode(out.stderr).trim()})` : ""),
    );
  }
  const json = JSON.parse(new TextDecoder().decode(out.stdout)) as {
    accessToken: string;
    expires_on?: number;
    expiresOn?: string;
  };
  const expiresAt = typeof json.expires_on === "number"
    ? json.expires_on * 1000
    : Date.parse(json.expiresOn ?? "") || Date.now() + 3600 * 1000;
  return { token: json.accessToken, expiresAt };
}

// ---------------------------------------------------------------- http

interface ArmResponse {
  status: number;
  json: Json | null;
  headers: Headers;
}

interface SendOptions {
  /** Request headers to add (If-Match, ...). */
  headers?: Record<string, string>;
  /** Return a 404 instead of throwing (get/sync on a missing resource, delete). */
  allowNotFound?: boolean;
  /** Return 429 and 5xx instead of throwing (polling, which retries them). */
  allowTransient?: boolean;
}

/**
 * Sends one request. The ARM token is attached only for the ARM endpoint's
 * own origin, never for an absolute URL a response named on another host
 * (a storage download Location, say).
 */
async function send(
  g: Record<string, unknown>,
  method: string,
  url: string,
  body?: unknown,
  options: SendOptions = {},
): Promise<ArmResponse> {
  const withToken = new URL(url).origin === new URL(endpointOf(g)).origin;
  let res: Response | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    const headers: Record<string, string> = {
      "content-type": "application/json",
      ...options.headers,
    };
    if (withToken) headers.authorization = `Bearer ${await token(g)}`;
    res = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(requestTimeoutMs()),
    });
    // An expired or revoked cached token: fetch a new one and retry once.
    if (res.status !== 401 || attempt > 0 || !withToken || !dropToken(g)) break;
    await res.body?.cancel();
  }
  const r = res!;
  const text = await r.text();
  let json: Json | null = null;
  if (text) {
    try {
      json = JSON.parse(text) as Json;
    } catch {
      json = { raw: text };
    }
  }
  const tolerated = (r.status === 404 && options.allowNotFound) ||
    ((r.status === 429 || r.status >= 500) && options.allowTransient);
  if (r.status >= 400 && !tolerated) {
    const err = (json?.error ?? {}) as { code?: string; message?: string };
    throw new Error(
      `${method} ${new URL(url).pathname} -> ${r.status} ${err.code ?? ""}: ${
        err.message ?? text
      }`,
    );
  }
  return { status: r.status, json, headers: r.headers };
}

/**
 * A polling request: 429 and 5xx answers come back as responses, and a
 * network failure (reset, DNS, sleep) as a synthetic 503, so the caller can
 * retry them against its limit.
 */
async function poll(
  g: Record<string, unknown>,
  url: string,
  allowNotFound = true,
): Promise<ArmResponse> {
  try {
    return await send(g, "GET", url, undefined, {
      allowNotFound,
      allowTransient: true,
    });
  } catch (e) {
    if (isNetworkFailure(e)) {
      return {
        status: 503,
        json: { error: { code: "NetworkError", message: String(e) } },
        headers: new Headers(),
      };
    }
    throw e;
  }
}

function withQuery(
  url: string,
  apiVersion: string | null,
  query: Record<string, unknown> = {},
): string {
  const u = new URL(url);
  if (apiVersion && !u.searchParams.has("api-version")) {
    u.searchParams.set("api-version", apiVersion);
  }
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined) u.searchParams.set(k, String(v));
  }
  return u.toString();
}

// ---------------------------------------------------------------- versions

const registrationCache = new Map<string, Json>();

/** True for a GA API version; preview versions end in "-preview". */
export function isStableVersion(version: string): boolean {
  return !/preview/i.test(version);
}

/**
 * The API version to call: the newest stable version that has this operation
 * and the target cloud serves, else the newest such preview version.
 *
 * A type the provider registration doesn't list (registrations omit some
 * nested child types) uses its nearest listed parent type's versions; with no
 * listed parent either, the model's own newest stable version.
 */
export async function resolveApiVersion(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op?: OpDescriptor,
): Promise<string> {
  const g = ctx.globalArgs;
  const endpoint = endpointOf(g);
  // Tenant- and extension-scoped models have no subscription argument: read
  // the tenant-level registration then.
  const sub = (g.subscriptionId as string | undefined) ??
    Deno.env.get("AZURE_SUBSCRIPTION_ID");
  const key = `${endpoint}|${sub ?? "tenant"}|${res.provider.toLowerCase()}`;
  let reg = registrationCache.get(key);
  if (!reg) {
    const r = await send(
      g,
      "GET",
      withQuery(
        sub
          ? `${endpoint}/subscriptions/${sub}/providers/${res.provider}`
          : `${endpoint}/providers/${res.provider}`,
        PROVIDERS_API_VERSION,
      ),
      undefined,
      { allowNotFound: true },
    );
    if (r.status === 404 || !r.json) {
      throw new Error(
        `provider ${res.provider} is not available at ${endpoint}${
          sub ? ` for subscription ${sub}` : ""
        }`,
      );
    }
    reg = r.json;
    registrationCache.set(key, reg);
  }
  const types = (reg.resourceTypes ?? []) as {
    resourceType: string;
    apiVersions?: string[];
  }[];
  const candidates = op?.versions.length ? op.versions : res.knownApiVersions;
  const segments = res.resourceType.toLowerCase().split("/");
  let served: string[] | null = null;
  let listedAs = "";
  for (let n = segments.length; n > 0 && served === null; n--) {
    const want = segments.slice(0, n).join("/");
    const rt = types.find((t) => t.resourceType.toLowerCase() === want);
    if (rt) {
      served = rt.apiVersions ?? [];
      listedAs = rt.resourceType;
    }
  }
  if (served === null) {
    const pick = candidates.find(isStableVersion) ?? candidates[0];
    if (!pick) throw new Error(`no API version known for ${res.resourceType}`);
    log(
      ctx,
      "{type} is not in the provider registration at {endpoint}; using {apiVersion}",
      {
        type: `${res.provider}/${res.resourceType}`,
        endpoint,
        apiVersion: pick,
      },
    );
    return pick;
  }
  if (listedAs.toLowerCase() !== res.resourceType.toLowerCase()) {
    log(
      ctx,
      "{type} is not in the provider registration; using {parent}'s versions",
      {
        type: `${res.provider}/${res.resourceType}`,
        parent: listedAs,
      },
    );
  }
  // Prefer a stable version; fall back to a preview version only when the
  // model and the cloud share no stable one (preview-only types and actions).
  // Registrations spell versions in any case (2021-01-01-Preview).
  const servedLower = new Set(served.map((v) => v.toLowerCase()));
  const shared = candidates.filter((v) => servedLower.has(v.toLowerCase()));
  const pick = shared.find(isStableVersion) ?? shared[0];
  if (!pick) {
    const what = op ? `${op.verb} ${op.path.split("/").pop()}` : "resource";
    throw new Error(
      `no shared API version for ${res.provider}/${res.resourceType} (${what}) at ${endpoint}: ` +
        `model has it in [${candidates.join(", ")}], cloud serves [${
          served.join(", ")
        }]`,
    );
  }
  return pick;
}

/** Removes body fields the chosen API version does not have. */
export function stripUnsupported(
  body: Json,
  apiVersion: string,
  fieldVersions: [string, string | null, string | null][],
): string[] {
  const stripped: string[] = [];
  for (const [path, added, removed] of fieldVersions) {
    // A field whose first version is a preview has no stable version yet
    // (the generator maps preview additions to the first stable version that
    // has them), so stable callers never send it.
    const missing = (added !== null &&
      (apiVersion < added ||
        (!isStableVersion(added) && isStableVersion(apiVersion)))) ||
      (removed !== null && apiVersion >= removed);
    if (missing && deletePath(body, path.split("."))) stripped.push(path);
  }
  return stripped;
}

function deletePath(obj: unknown, parts: string[]): boolean {
  if (obj === null || typeof obj !== "object") return false;
  const [head, ...rest] = parts;
  const isArr = head.endsWith("[]");
  const key = isArr ? head.slice(0, -2) : head;
  const rec = obj as Json;
  if (!(key in rec)) return false;
  if (rest.length === 0) {
    delete rec[key];
    return true;
  }
  if (isArr) {
    let any = false;
    for (const item of (rec[key] as unknown[]) ?? []) {
      any = deletePath(item, rest) || any;
    }
    return any;
  }
  return deletePath(rec[key], rest);
}

// ---------------------------------------------------------------- paths

function subscriptionOf(g: Record<string, unknown>): string {
  const s = (g.subscriptionId as string | undefined) ??
    Deno.env.get("AZURE_SUBSCRIPTION_ID");
  if (!s) {
    throw new Error(
      "subscriptionId is required (or set AZURE_SUBSCRIPTION_ID)",
    );
  }
  return s;
}

function fillPath(
  template: string,
  res: ResourceDescriptor,
  g: Record<string, unknown>,
  op?: OpDescriptor,
  args: Record<string, unknown> = {},
): string {
  const spans = op?.spanArgs ?? [];
  const value = (p: string): unknown => {
    const arg = op?.pathArgs?.[p] ?? res.pathParams[p] ?? p;
    return args[arg] !== undefined ? args[arg] : g[arg];
  };
  // A top-level resource has no parent path: its segment goes, not just its
  // value (only parentResourcePath may be empty).
  if (
    spans.includes("parentResourcePath") && value("parentResourcePath") === ""
  ) {
    template = template.replace("/{parentResourcePath}", "");
  }
  return template.replace(/\{([^}]+)\}/g, (_m, p: string) => {
    const arg = op?.pathArgs?.[p] ?? res.pathParams[p] ?? p;
    const v = args[arg] !== undefined
      ? args[arg]
      : arg === "subscriptionId"
      ? subscriptionOf(g)
      : g[arg];
    // A parameter spanning segments: each segment encoded, . and .. refused.
    if (spans.includes(p) && typeof v === "string" && v !== "") {
      const segments = v.split("/").filter((s) => s !== "");
      if (segments.length === 0) {
        throw new Error(`argument '${arg}' is required for this method`);
      }
      if (
        segments.some((s) => {
          const d = decodeSafe(s);
          return d === "." || d === "..";
        })
      ) {
        throw new Error(`argument '${arg}' must not contain . or .. segments`);
      }
      return segments.map((s) => encodeURIComponent(decodeSafe(s))).join("/");
    }
    if (v === undefined || v === "") {
      throw new Error(`argument '${arg}' is required for this method`);
    }
    // An extension resource's leading parameter ({scope}, {resourceUri},
    // {resourceId}, ...) is itself a resource ID and keeps its slashes.
    if (template.startsWith(`/{${p}}`)) {
      const segments = String(v).replace(/^\//, "").split("/");
      if (
        segments.some((s) => {
          let d = s;
          try {
            d = decodeURIComponent(s);
          } catch {
            // Not percent-encoded; checked as given.
          }
          return d === "." || d === "..";
        })
      ) {
        throw new Error(`argument '${arg}' must not contain . or .. segments`);
      }
      // Each segment is encoded, so ?, # and %2e%2e can't change the path.
      return segments.map((s) => encodeURIComponent(decodeSafe(s))).join("/");
    }
    // new URL() would resolve these against the path: a name of ".." would
    // address the parent resource.
    if (v === "." || v === "..") {
      throw new Error(`argument '${arg}' must not be . or ..`);
    }
    return encodeURIComponent(String(v));
  });
}

/** A URL for messages: origin and path only, never its (signed) query. */
function redact(url: string): string {
  try {
    const u = new URL(url);
    return u.origin + u.pathname;
  } catch {
    return "(invalid URL)";
  }
}

function decodeSafe(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function safeName(s: string): string {
  return s.replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
}

/**
 * The data name of this definition's resource: the `name` global argument, or
 * for a singleton (…/blobServices/default) its fixed name. The same for every
 * method, so delete and notFound records replace the live state.
 */
function stateName(
  res: ResourceDescriptor,
  g: Record<string, unknown>,
): string {
  if (g.name !== undefined && g.name !== "") return safeName(String(g.name));
  const last = res.instancePath.split("/").pop() ?? "";
  return safeName(/^\{.+\}$/.test(last) || !last ? "current" : last);
}

/**
 * The data name of a listed resource: its whole ARM ID below the
 * subscription, so resources with the same name in different resource groups
 * or under different parents (locks on two VMs) don't replace each other.
 */
function itemName(item: Json): string {
  const id = typeof item.id === "string"
    ? item.id
    : String(item.name ?? "item");
  const tail = id.replace(/^\/subscriptions\/[^/]+\//i, "")
    .replace(/^resourceGroups\//i, "").replace(/^\//, "");
  return safeName(tail.replace(/\//g, "-"));
}

// ---------------------------------------------------------------- polling

/** Seconds to wait: Retry-After as seconds or an HTTP date, within bounds. */
function retryAfter(headers: Headers): number {
  const raw = headers.get("retry-after");
  if (raw === null) return defaultPollSeconds();
  const seconds = /^\d+(\.\d+)?$/.test(raw.trim())
    ? Number(raw)
    : (Date.parse(raw) - Date.now()) / 1000;
  if (!Number.isFinite(seconds)) return defaultPollSeconds();
  return Math.min(Math.max(seconds, 0), MAX_POLL_SECONDS);
}

function sleep(seconds: number): Promise<void> {
  return new Promise((r) => setTimeout(r, seconds * 1000));
}

/**
 * Waits for a long-running operation when the response carries a polling
 * header (on 200, 201 or 202 alike) and returns the operation's final body,
 * if it has one. Without a polling header the response is final.
 */
async function waitForLro(
  g: Record<string, unknown>,
  first: ArmResponse,
): Promise<Json | null> {
  const asyncUrl = first.headers.get("azure-asyncoperation");
  const location = first.headers.get("location");
  if (!asyncUrl && !location) return first.json;
  const pollUrl = (asyncUrl ?? location)!;
  const deadline = lroDeadline();
  let headers = first.headers;
  let transient = 0;
  for (;;) {
    if (Date.now() > deadline) {
      throw new Error(
        `long-running operation did not finish in time: ${redact(pollUrl)}`,
      );
    }
    await sleep(retryAfter(headers));
    const r = await poll(g, pollUrl);
    headers = r.headers;
    if (r.status === 429 || r.status >= 500) {
      // Retried, but a status URL that keeps failing is not waited on until
      // the deadline.
      if (++transient >= MAX_TRANSIENT_POLLS) {
        throw new Error(
          `long-running operation polling failed ${transient} times in a row: ${r.status} ${
            JSON.stringify(r.json?.error ?? r.json ?? {})
          }`,
        );
      }
      continue;
    }
    transient = 0;
    if (r.status === 404) {
      throw new Error(
        `long-running operation status not found: ${redact(pollUrl)}`,
      );
    }
    if (asyncUrl) {
      const status = String(r.json?.status ?? "").toLowerCase();
      if (!status) {
        throw new Error(
          `long-running operation returned no status: ${redact(asyncUrl)}`,
        );
      }
      if (isFailedState(status)) {
        throw new Error(
          `operation ${r.json?.status}: ${JSON.stringify(r.json?.error ?? {})}`,
        );
      }
      if (status !== "succeeded") continue;
      // The result, if any, is at Location; else in the status body.
      // The operation already succeeded: a throttled or dropped read of
      // its result is retried, not fatal.
      if (location) {
        for (let attempt = 1;; attempt++) {
          const final = await poll(g, location);
          if (final.status === 429 || final.status >= 500) {
            if (attempt >= MAX_TRANSIENT_POLLS) {
              throw new Error(
                `reading the operation's result failed ${attempt} times in a row: ${final.status} at ${
                  redact(location)
                }`,
              );
            }
            await sleep(retryAfter(final.headers));
            continue;
          }
          if (final.status === 200 && final.json) return final.json;
          break;
        }
      }
      return (r.json?.properties as Json | undefined) ?? null;
    }
    if (r.status === 202) continue;
    return r.json;
  }
}

/**
 * After a PUT, PATCH or action, waits while the resource reports an
 * in-progress provisioningState, and fails if it reports a failed one
 * (Failed, UpgradeFailed, Canceled, ...).
 */
async function settle(
  ctx: ModelContext,
  res: ResourceDescriptor,
  get: OpDescriptor,
  r: ArmResponse,
  args: Record<string, unknown>,
  tolerateMissing = false,
  failOnFailedState = true,
): Promise<ArmResponse> {
  const deadline = lroDeadline();
  let current = r;
  let transient = 0;
  for (;;) {
    // Gone while we waited (an action that deletes, still Deleting at first).
    if (current.status === 404 && tolerateMissing) return current;
    const props = current.json?.properties as Json | undefined;
    const state = String(props?.provisioningState ?? "").toLowerCase();
    if (isFailedState(state)) {
      const message =
        `${res.provider}/${res.resourceType} provisioningState is ${props?.provisioningState}`;
      // After an action the failure may predate it (a VM already Failed
      // before powerOff): store the state and report it, don't fail.
      if (!failOnFailedState) {
        log(ctx, "{message}", { message });
        return current;
      }
      throw new Error(message);
    }
    if (!isInProgressState(state)) return current;
    if (Date.now() > deadline) {
      throw new Error(
        `${res.provider}/${res.resourceType} still ${props?.provisioningState} at the deadline`,
      );
    }
    await sleep(defaultPollSeconds());
    const next = await call(ctx, res, get, {
      query: mapArgs(args, get.query),
      args,
      allowNotFound: tolerateMissing,
      allowTransient: true,
      network: true,
    });
    if (next.status === 429 || next.status >= 500) {
      if (++transient >= MAX_TRANSIENT_POLLS) {
        throw new Error(
          `${res.provider}/${res.resourceType} read failed ${transient} times in a row while provisioning: ${next.status}`,
        );
      }
      continue;
    }
    transient = 0;
    current = next;
  }
}

// ---------------------------------------------------------------- methods

interface CallOptions extends SendOptions {
  body?: unknown;
  query?: Record<string, unknown>;
  /** Strip fields the chosen version lacks (create and update bodies only). */
  stripFields?: boolean;
  /** Method arguments, for path parameters the operation has on its own. */
  args?: Record<string, unknown>;
  /** Treat a network failure as a 503 (polling only). */
  network?: boolean;
}

/** Sends one operation and waits for it; `final` is its final body. */
async function call(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  options: CallOptions = {},
): Promise<ArmResponse & { final: Json | null }> {
  const g = ctx.globalArgs;
  // Each attempt strips its own copy: a retry at another version must not
  // lose fields stripped for the version the cloud refused.
  const original = options.body;
  const attempt = async (apiVersion: string): Promise<ArmResponse> => {
    let body = original;
    if (
      options.stripFields && original &&
      typeof original === "object" && !Array.isArray(original)
    ) {
      body = structuredClone(original);
      const stripped = stripUnsupported(
        body as Json,
        apiVersion,
        res.fieldVersions,
      );
      if (stripped.length) {
        log(ctx, "API version {apiVersion} lacks fields {fields}; not sent", {
          apiVersion,
          fields: stripped.join(", "),
        });
      }
    }
    const url = withQuery(
      endpointOf(g) + fillPath(op.path, res, g, op, options.args),
      apiVersion,
      options.query,
    );
    log(ctx, "{verb} {path} (api-version {apiVersion})", {
      verb: op.verb,
      path: new URL(url).pathname,
      apiVersion,
    });
    const headers = options.args && op.headers
      ? Object.fromEntries(
        Object.entries(mapArgs(options.args, op.headers)).map((
          [k, v],
        ) => [k, String(v)]),
      )
      : undefined;
    try {
      return await send(g, op.verb, url, body, {
        ...options,
        headers,
      });
    } catch (e) {
      if (!(options.network && isNetworkFailure(e))) throw e;
      return {
        status: 503,
        json: { error: { code: "NetworkError", message: String(e) } },
        headers: new Headers(),
      };
    }
  };
  const apiVersion = await resolveApiVersion(ctx, res, op);
  let r: ArmResponse;
  try {
    r = await attempt(apiVersion);
  } catch (e) {
    // The cloud refused the version (a type its registration doesn't list,
    // so the model's newest version was a guess, or one not deployed there)
    // and named the ones it serves: retry once with the newest they share.
    const retry = servedVersionRetry(
      e,
      apiVersion,
      op.versions.length ? op.versions : res.knownApiVersions,
    );
    if (!retry) throw e;
    log(
      ctx,
      "API version {apiVersion} is not served for {type}; retrying with {retry}",
      {
        apiVersion,
        type: `${res.provider}/${res.resourceType}`,
        retry,
      },
    );
    r = await attempt(retry);
  }
  if (r.status === 404) return { ...r, final: null };
  const final = await waitForLro(g, r);
  return { ...r, final };
}

/**
 * When an error says the API version isn't served and lists the versions that
 * are ("The supported api-versions are '...'", or "The supported versions are
 * '...'"), the newest of the model's versions it lists: stable first, then
 * preview. Null for any other error, or when none is shared.
 */
export function servedVersionRetry(
  e: unknown,
  tried: string,
  candidates: string[],
): string | null {
  const msg = e instanceof Error ? e.message : String(e);
  if (!/ -> 400 /.test(msg)) return null;
  const listed = /supported (?:api-)?versions are '([^']+)'/i.exec(msg)?.[1];
  if (!listed) return null;
  const served = new Set(
    listed.split(",").map((v) => v.trim().toLowerCase()).filter(Boolean),
  );
  const shared = candidates.filter((v) =>
    served.has(v.toLowerCase()) && v.toLowerCase() !== tried.toLowerCase()
  );
  return shared.find(isStableVersion) ?? shared[0] ?? null;
}

/** Method arguments -> wire names. */
function mapArgs(args: Record<string, unknown>, mapping: ArgMapping[]): Json {
  const out: Json = {};
  for (const { arg, wire } of mapping) {
    if (args[arg] !== undefined) out[wire] = structuredClone(args[arg]);
  }
  return out;
}

function getOp(res: ResourceDescriptor): OpDescriptor {
  return res.read ?? {
    verb: "GET",
    path: res.instancePath,
    lro: false,
    query: [],
    bodyFields: null,
    bodyArg: null,
    returnsBody: true,
    versions: res.knownApiVersions,
  };
}

/** The body an action or delete sends, from its method arguments. */
function bodyOf(
  op: OpDescriptor,
  args: Record<string, unknown>,
): Json | undefined {
  if (op.bodyArg) return args[op.bodyArg] as Json | undefined;
  if (op.bodyFields) return mapArgs(args, op.bodyFields);
  return undefined;
}

function notFoundRecord(
  res: ResourceDescriptor,
  g: Record<string, unknown>,
): Json {
  return {
    id: fillPath(res.instancePath, res, g),
    name: g.name,
    notFound: true,
  };
}

/**
 * Reads the resource after a change and stores it, waiting while it is still
 * provisioning. With `tolerateMissing` (after an action, which may remove the
 * resource) a 404 records notFound.
 */
async function readAndStore(
  ctx: ModelContext,
  res: ResourceDescriptor,
  args: Record<string, unknown>,
  tolerateMissing = false,
  afterAction = false,
) {
  const g = ctx.globalArgs;
  const get = getOp(res);
  // The change already happened: a throttled or dropped read is retried
  // rather than failing the method with nothing stored.
  let r: ArmResponse;
  for (let transient = 0;; transient++) {
    r = await call(ctx, res, get, {
      query: mapArgs(args, get.query),
      args,
      allowNotFound: tolerateMissing,
      allowTransient: true,
      network: true,
    });
    if (r.status !== 429 && r.status < 500) break;
    if (transient + 1 >= MAX_TRANSIENT_POLLS) {
      throw new Error(
        `${res.provider}/${res.resourceType} read failed ${
          transient + 1
        } times in a row after the change: ${r.status}`,
      );
    }
    await sleep(retryAfter(r.headers));
  }
  if (r.status === 404) {
    return await ctx.writeResource(
      "state",
      stateName(res, g),
      notFoundRecord(res, g),
    );
  }
  const settled = await settle(
    ctx,
    res,
    get,
    r,
    args,
    tolerateMissing,
    !afterAction,
  );
  if (settled.status === 404) {
    return await ctx.writeResource(
      "state",
      stateName(res, g),
      notFoundRecord(res, g),
    );
  }
  return await ctx.writeResource(
    "state",
    stateName(res, g),
    settled.json ?? {},
  );
}

export async function createOrReplace(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  body: BodySpec,
  required: string[],
  args: Record<string, unknown> = {},
) {
  const missing = required.filter((k) => ctx.globalArgs[k] === undefined);
  if (missing.length) {
    throw new Error(`create requires global arguments: ${missing.join(", ")}`);
  }
  await call(ctx, res, op, {
    body: buildBody(body, ctx.globalArgs),
    query: mapArgs(args, op.query),
    args,
    stripFields: true,
  });
  return { dataHandles: [await readAndStore(ctx, res, args)] };
}

/** Sends the PATCH body: the Update-visible fields of the global arguments. */
export async function patchResource(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  body: BodySpec,
  args: Record<string, unknown> = {},
) {
  await call(ctx, res, op, {
    body: buildBody(body, ctx.globalArgs),
    query: mapArgs(args, op.query),
    args,
    stripFields: true,
  });
  return { dataHandles: [await readAndStore(ctx, res, args)] };
}

export async function readState(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  tolerateMissing: boolean,
  args: Record<string, unknown> = {},
) {
  const g = ctx.globalArgs;
  const r = await call(ctx, res, op, {
    query: mapArgs(args, op.query),
    args,
    allowNotFound: tolerateMissing,
  });
  if (r.status === 404 || !r.json) {
    log(ctx, "{type} {name} not found", {
      type: `${res.provider}/${res.resourceType}`,
      name: stateName(res, g),
    });
    return {
      dataHandles: [
        await ctx.writeResource(
          "state",
          stateName(res, g),
          notFoundRecord(res, g),
        ),
      ],
    };
  }
  return {
    dataHandles: [await ctx.writeResource("state", stateName(res, g), r.json)],
  };
}

export async function deleteResource(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  args: Record<string, unknown> = {},
) {
  const r = await call(ctx, res, op, {
    body: bodyOf(op, args),
    query: mapArgs(args, op.query),
    args,
    allowNotFound: true,
  });
  const g = ctx.globalArgs;
  const existed = r.status !== 404 && r.status !== 204;
  return await storeDeleted(ctx, stateName(res, g), {
    id: fillPath(res.instancePath, res, g),
    name: g.name,
    existed,
    status: existed ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  });
}

interface StoredRecord {
  name: string;
  specName: string;
  lifecycle?: string;
  attributes: Json;
}

/** An ARM ID as compared: ARM ignores its case, and encodes it or not. */
function comparableId(id: unknown): string {
  return typeof id === "string"
    ? decodeSafe(id).replace(/\/+$/, "").toLowerCase()
    : "";
}

function lastSegment(id: string): string {
  return id.slice(id.lastIndexOf("/") + 1);
}

/** Two full ARM IDs with as many segments: if they differ, so do the resources. */
function sameForm(a: string, b: string): boolean {
  return a.startsWith("/") && b.startsWith("/") &&
    a.split("/").length === b.split("/").length;
}

/** The subscription and resource group an ARM ID starts with, if any. */
function groupOf(id: string): string {
  return id.match(/^\/subscriptions\/[^/]+(\/resourcegroups\/[^/]+)?/)?.[0] ??
    "";
}

/**
 * The stored records of a deleted resource besides the definition's own state,
 * or undefined when they cannot be told apart from those of others.
 */
function otherRecordsOf(
  records: StoredRecord[],
  ownName: string,
  state: { id: string; existed: boolean },
): StoredRecord[] | undefined {
  const id = comparableId(state.id);
  const ids = [id];
  // Some services write an ID of their own form, which the definition's state
  // then holds. With another resource group it is an earlier resource's.
  // A listed resource group takes the name of the state, and its place.
  const own = records.find((r) => r.name === ownName);
  const ownId = comparableId(own?.attributes.id);
  if (
    lastSegment(ownId) === lastSegment(id) && !sameForm(ownId, id) &&
    (!ownId.startsWith("/") || groupOf(ownId) === groupOf(id))
  ) ids.push(ownId);

  const listed = records.filter((r) =>
    r !== own && (r.specName === "item" || r.specName === "state")
  );
  const matched = listed.filter((r) =>
    ids.includes(comparableId(r.attributes.id))
  );
  if (matched.length === 0 && state.existed) {
    const unclear = listed.some((r) => {
      const other = comparableId(r.attributes.id);
      const name = lastSegment(other || comparableId(r.attributes.name));
      return r.lifecycle !== "deleted" && !sameForm(other, id) &&
        (name === "" || name === lastSegment(id));
    });
    if (unclear) return undefined;
  }
  return matched;
}

/**
 * Stores the final state of a deleted resource and marks its records as
 * deleted: the definition's state, the results of its actions, and the resource
 * as found by list. Everything else list found stays as it is. When its records
 * cannot be told apart, nothing is marked here, and swamp marks all of the
 * definition's.
 */
async function storeDeleted(
  ctx: ModelContext,
  ownName: string,
  state: { id: string; existed: boolean } & Json,
) {
  // Swamp adds a workflow's vary suffix to every name written, so a record is
  // written by its name without it, and one that lacks it cannot be.
  const suffixOf = (spec: string): string => {
    const suffix = ctx.dataOutputOverrides?.find((o) => o.specName === spec)
      ?.resolvedVarySuffix;
    return suffix ? `-${suffix}` : "";
  };
  let records: StoredRecord[] = [];
  let others: StoredRecord[] | undefined;
  try {
    if (ctx.queryData) {
      records = await ctx.queryData(
        `modelId == ${JSON.stringify(ctx.modelId)} && attributes != null`,
      ) as StoredRecord[];
      others = otherRecordsOf(records, ownName + suffixOf("state"), state);
    }
  } catch (e) {
    // The resource is already gone, so a failed lookup must not fail the method.
    log(ctx, "Could not read the stored records: {error}", {
      error: String(e),
    });
  }
  if (!others?.every((r) => r.name.endsWith(suffixOf(r.specName)))) {
    return { dataHandles: [await ctx.writeResource("state", ownName, state)] };
  }

  const gone = { lifecycle: "deleted" } as const;
  const dataHandles = [await ctx.writeResource("state", ownName, state, gone)];
  const write = async (r: StoredRecord, data: Json) => {
    const name = r.name.slice(0, r.name.length - suffixOf(r.specName).length);
    dataHandles.push(await ctx.writeResource(r.specName, name, data, gone));
  };
  for (const r of others) {
    // It keeps its ID and name as Azure wrote them.
    const { id = state.id, name = state.name } = r.attributes;
    await write(r, { ...state, id, name });
  }
  for (const r of records) {
    if (
      r.lifecycle !== "deleted" && r.name.startsWith(`${ownName}-`) &&
      r.name.endsWith(suffixOf(r.specName))
    ) {
      if (r.specName === "result") await write(r, r.attributes);
      // Its values are references to a vault, not to be stored as secrets.
      if (r.specName === "secretResult") await write(r, {});
    }
  }
  return { dataHandles };
}

/** Writes every listed resource to the `item` resource, named from its ARM ID. */
export async function listResources(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  args: Record<string, unknown> = {},
) {
  const g = ctx.globalArgs;
  const apiVersion = await resolveApiVersion(ctx, res, op);
  let next: string | null = withQuery(
    endpointOf(g) + fillPath(op.path, res, g, op, args),
    apiVersion,
    mapArgs(args, op.query),
  );
  const handles: unknown[] = [];
  while (next) {
    const r = await send(g, "GET", next, undefined, {
      headers: Object.fromEntries(
        Object.entries(mapArgs(args, op.headers ?? [])).map((
          [k, v],
        ) => [k, String(v)]),
      ),
    });
    if (!r.json || !Array.isArray(r.json.value)) {
      throw new Error(
        `list response has no value array: ${new URL(next).pathname}`,
      );
    }
    for (const item of r.json.value as Json[]) {
      handles.push(await ctx.writeResource("item", itemName(item), item));
    }
    next = (r.json.nextLink as string | undefined) ?? null;
  }
  return { dataHandles: handles };
}

/** Follows nextLink on a paged action result and merges the pages. */
async function allPages(
  g: Record<string, unknown>,
  first: Json,
): Promise<Json> {
  if (!Array.isArray(first.value) || typeof first.nextLink !== "string") {
    return first;
  }
  const value = [...(first.value as unknown[])];
  let next: string | null = first.nextLink;
  while (next) {
    const r = await send(g, "GET", next);
    value.push(...((r.json?.value as unknown[] | undefined) ?? []));
    next = (r.json?.nextLink as string | undefined) ?? null;
  }
  const rest = { ...first };
  delete rest.nextLink;
  return { ...rest, value };
}

/**
 * Runs an action (POST/GET on the resource). A response body, including the
 * final result of a long-running action and every page of a paged result, is
 * stored under `resultSpec`: "secretResult" (a sensitiveOutput resource, kept
 * in a vault) for actions that can return keys or other secrets, otherwise
 * "result". Actions that change the resource re-read and store it afterwards;
 * an action that removed it (purge) records notFound.
 */
export async function runAction(
  ctx: ModelContext,
  res: ResourceDescriptor,
  op: OpDescriptor,
  name: string,
  args: Record<string, unknown>,
  refresh: boolean,
  resultSpec: "result" | "secretResult" = "result",
) {
  const r = await call(ctx, res, op, {
    body: bodyOf(op, args),
    query: mapArgs(args, op.query),
    args,
  });
  const g = ctx.globalArgs;
  const handles: unknown[] = [];
  if (op.returnsBody) {
    if (r.final) {
      // Arrays and scalars (a package URL as a JSON string) are wrapped.
      const data = Array.isArray(r.final) || typeof r.final !== "object"
        ? { value: r.final }
        : await allPages(g, r.final);
      handles.push(
        await ctx.writeResource(
          resultSpec,
          `${stateName(res, g)}-${name}`,
          data,
        ),
      );
    } else {
      log(ctx, "{action} finished without a result body", { action: name });
    }
  }
  if (refresh) handles.push(await readAndStore(ctx, res, args, true, true));
  return { dataHandles: handles };
}
