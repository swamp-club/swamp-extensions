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

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

/** Connection settings shared by the models. */
export interface DaytonaArgs {
  apiKey?: string;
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

const DEFAULT_URL = "https://api.daytona.com";
const USER_AGENT = "swamp-daytona";
const MAX_RETRIES = 5;
const MAX_ERROR_CHARS = 500;

/** Waits, in one place so tests can shorten them. */
export const timing = {
  /** Longest a Retry-After header may make a request wait */
  maxRetryDelayMs: 60_000,
  /** First wait before a retry without Retry-After; doubles each time */
  retryDelayMs: 1_000,
  requestTimeoutMs: 2 * 60_000,
  /** Copying a file's content */
  copyTimeoutMs: 10 * 60_000,
  /** Between looks at something that changes */
  pollMs: 1_000,
  /** Longest that Daytona is asked to hold a request until something changes */
  holdMs: 50_000,
  /** A sandbox with a command gets more time when it has less than this left */
  extendBeforeMs: 2 * 60_000,
  /** How often a sandbox with a command is checked for that */
  extendCheckMs: 30_000,
  /** How long to look for a command whose start got no answer */
  lostStartMs: 10_000,
  /** How long a delete may wait for sandboxes that are being deleted */
  busyMs: 2 * 60_000,
};

/** A request that Daytona refused or could not finish. */
export class DaytonaError extends Error {
  /** HTTP status, or null when no complete response arrived */
  readonly status: number | null;
  /** The server's code for the failure, such as `CONFLICT` */
  readonly code?: string;

  constructor(status: number | null, message: string, code?: string) {
    super(message);
    this.name = "DaytonaError";
    this.status = status;
    this.code = code;
  }

  /** True when the request may have taken effect. */
  get outcomeUnknown(): boolean {
    return this.status === null || this.status >= 500;
  }
}

export const isMissing = (error: unknown) =>
  error instanceof DaytonaError && error.status === 404;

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

function resolveKey(g: DaytonaArgs): string {
  const key = g.apiKey || Deno.env.get("DAYTONA_API_KEY");
  if (!key) {
    throw new Error(
      "Daytona credentials not set. Provide an apiKey global argument " +
        "(wireable with a vault.get(...) expression), or set the " +
        "DAYTONA_API_KEY environment variable.",
    );
  }
  return key;
}

const trimmed = (url: string) => url.replace(/\/+$/, "");

/** The variable is the one of Daytona's own SDKs. */
const apiUrl = () => trimmed(Deno.env.get("DAYTONA_V2_API_URL") || DEFAULT_URL);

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
  /** `null` is a body of its own: it resets what the request sets */
  body?: Doc | null;
  /** A file to send as a form, which is how Daytona takes one */
  file?: Uint8Array;
  /** Fields of that form, for a build. The file is its context then */
  form?: Doc;
  /** Values to remove from error messages, besides the key */
  secrets?: string[];
  /** Repeating this one could do something twice */
  noRepeat?: boolean;
  timeoutMs?: number;
  /** Change only the version that was read: the ETag of that answer */
  ifMatch?: string;
  /** Refuse to change something that exists */
  createOnly?: boolean;
  /** Gives the request up */
  signal?: AbortSignal;
}

function failure(
  request: ApiRequest,
  status: number,
  body: string,
): DaytonaError {
  const error = asRecord(parseJson(body));
  const code = typeof error?.code === "string"
    ? cleanText(error.code)
    : undefined;
  // Redact before shortening, so a secret cut in half cannot slip through.
  const detail = cleanText(redact(
    typeof error?.message === "string" ? error.message : body,
    request.secrets ?? [],
  ));
  return new DaytonaError(
    status,
    `Daytona API error: ${request.method} ${request.path} returned ` +
      `${status}: ${code ? `${code}: ` : ""}${detail || "no details"}${
        status === 401 ? ". Check the API key" : ""
      }`,
    code,
  );
}

function networkError(request: ApiRequest, error?: unknown): DaytonaError {
  const timedOut = error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError");
  const unknown = request.method === "GET"
    ? ""
    : "; whether it took effect is unknown";
  return new DaytonaError(
    null,
    `${
      timedOut ? "Timed out waiting for" : "Lost the connection to"
    } Daytona: ${request.method} ${request.path}${unknown}`,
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
const passing = (status: number, request: ApiRequest) =>
  status === 429 || (status >= 500 && status !== 501 && !request.noRepeat);

/**
 * Makes a request and returns what `read` makes of its successful response. A
 * connection lost while reading is handled like one lost before. Every request
 * of the runtime can be repeated without harm, because it asks for a state
 * and not for a change, or because it carries a key by which Daytona
 * recognises the repeat. The exception is `noRepeat`.
 */
async function send<T>(
  base: string,
  token: string,
  request: ApiRequest,
  read: (resp: Response) => T | Promise<T>,
): Promise<T> {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(request.query ?? {})) {
    if (value !== undefined && value !== "") query.set(name, value);
  }
  const text = query.toString();
  const url = `${base}${request.path}${text ? `?${text}` : ""}`;
  const headers: Record<string, string> = {
    "User-Agent": USER_AGENT,
    "Authorization": `Bearer ${token}`,
    ...(request.ifMatch ? { "If-Match": request.ifMatch } : {}),
    ...(request.createOnly ? { "If-None-Match": "*" } : {}),
  };
  let body: BodyInit | undefined;
  if (request.file) {
    body = new FormData();
    for (const [name, value] of Object.entries(request.form ?? {})) {
      body.append(name, String(value));
    }
    const part = request.form ? "context" : "file";
    body.append(part, new Blob([request.file as BlobPart]), part);
  } else if (request.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(request.body);
  }
  const secrets = [token, ...(request.secrets ?? [])];
  for (let attempt = 0;; attempt++) {
    const mayRetry = attempt < MAX_RETRIES && !request.signal?.aborted;
    let resp: Response;
    try {
      resp = await fetch(url, {
        method: request.method,
        headers,
        body,
        // fetch would pass the key on to wherever a redirect leads.
        redirect: "error",
        signal: AbortSignal.any([
          AbortSignal.timeout(request.timeoutMs ?? timing.requestTimeoutMs),
          ...(request.signal ? [request.signal] : []),
        ]),
      });
      if (resp.ok) return await read(resp);
    } catch (error) {
      // The answer was complete, but not what it should be.
      if (error instanceof DaytonaError) throw error;
      if (request.noRepeat || !mayRetry) throw networkError(request, error);
      await sleep(retryDelay(undefined, attempt), request.signal);
      continue;
    }
    const answer = await resp.text().catch(() => "");
    if (!mayRetry || !passing(resp.status, request)) {
      throw failure({ ...request, secrets }, resp.status, answer);
    }
    await sleep(retryDelay(resp, attempt), request.signal);
  }
}

/** The object in an answer, or an empty one when it says nothing. */
const objectIn = (request: ApiRequest) => async (resp: Response) => {
  const text = await resp.text();
  const doc = text ? asRecord(parseJson(text)) : {};
  if (!doc) {
    throw new DaytonaError(
      null,
      `Daytona API: ${request.method} ${request.path} returned no object`,
    );
  }
  return doc;
};

/** Makes a request to the Daytona API and returns the object it answers with. */
export const call = (g: DaytonaArgs, request: ApiRequest): Promise<Doc> =>
  send(apiUrl(), resolveKey(g), request, objectIn(request));

/** The version of what a path holds, for `ifMatch`. */
export async function versionOf(g: DaytonaArgs, path: string): Promise<string> {
  const tag = await send(
    apiUrl(),
    resolveKey(g),
    { method: "GET", path },
    async (resp) => {
      await resp.body?.cancel();
      return resp.headers.get("ETag");
    },
  );
  if (!tag) throw new Error(`Daytona API: GET ${path} returned no ETag`);
  return tag;
}

/** Reads something, or null when it does not exist. */
export async function read(
  g: DaytonaArgs,
  path: string,
  query: Record<string, string | undefined> = {},
  signal?: AbortSignal,
): Promise<Doc | null> {
  try {
    return await call(g, { method: "GET", path, query, signal });
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

/** Every item of a search, which is in the field `items` of each page. */
export async function searchAll(
  g: DaytonaArgs,
  path: string,
  items: string,
  query: Record<string, string | undefined>,
): Promise<Doc[]> {
  const found: Doc[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  while (true) {
    const page = await call(g, {
      method: "GET",
      path,
      query: { ...query, limit: "200", cursor },
    });
    if (!Array.isArray(page[items])) {
      throw new Error(`Daytona API: GET ${path} returned no list`);
    }
    // The cursor of an item is for searching on from it.
    for (const { cursor: _, ...item } of page[items] as Doc[]) found.push(item);
    cursor = typeof page.next_cursor === "string"
      ? page.next_cursor
      : undefined;
    if (!cursor) return found;
    if (seen.has(cursor)) {
      throw new Error(`Daytona API: GET ${path} repeats a page`);
    }
    seen.add(cursor);
  }
}

// --- Sandboxes ---

const NAME = /^[A-Za-z0-9_-]{1,128}$/;
/** Daytona keeps these for IDs. */
const RESERVED = /^(sbx|vol|snap|img)_/;
const SANDBOX_ID = /^sbx_[A-Za-z0-9-]+$/;

/** Checks a name before it becomes part of a path or a record. */
export function checkName(
  value: unknown,
  arg = "name",
  what = "sandbox",
): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(`Set ${arg} to the name of a ${what}`);
  }
  if (!NAME.test(value)) {
    throw new Error(
      `"${value}" is not a ${what} name: use at most 128 letters, digits, ` +
        "hyphens and underscores",
    );
  }
  return value;
}

/** Checks the name of something new. */
export function newName(value: unknown, arg?: string, what?: string): string {
  const name = checkName(value, arg, what);
  if (RESERVED.test(name)) {
    throw new Error(`"${name}" starts like an ID of Daytona's; pick another`);
  }
  return name;
}

export const target = (context: MethodContext, args: { name?: string }) =>
  checkName(args.name ?? context.globalArgs.name);

/** The name of a sandbox in swamp, or its ID when the name will not do. */
export const nameOf = (doc: Doc): string =>
  typeof doc.name === "string" && NAME.test(doc.name)
    ? doc.name
    : String(doc.id);

/**
 * Data instance names for records other than a sandbox's state. A name here
 * cannot hold a dot, so these never meet the state of another sandbox.
 */
export const recordName = (sandbox: string, record: string) =>
  `${sandbox}.${record}`;

export const sandboxPath = (doc: Doc, rest = "") =>
  `/sandboxes/${encodeURIComponent(String(doc.id))}${rest}`;

export const notFound = (name: string) =>
  new Error(`Sandbox "${name}" not found`);

/** Daytona still shows a deleted sandbox for a while. */
const isGone = (doc: Doc) =>
  doc.status === "deleting" || doc.status === "deleted";

/** Reads a sandbox by its ID, or null when it is gone. */
export async function readById(
  g: DaytonaArgs,
  id: string,
  query?: Record<string, string>,
  signal?: AbortSignal,
): Promise<Doc | null> {
  const doc = await read(g, sandboxPath({ id }), query, signal);
  return doc && !isGone(doc) ? doc : null;
}

/** Looks a sandbox up by its name, or else by its ID. */
export async function lookUp(
  g: DaytonaArgs,
  name: string,
): Promise<Doc | null> {
  if (SANDBOX_ID.test(name)) return await readById(g, name);
  const found = (await searchAll(g, "/sandboxes/search", "sandboxes", {
    name_prefix: name,
  })).filter((doc) => doc.name === name && !isGone(doc));
  if (found.length > 1) {
    throw new Error(
      `${found.length} sandboxes are named "${name}"; give the ID of one ` +
        `as the name instead: ${found.map(({ id }) => id).join(", ")}`,
    );
  }
  // A search can be a little behind, and shows less than the sandbox itself.
  return found.length ? await readById(g, String(found[0].id)) : null;
}

/**
 * Finds a sandbox. The ID in swamp's own record comes first: it still tells
 * two sandboxes with one name apart, and it works for a sandbox so new that
 * a search does not find it yet.
 */
export async function find(
  context: MethodContext,
  name: string,
): Promise<Doc | null> {
  const g = context.globalArgs;
  const stored = await context.readResource?.(name).catch(() => null);
  if (stored && typeof stored.id === "string" && !stored.deletedAt) {
    const live = await readById(g, stored.id);
    if (live && (nameOf(live) === name || live.id === name)) return live;
  }
  return await lookUp(g, name);
}

/** States that a sandbox stays in until somebody does something. */
const SETTLED = ["running", "paused", "stopped", "failed", "lost"];
/** Where a sandbox that is on its way to rest will end up. */
const HEADED: Record<string, string> = {
  pausing: "paused",
  stopping: "stopped",
};
/** Final ones: the sandbox accepts nothing but a delete. */
export const BROKEN = ["failed", "lost"];

/** Why a sandbox does not run, for the end of a sentence. */
export const reasonOf = (doc: Doc) =>
  doc.error ? `: ${cleanText(String(doc.error))}` : "";

/**
 * Waits until a sandbox is in a state, by default any that lasts. Null means
 * that it is gone.
 */
export async function settle(
  g: DaytonaArgs,
  name: string,
  doc: Doc,
  giveUpAt: number,
  wanted: string[] = SETTLED,
): Promise<Doc | null> {
  let now: Doc | null = doc;
  while (now) {
    const status = String(now.status);
    // A start that was accepted but has not begun shows the state before it.
    if (wanted.includes(status) && !now.start_pending) return now;
    if (BROKEN.includes(status)) {
      throw new Error(
        `Sandbox "${name}" ${status}${reasonOf(now)}. Delete it to use the ` +
          "name again",
      );
    }
    const left = giveUpAt - Date.now();
    if (left <= 0) {
      throw new Error(
        `Sandbox "${name}" is still ${status}; run sync later to check on it`,
      );
    }
    const asked = Date.now();
    now = await readById(g, String(doc.id), {
      wait_exact: HEADED[status] ?? wanted[0],
      timeout_ms: String(Math.min(left, timing.holdMs)),
    });
    // Do not hurry when the answer came at once and nothing has changed.
    if (now && !wanted.includes(String(now.status))) {
      await sleep(timing.pollMs - (Date.now() - asked));
    }
  }
  return null;
}

/** Finds a sandbox and starts or resumes it unless it is running. */
export async function running(
  context: MethodContext,
  name: string,
  waitMs: number,
): Promise<Doc> {
  const g = context.globalArgs;
  const giveUpAt = Date.now() + waitMs;
  let doc = await find(context, name);
  if (doc) doc = await settle(g, name, doc, giveUpAt);
  if (!doc) throw notFound(name);
  const status = String(doc.status);
  if (status === "running") return doc;
  if (BROKEN.includes(status)) {
    throw new Error(
      `Sandbox "${name}" ${status}${reasonOf(doc)}. Delete it`,
    );
  }
  try {
    await call(g, {
      method: "POST",
      path: sandboxPath(doc, status === "paused" ? "/resume" : "/start"),
      body: {
        queue_timeout_seconds: Math.max(1, Math.ceil(waitMs / 1000)),
      },
    });
  } catch (error) {
    // Somebody else has started it, or its first answer was lost.
    if (!(error instanceof DaytonaError) || error.status !== 409) throw error;
    const now = await readById(g, String(doc.id));
    if (now?.status === status && !now.start_pending) throw error;
  }
  const now = await readById(g, String(doc.id));
  const up = now && await settle(g, name, now, giveUpAt, ["running"]);
  if (!up) throw notFound(name);
  return up;
}

// --- Inside a sandbox ---

/** Reaches the service inside a running sandbox. */
export interface Session {
  name: string;
  id: string;
  send<T>(
    request: ApiRequest,
    read: (resp: Response) => T | Promise<T>,
  ): Promise<T>;
  call(request: ApiRequest): Promise<Doc>;
}

/** A token is replaced when it has less than this left. */
const TOKEN_MARGIN_MS = 5 * 60_000;

/**
 * Opens a sandbox. It gets a token that is good for this sandbox and an hour
 * only, so the API key itself never goes there.
 */
export function open(g: DaytonaArgs, name: string, doc: Doc): Session {
  const id = String(doc.id);
  const base = trimmed(String(doc.toolbox_proxy_url ?? ""));
  if (!base) throw new Error(`Daytona gave no address for "${name}"`);
  let token = "";
  let expiresAt = 0;
  const session: Session = {
    name,
    id,
    async send(request, read) {
      if (expiresAt - Date.now() < TOKEN_MARGIN_MS) {
        const made = await call(g, {
          method: "POST",
          path: sandboxPath(doc, "/access-token"),
          body: { operations: ["toolbox"] },
          signal: request.signal,
        });
        token = String(made.access_token ?? "");
        expiresAt = Date.parse(String(made.expires_at)) || 0;
      }
      return await send(
        `${base}/${encodeURIComponent(id)}`,
        token,
        request,
        read,
      );
    },
    call: (request) => session.send(request, objectIn(request)),
  };
  return session;
}
