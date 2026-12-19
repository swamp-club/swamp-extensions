import { z } from "npm:zod@4.6.7";
import { buildInstanceSbom, type CycloneDxBom } from "./_lib/cyclonedx.ts";
import {
  denoHost,
  type Host,
  readInventory,
  readMachine,
  readSwampVersion,
  swampCommand,
} from "./_lib/collect.ts";

/** keep equal to the model's version below, which the registry reads as a literal */
const VERSION = "2026.12.19.1";

interface Logger {
  info(message: string, ...args: unknown[]): void;
  warn(message: string, ...args: unknown[]): void;
}

export interface CollectContext {
  repoDir?: string;
  serve?: { instanceId: string };
  logger?: Logger;
  writeResource: (
    specName: string,
    name: string,
    data: Record<string, unknown>,
  ) => Promise<unknown>;
}

export async function collectSbom(
  host: Host,
  instanceId: string | null,
  repoDir: string,
): Promise<CycloneDxBom> {
  const swamp = swampCommand(host);
  const [swampVersion, machine] = await Promise.all([
    readSwampVersion(host, swamp, repoDir),
    readMachine(host, instanceId, repoDir),
  ]);
  const inventory = await readInventory(host, swamp, repoDir);
  return buildInstanceSbom({
    toolVersion: VERSION,
    swampVersion,
    denoVersion: Deno.version.deno,
    machine,
    inventory,
  });
}

export const model = {
  type: "@swamp/instance-sbom",
  version: "2026.12.19.1",
  globalArguments: z.object({}),
  resources: {
    sbom: {
      description:
        "This serve instance's CycloneDX 1.6 SBOM: the machine, swamp, Deno, and every installed extension with its packages",
      schema: z.object({
        bomFormat: z.literal("CycloneDX"),
        specVersion: z.string(),
        version: z.number(),
        metadata: z.record(z.string(), z.unknown()),
        components: z.array(z.record(z.string(), z.unknown())),
        dependencies: z.array(z.record(z.string(), z.unknown())),
      }),
      lifetime: "infinite",
      garbageCollection: 5,
    },
  },
  methods: {
    collect: {
      description:
        "Read what this instance runs and write its CycloneDX SBOM; run on every serve instance for the federation share",
      arguments: z.object({}),
      execute: async (
        _args: Record<string, never>,
        context: CollectContext,
      ) => {
        const repoDir = context.repoDir ?? Deno.cwd();
        const bom = await collectSbom(
          denoHost,
          context.serve?.instanceId ?? null,
          repoDir,
        );
        await context.writeResource(
          "sbom",
          "sbom",
          bom as unknown as Record<string, unknown>,
        );
        return {};
      },
    },
  },
};
