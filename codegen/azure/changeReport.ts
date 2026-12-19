// What a regeneration changed in the published Azure models, for a human to
// review before it ships (codegen/designs/azure.md §4, "Regeneration report").
//
// Published names are kept stable by the name record (modelNames.ts), but the
// API itself still changes upstream: Azure removes operations, renames
// fields, makes a field required. Those break users' definitions and
// workflows whatever the names, so each run compares every model it rewrites
// with the version on disk and reports:
//
// - breaking: methods removed, global arguments removed, global arguments
//   create now requires, and published models retired from the specs;
// - additive: new models, methods and global arguments, counted.

import { extractGlobalArgsFieldNames } from "../shared/upgradesGenerator.ts";

/** What changed in one model between its file on disk and this run. */
export interface ModelChange {
  type: string;
  removedMethods: string[];
  addedMethods: string[];
  removedArgs: string[];
  addedArgs: string[];
  /** Global arguments create requires now that it did not before. */
  newlyRequired: string[];
}

export interface ChangeReport {
  changes: ModelChange[];
  newModels: string[];
  retired: string[];
  /** Models removed this run in favour of another (modelNames.ts replacedBy). */
  removed?: { type: string; replacedBy: string }[];
}

/** The model's method names, from its `methods: { ... }` table. */
export function methodNamesOf(src: string): string[] {
  const start = src.indexOf("\n  methods: {");
  if (start < 0) return [];
  const names: string[] = [];
  for (
    const m of src.slice(start).matchAll(/^ {4}"?([A-Za-z0-9_$]+)"?: \{$/gm)
  ) {
    names.push(m[1]);
  }
  return names;
}

/** The global arguments create requires (`const REQUIRED = [...]`). */
export function requiredOf(src: string): string[] {
  // Formatted, the list can span lines with a trailing comma: read its
  // strings rather than parse it as JSON.
  const m = /const REQUIRED: string\[\] = \[([^\]]*)\];/.exec(src);
  if (!m) return [];
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

/** Compares a model's previous and new source; null when nothing reportable changed. */
export function compareModel(
  type: string,
  before: string,
  after: string,
): ModelChange | null {
  const diff = (a: string[], b: string[]) => a.filter((x) => !b.includes(x));
  const [mb, ma] = [methodNamesOf(before), methodNamesOf(after)];
  const [ab, aa] = [
    extractGlobalArgsFieldNames(before),
    extractGlobalArgsFieldNames(after),
  ];
  const change: ModelChange = {
    type,
    removedMethods: diff(mb, ma),
    addedMethods: diff(ma, mb),
    removedArgs: diff(ab, aa),
    addedArgs: diff(aa, ab),
    newlyRequired: diff(requiredOf(after), requiredOf(before)),
  };
  const any = change.removedMethods.length || change.addedMethods.length ||
    change.removedArgs.length || change.addedArgs.length ||
    change.newlyRequired.length;
  return any ? change : null;
}

/** The resource descriptor's API versions (`"knownApiVersions": [...]`). */
export function knownVersionsOf(src: string): string[] {
  const m = /"knownApiVersions": \[([^\]]*)\]/.exec(src);
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

/** The descriptor's body-field table: [field path, added in, removed in]. */
export function fieldVersionsOf(
  src: string,
): [string, string | null, string | null][] {
  const start = src.indexOf('"fieldVersions": [');
  if (start < 0) return [];
  // To its closing bracket, however the file is indented.
  let depth = 0;
  let end = start + '"fieldVersions": '.length;
  for (; end < src.length; end++) {
    if (src[end] === "[") depth++;
    else if (src[end] === "]" && --depth === 0) break;
  }
  const table = src.slice(start, end + 1);
  return [
    ...table.matchAll(
      /\[\s*"([^"]+)",\s*(null|"[^"]*"),\s*(null|"[^"]*"),?\s*\]/g,
    ),
  ].map((m) => [
    m[1],
    m[2] === "null" ? null : m[2].slice(1, -1),
    m[3] === "null" ? null : m[3].slice(1, -1),
  ]);
}

/**
 * What an upgrade entry says about a model that changed: the API versions,
 * methods and body fields the new version adds or removes. Top-level global
 * arguments are listed by the entry itself (upgradesGenerator.ts), so body
 * fields here are nested ones, which only a new API version brings.
 */
export function upgradeNote(before: string, after: string): string {
  const diff = (a: string[], b: string[]) => a.filter((x) => !b.includes(x));
  const newVersions = diff(knownVersionsOf(after), knownVersionsOf(before));
  const change = compareModel("", before, after);
  const fieldsBefore = new Set(fieldVersionsOf(before).map((f) => f[0]));
  const isNew = (v: string | null) => v !== null && newVersions.includes(v);
  const nested = fieldVersionsOf(after).filter(([p]) => p.includes("."));
  const fieldsAdded = nested.filter(([p, added]) =>
    isNew(added) && !fieldsBefore.has(p)
  ).map(([p]) => p);
  const fieldsRemoved = nested.filter(([, , removed]) => isNew(removed))
    .map(([p]) => p);
  const parts: string[] = [];
  const say = (label: string, xs: string[]) => {
    if (xs.length) parts.push(`${label}: ${xs.join(", ")}`);
  };
  say("API versions added", newVersions);
  say("Methods added", change?.addedMethods ?? []);
  say("Methods removed", change?.removedMethods ?? []);
  say("Nested fields added", fieldsAdded);
  say("Nested fields removed in the new API versions", fieldsRemoved);
  say("Now required on create", change?.newlyRequired ?? []);
  return parts.length
    ? parts.join(". ")
    : "Descriptions or types updated from the specs; stored attributes need no change";
}

/** True when a change can break an existing definition or workflow. */
export function isBreaking(c: ModelChange): boolean {
  return c.removedMethods.length > 0 || c.removedArgs.length > 0 ||
    c.newlyRequired.length > 0;
}

/** Whether the report holds anything that can break users. */
export function hasBreaking(r: ChangeReport): boolean {
  return r.retired.length > 0 || (r.removed?.length ?? 0) > 0 ||
    r.changes.some(isBreaking);
}

/** The report as Markdown, for a pull request or release notes. */
export function renderChangeReport(r: ChangeReport): string {
  const breaking = r.changes.filter(isBreaking).sort((a, b) =>
    a.type.localeCompare(b.type)
  );
  const code = (xs: string[]) => xs.map((x) => `\`${x}\``).join(", ");
  const out: string[] = ["# Azure regeneration report", ""];
  out.push(
    hasBreaking(r)
      ? `**Breaking changes: ${
        [
          breaking.length && `${breaking.length} changed model(s)`,
          r.retired.length && `${r.retired.length} retired model(s)`,
          r.removed?.length && `${r.removed.length} removed model(s)`,
        ].filter(Boolean).join(", ")
      }.** Review before publishing.`
      : "No breaking changes.",
    "",
  );
  if (breaking.length) {
    out.push("## Breaking", "");
    out.push("| Model | Methods removed | Arguments removed | Now required |");
    out.push("|---|---|---|---|");
    for (const c of breaking) {
      out.push(
        `| \`${c.type}\` | ${code(c.removedMethods)} | ${
          code(c.removedArgs)
        } | ${code(c.newlyRequired)} |`,
      );
    }
    out.push("");
  }
  const removed = [...r.removed ?? []].sort((a, b) =>
    a.type.localeCompare(b.type)
  );
  if (removed.length) {
    out.push(
      "## Removed",
      "",
      "Replaced by another model for the same resource.",
      "",
    );
    for (const x of removed) {
      out.push(`- \`${x.type}\`: use \`${x.replacedBy}\``);
    }
    out.push("");
  }
  if (r.retired.length) {
    out.push(
      "## Retired",
      "",
      "No longer in the specs; kept as published, not regenerated.",
      "",
    );
    for (const t of [...r.retired].sort()) out.push(`- \`${t}\``);
    out.push("");
  }
  const added = r.changes.filter((c) =>
    c.addedMethods.length || c.addedArgs.length
  );
  out.push("## Additive", "");
  out.push(`- New models: ${r.newModels.length}`);
  out.push(
    `- Models with new methods or arguments: ${added.length} (${
      added.reduce((n, c) => n + c.addedMethods.length, 0)
    } methods, ${added.reduce((n, c) => n + c.addedArgs.length, 0)} arguments)`,
  );
  if (r.newModels.length) {
    out.push("", "<details><summary>New models</summary>", "");
    for (const t of [...r.newModels].sort()) out.push(`- \`${t}\``);
    out.push("", "</details>");
  }
  return out.join("\n") + "\n";
}
