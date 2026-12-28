// generate-models command implementation

import { typeNameToServiceName } from "../aws/extensionModelGenerator.ts";
import { generateAwsModels } from "../aws/pipeline.ts";
import { generateAzureModels } from "../azure/pipeline.ts";
import { isBreaking, renderChangeReport } from "../azure/changeReport.ts";
import { generateCloudflareModels } from "../cloudflare/pipeline.ts";
import { generateDigitalOceanModels } from "../digitalocean/pipeline.ts";
import { generateDaytonaModels } from "../daytona/pipeline.ts";
import { generateE2bModels } from "../e2b/pipeline.ts";
import { generateExeDevModels } from "../exe-dev/pipeline.ts";
import { generateGcpModels, SKIP_APIS } from "../gcp/pipeline.ts";
import { GCP_MEDIA_LIB_PATH } from "../gcp/mediaLibGenerator.ts";
import { generateHetznerModels } from "../hetzner/pipeline.ts";
import { generateTailscaleModels } from "../tailscale/pipeline.ts";
import { generateVercelModels } from "../vercel/pipeline.ts";
import { GENERATED_MANIFEST_HEADER } from "../shared/manifestGenerator.ts";
import { stripReleaseNotes } from "../shared/version.ts";

/**
 * Remove .ts files in `modelsDir` that generation no longer produces
 * (typically because the schema dropped the resource). Test files are left
 * alone. Without this, stale
 * files sit in the repo with outdated codegen output. Callers skip it when
 * generation reported errors, so a model that failed to generate keeps its
 * last good file instead of being deleted.
 */
export async function pruneOrphanModels(
  modelsDir: string,
  generatedFileNames: Set<string>,
  label: string,
): Promise<void> {
  try {
    for await (const entry of Deno.readDir(modelsDir)) {
      if (
        entry.isFile && entry.name.endsWith(".ts") &&
        !entry.name.endsWith("_test.ts") &&
        !generatedFileNames.has(entry.name)
      ) {
        await Deno.remove(`${modelsDir}/${entry.name}`);
        console.log(`  [${label}] removed orphan model: ${entry.name}`);
      }
    }
  } catch (error) {
    // extensions/models/ doesn't exist yet — nothing to prune
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
}

/**
 * Remove service directories in `providerDir` that generation no longer
 * produces (every resource type in the service was dropped by the schema).
 * `pruneOrphanModels` only cleans files inside services that still exist, so
 * without this a fully dropped service sits in the repo forever, pinned to
 * whatever dependencies it was last generated with. Only directories whose
 * manifest carries the auto-generated header are removed; anything else is
 * left alone. Callers include errored services in `keepServiceNames` so a
 * service that failed to generate keeps its last good output, and skip this
 * entirely on filtered runs, which only produce a subset of services.
 * Returns the names of the removed directories.
 */
export async function pruneOrphanServices(
  providerDir: string,
  keepServiceNames: Set<string>,
  label: string,
): Promise<string[]> {
  const removed: string[] = [];
  try {
    for await (const entry of Deno.readDir(providerDir)) {
      if (!entry.isDirectory || keepServiceNames.has(entry.name)) continue;
      const serviceDir = `${providerDir}/${entry.name}`;
      let manifest: string;
      try {
        manifest = await Deno.readTextFile(`${serviceDir}/manifest.yaml`);
      } catch (error) {
        if (error instanceof Deno.errors.NotFound) continue;
        throw error;
      }
      if (!manifest.startsWith(GENERATED_MANIFEST_HEADER)) continue;
      await Deno.remove(serviceDir, { recursive: true });
      removed.push(entry.name);
      console.log(`  [${label}] removed orphan service: ${entry.name}`);
    }
  } catch (error) {
    // The provider directory doesn't exist yet — nothing to prune
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
  return removed.sort();
}

/**
 * Remove the generated GCP service directories of retired APIs (`retired`,
 * the pipeline's SKIP_APIS), and name every other generated directory this
 * run produced nothing for. A GCP service is never pruned just because its
 * schema is missing: a fetch can fail for a moment, and a codegen failure
 * must not silently unpublish a service. Retiring one is a deliberate entry
 * in SKIP_APIS. Returns the removed and the stale directory names.
 */
export async function pruneRetiredGcpServices(
  providerDir: string,
  generated: Set<string>,
  retired: Set<string>,
): Promise<{ removed: string[]; stale: string[] }> {
  const keep = new Set<string>();
  const stale: string[] = [];
  try {
    for await (const entry of Deno.readDir(providerDir)) {
      if (!entry.isDirectory || retired.has(entry.name)) continue;
      keep.add(entry.name);
      if (generated.has(entry.name)) continue;
      const manifest = await Deno.readTextFile(
        `${providerDir}/${entry.name}/manifest.yaml`,
      ).catch(() => "");
      if (manifest.startsWith(GENERATED_MANIFEST_HEADER)) {
        stale.push(entry.name);
      }
    }
  } catch (error) {
    // The provider directory doesn't exist yet — nothing to prune
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
  const removed = await pruneOrphanServices(providerDir, keep, "gcp");
  return { removed, stale: stale.sort() };
}

function modelFileNames(models: { filePath: string }[]): Set<string> {
  return new Set(models.map((m) => m.filePath.split("/").pop()!));
}

export async function generateModels(options: {
  provider: string;
  outputDir: string;
  services?: string[];
  schemaPath?: string;
  /** Azure only: where to write the regeneration report. */
  reportFile?: string;
  /** Azure only: the published-name record. */
  namesPath?: string;
}): Promise<void> {
  switch (options.provider) {
    case "aws":
      await generateAwsProvider(options);
      break;
    case "azure":
      await generateAzureProvider(options);
      break;
    case "cloudflare":
      await generateCloudflareProvider(options);
      break;
    case "hetzner":
      await generateHetznerProvider(options);
      break;
    case "digitalocean":
      await generateDigitalOceanProvider(options);
      break;
    case "gcp":
      await generateGcpProvider(options);
      break;
    case "vercel":
      await generateVercelProvider(options);
      break;
    case "tailscale":
      await generateTailscaleProvider(options);
      break;
    case "exe-dev":
      await generateExeDevProvider(options);
      break;
    case "daytona":
      await generateDaytonaProvider(options);
      break;
    case "e2b":
      await generateE2bProvider(options);
      break;
    default:
      throw new Error(
        `Unsupported provider: ${options.provider}. Supported: "aws", "azure", "cloudflare", "gcp", "hetzner", "digitalocean", "vercel", "tailscale", "exe-dev", "e2b", "daytona".`,
      );
  }
}

async function generateHetznerProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const hetznerOutputDir = `${options.outputDir}/hetzner-cloud`;
  console.log(`Generating hetzner models...`);
  console.log(`Output directory: ${hetznerOutputDir}`);

  const {
    version,
    models,
    libFile,
    manifest,
    readmeFile,
    licenseFile,
    denoConfigFile,
    skipped,
    errors,
    modelChanges,
    hasChanges,
  } = await generateHetznerModels({
    outputDir: hetznerOutputDir,
    schemaPath: options.schemaPath,
  });

  // Write the shared lib file
  const libPath = `${hetznerOutputDir}/${libFile.filePath}`;
  const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
  await Deno.mkdir(libDir, { recursive: true });
  await Deno.writeTextFile(libPath, libFile.sourceCode);

  // Write each model file
  for (const model of models) {
    const modelPath = `${hetznerOutputDir}/${model.filePath}`;
    const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
    await Deno.mkdir(modelDir, { recursive: true });
    await Deno.writeTextFile(modelPath, model.sourceCode);
  }

  if (errors.length === 0) {
    await pruneOrphanModels(
      `${hetznerOutputDir}/extensions/models`,
      modelFileNames(models),
      "hetzner",
    );
  }

  // Write README, LICENSE, and deno.json
  await Deno.writeTextFile(
    `${hetznerOutputDir}/README.md`,
    readmeFile.sourceCode,
  );
  await Deno.writeTextFile(
    `${hetznerOutputDir}/LICENSE.txt`,
    licenseFile.sourceCode,
  );
  await Deno.writeTextFile(
    `${hetznerOutputDir}/deno.json`,
    denoConfigFile.sourceCode,
  );

  // Report changes from pipeline
  const changedCount = modelChanges.filter((c) => c.status !== "unchanged")
    .length;
  const unchangedCount = modelChanges.filter((c) => c.status === "unchanged")
    .length;

  // Write manifest only when content actually differs from disk. Note we
  // do *not* gate on hasChanges — that flag tracks model/readme/license
  // deltas only, so a pure manifest edit (e.g. adding `repository:` via a
  // codegen change) would be missed. Strip release notes from both sides
  // so that stale notes from a prior run aren't wiped when no models changed.
  {
    const manifestPath = `${hetznerOutputDir}/${manifest.filePath}`;
    let manifestChanged = true;
    try {
      const existingManifest = await Deno.readTextFile(manifestPath);
      manifestChanged = stripReleaseNotes(existingManifest) !==
        stripReleaseNotes(manifest.sourceCode);
    } catch {
      // File doesn't exist — write it
    }
    if (manifestChanged) {
      await Deno.writeTextFile(manifestPath, manifest.sourceCode);
    }
  }

  // Format generated files with deno fmt
  console.log(`\nFormatting generated files...`);
  const fmtCmd = new Deno.Command("deno", {
    args: ["fmt", "--no-config", hetznerOutputDir],
  });
  const fmtResult = await fmtCmd.output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  console.log(`\nGeneration complete!`);
  console.log(
    `  Models: ${changedCount} changed, ${unchangedCount} unchanged`,
  );
  console.log(`  Manifest: ${hasChanges ? "changed" : "unchanged"}`);
  console.log(`  Skipped: ${skipped.length}`);
  for (const s of skipped) {
    console.log(`    ${s.path}: ${s.reason}`);
  }
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) {
      console.log(`    ${err}`);
    }
  }
  console.log(`  Version: ${version}`);
  console.log(`  Output directory: ${hetznerOutputDir}`);
}

async function generateDigitalOceanProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const doOutputDir = `${options.outputDir}/digitalocean`;
  console.log(`Generating digitalocean models...`);
  console.log(`Output directory: ${doOutputDir}`);

  const {
    version,
    models,
    libFile,
    manifest,
    readmeFile,
    licenseFile,
    denoConfigFile,
    skipped,
    errors,
    modelChanges,
    hasChanges,
  } = await generateDigitalOceanModels({
    outputDir: doOutputDir,
    schemaPath: options.schemaPath,
  });

  // Write the shared lib file
  const libPath = `${doOutputDir}/${libFile.filePath}`;
  const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
  await Deno.mkdir(libDir, { recursive: true });
  await Deno.writeTextFile(libPath, libFile.sourceCode);

  // Write each model file
  for (const model of models) {
    const modelPath = `${doOutputDir}/${model.filePath}`;
    const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
    await Deno.mkdir(modelDir, { recursive: true });
    await Deno.writeTextFile(modelPath, model.sourceCode);
  }

  if (errors.length === 0) {
    await pruneOrphanModels(
      `${doOutputDir}/extensions/models`,
      modelFileNames(models),
      "digitalocean",
    );
  }

  // Write README, LICENSE, and deno.json
  await Deno.writeTextFile(
    `${doOutputDir}/README.md`,
    readmeFile.sourceCode,
  );
  await Deno.writeTextFile(
    `${doOutputDir}/LICENSE.txt`,
    licenseFile.sourceCode,
  );
  await Deno.writeTextFile(
    `${doOutputDir}/deno.json`,
    denoConfigFile.sourceCode,
  );

  // Report changes from pipeline
  const changedCount = modelChanges.filter((c) => c.status !== "unchanged")
    .length;
  const unchangedCount = modelChanges.filter((c) => c.status === "unchanged")
    .length;

  // Write manifest only when content actually differs from disk. Note we
  // do *not* gate on hasChanges — that flag tracks model/readme/license
  // deltas only, so a pure manifest edit (e.g. adding `repository:` via a
  // codegen change) would be missed. Strip release notes from both sides
  // so that stale notes from a prior run aren't wiped when no models changed.
  {
    const manifestPath = `${doOutputDir}/${manifest.filePath}`;
    let manifestChanged = true;
    try {
      const existingManifest = await Deno.readTextFile(manifestPath);
      manifestChanged = stripReleaseNotes(existingManifest) !==
        stripReleaseNotes(manifest.sourceCode);
    } catch {
      // File doesn't exist — write it
    }
    if (manifestChanged) {
      await Deno.writeTextFile(manifestPath, manifest.sourceCode);
    }
  }

  // Format generated files with deno fmt
  console.log(`\nFormatting generated files...`);
  const fmtCmd = new Deno.Command("deno", {
    args: ["fmt", "--no-config", doOutputDir],
  });
  const fmtResult = await fmtCmd.output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  console.log(`\nGeneration complete!`);
  console.log(
    `  Models: ${changedCount} changed, ${unchangedCount} unchanged`,
  );
  console.log(`  Manifest: ${hasChanges ? "changed" : "unchanged"}`);
  console.log(`  Skipped: ${skipped.length}`);
  for (const s of skipped) {
    console.log(`    ${s.path}: ${s.reason}`);
  }
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) {
      console.log(`    ${err}`);
    }
    // Exit 2 tells the nightly regeneration the run finished with errors, as
    // for GCP: the output is complete, but the job must not pass silently.
    Deno.exitCode = 2;
  }
  console.log(`  Version: ${version}`);
  console.log(`  Output directory: ${doOutputDir}`);
}

async function generateAwsProvider(options: {
  outputDir: string;
  services?: string[];
  schemaPath?: string;
}): Promise<void> {
  console.log(`Generating aws models...`);
  console.log(`Output directory: ${options.outputDir}`);

  if (options.services && options.services.length > 0) {
    console.log(`Service filter: ${options.services.join(", ")}`);
  }

  const {
    datePrefix,
    services,
    skipped,
    errors,
  } = await generateAwsModels({
    services: options.services,
    outputDir: options.outputDir,
    schemaPath: options.schemaPath,
  });

  let totalModelsChanged = 0;
  let totalModelsUnchanged = 0;

  for (const [serviceName, serviceResult] of services) {
    const serviceOutputDir = `${options.outputDir}/aws/${serviceName}`;

    // Write the shared lib file
    const libPath = `${serviceOutputDir}/${serviceResult.libFile.filePath}`;
    const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
    await Deno.mkdir(libDir, { recursive: true });
    await Deno.writeTextFile(libPath, serviceResult.libFile.sourceCode);

    // Write each model file
    for (const model of serviceResult.models) {
      const modelPath = `${serviceOutputDir}/${model.filePath}`;
      const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
      await Deno.mkdir(modelDir, { recursive: true });
      await Deno.writeTextFile(modelPath, model.sourceCode);
    }

    // Remove orphan model files — .ts files in extensions/models/ that
    // aren't in the manifest's models: list any more (typically because the
    // CF schema dropped the resource or it lost its read handler). Without
    // this, stale files sit in the repo with outdated codegen output.
    const generatedFileNames = new Set(
      serviceResult.models.map((m) => m.filePath.split("/").pop()!),
    );
    const modelsDir = `${serviceOutputDir}/extensions/models`;
    try {
      for await (const entry of Deno.readDir(modelsDir)) {
        if (
          entry.isFile && entry.name.endsWith(".ts") &&
          !generatedFileNames.has(entry.name)
        ) {
          await Deno.remove(`${modelsDir}/${entry.name}`);
          console.log(
            `  [${serviceName}] removed orphan model: ${entry.name}`,
          );
        }
      }
    } catch {
      // extensions/models/ doesn't exist yet — nothing to prune
    }

    // Write README, LICENSE, and deno.json
    await Deno.writeTextFile(
      `${serviceOutputDir}/README.md`,
      serviceResult.readmeFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/LICENSE.txt`,
      serviceResult.licenseFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/deno.json`,
      serviceResult.denoConfigFile.sourceCode,
    );

    // Update deno.lock when dependencies changed
    if (serviceResult.hasChanges) {
      const installCmd = new Deno.Command("deno", {
        args: ["install"],
        cwd: serviceOutputDir,
      });
      const installResult = await installCmd.output();
      if (!installResult.success) {
        console.warn(
          `  Warning: deno install failed for ${serviceName}: ${
            new TextDecoder().decode(installResult.stderr)
          }`,
        );
      }
    }

    // Report changes
    const changedCount = serviceResult.modelChanges.filter(
      (c) => c.status !== "unchanged",
    ).length;
    const unchangedCount = serviceResult.modelChanges.filter(
      (c) => c.status === "unchanged",
    ).length;
    totalModelsChanged += changedCount;
    totalModelsUnchanged += unchangedCount;

    // Write manifest only when content actually differs from disk. Note we
    // do *not* gate on serviceResult.hasChanges here — that flag tracks
    // model/readme/license deltas only, so a pure manifest edit (e.g.
    // adding `repository:` or `platforms:` via a codegen change) would be
    // missed. Strip release notes from both sides so that stale notes
    // from a prior run aren't wiped when no models changed.
    {
      const manifestPath =
        `${serviceOutputDir}/${serviceResult.manifest.filePath}`;
      let manifestChanged = true;
      try {
        const existingManifest = await Deno.readTextFile(manifestPath);
        manifestChanged = stripReleaseNotes(existingManifest) !==
          stripReleaseNotes(serviceResult.manifest.sourceCode);
      } catch {
        // File doesn't exist — write it
      }
      if (manifestChanged) {
        await Deno.writeTextFile(
          manifestPath,
          serviceResult.manifest.sourceCode,
        );
      }
    }

    // Format generated files with deno fmt
    const fmtCmd = new Deno.Command("deno", {
      args: ["fmt", "--no-config", serviceOutputDir],
    });
    const fmtResult = await fmtCmd.output();
    if (!fmtResult.success) {
      console.warn(
        `  Warning: deno fmt failed for ${serviceName}: ${
          new TextDecoder().decode(fmtResult.stderr)
        }`,
      );
    }
  }

  // Remove services whose every resource type left the schema. Only on an
  // unfiltered run, and never for a service that had a generation error
  // (errors are "<typeName>: <message>"), so it keeps its last good output.
  let orphanServices: string[] = [];
  if (!options.services || options.services.length === 0) {
    const keep = new Set(services.keys());
    for (const err of errors) {
      const sep = err.indexOf(": ");
      if (sep > 0) keep.add(typeNameToServiceName(err.slice(0, sep)));
    }
    orphanServices = await pruneOrphanServices(
      `${options.outputDir}/aws`,
      keep,
      "aws",
    );
  }

  // Summarize skipped schemas by reason
  const skipsByReason = new Map<string, number>();
  for (const s of skipped) {
    skipsByReason.set(s.reason, (skipsByReason.get(s.reason) || 0) + 1);
  }

  console.log(`\nGeneration complete!`);
  console.log(`  Services: ${services.size}`);
  console.log(`  Orphaned services removed: ${orphanServices.length}`);
  console.log(
    `  Models: ${totalModelsChanged} changed, ${totalModelsUnchanged} unchanged`,
  );
  console.log(`  Schemas skipped: ${skipped.length}`);
  for (const [reason, count] of [...skipsByReason.entries()].sort()) {
    console.log(`    ${reason}: ${count}`);
  }
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) {
      console.log(`    ${err}`);
    }
    // Exit 2 tells the nightly regeneration the run finished with errors, as
    // for GCP: the output is complete, but the job must not pass silently.
    Deno.exitCode = 2;
  }
  console.log(`  Date prefix: ${datePrefix}`);
  console.log(`  Output directory: ${options.outputDir}`);
}

async function generateGcpProvider(options: {
  outputDir: string;
  services?: string[];
  schemaPath?: string;
}): Promise<void> {
  console.log(`Generating gcp models...`);
  console.log(`Output directory: ${options.outputDir}`);

  if (options.services && options.services.length > 0) {
    console.log(`Service filter: ${options.services.join(", ")}`);
  }

  const {
    datePrefix,
    services,
    skipped,
    errors,
  } = await generateGcpModels({
    services: options.services,
    outputDir: options.outputDir,
    schemaPath: options.schemaPath,
  });

  let totalModelsChanged = 0;
  let totalModelsUnchanged = 0;

  for (const [serviceName, serviceResult] of services) {
    const serviceOutputDir = `${options.outputDir}/gcp/${serviceName}`;

    // Write the shared lib file
    const libPath = `${serviceOutputDir}/${serviceResult.libFile.filePath}`;
    const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
    await Deno.mkdir(libDir, { recursive: true });
    await Deno.writeTextFile(libPath, serviceResult.libFile.sourceCode);

    // Write the media lib for services with media methods; remove a stale one
    // from a service that no longer has any.
    const mediaLibPath = `${serviceOutputDir}/${GCP_MEDIA_LIB_PATH}`;
    if (serviceResult.mediaLibFile) {
      await Deno.writeTextFile(
        mediaLibPath,
        serviceResult.mediaLibFile.sourceCode,
      );
    } else {
      try {
        await Deno.remove(mediaLibPath);
        console.log(`  [${serviceName}] removed stale media lib`);
      } catch (error) {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
      }
    }

    // Write each model file
    for (const model of serviceResult.models) {
      const modelPath = `${serviceOutputDir}/${model.filePath}`;
      const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
      await Deno.mkdir(modelDir, { recursive: true });
      await Deno.writeTextFile(modelPath, model.sourceCode);
    }

    // Remove orphan model files — .ts files in extensions/models/ that
    // aren't in the manifest's models: list any more (typically because the
    // CF schema dropped the resource or it lost its read handler). Without
    // this, stale files sit in the repo with outdated codegen output.
    const generatedFileNames = new Set([
      ...serviceResult.models.map((m) => m.filePath.split("/").pop()!),
      ...serviceResult.keptModelFileNames,
    ]);
    const modelsDir = `${serviceOutputDir}/extensions/models`;
    try {
      for await (const entry of Deno.readDir(modelsDir)) {
        if (
          entry.isFile && entry.name.endsWith(".ts") &&
          !generatedFileNames.has(entry.name)
        ) {
          await Deno.remove(`${modelsDir}/${entry.name}`);
          console.log(
            `  [${serviceName}] removed orphan model: ${entry.name}`,
          );
        }
      }
    } catch {
      // extensions/models/ doesn't exist yet — nothing to prune
    }

    // Write README, LICENSE, and deno.json
    await Deno.writeTextFile(
      `${serviceOutputDir}/README.md`,
      serviceResult.readmeFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/LICENSE.txt`,
      serviceResult.licenseFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/deno.json`,
      serviceResult.denoConfigFile.sourceCode,
    );

    // Report changes
    const changedCount = serviceResult.modelChanges.filter(
      (c) => c.status !== "unchanged",
    ).length;
    const unchangedCount = serviceResult.modelChanges.filter(
      (c) => c.status === "unchanged",
    ).length;
    totalModelsChanged += changedCount;
    totalModelsUnchanged += unchangedCount;

    // Write manifest only when content actually differs from disk. Note we
    // do *not* gate on serviceResult.hasChanges here — that flag tracks
    // model/readme/license deltas only, so a pure manifest edit (e.g.
    // adding `repository:` or `platforms:` via a codegen change) would be
    // missed. Strip release notes from both sides so that stale notes
    // from a prior run aren't wiped when no models changed.
    {
      const manifestPath =
        `${serviceOutputDir}/${serviceResult.manifest.filePath}`;
      let manifestChanged = true;
      try {
        const existingManifest = await Deno.readTextFile(manifestPath);
        manifestChanged = stripReleaseNotes(existingManifest) !==
          stripReleaseNotes(serviceResult.manifest.sourceCode);
      } catch {
        // File doesn't exist — write it
      }
      if (manifestChanged) {
        await Deno.writeTextFile(
          manifestPath,
          serviceResult.manifest.sourceCode,
        );
      }
    }

    // Format generated files with deno fmt
    const fmtCmd = new Deno.Command("deno", {
      args: ["fmt", "--no-config", serviceOutputDir],
    });
    const fmtResult = await fmtCmd.output();
    if (!fmtResult.success) {
      console.warn(
        `  Warning: deno fmt failed for ${serviceName}: ${
          new TextDecoder().decode(fmtResult.stderr)
        }`,
      );
    }
  }

  // Retire the services of dead APIs, and flag any other generated service
  // that got no output, so a dead API is noticed rather than left pinned to
  // old dependencies. Only on an unfiltered run.
  let retiredServices: string[] = [];
  if (!options.services || options.services.length === 0) {
    const { removed, stale } = await pruneRetiredGcpServices(
      `${options.outputDir}/gcp`,
      new Set(services.keys()),
      SKIP_APIS,
    );
    retiredServices = removed;
    for (const name of stale) {
      console.warn(
        `  Warning: [${name}] generated nothing this run (no schema fetched); ` +
          `add it to SKIP_APIS in gcp/pipeline.ts if the API is gone`,
      );
    }
  }

  // Summarize skipped
  const skipsByReason = new Map<string, number>();
  for (const s of skipped) {
    const key = `${s.service}/${s.resource}: ${s.reason}`;
    skipsByReason.set(key, (skipsByReason.get(key) || 0) + 1);
  }

  console.log(`\nGeneration complete!`);
  console.log(`  Services: ${services.size}`);
  console.log(`  Retired services removed: ${retiredServices.length}`);
  console.log(
    `  Models: ${totalModelsChanged} changed, ${totalModelsUnchanged} unchanged`,
  );
  console.log(`  Schemas skipped: ${skipped.length}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) {
      console.log(`    ${err}`);
    }
    // Everything that generated is written above; exit non-zero so the
    // nightly regeneration reports the errors instead of passing silently.
    // Exit code 2 (not 1, which an uncaught exception also gives) tells the
    // workflow the run finished, so its output is complete and can be kept.
    Deno.exitCode = 2;
  }
  console.log(`  Date prefix: ${datePrefix}`);
  console.log(`  Output directory: ${options.outputDir}`);
}

async function generateCloudflareProvider(options: {
  outputDir: string;
  services?: string[];
  schemaPath?: string;
}): Promise<void> {
  console.log(`Generating cloudflare models...`);
  console.log(`Output directory: ${options.outputDir}`);

  if (options.services && options.services.length > 0) {
    console.log(`Service filter: ${options.services.join(", ")}`);
  }

  const {
    datePrefix,
    services,
    skipped,
    errors,
  } = await generateCloudflareModels({
    services: options.services,
    outputDir: options.outputDir,
    schemaPath: options.schemaPath,
  });

  let totalModelsChanged = 0;
  let totalModelsUnchanged = 0;

  for (const [serviceName, serviceResult] of services) {
    const serviceOutputDir = `${options.outputDir}/cloudflare/${serviceName}`;

    // Write the shared lib file
    const libPath = `${serviceOutputDir}/${serviceResult.libFile.filePath}`;
    const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
    await Deno.mkdir(libDir, { recursive: true });
    await Deno.writeTextFile(libPath, serviceResult.libFile.sourceCode);

    // Write each model file
    for (const model of serviceResult.models) {
      const modelPath = `${serviceOutputDir}/${model.filePath}`;
      const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
      await Deno.mkdir(modelDir, { recursive: true });
      await Deno.writeTextFile(modelPath, model.sourceCode);
    }

    // Remove orphan model files
    const generatedFileNames = new Set(
      serviceResult.models.map((m) => m.filePath.split("/").pop()!),
    );
    const modelsDir = `${serviceOutputDir}/extensions/models`;
    try {
      for await (const entry of Deno.readDir(modelsDir)) {
        if (
          entry.isFile && entry.name.endsWith(".ts") &&
          !generatedFileNames.has(entry.name)
        ) {
          await Deno.remove(`${modelsDir}/${entry.name}`);
          console.log(
            `  [${serviceName}] removed orphan model: ${entry.name}`,
          );
        }
      }
    } catch {
      // extensions/models/ doesn't exist yet — nothing to prune
    }

    // Write README, LICENSE, and deno.json
    await Deno.writeTextFile(
      `${serviceOutputDir}/README.md`,
      serviceResult.readmeFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/LICENSE.txt`,
      serviceResult.licenseFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/deno.json`,
      serviceResult.denoConfigFile.sourceCode,
    );

    // Report changes
    const changedCount = serviceResult.modelChanges.filter(
      (c) => c.status !== "unchanged",
    ).length;
    const unchangedCount = serviceResult.modelChanges.filter(
      (c) => c.status === "unchanged",
    ).length;
    totalModelsChanged += changedCount;
    totalModelsUnchanged += unchangedCount;

    // Write manifest only when content actually differs from disk.
    {
      const manifestPath =
        `${serviceOutputDir}/${serviceResult.manifest.filePath}`;
      let manifestChanged = true;
      try {
        const existingManifest = await Deno.readTextFile(manifestPath);
        manifestChanged = stripReleaseNotes(existingManifest) !==
          stripReleaseNotes(serviceResult.manifest.sourceCode);
      } catch {
        // File doesn't exist — write it
      }
      if (manifestChanged) {
        await Deno.writeTextFile(
          manifestPath,
          serviceResult.manifest.sourceCode,
        );
      }
    }

    // Format generated files with deno fmt
    const fmtCmd = new Deno.Command("deno", {
      args: ["fmt", "--no-config", serviceOutputDir],
    });
    const fmtResult = await fmtCmd.output();
    if (!fmtResult.success) {
      console.warn(
        `  Warning: deno fmt failed for ${serviceName}: ${
          new TextDecoder().decode(fmtResult.stderr)
        }`,
      );
    }
  }

  // Summarize skipped
  const skipsByReason = new Map<string, number>();
  for (const s of skipped) {
    skipsByReason.set(s.reason, (skipsByReason.get(s.reason) || 0) + 1);
  }

  console.log(`\nGeneration complete!`);
  console.log(`  Services: ${services.size}`);
  console.log(
    `  Models: ${totalModelsChanged} changed, ${totalModelsUnchanged} unchanged`,
  );
  console.log(`  Skipped: ${skipped.length}`);
  for (const [reason, count] of [...skipsByReason.entries()].sort()) {
    console.log(`    ${reason}: ${count}`);
  }
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) {
      console.log(`    ${err}`);
    }
  }
  console.log(`  Date prefix: ${datePrefix}`);
  console.log(`  Output directory: ${options.outputDir}`);
}

async function generateVercelProvider(options: {
  outputDir: string;
  services?: string[];
  schemaPath?: string;
}): Promise<void> {
  console.log(`Generating vercel models...`);
  console.log(`Output directory: ${options.outputDir}`);

  if (options.services && options.services.length > 0) {
    console.log(`Service filter: ${options.services.join(", ")}`);
  }

  const {
    datePrefix: vercelDatePrefix,
    services: vercelServices,
    skipped: vercelSkipped,
    errors: vercelErrors,
  } = await generateVercelModels({
    services: options.services,
    outputDir: options.outputDir,
    schemaPath: options.schemaPath,
  });

  let vercelModelsChanged = 0;
  let vercelModelsUnchanged = 0;

  for (const [serviceName, serviceResult] of vercelServices) {
    const serviceOutputDir = `${options.outputDir}/vercel/${serviceName}`;

    for (const libFile of serviceResult.libFiles) {
      const libPath = `${serviceOutputDir}/${libFile.filePath}`;
      const libDir = libPath.substring(0, libPath.lastIndexOf("/"));
      await Deno.mkdir(libDir, { recursive: true });
      await Deno.writeTextFile(libPath, libFile.sourceCode);
    }

    for (const model of serviceResult.models) {
      const modelPath = `${serviceOutputDir}/${model.filePath}`;
      const modelDir = modelPath.substring(0, modelPath.lastIndexOf("/"));
      await Deno.mkdir(modelDir, { recursive: true });
      await Deno.writeTextFile(modelPath, model.sourceCode);
    }

    const generatedFileNames = new Set(
      serviceResult.models.map((m) => m.filePath.split("/").pop()!),
    );
    const modelsDir = `${serviceOutputDir}/extensions/models`;
    try {
      for await (const entry of Deno.readDir(modelsDir)) {
        if (
          entry.isFile && entry.name.endsWith(".ts") &&
          !generatedFileNames.has(entry.name)
        ) {
          await Deno.remove(`${modelsDir}/${entry.name}`);
          console.log(
            `  [${serviceName}] removed orphan model: ${entry.name}`,
          );
        }
      }
    } catch {
      // extensions/models/ doesn't exist yet
    }

    await Deno.writeTextFile(
      `${serviceOutputDir}/README.md`,
      serviceResult.readmeFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/LICENSE.txt`,
      serviceResult.licenseFile.sourceCode,
    );
    await Deno.writeTextFile(
      `${serviceOutputDir}/deno.json`,
      serviceResult.denoConfigFile.sourceCode,
    );

    const changedCount = serviceResult.modelChanges.filter(
      (c) => c.status !== "unchanged",
    ).length;
    const unchangedCount = serviceResult.modelChanges.filter(
      (c) => c.status === "unchanged",
    ).length;
    vercelModelsChanged += changedCount;
    vercelModelsUnchanged += unchangedCount;

    {
      const manifestPath =
        `${serviceOutputDir}/${serviceResult.manifest.filePath}`;
      let manifestChanged = true;
      try {
        const existingManifest = await Deno.readTextFile(manifestPath);
        manifestChanged = stripReleaseNotes(existingManifest) !==
          stripReleaseNotes(serviceResult.manifest.sourceCode);
      } catch {
        // File doesn't exist — write it
      }
      if (manifestChanged) {
        await Deno.writeTextFile(
          manifestPath,
          serviceResult.manifest.sourceCode,
        );
      }
    }

    const fmtCmd = new Deno.Command("deno", {
      args: ["fmt", "--no-config", serviceOutputDir],
    });
    const fmtResult = await fmtCmd.output();
    if (!fmtResult.success) {
      console.warn(
        `  Warning: deno fmt failed for ${serviceName}: ${
          new TextDecoder().decode(fmtResult.stderr)
        }`,
      );
    }
  }

  const vercelSkipsByReason = new Map<string, number>();
  for (const s of vercelSkipped) {
    vercelSkipsByReason.set(
      s.reason,
      (vercelSkipsByReason.get(s.reason) || 0) + 1,
    );
  }

  console.log(`\nGeneration complete!`);
  console.log(`  Services: ${vercelServices.size}`);
  console.log(
    `  Models: ${vercelModelsChanged} changed, ${vercelModelsUnchanged} unchanged`,
  );
  console.log(`  Skipped: ${vercelSkipped.length}`);
  for (
    const [reason, count] of [...vercelSkipsByReason.entries()].sort()
  ) {
    console.log(`    ${reason}: ${count}`);
  }
  if (vercelErrors.length > 0) {
    console.log(`  Errors: ${vercelErrors.length}`);
    for (const err of vercelErrors) {
      console.log(`    ${err}`);
    }
    // Exit 2 tells the nightly regeneration the run finished with errors: the
    // output is complete, but the job must not pass silently.
    Deno.exitCode = 2;
  }
  console.log(`  Date prefix: ${vercelDatePrefix}`);
  console.log(`  Output directory: ${options.outputDir}`);
}

async function generateTailscaleProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const outputDir = `${options.outputDir}/tailscale`;
  console.log(`Generating tailscale models...`);
  console.log(`Output directory: ${outputDir}`);

  const {
    version,
    models,
    libFile,
    manifest,
    readmeFile,
    licenseFile,
    denoConfigFile,
    skipped,
    errors,
    modelChanges,
    hasChanges,
  } = await generateTailscaleModels({
    outputDir,
    schemaPath: options.schemaPath,
  });

  for (
    const file of [libFile, ...models, readmeFile, licenseFile, denoConfigFile]
  ) {
    const path = `${outputDir}/${file.filePath}`;
    await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.writeTextFile(path, file.sourceCode);
  }

  if (errors.length === 0) {
    await pruneOrphanModels(
      `${outputDir}/extensions/models`,
      modelFileNames(models),
      "tailscale",
    );
  }

  // Write the manifest only when its content (minus per-run release notes)
  // differs from disk, as for Hetzner.
  {
    const manifestPath = `${outputDir}/${manifest.filePath}`;
    let manifestChanged = true;
    try {
      manifestChanged =
        stripReleaseNotes(await Deno.readTextFile(manifestPath)) !==
          stripReleaseNotes(manifest.sourceCode);
    } catch {
      // File doesn't exist — write it
    }
    if (manifestChanged) {
      await Deno.writeTextFile(manifestPath, manifest.sourceCode);
    }
  }

  console.log(`\nFormatting generated files...`);
  const fmtResult = await new Deno.Command("deno", {
    args: ["fmt", "--no-config", outputDir],
  }).output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  const changedCount = modelChanges.filter((c) => c.status !== "unchanged")
    .length;
  console.log(`\nGeneration complete!`);
  console.log(
    `  Models: ${changedCount} changed, ${
      modelChanges.length - changedCount
    } unchanged`,
  );
  console.log(`  Manifest: ${hasChanges ? "changed" : "unchanged"}`);
  console.log(`  Skipped operations: ${skipped.length}`);
  for (const s of skipped) console.log(`    ${s.path}: ${s.reason}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) console.log(`    ${err}`);
    // Everything that generated is written above; exit 2 so the nightly
    // regeneration keeps the output but fails the run (see the AWS provider).
    Deno.exitCode = 2;
  }
  console.log(`  Version: ${version}`);
  console.log(`  Output directory: ${outputDir}`);
}

async function generateExeDevProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const outputDir = `${options.outputDir}/exe-dev`;
  console.log(`Generating exe.dev models...`);
  console.log(`Output directory: ${outputDir}`);

  const { version, models, supportFiles, manifest, errors, modelChanges } =
    await generateExeDevModels({ outputDir, schemaPath: options.schemaPath });

  for (const file of [...supportFiles, ...models]) {
    const path = `${outputDir}/${file.filePath}`;
    await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.writeTextFile(path, file.sourceCode);
  }
  if (errors.length === 0) {
    await pruneOrphanModels(
      `${outputDir}/extensions/models`,
      modelFileNames(models),
      "exe-dev",
    );
  }

  // Write the manifest only when its content (minus per-run release notes)
  // differs from disk, as for Hetzner.
  const manifestPath = `${outputDir}/${manifest.filePath}`;
  let previousManifest = "";
  try {
    previousManifest = await Deno.readTextFile(manifestPath);
  } catch (error) {
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
  if (
    stripReleaseNotes(previousManifest) !==
      stripReleaseNotes(manifest.sourceCode)
  ) {
    await Deno.writeTextFile(manifestPath, manifest.sourceCode);
  }

  const fmtResult = await new Deno.Command("deno", {
    args: ["fmt", "--no-config", outputDir],
  }).output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  console.log(`\nGeneration complete!`);
  for (const { fileName, status } of modelChanges) {
    console.log(`  ${fileName}: ${status}`);
  }
  console.log(`  Version: ${version}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) console.log(`    ${err}`);
    // Everything that generated is written above; exit 2 so the nightly
    // regeneration keeps the output but fails the run (see the AWS provider).
    Deno.exitCode = 2;
  }
}

async function generateE2bProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const outputDir = `${options.outputDir}/e2b`;
  console.log(`Generating E2B models...`);
  console.log(`Output directory: ${outputDir}`);

  const { version, models, supportFiles, manifest, errors, modelChanges } =
    await generateE2bModels({ outputDir, schemaPath: options.schemaPath });

  for (const file of [...supportFiles, ...models]) {
    const path = `${outputDir}/${file.filePath}`;
    await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.writeTextFile(path, file.sourceCode);
  }
  if (errors.length === 0) {
    await pruneOrphanModels(
      `${outputDir}/extensions/models`,
      modelFileNames(models),
      "e2b",
    );
  }

  // Write the manifest only when its content (minus per-run release notes)
  // differs from disk, as for Hetzner.
  const manifestPath = `${outputDir}/${manifest.filePath}`;
  let previousManifest = "";
  try {
    previousManifest = await Deno.readTextFile(manifestPath);
  } catch (error) {
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
  if (
    stripReleaseNotes(previousManifest) !==
      stripReleaseNotes(manifest.sourceCode)
  ) {
    await Deno.writeTextFile(manifestPath, manifest.sourceCode);
  }

  const fmtResult = await new Deno.Command("deno", {
    args: ["fmt", "--no-config", outputDir],
  }).output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  console.log(`\nGeneration complete!`);
  for (const { fileName, status } of modelChanges) {
    console.log(`  ${fileName}: ${status}`);
  }
  console.log(`  Version: ${version}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) console.log(`    ${err}`);
    // Everything that generated is written above; exit 2 so the nightly
    // regeneration keeps the output but fails the run (see the AWS provider).
    Deno.exitCode = 2;
  }
}

async function generateDaytonaProvider(options: {
  outputDir: string;
  schemaPath?: string;
}): Promise<void> {
  const outputDir = `${options.outputDir}/daytona`;
  console.log(`Generating Daytona models...`);
  console.log(`Output directory: ${outputDir}`);

  const { version, models, supportFiles, manifest, errors, modelChanges } =
    await generateDaytonaModels({ outputDir, schemaPath: options.schemaPath });

  for (const file of [...supportFiles, ...models]) {
    const path = `${outputDir}/${file.filePath}`;
    await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.writeTextFile(path, file.sourceCode);
  }
  if (errors.length === 0) {
    await pruneOrphanModels(
      `${outputDir}/extensions/models`,
      modelFileNames(models),
      "daytona",
    );
  }

  // Write the manifest only when its content (minus per-run release notes)
  // differs from disk, as for Hetzner.
  const manifestPath = `${outputDir}/${manifest.filePath}`;
  let previousManifest = "";
  try {
    previousManifest = await Deno.readTextFile(manifestPath);
  } catch (error) {
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
  if (
    stripReleaseNotes(previousManifest) !==
      stripReleaseNotes(manifest.sourceCode)
  ) {
    await Deno.writeTextFile(manifestPath, manifest.sourceCode);
  }

  const fmtResult = await new Deno.Command("deno", {
    args: ["fmt", "--no-config", outputDir],
  }).output();
  if (!fmtResult.success) {
    console.warn(
      `  Warning: deno fmt failed: ${
        new TextDecoder().decode(fmtResult.stderr)
      }`,
    );
  }

  console.log(`\nGeneration complete!`);
  for (const { fileName, status } of modelChanges) {
    console.log(`  ${fileName}: ${status}`);
  }
  console.log(`  Version: ${version}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) console.log(`    ${err}`);
    // Everything that generated is written above; exit 2 so the nightly
    // regeneration keeps the output but fails the run (see the AWS provider).
    Deno.exitCode = 2;
  }
}

async function generateAzureProvider(options: {
  outputDir: string;
  services?: string[];
  schemaPath?: string;
  reportFile?: string;
  namesPath?: string;
}): Promise<void> {
  console.log(`Generating azure models...`);
  console.log(`Output directory: ${options.outputDir}`);
  if (options.services && options.services.length > 0) {
    console.log(`Namespace filter: ${options.services.join(", ")}`);
  }

  const {
    datePrefix,
    specsCommit,
    namespaces,
    skipped,
    errors,
    reports,
    names,
    retired,
    changeReport,
  } = await generateAzureModels({
    services: options.services,
    outputDir: options.outputDir,
    schemaPath: options.schemaPath,
    namesPath: options.namesPath,
  });

  let totalModelsChanged = 0;
  let totalModelsUnchanged = 0;

  for (const [namespace, result] of namespaces) {
    const outDir = `${options.outputDir}/azure/${namespace}`;

    for (const file of [result.libFile, ...result.models]) {
      const path = `${outDir}/${file.filePath}`;
      await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
        recursive: true,
      });
      await Deno.writeTextFile(path, file.sourceCode);
    }

    // Remove model files generation no longer produces (resource dropped
    // upstream). Models of a namespace whose project failed are kept.
    const keep = new Set([
      ...modelFileNames(result.models),
      ...result.keptModelFileNames,
    ]);
    const modelsDir = `${outDir}/extensions/models`;
    for await (const entry of Deno.readDir(modelsDir)) {
      if (entry.isFile && entry.name.endsWith(".ts") && !keep.has(entry.name)) {
        await Deno.remove(`${modelsDir}/${entry.name}`);
        console.log(`  [${namespace}] removed orphan model: ${entry.name}`);
      }
    }

    for (
      const file of [
        result.readmeFile,
        result.licenseFile,
        result.denoConfigFile,
      ]
    ) {
      await Deno.writeTextFile(`${outDir}/${file.filePath}`, file.sourceCode);
    }

    // Write the manifest only when it differs, ignoring release notes, so a
    // run with no model changes doesn't wipe the previous notes.
    const manifestPath = `${outDir}/${result.manifest.filePath}`;
    let manifestChanged = true;
    try {
      manifestChanged =
        stripReleaseNotes(await Deno.readTextFile(manifestPath)) !==
          stripReleaseNotes(result.manifest.sourceCode);
    } catch {
      // New namespace.
    }
    if (manifestChanged) {
      await Deno.writeTextFile(manifestPath, result.manifest.sourceCode);
    }

    const fmt = await new Deno.Command("deno", {
      args: ["fmt", "--no-config", outDir],
    }).output();
    if (!fmt.success) {
      console.warn(
        `  Warning: deno fmt failed for ${namespace}: ${
          new TextDecoder().decode(fmt.stderr)
        }`,
      );
    }

    // Create or refresh deno.lock when anything changed.
    if (result.hasChanges) {
      const install = await new Deno.Command("deno", {
        args: ["install"],
        cwd: outDir,
      }).output();
      if (!install.success) {
        console.warn(
          `  Warning: deno install failed for ${namespace}: ${
            new TextDecoder().decode(install.stderr)
          }`,
        );
      }
    }

    const changed = result.modelChanges.filter((c) =>
      c.status !== "unchanged"
    ).length;
    totalModelsChanged += changed;
    totalModelsUnchanged += result.modelChanges.length - changed;
  }

  const secretActions = reports.flatMap((r) =>
    r.secretResultActions.map((a) => `${r.modelType} ${a}`)
  );
  console.log(`\nGeneration complete!`);
  console.log(`  azure-rest-api-specs: ${specsCommit ?? "(unknown commit)"}`);
  // The published-name record (codegen/azure/model-names.json): every model
  // name given out so far, so later runs keep them.
  if (names.changed) {
    await Deno.writeTextFile(names.path, names.sourceCode);
    console.log(`  Updated the published-name record: ${names.path}`);
  }
  if (retired.length) {
    console.log(
      `  Published models no longer in the specs, kept as they are: ${retired.length}`,
    );
    for (const e of retired) console.log(`    ${e.type}`);
  }
  // What changed for users: breaking changes need review before publishing.
  const breaking = changeReport.changes.filter(isBreaking);
  console.log(
    `  Changes to published models: ${breaking.length} breaking, ${
      changeReport.changes.length - breaking.length
    } additive only, ${changeReport.newModels.length} new models`,
  );
  for (const c of breaking) {
    const parts = [
      c.removedMethods.length &&
      `methods removed: ${c.removedMethods.join(", ")}`,
      c.removedArgs.length && `arguments removed: ${c.removedArgs.join(", ")}`,
      c.newlyRequired.length && `now required: ${c.newlyRequired.join(", ")}`,
    ].filter(Boolean);
    console.log(`    ${c.type}: ${parts.join("; ")}`);
  }
  for (const x of changeReport.removed ?? []) {
    console.log(`    ${x.type}: removed; use ${x.replacedBy}`);
  }
  if (options.reportFile) {
    const dir = options.reportFile.slice(
      0,
      options.reportFile.lastIndexOf("/"),
    );
    if (dir) await Deno.mkdir(dir, { recursive: true });
    await Deno.writeTextFile(
      options.reportFile,
      renderChangeReport(changeReport),
    );
    console.log(`  Regeneration report: ${options.reportFile}`);
  }
  console.log(`  Namespaces: ${namespaces.size}`);
  console.log(
    `  Models: ${totalModelsChanged} changed, ${totalModelsUnchanged} unchanged`,
  );
  console.log(`  Resource types skipped: ${skipped.length}`);
  console.log(`  Actions storing results in a vault: ${secretActions.length}`);
  if (errors.length > 0) {
    console.log(`  Errors: ${errors.length}`);
    for (const err of errors) console.log(`    ${err}`);
    // Exit code 2: the run finished and its output can be kept.
    Deno.exitCode = 2;
  }
  console.log(`  Date prefix: ${datePrefix}`);
}
