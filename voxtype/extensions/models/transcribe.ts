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
 * `@swamp/voxtype/transcribe`: speech to text with VoxType, stored as swamp
 * data.
 *
 * The `transcribe` method takes audio as a file path (`audioPath`) or as
 * base64 text (`audioBase64`, what a swamp app's `blobToBase64` makes of a
 * `useAudioRecorder` clip, with its `mimeType`). A WAV goes to voxtype as it
 * is; anything else (webm/opus, ogg, mp3, m4a...) is converted with ffmpeg to
 * 16 kHz mono WAV first. The text is written as a `transcript` resource. The
 * audio itself is not stored, only its sha256 and size, unless `keepAudio`
 * asks for it as the `audio` file `<name>-audio` (for playback).
 *
 * `transcribe_audio` is the same with base64 audio only. Swamp apps are
 * granted that one: with no `audioPath`, an app cannot have a host file read
 * (and, with `keepAudio`, copied into data it can read back).
 *
 * Other extensions use it from a workflow step, then read
 * `data.latest("<instance>", "<name>").attributes.text`; see the README.
 *
 * @module
 */

import { z } from "zod";
import { decodeBase64, prepareAudio } from "./_lib/audio.ts";
import { resolvePath, type VoxtypeContext } from "./_lib/context.ts";
import {
  catalog,
  configGet,
  findModel,
  transcribeFile,
  version,
} from "./_lib/voxtype.ts";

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

const GlobalArgs = z.object({
  binary: z.string().default("voxtype").describe(
    "The voxtype binary: a name on PATH or a full path",
  ),
  ffmpeg: z.string().default("ffmpeg").describe(
    "ffmpeg, used only to convert audio that is not WAV",
  ),
  engine: optionalString().describe(
    "Default engine (whisper, parakeet, cohere, gguf, ...); unset: voxtype's configured engine",
  ),
  model: optionalString().describe(
    "Default model (base.en, large-v3-turbo, parakeet-ultra-Q8_0.gguf, ...); " +
      "unset: voxtype's configured model. It must be installed " +
      "(@swamp/voxtype/setup install_model)",
  ),
  language: optionalString().describe(
    "Default language hint: en, fr, auto, or a list such as en,fr",
  ),
  threads: z.number().int().positive().optional().describe(
    "CPU threads for inference",
  ),
  prompt: optionalString().describe(
    "Default initial prompt (Whisper): names and terms to spell right",
  ),
});

/**
 * The `transcript` resource: the text voxtype heard in one piece of audio.
 * Read `attributes.text` from other behaviors, workflows and apps.
 */
export const TranscriptSchema = z.object({
  /** The data name the transcript is stored under. */
  name: z.string(),
  /** The transcribed text; empty when voxtype heard no speech. */
  text: z.string(),
  wordCount: z.number(),
  /** Length of the audio voxtype processed, in seconds, when it says. */
  audioSeconds: z.number().nullable(),
  source: z.object({
    kind: z.enum(["file", "base64"]),
    path: z.string().nullable(),
    mimeType: z.string().nullable(),
    sha256: z.string(),
    bytes: z.number(),
    /** True when ffmpeg converted it to WAV first. */
    converted: z.boolean(),
  }),
  engine: z.string().nullable(),
  model: z.string().nullable(),
  language: z.string().nullable(),
  prompt: z.string().nullable(),
  voxtypeVersion: z.string().nullable(),
  /** Wall time of the voxtype run, in milliseconds. */
  elapsedMs: z.number(),
  /**
   * The data name of the `audio` file resource holding the audio as given
   * (`<name>-audio`), when `keepAudio` was set; null otherwise.
   */
  audioName: z.string().nullable(),
  /** Whatever the caller passed in `metadata`, stored as given. */
  metadata: z.record(z.string(), z.string()),
  transcribedAt: z.string(),
});
/** One `transcript` record. */
export type Transcript = z.infer<typeof TranscriptSchema>;

/** What every transcription takes besides the audio itself. */
const commonArgs = {
  mimeType: optionalString().describe(
    "The audio's mime type (audio/webm;codecs=opus, audio/wav, ...); a hint for ffmpeg",
  ),
  name: optionalString().describe(
    "Data name for the transcript. Default: the file's base name, or " +
      "audio-<first 12 of sha256> for base64 audio",
  ),
  engine: optionalString().describe("Engine for this run only"),
  model: optionalString().describe("Model for this run only"),
  language: optionalString().describe("Language hint for this run only"),
  prompt: optionalString().describe("Initial prompt for this run only"),
  metadata: z.record(z.string(), z.string()).default({}).describe(
    "Caller's labels stored with the transcript (app, user, session...)",
  ),
  keepAudio: z.boolean().default(false).describe(
    "Also keep the audio, as given, as the audio file resource named " +
      "<name>-audio (for playback). Default: only its hash and size",
  ),
  requireSpeech: z.boolean().default(false).describe(
    "Fail when no text comes back, instead of storing an empty transcript",
  ),
};

const audioBase64Arg = optionalString().describe(
  "The audio itself as base64 (plain or a data: URL), e.g. from blobToBase64",
);

const TranscribeArgs = z.object({
  audioPath: optionalString().describe(
    "Audio file: absolute, ~/, or relative to the repo. WAV, or anything ffmpeg reads",
  ),
  audioBase64: audioBase64Arg,
  ...commonArgs,
}).refine(
  (a) => (a.audioPath === undefined) !== (a.audioBase64 === undefined),
  { message: "give exactly one of audioPath or audioBase64" },
);

/**
 * A model or engine named as a catalog name (base.en, parakeet-tdt...), never a
 * path or an option: what transcribe_audio takes from an app.
 */
function plainName(what: string) {
  return z.preprocess(
    (v) => (v === "" || v === null ? undefined : v),
    z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/, {
      error: `${what} must be a name like base.en, not a path`,
    }).optional(),
  );
}

/**
 * transcribe_audio's arguments: the audio as bytes and nothing that names a
 * host file. Not strict, because swamp passes the global arguments in with
 * them; an audioPath is refused by name, and the method never reads one.
 */
const TranscribeAudioArgs = z.object({
  audioPath: z.undefined({
    error: "transcribe_audio takes no audioPath: send the audio as audioBase64",
  }).optional(),
  audioBase64: z.preprocess(
    (v) => (v === "" || v === null ? undefined : v),
    z.string({ error: "audioBase64 is required" }),
  ).describe(
    "The audio itself as base64 (plain or a data: URL), e.g. from blobToBase64",
  ),
  ...commonArgs,
  engine: plainName("engine").describe("Engine for this run only"),
  model: plainName("model").describe(
    "Model for this run only, by name (base.en); paths are refused",
  ),
});

/** A data name from free text: lowercase letters, digits, - . and _. */
export function dataName(raw: string): string {
  const name = raw.toLowerCase().replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  if (!name) throw new Error(`cannot make a data name from "${raw}"`);
  return name;
}

function baseName(path: string): string {
  const file = path.split("/").pop() ?? path;
  const dot = file.lastIndexOf(".");
  return dot > 0 ? file.slice(0, dot) : file;
}

/** The engine and model a run uses, for the record. */
async function effective(
  bin: string,
  engine: string | undefined,
  model: string | undefined,
  signal?: AbortSignal,
): Promise<{ engine: string | null; model: string | null }> {
  let e: string | null = engine ?? null;
  if (!e && model) {
    // A model from another engine selects that engine. The lookup only
    // fills the record, so a catalog voxtype cannot list leaves it unknown
    // rather than failing a transcription that would work.
    try {
      e = findModel(await catalog(bin, undefined, signal), model)?.engine ??
        null;
    } catch (err) {
      if (signal?.aborted) throw err;
    }
  }
  if (!e) e = await configGet(bin, "engine", signal);
  const m = model ?? (e ? await configGet(bin, `${e}.model`, signal) : null);
  return { engine: e, model: m };
}

/** Transcribe one piece of audio and write its records: both methods' body. */
async function runTranscription(
  args: z.infer<typeof TranscribeArgs>,
  ctx: VoxtypeContext,
): Promise<{ dataHandles: unknown[] }> {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const voxtypeVersion = await version(g.binary, ctx.signal);
  if (voxtypeVersion === null) {
    throw new Error(
      `voxtype is not installed (${g.binary} not found): install it ` +
        `from https://voxtype.io, or set binary to its path`,
    );
  }
  const engine = args.engine ?? g.engine;
  const modelName = args.model ?? g.model;
  const language = args.language ?? g.language;
  const prompt = args.prompt ?? g.prompt;

  let input: { bytes: Uint8Array; mimeType?: string; original?: string };
  let path: string | null = null;
  if (args.audioPath !== undefined) {
    path = resolvePath(ctx, args.audioPath);
    input = {
      bytes: await Deno.readFile(path),
      mimeType: args.mimeType,
      original: path,
    };
  } else {
    const decoded = decodeBase64(args.audioBase64!);
    input = {
      bytes: decoded.bytes,
      mimeType: args.mimeType ?? decoded.mimeType,
    };
  }

  const workDir = await Deno.makeTempDir({ prefix: "swamp-voxtype-" });
  try {
    const audio = await prepareAudio(
      input,
      workDir,
      g.ffmpeg,
      ctx.signal,
    );
    const name = dataName(
      args.name ??
        (path ? baseName(path) : `audio-${audio.sha256.slice(0, 12)}`),
    );
    const used = await effective(
      g.binary,
      engine,
      modelName,
      ctx.signal,
    );
    ctx.logger.info(
      `transcribing ${path ?? `${audio.bytes} bytes of base64 audio`}` +
        `${audio.converted ? " (converted to WAV)" : ""} with ` +
        `${used.engine ?? "?"} ${used.model ?? "?"}`,
    );
    const started = performance.now();
    const result = await transcribeFile(g.binary, audio.wavPath, {
      engine,
      model: modelName,
      language,
      threads: g.threads,
      prompt,
      signal: ctx.signal,
    });
    const elapsedMs = Math.round(performance.now() - started);
    if (!result.text) {
      if (args.requireSpeech) {
        throw new Error("voxtype heard no speech in the audio");
      }
      ctx.logger.warn("voxtype heard no speech; storing an empty text");
    }
    const data: Transcript = {
      name,
      text: result.text,
      wordCount: result.text ? result.text.split(/\s+/).length : 0,
      audioSeconds: result.audioSeconds,
      source: {
        kind: path ? "file" : "base64",
        path,
        mimeType: input.mimeType ?? null,
        sha256: audio.sha256,
        bytes: audio.bytes,
        converted: audio.converted,
      },
      engine: used.engine,
      model: used.model,
      language: language ?? null,
      prompt: prompt ?? null,
      voxtypeVersion,
      elapsedMs,
      audioName: args.keepAudio ? `${name}-audio` : null,
      metadata: args.metadata,
      transcribedAt: new Date().toISOString(),
    };
    ctx.logger.info(
      `transcript ${name}: ${data.wordCount} words in ${elapsedMs}ms`,
    );
    const handles = [await ctx.writeResource("transcript", name, data)];
    if (args.keepAudio) {
      // Kept as given, so it plays back in the format it came in.
      const contentType = input.mimeType ??
        (audio.converted ? "application/octet-stream" : "audio/wav");
      handles.push(
        await ctx.createFileWriter("audio", `${name}-audio`, {
          contentType,
        })
          .writeAll(input.bytes),
      );
    }
    return { dataHandles: handles };
  } finally {
    await Deno.remove(workDir, { recursive: true }).catch(() => {});
  }
}

/** The `@swamp/voxtype/transcribe` behavior: speech to text, stored as data. */
export const model = {
  type: "@swamp/voxtype/transcribe",
  version: "2026.12.03.1",
  upgrades: [
    {
      toVersion: "2026.12.03.1",
      description:
        "Transcript text no longer carries voxtype's status lines (resampled WAVs, VAD), and whisper's non-speech markers alone count as no speech",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgs,
  resources: {
    transcript: {
      description:
        "Text voxtype heard in one piece of audio, named by the name argument, the file, or the audio's hash",
      schema: TranscriptSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  files: {
    audio: {
      description:
        "The audio a transcript was made from, as given, when keepAudio is set; named <transcript name>-audio",
      contentType: "application/octet-stream",
      lifetime: "infinite" as const,
      garbageCollection: 3,
    },
  },
  methods: {
    transcribe: {
      description:
        "Turn speech (a WAV or other audio file, or base64 audio) into text and store it as a transcript",
      arguments: TranscribeArgs,
      execute: (args: z.infer<typeof TranscribeArgs>, ctx: VoxtypeContext) =>
        runTranscription(args, ctx),
    },
    transcribe_audio: {
      description:
        "Turn base64 audio (a swamp app's recording) into text and store it " +
        "as a transcript. Takes no file path, so an app granted this method " +
        "cannot read host files",
      arguments: TranscribeAudioArgs,
      execute: (
        args: z.infer<typeof TranscribeAudioArgs>,
        ctx: VoxtypeContext,
      ) => runTranscription({ ...args, audioPath: undefined }, ctx),
    },
  },
};
