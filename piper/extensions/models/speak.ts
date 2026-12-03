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
 * `@swamp/piper/speak`: text to speech with piper, stored as swamp data.
 *
 * The `synthesize` method runs piper locally on the text with an installed
 * voice and stores two things: the WAV as the `audio` file `<name>-audio`,
 * and a `speech` resource `<name>` describing it (text, voice, length, sample
 * rate, sha256). Other behaviors, workflows and apps read the speech record
 * with `data.latest("<instance>", "<name>")` and the audio from the file.
 *
 * Piper reads the text a line at a time and joins the lines' audio, so line
 * breaks act as pauses and blank lines are skipped.
 *
 * @module
 */

import { encodeHex } from "jsr:@std/encoding@1.0.10/hex";
import { z } from "zod";
import { type PiperContext, resolvePath } from "./_lib/context.ts";
import {
  notInstalled,
  parseVoice,
  present,
  readVoiceConfig,
  synthesizeFile,
  version,
  voiceFiles,
  voiceInstalled,
  wavInfo,
} from "./_lib/piper.ts";

/**
 * An optional string where "" means unset too: workflow inputs and app forms
 * pass "" for a field left empty.
 */
function optionalString() {
  return z.preprocess(
    (v) => (v === "" || v === null ? undefined : v),
    z.string().optional(),
  );
}

/** An optional number where "" means unset (workflow inputs). */
function optionalNumber() {
  return z.preprocess(
    (v) => (v === "" || v === null ? undefined : v),
    z.coerce.number().optional(),
  );
}

const GlobalArgs = z.object({
  binary: z.string().default("piper").describe(
    "The piper binary: a name on PATH or a full path",
  ),
  voiceDir: z.string().default("~/.local/share/piper/voices").describe(
    "Directory installed voices are read from: absolute, ~/, or relative " +
      "to the repo (the same as @swamp/piper/setup's)",
  ),
  voice: z.string().default("en_US-lessac-medium").describe(
    "Default voice; it must be installed (@swamp/piper/setup install_voice)",
  ),
  cuda: z.boolean().default(false).describe(
    "Run on the GPU (needs onnxruntime-gpu in piper's environment)",
  ),
});

/**
 * The `speech` resource: one piece of synthesized speech. The audio itself is
 * the `audio` file named `audioName`.
 */
export const SpeechSchema = z.object({
  /** The data name the speech is stored under. */
  name: z.string(),
  text: z.string(),
  wordCount: z.number(),
  voice: z.string(),
  /** Speaker id, for multi-speaker voices; null for the voice's default. */
  speaker: z.number().nullable(),
  /** The `audio` file resource holding the WAV (`<name>-audio`). */
  audioName: z.string(),
  contentType: z.literal("audio/wav"),
  audioSeconds: z.number(),
  sampleRate: z.number(),
  channels: z.number(),
  bytes: z.number(),
  sha256: z.string(),
  settings: z.object({
    lengthScale: z.number().nullable(),
    noiseScale: z.number().nullable(),
    noiseWScale: z.number().nullable(),
    sentenceSilence: z.number().nullable(),
    volume: z.number().nullable(),
  }),
  piperVersion: z.string().nullable(),
  /** Wall time of the piper run, in milliseconds. */
  elapsedMs: z.number(),
  /** Whatever the caller passed in `metadata`, stored as given. */
  metadata: z.record(z.string(), z.string()),
  synthesizedAt: z.string(),
});
/** One `speech` record. */
export type Speech = z.infer<typeof SpeechSchema>;

const SynthesizeArgs = z.object({
  text: z.string().refine((t) => t.trim() !== "", "text is empty").describe(
    "What to say. Line breaks become pauses",
  ),
  voice: optionalString().describe(
    "Voice for this run (en_US-lessac-medium, en_GB-alan-low, ...); " +
      "default: the voice global argument",
  ),
  name: optionalString().describe(
    "Data name for the speech; the audio is <name>-audio. Default: " +
      "speech-<first 12 of the sha256 of voice and text>",
  ),
  speaker: z.union([z.number().int().nonnegative(), z.string()]).optional()
    .describe(
      "Speaker of a multi-speaker voice: its id, or its name from the " +
        "voice's speakerIds",
    ),
  lengthScale: optionalNumber().describe(
    "Speaking pace: above 1 slower, below 1 faster",
  ),
  noiseScale: optionalNumber().describe("Generator noise (voice variation)"),
  noiseWScale: optionalNumber().describe("Phoneme width noise (rhythm)"),
  sentenceSilence: optionalNumber().describe(
    "Seconds of silence after each sentence",
  ),
  volume: optionalNumber().describe("Volume multiplier (default 1.0)"),
  metadata: z.record(z.string(), z.string()).default({}).describe(
    "Caller's labels stored with the speech (app, user, session...)",
  ),
});

/** A data name from free text: lowercase letters, digits, - . and _. */
export function dataName(raw: string): string {
  const name = raw.toLowerCase().replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  if (!name) throw new Error(`cannot make a data name from "${raw}"`);
  return name;
}

async function sha256(bytes: Uint8Array): Promise<string> {
  return encodeHex(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new Uint8Array(bytes)),
    ),
  );
}

/** A speaker id from an id or a name in the voice's speaker map. */
function speakerId(
  speaker: number | string | undefined,
  voice: string,
  speakers: number,
  ids: Record<string, number>,
): number | undefined {
  if (speaker === undefined || speaker === "") return undefined;
  if (typeof speaker === "string") {
    // A name first: some voices (libritts) name their speakers with numbers,
    // so "3922" is a speaker's name there, not id 3922.
    if (Object.hasOwn(ids, speaker)) return ids[speaker];
    if (/^\d+$/.test(speaker)) {
      return speakerId(Number(speaker), voice, speakers, ids);
    }
    const id = ids[speaker];
    if (id === undefined) {
      const known = Object.keys(ids);
      throw new Error(
        `${voice} has no speaker "${speaker}"${
          known.length ? `: one of ${known.slice(0, 20).join(", ")}` : ""
        }`,
      );
    }
    return id;
  }
  if (speaker >= speakers) {
    throw new Error(
      `${voice} has ${speakers} speaker(s): speaker must be below ${speakers}`,
    );
  }
  return speaker;
}

/** The `@swamp/piper/speak` behavior: text to speech, stored as data. */
export const model = {
  type: "@swamp/piper/speak",
  version: "2026.12.02.1",
  globalArguments: GlobalArgs,
  resources: {
    speech: {
      description:
        "One piece of synthesized speech: text, voice, length and the name of its audio file",
      schema: SpeechSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  files: {
    audio: {
      description: "The spoken text as a WAV, named <speech name>-audio",
      contentType: "audio/wav",
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    synthesize: {
      description:
        "Speak text with an installed piper voice; store the WAV and a speech record",
      arguments: SynthesizeArgs,
      execute: async (
        args: z.infer<typeof SynthesizeArgs>,
        ctx: PiperContext,
      ) => {
        const g = GlobalArgs.parse(ctx.globalArgs);
        if (!(await present(g.binary, ctx.signal))) {
          throw notInstalled(g.binary);
        }
        const voice = parseVoice(args.voice ?? g.voice).key;
        const voiceDir = resolvePath(ctx, g.voiceDir);
        if (!(await voiceInstalled(voiceDir, voice))) {
          throw new Error(
            `voice ${voice} is not installed in ${voiceDir}: run ` +
              `@swamp/piper/setup install_voice with voice ${voice}`,
          );
        }
        const files = voiceFiles(voiceDir, voice);
        const config = await readVoiceConfig(files.config);
        const speaker = speakerId(
          args.speaker,
          voice,
          config.num_speakers,
          config.speaker_id_map,
        );
        const textHash = await sha256(
          new TextEncoder().encode(`${voice}\n${args.text}`),
        );
        const name = dataName(args.name ?? `speech-${textHash.slice(0, 12)}`);

        const workDir = await Deno.makeTempDir({ prefix: "swamp-piper-" });
        try {
          const textFile = `${workDir}/input.txt`;
          const wavFile = `${workDir}/speech.wav`;
          await Deno.writeTextFile(textFile, args.text);
          ctx.logger.info(
            `speaking ${args.text.length} characters with ${voice}` +
              (speaker !== undefined ? ` (speaker ${speaker})` : ""),
          );
          const started = performance.now();
          await synthesizeFile(g.binary, files, textFile, wavFile, {
            speaker,
            lengthScale: args.lengthScale,
            noiseScale: args.noiseScale,
            noiseWScale: args.noiseWScale,
            sentenceSilence: args.sentenceSilence,
            volume: args.volume,
            cuda: g.cuda,
            signal: ctx.signal,
          });
          const elapsedMs = Math.round(performance.now() - started);
          const wav = await Deno.readFile(wavFile);
          const info = wavInfo(wav);
          const audioName = `${name}-audio`;
          const data: Speech = {
            name,
            text: args.text,
            wordCount: args.text.trim().split(/\s+/).length,
            voice,
            speaker: speaker ?? null,
            audioName,
            contentType: "audio/wav",
            audioSeconds: info.seconds,
            sampleRate: info.sampleRate,
            channels: info.channels,
            bytes: wav.length,
            sha256: await sha256(wav),
            settings: {
              lengthScale: args.lengthScale ?? null,
              noiseScale: args.noiseScale ?? null,
              noiseWScale: args.noiseWScale ?? null,
              sentenceSilence: args.sentenceSilence ?? null,
              volume: args.volume ?? null,
            },
            piperVersion: await version(g.binary, ctx.signal),
            elapsedMs,
            metadata: args.metadata,
            synthesizedAt: new Date().toISOString(),
          };
          ctx.logger.info(
            `speech ${name}: ${info.seconds}s of audio in ${elapsedMs}ms`,
          );
          const handles = [
            await ctx.writeResource("speech", name, data),
            await ctx.createFileWriter("audio", audioName, {
              contentType: "audio/wav",
            }).writeAll(wav),
          ];
          return { dataHandles: handles };
        } finally {
          await Deno.remove(workDir, { recursive: true }).catch(() => {});
        }
      },
    },
  },
};
