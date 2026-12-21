import { assertSnapshot } from "@std/testing/snapshot";
import { assertEquals, assertThrows } from "@std/assert";
import {
  buildUpgradesBlock,
  computeUpgradesBlock,
  dedupeUpgradeEntries,
  extractExistingUpgrades,
  extractGlobalArgsFieldNames,
  generateUpgradeEntry,
  stripUpgradesBlock,
} from "./upgradesGenerator.ts";

// ---------------------------------------------------------------------------
// extractGlobalArgsFieldNames
// ---------------------------------------------------------------------------

Deno.test("extractGlobalArgsFieldNames - extracts top-level fields", () => {
  const content = `const GlobalArgsSchema = z.object({
  name: z.string(),
  region: z.string().optional(),
  size: z.number(),
});`;
  assertEquals(extractGlobalArgsFieldNames(content), [
    "name",
    "region",
    "size",
  ]);
});

Deno.test("extractGlobalArgsFieldNames - ignores nested object fields", () => {
  const content = `const GlobalArgsSchema = z.object({
  name: z.string(),
  config: z.object({
    cpu: z.number(),
    memory: z.number(),
  }),
});`;
  assertEquals(extractGlobalArgsFieldNames(content), ["name", "config"]);
});

Deno.test("extractGlobalArgsFieldNames - returns empty for missing schema", () => {
  assertEquals(extractGlobalArgsFieldNames("no schema here"), []);
});

// ---------------------------------------------------------------------------
// extractExistingUpgrades
// ---------------------------------------------------------------------------

Deno.test("extractExistingUpgrades - extracts upgrade entries", () => {
  const content = `  upgrades: [
    {
      toVersion: "1.0.0",
      description: "Added: foo",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2.0.0",
      description: "Removed: bar",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { bar: _bar, ...rest } = old;
        return rest;
      },
    },
  ],`;
  const entries = extractExistingUpgrades(content);
  assertEquals(entries.length, 2);
  assertEquals(entries[0].includes("1.0.0"), true);
  assertEquals(entries[1].includes("2.0.0"), true);
});

Deno.test("extractExistingUpgrades - returns empty when no upgrades block", () => {
  assertEquals(extractExistingUpgrades("no upgrades here"), []);
});

// ---------------------------------------------------------------------------
// stripUpgradesBlock
// ---------------------------------------------------------------------------

Deno.test("stripUpgradesBlock - removes upgrades from content", () => {
  const content = `  version: "1.0.0",
  upgrades: [
    {
      toVersion: "1.0.0",
      description: "test",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,`;
  const stripped = stripUpgradesBlock(content);
  assertEquals(stripped.includes("upgrades"), false);
  assertEquals(stripped.includes("version"), true);
  assertEquals(stripped.includes("globalArguments"), true);
});

Deno.test("stripUpgradesBlock - no-op when no upgrades", () => {
  const content = `  version: "1.0.0",\n  globalArguments: GlobalArgsSchema,`;
  assertEquals(stripUpgradesBlock(content), content);
});

// ---------------------------------------------------------------------------
// generateUpgradeEntry snapshots
// ---------------------------------------------------------------------------

Deno.test("generateUpgradeEntry - added fields only (no-op)", async (t) => {
  await assertSnapshot(
    t,
    generateUpgradeEntry("2.0.0", ["newField", "otherField"], []),
  );
});

Deno.test("generateUpgradeEntry - removed fields only", async (t) => {
  await assertSnapshot(
    t,
    generateUpgradeEntry("2.0.0", [], ["oldField", "deprecatedField"]),
  );
});

Deno.test("generateUpgradeEntry - both added and removed", async (t) => {
  await assertSnapshot(
    t,
    generateUpgradeEntry("2.0.0", ["added"], ["removed"]),
  );
});

Deno.test("generateUpgradeEntry - no changes", async (t) => {
  await assertSnapshot(t, generateUpgradeEntry("2.0.0", [], []));
});

// ---------------------------------------------------------------------------
// buildUpgradesBlock snapshots
// ---------------------------------------------------------------------------

Deno.test("buildUpgradesBlock - single entry", async (t) => {
  const entry = generateUpgradeEntry("1.0.0", ["field1"], []);
  await assertSnapshot(t, buildUpgradesBlock([], entry));
});

Deno.test("buildUpgradesBlock - existing + new entry", async (t) => {
  const existing =
    `    {\n      toVersion: "1.0.0",\n      description: "Added: x",\n      upgradeAttributes: (old: Record<string, unknown>) => old,\n    }`;
  const newEntry = generateUpgradeEntry("2.0.0", [], ["removed"]);
  await assertSnapshot(t, buildUpgradesBlock([existing], newEntry));
});

Deno.test("buildUpgradesBlock - empty returns empty string", () => {
  assertEquals(buildUpgradesBlock([], null), "");
});

// ---------------------------------------------------------------------------
// computeUpgradesBlock
// ---------------------------------------------------------------------------

Deno.test("computeUpgradesBlock - new resource returns undefined", () => {
  assertEquals(
    computeUpgradesBlock("new", "1.0.0", undefined, ["field"]),
    undefined,
  );
});

Deno.test("computeUpgradesBlock - unchanged carries forward existing", () => {
  const existingContent = `const GlobalArgsSchema = z.object({
  name: z.string(),
});

export const model = {
  version: "1.0.0",
  upgrades: [
    {
      toVersion: "1.0.0",
      description: "Added: name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
};`;
  const result = computeUpgradesBlock("unchanged", "1.0.0", existingContent, [
    "name",
  ]);
  assertEquals(result !== undefined, true);
  assertEquals(result!.includes("1.0.0"), true);
});

Deno.test("computeUpgradesBlock - unchanged with version/upgrade mismatch adds corrective entry", () => {
  const existingContent = `const GlobalArgsSchema = z.object({
  name: z.string(),
});

export const model = {
  version: "2026.04.23.2",
  upgrades: [
    {
      toVersion: "2026.04.23.1",
      description: "Added: name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
};`;
  const result = computeUpgradesBlock(
    "unchanged",
    "2026.04.23.2",
    existingContent,
    ["name"],
  );
  assertEquals(result !== undefined, true);
  assertEquals(result!.includes('"2026.04.23.2"'), true);
  assertEquals(result!.includes('"2026.04.23.1"'), true);
  // Should have both the original entry and the corrective entry
  const entryCount = (result!.match(/toVersion:/g) || []).length;
  assertEquals(entryCount, 2);
});

Deno.test("computeUpgradesBlock - unchanged with matching version carries forward as-is", () => {
  const existingContent = `const GlobalArgsSchema = z.object({
  name: z.string(),
});

export const model = {
  version: "2026.04.23.1",
  upgrades: [
    {
      toVersion: "2026.04.23.1",
      description: "Added: name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
};`;
  const result = computeUpgradesBlock(
    "unchanged",
    "2026.04.23.1",
    existingContent,
    ["name"],
  );
  assertEquals(result !== undefined, true);
  // Should only have the original entry, no corrective entry added
  const entryCount = (result!.match(/toVersion:/g) || []).length;
  assertEquals(entryCount, 1);
});

Deno.test("computeUpgradesBlock - changed generates new entry for removed field", async (t) => {
  const existingContent = `const GlobalArgsSchema = z.object({
  name: z.string(),
  oldField: z.string(),
});`;
  const result = computeUpgradesBlock("changed", "2.0.0", existingContent, [
    "name",
  ]);
  assertEquals(result !== undefined, true);
  await assertSnapshot(t, result);
});

Deno.test("computeUpgradesBlock - restoring a once-dropped field gives the same block on the next run", () => {
  // ProtocolType was dropped by the pipeline in 2026.06.03.1 and is restored
  // now. The "changed" run and the "unchanged" run after it must agree.
  const before = `const GlobalArgsSchema = z.object({
  name: z.string(),
});

export const model = {
  version: "2026.06.03.1",
  upgrades: [
    {
      toVersion: "2026.06.03.1",
      description: "Removed: ProtocolType",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { ProtocolType: _ProtocolType, ...rest } = old;
        return rest;
      },
    },
  ],
};`;
  const fields = ["name", "ProtocolType"];
  const changed = computeUpgradesBlock(
    "changed",
    "2026.10.25.1",
    before,
    fields,
  );
  assertEquals(changed!.includes("Removed: ProtocolType"), false);
  assertEquals(changed!.includes("Added: ProtocolType"), true);

  const after = `const GlobalArgsSchema = z.object({
  name: z.string(),
  ProtocolType: z.string(),
});

export const model = {
  version: "2026.10.25.1",
${changed}
};`;
  // Extraction re-indents entries, so compare with whitespace collapsed.
  const collapse = (block: string | undefined) => block?.replace(/\s+/g, " ");
  assertEquals(
    collapse(computeUpgradesBlock("unchanged", "2026.10.25.1", after, fields)),
    collapse(changed),
  );
});

Deno.test("extractGlobalArgsFieldNames - braces inside string literals do not end or extend the schema", () => {
  const content = `const GlobalArgsSchema = z.object({
  name: z.string().regex(
    new RegExp("^(?:(?!\\\\$\\\\{[a-zA-Z]+:)[\\\\P{C}])+$"),
  ),
  note: z.string().describe('a } and a { in quotes'),
});

export const model = {
  type: "@x/y",
  version: "2026.10.23.1",
  methods: {},
};
`;
  assertEquals(extractGlobalArgsFieldNames(content), ["name", "note"]);
});

Deno.test("dedupeUpgradeEntries - drops an entry that repeats an earlier one exactly", () => {
  const noOp = (v: string) =>
    `{\n      toVersion: "${v}",\n      description: "No schema changes",\n      upgradeAttributes: (old: Record<string, unknown>) => old,\n    }`;
  assertEquals(
    dedupeUpgradeEntries([
      noOp("2026.04.02.1"),
      noOp("2026.04.02.2"),
      noOp("2026.04.02.2"),
      noOp("2026.04.03.1"),
    ]),
    [noOp("2026.04.02.1"), noOp("2026.04.02.2"), noOp("2026.04.03.1")],
  );
});

Deno.test("dedupeUpgradeEntries - two different entries for one toVersion are an error", () => {
  assertThrows(
    () =>
      dedupeUpgradeEntries([
        `{ toVersion: "2026.04.02.2", description: "No schema changes", upgradeAttributes: (old) => old }`,
        `{ toVersion: "2026.04.02.2", description: "Removed: x", upgradeAttributes: (old) => ({ ...old, x: undefined }) }`,
      ]),
    Error,
    "2026.04.02.2",
  );
});

Deno.test("buildUpgradesBlock - repeated existing entries are written once", () => {
  const e =
    `{ toVersion: "2026.04.02.2", description: "No schema changes", upgradeAttributes: (old: Record<string, unknown>) => old }`;
  const block = buildUpgradesBlock([e, e], null);
  assertEquals(block.split("2026.04.02.2").length - 1, 1);
});

Deno.test("dedupeUpgradeEntries - a copy wrapped differently is still the same entry", () => {
  const oneLine =
    `{ toVersion: "2026.04.02.2", description: "No schema changes", upgradeAttributes: (old: Record<string, unknown>) => old }`;
  const wrapped =
    `{\n  toVersion: "2026.04.02.2",\n  description: "No schema changes",\n  upgradeAttributes: (old: Record<string, unknown>) =>\n    old\n}`;
  assertEquals(dedupeUpgradeEntries([oneLine, wrapped]), [oneLine]);
});

Deno.test("extractGlobalArgsFieldNames - comments do not end or extend the schema", () => {
  const content = `const GlobalArgsSchema = z.object({
  // don't read this apostrophe as a quote, nor this } as the end
  name: z.string(),
  /* a block comment's { and ' are skipped too */
  note: z.string(),
});

export const model = { type: "@x/y", version: "2026.10.23.1" };
`;
  assertEquals(extractGlobalArgsFieldNames(content), ["name", "note"]);
});

Deno.test("dedupeUpgradeEntries - entries that differ only in whitespace inside a string are different", () => {
  assertThrows(
    () =>
      dedupeUpgradeEntries([
        `{ toVersion: "2026.04.02.2", description: "Removed: a, b", upgradeAttributes: (old) => old }`,
        `{ toVersion: "2026.04.02.2", description: "Removed: a,  b", upgradeAttributes: (old) => old }`,
      ]),
    Error,
    "2026.04.02.2",
  );
});

Deno.test("extractGlobalArgsFieldNames - braces in regex literals do not end or extend the schema", () => {
  const content = `const GlobalArgsSchema = z.object({
  name: z.string().regex(/^[}{]+\\/[/}]$/u),
  ratio: z.number().transform((n) => n / 2 / 1),
  note: z.string(),
});

export const model = { type: "@x/y", version: "2026.10.23.1" };
`;
  assertEquals(extractGlobalArgsFieldNames(content), ["name", "ratio", "note"]);
});

Deno.test("extractGlobalArgsFieldNames - braces in template literals and their interpolations are matched", () => {
  const content = `const GlobalArgsSchema = z.object({
  name: z.string().describe(\`a } in text, \${ { a: 1 }.a } and \${\`nested \${"}"}\`}\`),
  note: z.string().describe(\`\${/}/.source}\`),
  // A template nested in an interpolation, with an unbalanced brace in its
  // text: the inner backtick does not end the outer template.
  tag: z.string().describe(\`x \${\`{\`}\`),
});

export const model = {
  type: "@x/y",
  version: "2026.10.23.1",
};
`;
  assertEquals(extractGlobalArgsFieldNames(content), ["name", "note", "tag"]);
});

Deno.test("generateUpgradeEntry - appends a note to the description", () => {
  const entry = generateUpgradeEntry(
    "2026.11.15.1",
    [],
    [],
    "Marks sensitive: config.client_secret",
  );
  assertEquals(
    entry.includes(`description: "Marks sensitive: config.client_secret",`),
    true,
  );
  const withAdded = generateUpgradeEntry("2026.11.15.1", ["a"], [], "Note");
  assertEquals(withAdded.includes(`description: "Added: a. Note",`), true);
});

Deno.test("generateUpgradeEntry - without a note is unchanged", () => {
  assertEquals(
    generateUpgradeEntry("2026.11.15.1", [], []).includes(
      `description: "No schema changes",`,
    ),
    true,
  );
});

Deno.test("computeUpgradesBlock - passes the note to a new entry only", () => {
  const existing = `const GlobalArgsSchema = z.object({
  name: z.string(),
});
export const model = {
  version: "2026.01.01.1",
  upgrades: [
    {
      toVersion: "2026.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
};`;
  const block = computeUpgradesBlock(
    "changed",
    "2026.11.15.1",
    existing,
    ["name"],
    "Marks sensitive: name",
  );
  assertEquals(block?.includes(`description: "Marks sensitive: name",`), true);
  assertEquals(block?.match(/Marks sensitive/g)?.length, 1);
});

Deno.test("generateUpgradeEntry - escapes a note that holds a quote or backslash", () => {
  const entry = generateUpgradeEntry(
    "2026.11.15.1",
    [],
    [],
    'Marks sensitive: a"b\\c',
  );
  assertEquals(
    entry.includes(`description: "Marks sensitive: a\\"b\\\\c",`),
    true,
  );
});

Deno.test("computeUpgradesBlock - a stale removal rebuild keeps the entry's note", () => {
  const existing = `const GlobalArgsSchema = z.object({
  name: z.string(),
  token: z.string(),
});
export const model = {
  version: "2026.11.15.1",
  upgrades: [
    {
      toVersion: "2026.11.15.1",
      description: "Removed: name. Marks sensitive: token. A \\"quoted\\" note",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { name: _name, ...rest } = old;
        return rest;
      },
    },
  ],
};`;
  const block = computeUpgradesBlock(
    "unchanged",
    "2026.11.15.1",
    existing,
    ["name", "token"],
  );
  assertEquals(
    block?.includes(
      `description: "Marks sensitive: token. A \\"quoted\\" note",`,
    ),
    true,
  );
  assertEquals(block?.includes("Removed:"), false);
});

Deno.test("computeUpgradesBlock - a fully stale entry with no adds or note is still dropped", () => {
  const existing = `const GlobalArgsSchema = z.object({
  name: z.string(),
});
export const model = {
  version: "2026.11.15.1",
  upgrades: [
    {
      toVersion: "2026.11.15.1",
      description: "Removed: name",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { name: _name, ...rest } = old;
        return rest;
      },
    },
  ],
};`;
  assertEquals(
    computeUpgradesBlock("unchanged", "2026.11.15.1", existing, ["name"]),
    undefined,
  );
});

Deno.test("extractExistingUpgrades - brackets and braces inside a description do not end the block", () => {
  const content = `export const model = {
  upgrades: [
    {
      toVersion: "2026.11.15.1",
      description: "Marks sensitive: a[0, b}, c{",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
};`;
  const entries = extractExistingUpgrades(content);
  assertEquals(entries.length, 2);
  assertEquals(entries[0].includes(`"Marks sensitive: a[0, b}, c{"`), true);
  assertEquals(
    stripUpgradesBlock(content),
    "export const model = {\n  globalArguments: GlobalArgsSchema,\n};",
  );
});

Deno.test("computeUpgradesBlock - reads a single-quoted description when rebuilding a stale entry", () => {
  const existing = `const GlobalArgsSchema = z.object({
  name: z.string(),
});
export const model = {
  version: "2026.11.15.1",
  upgrades: [
    {
      toVersion: "2026.11.15.1",
      description: 'Removed: name. Marks sensitive: a"b',
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { name: _name, ...rest } = old;
        return rest;
      },
    },
  ],
};`;
  const block = computeUpgradesBlock(
    "unchanged",
    "2026.11.15.1",
    existing,
    ["name"],
  );
  assertEquals(
    block?.includes(`description: "Marks sensitive: a\\"b",`),
    true,
  );
});

Deno.test("extractGlobalArgsFieldNames - reads quoted keys (Azure) as well as bare ones", () => {
  const content = `const GlobalArgsSchema = z.object({
  accessToken: z.string().optional(),
  "subscriptionId": z.string().optional(),
  "properties": z.object({
    "nested": z.string(),
  }).optional(),
});`;
  assertEquals(extractGlobalArgsFieldNames(content), [
    "accessToken",
    "subscriptionId",
    "properties",
  ]);
});

Deno.test("extractGlobalArgsFieldNames - a quoted key whose value the formatter wrapped", () => {
  const content = `const GlobalArgsSchema = z.object({
  "aVeryLongArgumentName":
    z.string().optional(),
});`;
  assertEquals(extractGlobalArgsFieldNames(content), ["aVeryLongArgumentName"]);
});

Deno.test("computeUpgradesBlock - a quoted field name on disk and in the new names is no change", () => {
  // Cloudflare passes every emitted name; the reader sees quoted ones too.
  const existing = `const GlobalArgsSchema = z.object({
  account_id: z.string(),
  "rule-id": z.string().optional(),
});
export const model = {
  upgrades: [],
};`;
  const block = computeUpgradesBlock(
    "changed",
    "2026.12.19.1",
    existing,
    ["account_id", "rule-id", "zone_id"],
  );
  assertEquals(block?.includes(`description: "Added: zone_id"`), true);
  assertEquals(block?.includes("Removed"), false);
});

Deno.test("extractGlobalArgsFieldNames - reads by nesting depth, not indent (unformatted source)", () => {
  // A pipeline's render before formatting: the inline object's keys sit at
  // the same two-space indent as the top-level ones.
  const content = `const GlobalArgsSchema = z.object({
  accessToken: z.string().optional(),
  "properties": z.object({
  "osType": z.enum(["Windows", "Linux"]).optional(),
  "nested": z.object({
  "deep": z.string(),
}).optional(),
}).optional(),
  "tags": z.record(z.string(), z.string()).describe("Has a { brace and a \\"quote\\":").optional(),
  "aVeryLongArgumentName":
    z.string().optional(),
});`;
  assertEquals(extractGlobalArgsFieldNames(content), [
    "accessToken",
    "properties",
    "tags",
    "aVeryLongArgumentName",
  ]);
});
