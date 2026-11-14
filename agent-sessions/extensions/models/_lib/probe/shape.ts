/**
 * How the probe reads a string without keeping it: its shape (a timestamp, a
 * uuid, a path, free text …), its length bucket, and, for the few strings a
 * sample shows, a redacted form cut to its first characters. Every string the
 * probe writes from another agent's files goes through this module.
 *
 * @module
 */

import { highEntropy, redactProse } from "../redact.ts";

/** Free text is cut to this many characters, then its length is noted. */
export const PROBE_CUT = 60;

/** The longest string kept verbatim as a short token. */
export const TOKEN_MAX = 32;

/** The longest key kept verbatim. */
export const KEY_MAX = 41;

/** What a string looks like. */
export type StringShape =
  | "empty"
  | "timestamp"
  | "date"
  | "uuid"
  | "hex"
  | "number"
  | "email"
  | "url"
  | "path"
  | "id"
  | "token"
  | "blob"
  | "text";

const ISO_TIME =
  /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,9})?)?(?:Z|[+-]\d{2}:?\d{2})?$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HEX = /^(?:0x)?[0-9a-f]{8,}$/i;
const NUMERIC = /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i;
const EMAIL = /^[\w.+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const URL_START = /^[a-z][a-z0-9+.-]*:\/\//i;
const WINDOWS_PATH = /^[A-Za-z]:[\\/]/;
/** How a binary SQLite cell stands in: only its size bucket. */
const BLOB_MARK = /^<blob:[0-9K>-]{1,8}>$/;
const TOKEN_CHARS = /^[A-Za-z0-9_.:/@+-]+$/;

/** Whether a string reads as a filesystem path. */
export function isPathLike(s: string): boolean {
  // A string with whitespace is text (a command line, a sentence), even when
  // it starts with a path; the text rules shape the paths inside it.
  if (/\s/.test(s)) return false;
  return s.startsWith("/") || s.startsWith("~/") || s === "~" ||
    s.startsWith("./") || s.startsWith("../") || WINDOWS_PATH.test(s) ||
    s.startsWith("\\\\");
}

/** The shape of one string value. */
export function shapeOf(s: string): StringShape {
  if (s.length === 0) return "empty";
  if (BLOB_MARK.test(s)) return "blob";
  if (ISO_TIME.test(s)) return "timestamp";
  if (ISO_DATE.test(s)) return "date";
  if (UUID.test(s)) return "uuid";
  if (NUMERIC.test(s) && s.length <= 24) return "number";
  if (HEX.test(s)) return "hex";
  if (EMAIL.test(s)) return "email";
  if (URL_START.test(s) && !/\s/.test(s)) return "url";
  if (isPathLike(s)) return "path";
  if (!/\s/.test(s) && TOKEN_CHARS.test(s)) {
    if (s.length > TOKEN_MAX || highEntropy(s) || /\d{5,}/.test(s)) {
      return "id";
    }
    return "token";
  }
  return "text";
}

/** A length bucket, so a string's size is known but not its exact length. */
export function lengthBucket(n: number): string {
  if (n === 0) return "0";
  if (n <= 8) return "1-8";
  if (n <= 32) return "9-32";
  if (n <= 128) return "33-128";
  if (n <= 1024) return "129-1K";
  if (n <= 10240) return "1K-10K";
  return ">10K";
}

/** Names that identify this machine's user: the login and the host. */
export interface Identity {
  readonly home?: string;
  /** Login names and the hostname, masked wherever they appear. */
  readonly names: readonly string[];
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Masks the user's login and host names, case-insensitively, as words. */
export function maskNames(s: string, id: Identity): string {
  let out = s;
  for (const name of id.names) {
    if (name.length < 2) continue;
    out = out.replace(
      new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(name)}(?![A-Za-z0-9])`, "gi"),
      "<user>",
    );
  }
  return out;
}

/**
 * Directory names a path keeps whole: an agent's own folders, which say
 * where history lives and nothing about the user.
 */
export const KEPT_DIRS: ReadonlySet<string> = new Set([
  ".pi",
  "agent",
  "sessions",
  ".local",
  "share",
  "amp",
  "threads",
  ".codeium",
  "windsurf",
  "cascade",
  ".windsurf",
  "transcripts",
  "devin",
  "cli",
  ".config",
  ".cache",
  ".claude",
  "projects",
  ".codex",
  "Library",
  "Application Support",
  "AppData",
  "Roaming",
  "Local",
  "User",
  "globalStorage",
  "workspaceStorage",
]);

/**
 * A path reduced to its shape: home becomes `~`, an agent's own folders stay,
 * every other folder becomes `<dir>` and the file keeps only its extension:
 * `/home/a/src/client/app.ts` → `~/<dir>/<dir>/<file>.ts`.
 */
export function pathShape(path: string, id: Identity): string {
  let p = path.replaceAll("\\", "/");
  let prefix = "";
  const home = id.home?.replaceAll("\\", "/").replace(/\/+$/, "");
  if (home && home.length > 1 && (p === home || p.startsWith(home + "/"))) {
    prefix = "~";
    p = p.slice(home.length);
  } else if (p.startsWith("~")) {
    prefix = "~";
    p = p.slice(1);
  } else if (/^[A-Za-z]:\//.test(p)) {
    prefix = "<drive>:";
    p = p.slice(2);
  } else if (p.startsWith("./") || p.startsWith("../")) {
    prefix = ".";
    p = p.replace(/^(?:\.\.?\/)+/, "/");
  }
  const parts = p.split("/").filter((x) => x !== "");
  const shaped = parts.map((part, i) => {
    if (KEPT_DIRS.has(part)) return part;
    if (i === parts.length - 1) {
      const ext = /\.([A-Za-z0-9]{1,8})$/.exec(part);
      return ext ? `<file>.${ext[1].toLowerCase()}` : "<name>";
    }
    return "<dir>";
  });
  // Three or more folders in a row collapse, so a deep path stays short:
  // `~/<12 dirs>/<file>.java`.
  const collapsed: string[] = [];
  let run = 0;
  const flush = () => {
    if (run >= 3) collapsed.push(`<${run} dirs>`);
    else for (let i = 0; i < run; i++) collapsed.push("<dir>");
    run = 0;
  };
  for (const part of shaped) {
    if (part === "<dir>") run++;
    else {
      flush();
      collapsed.push(part);
    }
  }
  flush();
  const out = `${prefix}/${collapsed.join("/")}`.replace(/^\/\//, "/");
  // Kept agent folders can still make a long path: cut it like text.
  return out.length <= PROBE_CUT ? out : cutText(out, out.length);
}

// Paths and URLs inside free text: each becomes its shape.
const PATH_IN_TEXT =
  /(?:~|(?<![\w.:/])\/|[A-Za-z]:\\|\.\.?\/)[^\s'"`<>()[\]{},;]*[^\s'"`<>()[\]{},;.:]/g;
const URL_IN_TEXT = /\b[a-z][a-z0-9+.-]*:\/\/[^\s'"`<>]+/gi;
// A relative path in text (`packages/api/src/x.ts`, `a/design/y.md` in a
// diff header): its folders are names too.
const REL_PATH_IN_TEXT = /(?<![\w.<>/~-])[\w.-]+(?:\/[\w.-]+)+\/?/g;
// A bare file name in text (`plan.md`, `client_export.csv`): only its
// extension stays.
const FILE_IN_TEXT =
  /(?<![\w<])(?=[\w-]*[A-Za-z])[\w-]+(?:\.[\w-]+)*\.([A-Za-z][A-Za-z0-9]{0,7})(?![\w.])/g;

/** Cuts text to its first characters, noting the whole length. */
export function cutText(text: string, length: number): string {
  if (text.length <= PROBE_CUT) return text;
  let head = text.slice(0, PROBE_CUT);
  const last = head.charCodeAt(head.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) head = head.slice(0, -1);
  return `${head}… (${length} chars)`;
}

/**
 * Free text as a sample shows it: redacted with the extension's prose rules
 * (secrets, tokens, emails, heredoc bodies, home), names masked, every path
 * and URL reduced to its shape, newlines flattened, then cut to
 * {@link PROBE_CUT} characters with its original length noted.
 */
export function sampleText(text: string, id: Identity): string {
  let s = redactProse(text, { cwd: "", ...(id.home ? { home: id.home } : {}) });
  s = s.replace(URL_IN_TEXT, (m) => urlShape(m));
  s = s.replace(PATH_IN_TEXT, (m) => pathShape(m, id));
  s = s.replace(
    REL_PATH_IN_TEXT,
    (m) => pathShape(`./${m.replace(/\/$/, "")}`, id).slice(2),
  );
  s = s.replace(
    FILE_IN_TEXT,
    (_m, ext: string) => `<file>.${ext.toLowerCase()}`,
  );
  s = maskNames(s, id);
  s = s.replace(/\s+/g, " ");
  return cutText(s, text.length);
}

/** A URL reduced to its scheme: `https://<host>/…`. */
export function urlShape(url: string): string {
  const scheme = /^([a-z][a-z0-9+.-]*):\/\//i.exec(url)?.[1] ?? "url";
  return `${scheme.toLowerCase()}://<host>/…`;
}

/** Whether a key is kept whole when it repeats: identifier-shaped, no id. */
export function isIdentifierKey(key: string): boolean {
  if (key.length === 0 || key.length > KEY_MAX) return false;
  if (!/^[A-Za-z_$@][\w.$@-]*$/.test(key)) return false;
  const shape = shapeOf(key);
  return shape === "token";
}

/** A key that is not kept, as its shape: `<uuid>`, `<path>`, `<text:9-32>`. */
export function keyPlaceholder(key: string): string {
  const shape = shapeOf(key);
  if (shape === "text" || shape === "token" || shape === "id") {
    return `<${shape === "text" ? "text" : "key"}:${lengthBucket(key.length)}>`;
  }
  return `<${shape}>`;
}

/**
 * A string value as a sample shows it when it is not a kept token: a
 * timestamp or date whole, an id, path, URL or email as its shape, free text
 * redacted and cut.
 */
export function sampleValue(s: string, id: Identity): string {
  const shape = shapeOf(s);
  switch (shape) {
    case "empty":
      return "";
    case "timestamp":
    case "date":
    case "blob":
      return s;
    case "number":
      // A long digit string may be an account, card or phone number.
      return s.replace(/\D/g, "").length > 10
        ? `<number:${lengthBucket(s.length)}>`
        : s;
    case "uuid":
      return "<uuid>";
    case "hex":
      return `<hex:${s.length}>`;
    case "email":
      return "‹email›";
    case "url":
      return urlShape(s);
    case "path":
      return pathShape(s, id);
    case "id":
      return `<id:${lengthBucket(s.length)}>`;
    case "token":
      // A token not seen often enough to keep: only its length.
      return `<token:${lengthBucket(s.length)}>`;
    case "text":
      return sampleText(s, id);
  }
}
