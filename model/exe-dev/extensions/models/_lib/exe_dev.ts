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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

/** Connection settings shared by every exe.dev model. */
export interface ExeDevArgs {
  token?: string;
  baseUrl?: string;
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
  readResource(name: string): Promise<Record<string, unknown> | null>;
}

/**
 * Marks one record as deleted in swamp, and no other record of the
 * definition. Swamp before 20261227 ignores it.
 */
export const GONE = { lifecycle: "deleted" } as const;

/** A method's result: handles to the data it wrote. */
export interface MethodResult {
  dataHandles: unknown[];
}

/** How one global argument or method argument becomes a command flag. */
export interface FlagArg {
  arg: string;
  flag: string;
  /** `env` takes a record and repeats the flag as KEY=VALUE */
  kind: "bool" | "number" | "string" | "repeated" | "nonempty" | "env";
  /** The value must never appear in an error message */
  secret?: boolean;
}

/** One command to run. */
export interface Command {
  /** Command name, such as `share add` */
  path: string;
  /** Positional arguments; undefined ones are left out */
  args?: (string | undefined)[];
  /** Flag words from flagWords(), or literal ones */
  flags?: string[];
  /** Values to remove from error messages, besides the token */
  secrets?: string[];
  /**
   * What a successful answer holds: a JSON object unless set. `any` accepts an
   * empty one, and `list` puts an array under `items`.
   */
  expects?: "any" | "list";
}

const DEFAULT_BASE_URL = "https://exe.dev";
const USER_AGENT = "swamp-exe-dev";
const MAX_RETRIES = 3;
/** The server refuses a larger request body */
const MAX_BODY_BYTES = 64 * 1024;
const MAX_ERROR_CHARS = 500;

/** Waits, in one place so tests can shorten them. */
export const timing = {
  /** Longest a Retry-After header may make a request wait */
  maxRetryDelayMs: 60_000,
  /** First wait after a 429 without Retry-After; doubles each time */
  retryDelayMs: 1_000,
  /** How often, and how many times, to look for what a lost request did */
  settleDelayMs: 5_000,
  settleAttempts: 12,
  /** Between attempts to reach a VM that is still booting */
  unreachableDelayMs: 2_000,
  /** Between looks at a backup, restore or vacuum */
  backupPollMs: 5_000,
  /** Client-side limit for most commands, a little over the server's 30s */
  commandTimeoutMs: 45_000,
  /** The server's own limit for slow commands: keep looking at least so long */
  settleForMs: { new: 9 * 60_000, cp: 5.5 * 60_000 } as Record<string, number>,
};

/** Client-side limits, also a little over the server's own. */
const SLOW_COMMAND_TIMEOUT_MS: Record<string, number> = {
  new: 10 * 60_000,
  cp: 6 * 60_000,
};

/** A command the API refused or could not finish. */
export class ExeDevError extends Error {
  /** Command name, never its arguments */
  readonly command: string;
  /** HTTP status, or null when no complete response arrived */
  readonly status: number | null;
  /** The server's code for the failure, such as `vm_unreachable` */
  readonly code?: string;

  constructor(
    command: string,
    status: number | null,
    message: string,
    code?: string,
  ) {
    super(message);
    this.name = "ExeDevError";
    this.command = command;
    this.status = status;
    this.code = code;
  }

  /**
   * True when the command may have taken effect: the connection was lost, or
   * the server failed or timed out part-way.
   */
  get outcomeUnknown(): boolean {
    return this.status === null || this.status >= 500;
  }
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// --- Command lines ---

/** Quotes a value as one word for the server's shell-style parser. */
export function quote(value: string): string {
  if (value.includes("\0")) {
    throw new Error("A command argument cannot contain a null byte");
  }
  return /^[A-Za-z0-9_@%+=:,./-]+$/.test(value)
    ? value
    : `'${value.replaceAll("'", `'"'"'`)}'`;
}

/** Turns the set values of `source` into flag words, quoted. */
export function flagWords(
  source: Record<string, unknown>,
  table: FlagArg[],
): string[] {
  const words: string[] = [];
  for (const { arg, flag, kind } of table) {
    const value = source[arg];
    if (value === undefined || value === null) continue;
    switch (kind) {
      case "bool":
        words.push(value ? `--${flag}` : `--${flag}=false`);
        break;
      case "number":
      case "string":
        words.push(`--${flag}=${quote(String(value))}`);
        break;
      case "env":
        for (const [key, v] of Object.entries(value as object)) {
          if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) {
            throw new Error(`Invalid environment variable name "${key}"`);
          }
          words.push(`--${flag}=${quote(`${key}=${v}`)}`);
        }
        break;
      case "repeated":
      case "nonempty": {
        const values = (value as unknown[]).map(String);
        // Dropping an empty value of a `nonempty` flag would widen what the
        // command does.
        if (values.includes("") || (kind === "nonempty" && !values.length)) {
          throw new Error(`${arg} cannot have empty values`);
        }
        for (const v of values) words.push(`--${flag}=${quote(v)}`);
        break;
      }
    }
  }
  return words;
}

/** The values of `source` that must not reach an error message. */
export function secretValues(
  source: Record<string, unknown>,
  table: FlagArg[],
): string[] {
  const values: string[] = [];
  for (const { arg, kind, secret } of table) {
    const value = source[arg];
    if (!secret || value === undefined || value === null) continue;
    if (kind === "env") values.push(...Object.values(value).map(String));
    else values.push(...[value].flat().map(String));
  }
  return values;
}

/** Builds the request body for a command. */
export function commandLine(command: Command): string {
  const args = (command.args ?? []).filter((a) => a !== undefined);
  const words = [command.path, ...(command.flags ?? [])];
  // Without `--`, a value such as "-x" would be read as a flag.
  if (args.some((a) => a.startsWith("-"))) words.push("--");
  words.push(...args.map(quote));
  const line = words.join(" ");
  const size = new TextEncoder().encode(line).length;
  if (size > MAX_BODY_BYTES) {
    throw new Error(
      `The ${command.path} command is ${size} bytes; exe.dev accepts at ` +
        `most ${MAX_BODY_BYTES}`,
    );
  }
  return line;
}

// --- Requests ---

function baseUrl(g: ExeDevArgs): string {
  const url = g.baseUrl || Deno.env.get("EXE_BASE_URL") || DEFAULT_BASE_URL;
  return url.replace(/\/+$/, "");
}

function resolveToken(g: ExeDevArgs): string {
  const token = g.token || Deno.env.get("EXE_TOKEN");
  if (!token) {
    throw new Error(
      "No exe.dev API token found. Set the token global argument with a " +
        "vault.get(...) expression, or the EXE_TOKEN environment variable. " +
        "Create a token with: ssh exe.dev ssh-key generate-api-key",
    );
  }
  return token;
}

/** Hides the user name, password and query of every web address in the text. */
export function maskUrls(text: string): string {
  return text.replace(
    /https?:\/\/[^\s"'<>]+/gi,
    (url) =>
      url.replace(/^(https?:\/\/)[^/?#]*@/i, "$1***@")
        .replace(/\?[^#]+/, "?***"),
  );
}

/**
 * Removes secrets from server text: exact values, the quoted form a value
 * takes in the command line, and the parts of web addresses that can hold
 * one. Longest first, so a secret containing another is removed whole.
 */
export function redact(text: string, secrets: string[]): string {
  const forms = secrets.filter((s) => s !== "")
    .flatMap((s) => [s, quote(s), JSON.stringify(s).slice(1, -1)])
    .sort((a, b) => b.length - a.length);
  let out = text;
  for (const form of forms) out = out.replaceAll(form, "***");
  return maskUrls(out);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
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
  path: string,
  status: number,
  body: string,
  secrets: string[],
): ExeDevError {
  const doc = asRecord(parseJson(body));
  // Redact before shortening, so a secret cut in half cannot slip through.
  const detail = cleanText(
    redact(typeof doc?.error === "string" ? doc.error : body, secrets),
  );
  const code = typeof doc?.code === "string" ? doc.code : undefined;
  const trace = typeof doc?.trace_id === "string"
    ? ` (trace ${cleanText(doc.trace_id)})`
    : "";
  let hint = "";
  if (status === 403 && /command|permission|cmds/i.test(detail)) {
    hint = `. The token's --cmds must include "${path}"`;
  }
  return new ExeDevError(
    path,
    status,
    `exe.dev ${path} failed (${status}): ${detail || "no details"}${hint}` +
      trace,
    code,
  );
}

function networkError(path: string, error: unknown): ExeDevError {
  const timedOut = error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError");
  return new ExeDevError(
    path,
    null,
    timedOut
      ? `exe.dev ${path} timed out; whether it took effect is unknown`
      : `Lost the connection to exe.dev during ${path}; whether it took ` +
        `effect is unknown`,
  );
}

/**
 * Sends a command, retrying only 429 responses: the server refuses those
 * before running anything, so a retry cannot repeat a change. Each attempt
 * gets the whole timeout, so waiting for the limit to lift does not use it up.
 */
async function post(
  g: ExeDevArgs,
  path: string,
  body: string,
  timeoutMs: number,
  accept = "application/json",
): Promise<Response> {
  const headers = {
    "Authorization": `Bearer ${resolveToken(g)}`,
    "Content-Type": "text/plain",
    "Accept": accept,
    "User-Agent": USER_AGENT,
  };
  const url = `${baseUrl(g)}/exec`;
  for (let attempt = 0;; attempt++) {
    let resp: Response;
    const signal = AbortSignal.timeout(timeoutMs);
    try {
      resp = await fetch(url, { method: "POST", headers, body, signal });
    } catch (error) {
      throw networkError(path, error);
    }
    if (resp.status !== 429 || attempt >= MAX_RETRIES) return resp;
    await resp.body?.cancel();
    const seconds = Number(resp.headers.get("Retry-After")?.trim() || NaN);
    const delay = Number.isFinite(seconds)
      ? seconds * 1000
      : 2 ** attempt * timing.retryDelayMs;
    await sleep(Math.min(Math.max(0, delay), timing.maxRetryDelayMs));
  }
}

/** Runs a command and returns its JSON object. */
export async function run(
  g: ExeDevArgs,
  command: Command,
): Promise<Record<string, unknown>> {
  const { path } = command;
  const secrets = [resolveToken(g), ...(command.secrets ?? [])];
  const resp = await post(
    g,
    path,
    commandLine(command),
    SLOW_COMMAND_TIMEOUT_MS[path] ?? timing.commandTimeoutMs,
  );
  let text: string;
  try {
    text = await resp.text();
  } catch (error) {
    throw networkError(path, error);
  }
  if (!resp.ok) throw apiError(path, resp.status, text, secrets);
  const value = parseJson(text);
  if (command.expects === "any" && text.trim() === "") return {};
  if (command.expects === "list" && (Array.isArray(value) || value === null)) {
    return { items: value ?? [] };
  }
  const doc = asRecord(value);
  if (!doc) {
    // The command ran; only its answer is unusable.
    throw new ExeDevError(
      path,
      null,
      `exe.dev ${path} returned something other than a JSON object`,
    );
  }
  // A command can fail with status 200 and a lone `error`. A result that has
  // other fields too reports a problem alongside what it did.
  const keys = Object.keys(doc).filter((k) => k !== "trace_id" && k !== "code");
  if (keys.length === 1 && keys[0] === "error") {
    throw apiError(path, 422, text, secrets);
  }
  if (command.expects === "list") {
    throw new ExeDevError(path, null, `exe.dev ${path} returned no list`);
  }
  // Callers store and log this text, and it may quote the command back.
  if (typeof doc.error === "string") {
    doc.error = cleanText(redact(doc.error, secrets));
  }
  return doc;
}

/**
 * Runs a change and, when its outcome is unknown, looks for its effect
 * instead of repeating it. `applied` returns the evidence, or null while
 * there is none. The original error is raised when none appears within the
 * time the server allows the command, and a minimum number of checks.
 */
export async function runSettled<T>(
  g: ExeDevArgs,
  command: Command,
  applied: () => Promise<T | null>,
): Promise<{ response: Record<string, unknown> | null; found: T | null }> {
  const settleUntil = Date.now() + (timing.settleForMs[command.path] ?? 0);
  try {
    return { response: await run(g, command), found: null };
  } catch (error) {
    if (!(error instanceof ExeDevError) || !error.outcomeUnknown) throw error;
    for (
      let attempt = 0;
      attempt < timing.settleAttempts || Date.now() < settleUntil;
      attempt++
    ) {
      await sleep(timing.settleDelayMs);
      let found: T | null = null;
      try {
        found = await applied();
      } catch { /* the check failed too: try again */ }
      if (found !== null) return { response: null, found };
    }
    throw error;
  }
}

// --- Commands on a VM ---

/** Output and exit status of a command that ran on a VM. */
export interface SshResult<Output = string> {
  exitCode: number;
  stdout: Output;
  stderr: Output;
  /** Output went past the limit and the rest was dropped */
  truncated: boolean;
}

/**
 * Runs a shell command on a VM. A VM that cannot be reached yet (it is still
 * booting) is retried for `waitMs`, which is safe because the server reports
 * that before the command starts. Nothing else is retried.
 */
export async function sshBytes(
  g: ExeDevArgs,
  vm: string,
  command: string,
  options: { timeoutMs: number; waitMs: number; maxOutputBytes: number },
): Promise<SshResult<Uint8Array>> {
  const body = commandLine({ path: "ssh", args: [vm, command] });
  const secrets = [resolveToken(g)];
  const giveUpAt = Date.now() + options.waitMs;
  while (true) {
    const resp = await post(
      g,
      "ssh",
      body,
      options.timeoutMs,
      "application/x-ndjson",
    );
    if (resp.ok) return await readOutput(resp, options.maxOutputBytes, secrets);
    const error = apiError(
      "ssh",
      resp.status,
      await resp.text().catch(() => ""),
      secrets,
    );
    if (
      error.code !== "vm_unreachable" ||
      Date.now() + timing.unreachableDelayMs > giveUpAt
    ) throw error;
    await sleep(timing.unreachableDelayMs);
  }
}

/** Like sshBytes, with the output as text. */
export async function ssh(
  ...args: Parameters<typeof sshBytes>
): Promise<SshResult> {
  const result = await sshBytes(...args);
  return {
    ...result,
    stdout: new TextDecoder().decode(result.stdout),
    stderr: new TextDecoder().decode(result.stderr),
  };
}

/**
 * Reads the line-per-chunk output format, which ends with the exit code.
 * stdout and stderr are each kept up to `maxBytes`.
 */
async function readOutput(
  resp: Response,
  maxBytes: number,
  secrets: string[],
): Promise<SshResult<Uint8Array>> {
  const type = (resp.headers.get("Content-Type") ?? "").split(";")[0].trim();
  if (type !== "application/x-ndjson" || !resp.body) {
    await resp.body?.cancel();
    throw new ExeDevError(
      "ssh",
      null,
      "exe.dev did not return the command's output in the expected format; " +
        "whether the command finished is unknown",
    );
  }
  const chunks: Record<"stdout" | "stderr", Uint8Array[]> = {
    stdout: [],
    stderr: [],
  };
  const kept = { stdout: 0, stderr: 0 };
  let truncated = false;
  let exitCode: number | undefined;

  const line = (text: string) => {
    if (text.trim() === "") return; // keep-alive
    const frame = asRecord(parseJson(text));
    const unreadable = () =>
      new ExeDevError(
        "ssh",
        null,
        "The command's output could not be read; whether it finished is unknown",
      );
    if (!frame) throw unreadable();
    for (const name of ["stdout", "stderr"] as const) {
      const data = frame[name];
      if (typeof data !== "string") continue;
      let bytes: Uint8Array;
      try {
        bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
      } catch {
        throw unreadable();
      }
      const room = bytes.subarray(0, Math.max(0, maxBytes - kept[name]));
      if (room.length < bytes.length) truncated = true;
      kept[name] += room.length;
      chunks[name].push(room);
    }
    if (typeof frame.exit_code === "number") exitCode = frame.exit_code;
    else if (typeof frame.error === "string") {
      throw new ExeDevError(
        "ssh",
        null,
        `The command's output ended without an exit code: ${
          cleanText(redact(frame.error, secrets))
        }`,
      );
    }
    // Other kinds of line are ignored: a missing exit code is caught below.
  };

  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let pending = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const lines = (pending + value).split("\n");
      pending = lines.pop()!;
      lines.forEach(line);
    }
    line(pending);
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error instanceof ExeDevError ? error : networkError("ssh", error);
  }
  if (exitCode === undefined) throw networkError("ssh", undefined);
  return {
    exitCode,
    stdout: await join(chunks.stdout),
    stderr: await join(chunks.stderr),
    truncated,
  };
}

async function join(chunks: Uint8Array[]): Promise<Uint8Array> {
  return new Uint8Array(await new Blob(chunks as BlobPart[]).arrayBuffer());
}

// --- Arguments ---

/**
 * Checks a VM name. `ls` takes patterns, so a name holding one could match
 * other VMs; names are also host names and swamp instance names.
 */
export function vmName(value: unknown, what = "name"): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(
      `No VM named: set the ${what} global argument, or pass ${what}`,
    );
  }
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9_-]*[A-Za-z0-9])?$/.test(value)) {
    throw new Error(
      `Invalid VM name "${value}": use letters, digits, dashes and underscores`,
    );
  }
  return value;
}
