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
 * `@swamp/piper/setup`: the piper already on this machine, and its voices.
 * Piper itself is installed outside swamp: `check` says how when it is
 * missing, and nothing here installs it.
 *
 * - `check` records the piper binary, its version and the installed voices
 *   as the `installation` resource, and fails when piper is missing.
 * - `voices` records the downloadable voice catalog as the `catalog`
 *   resource.
 * - `install_voice` downloads a voice's model and config into the voice
 *   directory when they are not there yet, and records it as a `voice`
 *   resource named after the voice.
 *
 * @module
 */

import { z } from "zod";
import { type PiperContext, resolvePath } from "./_lib/context.ts";
import {
  catalog,
  CatalogVoiceSchema,
  download,
  installedVoices,
  notInstalled,
  parseVoice,
  present,
  readVoiceConfig,
  version,
  voiceFiles,
  voiceInstalled,
  voiceUrl,
  which,
} from "./_lib/piper.ts";

/** Where piper-voices publishes voices.json and every voice. */
export const VOICE_BASE_URL =
  "https://huggingface.co/rhasspy/piper-voices/resolve/main";

const GlobalArgs = z.object({
  binary: z.string().default("piper").describe(
    "The piper binary: a name on PATH or a full path",
  ),
  voiceDir: z.string().default("~/.local/share/piper/voices").describe(
    "Directory voices are installed in and read from: absolute, ~/, or " +
      "relative to the repo",
  ),
  voiceBaseUrl: z.string().default(VOICE_BASE_URL).describe(
    "Where voices.json and the voice files are downloaded from (the " +
      "rhasspy/piper-voices layout)",
  ),
});

/** The `installation` resource: the installed piper, as `check` found it. */
export const InstallationSchema = z.object({
  binary: z.string(),
  /** The file the binary resolved to, when it could be found on PATH. */
  path: z.string().nullable(),
  /** piper-tts version, when its python could say. */
  version: z.string().nullable(),
  voiceDir: z.string(),
  voices: z.array(z.string()),
  checkedAt: z.string(),
});
/** One `installation` record. */
export type Installation = z.infer<typeof InstallationSchema>;

/** The `catalog` resource: downloadable voices and which are installed. */
export const CatalogSchema = z.object({
  voices: z.array(CatalogVoiceSchema),
  checkedAt: z.string(),
});

/** The `voice` resource: one installed voice, named after it. */
export const VoiceSchema = z.object({
  voice: z.string(),
  language: z.string(),
  quality: z.string(),
  sampleRate: z.number(),
  speakers: z.number(),
  /** Speaker names to ids, for multi-speaker voices. */
  speakerIds: z.record(z.string(), z.number()),
  model: z.string(),
  config: z.string(),
  modelBytes: z.number(),
  downloadedNow: z.boolean(),
  checkedAt: z.string(),
});
/** One `voice` record. */
export type InstalledVoice = z.infer<typeof VoiceSchema>;

const VoicesArgs = z.object({
  language: z.string().optional().describe(
    "Only voices for this language: a code (en_US) or family (en)",
  ),
});

const InstallVoiceArgs = z.object({
  voice: z.string().describe(
    "Voice name as the catalog lists it: en_US-lessac-medium, " +
      "en_GB-alan-low, de_DE-thorsten-high, ...",
  ),
  force: z.boolean().default(false).describe(
    "Download again even when it is installed",
  ),
});

/** The `@swamp/piper/setup` behavior: check piper, list and install voices. */
export const model = {
  type: "@swamp/piper/setup",
  version: "2026.12.02.1",
  globalArguments: GlobalArgs,
  resources: {
    installation: {
      description:
        "The installed piper: binary, version and installed voices (named piper)",
      schema: InstallationSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    catalog: {
      description:
        "Downloadable voices and which are installed (named catalog)",
      schema: CatalogSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    voice: {
      description: "One installed voice, named after the voice",
      schema: VoiceSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: {
    check: {
      description:
        "Record the installed piper's binary, version and voices; fail with how to install piper when it is missing",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, ctx: PiperContext) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        if (!(await present(g.binary, ctx.signal))) {
          throw notInstalled(g.binary);
        }
        const voiceDir = resolvePath(ctx, g.voiceDir);
        const data: Installation = {
          binary: g.binary,
          path: await which(g.binary),
          version: await version(g.binary, ctx.signal),
          voiceDir,
          voices: await installedVoices(voiceDir),
          checkedAt: new Date().toISOString(),
        };
        ctx.logger.info(
          `piper ${data.version ?? "(version unknown)"}; voices: ${
            data.voices.join(", ") ||
            "none (run install_voice)"
          }`,
        );
        const handle = await ctx.writeResource("installation", "piper", data);
        return { dataHandles: [handle] };
      },
    },
    voices: {
      description:
        "Record the downloadable voice catalog and which voices are installed",
      arguments: VoicesArgs,
      execute: async (args: z.infer<typeof VoicesArgs>, ctx: PiperContext) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        const voiceDir = resolvePath(ctx, g.voiceDir);
        let list = await catalog(g.voiceBaseUrl, voiceDir, ctx.signal);
        if (args.language) {
          const lang = args.language;
          list = list.filter((v) =>
            v.language === lang || v.language.split("_")[0] === lang
          );
        }
        ctx.logger.info(
          `${list.length} voices; installed: ${
            list.filter((v) => v.installed).map((v) => v.voice).join(", ") ||
            "none"
          }`,
        );
        const handle = await ctx.writeResource("catalog", "catalog", {
          voices: list,
          checkedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
    install_voice: {
      description:
        "Download a voice's model and config when they are not installed; record it under the voice's name",
      arguments: InstallVoiceArgs,
      execute: async (
        args: z.infer<typeof InstallVoiceArgs>,
        ctx: PiperContext,
      ) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        const v = parseVoice(args.voice);
        const voiceDir = resolvePath(ctx, g.voiceDir);
        const files = voiceFiles(voiceDir, v.key);
        const fetchIt = args.force || !(await voiceInstalled(voiceDir, v.key));
        if (fetchIt) {
          ctx.logger.info(`downloading voice ${v.key} into ${voiceDir}`);
          await Deno.mkdir(voiceDir, { recursive: true });
          // Config first: a model with no config is never left looking
          // installed.
          await download(
            voiceUrl(g.voiceBaseUrl, v.key, ".onnx.json"),
            files.config,
            ctx.signal,
          );
          await download(
            voiceUrl(g.voiceBaseUrl, v.key, ".onnx"),
            files.model,
            ctx.signal,
          );
        } else {
          ctx.logger.info(`${v.key} is already installed`);
        }
        const config = await readVoiceConfig(files.config);
        const data: InstalledVoice = {
          voice: v.key,
          language: config.language?.code ?? v.code,
          quality: v.quality,
          sampleRate: config.audio.sample_rate,
          speakers: config.num_speakers,
          speakerIds: config.speaker_id_map,
          model: files.model,
          config: files.config,
          modelBytes: (await Deno.stat(files.model)).size,
          downloadedNow: fetchIt,
          checkedAt: new Date().toISOString(),
        };
        const handle = await ctx.writeResource("voice", v.key, data);
        return { dataHandles: [handle] };
      },
    },
  },
};
