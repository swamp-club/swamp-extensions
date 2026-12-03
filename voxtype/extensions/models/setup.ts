// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * `@swamp/voxtype/setup`: the VoxType already on this machine, and its speech
 * models. VoxType itself is installed outside swamp (see the README).
 *
 * - `check` records the voxtype version, its engines and `voxtype doctor`'s
 *   report as the `installation` resource, and fails when voxtype is missing.
 * - `models` records the model catalog per engine as the `catalog` resource.
 * - `install_model` downloads a model when it is not installed yet and
 *   records it as a `model` resource named after the model.
 *
 * Every method is idempotent: it only changes the machine when a model is
 * missing.
 *
 * @module
 */

import { z } from "zod";
import type { VoxtypeContext } from "./_lib/context.ts";
import {
  catalog,
  CatalogEngineSchema,
  doctor,
  DoctorSchema,
  downloadModel,
  engines,
  EngineSchema,
  findModel,
  version,
} from "./_lib/voxtype.ts";

const GlobalArgs = z.object({
  binary: z.string().default("voxtype").describe(
    "The voxtype binary: a name on PATH or a full path",
  ),
});

/** The `installation` resource: the installed voxtype, as `check` found it. */
export const InstallationSchema = z.object({
  binary: z.string(),
  version: z.string(),
  engines: z.array(EngineSchema),
  doctor: DoctorSchema,
  checkedAt: z.string(),
});
/** One `installation` record. */
export type Installation = z.infer<typeof InstallationSchema>;

/** The `catalog` resource: every engine's models and which are installed. */
export const CatalogSchema = z.object({
  engines: z.array(CatalogEngineSchema),
  checkedAt: z.string(),
});

/** The `model` resource: one installed speech model, named after it. */
export const ModelSchema = z.object({
  model: z.string(),
  engine: z.string(),
  downloadedNow: z.boolean(),
  activated: z.boolean(),
  checkedAt: z.string(),
});
/** One `model` record. */
export type InstalledModel = z.infer<typeof ModelSchema>;

const ModelsArgs = z.object({
  engine: z.string().optional().describe(
    "Only this engine (whisper, parakeet, cohere, gguf, ...)",
  ),
});

const InstallModelArgs = z.object({
  model: z.string().describe(
    "Model name as `voxtype info models` lists it: tiny.en, base.en, " +
      "large-v3-turbo, parakeet-ultra-Q8_0.gguf, ...",
  ),
  activate: z.boolean().default(false).describe(
    "Also make it voxtype's configured model and engine (changes " +
      "~/.config/voxtype/config.toml, so the dictation daemon uses it too). " +
      "Not needed to transcribe with it: pass `model` to transcribe instead",
  ),
  force: z.boolean().default(false).describe(
    "Download again even when it is installed",
  ),
});

/** The installed voxtype's version, or an error saying how to get one. */
async function requireVersion(
  bin: string,
  signal?: AbortSignal,
): Promise<string> {
  const v = await version(bin, signal);
  if (v === null) {
    throw new Error(
      `voxtype is not installed (${bin} not found): install it from ` +
        `https://voxtype.io (on Arch: the voxtype-bin AUR package), or set ` +
        `binary to its path`,
    );
  }
  return v;
}

/** The `@swamp/voxtype/setup` behavior: check voxtype, list and install models. */
export const model = {
  type: "@swamp/voxtype/setup",
  version: "2026.12.02.1",
  globalArguments: GlobalArgs,
  resources: {
    installation: {
      description:
        "The installed voxtype: version, engines and doctor report (named voxtype)",
      schema: InstallationSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    catalog: {
      description:
        "Downloadable models per engine and which are installed (named catalog)",
      schema: CatalogSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    model: {
      description: "One installed speech model, named after the model",
      schema: ModelSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: {
    check: {
      description:
        "Record the installed voxtype's version, engines and doctor report; fail when voxtype is missing",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, ctx: VoxtypeContext) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        const v = await requireVersion(g.binary, ctx.signal);
        const data: Installation = {
          binary: g.binary,
          version: v,
          engines: await engines(g.binary, ctx.signal),
          doctor: await doctor(g.binary, ctx.signal),
          checkedAt: new Date().toISOString(),
        };
        ctx.logger.info(
          `voxtype ${v}; doctor: ${data.doctor.errors} errors, ${data.doctor.warnings} warnings`,
        );
        const handle = await ctx.writeResource("installation", "voxtype", data);
        return { dataHandles: [handle] };
      },
    },
    models: {
      description:
        "Record the model catalog: every engine's downloadable models and which are installed",
      arguments: ModelsArgs,
      execute: async (
        args: z.infer<typeof ModelsArgs>,
        ctx: VoxtypeContext,
      ) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        await requireVersion(g.binary, ctx.signal);
        const list = await catalog(g.binary, args.engine, ctx.signal);
        const installed = list.flatMap((e) =>
          e.models.filter((m) => m.installed).map((m) => m.name)
        );
        ctx.logger.info(`installed models: ${installed.join(", ") || "none"}`);
        const handle = await ctx.writeResource("catalog", "catalog", {
          engines: list,
          checkedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
    install_model: {
      description:
        "Download a speech model when it is not installed; record it under the model's name",
      arguments: InstallModelArgs,
      execute: async (
        args: z.infer<typeof InstallModelArgs>,
        ctx: VoxtypeContext,
      ) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        await requireVersion(g.binary, ctx.signal);
        const before = findModel(
          await catalog(g.binary, undefined, ctx.signal),
          args.model,
        );
        if (!before) {
          throw new Error(
            `voxtype has no model ${args.model}: run the models method to see the catalog`,
          );
        }
        const download = !before.model.installed || args.force;
        if (download && !before.model.downloadable) {
          throw new Error(
            `${args.model} (${before.engine}) cannot be downloaded from the ` +
              `command line: run voxtype setup model interactively`,
          );
        }
        ctx.logger.info(
          download
            ? `downloading ${before.engine} model ${args.model}`
            : `${args.model} is already installed`,
        );
        // --activate rides on the download command, which skips the
        // download itself when the model is already there.
        if (download || args.activate) {
          await downloadModel(
            g.binary,
            before.model.downloadArg,
            args.activate,
            ctx.signal,
          );
        }
        const after = findModel(
          await catalog(g.binary, before.engine, ctx.signal),
          args.model,
        );
        if (!after?.model.installed) {
          throw new Error(
            `${args.model} still is not installed after downloading it: run voxtype doctor`,
          );
        }
        const data: InstalledModel = {
          model: after.model.name,
          engine: after.engine,
          downloadedNow: download,
          activated: args.activate,
          checkedAt: new Date().toISOString(),
        };
        const handle = await ctx.writeResource("model", after.model.name, data);
        return { dataHandles: [handle] };
      },
    },
  },
};
