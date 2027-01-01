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

// Auto-generated shared helper for Vercel sandbox extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

/** Connection settings shared by the sandbox models. */
export interface VercelArgs {
  token?: string;
  teamId?: string;
  slug?: string;
  projectId?: string;
}

/** What a method needs from swamp's execution context. */
export interface MethodContext {
  globalArgs: Record<string, unknown>;
  logger: { warning(message: string, props?: Record<string, unknown>): void };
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

/** One request to make. */
export interface ApiRequest {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, string | undefined>;
  body?: Doc;
  /** A body that is not JSON */
  raw?: { type: string; content: Uint8Array; headers?: Record<string, string> };
  /** Values to remove from error messages, besides the token */
  secrets?: string[];
  timeoutMs?: number;
  /** Gives the request up */
  signal?: AbortSignal;
}

const DEFAULT_BASE_URL = "https://api.vercel.com";
const USER_AGENT = "swamp-vercel-sandboxes";
const MAX_RETRIES = 3;
const MAX_ERROR_CHARS = 500;

/** Waits, in one place so tests can shorten them. */
export const timing = {
  /** Longest a Retry-After header may make a request wait */
  maxRetryDelayMs: 60_000,
  /** First wait before a retry without Retry-After; doubles each time */
  retryDelayMs: 1_000,
  requestTimeoutMs: 60_000,
  /** Creating, stopping, snapshotting and deleting answer when they are done */
  slowRequestTimeoutMs: 5 * 60_000,
  /** Between looks at a sandbox that is starting or stopping */
  pollMs: 1_000,
  /** How often, and how many times, to look for what a lost request did */
  settleDelayMs: 3_000,
  settleAttempts: 20,
  /** How close to the end of its time a session with a command is extended */
  extendBeforeMs: 60_000,
  /** By how much, at most, each time */
  extendByMs: 5 * 60_000,
  /** How often a session with a command is checked for that */
  extendCheckMs: 15_000,
  /** How long after a command's time limit to kill what it left running */
  killAfterMs: 1_500,
  /** How much longer to wait for the end of a command that was killed */
  commandGraceMs: 8_000,
};

/** A request that Vercel refused or could not finish. */
export class VercelError extends Error {
  /** HTTP status, or null when no complete response arrived */
  readonly status: number | null;
  /** The server's code for the failure, such as `sandbox_stopping` */
  readonly code?: string;
  /** The project does not exist, which says nothing about what is in it */
  readonly noProject: boolean;

  constructor(
    status: number | null,
    message: string,
    code?: string,
    noProject = false,
  ) {
    super(message);
    this.name = "VercelError";
    this.status = status;
    this.code = code;
    this.noProject = noProject;
  }

  /** True when the request may have taken effect. */
  get outcomeUnknown(): boolean {
    return this.status === null || this.status >= 500;
  }
}

/** Whether what was asked for is not there, in a project that is. */
export const isMissing = (error: unknown) =>
  error instanceof VercelError && error.status === 404 && !error.noProject;

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export function asRecord(value: unknown): Doc | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Doc
    : undefined;
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

// --- Settings ---

function resolveToken(g: VercelArgs): string {
  const token = g.token || Deno.env.get("VERCEL_TOKEN");
  if (!token) {
    throw new Error(
      "Vercel credentials not set. Provide a token global argument " +
        "(wireable with a vault.get(...) expression), or set the " +
        "VERCEL_TOKEN environment variable.",
    );
  }
  return token;
}

/** The project that holds the sandboxes, by ID or name. */
export function project(g: VercelArgs): string {
  const id = g.projectId || Deno.env.get("VERCEL_PROJECT_ID");
  if (!id) {
    throw new Error(
      "Every sandbox belongs to a Vercel project. Set the projectId global " +
        "argument, or the VERCEL_PROJECT_ID environment variable.",
    );
  }
  return id;
}

/** The team in the global arguments, or else in Vercel's own variables. */
function team(g: VercelArgs): Record<string, string | undefined> {
  if (g.teamId || g.slug) return { teamId: g.teamId, slug: g.slug };
  return {
    teamId: Deno.env.get("VERCEL_TEAM_ID") || Deno.env.get("VERCEL_ORG_ID"),
  };
}

// --- Error text ---

/**
 * Removes secrets from server text: exact values, their JSON form, and the
 * parts of web addresses that can hold one. Longest first, so a secret that
 * contains another is removed whole.
 */
export function redact(text: string, secrets: string[]): string {
  const forms = [
    ...new Set(
      secrets.filter((s) => s !== "")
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
function cleanText(text: string): string {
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

function apiError(
  g: VercelArgs,
  request: ApiRequest,
  status: number,
  body: string,
): VercelError {
  const error = asRecord(asRecord(parseJson(body))?.error);
  const code = typeof error?.code === "string" ? error.code : undefined;
  // Redact before shortening, so a secret cut in half cannot slip through.
  const detail = cleanText(redact(
    typeof error?.message === "string" ? error.message : body,
    [resolveToken(g), ...(request.secrets ?? [])],
  ));
  const { teamId, slug } = team(g);
  // Vercel answers this with the same status and code as a missing sandbox.
  const noProject = status === 404 &&
    /find (the )?project|project (was )?not found/i.test(detail);
  let hint = "";
  if (noProject) hint = ". Check projectId, and teamId if a team owns it";
  else if (status === 403 && !teamId && !slug) {
    hint = ". If the project belongs to a team, set teamId";
  }
  return new VercelError(
    status,
    `Vercel API error: ${request.method} ${request.path} returned ${status}: ` +
      `${code ? `${cleanText(code)}: ` : ""}${detail || "no details"}${hint}`,
    code,
    noProject,
  );
}

function networkError(request: ApiRequest, error?: unknown): VercelError {
  const timedOut = error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError");
  const unknown = request.method === "GET"
    ? ""
    : "; whether it took effect is unknown";
  return new VercelError(
    null,
    `${
      timedOut ? "Timed out waiting for" : "Lost the connection to"
    } the Vercel API: ${request.method} ${request.path}${unknown}`,
  );
}

// --- Requests ---

function buildUrl(g: VercelArgs, request: ApiRequest): string {
  const base = (Deno.env.get("VERCEL_API_BASE") || DEFAULT_BASE_URL)
    .replace(/\/+$/, "");
  const query = new URLSearchParams();
  for (
    const [name, value] of Object.entries({ ...request.query, ...team(g) })
  ) {
    if (value !== undefined && value !== "") query.set(name, value);
  }
  const text = query.toString();
  return `${base}${request.path}${text ? `?${text}` : ""}`;
}

function retryDelay(resp: Response | undefined, attempt: number): number {
  const seconds = Number(resp?.headers.get("Retry-After")?.trim() || NaN);
  const delay = Number.isFinite(seconds)
    ? seconds * 1000
    : 2 ** attempt * timing.retryDelayMs;
  return Math.min(Math.max(0, delay), timing.maxRetryDelayMs);
}

/**
 * Makes a request and returns its successful response, unread. A 429 is
 * always retried: the server refuses it before doing anything. A lost
 * connection or a failing server is retried for GET only, since any other
 * request may have taken effect.
 */
export async function send(
  g: VercelArgs,
  request: ApiRequest,
): Promise<Response> {
  const headers: Record<string, string> = {
    "Authorization": `Bearer ${resolveToken(g)}`,
    "User-Agent": USER_AGENT,
    ...request.raw?.headers,
  };
  // Vercel refuses a POST without a JSON body, even where it needs nothing.
  const body = request.body ?? (request.method === "POST" ? {} : undefined);
  if (request.raw) headers["Content-Type"] = request.raw.type;
  else if (body) headers["Content-Type"] = "application/json";
  const url = buildUrl(g, request);
  for (let attempt = 0;; attempt++) {
    const mayRetry = attempt < MAX_RETRIES;
    let resp: Response;
    try {
      resp = await fetch(url, {
        method: request.method,
        headers,
        body: request.raw
          ? request.raw.content as BodyInit
          : body && JSON.stringify(body),
        signal: AbortSignal.any([
          AbortSignal.timeout(request.timeoutMs ?? timing.requestTimeoutMs),
          ...(request.signal ? [request.signal] : []),
        ]),
      });
    } catch (error) {
      if (
        request.method !== "GET" || !mayRetry || request.signal?.aborted
      ) {
        throw networkError(request, error);
      }
      await sleep(retryDelay(undefined, attempt));
      continue;
    }
    if (resp.ok) return resp;
    const passing = resp.status === 429 ||
      (resp.status >= 500 && request.method === "GET");
    if (!passing || !mayRetry) {
      const text = await resp.text().catch(() => "");
      throw apiError(g, request, resp.status, text);
    }
    await resp.body?.cancel();
    await sleep(retryDelay(resp, attempt));
  }
}

/** Makes a request and returns the JSON object it answers with. */
export async function call(g: VercelArgs, request: ApiRequest): Promise<Doc> {
  const resp = await send(g, request);
  let text: string;
  try {
    text = await resp.text();
  } catch (error) {
    throw networkError(request, error);
  }
  const doc = asRecord(parseJson(text));
  // The request worked; only its answer is unusable.
  if (!doc) {
    throw new VercelError(
      null,
      `Vercel API: ${request.method} ${request.path} returned something ` +
        "other than a JSON object",
    );
  }
  return doc;
}

/** Every item of a paginated list. */
export async function listAll(
  g: VercelArgs,
  path: string,
  key: string,
  query: Record<string, string | undefined>,
): Promise<Doc[]> {
  const items: Doc[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  while (true) {
    const page = await call(g, {
      method: "GET",
      path,
      query: { ...query, limit: "50", cursor },
    });
    if (!Array.isArray(page[key])) {
      throw new Error(`Vercel API: GET ${path} returned no ${key}`);
    }
    items.push(...page[key] as Doc[]);
    const next = asRecord(page.pagination)?.next;
    if (next === undefined || next === null || next === "") return items;
    cursor = String(next);
    if (seen.has(cursor)) {
      throw new Error(`Vercel API: GET ${path} repeats a page`);
    }
    seen.add(cursor);
  }
}

/**
 * Makes a change and, when its outcome is unknown, looks for its effect
 * instead of repeating it. `applied` returns the evidence, or null while
 * there is none; the original error is raised when none appears.
 */
export async function settled(
  g: VercelArgs,
  request: ApiRequest,
  applied: () => Promise<Doc | null>,
): Promise<Doc> {
  try {
    return await call(g, {
      timeoutMs: timing.slowRequestTimeoutMs,
      ...request,
    });
  } catch (error) {
    if (!(error instanceof VercelError) || !error.outcomeUnknown) throw error;
    for (let attempt = 0; attempt < timing.settleAttempts; attempt++) {
      await sleep(timing.settleDelayMs);
      const found = await applied().catch(() => null);
      if (found) return found;
    }
    throw error;
  }
}

// --- Sandboxes and sessions ---

/** Names that would address another part of the API. */
const RESERVED = new Set(["sessions", "snapshots", "drives"]);

/** Checks a sandbox name before it becomes part of a path. */
export function sandboxName(value: unknown, arg = "name"): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(`Set ${arg} to the name of a sandbox`);
  }
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(value)) {
    throw new Error(
      `"${value}" is not a sandbox name: use at most 128 letters, digits, ` +
        "hyphens and underscores",
    );
  }
  if (RESERVED.has(value)) {
    throw new Error(`"${value}" cannot be used as a sandbox name`);
  }
  return value;
}

export const target = (context: MethodContext, args: { name?: string }) =>
  sandboxName(args.name ?? context.globalArgs.name);

/**
 * Data instance names for records other than a sandbox's state. A sandbox
 * name cannot hold a dot, so these never meet the state of another sandbox.
 */
export const recordName = (sandbox: string, record: string) =>
  `${sandbox}.${record}`;

export const sandboxPath = (name: string) =>
  `/v2/sandboxes/${encodeURIComponent(name)}`;

/** One run of a sandbox's VM. */
export interface Session {
  id: string;
  status: string;
  cwd: string;
  /** When Vercel stops it, in milliseconds since 1970 */
  endsAt?: number;
}

/** Reads the session out of an answer about a sandbox. */
export function sessionOf(doc: Doc): Session | null {
  const session = asRecord(doc.session);
  if (!session || typeof session.id !== "string") return null;
  const start = session.startedAt ?? session.createdAt;
  return {
    // It becomes part of a path.
    id: encodeURIComponent(session.id),
    status: String(session.status),
    cwd: typeof session.cwd === "string" ? session.cwd : "/",
    endsAt: typeof start === "number" && typeof session.timeout === "number"
      ? start + session.timeout
      : undefined,
  };
}

/** Refusals that a new session, or a short wait, can fix. */
function notRunning(error: unknown): boolean {
  return error instanceof VercelError &&
    (error.status === 410 && error.code !== "snapshot_not_found" ||
      error.status === 422 &&
        ["sandbox_stopping", "sandbox_snapshotting"].includes(
          error.code ?? "",
        ));
}

/** Reads a sandbox with its routes and session; null when it does not exist. */
export async function readSandbox(
  g: VercelArgs,
  name: string,
  resume = false,
): Promise<Doc | null> {
  try {
    const doc = await call(g, {
      method: "GET",
      path: sandboxPath(name),
      query: { projectId: project(g), resume: resume ? "true" : undefined },
      timeoutMs: resume ? timing.slowRequestTimeoutMs : undefined,
    });
    if (!asRecord(doc.sandbox)) {
      throw new Error(`Vercel returned no sandbox for "${name}"`);
    }
    return doc;
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

export const notFound = (name: string) =>
  new Error(
    `Sandbox "${name}" not found in the project, or not visible to the token`,
  );

const cannotStart = (name: string, problem: string) =>
  new Error(
    `Sandbox "${name}" did not start: ${problem}. A sandbox that is not ` +
      "persistent cannot run again once it has stopped, unless it was " +
      "created from a snapshot",
  );

/**
 * Returns a sandbox with a running session, starting one from the latest
 * snapshot when it is stopped. A sandbox that is still stopping or starting
 * is waited for.
 */
export async function running(
  g: VercelArgs,
  name: string,
  waitMs: number,
): Promise<{ doc: Doc; session: Session }> {
  const giveUpAt = Date.now() + waitMs;
  while (true) {
    let problem: string;
    try {
      const doc = await readSandbox(g, name, true);
      if (!doc) throw notFound(name);
      const session = sessionOf(doc);
      if (session?.status === "running") return { doc, session };
      problem = `its session is ${session?.status ?? "missing"}`;
    } catch (error) {
      if (error instanceof VercelError && error.code === "snapshot_not_found") {
        throw cannotStart(name, error.message);
      }
      if (!notRunning(error)) throw error;
      problem = (error as Error).message;
    }
    if (Date.now() + timing.pollMs > giveUpAt) {
      throw cannotStart(name, problem);
    }
    await sleep(timing.pollMs);
  }
}

/**
 * Runs `action` in a sandbox's session. When the session turns out to have
 * ended, the server refuses before doing anything, so the action is repeated
 * in a new one.
 */
export async function inSession<T>(
  g: VercelArgs,
  name: string,
  waitMs: number,
  action: (session: Session) => Promise<T>,
): Promise<T> {
  const giveUpAt = Date.now() + waitMs;
  while (true) {
    const { session } = await running(
      g,
      name,
      Math.max(0, giveUpAt - Date.now()),
    );
    try {
      return await action(session);
    } catch (error) {
      if (!notRunning(error) || Date.now() + timing.pollMs > giveUpAt) {
        throw error;
      }
      await sleep(timing.pollMs);
    }
  }
}
