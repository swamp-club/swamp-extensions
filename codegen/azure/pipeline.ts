// Azure provider pipeline: azure-rest-api-specs -> swamp extension models,
// one extension per ARM namespace (codegen/designs/azure.md).
//
//   fetchAzureSchema    sparse clone of the specs repo + TypeSpec libraries
//   generateAzureModels compile each ARM TypeSpec project (typespec/extract.ts),
//                       read older Swagger versions for history, emit models

import { join } from "@std/path";
import {
  FIRST_PARTY_LICENSE,
  generateLicense,
} from "../shared/licenseGenerator.ts";
import { generateManifest } from "../shared/manifestGenerator.ts";
import { generateAzureDenoConfig } from "../shared/denoConfigGenerator.ts";
import { generateAzureReadme } from "../shared/readmeGenerator.ts";
import { computeUpgradesBlock } from "../shared/upgradesGenerator.ts";
import {
  computeManifestVersion,
  computeModelVersion,
  formatCode,
  formatFile,
} from "../shared/version.ts";
import {
  type AzureModel,
  type AzureModelReport,
  buildAzureModel,
} from "./extensionModelGenerator.ts";
import type { IrProject } from "./ir.ts";
import { AZURE_LIB_PATH, generateAzureLibFile } from "./libGenerator.ts";
import {
  extensionSlug,
  modelFileName,
  namespaceSlug,
  resourceSlug,
} from "./naming.ts";
import { SwaggerHistory } from "./swagger.ts";
import { swaggerToIr } from "./swaggerIr.ts";
import { ModelMerger } from "./merge.ts";
import { carryOlderOperations, resourceKey } from "./carry.ts";
import { classifyProviderPath, providerTarget } from "./providerOps.ts";
import { attachNestedOperations, releaseUnreadable } from "./nested.ts";
import { expandSegmentValues } from "./expand.ts";
import {
  buildProviderModel,
  providerIdentity,
  type ProviderOperation,
} from "./providerModelGenerator.ts";
import { assignVariants } from "./variants.ts";
import {
  type ChangeReport,
  compareModel,
  upgradeNote,
} from "./changeReport.ts";
import {
  extensionOf,
  identity,
  type NameEntry,
  type NameRecord,
  planNames,
  renderNames,
  replacementErrors,
  seedNames,
} from "./modelNames.ts";

export const AZURE_SPECS_REPO =
  "https://github.com/Azure/azure-rest-api-specs.git";
const SPECS_DIR = "azure-rest-api-specs";
const DEFAULT_SCHEMA_PATH =
  new URL("../schemas/azure", import.meta.url).pathname;
const TYPESPEC_DIR = new URL("./typespec", import.meta.url).pathname;
const EXTRACT_CONCURRENCY = 6;
const REGISTRY_MAX_FILES = 150;
const DEFAULT_NAMES_PATH =
  new URL("./model-names.json", import.meta.url).pathname;

/** Paths checked out of the specs repo: ARM TypeSpec, ARM Swagger, common types. */
export const SPARSE_PATTERNS = [
  "/specification/common-types/",
  "/specification/*/resource-manager/**/*.tsp",
  "/specification/*/resource-manager/**/tspconfig.yaml",
  "/specification/*/resource-manager/**/*.json",
  // Some ARM Swagger refers to a service's own shared definitions
  // (synapse/common/v1/types.json).
  "/specification/*/common/**/*.json",
  // Example requests (94% of the files, ~1.8 GB) are not read. Non-cone
  // sparse patterns match file paths: excluding the directory (examples/)
  // left every example the **/*.json include matched; examples/** does not.
  "!/specification/*/resource-manager/**/examples/**",
];

async function run(cmd: string, args: string[], cwd?: string): Promise<string> {
  const out = await new Deno.Command(cmd, {
    args,
    cwd,
    stdout: "piped",
    stderr: "piped",
  })
    .output();
  if (!out.success) {
    throw new Error(
      `${cmd} ${args.join(" ")} failed: ${
        new TextDecoder().decode(out.stderr).trim()
      }`,
    );
  }
  return new TextDecoder().decode(out.stdout).trim();
}

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.lstat(path);
    return true;
  } catch {
    return false;
  }
}

/**
 * Links <specs>/node_modules to the extractor's node_modules: the TypeSpec
 * compiler resolves `import "@typespec/..."` from the spec files' location.
 */
async function linkTypespecLibraries(specsRoot: string): Promise<void> {
  // Every run: cheap when up to date, and picks up a version bump in
  // package.json / deno.lock for an existing checkout.
  // By name, like the rest of codegen: the tasks grant --allow-run=deno.
  await run("deno", ["install", "--frozen"], TYPESPEC_DIR);
  const link = join(specsRoot, "node_modules");
  if (await exists(link)) await Deno.remove(link);
  await Deno.symlink(join(TYPESPEC_DIR, "node_modules"), link);
}

export async function fetchAzureSchema(
  options?: { outputPath?: string },
): Promise<void> {
  const root = options?.outputPath ?? DEFAULT_SCHEMA_PATH;
  const repo = join(root, SPECS_DIR);
  await Deno.mkdir(root, { recursive: true });
  if (!(await exists(join(repo, ".git")))) {
    console.log(`Cloning ${AZURE_SPECS_REPO} (sparse, blobless)...`);
    await run("git", [
      "clone",
      "--depth",
      "1",
      "--filter=blob:none",
      "--sparse",
      AZURE_SPECS_REPO,
      repo,
    ]);
  } else {
    console.log("Updating azure-rest-api-specs...");
    await run("git", ["-C", repo, "fetch", "--depth", "1", "origin", "main"]);
    await run("git", ["-C", repo, "reset", "--hard", "FETCH_HEAD"]);
  }
  await run("git", [
    "-C",
    repo,
    "sparse-checkout",
    "set",
    "--no-cone",
    ...SPARSE_PATTERNS,
  ]);
  const commit = await run("git", ["-C", repo, "rev-parse", "HEAD"]);
  await Deno.writeTextFile(join(root, "COMMIT"), commit + "\n");
  await linkTypespecLibraries(repo);
  console.log(`azure-rest-api-specs at ${commit}`);
}

// ---------------------------------------------------------------- discovery

interface Project {
  /** Entry file (main.tsp, else client.tsp). */
  entry: string;
  /** resource-manager/<Folder> root, for Swagger history. */
  namespaceRoot: string;
  /** Namespace slug of the folder, used for --services filtering. */
  folderSlug: string;
}

async function walk(
  dir: string,
  visit: (path: string, entry: Deno.DirEntry) => void,
): Promise<void> {
  let entries: Deno.DirEntry[];
  try {
    entries = [];
    for await (const e of Deno.readDir(dir)) entries.push(e);
  } catch {
    return;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const e of entries) {
    if (
      e.name === "examples" || e.name === "node_modules" ||
      e.name.startsWith(".")
    ) continue;
    const p = join(dir, e.name);
    visit(p, e);
    if (e.isDirectory) await walk(p, visit);
  }
}

export async function findProjects(specsRoot: string): Promise<Project[]> {
  const projects: Project[] = [];
  const spec = join(specsRoot, "specification");
  for await (const service of Deno.readDir(spec)) {
    if (!service.isDirectory) continue;
    const rm = join(spec, service.name, "resource-manager");
    const configs: string[] = [];
    await walk(rm, (p, e) => {
      if (e.isFile && e.name === "tspconfig.yaml") configs.push(p);
    });
    for (const config of configs) {
      const dir = config.slice(0, -"/tspconfig.yaml".length);
      const entry = ["main.tsp", "client.tsp"].map((f) => join(dir, f))
        .find((f) => {
          try {
            return Deno.statSync(f).isFile;
          } catch {
            return false;
          }
        });
      if (!entry) continue;
      const folder = dir.slice(rm.length + 1).split("/")[0];
      projects.push({
        entry,
        namespaceRoot: join(rm, folder),
        folderSlug: namespaceSlug(folder),
      });
    }
  }
  return projects.sort((a, b) => a.entry.localeCompare(b.entry));
}

/** Every resource-manager/<Folder> of the specs, with its namespace slug. */
async function namespaceFolders(
  specsRoot: string,
): Promise<{ namespaceRoot: string; folderSlug: string }[]> {
  const out: { namespaceRoot: string; folderSlug: string }[] = [];
  const spec = join(specsRoot, "specification");
  for await (const service of Deno.readDir(spec)) {
    if (!service.isDirectory) continue;
    const rm = join(spec, service.name, "resource-manager");
    try {
      for await (const f of Deno.readDir(rm)) {
        if (f.isDirectory && !f.name.startsWith(".")) {
          out.push({
            namespaceRoot: join(rm, f.name),
            folderSlug: namespaceSlug(f.name),
          });
        }
      }
    } catch {
      // No resource-manager folder.
    }
  }
  return out.sort((a, b) => a.namespaceRoot.localeCompare(b.namespaceRoot));
}

/** The namespace's dated Swagger folders: stable/ and preview/. */
async function versionDirs(namespaceRoot: string): Promise<string[]> {
  const dirs: string[] = [];
  await walk(namespaceRoot, (p, e) => {
    if (e.isDirectory && (e.name === "stable" || e.name === "preview")) {
      dirs.push(p);
    }
  });
  return dirs;
}

async function extract(project: Project, outFile: string): Promise<IrProject> {
  await run("deno", [
    "run",
    "--allow-read",
    "--allow-write",
    "--allow-env",
    "--allow-sys",
    "--config",
    join(TYPESPEC_DIR, "deno.json"),
    join(TYPESPEC_DIR, "extract.ts"),
    project.entry,
    outFile,
  ], TYPESPEC_DIR);
  return JSON.parse(await Deno.readTextFile(outFile)) as IrProject;
}

async function pool<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]);
      }
    }),
  );
  return results;
}

// ---------------------------------------------------------------- generation

export interface AzureGeneratedFile {
  filePath: string;
  sourceCode: string;
}

export interface AzureModelChange {
  fileName: string;
  status: "new" | "changed" | "unchanged";
}

export interface AzureNamespaceResult {
  namespace: string;
  models: AzureGeneratedFile[];
  libFile: AzureGeneratedFile;
  manifest: AzureGeneratedFile;
  readmeFile: AzureGeneratedFile;
  licenseFile: AzureGeneratedFile;
  denoConfigFile: AzureGeneratedFile;
  modelChanges: AzureModelChange[];
  /** Existing models kept as they are because their project failed this run. */
  keptModelFileNames: string[];
  hasChanges: boolean;
}

export interface AzureGenerationResult {
  datePrefix: string;
  specsCommit: string | null;
  namespaces: Map<string, AzureNamespaceResult>;
  skipped: { resource: string; reason: string }[];
  errors: string[];
  reports: AzureModelReport[];
  /** The published-name record after this run (modelNames.ts). */
  names: { path: string; sourceCode: string; changed: boolean };
  /** Published models no longer in the specs, kept as they are. */
  retired: NameEntry[];
  /** What this run changed in published models (changeReport.ts). */
  changeReport: ChangeReport;
}

/**
 * The registry refuses an extension of more than 150 files. Each has its
 * models, the retired models it keeps, and six more (lib, manifest, README,
 * license, deno.json, lock). Null when every extension fits.
 */
export function fileLimitError(
  extensions: { name: string; models: number; retired: number }[],
): string | null {
  const files = (e: (typeof extensions)[number]) => e.models + e.retired + 6;
  const tooBig = extensions.filter((e) => files(e) > REGISTRY_MAX_FILES);
  if (!tooBig.length) return null;
  return `Extensions over the registry's ${REGISTRY_MAX_FILES}-file limit: ${
    tooBig.map((e) => `${e.name} (${files(e)})`).join(", ")
  }. A split in naming.ts extensionSlug moves only models not yet ` +
    `published; a published model keeps its extension (model-names.json), ` +
    `and moving one renames its type, which breaks its users`;
}

export async function generateAzureModels(options: {
  services?: string[];
  outputDir: string;
  schemaPath?: string;
  /** The published-name record; seeded from the output when missing. */
  namesPath?: string;
}): Promise<AzureGenerationResult> {
  const root = options.schemaPath ?? DEFAULT_SCHEMA_PATH;
  const specsRoot = join(root, SPECS_DIR);
  if (!(await exists(join(specsRoot, "specification")))) {
    throw new Error(
      `No specs checkout at ${specsRoot}; run deno task fetch-schema:azure first`,
    );
  }
  let specsCommit: string | null = null;
  try {
    specsCommit = (await Deno.readTextFile(join(root, "COMMIT"))).trim();
  } catch {
    // Fixture checkouts in tests have no COMMIT file.
  }

  const filter = options.services?.length
    ? new Set(options.services.map((s) => s.toLowerCase()))
    : null;
  // Every project and Swagger folder is read even for a filtered run: a
  // namespace's types can come from another folder, and generating it from
  // part of its sources would prune the rest as orphans. The filter applies
  // to the namespaces written.
  const projects = await findProjects(specsRoot);
  console.log(`Compiling ${projects.length} TypeSpec project(s)...`);
  if (projects.length > 0) await linkTypespecLibraries(specsRoot);

  const errors: string[] = [];
  const skipped: { resource: string; reason: string }[] = [];
  const failedNamespaces = new Set<string>();
  let anyCompileFailure = false;
  const tmp = await Deno.makeTempDir({ prefix: "azure-ir-" });
  const irs = await pool(projects, EXTRACT_CONCURRENCY, async (p) => {
    const out = join(tmp, `${projects.indexOf(p)}.json`);
    try {
      return await extract(p, out);
    } catch (e) {
      return { compileError: String(e), project: p.entry } as IrProject;
    }
  });
  await Deno.remove(tmp, { recursive: true });

  const histories = new Map<string, SwaggerHistory>();
  const historyFor = async (namespaceRoot: string) => {
    if (!histories.has(namespaceRoot)) {
      histories.set(
        namespaceRoot,
        SwaggerHistory.load(await versionDirs(namespaceRoot)),
      );
    }
    return histories.get(namespaceRoot)!;
  };

  // Build every model, grouped by namespace. TypeSpec first; then Swagger,
  // which only adds resource types TypeSpec doesn't declare.
  const merger = new ModelMerger(filter, failedNamespaces);
  // Every candidate first: which name each instance path gets depends on
  // all of its type's paths, from every project and Swagger folder.
  interface Candidate {
    resource: IrProject["resources"][number];
    ir: IrProject;
    history: SwaggerHistory;
    source: "typespec" | "swagger";
    folderSlug: string;
  }
  const candidates: Candidate[] = [];
  // Every project's and folder's provider operations (§16), TypeSpec first.
  const providerSources: {
    ir: IrProject;
    history: SwaggerHistory;
    source: "typespec" | "swagger";
  }[] = [];
  const build = (
    resource: IrProject["resources"][number],
    ir: IrProject,
    history: SwaggerHistory,
    source: "typespec" | "swagger",
    folderSlug: string,
  ) => {
    candidates.push({ resource, ir, history, source, folderSlug });
  };
  const buildNow = (
    { resource, ir, history, source, folderSlug }: Candidate,
    name: NameEntry,
  ) => {
    // Removed in favour of another model (modelNames.ts replacedBy): not
    // generated, so its file is pruned; the record keeps the name.
    if (name.replacedBy) {
      skipped.push({
        resource: `${resource.provider}/${resource.types.join("/")}`,
        reason: `${name.type} is removed; replaced by ${name.replacedBy}`,
      });
      return;
    }
    let built;
    try {
      built = buildAzureModel({
        resource,
        types: ir.types,
        namespaceVersions: ir.namespaceVersions,
        history,
        name: {
          extension: extensionOf(name.type),
          slug: name.type.split("/")[3],
          fileName: name.file,
        },
        publishedMethods: name.methods,
      });
    } catch (e) {
      errors.push(`${resource.provider}/${resource.types.join("/")}: ${e}`);
      failedNamespaces.add(folderSlug);
      failedNamespaces.add(namespaceSlug(resource.provider));
      return;
    }
    if ("skipped" in built) {
      skipped.push({ resource: built.key, reason: built.skipped });
      return;
    }
    merger.add(built, source);
  };

  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    const ir = irs[i];
    if (ir.compileError) {
      errors.push(
        `${ir.project ?? p.entry}: ${ir.compileError.split("\n")[0]}`,
      );
      failedNamespaces.add(p.folderSlug);
      // Its resources (and so their namespaces) are unknown: keep every
      // namespace's existing models this run rather than prune any.
      anyCompileFailure = true;
      continue;
    }
    // A warning means the project's resources may be incomplete: keep the
    // namespace's existing models rather than pruning them as orphans.
    for (const w of ir.warnings) console.warn(`  Warning: ${ir.project}: ${w}`);
    if (ir.warnings.length) {
      failedNamespaces.add(p.folderSlug);
      for (const r of ir.resources) {
        failedNamespaces.add(namespaceSlug(r.provider));
      }
    }
    const history = await historyFor(p.namespaceRoot);
    for (const resource of ir.resources) {
      build(resource, ir, history, "typespec", p.folderSlug);
    }
    providerSources.push({ ir, history, source: "typespec" });
  }

  // Swagger: every namespace folder, including ones with TypeSpec (for types
  // only older Swagger describes).
  const folders = await namespaceFolders(specsRoot);
  console.log(`Reading Swagger for ${folders.length} namespace folder(s)...`);
  for (const f of folders) {
    const history = await historyFor(f.namespaceRoot);
    if (history.versions.size === 0) continue;
    const ir = swaggerToIr(
      history,
      f.namespaceRoot.split("/specification/")[1] ?? f.namespaceRoot,
    );
    for (const resource of ir.resources) {
      build(resource, ir, history, "swagger", f.folderSlug);
    }
    providerSources.push({ ir, history, source: "swagger" });
    // Types the converter dropped are reported like any other skip.
    for (const w of ir.warnings) {
      skipped.push({
        resource: w.split(":")[0],
        reason: w.split(": ").slice(1).join(": "),
      });
    }
    if (history.unresolved.size) {
      console.warn(
        `  Warning: ${ir.project}: ${history.unresolved.size} unresolved Swagger reference(s), e.g. ${
          [...history.unresolved][0]
        }`,
      );
    }
  }
  // A type segment that is a parameter with known values (DNS record sets'
  // {recordType}): one resource, and model, per value (expand.ts).
  for (let i = candidates.length - 1; i >= 0; i--) {
    const c = candidates[i];
    if (!c.resource.segmentValues) continue;
    // Versions first: the history knows the parameterised path
    // (.../{recordType}/...), not each value's.
    const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];
    const versioned = {
      ...c.resource,
      versions: union(
        c.resource.versions,
        c.history.opVersions("GET", c.resource.instancePath),
      ),
      operations: c.resource.operations.map((o) => ({
        ...o,
        versions: union(o.versions, c.history.opVersions(o.verb, o.path)),
      })),
    };
    // Each value only in the versions that list it: DNS's TLSA, DS and NAPTR
    // came later than A or CNAME.
    const [param] = Object.keys(c.resource.segmentValues);
    const byValue = c.history.segmentValueVersions(
      c.resource.instancePath,
      param,
    );
    const at = c.resource.types.indexOf(`{${param}}`);
    const expanded = expandSegmentValues(versioned, c.ir).map((r) => {
      const has = byValue.get(r.types[at]);
      if (!has?.length) return r;
      const keep = (vs: string[]) => vs.filter((v) => has.includes(v));
      return {
        ...r,
        versions: keep(r.versions),
        operations: r.operations.map((o) => ({
          ...o,
          versions: keep(o.versions),
        })),
      };
    });
    candidates.splice(
      i,
      1,
      ...expanded.map((resource) => ({ ...c, resource })),
    );
  }
  // Operations dropped from a TypeSpec project that older API versions still
  // serve stay on its models (carry.ts).
  // Only from the older versions in the project's own folder, and only to a
  // resource the project serves (it has a read): a project that refers to
  // another service's type (Data Migration's SQL virtual machines) must not
  // gain that service's API.
  const olderByKey = new Map<string, Candidate>();
  for (const c of candidates) {
    if (c.source !== "swagger") continue;
    const k = `${c.folderSlug} ${resourceKey(c.resource)}`;
    if (!olderByKey.has(k)) olderByKey.set(k, c);
  }
  let carriedOps = 0;
  for (const c of candidates) {
    if (c.source !== "typespec") continue;
    if (!c.resource.operations.some((o) => o.kind === "read")) continue;
    const older = olderByKey.get(`${c.folderSlug} ${resourceKey(c.resource)}`);
    if (!older) continue;
    const kept = carryOlderOperations(
      c,
      older,
      new Set(c.ir.namespaceVersions),
    );
    if (!kept) continue;
    c.resource = kept.resource;
    c.ir = kept.ir;
    carriedOps += kept.carried.length;
  }
  console.log(`Operations kept from older API versions: ${carriedOps}`);
  // Operations below a resource that no resource claims: methods of the
  // nearest modelled resource (§17).
  // A resource type with no read can't be a model (nothing to read back as
  // state); its operations take the nested route instead (§20): methods of
  // the nearest modelled parent, or of the provider model. Status endpoints
  // and the provider's operations list stay out.
  const { released, sources: releasedSources } = releaseUnreadable(
    candidates,
  );
  const nested = attachNestedOperations(
    candidates.filter((c) => !released.has(c)),
    [...providerSources, ...releasedSources],
  );
  if (Deno.env.get("AZURE_NESTED_SAMPLES")) {
    console.log(JSON.stringify(nested.samples, null, 1));
  }
  console.log(
    `Operations below resources added as methods: ${nested.attached}` +
      (Object.keys(nested.skipped).length
        ? ` (left out: ${
          Object.entries(nested.skipped).map(([why, n]) => `${n} ${why}`)
            .join(", ")
        })`
        : ""),
  );
  const suffixes = assignVariants(
    candidates.map((c) => ({
      key: `${c.resource.provider}/${c.resource.types.join("/")}`,
      instancePath: c.resource.instancePath,
      versions: c.resource.versions.length,
    })),
  );
  // Names: the record of published names wins over the naming rules, so a
  // published model keeps its type whatever the specs now say.
  const namesPath = options.namesPath ?? DEFAULT_NAMES_PATH;
  // Seeded only when there is no record: a record that can't be read or
  // parsed stops generation, since re-seeding could drop names it held.
  let record: NameRecord;
  let recordText: string | null = null;
  try {
    recordText = await Deno.readTextFile(namesPath);
  } catch (e) {
    if (!(e instanceof Deno.errors.NotFound)) throw e;
  }
  if (recordText === null) {
    record = await seedNames(join(options.outputDir, "azure"));
  } else {
    try {
      record = JSON.parse(recordText) as NameRecord;
    } catch (e) {
      throw new Error(`${namesPath} is not valid JSON: ${e}`);
    }
  }
  const badReplacements = replacementErrors(record);
  if (badReplacements.length) {
    throw new Error(`${namesPath}: ${badReplacements.join("; ")}`);
  }
  const keyOf = (c: Candidate) =>
    `${c.resource.provider}/${c.resource.types.join("/")}`;
  const plan = planNames(
    candidates.map((c, i) => {
      const suffix = suffixes[i];
      if (suffix === null) {
        return {
          identity: identity(keyOf(c), c.resource.instancePath),
          proposed: null,
        };
      }
      const slug = (c.resource.slug ?? resourceSlug(c.resource.types)) +
        suffix;
      // The service's spec folder (dns, frontdoor), not the namespace folder
      // under resource-manager/ (Microsoft.Network for all of them).
      const folder = (c.ir.project ?? "").split("/")[0].toLowerCase();
      const ext = extensionSlug(c.resource.provider, c.resource.types, folder);
      return {
        identity: identity(keyOf(c), c.resource.instancePath),
        proposed: {
          type: `@swamp/azure/${ext}/${slug}`,
          file: modelFileName(slug),
        },
      };
    }),
    record,
  );
  errors.push(...plan.errors);
  candidates.forEach((c, i) => {
    const name = plan.names[i];
    if (name === null) {
      skipped.push({
        resource: `${keyOf(c)} at ${c.resource.instancePath}`,
        reason: suffixes[i] === null
          ? "covered by another variant (an extension scope, a parameterised name or a generic parent)"
          : "its name is published for another model (see errors)",
      });
      return;
    }
    buildNow(c, name);
  });
  skipped.push(...merger.skipped);
  errors.push(...merger.errors);
  const byNamespace = merger.byNamespace;
  // The record after this run: every published name, plus the models this
  // run generates for the first time (not every candidate: some are skipped).
  const nextRecord: NameRecord = { ...record };
  const idOfType = new Map(
    Object.entries(record).map(([id, e]) => [e.type, id]),
  );
  for (const models of byNamespace.values()) {
    for (const m of models.values()) {
      // One identity per name: when another spelling of a published resource
      // won this run's merge, it takes over the entry.
      const owner = idOfType.get(m.modelType);
      const prior = record[m.identity]?.methods ??
        (owner !== undefined ? record[owner]?.methods : undefined);
      if (owner !== undefined && owner !== m.identity) delete nextRecord[owner];
      // Method names stay recorded after their operation is gone, so a new
      // operation never takes a removed one's name.
      const methods = { ...prior, ...m.methodNames };
      // A deprecation is set by hand and kept, also when another spelling
      // of the resource takes over the entry.
      const replacedBy = record[m.identity]?.replacedBy ??
        (owner !== undefined ? record[owner]?.replacedBy : undefined);
      nextRecord[m.identity] = {
        type: m.modelType,
        file: m.fileName,
        ...(Object.keys(methods).length ? { methods } : {}),
        ...(replacedBy ? { replacedBy } : {}),
      };
      idOfType.set(m.modelType, m.identity);
    }
  }
  // Provider models (§16): one per extension, for the operations with no
  // resource behind them. TypeSpec first; Swagger adds its older versions,
  // and the operations only older versions have.
  const providerOps = new Map<string, Map<string, ProviderOperation>>();
  for (const s of [...providerSources, ...releasedSources]) {
    const tsVersions = new Set(s.ir.namespaceVersions);
    const folder = (s.ir.project ?? "").split("/")[0].toLowerCase();
    // Provider operations, and the operations below another provider's
    // resource or no modelled one that the nested step hands over (§19).
    const handedOver = (s.ir.nestedOperations ?? []).filter((o) =>
      nested.forProvider.has(o)
    );
    for (const op of [...(s.ir.providerOperations ?? []), ...handedOver]) {
      const classified = classifyProviderPath(op.path);
      const c = classified.provider
        ? classified
        : nested.forProvider.has(op)
        ? providerTarget(op.path)
        : null;
      if (!c) continue;
      const ext = extensionSlug(c.namespace, c.resourceType.split("/"), folder);
      const byKey = providerOps.get(ext) ??
        new Map<string, ProviderOperation>();
      providerOps.set(ext, byKey);
      const key = `${op.verb} ${
        op.path.replace(/\{[^}]+\}/g, "{}").toLowerCase()
      }`;
      const older = s.history.opVersions(op.verb, op.path)
        .filter((v) => !tsVersions.has(v));
      const versions = [...new Set([...op.versions, ...older])].sort()
        .reverse();
      const prev = byKey.get(key);
      if (prev) {
        prev.op = {
          ...prev.op,
          versions: [...new Set([...prev.op.versions, ...versions])].sort()
            .reverse(),
        };
        continue;
      }
      if (!versions.length) continue;
      byKey.set(key, {
        op: { ...op, versions },
        types: s.ir.types,
        namespace: c.namespace,
        resourceType: c.resourceType,
        source: s.source,
      });
    }
  }
  const builtProviders = new Set<string>();
  for (
    const [ext, byKey] of [...providerOps].sort(([a], [b]) =>
      a.localeCompare(b)
    )
  ) {
    merger.seen.add(ext);
    const first = [...byKey.values()].find((o) => o.source === "typespec") ??
      [...byKey.values()][0];
    const namespace = first.namespace;
    const id = providerIdentity(namespace, ext);
    const rec = record[id];
    // Present in the specs whether or not this run writes it: a filtered run
    // must not retire another extension's provider model.
    builtProviders.add(id);
    if (filter && !filter.has(ext)) continue;
    if (rec?.replacedBy) continue;
    // A namespace whose TypeSpec failed keeps its existing provider model:
    // Swagger alone would drop its TypeSpec-only methods.
    if (
      anyCompileFailure || failedNamespaces.has(ext) ||
      failedNamespaces.has(namespaceSlug(namespace))
    ) {
      skipped.push({
        resource: `${namespace}/provider`,
        reason:
          "its namespace's TypeSpec failed this run; the existing model is kept",
      });
      builtProviders.add(id);
      continue;
    }
    const proposed = `@swamp/azure/${ext}/provider`;
    const owner = idOfType.get(rec?.type ?? proposed);
    if (owner !== undefined && owner !== id) {
      errors.push(
        `${id} would be named ${proposed}, which is published for ${owner}; give it a name in codegen/azure/model-names.json`,
      );
      continue;
    }
    const built = buildProviderModel({
      extension: ext,
      namespace,
      operations: [...byKey.values()],
      ...(rec
        ? {
          name: { slug: rec.type.split("/")[3], fileName: rec.file },
          ...(rec.methods ? { publishedMethods: rec.methods } : {}),
        }
        : {}),
    });
    const models = byNamespace.get(ext) ?? new Map<string, AzureModel>();
    if (models.has(built.fileName)) {
      errors.push(
        `name clash in ${ext}: ${built.modelType} and ${
          models.get(built.fileName)!.modelType
        } both map to ${built.fileName}`,
      );
      continue;
    }
    models.set(built.fileName, built);
    byNamespace.set(ext, models);
    const methods = { ...rec?.methods, ...built.methodNames };
    nextRecord[id] = {
      type: built.modelType,
      file: built.fileName,
      ...(Object.keys(methods).length ? { methods } : {}),
    };
    idOfType.set(built.modelType, id);
    builtProviders.add(id);
  }

  // A model is retired only when its namespace's specs were read in full: a
  // project that failed to compile hides its models without removing them
  // (those files are kept anyway). Only files on disk are kept.
  const retired: NameEntry[] = [];
  const newlyRetired: NameEntry[] = [];
  const retiredFiles = new Map<string, string[]>();
  for (const id of plan.retired) {
    // A provider model is no candidate: it is retired only when no operation
    // of its extension is left.
    if (builtProviders.has(id)) continue;
    const e = record[id];
    const ext = extensionOf(e.type);
    const base = namespaceSlug(id.split(/[/ ]/)[0]);
    if (
      anyCompileFailure || failedNamespaces.has(base) ||
      failedNamespaces.has(ext)
    ) {
      continue;
    }
    if (
      !(await exists(
        join(options.outputDir, "azure", ext, "extensions/models", e.file),
      ))
    ) {
      continue;
    }
    retired.push(e);
    retiredFiles.set(ext, [...(retiredFiles.get(ext) ?? []), e.file]);
    // Reported once, by the run that retires it; the record remembers.
    if (!e.retired) newlyRetired.push(e);
    nextRecord[id] = { ...e, retired: true };
  }
  // A replacement this run retires: reported now, not by the next run's check
  // of the record (errors fail the run, keeping its output for review).
  for (const err of replacementErrors(nextRecord)) {
    errors.push(`${namesPath}: ${err}`);
  }
  // A filter naming no namespace that exists is a typo, not an empty run.
  const unknown = [...filter ?? []].filter((ns) => !merger.seen.has(ns));
  if (unknown.length) {
    throw new Error(
      `No Azure namespace named ${
        unknown.join(", ")
      } (slugs drop "Microsoft." and are lowercase, e.g. compute)`,
    );
  }
  const sources = { typespec: 0, swagger: 0 };
  for (const models of byNamespace.values()) {
    for (const m of models.values()) {
      if (m.report.source === "swagger") sources.swagger++;
      else sources.typespec++;
    }
  }
  console.log(
    `Models from TypeSpec: ${sources.typespec}, from Swagger: ${sources.swagger}`,
  );

  const now = new Date();
  const datePrefix = `${now.getFullYear()}.${
    String(now.getMonth() + 1).padStart(2, "0")
  }.${String(now.getDate()).padStart(2, "0")}`;
  const placeholder = "VERSION_PLACEHOLDER";
  const libSource = await formatCode(generateAzureLibFile());

  // Models removed in favour of another (replacedBy) whose file is still on
  // disk, by extension; each extension's loop below reports the ones it
  // prunes, in its release notes and the report.
  const removedFrom = new Map<string, NameEntry[]>();
  for (const e of Object.values(record)) {
    if (!e.replacedBy || e.retired) continue;
    const ext = extensionOf(e.type);
    if (filter && !filter.has(ext)) continue;
    if (
      await exists(
        join(options.outputDir, "azure", ext, "extensions/models", e.file),
      )
    ) {
      removedFrom.set(ext, [...(removedFrom.get(ext) ?? []), e]);
    }
  }
  const overLimit = fileLimitError(
    [...byNamespace].map(([ns, m]) => ({
      name: ns,
      models: m.size,
      retired: retiredFiles.get(ns)?.length ?? 0,
    })),
  );
  if (overLimit) throw new Error(overLimit);
  const namespaces = new Map<string, AzureNamespaceResult>();
  const reports: AzureModelReport[] = [];
  const report: ChangeReport = {
    changes: [],
    newModels: [],
    retired: newlyRetired.map((e) => e.type),
    removed: [],
  };
  for (
    const [ns, modelMap] of [...byNamespace].sort(([a], [b]) =>
      a.localeCompare(b)
    )
  ) {
    const outDir = join(options.outputDir, "azure", ns);
    const extensionName = `@swamp/azure/${ns}`;
    let libChanged = true;
    try {
      libChanged =
        (await Deno.readTextFile(join(outDir, AZURE_LIB_PATH))) !== libSource;
    } catch {
      // New namespace.
    }

    const models: AzureGeneratedFile[] = [];
    const modelChanges: AzureModelChange[] = [];
    const sorted = [...modelMap.values()].sort((a, b) =>
      a.fileName.localeCompare(b.fileName)
    );
    for (const m of sorted) {
      const filePath = `extensions/models/${m.fileName}`;
      const result = await computeModelVersion(
        outDir,
        filePath,
        datePrefix,
        m.render(placeholder),
        placeholder,
      );
      let { version, status } = result;
      if (libChanged && status === "unchanged" && result.existingContent) {
        const existing = result.existingContent.match(
          /version:\s*"(\d{4}\.\d{2}\.\d{2})\.(\d+)"/,
        );
        version = existing && existing[1] === datePrefix
          ? `${datePrefix}.${parseInt(existing[2], 10) + 1}`
          : `${datePrefix}.1`;
        status = "changed";
      }
      // What changed, said in the upgrade entry: the shared entry lists
      // top-level arguments only, which says nothing of a new method or a
      // nested field.
      const note = status !== "changed" || !result.existingContent
        ? undefined
        : result.status === "unchanged"
        ? "The shared library changed; the model itself is unchanged"
        : upgradeNote(result.existingContent, m.render(version));
      const upgrades = computeUpgradesBlock(
        status,
        version,
        result.existingContent,
        m.globalArgNames,
        note,
      );
      const sourceCode = m.render(version, upgrades);
      models.push({ filePath, sourceCode });
      // Only a model this run rewrites can have changed for its users.
      if (status === "new") {
        report.newModels.push(m.modelType);
      } else if (status === "changed" && result.existingContent) {
        const change = compareModel(
          m.modelType,
          result.existingContent,
          sourceCode,
        );
        if (change) report.changes.push(change);
      }
      modelChanges.push({ fileName: m.fileName, status });
      reports.push(m.report);
    }

    // A namespace whose project failed keeps the models it can't regenerate.
    // ...and so does one whose published models are gone from the specs.
    const keptModelFileNames: string[] = [...(retiredFiles.get(ns) ?? [])];
    // An extension split out of a namespace (network-dns) is protected when
    // its namespace failed.
    const baseFailed = sorted.some((m) =>
      failedNamespaces.has(namespaceSlug(m.key.split("/")[0]))
    );
    if (failedNamespaces.has(ns) || baseFailed || anyCompileFailure) {
      const generated = new Set(sorted.map((m) => m.fileName));
      try {
        for await (const e of Deno.readDir(join(outDir, "extensions/models"))) {
          if (
            e.isFile && e.name.endsWith(".ts") && !generated.has(e.name) &&
            !keptModelFileNames.includes(e.name)
          ) {
            keptModelFileNames.push(e.name);
          }
        }
      } catch {
        // Nothing on disk yet.
      }
      keptModelFileNames.sort();
    }

    // The README's example is a resource model when the extension has one.
    const example = sorted.find((m) => !m.key.endsWith("/provider")) ??
      sorted[0];
    const armNamespace = example.key.split("/")[0];
    const readmeFile = {
      filePath: "README.md",
      sourceCode: generateAzureReadme(
        armNamespace,
        extensionName,
        example.modelType,
      ),
    };
    const licenseFile = {
      filePath: "LICENSE.txt",
      sourceCode: generateLicense(),
    };
    let readmeChanged = true;
    let licenseChanged = true;
    try {
      readmeChanged = (await Deno.readTextFile(join(outDir, "README.md"))) !==
        await formatFile(readmeFile.sourceCode, ".md");
    } catch {
      // New namespace.
    }
    try {
      licenseChanged =
        (await Deno.readTextFile(join(outDir, "LICENSE.txt"))) !==
          licenseFile.sourceCode;
    } catch {
      // New namespace.
    }

    const added = modelChanges.filter((c) => c.status === "new").map((c) =>
      c.fileName.replace(".ts", "")
    );
    const updated = modelChanges.filter((c) => c.status === "changed").map((
      c,
    ) => c.fileName.replace(".ts", ""));
    const notes: string[] = [];
    if (added.length) notes.push(`- Added: ${added.join(", ")}`);
    if (updated.length) notes.push(`- Updated: ${updated.join(", ")}`);
    // Removed this run: its file is on disk and this run prunes it (a
    // namespace whose project failed keeps it, so it isn't removed yet).
    for (const e of removedFrom.get(ns) ?? []) {
      if (keptModelFileNames.includes(e.file)) continue;
      notes.push(`- Removed: ${e.type}; use ${e.replacedBy}`);
      report.removed!.push({ type: e.type, replacedBy: e.replacedBy! });
    }

    const manifestInput = {
      name: extensionName,
      version: placeholder,
      license: FIRST_PARTY_LICENSE,
      description: `Azure ${armNamespace} infrastructure models`,
      labels: ["azure", "microsoft-azure", ns, "cloud", "infrastructure"],
      modelFiles: [...sorted.map((m) => m.fileName), ...keptModelFileNames]
        .sort(),
      additionalFiles: ["LICENSE.txt", "README.md"],
      releaseNotes: notes.join("\n"),
      repository: "https://github.com/swamp-club/swamp-extensions",
      platforms: [],
    };
    const hasChangedModels = modelChanges.some((c) => c.status !== "unchanged");
    const manifestVersion = await computeManifestVersion(
      outDir,
      "manifest.yaml",
      datePrefix,
      generateManifest(manifestInput),
      placeholder,
      hasChangedModels,
    );

    namespaces.set(ns, {
      namespace: ns,
      models,
      libFile: { filePath: AZURE_LIB_PATH, sourceCode: libSource },
      manifest: {
        filePath: "manifest.yaml",
        sourceCode: generateManifest({
          ...manifestInput,
          version: manifestVersion,
        }),
      },
      readmeFile,
      licenseFile,
      denoConfigFile: {
        filePath: "deno.json",
        sourceCode: generateAzureDenoConfig(),
      },
      modelChanges,
      keptModelFileNames,
      hasChanges: hasChangedModels || libChanged || readmeChanged ||
        licenseChanged,
    });
  }

  const namesSource = renderNames(nextRecord);
  let namesChanged = true;
  try {
    namesChanged = (await Deno.readTextFile(namesPath)) !== namesSource;
  } catch {
    // No record yet.
  }
  return {
    datePrefix,
    specsCommit,
    namespaces,
    skipped,
    errors,
    reports,
    names: { path: namesPath, sourceCode: namesSource, changed: namesChanged },
    retired,
    changeReport: report,
  };
}
