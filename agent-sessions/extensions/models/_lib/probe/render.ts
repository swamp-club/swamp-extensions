/**
 * The probe's shareable Markdown, capped at about 100 KB (samples are dropped
 * before structure), and the last check before anything is written: no
 * string in the report is longer than a cut sample or a kept name.
 *
 * @module
 */

import type { AgentSessionsProbe } from "./schema.ts";
import { KEY_MAX, PROBE_CUT, TOKEN_MAX } from "./shape.ts";

/** The Markdown's cap, in bytes. */
export const PROBE_MARKDOWN_CAP = 100 * 1024;

function bytes(s: string): number {
  return new TextEncoder().encode(s).length;
}

function size(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 ** 3) return `${(n / 1024 ** 2).toFixed(1)} MB`;
  return `${(n / 1024 ** 3).toFixed(2)} GB`;
}

function counts(c: Record<string, number> | undefined): string {
  if (!c) return "";
  return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) =>
    `${k} ${n}`
  ).join(", ");
}

function cell(s: string): string {
  return s.replaceAll("|", "\\|").replaceAll("\n", " ");
}

/** The report as Markdown, whole; {@link capProbe} keeps it under the cap. */
export function renderProbe(p: AgentSessionsProbe): string {
  const out: string[] = [];
  out.push(`# Agent history probe: ${p.label}`);
  out.push("");
  out.push(
    `Probe ${p.probeVersion}, ${p.generatedAt}. Root: \`${p.root}\`. ${p.note}`,
  );
  out.push("");
  out.push(
    "This file describes where and how this agent keeps its history, not what it says: paths, ids and names are replaced by their shape, secrets and emails are masked, and free text is cut to its first 60 characters with its length. Read it all before sharing it. Share it privately and directly with the swamp team; don't attach it to a Lab issue or post it in a public thread.",
  );
  out.push("");
  out.push("## Layout");
  out.push("");
  const l = p.layout;
  out.push(
    `${l.files} files, ${size(l.totalBytes)}` +
      (l.firstModified && l.lastModified
        ? `, modified ${l.firstModified.slice(0, 10)} to ${
          l.lastModified.slice(0, 10)
        }`
        : "") +
      (l.truncated ? " (walk cut short)" : "") + ".",
  );
  if (l.extensions.length > 0) {
    out.push("");
    out.push(
      `By extension: ${
        l.extensions.map((e) => `${e.extension} ${e.files}`).join(", ")
      }.`,
    );
  }
  if (l.patterns.length > 0) {
    out.push("");
    out.push("| Pattern | Files | Size |");
    out.push("| --- | --- | --- |");
    for (const x of l.patterns) {
      out.push(`| \`${cell(x.pattern)}\` | ${x.files} | ${size(x.bytes)} |`);
    }
  }
  out.push("");
  out.push("## Format");
  out.push("");
  for (const f of p.formats) {
    out.push(`- ${f.format}: ${f.files} files (${f.read} read for records)`);
  }
  if (p.versions.length > 0) {
    out.push("");
    out.push("## Versions");
    out.push("");
    for (const v of p.versions) {
      out.push(`- \`${cell(v.path)}\`: ${v.values.join(", ")}`);
    }
  }
  for (const db of p.sqlite) {
    out.push("");
    out.push(`## SQLite: \`${db.file}\``);
    for (const t of db.tables) {
      out.push("");
      out.push(
        `- \`${t.name}\` (${t.rows} rows): ${
          t.columns.map((c) => `\`${c.name}\` ${c.type || "(no type)"}`).join(
            ", ",
          )
        }`,
      );
    }
  }
  if (p.keyPaths.length > 0) {
    out.push("");
    out.push("## Key paths");
    out.push("");
    out.push(
      "`*` is a map's keys; `<…>` a key or value shown by its shape. Kept tokens repeat across sessions.",
    );
    out.push("");
    out.push(
      "| Path | Count | Sessions | Types | Strings | Lengths | Range | Kept tokens |",
    );
    out.push("| --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const k of p.keyPaths) {
      out.push(
        `| \`${cell(k.path)}\` | ${k.count} | ${k.sessions} | ${
          cell(counts(k.types))
        } | ${cell(counts(k.shapes))} | ${cell(counts(k.lengths))} | ${
          k.min !== undefined ? `${k.min} – ${k.max}` : ""
        } | ${
          cell(
            (k.tokens ?? []).map((t) => `\`${t.value}\` (${t.sessions})`).join(
              ", ",
            ),
          )
        } |`,
      );
    }
  }
  if (p.samples.length > 0) {
    out.push("");
    out.push("## Samples");
    out.push("");
    out.push(
      "Up to 3 records per type, from different sessions (`s1`, `s2` … number them; they are not ids).",
    );
    for (const s of p.samples) {
      out.push("");
      out.push(`### ${cell(s.type)} (${s.session})`);
      out.push("");
      out.push("```json");
      out.push(JSON.stringify(s.record, null, 2));
      out.push("```");
    }
  }
  if (p.turn) {
    out.push("");
    out.push("## One turn, in file order");
    for (const t of p.turn) {
      out.push("");
      out.push(`### ${cell(t.type)}`);
      out.push("");
      out.push("```json");
      out.push(JSON.stringify(t.record, null, 2));
      out.push("```");
    }
  }
  const dropped = p.dropped;
  const notes = [...p.notes];
  if (dropped.turn || dropped.samples > 0 || dropped.keyPaths > 0) {
    notes.push(
      `To stay under ${PROBE_MARKDOWN_CAP / 1024} KB: ${
        [
          dropped.turn ? "the turn" : "",
          dropped.samples > 0 ? `${dropped.samples} samples` : "",
          dropped.keyPaths > 0 ? `${dropped.keyPaths} rarest key paths` : "",
        ].filter((x) => x).join(", ")
      } left out.`,
    );
  }
  if (notes.length > 0) {
    out.push("");
    out.push("## Notes");
    out.push("");
    for (const n of notes) out.push(`- ${n}`);
  }
  out.push("");
  return out.join("\n");
}

/**
 * The report cut to fit the Markdown cap: the turn goes first, then samples
 * from the last, then the rarest key paths. Structure outlasts samples.
 */
export function capProbe(
  p: AgentSessionsProbe,
  cap = PROBE_MARKDOWN_CAP,
): { probe: AgentSessionsProbe; markdown: string } {
  let probe = p;
  let markdown = renderProbe(probe);
  const fits = () => bytes(markdown) <= cap;
  if (!fits() && probe.turn) {
    const { turn: _turn, ...rest } = probe;
    probe = { ...rest, dropped: { ...probe.dropped, turn: true } };
    markdown = renderProbe(probe);
  }
  while (!fits() && probe.samples.length > 0) {
    // Halve what is over, so a large report fits in a few renders.
    const over = bytes(markdown) - cap;
    const share = Math.max(
      1,
      Math.ceil(probe.samples.length * Math.min(1, over / bytes(markdown))),
    );
    const keep = probe.samples.slice(0, probe.samples.length - share);
    probe = {
      ...probe,
      samples: keep,
      dropped: {
        ...probe.dropped,
        samples: probe.dropped.samples + (probe.samples.length - keep.length),
      },
    };
    markdown = renderProbe(probe);
  }
  while (!fits() && probe.keyPaths.length > 0) {
    const over = bytes(markdown) - cap;
    const share = Math.max(
      1,
      Math.ceil(probe.keyPaths.length * Math.min(1, over / bytes(markdown))),
    );
    const keep = probe.keyPaths.slice(0, probe.keyPaths.length - share);
    probe = {
      ...probe,
      keyPaths: keep,
      dropped: {
        ...probe.dropped,
        keyPaths: probe.dropped.keyPaths +
          (probe.keyPaths.length - keep.length),
      },
    };
    markdown = renderProbe(probe);
  }
  // Then the extension list, the SQLite schema and the layout patterns,
  // last first, so the cap holds whatever the root looks like. Room is kept
  // for the note that says so.
  const NOTE_ROOM = 200;
  const fitsWithNote = () => bytes(markdown) <= cap - NOTE_ROOM;
  let tables = 0;
  while (!fitsWithNote() && probe.sqlite.length > 0) {
    const sqlite = probe.sqlite.map((db) => ({
      ...db,
      tables: [...db.tables],
    }));
    const last = sqlite[sqlite.length - 1];
    last.tables.pop();
    if (last.tables.length === 0) sqlite.pop();
    tables++;
    probe = { ...probe, sqlite };
    markdown = renderProbe(probe);
  }
  while (!fitsWithNote() && probe.layout.extensions.length > 0) {
    probe = {
      ...probe,
      layout: { ...probe.layout, extensions: [] },
    };
    markdown = renderProbe(probe);
  }
  let patterns = 0;
  while (!fitsWithNote() && probe.layout.patterns.length > 0) {
    probe = {
      ...probe,
      layout: { ...probe.layout, patterns: probe.layout.patterns.slice(0, -1) },
    };
    patterns++;
    markdown = renderProbe(probe);
  }
  if (tables > 0 || patterns > 0) {
    probe = {
      ...probe,
      notes: [
        ...probe.notes,
        `To stay under the cap, ${tables} SQLite tables and ${patterns} layout patterns were left out.`,
      ],
    };
    markdown = renderProbe(probe);
  }
  return { probe, markdown };
}

/** The longest a cut sample string can be: the cut, the ellipsis and its length note. */
export const SAMPLE_STRING_MAX = PROBE_CUT + " (999999999 chars)".length + 1;

const PLACEHOLDER = /^<[^<>]{0,40}>(?:\.[a-z0-9]{1,8})?$/;

/**
 * Fails when any string the report would write is longer than a cut sample
 * or a kept name allows: the last guard against free text surviving whole.
 * The probe's own text (its note and notes) is exempt; everything read from
 * the agent's files is not.
 */
export function assertProbeSafe(p: AgentSessionsProbe): void {
  const fail = (where: string, s: string) => {
    throw new Error(
      `The probe refused to write a ${s.length}-character string in ${where}; nothing was written.`,
    );
  };
  const walk = (v: unknown, where: string) => {
    if (typeof v === "string") {
      if (v.length > SAMPLE_STRING_MAX) fail(where, v);
      return;
    }
    if (Array.isArray(v)) {
      for (const x of v) walk(x, where);
      return;
    }
    if (v !== null && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) {
        if (k.length > KEY_MAX + 4 && !PLACEHOLDER.test(k)) fail(where, k);
        walk(x, where);
      }
    }
  };
  for (const s of p.samples) {
    walk(s.record, "a sample");
    walk(s.type, "a record type");
  }
  for (const t of p.turn ?? []) walk(t.type, "a record type");
  for (const v of p.versions) {
    for (const value of v.values) {
      if (value.length > TOKEN_MAX) fail("a version", value);
    }
  }
  for (const t of p.turn ?? []) walk(t.record, "the turn");
  for (const k of p.keyPaths) {
    for (const seg of k.path.split(".")) {
      const bare = seg.replace(/(?:\[\])+$/, "");
      if (bare.length > KEY_MAX && !PLACEHOLDER.test(bare)) {
        fail("a key path", seg);
      }
    }
    for (const t of k.tokens ?? []) {
      if (t.value.length > TOKEN_MAX) fail("a kept token", t.value);
    }
  }
  for (const x of p.layout.patterns) {
    for (const seg of x.pattern.split("/")) {
      if (seg.length > PROBE_CUT) fail("the layout", seg);
    }
  }
  for (const db of p.sqlite) {
    for (const seg of db.file.split("/")) {
      if (seg.length > PROBE_CUT) fail("a SQLite file", seg);
    }
    for (const t of db.tables) {
      if (t.name.length > KEY_MAX + 10) fail("a table name", t.name);
      for (const c of t.columns) {
        if (c.name.length > KEY_MAX + 10) fail("a column name", c.name);
      }
    }
  }
}
