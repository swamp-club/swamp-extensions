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

// ---------------------------------------------------------------------------
// The studio's reads as a swamp app. The page answers its own /api routes
// with the studio server's router (routeStudioRequest), over dependencies
// that read through swamp app requests instead of the disk and the method
// context:
//
// - work items and tickets: data.query, through the engine's own reads;
// - factories and the models they name: model.search and model.get;
// - the definition file, the files it names and the repo theme: file.read
//   and file.list, for the paths app.yaml's files: patterns allow.
//
// Paths sit under a fixed root, /repo, so the engine's path rules run as
// they do on disk. A factory with no file swamp's repo can read (a
// definition kept in a datastore, or file reads refused) is shown with its
// definition as swamp holds it, under a path that says so.
//
// Live updates: the work items' poll (studio_work_items.ts) ticks whenever
// the caller says data may have changed; the factory list, the definition
// files and the theme are read again every few seconds while the page is
// visible, each file only when its size or time moved (file.list) or its
// digest did (file.read with ifDigest), since serve audits each read.
// ---------------------------------------------------------------------------

import { stringify as stringifyYaml } from "@std/yaml";
import {
  type FactoryEntry,
  type FactoryLister,
  listFactories,
  routeStudioRequest,
  STUDIO_TYPE,
  type StudioDeps,
  type StudioEvent,
} from "../../extensions/models/_lib/engine/studio_server.ts";
import type {
  PathKind,
  RepoFiles,
} from "../../extensions/models/_lib/engine/studio_files.ts";
import {
  type LoadedTheme,
  loadTheme,
} from "../../extensions/models/_lib/engine/studio_theme.ts";
import { watchWorkItems } from "../../extensions/models/_lib/engine/studio_work_items.ts";
import type { QueryData } from "../../extensions/models/_lib/engine/work_item_reads.ts";
import { FACTORY_TYPE } from "../../extensions/models/_lib/engine/work_item_ops.ts";

/** One swamp app request: its type and payload, its reply's payload. */
export type BrokerRequest = (
  type: string,
  payload?: Record<string, unknown>,
) => Promise<unknown>;

/** The root the page's file rules see the repo at. */
export const REPO_ROOT = "/repo";
/** Where a factory with no readable file is shown from. */
export const NO_FILE_DIR = "(no file: swamp's model definition)";
/** Where swamp keeps factory definitions in a repo. */
export const FACTORY_FILES = "models/@swamp/stagecraft/factory/**/*.yaml";
/** Where the studio finds a skill a factory lists (file_refs.ts). */
export const SKILL_FILES = ["skills/*/SKILL.md", ".*/skills/*/SKILL.md"];
/** Rows asked for per data.query page; serve answers at most 1000 by default. */
const QUERY_PAGE = 1000;
/** Seconds between the factory and theme reads while the page is visible. */
export const RELIST_SECONDS = 5;

type Json = Record<string, unknown>;
const isObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const dataOf = (reply: unknown): Json =>
  isObject(reply) && isObject(reply.data) ? reply.data : {};

/**
 * The engine's QueryData over data.query: every match, a page at a time.
 * Pages are sorted by creation time, which is what lets serve hand out a
 * cursor; a capped reply with no cursor is refused rather than cut short.
 */
export function brokerQuery(request: BrokerRequest): QueryData {
  return async (predicate, select) => {
    const out: unknown[] = [];
    let cursor: string | undefined;
    for (;;) {
      const payload: Json = {
        predicate,
        limit: QUERY_PAGE,
        sort: { field: "createdAt", direction: "asc" },
      };
      if (select !== undefined) payload.select = select;
      if (cursor !== undefined) payload.cursor = cursor;
      const data = dataOf(await request("data.query", payload));
      const projected = isObject(data.projected) ? data.projected : null;
      if (select !== undefined && projected !== null) {
        const rows = projected.shape === "scalar"
          ? projected.values
          : projected.rows;
        if (Array.isArray(rows)) out.push(...rows);
      } else if (Array.isArray(data.results)) {
        out.push(...data.results);
      }
      if (typeof data.nextCursor === "string") {
        cursor = data.nextCursor;
        continue;
      }
      if (data.limited === true) {
        throw new Error(
          `more than ${QUERY_PAGE} records match ${predicate}, and serve ` +
            "gave no cursor to read the rest",
        );
      }
      return out;
    }
  };
}

/** A repo file as file.read gave it. */
interface Held {
  digest: string;
  bytes: Uint8Array;
  size: number;
  mtime: string | null;
}

function fromBase64(text: string): Uint8Array {
  const raw = atob(text);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

/** The repo-relative path for a path under REPO_ROOT, or null. */
export function repoRelative(path: string): string | null {
  return path.startsWith(`${REPO_ROOT}/`)
    ? path.slice(REPO_ROOT.length + 1)
    : null;
}

/**
 * The repo's files over file.read and file.list, under REPO_ROOT. Each file
 * is read as bytes once and kept with its digest; a later read sends the
 * digest and keeps what it has when serve answers unchanged. A file serve
 * will not read (outside the patterns, excluded, missing, too large) is not
 * there. `virtual` holds the definitions shown for factories with no file.
 */
export class BrokerFiles implements RepoFiles {
  readonly #request: BrokerRequest;
  readonly #held = new Map<string, Held>();
  /** Reads in flight or done in this round, so one answer reads a file once. */
  #round = new Map<string, Promise<Held | null>>();
  readonly virtual = new Map<string, string>();

  constructor(request: BrokerRequest) {
    this.#request = request;
  }

  /** Starts a new round: the next read of each file asks serve again. */
  fresh() {
    this.#round = new Map();
  }

  /** The file at a repo-relative path, or null when serve will not read it. */
  read(rel: string): Promise<Held | null> {
    const inRound = this.#round.get(rel);
    if (inRound !== undefined) return inRound;
    const read = this.#readNow(rel);
    this.#round.set(rel, read);
    return read;
  }

  async #readNow(rel: string): Promise<Held | null> {
    const held = this.#held.get(rel);
    const payload: Json = { path: rel, encoding: "bytes" };
    if (held !== undefined) payload.ifDigest = held.digest;
    let data: Json;
    try {
      data = dataOf(await this.#request("file.read", payload));
    } catch {
      this.#held.delete(rel);
      return null;
    }
    if (data.unchanged === true && held !== undefined) return held;
    if (typeof data.content !== "string" || typeof data.digest !== "string") {
      this.#held.delete(rel);
      return null;
    }
    const next: Held = {
      digest: data.digest,
      bytes: fromBase64(data.content),
      size: typeof data.size === "number" ? data.size : 0,
      mtime: typeof data.mtime === "string" ? data.mtime : null,
    };
    this.#held.set(rel, next);
    return next;
  }

  /** The files matching some of the app's patterns, or null when refused. */
  async list(
    patterns: string[],
  ): Promise<{ path: string; size: number; mtime: string | null }[] | null> {
    try {
      const data = dataOf(await this.#request("file.list", { patterns }));
      if (!Array.isArray(data.files)) return null;
      return data.files.filter(isObject).flatMap((f) =>
        typeof f.path === "string"
          ? [{
            path: f.path,
            size: typeof f.size === "number" ? f.size : 0,
            mtime: typeof f.mtime === "string" ? f.mtime : null,
          }]
          : []
      );
    } catch {
      return null;
    }
  }

  realPath(path: string): Promise<string> {
    if (path === REPO_ROOT || repoRelative(path) !== null) {
      return Promise.resolve(path);
    }
    return Promise.reject(new Error(`${path} is not in the repository`));
  }

  async lstat(path: string): Promise<PathKind | null> {
    if (path === REPO_ROOT) {
      return { isFile: false, isDirectory: true, isSymlink: false, size: 0 };
    }
    const text = this.virtual.get(path);
    if (text !== undefined) {
      const size = new TextEncoder().encode(text).length;
      return { isFile: true, isDirectory: false, isSymlink: false, size };
    }
    const rel = repoRelative(path);
    const held = rel === null ? null : await this.read(rel);
    return held === null
      ? null
      : { isFile: true, isDirectory: false, isSymlink: false, size: held.size };
  }

  async readFile(path: string): Promise<Uint8Array> {
    const text = this.virtual.get(path);
    if (text !== undefined) return new TextEncoder().encode(text);
    const rel = repoRelative(path);
    const held = rel === null ? null : await this.read(rel);
    if (held === null) throw new Error(`${rel ?? path} cannot be read`);
    return held.bytes;
  }

  async readTextFile(path: string): Promise<string> {
    // As Deno.readTextFile does, a byte that is not UTF-8 reads as U+FFFD.
    return new TextDecoder().decode(await this.readFile(path));
  }

  /**
   * The folders at the top of the repo, as far as the skill lookup needs
   * them: those holding a skill, from a listing of the skill patterns.
   */
  async readDir(path: string): Promise<string[]> {
    if (path !== REPO_ROOT) return [];
    const found = await this.list(SKILL_FILES) ?? [];
    return [...new Set(found.map((f) => f.path.split("/")[0]))].sort();
  }
}

/** A model as model.get gives it. */
interface Model {
  id: string;
  name: string;
  type: string;
  version?: number;
  globalArguments: Json;
}

function modelOf(reply: unknown): Model | null {
  const d = dataOf(reply);
  if (
    typeof d.id !== "string" || typeof d.name !== "string" ||
    typeof d.type !== "string"
  ) return null;
  return {
    id: d.id,
    name: d.name,
    type: d.type,
    version: typeof d.version === "number" ? d.version : undefined,
    globalArguments: isObject(d.globalArguments) ? d.globalArguments : {},
  };
}

/** The `id:` a model definition file names, without parsing all of it. */
export function fileId(text: string): string | null {
  const m = /^id:\s*["']?([0-9A-Za-z_.:-]+)["']?\s*$/m.exec(text);
  return m === null ? null : m[1];
}

/** What a factory with no readable file shows: its definition as swamp has it. */
export function rebuiltDefinition(model: Model): string {
  return [
    "# No file for this factory is readable here: this is its model",
    "# definition as swamp holds it, rebuilt, not the file.",
    stringifyYaml({
      type: model.type,
      id: model.id,
      name: model.name,
      ...(model.version !== undefined ? { version: model.version } : {}),
      globalArguments: model.globalArguments,
    }),
  ].join("\n");
}

/**
 * Swamp's definitions as the studio server's FactoryLister: the factories,
 * the studio models (for the theme) and the models factories name as their
 * tracker, from model.search and model.get; each factory's file from a
 * listing of the factory folder, tied to it by the `id:` the file names.
 */
export class BrokerFactories implements FactoryLister {
  readonly #request: BrokerRequest;
  readonly #files: BrokerFiles;
  #paths = new Map<string, string>();
  /** Each listed file's id, kept while its size and time stay the same. */
  readonly #ids = new Map<string, { stamp: string; id: string | null }>();
  /** The models of the last listing, for the theme and the watch. */
  models: Model[] = [];
  /** Each factory file's size and time, by path, for the watch. */
  stamps = new Map<string, string>();
  /**
   * The current listing, shared by every request until the next relist:
   * model.search can take seconds, and each route lists the factories.
   */
  #listing: Promise<{ definition: unknown; type: unknown }[]> | null = null;

  constructor(request: BrokerRequest, files: BrokerFiles) {
    this.#request = request;
    this.#files = files;
  }

  /** The next findAllGlobal reads swamp's definitions again. */
  invalidate() {
    this.#listing = null;
  }

  findAllGlobal(): Promise<{ definition: unknown; type: unknown }[]> {
    if (this.#listing === null) {
      const listing = this.#listNow();
      this.#listing = listing;
      // A failed listing is not kept: the next request tries again.
      listing.catch(() => {
        if (this.#listing === listing) this.#listing = null;
      });
    }
    return this.#listing;
  }

  async #filePaths(): Promise<Map<string, string>> {
    const listed = await this.#files.list([FACTORY_FILES]);
    const paths = new Map<string, string>();
    const stamps = new Map<string, string>();
    for (const f of listed ?? []) {
      const stamp = `${f.size}:${f.mtime}`;
      stamps.set(f.path, stamp);
      let known = this.#ids.get(f.path);
      if (known?.stamp !== stamp) {
        const held = await this.#files.read(f.path);
        const id = held === null
          ? null
          : fileId(new TextDecoder().decode(held.bytes));
        known = { stamp, id };
        this.#ids.set(f.path, known);
      }
      if (known.id !== null) paths.set(known.id, `${REPO_ROOT}/${f.path}`);
    }
    for (const path of this.#ids.keys()) {
      if (!stamps.has(path)) this.#ids.delete(path);
    }
    this.stamps = stamps;
    return paths;
  }

  async #listNow(): Promise<{ definition: unknown; type: unknown }[]> {
    const found = dataOf(await this.#request("model.search", { query: "" }));
    const listed = (Array.isArray(found.results) ? found.results : [])
      .filter(isObject);
    const nameOf = (m: Json) => typeof m.name === "string" ? m.name : "";
    const typeOf = (m: Json) =>
      typeof m.type === "string" ? m.type.toLowerCase() : "";
    const get = async (name: string) => {
      try {
        return modelOf(
          await this.#request("model.get", { modelIdOrName: name }),
        );
      } catch {
        return null;
      }
    };
    const wanted = listed.filter((m) =>
      typeOf(m) === FACTORY_TYPE || typeOf(m) === STUDIO_TYPE
    );
    const models = (await Promise.all(wanted.map((m) => get(nameOf(m)))))
      .filter((m): m is Model => m !== null);
    const trackers = new Set(
      models.flatMap((m) =>
        m.type.toLowerCase() === FACTORY_TYPE &&
          typeof m.globalArguments.tracker === "string"
          ? [m.globalArguments.tracker]
          : []
      ),
    );
    for (const name of trackers) {
      if (models.some((m) => m.name === name)) continue;
      const model = await get(name);
      if (model !== null) models.push(model);
    }
    this.#paths = await this.#filePaths();
    this.#files.virtual.clear();
    for (const m of models) {
      if (m.type.toLowerCase() !== FACTORY_TYPE || this.#paths.has(m.id)) {
        continue;
      }
      const path = `${REPO_ROOT}/${NO_FILE_DIR}/${m.name}.yaml`;
      this.#paths.set(m.id, path);
      this.#files.virtual.set(path, rebuiltDefinition(m));
    }
    this.models = models;
    return models.map((m) => ({
      type: m.type,
      definition: {
        id: m.id,
        name: m.name,
        globalArguments: m.globalArguments,
      },
    }));
  }

  getPath(_type: unknown, id: unknown): string {
    const path = typeof id === "string" ? this.#paths.get(id) : undefined;
    if (path === undefined) throw new Error("no file holds this definition");
    return path;
  }
}

/** The repo theme: the first studio model, by name, whose theme is set. */
export function themePath(models: readonly Model[]): string | undefined {
  return models
    .filter((m) => m.type.toLowerCase() === STUDIO_TYPE)
    .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
    .map((m) => m.globalArguments.theme)
    .find((t): t is string => typeof t === "string" && t !== "");
}

/** What the page reads through: its /api routes and its live updates. */
export interface StudioSource {
  /** Answers a GET of one of the studio's paths, such as /api/factories. */
  get(path: string): Promise<Response>;
  /** Hears of changes; returns the unsubscribe function. */
  subscribe(listener: (event: StudioEvent) => void): () => void;
  /** The repo theme as last read, or null before the first read. */
  theme(): LoadedTheme | null;
}

export interface BrokerSourceOptions {
  /** The studio stylesheet, which the theme's contrast checks start from. */
  builtinCss: string;
  /** Whether the page is visible; reads stop while it is not. */
  visible?: () => boolean;
  /** For the tests: no timers. */
  timers?: boolean;
  /**
   * The repo theme's path, when the host names it (studio serve passes its
   * theme argument, "" for none); else the first studio model's theme.
   */
  themePath?: string;
  /** Seconds between the factory and theme reads; RELIST_SECONDS by default. */
  relistSeconds?: number;
}

/** The studio's reads over swamp app requests, with its own live updates. */
export class BrokerSource implements StudioSource {
  readonly files: BrokerFiles;
  readonly factories: BrokerFactories;
  readonly #listeners = new Set<(event: StudioEvent) => void>();
  readonly #deps: StudioDeps;
  readonly #options: BrokerSourceOptions;
  readonly #workItems;
  #theme: LoadedTheme | null = null;
  /** The factory names last read; null until the first read. */
  #names: string | null = null;
  #missedTick = false;
  #stamps = new Map<string, string>();
  #ticking = false;
  #relisting = false;

  constructor(request: BrokerRequest, options: BrokerSourceOptions) {
    this.#options = options;
    this.files = new BrokerFiles(request);
    this.factories = new BrokerFactories(request, this.files);
    const query = brokerQuery(request);
    const emit = (event: StudioEvent) => {
      for (const listener of this.#listeners) listener(event);
    };
    this.#workItems = watchWorkItems(query, emit);
    this.#deps = {
      repoDir: REPO_ROOT,
      port: 0,
      files: this.files,
      factories: this.factories,
      assets: {},
      theme: { current: () => this.#theme ?? emptyTheme() },
      events: { subscribe: (l) => this.subscribe(l) },
      query,
      workItems: this.#workItems,
      remembered: new Map(),
    };
    if (options.timers !== false) {
      setInterval(
        () => void this.relist(),
        (options.relistSeconds ?? RELIST_SECONDS) * 1000,
      );
    }
  }

  async get(path: string): Promise<Response> {
    this.files.fresh();
    return await routeStudioRequest(
      new URL(path, "http://studio.invalid"),
      this.#deps,
    );
  }

  subscribe(listener: (event: StudioEvent) => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  theme(): LoadedTheme | null {
    return this.#theme;
  }

  #emit(event: StudioEvent) {
    for (const listener of this.#listeners) listener(event);
  }

  /** Data may have changed: read the watched work items and tickets now. */
  async tick(): Promise<void> {
    // A hidden page reads nothing; it reads again when shown (shown()).
    if (this.#options.visible?.() === false) {
      this.#missedTick = true;
      return;
    }
    if (this.#ticking) return;
    this.#ticking = true;
    try {
      await this.#workItems.tick();
    } finally {
      this.#ticking = false;
    }
  }

  /** The page is shown again: read what a tick skipped while it was hidden. */
  async shown(): Promise<void> {
    if (!this.#missedTick) return;
    this.#missedTick = false;
    await this.tick();
  }

  /**
   * Reads the factory list, the definition files and the theme again, and
   * tells the page what changed. Skipped while the page is hidden.
   */
  async relist(): Promise<void> {
    if (this.#options.visible?.() === false || this.#relisting) return;
    this.#relisting = true;
    try {
      await this.#relistNow();
    } finally {
      this.#relisting = false;
    }
  }

  async #relistNow(): Promise<void> {
    this.files.fresh();
    this.factories.invalidate();
    let entries: FactoryEntry[];
    try {
      ({ entries } = await listFactories(
        this.factories,
        REPO_ROOT,
        { factories: this.#deps.remembered!, files: this.files },
      ));
    } catch {
      return; // A definition mid-write; the next read sees it whole.
    }
    const names = entries.map((e) => e.name).join("\n");
    if (this.#names !== null && names !== this.#names) {
      this.#emit({ kind: "factories" });
    }
    this.#names = names;
    const stamps = new Map<string, string>();
    for (const m of this.factories.models) {
      if (m.type.toLowerCase() !== FACTORY_TYPE) continue;
      let path: string | null = null;
      try {
        path = repoRelative(this.factories.getPath(m.type, m.id));
      } catch {
        // No file: the model's version alone says when it changed.
      }
      const file = path === null ? "" : this.factories.stamps.get(path) ?? "";
      stamps.set(m.name, `${m.version ?? ""}|${file}`);
    }
    for (const [name, stamp] of stamps) {
      const before = this.#stamps.get(name);
      if (before !== undefined && before !== stamp) {
        this.#emit({ kind: "definition", factory: name });
      }
    }
    this.#stamps = stamps;
    await this.reloadTheme();
  }

  /** Reads the repo theme again; tells the page when it changed. */
  async reloadTheme(): Promise<void> {
    const loaded = await loadTheme(
      this.files,
      REPO_ROOT,
      this.#options.themePath ?? themePath(this.factories.models),
      this.#options.builtinCss,
    );
    const before = this.#theme;
    this.#theme = loaded;
    if (before !== null && before.digest !== loaded.digest) {
      this.#emit({ kind: "theme" });
    }
  }

  /** The first reads: the factory list and the theme, before the page asks. */
  async start(): Promise<void> {
    await this.relist();
    if (this.#theme === null) await this.reloadTheme();
  }
}

function emptyTheme(): LoadedTheme {
  return {
    css: "/* No studio theme. */\n",
    fonts: [],
    digest: "none",
    sources: [],
    report: {
      path: null,
      applied: false,
      tokens: [],
      fonts: 0,
      problems: [],
      warnings: [],
    },
  };
}
