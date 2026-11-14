/**
 * The probe of one root: walk it, read a bounded spread of its files, and
 * describe what is there (layout, formats, key paths, value shapes, versions
 * and redacted, cut samples) without keeping its content. It reads only: no
 * model, no network.
 *
 * @module
 */

import {
  detectFormat,
  extensionOf,
  layoutPatterns,
  type ProbeFormat,
} from "./layout.ts";
import { readJson, readJsonl, readSqlite, type SqliteTable } from "./read.ts";
import type { AgentSessionsProbe } from "./schema.ts";
import { type Identity, TOKEN_MAX } from "./shape.ts";
import { isVersionPath, type ProbeRecord, Structure } from "./structure.ts";
import type { ProbeRoot } from "./roots.ts";
import { type WalkedFile, walkRoot } from "./walk.ts";

/** The most files read for records per root, spread over time. */
export const MAX_FILES_READ = 60;
/** The most bytes read for records per root. */
export const MAX_BYTES_READ = 64 * 1024 * 1024;
/** Files whose format is read per layout pattern; the rest follow them. */
const FORMAT_PER_PATTERN = 20;
const SAMPLES_PER_TYPE = 3;
const TURN_MAX = 8;
const PATTERNS_SHOWN = 40;
const EXTENSIONS_SHOWN = 20;

/** What the probe needs besides the root. */
export interface ProbeSettings {
  readonly identity: Identity;
  readonly probeVersion: string;
  readonly now: Date;
}

const PARSEABLE: ReadonlySet<ProbeFormat> = new Set([
  "jsonl",
  "json",
  "sqlite",
]);

/** Picks up to `n` items spread evenly across a sorted list. */
function spread<T>(items: readonly T[], n: number): T[] {
  if (items.length <= n) return [...items];
  const out: T[] = [];
  for (let i = 0; i < n; i++) {
    out.push(items[Math.floor((i * (items.length - 1)) / (n - 1))]);
  }
  return [...new Set(out)];
}

function iso(ms: number): string | undefined {
  return ms > 0 && Number.isFinite(ms) ? new Date(ms).toISOString() : undefined;
}

/** Probes one root that exists. */
export async function probeRoot(
  root: ProbeRoot,
  settings: ProbeSettings,
): Promise<AgentSessionsProbe> {
  const id = settings.identity;
  const walk = await walkRoot(root.path);
  const notes: string[] = [];
  if (walk.truncated) {
    notes.push(
      `The walk stopped after ${walk.files.length} files; layout figures cover those.`,
    );
  }
  const patterns = layoutPatterns(walk.files, id);

  // Formats: read a few files per pattern; the others in it follow them.
  const byPattern = new Map<string, WalkedFile[]>();
  for (const f of walk.files) {
    const p = patterns.get(f.rel)!;
    const list = byPattern.get(p) ?? [];
    list.push(f);
    byPattern.set(p, list);
  }
  const formatOf = new Map<string, ProbeFormat>();
  for (const files of byPattern.values()) {
    const checked = spread(files, FORMAT_PER_PATTERN);
    const seen = new Map<ProbeFormat, number>();
    for (const f of checked) {
      const format = await detectFormat(f.path);
      formatOf.set(f.rel, format);
      seen.set(format, (seen.get(format) ?? 0) + 1);
    }
    const common = [...seen].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "binary";
    for (const f of files) {
      if (!formatOf.has(f.rel)) formatOf.set(f.rel, common);
    }
  }

  // Records from a spread of the parseable files, oldest to newest.
  const parseable = walk.files.filter((f) =>
    PARSEABLE.has(formatOf.get(f.rel)!)
  )
    .sort((a, b) => a.mtimeMs - b.mtimeMs || (a.rel < b.rel ? -1 : 1));
  const records: ProbeRecord[] = [];
  const read = new Map<ProbeFormat, number>();
  const sqlite: AgentSessionsProbe["sqlite"] = [];
  let bytes = 0;
  let unreadable = 0;
  let cutFiles = 0;
  let badLines = 0;
  for (const f of spread(parseable, MAX_FILES_READ)) {
    if (bytes >= MAX_BYTES_READ) break;
    let format = formatOf.get(f.rel)!;
    const session = f.rel;
    try {
      if (format === "jsonl") {
        const r = readJsonl(f.path, session);
        records.push(...r.records);
        badLines += r.badLines;
        if (r.cut) cutFiles++;
      } else if (format === "json") {
        const r = await readJson(f.path, f.size, session, id);
        if (r.error === "not valid JSON") {
          // A JSONL file whose first line is longer than the format check read.
          const lines = readJsonl(f.path, session);
          if (lines.records.length > 0) {
            records.push(...lines.records);
            badLines += lines.badLines;
            if (lines.cut) cutFiles++;
            format = "jsonl";
            formatOf.set(f.rel, "jsonl");
          } else unreadable++;
        } else if (r.error === "too large to read") {
          // A large JSONL file whose first line ran past the format check.
          const lines = readJsonl(f.path, session);
          if (lines.records.length > 0) {
            records.push(...lines.records);
            badLines += lines.badLines;
            if (lines.cut) cutFiles++;
            format = "jsonl";
            formatOf.set(f.rel, "jsonl");
          } else unreadable++;
        } else if (r.error) unreadable++;
        else records.push(...r.records);
      } else {
        const r = readSqlite(f.path, session, id);
        if (r.error) notes.push(`A SQLite file ${r.error}.`);
        records.push(...r.records);
        if (r.tables.length > 0) {
          sqlite.push({
            file: patterns.get(f.rel)!,
            tables: r.tables.map((t: SqliteTable) => ({
              ...t,
              columns: [...t.columns],
            })),
          });
        }
      }
      read.set(format, (read.get(format) ?? 0) + 1);
      bytes += Math.min(f.size, 8 * 1024 * 1024);
    } catch {
      unreadable++;
    }
  }
  if (unreadable > 0) notes.push(`${unreadable} files could not be read.`);
  if (cutFiles > 0) {
    notes.push(
      `${cutFiles} files were read only in part (their first records).`,
    );
  }
  if (badLines > 0) {
    notes.push(`${badLines} lines were not JSON and were skipped.`);
  }
  if (parseable.length > MAX_FILES_READ) {
    notes.push(
      `Records come from ${
        Math.min(parseable.length, MAX_FILES_READ)
      } of ${parseable.length} readable files, spread from oldest to newest.`,
    );
  }

  const formats = new Map<ProbeFormat, number>();
  for (const f of walk.files) {
    const format = formatOf.get(f.rel)!;
    formats.set(format, (formats.get(format) ?? 0) + 1);
  }
  const binaryOnly = walk.files.length > 0 &&
    [...formats.keys()].every((f) => f === "binary" || f === "empty");
  if (binaryOnly) {
    notes.push(
      "Every file is binary (or encrypted): only layout and size can be read. Samples need the format first.",
    );
  }

  // The root's own folder and file names: a token equal to one is a name.
  const layoutWords = new Set<string>();
  for (const f of walk.files) {
    for (const seg of f.rel.split("/")) {
      layoutWords.add(seg);
      layoutWords.add(seg.replace(/\.[A-Za-z0-9]{1,8}$/, ""));
    }
  }
  const structure = new Structure(records, id, layoutWords);
  const stats = structure.stats();
  const sessionLabel = sessionLabels(records);
  const typed = records.map((r) => ({ r, type: structure.recordType(r) }));

  const samples: AgentSessionsProbe["samples"] = [];
  const byType = new Map<string, ProbeRecord[]>();
  for (const { r, type } of typed) {
    const list = byType.get(type) ?? [];
    list.push(r);
    byType.set(type, list);
  }
  for (
    const [type, list] of [...byType].sort((a, b) => b[1].length - a[1].length)
  ) {
    const picked: ProbeRecord[] = [];
    const sessions = new Set<string>();
    for (const r of list) {
      if (picked.length >= SAMPLES_PER_TYPE) break;
      if (sessions.has(r.session)) continue;
      sessions.add(r.session);
      picked.push(r);
    }
    for (const r of picked) {
      samples.push({
        type,
        session: sessionLabel.get(r.session)!,
        record: structure.sample(r),
      });
    }
  }

  const turnRecords = findTurn(typed);
  const files = walk.files;
  const total = files.reduce((n, f) => n + f.size, 0);
  const first = files.reduce((m, f) => Math.min(m, f.mtimeMs), Infinity);
  const last = files.reduce((m, f) => Math.max(m, f.mtimeMs), 0);
  const extensions = new Map<string, number>();
  for (const f of files) {
    const e = extensionOf(f.rel.split("/").at(-1) ?? "") || "(none)";
    extensions.set(e, (extensions.get(e) ?? 0) + 1);
  }
  return {
    schemaVersion: 1,
    generatedAt: settings.now.toISOString(),
    probeVersion: settings.probeVersion,
    agent: root.agent,
    label: root.label,
    root: root.display,
    note: root.note,
    layout: {
      files: files.length,
      totalBytes: total,
      ...(iso(first) ? { firstModified: iso(first)! } : {}),
      ...(iso(last) ? { lastModified: iso(last)! } : {}),
      truncated: walk.truncated,
      extensions: [...extensions].sort((a, b) => b[1] - a[1]).slice(
        0,
        EXTENSIONS_SHOWN,
      ).map((
        [extension, n],
      ) => ({ extension, files: n })),
      patterns: [...byPattern].map(([pattern, list]) => ({
        pattern,
        files: list.length,
        bytes: list.reduce((n, f) => n + f.size, 0),
      })).sort((a, b) => b.files - a.files || (a.pattern < b.pattern ? -1 : 1))
        .slice(0, PATTERNS_SHOWN),
    },
    formats: [...formats].sort((a, b) => b[1] - a[1]).map(([format, n]) => ({
      format,
      files: n,
      read: read.get(format) ?? 0,
    })),
    versions: stats.filter((s) => isVersionPath(s.path)).map((s) => ({
      path: s.path,
      values: s.tokens?.map((t) => t.value) ??
        (s.min !== undefined
          ? [s.min === s.max ? `${s.min}` : `${s.min}–${s.max}`]
          : []),
    })).map((v) => ({
      ...v,
      // A range of large numbers is not a version anyone needs whole.
      values: v.values.filter((x) => x.length <= TOKEN_MAX),
    })).filter((v) => v.values.length > 0),
    keyPaths: stats,
    sqlite,
    samples,
    ...(turnRecords
      ? {
        turn: turnRecords.map(({ r, type }) => ({
          type,
          record: structure.sample(r),
        })),
      }
      : {}),
    notes,
    dropped: { samples: 0, keyPaths: 0, turn: false },
  };
}

/** Sessions as `s1`, `s2` … in the order first read, never their names. */
function sessionLabels(records: readonly ProbeRecord[]): Map<string, string> {
  const out = new Map<string, string>();
  for (const r of records) {
    if (!out.has(r.session)) out.set(r.session, `s${out.size + 1}`);
  }
  return out;
}

/**
 * One whole turn in file order: from a user record, through a tool call and
 * its result, to the reply after them. Types are read loosely (`user`,
 * `tool`, `assistant`), since each agent names them its own way.
 */
export function findTurn(
  typed: readonly { r: ProbeRecord; type: string }[],
): { r: ProbeRecord; type: string }[] | undefined {
  const bySession = new Map<string, { r: ProbeRecord; type: string }[]>();
  for (const t of typed) {
    if (t.r.rowSession) continue;
    const list = bySession.get(t.r.session) ?? [];
    list.push(t);
    bySession.set(t.r.session, list);
  }
  for (const list of bySession.values()) {
    list.sort((a, b) => a.r.order - b.r.order);
    for (let i = 0; i < list.length; i++) {
      if (!/user/i.test(list[i].type)) continue;
      const turn = [list[i]];
      let tool = false;
      for (let j = i + 1; j < list.length && turn.length < TURN_MAX; j++) {
        const type = list[j].type;
        if (/user/i.test(type) && !/tool/i.test(type) && !tool) break;
        turn.push(list[j]);
        if (/tool/i.test(type)) tool = true;
        else if (tool && /assistant|reply|model|agent/i.test(type)) return turn;
      }
    }
  }
  // Agents that file tool results as user records: from a user record to the
  // second reply after it.
  for (const list of bySession.values()) {
    const start = list.findIndex((t) => /user/i.test(t.type));
    if (start === -1) continue;
    const turn = [list[start]];
    let replies = 0;
    for (let j = start + 1; j < list.length && turn.length < TURN_MAX; j++) {
      turn.push(list[j]);
      if (
        /assistant|reply|model|agent/i.test(list[j].type) && ++replies === 2
      ) {
        return turn;
      }
    }
  }
  return undefined;
}
