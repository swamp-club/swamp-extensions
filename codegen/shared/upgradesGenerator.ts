// Shared helpers for generating the `upgrades` array in extension model files.
// Handles extracting existing upgrades from on-disk files, diffing globalArgs
// field names to detect schema changes, and generating upgrade entries.

/**
 * Extract existing upgrade entry blocks from a generated model file.
 * Returns each `{ toVersion: ..., ... }` block as a raw string.
 * Returns empty array if no upgrades block is found.
 */
export function extractExistingUpgrades(content: string): string[] {
  const marker = "upgrades: [";
  const startIdx = content.indexOf(marker);
  if (startIdx === -1) return [];

  // Brackets and braces are counted in code only, so one inside a
  // description (a field path in a note) cannot end the block or an entry.
  const code = codeMask(content);
  const arrayStart = startIdx + marker.length;
  const arrayEnd = closingBracket(content, code, arrayStart, "[", "]");

  // Split into individual entry blocks by finding each top-level { ... }
  const entries: string[] = [];
  let entryDepth = 0;
  let entryStart = -1;

  for (let j = arrayStart; j < arrayEnd; j++) {
    if (!code[j]) continue;
    const ch = content[j];
    if (ch === "{" && entryDepth === 0) {
      entryStart = j;
      entryDepth = 1;
    } else if (ch === "{") {
      entryDepth++;
    } else if (ch === "}") {
      entryDepth--;
      if (entryDepth === 0 && entryStart !== -1) {
        entries.push(content.slice(entryStart, j + 1).trim());
        entryStart = -1;
      }
    }
  }

  return entries;
}

/** Per character of `src`, 1 where it is code (see sourceSpans), else 0. */
function codeMask(src: string): Uint8Array {
  const mask = new Uint8Array(src.length);
  for (const span of sourceSpans(src)) {
    if (span.code) mask.fill(1, span.start, span.end);
  }
  return mask;
}

/**
 * The index of the bracket that closes the one open just before `from`,
 * counting only code characters, or `src.length` when it never closes.
 */
function closingBracket(
  src: string,
  code: Uint8Array,
  from: number,
  open: string,
  close: string,
): number {
  let depth = 1;
  for (let i = from; i < src.length; i++) {
    if (!code[i]) continue;
    if (src[i] === open) depth++;
    else if (src[i] === close && --depth === 0) return i;
  }
  return src.length;
}

/**
 * A run of JavaScript source: code, or the text of a literal or comment
 * (string, template, regular expression, comment) that is not code.
 */
interface SourceSpan {
  code: boolean;
  start: number;
  end: number;
}

/**
 * Where a `/` that is not a comment starts a regular expression rather than
 * a division: after nothing, or after a character that cannot end an operand.
 */
const REGEX_PRECEDERS = new Set([..."(,=:[!&|?{};+-*%<>~^"]);

/**
 * Splits JavaScript source into code and literal spans, so a scan for
 * brackets or whitespace can skip what is inside strings, comments, regular
 * expression and template literals. A template interpolation (`${ ... }`) is
 * code; its delimiters are literal text. Telling a regular expression from a
 * division is a heuristic on the code character before the `/`.
 */
function sourceSpans(src: string): SourceSpan[] {
  const spans: SourceSpan[] = [];
  const push = (code: boolean, start: number, end: number) => {
    end = Math.min(end, src.length);
    if (end <= start) return;
    const last = spans.at(-1);
    if (last && last.code === code && last.end === start) last.end = end;
    else spans.push({ code, start, end });
  };
  // Brace depth inside each open template interpolation, innermost last.
  const interpolations: number[] = [];
  let prev = "";
  let i = 0;
  // Scans a template's text from just after its backtick, or just after an
  // interpolation's closing brace, to its end or its next interpolation.
  const templateText = (from: number) => {
    let j = from;
    while (j < src.length) {
      if (src[j] === "\\") j += 2;
      else if (src[j] === "`") {
        j++;
        break;
      } else if (src[j] === "$" && src[j + 1] === "{") {
        j += 2;
        interpolations.push(0);
        prev = "{";
        break;
      } else j++;
    }
    push(false, from, j);
    i = j;
  };
  while (i < src.length) {
    const ch = src[i];
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== ch && src[j] !== "\n") {
        j += src[j] === "\\" ? 2 : 1;
      }
      push(false, i, j + 1);
      i = j + 1;
      prev = ch;
    } else if (ch === "`") {
      push(false, i, i + 1);
      prev = ch;
      templateText(i + 1);
    } else if (ch === "/" && src[i + 1] === "/") {
      const eol = src.indexOf("\n", i);
      push(false, i, eol === -1 ? src.length : eol);
      i = eol === -1 ? src.length : eol;
    } else if (ch === "/" && src[i + 1] === "*") {
      const close = src.indexOf("*/", i + 2);
      const end = close === -1 ? src.length : close + 2;
      push(false, i, end);
      i = end;
    } else if (ch === "/" && (prev === "" || REGEX_PRECEDERS.has(prev))) {
      let j = i + 1;
      let inClass = false;
      while (j < src.length && src[j] !== "\n") {
        if (src[j] === "\\") j++;
        else if (src[j] === "[") inClass = true;
        else if (src[j] === "]") inClass = false;
        else if (src[j] === "/" && !inClass) break;
        j++;
      }
      push(false, i, j + 1);
      i = j + 1;
      prev = "/";
    } else if (
      interpolations.length > 0 && ch === "}" &&
      interpolations.at(-1) === 0
    ) {
      interpolations.pop();
      push(false, i, i + 1);
      prev = "`";
      templateText(i + 1);
    } else {
      if (interpolations.length > 0) {
        if (ch === "{") interpolations[interpolations.length - 1]++;
        else if (ch === "}") interpolations[interpolations.length - 1]--;
      }
      push(true, i, i + 1);
      if (!/\s/.test(ch)) prev = ch;
      i++;
    }
  }
  return spans;
}

/**
 * Extract top-level field names from the GlobalArgsSchema in a generated file.
 * Looks for `const GlobalArgsSchema = z.object({` and extracts field names
 * at the first indentation level.
 */
export function extractGlobalArgsFieldNames(content: string): string[] {
  const marker = "const GlobalArgsSchema = z.object({";
  const startIdx = content.indexOf(marker);
  if (startIdx === -1) return [];

  const bodyStart = startIdx + marker.length;

  // Find the closing `});` by counting braces in code only, skipping string,
  // template and regex literals and comments: a regex pattern or description
  // may hold an unbalanced brace (`\\$\\{`), and a comment an apostrophe,
  // either of which would otherwise run the scan into the model object and
  // read its keys as removed fields.
  const rest = content.slice(bodyStart);
  let depth = 1;
  let bodyEnd = content.length;
  scan: for (const span of sourceSpans(rest)) {
    if (!span.code) continue;
    for (let i = span.start; i < span.end; i++) {
      if (rest[i] === "{") depth++;
      else if (rest[i] === "}" && --depth === 0) {
        bodyEnd = bodyStart + i;
        break scan;
      }
    }
  }

  const body = content.slice(bodyStart, bodyEnd);

  // Extract field names: lines that start with `fieldName:` or
  // `"fieldName":` (Azure quotes its keys; without this only accessToken and
  // endpoint were seen, and upgrade entries listed every other field as added
  // and none as removed), at the schema's top nesting level. Depth, not
  // indentation: unformatted source (a pipeline's render, compared with the
  // formatted file on disk) puts an inline nested object's keys at the same
  // indent as the top-level ones.
  const lines = body.split("\n");
  // Nesting depth at the start of each line, or null for a line that starts
  // inside a string, template or comment.
  const lineDepth: (number | null)[] = [0];
  let nesting = 0;
  for (const span of sourceSpans(body)) {
    for (let i = span.start; i < span.end; i++) {
      const ch = body[i];
      if (span.code) {
        if (ch === "(" || ch === "{" || ch === "[") nesting++;
        else if (ch === ")" || ch === "}" || ch === "]") nesting--;
      }
      if (ch === "\n") {
        lineDepth.push(span.code || i + 1 >= span.end ? nesting : null);
      }
    }
  }
  const fieldNames: string[] = [];
  lines.forEach((line, n) => {
    if (lineDepth[n] !== 0) return;
    // A quoted key may end its line: the formatter wraps a long one's
    // value onto the next.
    const match = line.match(
      /^\s*(?:"([^"]+)":(?:\s|$)|([a-zA-Z_$][a-zA-Z0-9_$]*):\s)/,
    );
    if (match) {
      fieldNames.push(match[1] ?? match[2]);
    }
  });

  return fieldNames;
}

/**
 * Strip the upgrades block from file content for comparison purposes.
 * This prevents the upgrades array from influencing version change detection.
 */
export function stripUpgradesBlock(content: string): string {
  const marker = "upgrades: [";
  const startIdx = content.indexOf(marker);
  if (startIdx === -1) return content;

  // Find the matching closing bracket, counting code characters only
  const arrayStart = startIdx + marker.length;
  const i = Math.min(
    closingBracket(content, codeMask(content), arrayStart, "[", "]") + 1,
    content.length,
  );

  // Include the trailing comma, newline, and any blank lines after the block.
  // deno fmt may insert blank lines after multi-entry arrays; stripping them
  // prevents phantom diffs in version change detection.
  let end = i;
  while (
    end < content.length && (content[end] === "," || content[end] === " ")
  ) {
    end++;
  }
  if (end < content.length && content[end] === "\n") {
    end++;
  }
  // Strip any additional blank lines that follow
  while (end < content.length && content[end] === "\n") {
    end++;
  }

  // Find the start of this line (strip leading whitespace line)
  let lineStart = startIdx;
  while (lineStart > 0 && content[lineStart - 1] !== "\n") {
    lineStart--;
  }

  return content.slice(0, lineStart) + content.slice(end);
}

/**
 * Generate a single upgrade entry as a TypeScript string.
 *
 * Added fields are optional in auto-generated models, so they don't need
 * defaults — the field simply won't exist in old data, which is valid for
 * optional fields. Only removed fields need active transformation.
 *
 * @param toVersion - The version this upgrade migrates to
 * @param addedFields - List of field names that were added
 * @param removedFields - List of field names that were removed
 * @param note - Optional sentence appended to the description, for a change
 *   the field lists do not show (a field newly marked sensitive)
 */
export function generateUpgradeEntry(
  toVersion: string,
  addedFields: string[],
  removedFields: string[],
  note?: string,
): string {
  const lines: string[] = [];
  lines.push(`    {`);
  lines.push(`      toVersion: "${toVersion}",`);

  // Build description
  const descParts: string[] = [];
  if (addedFields.length > 0) {
    descParts.push(`Added: ${addedFields.join(", ")}`);
  }
  if (removedFields.length > 0) {
    descParts.push(`Removed: ${removedFields.join(", ")}`);
  }
  if (note) descParts.push(note);
  const description = descParts.length > 0
    ? descParts.join(". ")
    : "No schema changes";
  // JSON-quoted, so a field name with a quote or backslash stays valid code.
  lines.push(`      description: ${JSON.stringify(description)},`);

  // Build upgradeAttributes function
  if (removedFields.length === 0) {
    // No-op: added fields are optional, so old data without them is valid
    lines.push(
      `      upgradeAttributes: (old: Record<string, unknown>) => old,`,
    );
  } else {
    // Remove fields that no longer exist in the schema (deduplicate to avoid
    // redeclaring block-scoped variables when nested objects share field names)
    const uniqueRemoved = [...new Set(removedFields)];
    const destructured = uniqueRemoved
      .map((name) => `${name}: _${name}`)
      .join(", ");
    lines.push(
      `      upgradeAttributes: (old: Record<string, unknown>) => {`,
    );
    lines.push(
      `        const { ${destructured}, ...rest } = old;`,
    );
    lines.push(`        return rest;`);
    lines.push(`      },`);
  }

  lines.push(`    }`);
  return lines.join("\n");
}

/**
 * Drop entries that repeat an earlier one exactly. swamp refuses to load a
 * model whose upgrades are not strictly in order, and some files carry the
 * same no-op entry twice from an old run (gcp dataproc and
 * accesscontextmanager, 2026.04.02.2). Two different entries for one
 * toVersion are an error: choosing either could drop a real transform.
 */
export function dedupeUpgradeEntries(entries: string[]): string[] {
  const seen = new Map<string, string>();
  const kept: string[] = [];
  for (const entry of entries) {
    const toVersion = entry.match(/toVersion:\s*"([^"]+)"/)?.[1];
    if (toVersion === undefined) {
      kept.push(entry);
      continue;
    }
    // Compared without whitespace outside literals, so a copy that deno fmt
    // wrapped differently still counts as the same entry, while any change
    // inside a string does not.
    const normalized = sourceSpans(entry).map(({ code, start, end }) => {
      const text = entry.slice(start, end);
      return code ? text.replace(/\s+/g, "") : text;
    }).join("");
    const earlier = seen.get(toVersion);
    if (earlier === undefined) {
      seen.set(toVersion, normalized);
      kept.push(entry);
    } else if (earlier !== normalized) {
      throw new Error(
        `two different upgrade entries for toVersion ${toVersion}; ` +
          `decide which is right before regenerating`,
      );
    }
  }
  return kept;
}

/**
 * Build the complete `upgrades: [...]` block to insert into a model.
 *
 * @param existingEntries - Raw string blocks from extractExistingUpgrades
 * @param newEntry - A new entry string from generateUpgradeEntry (or null)
 */
export function buildUpgradesBlock(
  existingEntries: string[],
  newEntry: string | null,
): string {
  const allEntries = dedupeUpgradeEntries([...existingEntries]);
  if (newEntry) {
    allEntries.push(newEntry);
  }

  if (allEntries.length === 0) return "";

  // Indentation will be normalized by deno fmt after writing.
  const lines: string[] = [];
  lines.push(`  upgrades: [`);
  for (const entry of allEntries) {
    lines.push(entry + ",");
  }
  lines.push(`  ],`);
  return lines.join("\n");
}

/**
 * Drop or fix trailing upgrade entries that incorrectly claim fields were
 * removed when those fields are actually present in the current schema. This
 * fixes stale entries from prior runs where the pipeline's newFieldNames list
 * was incomplete (e.g., missing quotaProject or apiEndpoint).
 *
 * Walks backward from the last entry:
 * - Entries where ALL removed fields are bogus → dropped entirely
 * - Entries where SOME removed fields are bogus (mixed) → rebuilt with only
 *   the legitimate removals
 * Stops at the first entry with no bogus removals.
 */
function dropStaleRemovals(
  entries: string[],
  currentFields: Set<string>,
): string[] {
  const result: string[] = [];
  for (const entry of entries) {
    const desc = entryDescription(entry);
    if (desc === undefined) {
      result.push(entry);
      continue;
    }
    const { added, removed, note } = splitDescription(desc);
    if (removed.length === 0) {
      result.push(entry);
      continue;
    }

    const bogusFields = removed.filter((f) => currentFields.has(f));
    if (bogusFields.length === 0) {
      result.push(entry);
      continue;
    }

    const versionMatch = entry.match(/toVersion:\s*"([^"]+)"/);
    const toVersion = versionMatch ? versionMatch[1] : "";
    const legitimateRemovals = removed.filter((f) => !currentFields.has(f));
    // Fully bogus with no adds and no note: drop the entry entirely. The
    // note (a field newly marked sensitive) is kept whenever it is there.
    if (legitimateRemovals.length === 0 && added.length === 0 && !note) {
      continue;
    }
    result.push(
      generateUpgradeEntry(toVersion, added, legitimateRemovals, note),
    );
  }
  return result;
}

/**
 * An upgrade entry's description, decoded from its string literal (it may
 * hold escaped quotes or backslashes), or undefined when it has none. deno fmt
 * may rewrite a literal holding a double quote with single quotes, so both
 * quote styles are read.
 */
function entryDescription(entry: string): string | undefined {
  const match = entry.match(
    /description:\s*(?:("(?:[^"\\\n]|\\.)*")|'((?:[^'\\\n]|\\.)*)')/,
  );
  if (!match) return undefined;
  try {
    if (match[1] !== undefined) return JSON.parse(match[1]) as string;
    // Re-quote a single-quoted literal as JSON: unescape \', escape ".
    const inner = match[2].replace(/\\'/g, "'").replace(/"/g, '\\"');
    return JSON.parse(`"${inner}"`) as string;
  } catch {
    return undefined;
  }
}

/**
 * Split a description generateUpgradeEntry wrote back into its parts, in the
 * order it writes them: "Added: ...", "Removed: ...", then the note. The field
 * lists hold top-level global-argument names, which are identifiers (see
 * extractGlobalArgsFieldNames), so they never contain "." or '"'.
 */
function splitDescription(
  desc: string,
): { added: string[]; removed: string[]; note?: string } {
  let rest = desc;
  const take = (label: string): string[] => {
    const match = rest.match(new RegExp(`^${label}:\\s*([^."]+)(?:\\. |$)`));
    if (!match) return [];
    rest = rest.slice(match[0].length);
    return match[1].split(",").map((s) => s.trim());
  };
  const added = take("Added");
  const removed = take("Removed");
  const note = rest && rest !== "No schema changes" ? rest : undefined;
  return { added, removed, ...(note ? { note } : {}) };
}

/**
 * High-level helper for pipelines: compute the upgrades block for a model.
 *
 * @param status - "new", "changed", or "unchanged" from computeModelVersion
 * @param version - The determined version for this model
 * @param existingContent - Raw content of the existing file (undefined if new)
 * @param newFieldNames - Field names in the new GlobalArgsSchema
 * @param note - Optional sentence for a new entry's description (see
 *   generateUpgradeEntry); unused when no entry is added
 * @returns The upgrades block string to pass to the generator, or undefined
 */
export function computeUpgradesBlock(
  status: "new" | "changed" | "unchanged",
  version: string,
  existingContent: string | undefined,
  newFieldNames: string[],
  note?: string,
): string | undefined {
  if (status === "new") {
    // First version — no upgrades needed
    return undefined;
  }

  if (status === "unchanged") {
    if (!existingContent) return undefined;
    const existingEntries = extractExistingUpgrades(existingContent);
    if (existingEntries.length === 0) return undefined;

    // Validate trailing entries: drop any that claim a field was "Removed"
    // when it's actually present in newFieldNames (stale from a prior pipeline
    // bug where newFieldNames was incomplete).
    const newSet = new Set(newFieldNames);
    const validatedEntries = dropStaleRemovals(existingEntries, newSet);

    // Detect version/upgrade mismatch (e.g. manual version bump without pipeline)
    const lastEntry = validatedEntries[validatedEntries.length - 1];
    if (lastEntry) {
      const toVersionMatch = lastEntry.match(/toVersion:\s*"([^"]+)"/);
      if (toVersionMatch && toVersionMatch[1] !== version) {
        const newEntry = generateUpgradeEntry(version, [], []);
        return buildUpgradesBlock(validatedEntries, newEntry);
      }
    }

    if (validatedEntries.length === 0) return undefined;
    return buildUpgradesBlock(validatedEntries, null);
  }

  // status === "changed" — need to generate a new upgrade entry
  if (!existingContent) return undefined;

  const oldFieldNames = extractGlobalArgsFieldNames(existingContent);

  // Compute added and removed fields
  const oldSet = new Set(oldFieldNames);
  const newSet = new Set(newFieldNames);

  // Drop stale removals here too, as the unchanged path does: otherwise a
  // field the pipeline once dropped and now restores keeps its stale
  // "Removed" entry on this run and loses it on the next, so a second
  // generation is not a no-op.
  const existingEntries = dropStaleRemovals(
    extractExistingUpgrades(existingContent),
    newSet,
  );

  const addedFields: string[] = [];
  for (const name of newFieldNames) {
    if (!oldSet.has(name)) {
      addedFields.push(name);
    }
  }

  const removedFields: string[] = [];
  for (const name of oldFieldNames) {
    if (!newSet.has(name)) {
      removedFields.push(name);
    }
  }

  const newEntry = generateUpgradeEntry(
    version,
    addedFields,
    removedFields,
    note,
  );
  return buildUpgradesBlock(existingEntries, newEntry);
}
