// exe.dev model generation pipeline.
// Fetches the SDK sources that stand in for an API spec, checks that every
// command and flag is either generated or deliberately skipped, and generates
// the extension models. See codegen/designs/exe-dev.md.

import { dirname } from "@std/path";
import {
  EXTENSION_NAME,
  generateExeDevModel,
  globalArgNames,
  modelFile,
  type ModelName,
  responseType,
} from "./extensionModelGenerator.ts";
import { generateExeDevLibFile, LIB_FILES } from "./libGenerator.ts";
import {
  type CommandUse,
  DOCUMENTED_COMMANDS,
  MODELS,
  SKIPPED_COMMANDS,
} from "./resources.ts";
import { parseSdk } from "./schemaParser.ts";
import type { ExeDevSchema } from "./types.ts";
import { generateExeDevDenoConfig } from "../shared/denoConfigGenerator.ts";
import {
  FIRST_PARTY_LICENSE,
  generateLicense,
} from "../shared/licenseGenerator.ts";
import {
  generateDescription,
  generateReadme,
  LABELS,
  RELEASE_NOTES,
} from "./docs.ts";
import { generateManifest } from "../shared/manifestGenerator.ts";
import { computeUpgradesBlock } from "../shared/upgradesGenerator.ts";
import {
  computeManifestVersion,
  computeModelVersion,
  formatFile,
} from "../shared/version.ts";

const SDK_REPO = "boldsoftware/exe-sdk-js";
const FETCH_TIMEOUT_MS = 60_000;
const DEFAULT_SCHEMA_PATH =
  new URL("../schemas/exe-dev.json", import.meta.url).pathname;
const PLACEHOLDER = "VERSION_PLACEHOLDER";

export interface GeneratedFile {
  filePath: string;
  sourceCode: string;
}

export interface ExeDevGenerationResult {
  version: string;
  models: GeneratedFile[];
  /** Library files, README, license and deno.json */
  supportFiles: GeneratedFile[];
  manifest: GeneratedFile;
  errors: string[];
  modelChanges: { fileName: string; status: string }[];
}

async function fetchText(
  url: string,
  headers: Record<string, string> = {},
): Promise<string> {
  const resp = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!resp.ok) {
    await resp.body?.cancel();
    throw new Error(`Failed to download ${url}: ${resp.status}`);
  }
  return await resp.text();
}

export async function fetchExeDevSchema(options?: {
  outputPath?: string;
}): Promise<void> {
  const outputPath = options?.outputPath ?? DEFAULT_SCHEMA_PATH;
  console.log("Fetching the exe.dev SDK sources...");
  // Always the newest commit, since finding changes is the point, but a known
  // one: both files come from it, and the release notes name it.
  const revision = await fetchText(
    `https://api.github.com/repos/${SDK_REPO}/commits/main`,
    { Accept: "application/vnd.github.sha" },
  );
  if (!/^[0-9a-f]{40}$/.test(revision)) {
    throw new Error(`GitHub returned no commit for ${SDK_REPO}`);
  }
  const source =
    `https://raw.githubusercontent.com/${SDK_REPO}/${revision}/src`;
  console.log(`  Source: ${source}`);
  const [commands, types] = await Promise.all(
    ["commands.gen.ts", "types.ts"].map((name) =>
      fetchText(`${source}/${name}`)
    ),
  );
  const schema = { ...parseSdk(commands, types, source), revision };
  await Deno.mkdir(dirname(outputPath), { recursive: true });
  await Deno.writeTextFile(outputPath, JSON.stringify(schema, null, 2) + "\n");
  console.log(
    `Schema fetch complete: ${Object.keys(schema.commands).length} commands, ` +
      `${Object.keys(schema.types).length} response types`,
  );
  console.log(`  Output: ${outputPath}`);
}

/**
 * Checks the resource table against the schema, both ways: nothing new goes
 * unnoticed, and nothing the runtime relies on has gone. One error each.
 */
export function checkCoverage(
  schema: ExeDevSchema,
  models: Record<string, Record<string, CommandUse>> = MODELS,
  skipped: Record<string, string> = SKIPPED_COMMANDS,
  documented: Record<string, string> = DOCUMENTED_COMMANDS,
): string[] {
  const errors: string[] = [];
  const claimed = new Set<string>();
  for (const [model, commands] of Object.entries(models)) {
    for (const [path, use] of Object.entries(commands)) {
      claimed.add(path);
      const command = schema.commands[path];
      if (path in documented) {
        if (command) {
          errors.push(
            `coverage: the SDK now has "${path}"; take it out of ` +
              `DOCUMENTED_COMMANDS and account for its flags`,
          );
        }
        continue;
      }
      if (!command) {
        errors.push(`coverage: ${model} uses "${path}", which is gone`);
        continue;
      }
      const known = [...(use.used ?? []), ...Object.keys(use.ignored ?? {})];
      for (const flag of known) {
        if (!command.flags[flag]) {
          errors.push(`coverage: "${path}" no longer has --${flag}`);
        }
      }
      if (!use.generated) {
        for (const flag of Object.keys(command.flags)) {
          if (!known.includes(flag)) {
            errors.push(
              `coverage: "${path}" has a new flag --${flag}; use or ignore ` +
                `it in codegen/exe-dev/resources.ts`,
            );
          }
        }
      }
      const fields = use.reads?.length
        ? responseType(schema, path).properties ?? {}
        : {};
      for (const field of use.reads ?? []) {
        if (!fields[field]) {
          errors.push(`coverage: "${path}" no longer returns ${field}`);
        }
      }
    }
  }
  for (const path of Object.keys(skipped)) {
    if (!schema.commands[path]) {
      errors.push(`coverage: "${path}" is in the skip list but gone`);
    }
    if (claimed.has(path)) {
      errors.push(`coverage: "${path}" is both generated and skipped`);
    }
  }
  for (const path of Object.keys(schema.commands)) {
    if (!claimed.has(path) && !(path in skipped)) {
      errors.push(
        `coverage: "${path}" is not generated or skipped; add it to ` +
          `codegen/exe-dev/resources.ts`,
      );
    }
  }
  return errors;
}

async function readOrNull(path: string): Promise<string | null> {
  try {
    return await Deno.readTextFile(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return null;
    throw error;
  }
}

export async function generateExeDevModels(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<ExeDevGenerationResult> {
  const { outputDir } = options;
  const schema = JSON.parse(
    await Deno.readTextFile(options.schemaPath ?? DEFAULT_SCHEMA_PATH),
  ) as ExeDevSchema;

  const now = new Date();
  const datePrefix = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join(".");

  const errors = checkCoverage(schema);
  const models: GeneratedFile[] = [];
  const modelChanges: ExeDevGenerationResult["modelChanges"] = [];
  const modelFiles: string[] = [];

  for (const model of Object.keys(MODELS) as ModelName[]) {
    const fileName = modelFile(model);
    const filePath = `extensions/models/${fileName}`;
    try {
      const { version, status, existingContent } = await computeModelVersion(
        outputDir,
        filePath,
        datePrefix,
        generateExeDevModel({ model, schema, version: PLACEHOLDER }),
        PLACEHOLDER,
      );
      const upgradesBlock = computeUpgradesBlock(
        status,
        version,
        existingContent,
        globalArgNames(schema, model),
      );
      models.push({
        filePath,
        sourceCode: generateExeDevModel({
          model,
          schema,
          version,
          upgradesBlock,
        }),
      });
      modelChanges.push({ fileName, status });
      modelFiles.push(fileName);
    } catch (error) {
      errors.push(
        `${model}: ${error instanceof Error ? error.message : error}`,
      );
      // Keep the previous file in the manifest, so a failed run cannot
      // quietly unpublish the model. The error still fails the run.
      if (await readOrNull(`${outputDir}/${filePath}`) !== null) {
        modelFiles.push(fileName);
      }
    }
  }

  const supportFiles: GeneratedFile[] = [
    ...LIB_FILES.map((name) => ({
      filePath: `extensions/models/_lib/${name}`,
      sourceCode: generateExeDevLibFile(name),
    })),
    { filePath: "README.md", sourceCode: generateReadme(schema) },
    { filePath: "LICENSE.txt", sourceCode: generateLicense() },
    { filePath: "deno.json", sourceCode: generateExeDevDenoConfig() },
  ];
  // Files on disk were formatted after writing, so format before comparing.
  let hasChanges = modelChanges.some((c) => c.status !== "unchanged");
  for (const { filePath, sourceCode } of supportFiles) {
    if (filePath === "deno.json") continue;
    const extension = filePath.slice(filePath.lastIndexOf("."));
    const candidate = extension === ".txt"
      ? sourceCode
      : await formatFile(sourceCode, extension);
    if (await readOrNull(`${outputDir}/${filePath}`) !== candidate) {
      hasChanges = true;
    }
  }

  const notes = (["new", "changed"] as const).flatMap((status) => {
    const names = modelChanges.filter((c) => c.status === status)
      .map((c) => c.fileName.replace(".ts", "").replaceAll("_", "-"));
    const label = status === "new" ? "Added" : "Updated";
    return names.length ? [`- ${label}: ${names.join(", ")}`] : [];
  });
  if (schema.revision) {
    notes.push(`- Generated from ${SDK_REPO}@${schema.revision.slice(0, 12)}`);
  }
  const manifestSource = (version: string) =>
    generateManifest({
      name: EXTENSION_NAME,
      version,
      license: FIRST_PARTY_LICENSE,
      description: generateDescription(schema),
      labels: LABELS,
      modelFiles: modelFiles.sort(),
      additionalFiles: ["LICENSE.txt", "README.md"],
      releaseNotes: modelChanges.every((c) => c.status === "new")
        ? [RELEASE_NOTES, ...notes.slice(1)].join("\n")
        : notes.join("\n"),
      repository: "https://github.com/swamp-club/swamp-extensions",
      platforms: [],
    });
  const version = await computeManifestVersion(
    outputDir,
    "manifest.yaml",
    datePrefix,
    manifestSource(PLACEHOLDER),
    PLACEHOLDER,
    hasChanges,
  );
  return {
    version,
    models,
    supportFiles,
    manifest: {
      filePath: "manifest.yaml",
      sourceCode: manifestSource(version),
    },
    errors,
    modelChanges,
  };
}
