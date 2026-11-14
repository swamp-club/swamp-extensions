/**
 * The structure of another agent's records, without their content: every key
 * path with its types and how often it appears, and per path the shapes,
 * length buckets and ranges of its values. Keys and short tokens are kept
 * verbatim only when they repeat across sessions as structure, so a name or
 * an id that appears in a few sessions never is.
 *
 * - A **key** stays when it is identifier-shaped, names neither the user nor
 *   the host, and appears under its parent in 3 or more sessions (or, in a
 *   root with fewer than 3 sessions, 3 or more records). An object with many
 *   distinct keys, or mostly non-identifier keys, is a map: its keys become
 *   `*`. Any other key becomes its shape.
 * - A **short token** (no spaces, at most 32 characters, a letter and no run
 *   of 5 digits, not an id, path, URL or email, not high-entropy) stays when
 *   its path is categorical (at most 20 distinct values) and the token
 *   appears there in 3 or more sessions (5 rows where a session is a row).
 *
 * @module
 */

import {
  type Identity,
  isIdentifierKey,
  KEPT_DIRS,
  keyPlaceholder,
  lengthBucket,
  sampleValue,
  shapeOf,
  TOKEN_MAX,
} from "./shape.ts";

/** A JSON value. */
export type Json =
  | null
  | boolean
  | number
  | string
  | Json[]
  | { [key: string]: Json };

/** One record read from an agent's files: a JSONL line, a JSON document or element, a SQLite row. */
export interface ProbeRecord {
  /** The session it belongs to: a file, or a SQLite session id or row. */
  readonly session: string;
  /** Whether its session is only a row, which raises the token threshold. */
  readonly rowSession?: boolean;
  /** Where in a file it sits, for a turn in file order. */
  readonly order: number;
  /**
   * The path its value sits at: "" for a line or a document, `table` for a
   * row, `messages[]` for an array element split out of a document. Only
   * identifier-shaped names make a base; the reader checks them.
   */
  readonly base: string;
  readonly value: Json;
}

export const KEY_MIN_SESSIONS = 3;
export const TOKEN_MIN_SESSIONS = 3;
export const TOKEN_MIN_ROWS = 5;
export const CATEGORY_MAX = 20;
export const MAP_MIN_KEYS = 40;
const TRACKED_VALUES = CATEGORY_MAX * 4;
const MAX_DEPTH = 16;

/** One key path's figures, as the report shows them. */
export interface KeyPathStats {
  readonly path: string;
  /** Values seen at this path. */
  readonly count: number;
  readonly sessions: number;
  readonly types: Record<string, number>;
  readonly shapes?: Record<string, number>;
  readonly lengths?: Record<string, number>;
  readonly min?: number;
  readonly max?: number;
  /** Tokens kept verbatim, with the sessions each appears in. */
  readonly tokens?: { value: string; sessions: number }[];
}

interface ParentInfo {
  readonly keys: Map<string, { sessions: Set<string>; records: number }>;
}

interface PathAcc {
  count: number;
  sessions: Set<string>;
  rows: boolean;
  types: Map<string, number>;
  shapes: Map<string, number>;
  lengths: Map<string, number>;
  min: number;
  max: number;
  values: Map<string, Set<string>>;
  overflow: boolean;
}

function typeOf(v: Json): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  return typeof v;
}

function bump(m: Map<string, number>, k: string, by = 1): void {
  m.set(k, (m.get(k) ?? 0) + by);
}

function hasName(s: string, id: Identity): boolean {
  const lower = s.toLowerCase();
  return id.names.some((n) => n.length >= 2 && lower.includes(n.toLowerCase()));
}

/** Whether a short token may be kept at all, before counting sessions. */
export function tokenCandidate(s: string, id: Identity): boolean {
  return s.length <= TOKEN_MAX && shapeOf(s) === "token" &&
    /[A-Za-z]/.test(s) &&
    !hasName(s, id);
}

/**
 * Reads a set of records into key paths and decides which keys and tokens
 * stay. Build it once with every record, then ask for stats and samples.
 */
export class Structure {
  readonly #id: Identity;
  readonly #parents = new Map<string, ParentInfo>();
  readonly #paths = new Map<string, PathAcc>();
  readonly #maps = new Set<string>();
  readonly #records: readonly ProbeRecord[];
  readonly #fewSessions: boolean;
  /** Every folder or file name seen inside a path value: a project name is never a kept token. */
  readonly #pathWords = new Set<string>();

  /**
   * `pathWords` are names already seen elsewhere (the root's folder and file
   * names): a token equal to one is never kept.
   */
  constructor(
    records: readonly ProbeRecord[],
    id: Identity,
    pathWords: Iterable<string> = [],
  ) {
    this.#id = id;
    for (const w of pathWords) {
      if (w.length >= 2 && !KEPT_DIRS.has(w)) {
        this.#pathWords.add(w.toLowerCase());
      }
    }
    this.#records = records;
    this.#fewSessions =
      new Set(records.map((r) => r.session)).size < KEY_MIN_SESSIONS;
    for (const r of records) this.#collectKeys(r.base, r.value, r, 0);
    for (const [parent, info] of this.#parents) {
      const keys = [...info.keys.keys()];
      const odd = keys.filter((k) => !isIdentifierKey(k)).length;
      if (
        keys.length > MAP_MIN_KEYS ||
        (keys.length >= 4 && odd * 2 >= keys.length)
      ) {
        this.#maps.add(parent);
      }
    }
    for (const r of records) {
      this.#collectValues(r.base, r.base, r.value, r, 0);
    }
  }

  // The first pass also gathers the folder and file names inside path and
  // URL values, so both keys and tokens are checked against all of them.
  #addPathWords(v: string): void {
    const shape = shapeOf(v);
    if (shape !== "path" && shape !== "url") return;
    const path = shape === "url"
      ? v.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, "")
      : v;
    for (const w of path.split(/[\\/?#]/)) {
      if (w.length >= 2 && !KEPT_DIRS.has(w)) {
        this.#pathWords.add(w.toLowerCase());
      }
    }
  }

  #collectKeys(raw: string, v: Json, r: ProbeRecord, depth: number): void {
    if (typeof v === "string") this.#addPathWords(v);
    if (depth > MAX_DEPTH || v === null || typeof v !== "object") return;
    if (Array.isArray(v)) {
      for (const x of v) this.#collectKeys(`${raw}[]`, x, r, depth + 1);
      return;
    }
    const info = this.#parents.get(raw) ?? { keys: new Map() };
    this.#parents.set(raw, info);
    for (const [k, x] of Object.entries(v)) {
      const entry = info.keys.get(k) ?? { sessions: new Set(), records: 0 };
      entry.sessions.add(r.session);
      entry.records++;
      info.keys.set(k, entry);
      this.#collectKeys(join(raw, k), x, r, depth + 1);
    }
  }

  /** How a key under a raw parent path is shown. */
  keyShown(parent: string, key: string): string {
    if (this.#maps.has(parent)) return "*";
    const entry = this.#parents.get(parent)?.keys.get(key);
    // A key naming a version is kept even once, so the version it holds
    // can be reported.
    const repeats = entry !== undefined &&
      (entry.sessions.size >= KEY_MIN_SESSIONS ||
        (this.#fewSessions && entry.records >= KEY_MIN_SESSIONS) ||
        VERSION_KEY.test(key));
    // A key that is also a folder or file name (a project keyed by name) is
    // a name, like a token.
    return repeats && isIdentifierKey(key) && !hasName(key, this.#id) &&
        !this.#pathWords.has(key.toLowerCase())
      ? key
      : keyPlaceholder(key);
  }

  #acc(path: string): PathAcc {
    let acc = this.#paths.get(path);
    if (!acc) {
      acc = {
        count: 0,
        sessions: new Set(),
        rows: false,
        types: new Map(),
        shapes: new Map(),
        lengths: new Map(),
        min: Infinity,
        max: -Infinity,
        values: new Map(),
        overflow: false,
      };
      this.#paths.set(path, acc);
    }
    return acc;
  }

  #collectValues(
    raw: string,
    shown: string,
    v: Json,
    r: ProbeRecord,
    depth: number,
  ): void {
    if (depth > MAX_DEPTH) return;
    const acc = this.#acc(shown || "(record)");
    acc.count++;
    acc.sessions.add(r.session);
    if (r.rowSession) acc.rows = true;
    bump(acc.types, typeOf(v));
    if (typeof v === "number") {
      acc.min = Math.min(acc.min, v);
      acc.max = Math.max(acc.max, v);
    } else if (typeof v === "string") {
      const shape = shapeOf(v);
      bump(acc.shapes, shape);
      bump(acc.lengths, lengthBucket(v.length));
      const version = this.#versionKept(shown, v);
      if ((version || tokenCandidate(v, this.#id)) && !acc.overflow) {
        const set = acc.values.get(v) ?? new Set();
        set.add(r.session);
        acc.values.set(v, set);
        if (acc.values.size > TRACKED_VALUES) acc.overflow = true;
      } else if (v.length > 0) {
        // Any other distinct value counts toward the path's variety.
        acc.values.set(`\u0000${acc.values.size}`, new Set());
        if (acc.values.size > TRACKED_VALUES) acc.overflow = true;
      }
    } else if (Array.isArray(v)) {
      for (const x of v) {
        this.#collectValues(`${raw}[]`, `${shown}[]`, x, r, depth + 1);
      }
    } else if (v !== null && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) {
        this.#collectValues(
          join(raw, k),
          join(shown, this.keyShown(raw, k)),
          x,
          r,
          depth + 1,
        );
      }
    }
  }

  #versionKept(path: string, value: string): boolean {
    return value.length <= TOKEN_MAX && isVersionPath(path) &&
      VERSION_VALUE.test(value) && !hasName(value, this.#id);
  }

  /** Whether a token stays verbatim at a shown path. */
  tokenKept(shownPath: string, value: string): boolean {
    // An agent's version says nothing about the user: kept wherever a
    // version key holds one.
    if (this.#versionKept(shownPath, value)) return true;
    const acc = this.#paths.get(shownPath || "(record)");
    if (!acc || acc.overflow || acc.values.size > CATEGORY_MAX) return false;
    const sessions = acc.values.get(value);
    if (!sessions || !tokenCandidate(value, this.#id)) return false;
    if (this.#pathWords.has(value.toLowerCase())) return false;
    return sessions.size >= (acc.rows ? TOKEN_MIN_ROWS : TOKEN_MIN_SESSIONS);
  }

  /** Every key path's figures, most common first. */
  stats(): KeyPathStats[] {
    const out: KeyPathStats[] = [];
    for (const [path, acc] of this.#paths) {
      const tokens = [...acc.values]
        .filter(([v]) => !v.startsWith("\u0000") && this.tokenKept(path, v))
        .map(([value, s]) => ({ value, sessions: s.size }))
        .sort((a, b) =>
          b.sessions - a.sessions || (a.value < b.value ? -1 : 1)
        );
      out.push({
        path,
        count: acc.count,
        sessions: acc.sessions.size,
        types: Object.fromEntries(acc.types),
        ...(acc.shapes.size > 0
          ? { shapes: Object.fromEntries(acc.shapes) }
          : {}),
        ...(acc.lengths.size > 0
          ? { lengths: Object.fromEntries(acc.lengths) }
          : {}),
        ...(acc.min <= acc.max ? { min: acc.min, max: acc.max } : {}),
        ...(tokens.length > 0 ? { tokens } : {}),
      });
    }
    return out.sort((a, b) =>
      b.count - a.count || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0)
    );
  }

  /** How many sessions the records span. */
  get sessions(): number {
    return new Set(this.#records.map((r) => r.session)).size;
  }

  /**
   * A record's type: the kept tokens of its `type`, `kind`, `role` or
   * `event` fields, at its top level and one object down, joined with `/`.
   */
  recordType(r: ProbeRecord): string {
    const parts: string[] = [];
    const look = (raw: string, shown: string, v: Json, depth: number) => {
      if (v === null || typeof v !== "object" || Array.isArray(v)) return;
      for (const [k, x] of Object.entries(v)) {
        if (TYPE_KEYS.has(k) && typeof x === "string") {
          const at = join(shown, this.keyShown(raw, k));
          if (this.tokenKept(at, x) && parts.at(-1) !== x) parts.push(x);
        }
      }
      if (depth > 0) return;
      for (const [k, x] of Object.entries(v)) {
        if (x !== null && typeof x === "object" && !Array.isArray(x)) {
          look(join(raw, k), join(shown, this.keyShown(raw, k)), x, depth + 1);
        }
      }
    };
    look(r.base, r.base, r.value, 0);
    const base = r.base === "" ? "" : `${r.base}: `;
    return `${base}${parts.length > 0 ? parts.join("/") : "(untyped)"}`;
  }

  /**
   * A record as a sample shows it: kept keys and tokens whole, every other
   * key as its shape, every other string redacted and cut, arrays and
   * objects bounded.
   */
  sample(r: ProbeRecord): Json {
    return this.#sampleValue(r.base, r.base, r.value, 0);
  }

  #sampleValue(raw: string, shown: string, v: Json, depth: number): Json {
    if (typeof v === "string") {
      return this.tokenKept(shown || "(record)", v)
        ? v
        : sampleValue(v, this.#id);
    }
    if (v === null || typeof v !== "object") return v;
    if (depth >= SAMPLE_DEPTH) return "<…>";
    if (Array.isArray(v)) {
      const out: Json[] = v.slice(0, SAMPLE_ITEMS).map((x) =>
        this.#sampleValue(`${raw}[]`, `${shown}[]`, x, depth + 1)
      );
      if (v.length > SAMPLE_ITEMS) {
        out.push(`<… ${v.length - SAMPLE_ITEMS} more>`);
      }
      return out;
    }
    // No prototype, so a key named __proto__ or constructor is a plain field.
    const out: { [key: string]: Json } = Object.create(null);
    const entries = Object.entries(v);
    let n = 0;
    for (const [k, x] of entries.slice(0, SAMPLE_KEYS)) {
      let key = this.keyShown(raw, k);
      // Keys shown as shapes can collide: keep each one.
      if (Object.hasOwn(out, key)) key = `${key}#${++n}`;
      out[key] = this.#sampleValue(
        join(raw, k),
        join(shown, this.keyShown(raw, k)),
        x,
        depth + 1,
      );
    }
    if (entries.length > SAMPLE_KEYS) {
      out["<more>"] = `<… ${entries.length - SAMPLE_KEYS} more keys>`;
    }
    return out;
  }
}

/** A key that names a version, and only that: `version`, `clientVersion`, `schema_version`. */
const VERSION_KEY =
  /^(?:(?:schema|client|app|cli|agent|format|protocol|sdk|model|api|server|extension)[_-]?)?version$/i;

/** A version number: `1.48.2`, `v0.0.17`, `2.1.0-beta.3`. */
export const VERSION_VALUE =
  /^v?\d+(?:\.\d+){1,3}(?:[-+][0-9A-Za-z.-]{1,20})?$/;

/** Whether a shown path's last key names a version (not `conversation_id`). */
export function isVersionPath(path: string): boolean {
  const last = path.split(".").at(-1) ?? "";
  return VERSION_KEY.test(last.replace(/(?:\[\])+$/, ""));
}

const TYPE_KEYS = new Set([
  "type",
  "kind",
  "role",
  "event",
  "event_type",
  "eventType",
  "record_type",
]);
const SAMPLE_DEPTH = 8;
const SAMPLE_ITEMS = 3;
const SAMPLE_KEYS = 40;

function join(parent: string, key: string): string {
  return parent === "" ? key : `${parent}.${key}`;
}
