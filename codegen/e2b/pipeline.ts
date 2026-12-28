// E2B model generation pipeline.
// Fetches the API documents from E2B's public repository, checks that every
// sandbox operation is either used or deliberately skipped, and generates the
// extension models. See codegen/designs/e2b.md.

import { dirname } from "@std/path";
import { parse } from "@std/yaml";
import {
  generateDescription,
  generateReadme,
  LABELS,
  RELEASE_NOTES,
} from "./docs.ts";
import {
  checkCoverage,
  type E2bSchema,
  EXTENSION_NAME,
  generateE2bLibFile,
  generateE2bModel,
  globalArgs,
  LIB_FILES,
  MODEL_NAMES,
} from "./generator.ts";
import { generateE2bDenoConfig } from "../shared/denoConfigGenerator.ts";
import {
  FIRST_PARTY_LICENSE,
  generateLicense,
} from "../shared/licenseGenerator.ts";
import { generateManifest } from "../shared/manifestGenerator.ts";
import { computeUpgradesBlock } from "../shared/upgradesGenerator.ts";
import {
  computeManifestVersion,
  computeModelVersion,
  formatFile,
} from "../shared/version.ts";

const SPEC_REPO = "e2b-dev/E2B";
const FETCH_TIMEOUT_MS = 60_000;
const DEFAULT_SCHEMA_PATH =
  new URL("../schemas/e2b.json", import.meta.url).pathname;
const PLACEHOLDER = "VERSION_PLACEHOLDER";

export interface GeneratedFile {
  filePath: string;
  sourceCode: string;
}

export interface E2bGenerationResult {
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

export async function fetchE2bSchema(options?: {
  outputPath?: string;
}): Promise<void> {
  const outputPath = options?.outputPath ?? DEFAULT_SCHEMA_PATH;
  console.log("Fetching the E2B API documents...");
  // Always the newest commit, since finding changes is the point, but a known
  // one: every file comes from it, and the release notes name it.
  const revision = await fetchText(
    `https://api.github.com/repos/${SPEC_REPO}/commits/main`,
    { Accept: "application/vnd.github.sha" },
  );
  if (!/^[0-9a-f]{40}$/.test(revision)) {
    throw new Error(`GitHub returned no commit for ${SPEC_REPO}`);
  }
  const source =
    `https://raw.githubusercontent.com/${SPEC_REPO}/${revision}/spec`;
  console.log(`  Source: ${source}`);
  const [api, envd, process, volumes] = await Promise.all(
    [
      "openapi.yml",
      "envd/envd.yaml",
      "envd/process/process.proto",
      "openapi-volumecontent.yml",
    ].map(
      (name) => fetchText(`${source}/${name}`),
    ),
  );
  const schema = {
    revision,
    api: parse(api),
    envd: parse(envd),
    volumes: parse(volumes),
    process,
  } as E2bSchema;
  const paths = Object.keys(schema.api?.paths ?? {}).length;
  if (paths === 0) throw new Error("The E2B document has no operations");
  await Deno.mkdir(dirname(outputPath), { recursive: true });
  await Deno.writeTextFile(outputPath, JSON.stringify(schema, null, 2) + "\n");
  console.log(`Schema fetch complete: ${paths} paths`);
  console.log(`  Output: ${outputPath}`);
}

async function readOrNull(path: string): Promise<string | null> {
  try {
    return await Deno.readTextFile(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return null;
    throw error;
  }
}

export async function generateE2bModels(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<E2bGenerationResult> {
  const { outputDir } = options;
  const schema = JSON.parse(
    await Deno.readTextFile(options.schemaPath ?? DEFAULT_SCHEMA_PATH),
  ) as E2bSchema;

  const now = new Date();
  const datePrefix = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join(".");

  const errors = checkCoverage(schema);
  const models: GeneratedFile[] = [];
  const modelChanges: E2bGenerationResult["modelChanges"] = [];
  const modelFiles: string[] = [];

  for (const model of MODEL_NAMES) {
    const fileName = `${model}.ts`;
    const filePath = `extensions/models/${fileName}`;
    try {
      const { version, status, existingContent } = await computeModelVersion(
        outputDir,
        filePath,
        datePrefix,
        generateE2bModel({ model, schema, version: PLACEHOLDER }),
        PLACEHOLDER,
      );
      const upgradesBlock = computeUpgradesBlock(
        status,
        version,
        existingContent,
        Object.keys(globalArgs(schema, model)),
      );
      models.push({
        filePath,
        sourceCode: generateE2bModel({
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
      sourceCode: generateE2bLibFile(name),
    })),
    { filePath: "README.md", sourceCode: generateReadme(schema) },
    { filePath: "LICENSE.txt", sourceCode: generateLicense() },
    { filePath: "deno.json", sourceCode: generateE2bDenoConfig() },
  ];
  // Files on disk were formatted after writing, so format before comparing.
  let hasChanges = modelChanges.some((c) => c.status !== "unchanged");
  for (const { filePath, sourceCode } of supportFiles) {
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
  if (hasChanges && notes.length === 0) {
    notes.push("- Updated: shared code or documentation");
  }
  if (schema.revision) {
    notes.push(`- Generated from ${SPEC_REPO}@${schema.revision.slice(0, 12)}`);
  }
  const manifestSource = (version: string) =>
    generateManifest({
      name: EXTENSION_NAME,
      version,
      license: FIRST_PARTY_LICENSE,
      description: generateDescription(),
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
