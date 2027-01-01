// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

/** Connection settings shared by the models. */
export interface E2bArgs {
  apiKey?: string;
  domain?: string;
}

/** What a method needs from swamp's execution context. */
export interface MethodContext {
  globalArgs: Record<string, unknown>;
  logger: { warning(message: string, props?: Record<string, unknown>): void };
  readResource?(name: string): Promise<Record<string, unknown> | null>;
  writeResource(
    spec: string,
    name: string,
    data: unknown,
    options?: { lifecycle: "deleted" },
    // deno-lint-ignore no-explicit-any
  ): Promise<any>;
}

/** Marks one record as deleted in swamp, and no other of the definition. */
export const GONE = { lifecycle: "deleted" } as const;

/** A method's result: handles to the data it wrote. */
export interface MethodResult {
  dataHandles: unknown[];
}

export type Doc = Record<string, unknown>;

/**
 * Text that is the same for a value before and after a schema has read it,
 * which can reorder keys and turn "5" into 5.
 */
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join()}]`;
  if (value === null || typeof value !== "object") {
    return JSON.stringify(String(value));
  }
  const fields = Object.entries(value).filter(([, field]) =>
    field !== undefined
  ).sort(([a], [b]) => a < b ? -1 : 1);
  return `{${
    fields.map(([name, field]) => `${JSON.stringify(name)}:${canonical(field)}`)
      .join()
  }}`;
}

/**
 * Fails when an input is given under the name it had before.
 *
 * swamp passes the definition's own value under that name, so only a value
 * that differs comes from the caller. The error leaves the value out, since it
 * can be a secret.
 */
export function refuseOldInputs(
  context: MethodContext,
  args: object,
  renamed: Record<string, string>,
): void {
  for (const [old, now] of Object.entries(renamed)) {
    const value = (args as Doc)[old];
    if (
      value !== undefined &&
      canonical(value) !== canonical(context.globalArgs[old])
    ) {
      throw new Error(`The input ${old} is now called ${now}`);
    }
  }
}

const DEFAULT_DOMAIN = "e2b.app";
const USER_AGENT = "swamp-e2b";
const MAX_RETRIES = 5;
const MAX_ERROR_CHARS = 500;
/** The port of E2B's own service in every sandbox */
const ENVD_PORT = 49983;

/** Waits, in one place so tests can shorten them. */
export const timing = {
  /** Longest a Retry-After header may make a request wait */
  maxRetryDelayMs: 60_000,
  /** First wait before a retry without Retry-After; doubles each time */
  retryDelayMs: 1_000,
  /** Pausing and taking a snapshot answer when they are done */
  requestTimeoutMs: 2 * 60_000,
  /** Copying a file's content */
  copyTimeoutMs: 10 * 60_000,
  /** Between looks at a sandbox that is pausing or resuming */
  pollMs: 1_000,
  /** A sandbox with a command gets more time when it has less than this left */
  extendBeforeMs: 2 * 60_000,
  /** How much time it then has */
  extendToMs: 5 * 60_000,
  /** How often a sandbox with a command is checked for that */
  extendCheckMs: 30_000,
  /** Before connecting again to a command after losing its connection */
  reconnectDelayMs: 1_000,
};

/** A request that E2B refused or could not finish. */
export class E2bError extends Error {
  /** HTTP status, or null when no complete response arrived */
  readonly status: number | null;
  /** The server's code for the failure, such as `sandbox_create_failed` */
  readonly code?: string;

  constructor(status: number | null, message: string, code?: string) {
    super(message);
    this.name = "E2bError";
    this.status = status;
    this.code = code;
  }

  /** True when the request may have taken effect. */
  get outcomeUnknown(): boolean {
    return this.status === null || this.status >= 500 ||
      this.code === "idempotency_outcome_unknown" ||
      this.code === "idempotency_in_progress";
  }
}

export const isMissing = (error: unknown) =>
  error instanceof E2bError && error.status === 404;

/** Waits, but no longer than until the signal. */
export const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal?.aborted) return resolve();
    const finish = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    signal?.addEventListener("abort", finish);
  });

export function asRecord(value: unknown): Doc | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Doc
    : undefined;
}

export function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

// --- Settings ---

function resolveKey(g: E2bArgs): string {
  const key = g.apiKey || Deno.env.get("E2B_API_KEY");
  if (!key) {
    throw new Error(
      "E2B credentials not set. Provide an apiKey global argument " +
        "(wireable with a vault.get(...) expression), or set the " +
        "E2B_API_KEY environment variable.",
    );
  }
  return key;
}

const domainOf = (g: E2bArgs) =>
  g.domain || Deno.env.get("E2B_DOMAIN") || DEFAULT_DOMAIN;

const trimmed = (url: string) => url.replace(/\/+$/, "");

const apiUrl = (g: E2bArgs) =>
  trimmed(Deno.env.get("E2B_API_URL") || `https://api.${domainOf(g)}`);

// --- Error text ---

/**
 * Removes secrets from server text: exact values, their JSON form, and the
 * parts of web addresses that can hold one. Longest first, so a secret that
 * contains another is removed whole. Very short values stay: removing "1" or
 * "yes" hides the error and protects nothing.
 */
export function redact(text: string, secrets: string[]): string {
  const forms = [
    ...new Set(
      secrets.filter((s) => s.length > 3)
        .flatMap((s) => [s, JSON.stringify(s).slice(1, -1)]),
    ),
  ].sort((a, b) => b.length - a.length);
  let out = text;
  for (const form of forms) out = out.replaceAll(form, "***");
  return out.replace(
    /https?:\/\/[^\s"'<>]+/gi,
    (url) =>
      url.replace(/^(https?:\/\/)[^/?#]*@/i, "$1***@")
        .replace(/\?[^#]+/, "?***"),
  );
}

/** Makes server text safe to log: one line, no control characters. */
export function cleanText(text: string): string {
  const flat = text
    // deno-lint-ignore no-control-regex
    .replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\p{Cc}/gu, "")
    .trim();
  return flat.length > MAX_ERROR_CHARS
    ? `${flat.slice(0, MAX_ERROR_CHARS)}...`
    : flat;
}

// --- Requests ---

/** One request to make. */
export interface ApiRequest {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, string | undefined>;
  headers?: Record<string, string>;
  body?: Doc;
  /** A body that is not JSON */
  raw?: { type?: string; content: Uint8Array };
  /** Values to remove from error messages, besides the key */
  secrets?: string[];
  /** Makes E2B answer a repeat like the first request, doing nothing again */
  once?: boolean;
  /** Repeating this one could do something twice */
  noRepeat?: boolean;
  timeoutMs?: number;
  /** Gives the request up */
  signal?: AbortSignal;
}

function failure(request: ApiRequest, status: number, body: string): E2bError {
  const error = asRecord(parseJson(body));
  const code = typeof error?.error_code === "string"
    ? cleanText(error.error_code)
    : undefined;
  // Redact before shortening, so a secret cut in half cannot slip through.
  const detail = cleanText(redact(
    typeof error?.message === "string" ? error.message : body,
    request.secrets ?? [],
  ));
  return new E2bError(
    status,
    `E2B API error: ${request.method} ${request.path} returned ${status}: ` +
      `${code ? `${code}: ` : ""}${detail || "no details"}${
        status === 401 ? ". Check the API key" : ""
      }`,
    code,
  );
}

function networkError(request: ApiRequest, error?: unknown): E2bError {
  const timedOut = error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError");
  const unknown = request.method === "GET"
    ? ""
    : "; whether it took effect is unknown";
  return new E2bError(
    null,
    `${
      timedOut ? "Timed out waiting for" : "Lost the connection to"
    } E2B: ${request.method} ${request.path}${unknown}`,
  );
}

function retryDelay(resp: Response | undefined, attempt: number): number {
  const seconds = Number(resp?.headers.get("Retry-After")?.trim() || NaN);
  const delay = Number.isFinite(seconds)
    ? seconds * 1000
    : 2 ** attempt * timing.retryDelayMs;
  return Math.min(Math.max(0, delay), timing.maxRetryDelayMs);
}

/** Whether a refusal is about this moment and not about the request. */
function passing(resp: Response, body: string, request: ApiRequest): boolean {
  if (resp.status === 429) return true;
  if (request.noRepeat) return false;
  if (asRecord(parseJson(body))?.error_code === "idempotency_in_progress") {
    return true;
  }
  return resp.status >= 500 && resp.headers.get("Should-Retry") !== "false";
}

/**
 * Makes a request and returns what `read` makes of its successful response. A
 * connection lost while reading is handled like one lost before. Every request
 * of the runtime can be repeated without harm, because it asks for a state
 * and not for a change, or because it carries a key by which E2B recognises
 * the repeat. The exception is `noRepeat`.
 */
async function send<T>(
  base: string,
  headers: Record<string, string>,
  request: ApiRequest,
  read: (resp: Response) => T | Promise<T>,
): Promise<T> {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(request.query ?? {})) {
    if (value !== undefined && value !== "") query.set(name, value);
  }
  const text = query.toString();
  const url = `${base}${request.path}${text ? `?${text}` : ""}`;
  const sent: Record<string, string> = {
    "User-Agent": USER_AGENT,
    ...headers,
    ...request.headers,
  };
  const type = request.raw ? request.raw.type : "application/json";
  if (type && (request.raw || request.body)) sent["Content-Type"] = type;
  if (request.once) sent["Idempotency-Key"] = crypto.randomUUID();
  for (let attempt = 0;; attempt++) {
    const mayRetry = attempt < MAX_RETRIES && !request.signal?.aborted;
    let resp: Response;
    try {
      resp = await fetch(url, {
        method: request.method,
        headers: sent,
        body: request.raw
          ? request.raw.content as BodyInit
          : request.body && JSON.stringify(request.body),
        // fetch would pass the key on to wherever a redirect leads.
        redirect: "error",
        signal: AbortSignal.any([
          AbortSignal.timeout(request.timeoutMs ?? timing.requestTimeoutMs),
          ...(request.signal ? [request.signal] : []),
        ]),
      });
      if (resp.ok) return await read(resp);
    } catch (error) {
      if (request.noRepeat || !mayRetry) throw networkError(request, error);
      await sleep(retryDelay(undefined, attempt), request.signal);
      continue;
    }
    const body = await resp.text().catch(() => "");
    if (!mayRetry || !passing(resp, body, request)) {
      throw failure(request, resp.status, body);
    }
    await sleep(retryDelay(resp, attempt), request.signal);
  }
}

/** Makes a request to the E2B API and returns the JSON it answers with. */
async function sendApi(
  g: E2bArgs,
  request: ApiRequest,
): Promise<{ value: unknown; headers: Headers }> {
  const key = resolveKey(g);
  const { text, status, headers } = await send(
    apiUrl(g),
    { "X-API-Key": key },
    { ...request, secrets: [key, ...(request.secrets ?? [])] },
    async (resp) => ({
      text: await resp.text(),
      status: resp.status,
      headers: resp.headers,
    }),
  );
  // Done, or accepted, and nothing to say about it.
  if (status === 204 || (status === 202 && !text)) {
    return { value: {}, headers };
  }
  const value = parseJson(text);
  if (value === undefined) {
    throw new E2bError(
      null,
      `E2B API: ${request.method} ${request.path} returned something other ` +
        "than JSON",
    );
  }
  return { value, headers };
}

/** Makes a request to the E2B API and returns the object it answers with. */
export async function call(g: E2bArgs, request: ApiRequest): Promise<Doc> {
  const doc = asRecord((await sendApi(g, request)).value);
  if (!doc) {
    throw new E2bError(
      null,
      `E2B API: ${request.method} ${request.path} returned no object`,
    );
  }
  return doc;
}

/** Every item of a paginated list. */
export async function listAll(
  g: E2bArgs,
  path: string,
  query: Record<string, string | undefined>,
): Promise<Doc[]> {
  const items: Doc[] = [];
  const seen = new Set<string>();
  let nextToken: string | undefined;
  while (true) {
    const { value: page, headers } = await sendApi(g, {
      method: "GET",
      path,
      query: { ...query, limit: "100", nextToken },
    });
    if (!Array.isArray(page)) {
      throw new Error(`E2B API: GET ${path} returned no list`);
    }
    items.push(...page as Doc[]);
    nextToken = headers.get("X-Next-Token") || undefined;
    if (!nextToken) return items;
    if (seen.has(nextToken)) {
      throw new Error(`E2B API: GET ${path} repeats a page`);
    }
    seen.add(nextToken);
  }
}

/**
 * Uploads to an address that E2B gave out. The address itself is the
 * permission, so it stays out of errors, and the key is not sent there.
 */
export async function uploadTo(
  url: string,
  headers: Record<string, string>,
  content: Uint8Array,
  what: string,
): Promise<void> {
  try {
    await send(url, headers, {
      method: "PUT",
      path: "",
      raw: { content },
      timeoutMs: timing.copyTimeoutMs,
    }, (resp) => resp.body?.cancel());
  } catch (error) {
    const status = error instanceof E2bError ? error.status : null;
    throw new Error(
      `Could not upload ${what}: ${
        status ? `the store answered ${status}` : "the connection was lost"
      }`,
    );
  }
}

// --- Sandboxes ---

/** Where a sandbox's name is kept. E2B itself knows sandboxes only by ID. */
export const NAME_KEY = "swamp-name";
/** On a fork: the snapshot it was made from, which is deleted with it */
export const FORK_KEY = "swamp-fork-snapshot";

const NAME = /^[A-Za-z0-9_-]{1,128}$/;
const SANDBOX_ID = /^[a-z0-9]{16,40}$/;

/** Checks a sandbox name before it becomes part of a path or a record. */
export function sandboxName(value: unknown, arg = "name"): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(`Set ${arg} to the name of a sandbox`);
  }
  if (!NAME.test(value)) {
    throw new Error(
      `"${value}" is not a sandbox name: use at most 128 letters, digits, ` +
        "hyphens and underscores",
    );
  }
  return value;
}

export const target = (context: MethodContext, args: { name?: string }) =>
  sandboxName(args.name ?? context.globalArgs.name);

/** The name of a sandbox in swamp, or its ID when it has none. */
export function nameOf(doc: Doc): string {
  const name = asRecord(doc.metadata)?.[NAME_KEY];
  return typeof name === "string" && NAME.test(name)
    ? name
    : String(doc.sandboxID);
}

/**
 * Data instance names for records other than a sandbox's state. A sandbox
 * name cannot hold a dot, so these never meet the state of another sandbox.
 */
export const recordName = (sandbox: string, record: string) =>
  `${sandbox}.${record}`;

export const sandboxPath = (doc: Doc, rest = "") =>
  `/sandboxes/${encodeURIComponent(String(doc.sandboxID))}${rest}`;

export const notFound = (name: string) =>
  new Error(`Sandbox "${name}" not found`);

/** Reads a sandbox by its ID, or null when it is gone. */
export async function readById(g: E2bArgs, id: string): Promise<Doc | null> {
  try {
    return await call(g, {
      method: "GET",
      path: sandboxPath({ sandboxID: id }),
    });
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

/** Looks a sandbox up by the name in its metadata, or else by its ID. */
export async function lookUp(g: E2bArgs, name: string): Promise<Doc | null> {
  const found = await listAll(g, "/v2/sandboxes", {
    metadata: new URLSearchParams({ [NAME_KEY]: name }).toString(),
    state: "running,paused",
  });
  if (found.length > 1) {
    throw new Error(
      `${found.length} sandboxes are named "${name}"; give the ID of one ` +
        `as the name instead: ${
          found.map(({ sandboxID }) => sandboxID).join(", ")
        }`,
    );
  }
  if (found.length === 1) return await readById(g, String(found[0].sandboxID));
  return SANDBOX_ID.test(name) ? await readById(g, name) : null;
}

/**
 * Finds a sandbox. The ID in swamp's own record comes first: it still tells
 * two sandboxes with one name apart, and it works for a sandbox so new that
 * E2B does not list it yet.
 */
export async function find(
  context: MethodContext,
  name: string,
): Promise<Doc | null> {
  const g = context.globalArgs;
  const stored = await context.readResource?.(name).catch(() => null);
  if (stored && typeof stored.sandboxID === "string" && !stored.deletedAt) {
    const live = await readById(g, stored.sandboxID);
    if (live && (nameOf(live) === name || live.sandboxID === name)) return live;
  }
  return await lookUp(g, name);
}

// --- Inside a sandbox ---

/** What it takes to reach the service inside a running sandbox. */
export interface Session {
  name: string;
  id: string;
  token: string;
  url: string;
}

function sessionOf(g: E2bArgs, name: string, doc: Doc): Session {
  const id = String(doc.sandboxID);
  const domain = typeof doc.domain === "string" && doc.domain
    ? doc.domain
    : domainOf(g);
  // As in E2B's SDKs, the variable included. A self-hosted E2B has only the address by host name.
  const url = Deno.env.get("E2B_SANDBOX_URL") ||
    (domain === DEFAULT_DOMAIN
      ? `https://sandbox.${domain}`
      : `https://${ENVD_PORT}-${id}.${domain}`);
  return {
    name,
    id,
    token: String(doc.envdAccessToken ?? ""),
    url: trimmed(url),
  };
}

/** Seconds that a sandbox runs for once it is resumed. */
const DEFAULT_TIMEOUT = 300;

/** The settings of the definition, if it is the one that made the sandbox. */
export const ownSettings = (context: MethodContext, name: string): Doc =>
  context.globalArgs.name === name ? context.globalArgs : {};

/** Finds a sandbox and resumes it unless it is running. */
export async function running(
  context: MethodContext,
  name: string,
  waitMs: number,
): Promise<{ doc: Doc; session: Session }> {
  const g = context.globalArgs;
  const giveUpAt = Date.now() + waitMs;
  let doc = await find(context, name);
  while (true) {
    if (!doc) throw notFound(name);
    if (doc.state === "running") {
      return { doc, session: sessionOf(g, name, doc) };
    }
    try {
      await call(g, {
        method: "POST",
        path: `/v2${sandboxPath(doc, "/connect")}`,
        body: {
          timeout: ownSettings(context, name).timeout ?? DEFAULT_TIMEOUT,
        },
      });
    } catch (error) {
      // Still pausing, or another request is resuming it.
      const busy = error instanceof E2bError && error.status === 409 &&
        error.code !== "sandbox_snapshot_guest_agent_unresponsive";
      if (!busy || Date.now() + timing.pollMs > giveUpAt) throw error;
      await sleep(timing.pollMs);
    }
    const now = await readById(g, String(doc.sandboxID));
    if (now?.state !== "running" && Date.now() > giveUpAt) {
      throw new Error(`Sandbox "${name}" did not resume in time`);
    }
    doc = now;
  }
}

/** Runs as root instead of the template's default user. */
const ROOT = { "Authorization": `Basic ${btoa("root:")}` };

/** Makes a request to the service inside a sandbox. */
export const sendInside = <T>(
  session: Session,
  request: ApiRequest & { sudo?: boolean },
  read: (resp: Response) => T | Promise<T>,
): Promise<T> =>
  send(
    session.url,
    {
      "E2b-Sandbox-Id": session.id,
      "E2b-Sandbox-Port": String(ENVD_PORT),
      "X-Access-Token": session.token,
      ...(request.sudo ? ROOT : {}),
    },
    { ...request, secrets: [session.token, ...(request.secrets ?? [])] },
    read,
  );

/** Makes a request about the content of a volume, with the volume's token. */
export const sendToVolume = <T>(
  g: E2bArgs,
  volume: Doc,
  request: ApiRequest,
  read: (resp: Response) => T | Promise<T>,
): Promise<T> => {
  const token = String(volume.token ?? "");
  // As in E2B's SDKs. Only a cluster of one's own has a domain of its own.
  const url = Deno.env.get("E2B_VOLUME_API_URL") ||
    `https://api.${volume.domain || domainOf(g)}`;
  return send(trimmed(url), { "Authorization": `Bearer ${token}` }, {
    ...request,
    secrets: [token],
  }, read);
};

/** Reads a file in a sandbox, but no more than `max` bytes of it. */
export const readInside = (
  session: Session,
  path: string,
  max: number,
  sudo = false,
): Promise<Uint8Array> =>
  sendInside(
    session,
    {
      method: "GET",
      path: "/files",
      query: { path, username: sudo ? "root" : undefined },
      timeoutMs: timing.copyTimeoutMs,
    },
    async (resp) => {
      const chunks: Uint8Array[] = [];
      let size = 0;
      for await (const chunk of resp.body ?? []) {
        chunks.push(chunk);
        size += chunk.length;
        if (size > max) break;
      }
      const all = new Blob(chunks as BlobPart[]);
      return new Uint8Array(await all.slice(0, max).arrayBuffer());
    },
  );
