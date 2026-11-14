/**
 * Reads records out of an agent's files for the probe: JSONL lines, JSON
 * documents (with their arrays of objects split out as records) and SQLite
 * rows, all bounded. Nothing read here leaves the probe except through
 * `Structure`'s stats and samples.
 *
 * @module
 */

import { DatabaseSync } from "node:sqlite";
import { transcriptLines } from "../sessions/lines.ts";
import type { Json, ProbeRecord } from "./structure.ts";
import { type Identity, isIdentifierKey, lengthBucket } from "./shape.ts";

/** The most of one file read for records. */
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
/** The most records one file gives. */
export const MAX_RECORDS_PER_FILE = 2000;
/** The most rows read per SQLite table. */
export const MAX_ROWS_PER_TABLE = 2000;
const MAX_TABLES = 50;
/** The largest cell read; a larger one is known only by its size. */
export const MAX_CELL_BYTES = 256 * 1024;

function nameOk(name: string, id: Identity): boolean {
  const lower = name.toLowerCase();
  return isIdentifierKey(name) &&
    !id.names.some((n) => n.length >= 2 && lower.includes(n.toLowerCase()));
}

/** Records of a JSONL file: one per line, up to the caps; bad lines are counted. */
export function readJsonl(
  path: string,
  session: string,
): { records: ProbeRecord[]; badLines: number; cut: boolean } {
  const records: ProbeRecord[] = [];
  let badLines = 0;
  let bytes = 0;
  let cut = false;
  const lines = transcriptLines(path, { maxLineBytes: MAX_FILE_BYTES });
  try {
    for (const line of lines) {
      bytes += line.length + 1;
      if (bytes > MAX_FILE_BYTES || records.length >= MAX_RECORDS_PER_FILE) {
        cut = true;
        break;
      }
      if (line.trim() === "") continue;
      try {
        records.push({
          session,
          order: records.length,
          base: "",
          value: JSON.parse(line) as Json,
        });
      } catch {
        badLines++;
      }
    }
  } finally {
    // Closes the file when the loop stopped early.
    lines.return(undefined);
  }
  return { records, badLines, cut };
}

/**
 * Records of a JSON document: the document, with each top-level array of
 * objects split out as one record per element (`messages[]`) and left empty
 * in the document so nothing counts twice. A top-level array gives one
 * record per element.
 */
export function jsonRecords(
  doc: Json,
  session: string,
  id: Identity,
): ProbeRecord[] {
  const records: ProbeRecord[] = [];
  const push = (base: string, value: Json) => {
    if (records.length < MAX_RECORDS_PER_FILE) {
      records.push({ session, order: records.length, base, value });
    }
  };
  if (Array.isArray(doc)) {
    for (const x of doc) push("", x);
    return records;
  }
  if (doc === null || typeof doc !== "object") {
    push("", doc);
    return records;
  }
  const top: { [key: string]: Json } = {};
  const split: [string, Json[]][] = [];
  for (const [k, v] of Object.entries(doc)) {
    if (
      Array.isArray(v) && nameOk(k, id) &&
      v.some((x) => x !== null && typeof x === "object" && !Array.isArray(x))
    ) {
      top[k] = [];
      split.push([k, v]);
    } else top[k] = v;
  }
  push("", top);
  for (const [k, items] of split) for (const x of items) push(`${k}[]`, x);
  return records;
}

/** Records of a JSON file, or none when it is too large or not JSON. */
export async function readJson(
  path: string,
  size: number,
  session: string,
  id: Identity,
): Promise<{ records: ProbeRecord[]; error?: string }> {
  if (size > MAX_FILE_BYTES) return { records: [], error: "too large to read" };
  const text = await Deno.readTextFile(path);
  try {
    return { records: jsonRecords(JSON.parse(text) as Json, session, id) };
  } catch {
    return { records: [], error: "not valid JSON" };
  }
}

/** One SQLite table as the report shows it. */
export interface SqliteTable {
  readonly name: string;
  readonly rows: number;
  readonly columns: readonly { name: string; type: string }[];
}

const SESSION_COLUMN =
  /^(?:session|thread|conversation|chat|trajectory)(?:_?id)?$/i;

function cellValue(v: unknown): Json {
  if (v === null || v === undefined) return null;
  if (typeof v === "bigint") return Number(v);
  if (typeof v === "number" || typeof v === "boolean") return v;
  if (v instanceof Uint8Array) {
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(v);
      const t = text.trimStart();
      if (t.startsWith("{") || t.startsWith("[")) {
        return JSON.parse(text) as Json;
      }
    } catch {
      // Not JSON text: only its size.
    }
    return `<blob:${lengthBucket(v.length)}>`;
  }
  if (typeof v === "string") {
    const t = v.trimStart();
    if (
      (t.startsWith("{") || t.startsWith("[")) && v.length <= MAX_FILE_BYTES
    ) {
      try {
        return JSON.parse(v) as Json;
      } catch {
        return v;
      }
    }
    return v;
  }
  return String(v);
}

function quoteIdent(name: string): string {
  return `"${name.replaceAll('"', '""')}"`;
}

/**
 * A SQLite database's tables, columns and declared types, and up to
 * {@link MAX_ROWS_PER_TABLE} rows of each as records. It is opened read-only;
 * a table's session is the value of a column named like a session, thread
 * or conversation id, else the row itself.
 */
export function readSqlite(
  path: string,
  fileSession: string,
  id: Identity,
): { tables: SqliteTable[]; records: ProbeRecord[]; error?: string } {
  let db: DatabaseSync;
  try {
    db = new DatabaseSync(path, { readOnly: true });
  } catch {
    return {
      tables: [],
      records: [],
      error: "could not be opened (locked or not a database)",
    };
  }
  const tables: SqliteTable[] = [];
  const records: ProbeRecord[] = [];
  let budget = MAX_FILE_BYTES;
  let cut = false;
  try {
    const names = db.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
    ).all().map((r) => String((r as { name: unknown }).name)).slice(
      0,
      MAX_TABLES,
    );
    names.forEach((table, t) => {
      const shown = nameOk(table, id) ? table : `<table ${t + 1}>`;
      const info = db.prepare(`PRAGMA table_info(${quoteIdent(table)})`).all()
        .map((r) => r as { name: unknown; type: unknown });
      const columns = info.map((c, i) => ({
        raw: String(c.name),
        name: nameOk(String(c.name), id) ? String(c.name) : `<column ${i + 1}>`,
        type: /^[A-Za-z ()0-9,]{0,40}$/.test(String(c.type ?? ""))
          ? String(c.type ?? "")
          : "<type>",
      }));
      const count = Number(
        (db.prepare(`SELECT count(*) AS n FROM ${quoteIdent(table)}`).get() as {
          n: unknown;
        }).n,
      );
      tables.push({
        name: shown,
        rows: count,
        columns: columns.map(({ name, type }) => ({ name, type })),
      });
      const sessionColumn = columns.find((c) => SESSION_COLUMN.test(c.raw));
      // Each cell is fetched only when it is small, and its length always,
      // so one huge cell is never loaded; rows stop at the file's budget.
      const select = columns.map((c, i) => {
        const q = quoteIdent(c.raw);
        return `length(${q}) AS "l${i}", CASE WHEN length(${q}) <= ${MAX_CELL_BYTES} THEN ${q} END AS "v${i}"`;
      }).join(", ");
      if (select === "") return;
      const stmt = db.prepare(
        `SELECT ${select} FROM ${
          quoteIdent(table)
        } LIMIT ${MAX_ROWS_PER_TABLE}`,
      );
      let i = 0;
      for (const row of stmt.iterate() as Iterable<Record<string, unknown>>) {
        if (budget <= 0) {
          cut = true;
          break;
        }
        const value: { [key: string]: Json } = {};
        let sid: unknown;
        columns.forEach((c, k) => {
          const length = Number(row[`l${k}`] ?? 0);
          const cell = row[`v${k}`];
          budget -= Math.min(length, MAX_CELL_BYTES);
          value[c.name] = length > MAX_CELL_BYTES && cell == null
            ? `<blob:${lengthBucket(length)}>`
            : cellValue(cell);
          if (c === sessionColumn) sid = cell;
        });
        records.push({
          session: sid !== undefined && sid !== null
            ? `${fileSession}\u0000${String(sid)}`
            : `${fileSession}\u0000${table}\u0000${i}`,
          ...(sid === undefined || sid === null ? { rowSession: true } : {}),
          order: i,
          base: shown,
          value,
        });
        i++;
      }
    });
  } catch {
    return { tables, records, error: "could not be read completely" };
  } finally {
    db.close();
  }
  return {
    tables,
    records,
    ...(cut ? { error: "was read only in part (its first 8 MB of rows)" } : {}),
  };
}
