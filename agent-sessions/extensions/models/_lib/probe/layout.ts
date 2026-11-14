/**
 * A root's layout without its names: each file's path becomes a pattern with
 * ids, dates and timestamps replaced (`<uuid>/chats/<date>.jsonl`), folders
 * named for a working directory become `<cwd>`, and any other name that does
 * not repeat as structure becomes `<name>`. Also each file's format, read
 * from its content rather than its extension.
 *
 * @module
 */

import type { WalkedFile } from "./walk.ts";
import { type Identity, KEPT_DIRS } from "./shape.ts";

/** A file's format, as the probe reads it. */
export type ProbeFormat =
  | "jsonl"
  | "json"
  | "sqlite"
  | "markdown"
  | "text"
  | "binary"
  | "empty";

const SUBSTITUTIONS: ReadonlyArray<[RegExp, string]> = [
  [
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
    "<uuid>",
  ],
  [
    /\d{4}-\d{2}-\d{2}[T_ ]\d{2}[-:]\d{2}(?:[-:]\d{2})?(?:[-.]\d{1,9})?Z?/g,
    "<timestamp>",
  ],
  [/\d{4}-\d{2}-\d{2}/g, "<date>"],
  [/(?<![A-Za-z])[0-9a-f]{12,}(?![A-Za-z])/gi, "<hex>"],
  [/\d{4,}/g, "<n>"],
];

function substitute(segment: string): string {
  let s = segment;
  for (const [re, to] of SUBSTITUTIONS) s = s.replace(re, to);
  return s;
}

/** A file name's extension, `.jsonl`, or "" when it has none. */
export function extensionOf(name: string): string {
  const m = /\.([A-Za-z0-9]{1,8})$/.exec(name);
  return m ? `.${m[1].toLowerCase()}` : "";
}

const STRUCTURE_MIN_FILES = 3;

/**
 * A segment's words replaced by `<name>`: each run of three or more letters
 * or digits outside a placeholder and before the extension. `T-<uuid>.json`
 * keeps `T`; `acme-merger-<date>.jsonl` becomes `<name>-<date>.jsonl`.
 */
function nameWords(seg: string): string {
  const ext = extensionOf(seg);
  const body = ext ? seg.slice(0, -ext.length) : seg;
  const shaped = body.split(/(<[^>]*>)/).map((part) =>
    part.startsWith("<") ? part : part.replace(
      /[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*/g,
      (run) => run.split(/[-_]/).some((w) => w.length >= 3) ? "<name>" : run,
    )
  ).join("");
  return shaped + ext;
}

function hasWord(seg: string): boolean {
  return seg.replace(/<[^>]*>/g, " ").replace(/\.[A-Za-z0-9]{1,8}$/, "")
    .split(/[^A-Za-z0-9]+/).some((w) => w.length >= 3);
}
const STRUCTURE_MAX_VALUES = 5;

function hasName(segment: string, id: Identity): boolean {
  const lower = segment.toLowerCase();
  return id.names.some((n) => n.length >= 2 && lower.includes(n.toLowerCase()));
}

/**
 * Every file's path as a pattern. A segment, once ids, dates and numbers are
 * replaced, stays only when it is structure: it holds a placeholder, is an
 * agent's own folder name, or repeats under 3 or more distinct parents; at
 * least 3 files share it; its depth has at most 5 such values; it names neither the user nor the host,
 * and it does not start with `-` (a working directory encoded as a name).
 */
export function layoutPatterns(
  files: readonly WalkedFile[],
  id: Identity,
): Map<string, string> {
  const raw = files.map((f) => f.rel.split("/"));
  const split = raw.map((parts) => parts.map(substitute));
  const counts = new Map<string, number>();
  const values = new Map<number, Set<string>>();
  // The distinct real folders each segment appears under: a name repeated
  // under several parents is structure (`<uuid>/chats`); a name under one
  // parent is that parent's own folder (`projects/acme-client`).
  const parents = new Map<string, Set<string>>();
  split.forEach((parts, i) => {
    parts.forEach((seg, depth) => {
      const key = `${depth}\u0000${seg}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
      const set = values.get(depth) ?? new Set();
      set.add(seg);
      values.set(depth, set);
      const under = parents.get(key) ?? new Set();
      under.add(raw[i].slice(0, depth).join("/"));
      parents.set(key, under);
    });
  });
  const out = new Map<string, string>();
  files.forEach((f, i) => {
    const parts = split[i];
    const shaped = parts.map((seg, depth) => {
      const last = depth === parts.length - 1;
      const key = `${depth}\u0000${seg}`;
      // A placeholder or an agent's own folder name carries no user name;
      // any other segment must repeat under at least 3 distinct parents.
      const repeated = (parents.get(key)?.size ?? 0) >= STRUCTURE_MIN_FILES;
      const shared = KEPT_DIRS.has(seg) || repeated ||
        (seg.includes("<") && !hasWord(seg));
      const structural = shared &&
        (counts.get(key) ?? 0) >= STRUCTURE_MIN_FILES &&
        (values.get(depth)?.size ?? 0) <= STRUCTURE_MAX_VALUES &&
        !hasName(seg, id) && !seg.startsWith("-") && seg.length <= 60 &&
        /^[\w.<> -]+$/.test(seg);
      if (structural) return seg;
      // A name glued to a placeholder (`acme-merger-<date>.jsonl`) keeps the
      // placeholder and loses the name.
      if (seg.includes("<") && !seg.startsWith("-")) {
        const shaped = nameWords(seg);
        if (/^[\w.<> -]+$/.test(shaped)) return shaped;
      }
      if (seg.startsWith("-")) {
        return last ? `<cwd>${extensionOf(seg)}` : "<cwd>";
      }
      return last ? `<name>${extensionOf(seg)}` : "<name>";
    });
    out.set(f.rel, shaped.join("/"));
  });
  return out;
}

const SQLITE_MAGIC = "SQLite format 3\u0000";

/** Reads a file's first bytes to tell its format. */
export async function detectFormat(path: string): Promise<ProbeFormat> {
  let file: Deno.FsFile;
  try {
    file = await Deno.open(path, { read: true });
  } catch {
    return "binary";
  }
  try {
    const buf = new Uint8Array(64 * 1024);
    const n = (await file.read(buf)) ?? 0;
    return formatOf(buf.subarray(0, n), path);
  } finally {
    file.close();
  }
}

/** The format of a file's head. */
export function formatOf(head: Uint8Array, name: string): ProbeFormat {
  if (head.length === 0) return "empty";
  if (
    head.length >= 16 &&
    new TextDecoder().decode(head.subarray(0, 16)) === SQLITE_MAGIC
  ) {
    return "sqlite";
  }
  if (head.includes(0)) return "binary";
  let text: string;
  try {
    // A cut multi-byte character at the end of the head is not binary.
    text = new TextDecoder("utf-8", { fatal: true }).decode(
      head.subarray(0, Math.max(0, head.length - 4)),
    );
  } catch {
    return "binary";
  }
  const control = [...text.slice(0, 4096)].filter((c) => {
    const code = c.charCodeAt(0);
    return code < 32 && c !== "\n" && c !== "\r" && c !== "\t";
  }).length;
  if (control > 8) return "binary";
  const trimmed = text.trimStart();
  const ext = extensionOf(name);
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    const lines = trimmed.split("\n").filter((l) => l.trim() !== "");
    if (ext === ".jsonl" || ext === ".ndjson") return "jsonl";
    if (lines.length > 1) {
      try {
        JSON.parse(lines[0]);
        return "jsonl";
      } catch {
        return "json";
      }
    }
    return "json";
  }
  if (ext === ".md" || ext === ".markdown") return "markdown";
  return "text";
}
