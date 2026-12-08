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

import { includeRefs } from "./includes.ts";
import {
  type IncludeFiles,
  readIncludeTexts,
  writtenDefinition,
} from "./include_files.ts";
import { isAbsolute, relative, SEPARATOR } from "jsr:@std/path@1.1.4";
import { type Env, systemEnv } from "./run_ops.ts";
import type { RepoFiles } from "./studio_files.ts";
import type { LoadedTheme } from "./studio_theme.ts";
import { promptFile, RefError, skillFile } from "./studio_refs.ts";
import { FACTORY_VIEWS } from "./studio_cards.ts";
import type { WorkItemWatch } from "./studio_work_items.ts";
import {
  type QueryData,
  readBoard,
  readRun,
  runPredicate,
  runsPredicate,
} from "./work_item_reads.ts";
import { readTicket, readTicketRecord } from "./studio_ticket.ts";
import {
  type ModelArguments,
  type ModelLookup,
  readTickets,
  ticketSource,
} from "./studio_tickets.ts";
import { readWorkItem } from "./studio_work_item.ts";
import {
  FACTORY_TYPE,
  factoryArguments,
  safePart,
  typeNameOf,
  WORK_ITEM_TYPE,
} from "./work_item_ops.ts";
import { answerAppRequest } from "./studio_requests.ts";
import type { AppFs } from "./studio_app_files.ts";
import { RUN_NAME } from "./run_store.ts";

// ---------------------------------------------------------------------------
// The studio's HTTP handler (DESIGN.md, "The studio server"). The studio
// only views; it never writes. Every route is GET, and the files it reads
// are a factory's model definition file, at the path swamp's definition
// repository gives, and the repo files that definition names (a prompt
// field's file, a listed skill: studio_refs.ts): a request names a factory,
// never a path. The model
// definition holds the factory definition and its saved scenarios, so one
// file and one change event cover both. Work items are read through swamp's
// data query (work_item_reads.ts), never from files. A studio reading a
// remote serve reads no files at all: its factories and work items come from
// swamp's read commands run against that serve (studio_remote.ts).
//
// The page is served on each view's path, so every view has an address a
// person can reload, bookmark or share: / and /f/<factory>/<view> for the
// factory views, /w/<key> for a work item, /f/<factory>/ticket/<id> for a
// ticket on the factory's tracker that no work item has taken.
//
// A request is refused before routing when:
// - its Host is not 127.0.0.1:<port> or localhost:<port>, nor the host of
//   the public origin serve was given (DNS rebinding);
// - it carries an Origin other than the server's own: http://<Host> for a
//   loopback Host, or exactly the public origin;
// - it carries a Sec-Fetch-Site other than same-origin or none, which is
//   how a hostile page's no-cors load (script, img, link) shows itself,
//   unless it is a person opening the page itself from a link;
// - its method is not GET.
// No response carries a CORS header. Every response carries a strict CSP
// and Cross-Origin-Resource-Policy: same-origin.
//
// The handler takes everything it touches as dependencies (the files, the
// definitions, the page and the change events), so
// the unit tests drive it with Requests and an in-memory repo.
// ---------------------------------------------------------------------------

export const STUDIO_TYPE = "@swamp/stagecraft/studio";

/**
 * The part of swamp's definition repository the studio uses. getPath gives
 * the file a definition was read from, which the listing just cached; it is
 * only called on a definition findAllGlobal returned.
 */
export interface FactoryLister {
  findAllGlobal(): Promise<{ definition: unknown; type: unknown }[]>;
  getPath(type: unknown, id: unknown): string;
}

/** A factory in the repo, with its model definition file. */
export interface FactoryEntry {
  name: string;
  /**
   * The model definition file: repo-relative when it is in the repo (swamp
   * can keep definitions elsewhere), as the page shows it; null when swamp
   * gives no path.
   */
  path: string | null;
  error?: string;
}

/** A factory's model definition as the page reads it. */
export interface DefinitionText {
  factory: string;
  path: string;
  text: string;
  digest: string;
}

/**
 * Factories read from a remote swamp serve rather than this repo's files
 * (studio_remote.ts). list gives every factory, as the page lists them;
 * definition gives a listed one's model definition, or throws why not.
 */
export interface FactorySource {
  list(): Promise<FactoryEntry[]>;
  definition(entry: FactoryEntry): Promise<DefinitionText>;
  /** Any model's definition by name, for a factory's tracker instance. */
  model(name: string): Promise<ModelArguments | null>;
}

/** One file of the page: text, or base64 for binary files. */
export interface StudioAsset {
  type: string;
  text?: string;
  base64?: string;
}

/** A file an agent changed, as the page hears of it. */
export type StudioEvent =
  | { kind: "factories" }
  | { kind: "definition"; factory: string }
  /** A run record of a factory's work items was written, added or removed. */
  | { kind: "work-items"; factory: string }
  /** One work item's run record was written. */
  | { kind: "work-item"; key: string }
  /** A ticket or claim record on a factory's tracker instance was written. */
  | { kind: "tickets"; factory: string }
  /**
   * A remote serve answers again after its rate limit refused reads
   * (swamp-club #3906): the page reads again whatever it shows.
   */
  | { kind: "readable" }
  /** The studio theme, or a font it names, changed (studio_theme.ts). */
  | { kind: "theme" };

export interface StudioEvents {
  /** Returns the unsubscribe function. */
  subscribe(listener: (event: StudioEvent) => void): () => void;
}

export interface StudioDeps {
  /** The repo's absolute path. */
  repoDir: string;
  /** The port the server listens on, for the Host and Origin checks. */
  port: number;
  /**
   * The origin a reverse proxy or tunnel publishes the studio at, such as
   * https://studio.example.com, as parsePublicOrigin gives it. Its host is
   * also accepted as Host, and it alone as a public Origin. Without it, only
   * loopback is.
   */
  publicOrigin?: string;
  /**
   * The path a reverse proxy publishes the studio under, such as
   * /_stagecraft, as parseBasePath gives it. Requests are answered with or
   * without it, so a proxy may strip it or pass it through, and the page is
   * told it, so its files, API calls and addresses carry it.
   */
  basePath?: string;
  files: RepoFiles;
  factories: FactoryLister;
  /**
   * The factories of a remote serve. When given, the factory routes read
   * them, and repoDir, files and factories are not read.
   */
  remote?: FactorySource;
  /** The page's files by served name; "index.html" is served at /. */
  assets: Readonly<Record<string, StudioAsset>>;
  /**
   * The repo's studio theme, served as /assets/theme.css and its fonts.
   * Without it, theme.css is empty and the built-in look shows.
   */
  theme?: { current(): LoadedTheme };
  events: StudioEvents;
  /**
   * swamp's data query, from the method context, for work items. Without
   * it, the work-item routes answer that the studio cannot read them.
   */
  query?: QueryData;
  /** The poll that tells the page when work items change. */
  workItems?: WorkItemWatch;
  /** The clock cards measure time against; the system's by default. */
  env?: Env;
  /**
   * The factories listed before, by name, with their model definition files,
   * so a factory whose file swamp skips stays listed (see listFactories).
   * serve keeps one for its life; without it, a listing is swamp's alone.
   */
  remembered?: Map<string, string>;
  /**
   * Told each time the factory list is read, with each factory's model
   * definition file by name, so the watch can follow them.
   */
  onFactories?(factories: FactoryEntry[], files: Map<string, string>): void;
  /** Aborts on shutdown; open event streams close with it. */
  signal?: AbortSignal;
  /** Seconds between keepalive comments on an event stream. */
  keepaliveSeconds?: number;
  /** The repo theme's path, which the page reads itself (pageAt). */
  themePath?: string;
  /** Seconds between the page's reads, when slower than its own (pageAt). */
  pollSeconds?: number;
  /** The files POST /request reads; the disk unless a test gives others. */
  appFs?: AppFs;
}

const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "content-security-policy":
    "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  "cross-origin-resource-policy": "same-origin",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "cache-control": "no-store",
};

function respond(
  body: BodyInit | null,
  status: number,
  headers: Record<string, string> = {},
): Response {
  return new Response(body, {
    status,
    headers: { ...SECURITY_HEADERS, ...headers },
  });
}

function json(value: unknown, status = 200): Response {
  return respond(JSON.stringify(value), status, {
    "content-type": "application/json; charset=utf-8",
  });
}

function error(status: number, message: string): Response {
  return json({ error: message }, status);
}

/**
 * Whether a path is one the page is served on: /, a factory view
 * (/f/<factory>/<view>), a ticket (/f/<factory>/ticket/<id>), or a work item
 * (/w/<key>). The page reads the rest of the address itself.
 */
export function isPagePath(parts: string[]): boolean {
  if (parts.length === 0) return true;
  if (parts[0] === "f") {
    if (parts.length === 4) {
      return parts[1] !== "" && parts[2] === "ticket" && parts[3] !== "";
    }
    return parts.length === 3 && parts[1] !== "" &&
      (FACTORY_VIEWS as readonly string[]).includes(parts[2]);
  }
  return parts[0] === "w" && parts.length === 2 && parts[1] !== "";
}

/**
 * Opening the page from a link in another site or app: a top-level GET of a
 * page path that the browser shows the person. The linking page cannot read
 * it, and frame-ancestors 'none' keeps it out of frames, so it is let
 * through; nothing else from another site is.
 */
function pageNavigation(req: Request, basePath?: string): boolean {
  const parts = segments(localPath(new URL(req.url).pathname, basePath));
  return req.method === "GET" && parts !== null && isPagePath(parts) &&
    req.headers.get("sec-fetch-mode") === "navigate" &&
    req.headers.get("sec-fetch-dest") === "document";
}

/**
 * The public origin a reverse proxy or tunnel publishes the studio at, as
 * given: a bare http or https origin, scheme and host and any port, with no
 * path, query, fragment, credentials or trailing slash, and the host in
 * lower case. Throws on anything else, saying what is wanted, and the
 * origin the text stands for when it has one (the punycode form of an
 * internationalized host, say).
 */
export function parsePublicOrigin(text: string): string {
  let url: URL | null = null;
  try {
    url = new URL(text);
  } catch {
    // Reported below.
  }
  if (
    url === null || (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.origin !== text
  ) {
    const meant = url !== null &&
        (url.protocol === "https:" || url.protocol === "http:")
      ? `; did you mean '${url.origin}'?`
      : "";
    throw new Error(
      `publicOrigin must be an origin such as https://studio.example.com ` +
        `(scheme and host, any port, nothing after it), not '${text}'${meant}`,
    );
  }
  return text;
}

/**
 * The path a reverse proxy publishes the studio under, as given: a leading
 * slash and one or more segments of letters, digits, '.', '_', '~' and '-',
 * with no trailing slash and no '.' or '..' segment. Throws on anything
 * else, saying what is wanted, and the path the text stands for when it has
 * one (without the trailing slash, say). Its first segment may not be one
 * the studio routes itself (api, assets, f, w, favicon.ico): behind a proxy
 * that strips the prefix, a request for such a route would lose it again.
 */
export function parseBasePath(text: string): string {
  const segment = /^[A-Za-z0-9._~-]+$/;
  const parts = text.split("/");
  if (
    parts[0] === "" && parts.length > 1 &&
    parts.slice(1).every((p) => segment.test(p) && p !== "." && p !== "..")
  ) {
    if (ROUTED.includes(parts[1])) {
      throw new Error(
        `basePath may not start with /${parts[1]}, a path the studio ` +
          `serves itself; choose another, such as /_stagecraft`,
      );
    }
    return text;
  }
  const trimmed = `/${parts.filter((p) => p !== "").join("/")}`;
  const meant = trimmed !== "/" && trimmed !== text &&
      parseable(trimmed)
    ? `; did you mean '${trimmed}'?`
    : "";
  throw new Error(
    `basePath must be a path such as /_stagecraft (a leading slash, no ` +
      `trailing slash, letters, digits, '.', '_', '~' and '-'), not ` +
      `'${text}'${meant}`,
  );
}

/** The first path segments the studio routes itself. */
const ROUTED: readonly string[] = ["api", "assets", "f", "w", "favicon.ico"];

function parseable(text: string): boolean {
  try {
    parseBasePath(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * A request's path below basePath: the path itself when it is not under
 * it, so a proxy that strips the prefix and one that passes it through
 * both reach the same routes.
 */
export function localPath(pathname: string, basePath?: string): string {
  if (basePath === undefined) return pathname;
  if (pathname === basePath) return "/";
  return pathname.startsWith(`${basePath}/`)
    ? pathname.slice(basePath.length)
    : pathname;
}

/**
 * The page under basePath: its files are asked for there, and a meta tag
 * tells the script the prefix for its API calls and addresses. At the root
 * the page is served as built.
 */
export function pageAt(
  html: string,
  basePath?: string,
  themePath?: string,
  pollSeconds?: number,
): string {
  let out = html;
  if (basePath !== undefined) {
    out = out
      .replaceAll('="/assets/', `="${basePath}/assets/`)
      .replace(
        "</head>",
        `  <meta name="stagecraft-base" content="${basePath}">\n  </head>`,
      );
  }
  if (themePath !== undefined) {
    out = out.replace(
      "</head>",
      `  <meta name="stagecraft-theme" content="${
        attribute(themePath)
      }">\n  </head>`,
    );
  }
  if (pollSeconds !== undefined) {
    out = out.replace(
      "</head>",
      `  <meta name="stagecraft-poll" content="${pollSeconds}">\n  </head>`,
    );
  }
  return out;
}

/** Text as an HTML attribute value between double quotes. */
function attribute(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** Why a request is refused before routing, or null. */
function refusal(req: Request, deps: StudioDeps): Response | null {
  const { port, publicOrigin } = deps;
  const host = req.headers.get("host");
  const loopback = [`127.0.0.1:${port}`, `localhost:${port}`];
  // A browser leaves the default port out of Host and Origin.
  if (port === 80) loopback.push("127.0.0.1", "localhost");
  // Only a host serve was given is answered besides loopback: a hostile
  // domain that resolves to 127.0.0.1 names itself in Host, so it is still
  // refused.
  const publicHost = publicOrigin === undefined
    ? null
    : new URL(publicOrigin).host;
  if (
    host === null || (!loopback.includes(host) && host !== publicHost)
  ) {
    return error(403, "the Host header must name this studio server");
  }
  // A browser sets Origin itself, so a page elsewhere cannot claim the public
  // origin. A public Host does not vouch for http://<Host>: only the origin
  // serve was given, scheme and all, is the page's own there.
  const origin = req.headers.get("origin");
  if (
    origin !== null && origin !== publicOrigin &&
    !(loopback.includes(host) && origin === `http://${host}`)
  ) {
    return error(403, "requests from another origin are refused");
  }
  const site = req.headers.get("sec-fetch-site");
  if (
    site !== null && site !== "same-origin" && site !== "none" &&
    !pageNavigation(req, deps.basePath)
  ) {
    return error(403, "requests from another site are refused");
  }
  if (req.method === "POST" && isRequestRoute(req, deps.basePath)) return null;
  if (req.method !== "GET") {
    const res = error(
      405,
      "the studio only reads; every route is GET, but POST /request",
    );
    res.headers.set("allow", "GET");
    return res;
  }
  return null;
}

/** POST /request: the page's swamp app requests (studio_requests.ts). */
function isRequestRoute(req: Request, basePath?: string): boolean {
  const parts = segments(localPath(new URL(req.url).pathname, basePath));
  return parts !== null && parts.length === 1 && parts[0] === "request";
}

/** The largest request body POST /request reads. */
const MAX_REQUEST_BYTES = 64 * 1024;

/**
 * A request body as text, read no further than `max` bytes: null when it is
 * larger (by its Content-Length, or by what arrives).
 */
async function cappedText(req: Request, max: number): Promise<string | null> {
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > max) return null;
  if (req.body === null) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = req.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Answers POST /request: one swamp app request the page sent, as
 * { type, payload }, answered as { payload } or { error: { code, message } }.
 */
async function appRequest(req: Request, deps: StudioDeps): Promise<Response> {
  const type = req.headers.get("content-type") ?? "";
  if (!type.startsWith("application/json")) {
    return error(415, "send the request as application/json");
  }
  const text = await cappedText(req, MAX_REQUEST_BYTES);
  if (text === null) return error(413, "the request is too large");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return error(400, "the request is not JSON");
  }
  const { type: kind, payload } = (body ?? {}) as {
    type?: unknown;
    payload?: unknown;
  };
  if (
    typeof kind !== "string" ||
    (payload !== undefined &&
      (payload === null || typeof payload !== "object" ||
        Array.isArray(payload)))
  ) {
    return error(400, "send { type, payload }");
  }
  const reply = await answerAppRequest(
    {
      repoDir: deps.repoDir,
      fs: deps.appFs,
      factories: deps.factories,
      remote: deps.remote,
      query: deps.query,
    },
    kind,
    (payload ?? {}) as Record<string, unknown>,
  );
  return json(
    reply.ok
      ? { payload: reply.payload }
      : { error: { code: reply.code, message: reply.message } },
  );
}

/** Where a model definition file is shown: repo-relative when it is inside. */
export function shownPath(repoDir: string, file: string): string {
  return inside(repoDir, file) ? relative(repoDir, file) : file;
}

/**
 * Every factory in the repo, by name, with its model definition file as an
 * absolute path in `files` (by name) and as shown in each entry.
 *
 * swamp skips a model definition file it cannot parse, such as one an agent
 * has left mid-edit. With `remembered`, the factories listed before, a
 * factory swamp now skips stays listed while its file is still there and no
 * factory listed now claims it, so the page keeps it and shows why the file
 * does not parse. One whose file is gone is forgotten. `remembered` is then
 * this listing.
 */
export async function listFactories(
  lister: FactoryLister,
  repoDir: string,
  remembered?: { factories: Map<string, string>; files: RepoFiles },
): Promise<{ entries: FactoryEntry[]; files: Map<string, string> }> {
  const entries: FactoryEntry[] = [];
  const files = new Map<string, string>();
  for (const found of await lister.findAllGlobal()) {
    if (typeNameOf(found.type) !== FACTORY_TYPE) continue;
    const def = found.definition as { name?: unknown; id?: unknown };
    const name = def.name;
    if (typeof name !== "string" || name === "") continue;
    let file: string;
    try {
      file = lister.getPath(found.type, def.id);
    } catch (e) {
      entries.push({
        name,
        path: null,
        error: `factory '${name}': swamp gives no file for its model ` +
          `definition: ${message(e)}`,
      });
      continue;
    }
    files.set(name, file);
    entries.push({ name, path: shownPath(repoDir, file) });
  }
  if (remembered !== undefined) {
    const listed = new Set(entries.map((e) => e.name));
    const claimed = new Set(files.values());
    const kept = new Map<string, string>();
    for (const [name, file] of remembered.factories) {
      if (listed.has(name) || claimed.has(file)) continue;
      if (await remembered.files.lstat(file) === null) continue;
      kept.set(name, file);
    }
    // No await from here on, so the memory is replaced in one step. A slower
    // listing may still write it last; it keeps only files that exist, and
    // the next listing corrects it.
    for (const [name, file] of kept) {
      files.set(name, file);
      entries.push({ name, path: shownPath(repoDir, file) });
    }
    remembered.factories.clear();
    for (const [name, file] of files) remembered.factories.set(name, file);
  }
  entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  return { entries, files };
}

/** Whether `path` is `root` or under it. */
export function inside(root: string, path: string): boolean {
  const rel = relative(root, path);
  return rel !== ".." && !rel.startsWith(`..${SEPARATOR}`) && !isAbsolute(rel);
}

export async function sha256(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return `sha256:${
    Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0"))
      .join("")
  }`;
}

const message = (e: unknown) => e instanceof Error ? e.message : String(e);

async function definitionFile(
  deps: StudioDeps,
  entry: FactoryEntry,
  file: string | undefined,
) {
  if (entry.path === null || file === undefined) {
    return error(422, entry.error ?? "no model definition file");
  }
  let real: string;
  try {
    real = await deps.files.realPath(file);
  } catch {
    return error(422, `factory '${entry.name}': ${entry.path} is missing`);
  }
  if ((await deps.files.lstat(real))?.isFile !== true) {
    return error(422, `factory '${entry.name}': ${entry.path} is not a file`);
  }
  const text = await deps.files.readTextFile(real);
  return json({
    factory: entry.name,
    path: entry.path,
    text,
    digest: await sha256(text),
    includes: await includedFiles(deps, text),
  });
}

/**
 * GET /api/factories/<factory>/refs/<stage>/<field> and
 * /api/factories/<factory>/skills/<name>: a file the factory definition
 * names, read from its model definition file as it is now (studio_refs.ts).
 */
async function referencedFile(
  deps: StudioDeps,
  file: string | undefined,
  parts: string[],
): Promise<Response> {
  if (file === undefined) return error(422, "no model definition file");
  try {
    const modelText = await deps.files.readTextFile(
      await deps.files.realPath(file),
    );
    const found = parts[3] === "refs"
      ? await promptFile(
        deps.files,
        deps.repoDir,
        modelText,
        parts[4],
        parts[5],
      )
      : await skillFile(deps.files, deps.repoDir, modelText, parts[4]);
    return json(found);
  } catch (e) {
    if (e instanceof RefError) return error(e.status, e.message);
    throw e;
  }
}

/** IncludeFiles over the studio's file operations (studio_files.ts), which
 * read text, so a byte that is not UTF-8 shows as a replacement character
 * there; validate refuses it. */
function includeFilesOf(files: RepoFiles): IncludeFiles {
  return {
    realPath: (path) => files.realPath(path),
    async stat(path) {
      const kind = await files.lstat(path);
      if (kind === null) return null;
      if (!kind.isFile) return { isFile: false, size: 0 };
      const text = await files.readTextFile(path);
      return { isFile: true, size: new TextEncoder().encode(text).length };
    },
    readFile: async (path) =>
      new TextEncoder().encode(await files.readTextFile(path)),
  };
}

/**
 * The files a factory's definition includes, read from the repo under the
 * rules validate keeps, for the page to put in place: each path with its
 * text, or why it cannot be included.
 */
async function includedFiles(
  deps: StudioDeps,
  modelText: string,
): Promise<{ path: string; text?: string; problem?: string }[]> {
  const refs = includeRefs(writtenDefinition(modelText));
  if (refs.length === 0) return [];
  const texts = await readIncludeTexts(
    refs,
    deps.repoDir,
    includeFilesOf(deps.files),
  );
  return [...texts].map(([path, found]) =>
    found.ok ? { path, text: found.text } : { path, problem: found.problem }
  );
}

/** The factory routes on a remote serve's factories. */
async function remoteFactory(
  remote: FactorySource,
  parts: string[],
): Promise<Response> {
  try {
    const entries = await remote.list();
    if (parts.length === 2) return json({ factories: entries });
    const entry = entries.find((f) => f.name === parts[2]);
    if (entry === undefined) {
      return error(404, `no factory named '${parts[2]}'`);
    }
    if (parts.length > 3) return error(404, "not found");
    if (entry.path === null) {
      return error(422, entry.error ?? "no model definition");
    }
    return json(await remote.definition(entry));
  } catch (e) {
    return error(422, message(e));
  }
}

function asset(deps: StudioDeps, name: string): Response {
  const found = Object.hasOwn(deps.assets, name) ? deps.assets[name] : null;
  if (found === null) return error(404, `no such page file: ${name}`);
  const body = found.base64 !== undefined
    ? Uint8Array.from(atob(found.base64), (c) => c.charCodeAt(0))
    : found.text ?? "";
  return respond(body, 200, { "content-type": found.type });
}

/** The page itself, told basePath when serve was given one. */
function page(deps: StudioDeps): Response {
  const found = Object.hasOwn(deps.assets, "index.html")
    ? deps.assets["index.html"]
    : null;
  if (found?.text === undefined) return asset(deps, "index.html");
  return respond(
    pageAt(found.text, deps.basePath, deps.themePath, deps.pollSeconds),
    200,
    { "content-type": found.type },
  );
}

function eventStream(deps: StudioDeps): Response {
  const encoder = new TextEncoder();
  let cleanup = () => {};
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      let open = true;
      const send = (text: string) => {
        if (open) controller.enqueue(encoder.encode(text));
      };
      const unsubscribe = deps.events.subscribe((event) =>
        send(`data: ${JSON.stringify(event)}\n\n`)
      );
      const keepalive = setInterval(
        () => send(": keepalive\n\n"),
        (deps.keepaliveSeconds ?? 15) * 1000,
      );
      const close = () => {
        if (!open) return;
        cleanup();
        controller.close();
      };
      cleanup = () => {
        open = false;
        unsubscribe();
        clearInterval(keepalive);
        deps.signal?.removeEventListener("abort", close);
      };
      deps.signal?.addEventListener("abort", close);
      send(": connected\n\n");
      // Opened as the server began to stop.
      if (deps.signal?.aborted) close();
    },
    // The client went away.
    cancel() {
      cleanup();
    },
  });
  return respond(body, 200, {
    "content-type": "text/event-stream; charset=utf-8",
  });
}

/**
 * The board's work items: a card for each work item started on the
 * factory, and what could not be read. The factory must be one the repo
 * lists; asking also keeps its poll alive, so the page hears of changes.
 * `parks=later` leaves the cycle-limit parks, the reads that cost most on
 * a remote serve, for a later full read (#4799).
 */
async function workItems(
  deps: StudioDeps,
  factory: string | null,
  parks: string | null = null,
): Promise<Response> {
  if (factory === null || factory === "") {
    return error(400, "name a factory: /api/work-items?factory=<name>");
  }
  if (parks !== null && parks !== "later") {
    return error(400, `parks can only be 'later', not '${parks}'`);
  }
  if (deps.query === undefined) {
    return error(422, "this studio cannot read work items");
  }
  try {
    const entries = deps.remote !== undefined
      ? await deps.remote.list()
      : (await listFactories(deps.factories, deps.repoDir)).entries;
    if (!entries.some((f) => f.name === factory)) {
      return error(404, `no factory named '${factory}'`);
    }
    // Live updates degrade, never the board: a poll that cannot start is
    // asked for again on the page's next read.
    await deps.workItems?.ask(
      { kind: "work-items", factory },
      runsPredicate(factory),
    ).catch(() => {});
    const board = await readBoard(deps.query, factory, deps.env ?? systemEnv, {
      parks: parks === "later" ? "later" : "now",
    });
    return json({ factory, items: board.cards, problems: board.problems });
  } catch (e) {
    return error(422, message(e));
  }
}

/**
 * The repo's definitions, listed once however often they are asked for: one
 * request's factory list and model lookups share a listing.
 */
function listedOnce(lister: FactoryLister): FactoryLister {
  let listed: ReturnType<FactoryLister["findAllGlobal"]> | null = null;
  return {
    findAllGlobal: () => (listed ??= lister.findAllGlobal()),
    getPath: (type, id) => lister.getPath(type, id),
  };
}

/** Every model definition by name, from the repo or the remote serve. */
function modelLookup(deps: StudioDeps, lister: FactoryLister): ModelLookup {
  if (deps.remote !== undefined) {
    const remote = deps.remote;
    return (name) => remote.model(name);
  }
  return async (name) => {
    for (const found of await lister.findAllGlobal()) {
      if ((found.definition as { name?: unknown }).name !== name) continue;
      return {
        type: typeNameOf(found.type),
        globalArguments: factoryArguments(found.definition),
      };
    }
    return null;
  };
}

/**
 * The predicates for what decides a factory's ticket columns: its tracker
 * instance's ticket and claim records, and every work item's run, since a
 * work item started in another factory on the same tracker takes its ticket
 * off this one's columns too.
 */
function ticketPredicates(instance: string): string[] {
  return [
    ...["issue", "ticket"].map((spec) =>
      `modelName == "${instance}" && specName == "${spec}"`
    ),
    `modelType == "${WORK_ITEM_TYPE}" && name == "${RUN_NAME}"`,
  ];
}

/**
 * Every factory listed, by the remote serve or from `lister`.
 */
async function factoryEntries(
  deps: StudioDeps,
  lister: FactoryLister,
): Promise<FactoryEntry[]> {
  return deps.remote !== undefined
    ? await deps.remote.list()
    : (await listFactories(lister, deps.repoDir)).entries;
}

/**
 * GET /api/tickets?factory=<name>: the Board's ticket columns, the tickets on
 * the factory's tracker with no work item (studio_tickets.ts). Asking keeps
 * a poll of the instance's ticket and claim records alive, and of where they
 * are read from: the factory's tracker argument and the instance's statuses
 * are model definitions, not records, so a change to one is seen by reading
 * the source again.
 */
async function tickets(
  deps: StudioDeps,
  factory: string | null,
): Promise<Response> {
  if (factory === null || factory === "") {
    return error(400, "name a factory: /api/tickets?factory=<name>");
  }
  if (deps.query === undefined) {
    return error(422, "this studio cannot read tickets");
  }
  try {
    const lister = listedOnce(deps.factories);
    if (!(await factoryEntries(deps, lister)).some((f) => f.name === factory)) {
      return error(404, `no factory named '${factory}'`);
    }
    const source = await ticketSource(modelLookup(deps, lister), factory);
    const sourceNow = async () =>
      JSON.stringify(
        await ticketSource(
          modelLookup(deps, listedOnce(deps.factories)),
          factory,
        ),
      );
    await deps.workItems?.askRead(
      { kind: "tickets", factory },
      "source",
      sourceNow,
      JSON.stringify(source),
    ).catch(() => {});
    if (source.supported) {
      for (const predicate of ticketPredicates(source.instance)) {
        await deps.workItems?.ask({ kind: "tickets", factory }, predicate)
          .catch(() => {});
      }
    }
    return json(await readTickets(deps.query, source));
  } catch (e) {
    return error(422, message(e));
  }
}

/**
 * GET /api/tickets/<factory>/<id>: one ticket on the factory's tracker, as
 * the Ticket tab reads a work item's (studio_ticket.ts), for the ticket page.
 */
async function ticket(
  deps: StudioDeps,
  factory: string,
  id: string,
): Promise<Response> {
  try {
    safePart("factory", factory);
    safePart("issue id", id);
  } catch {
    return error(404, `no ticket '${id}'`);
  }
  if (deps.query === undefined) {
    return error(422, "this studio cannot read tickets");
  }
  try {
    const lister = listedOnce(deps.factories);
    if (!(await factoryEntries(deps, lister)).some((f) => f.name === factory)) {
      return error(404, `no factory named '${factory}'`);
    }
    const source = await ticketSource(modelLookup(deps, lister), factory);
    if (!source.supported) return error(422, source.reason);
    return json(
      await readTicketRecord(deps.query, source.instance, source.kind, id),
    );
  } catch (e) {
    return error(422, message(e));
  }
}

/**
 * GET /api/work-items/<key>: one work item, as the work-item view draws it;
 * ?payloads=1 adds its product payloads, for Copy as scenario. Asking also
 * keeps its poll alive, so the page hears when it moves.
 */
async function workItem(
  deps: StudioDeps,
  key: string,
  payloads: boolean,
): Promise<Response> {
  // A key goes into a data query: refuse one that is not a path-safe name
  // before it gets there.
  try {
    safePart("work item", key);
  } catch {
    return error(404, `no work item '${key}'`);
  }
  if (deps.query === undefined) {
    return error(422, "this studio cannot read work items");
  }
  try {
    // Only a work item that exists is watched, so a mistyped address left
    // open costs no poll. The item is read again after the watch starts, so
    // a write between the check and the watch is still shown, and any after
    // it is heard. A poll that cannot start costs live updates, not the page.
    if (await readRun(deps.query, key) === null) {
      return error(404, `no work item '${key}'`);
    }
    await deps.workItems?.ask({ kind: "work-item", key }, runPredicate(key))
      .catch(() => {});
    const item = await readWorkItem(deps.query, key, deps.env ?? systemEnv, {
      payloads,
    });
    return item === null ? error(404, `no work item '${key}'`) : json(item);
  } catch (e) {
    return error(422, message(e));
  }
}

/**
 * GET /api/work-items/<key>/ticket: the work item's ticket for the Ticket
 * tab, as its tracker instance last recorded it (studio_ticket.ts). Read
 * when the tab opens and on Refresh; it makes no call to the tracker.
 */
async function workItemTicket(
  deps: StudioDeps,
  key: string,
): Promise<Response> {
  try {
    safePart("work item", key);
  } catch {
    return error(404, `no work item '${key}'`);
  }
  if (deps.query === undefined) {
    return error(422, "this studio cannot read work items");
  }
  try {
    const run = await readRun(deps.query, key);
    if (run === null) return error(404, `no work item '${key}'`);
    return json(await readTicket(deps.query, run));
  } catch (e) {
    return error(422, message(e));
  }
}

function segments(pathname: string): string[] | null {
  try {
    return pathname.split("/").filter((s) => s !== "").map(decodeURIComponent);
  } catch {
    return null;
  }
}

/**
 * The theme's routes: /assets/theme.css, written by the studio from what
 * it accepted of the theme file; /assets/theme-fonts/<index>.woff2, a font
 * the theme names, by its index, never a path; and /api/theme, the report
 * of what was ignored and the contrast warnings. Null for any other path.
 */
function themeRoute(deps: StudioDeps, parts: string[]): Response | null {
  const theme = deps.theme?.current();
  if (parts.length === 2 && parts[0] === "assets" && parts[1] === "theme.css") {
    return respond(theme?.css ?? "/* No studio theme. */\n", 200, {
      "content-type": "text/css; charset=utf-8",
    });
  }
  if (
    parts.length === 3 && parts[0] === "assets" && parts[1] === "theme-fonts"
  ) {
    // One address per font: no leading zeros.
    const m = /^(0|[1-9]\d?)\.woff2$/.exec(parts[2]);
    const font = m === null ? undefined : theme?.fonts[Number(m[1])];
    if (font === undefined) return error(404, `no theme font ${parts[2]}`);
    return respond(font.bytes as Uint8Array<ArrayBuffer>, 200, {
      "content-type": "font/woff2",
    });
  }
  if (parts.length === 2 && parts[0] === "api" && parts[1] === "theme") {
    return json({
      digest: theme?.digest ?? "none",
      report: theme?.report ?? {
        path: null,
        applied: false,
        tokens: [],
        fonts: 0,
        problems: [],
        warnings: [],
      },
    });
  }
  return null;
}

/** Answers one request to the studio server. */
export async function handleStudioRequest(
  req: Request,
  deps: StudioDeps,
): Promise<Response> {
  const refused = refusal(req, deps);
  if (refused !== null) return refused;
  if (req.method === "POST") return await appRequest(req, deps);
  return await routeStudioRequest(new URL(req.url), deps);
}

/**
 * Answers a GET of `url` after the request checks: the page's files and
 * every /api route. The studio app calls it in the page itself, with
 * dependencies that read through the swamp app broker, so the app and the
 * studio server answer each route the same way.
 */
export async function routeStudioRequest(
  url: URL,
  deps: StudioDeps,
): Promise<Response> {
  const parts = segments(localPath(url.pathname, deps.basePath));
  if (parts === null) return error(400, "the path is not valid");

  if (isPagePath(parts)) return page(deps);
  const theme = themeRoute(deps, parts);
  if (theme !== null) return theme;
  if (parts[0] === "assets" && parts.length >= 2) {
    return asset(deps, parts.slice(1).join("/"));
  }
  // Some clients ask for /favicon.ico whatever the page declares.
  if (parts.length === 1 && parts[0] === "favicon.ico") {
    return asset(deps, "favicon.svg");
  }
  if (parts[0] !== "api") return error(404, "not found");
  if (parts.length === 2 && parts[1] === "events") {
    return eventStream(deps);
  }
  if (parts.length === 2 && parts[1] === "work-items") {
    return await workItems(
      deps,
      url.searchParams.get("factory"),
      url.searchParams.get("parks"),
    );
  }
  if (parts.length === 3 && parts[1] === "work-items") {
    return await workItem(
      deps,
      parts[2],
      url.searchParams.get("payloads") === "1",
    );
  }
  if (
    parts.length === 4 && parts[1] === "work-items" && parts[3] === "ticket"
  ) {
    return await workItemTicket(deps, parts[2]);
  }
  if (parts.length === 2 && parts[1] === "tickets") {
    return await tickets(deps, url.searchParams.get("factory"));
  }
  if (parts.length === 4 && parts[1] === "tickets") {
    return await ticket(deps, parts[2], parts[3]);
  }
  if (parts[1] !== "factories") return error(404, "not found");
  const refRoute = (parts.length === 6 && parts[3] === "refs") ||
    (parts.length === 5 && parts[3] === "skills");
  if (deps.remote !== undefined) {
    if (refRoute) {
      return error(
        404,
        "files a definition names are not read from a remote serve",
      );
    }
    return await remoteFactory(deps.remote, parts);
  }

  try {
    const { entries, files } = await listFactories(
      deps.factories,
      deps.repoDir,
      deps.remembered && { factories: deps.remembered, files: deps.files },
    );
    if (parts.length === 2) {
      deps.onFactories?.(entries, files);
      return json({ factories: entries });
    }
    const entry = entries.find((f) => f.name === parts[2]);
    if (entry === undefined) {
      return error(404, `no factory named '${parts[2]}'`);
    }
    if (refRoute) {
      return await referencedFile(deps, files.get(entry.name), parts);
    }
    if (parts.length > 3) return error(404, "not found");
    return await definitionFile(deps, entry, files.get(entry.name));
  } catch (e) {
    return error(422, message(e));
  }
}
