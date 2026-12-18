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

/** True when a change can break an existing definition or workflow. */
export function isBreaking(c: ModelChange): boolean {
  return c.removedMethods.length > 0 || c.removedArgs.length > 0 ||
    c.newlyRequired.length > 0;
}

/** Whether the report holds anything that can break users. */
export function hasBreaking(r: ChangeReport): boolean {
  return r.retired.length > 0 || r.changes.some(isBreaking);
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
      ? `**Breaking changes in ${breaking.length} model(s)${
        r.retired.length ? ` and ${r.retired.length} retired model(s)` : ""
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
