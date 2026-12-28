// Puts the files of @swamp/vercel/sandboxes together.

import type {
  VercelGeneratedFile,
  VercelModelChange,
  VercelServiceResult,
} from "../pipeline.ts";
import { generateVercelDenoConfig } from "../../shared/denoConfigGenerator.ts";
import {
  FIRST_PARTY_LICENSE,
  generateLicense,
} from "../../shared/licenseGenerator.ts";
import { generateManifest } from "../../shared/manifestGenerator.ts";
import { computeUpgradesBlock } from "../../shared/upgradesGenerator.ts";
import {
  computeManifestVersion,
  computeModelVersion,
  formatFile,
} from "../../shared/version.ts";
import {
  generateDescription,
  generateReadme,
  LABELS,
  RELEASE_NOTES,
} from "./docs.ts";
import {
  EXTENSION_NAME,
  generateSandboxLibFile,
  generateSandboxModel,
  globalArgs,
  LIB_FILES,
  MODEL_NAMES,
  type Spec,
} from "./generator.ts";

const PLACEHOLDER = "VERSION_PLACEHOLDER";

/** Whether the spec knows sandboxes at all, which the ones in tests may not. */
export const hasSandboxes = (spec: Spec) =>
  Object.keys(spec.paths ?? {}).some((path) =>
    /^\/v\d+\/sandboxes\b/.test(path)
  );

/** Whether a generated file differs from the formatted one on disk. */
async function differs(
  outputDir: string,
  { filePath, sourceCode }: VercelGeneratedFile,
): Promise<boolean> {
  try {
    const existing = await Deno.readTextFile(`${outputDir}/${filePath}`);
    const extension = filePath.slice(filePath.lastIndexOf("."));
    return existing !==
      (extension === ".txt"
        ? sourceCode
        : await formatFile(sourceCode, extension));
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return true;
    throw error;
  }
}

export async function generateSandboxes(
  spec: Spec,
  outputDir: string,
  datePrefix: string,
): Promise<VercelServiceResult> {
  const models: VercelGeneratedFile[] = [];
  const modelChanges: VercelModelChange[] = [];
  for (const model of MODEL_NAMES) {
    const fileName = `${model}.ts`;
    const filePath = `extensions/models/${fileName}`;
    const { version, status, existingContent } = await computeModelVersion(
      outputDir,
      filePath,
      datePrefix,
      generateSandboxModel({ spec, model, version: PLACEHOLDER }),
      PLACEHOLDER,
    );
    const upgradesBlock = computeUpgradesBlock(
      status,
      version,
      existingContent,
      Object.keys(globalArgs(spec, model)),
    );
    models.push({
      filePath,
      sourceCode: generateSandboxModel({ spec, model, version, upgradesBlock }),
    });
    modelChanges.push({ fileName, status });
  }

  const libFiles = LIB_FILES.map((name) => ({
    filePath: `extensions/models/_lib/${name}`,
    sourceCode: generateSandboxLibFile(name),
  }));
  const readmeFile = {
    filePath: "README.md",
    sourceCode: generateReadme(spec),
  };
  const licenseFile = {
    filePath: "LICENSE.txt",
    sourceCode: generateLicense(),
  };
  let hasChanges = modelChanges.some(({ status }) => status !== "unchanged");
  for (const file of [...libFiles, readmeFile, licenseFile]) {
    if (await differs(outputDir, file)) hasChanges = true;
  }

  const isNew = modelChanges.every(({ status }) => status === "new");
  const updated = modelChanges.filter(({ status }) => status !== "unchanged")
    .map(({ fileName, status }) =>
      `- ${status === "new" ? "Added" : "Updated"}: ${
        fileName.replace(".ts", "")
      }`
    ).join("\n");
  const manifestSource = (version: string) =>
    generateManifest({
      name: EXTENSION_NAME,
      version,
      license: FIRST_PARTY_LICENSE,
      description: generateDescription(spec),
      labels: LABELS,
      modelFiles: MODEL_NAMES.map((model) => `${model}.ts`),
      additionalFiles: ["LICENSE.txt", "README.md"],
      releaseNotes: isNew
        ? RELEASE_NOTES
        : updated || "- Updated: shared code or documentation",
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
    serviceName: "sandboxes",
    models,
    libFiles,
    manifest: {
      filePath: "manifest.yaml",
      sourceCode: manifestSource(version),
    },
    readmeFile,
    licenseFile,
    denoConfigFile: {
      filePath: "deno.json",
      sourceCode: generateVercelDenoConfig(),
    },
    modelChanges,
    hasChanges,
  };
}
