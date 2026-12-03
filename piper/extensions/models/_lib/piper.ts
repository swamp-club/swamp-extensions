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
 * The piper CLI (piper-tts, https://github.com/OHF-Voice/piper1-gpl) as the
 * behaviors use it: is it there, which version, and one synthesis of a text
 * file into a WAV file. Piper is installed outside swamp; nothing here
 * installs it.
 *
 * @module
 */

import { z } from "zod";
import { exec, NotInstalledError, run } from "./exec.ts";

/** How to get piper, for every "not installed" error. */
export const INSTALL_HINT = "install it with `uv tool install piper-tts` " +
  "(or `pipx install piper-tts`; see " +
  "https://github.com/OHF-Voice/piper1-gpl), or set binary to its path";

/** The error for a piper that is not there. */
export function notInstalled(bin: string): Error {
  return new Error(
    `piper is not installed (${bin} not found): ${INSTALL_HINT}`,
  );
}

/** True when `piper --help` runs; false when the binary is not there. */
export async function present(
  bin: string,
  signal?: AbortSignal,
): Promise<boolean> {
  try {
    await run({ bin, args: ["--help"], signal });
    return true;
  } catch (err) {
    if (err instanceof NotInstalledError) return false;
    throw err;
  }
}

/** Fail with how to install piper when it is not there. */
export async function requirePiper(
  bin: string,
  signal?: AbortSignal,
): Promise<void> {
  if (!(await present(bin, signal))) throw notInstalled(bin);
}

/** The file a binary name resolves to: itself when it has a /, else PATH. */
export async function which(bin: string): Promise<string | null> {
  const candidates = bin.includes("/")
    ? [bin]
    : (Deno.env.get("PATH") ?? "").split(":").filter(Boolean).map((d) =>
      `${d}/${bin}`
    );
  for (const c of candidates) {
    try {
      const st = await Deno.stat(c);
      if (st.isFile) return c;
    } catch {
      // not in this directory
    }
  }
  return null;
}

/**
 * The installed piper-tts version. piper has no --version, so this asks the
 * python in the binary's shebang (pip, pipx and uv all write one) for the
 * package's metadata. Null when that does not work: a version is nice to
 * record, never required.
 */
export async function version(
  bin: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const path = await which(bin);
  if (!path) return null;
  let first: string;
  try {
    const file = await Deno.open(path);
    try {
      const buf = new Uint8Array(512);
      const n = await file.read(buf);
      first = new TextDecoder().decode(buf.subarray(0, n ?? 0)).split("\n")[0];
    } finally {
      file.close();
    }
  } catch {
    return null;
  }
  const m = first.match(/^#!\s*(\S*python[\d.]*)\s*$/);
  if (!m) return null;
  try {
    const out = await exec({
      bin: m[1],
      args: [
        "-c",
        "import importlib.metadata as m; print(m.version('piper-tts'))",
      ],
      signal,
    });
    const v = out.stdout.trim();
    return out.exitCode === 0 && /^\d+\.\d+/.test(v) ? v : null;
  } catch {
    return null;
  }
}

/** A voice name split up: en_US-lessac-medium. */
export interface VoiceName {
  key: string;
  family: string;
  code: string;
  name: string;
  quality: string;
}

const VOICE_PATTERN =
  /^([a-z]{2,3})_([A-Za-z0-9]+)-([A-Za-z0-9_]+)-([A-Za-z0-9_]+)$/;

/** Parse a voice name, or fail saying what one looks like. */
export function parseVoice(voice: string): VoiceName {
  const m = voice.trim().match(VOICE_PATTERN);
  if (!m) {
    throw new Error(
      `"${voice}" is not a piper voice name: <language>-<name>-<quality>, ` +
        `like en_US-lessac-medium`,
    );
  }
  return {
    key: voice.trim(),
    family: m[1],
    code: `${m[1]}_${m[2]}`,
    name: m[3],
    quality: m[4],
  };
}

/** Where a voice's model and config live in a voice directory. */
export function voiceFiles(
  dir: string,
  voice: string,
): { model: string; config: string } {
  const v = parseVoice(voice);
  return { model: `${dir}/${v.key}.onnx`, config: `${dir}/${v.key}.onnx.json` };
}

async function size(path: string): Promise<number | null> {
  try {
    const st = await Deno.stat(path);
    return st.isFile ? st.size : null;
  } catch (err) {
    if (err instanceof Deno.errors.NotFound) return null;
    throw err;
  }
}

/** True when both of a voice's files are there and not empty. */
export async function voiceInstalled(
  dir: string,
  voice: string,
): Promise<boolean> {
  const f = voiceFiles(dir, voice);
  return ((await size(f.model)) ?? 0) > 0 && ((await size(f.config)) ?? 0) > 0;
}

/** Voices installed in a directory: every <voice>.onnx with its .onnx.json. */
export async function installedVoices(dir: string): Promise<string[]> {
  const found: string[] = [];
  try {
    for await (const e of Deno.readDir(dir)) {
      if (!e.isFile || !e.name.endsWith(".onnx")) continue;
      const key = e.name.slice(0, -".onnx".length);
      if (!VOICE_PATTERN.test(key)) continue;
      if (await voiceInstalled(dir, key)) found.push(key);
    }
  } catch (err) {
    if (err instanceof Deno.errors.NotFound) return [];
    throw err;
  }
  return found.sort();
}

/** The parts of a voice's .onnx.json the behaviors record. */
export const VoiceConfigSchema = z.object({
  audio: z.object({ sample_rate: z.number() }).loose(),
  num_speakers: z.number().default(1),
  speaker_id_map: z.record(z.string(), z.number()).default({}),
  language: z.object({ code: z.string() }).loose().optional(),
}).loose();
export type VoiceConfig = z.infer<typeof VoiceConfigSchema>;

/** Read a voice's config. */
export async function readVoiceConfig(path: string): Promise<VoiceConfig> {
  return VoiceConfigSchema.parse(JSON.parse(await Deno.readTextFile(path)));
}

/** URL of a voice file in the piper-voices layout under `base`. */
export function voiceUrl(
  base: string,
  voice: string,
  ext: ".onnx" | ".onnx.json",
): string {
  const v = parseVoice(voice);
  return `${base.replace(/\/+$/, "")}/${v.family}/${v.code}/${v.name}/` +
    `${v.quality}/${v.key}${ext}`;
}

/** Download one URL to `dest`, through a temporary file renamed at the end. */
export async function download(
  url: string,
  dest: string,
  signal?: AbortSignal,
): Promise<number> {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) {
    await res.body?.cancel();
    throw new Error(`download failed: ${url}: HTTP ${res.status}`);
  }
  const part = `${dest}.part`;
  const file = await Deno.open(part, {
    write: true,
    create: true,
    truncate: true,
  });
  try {
    await res.body.pipeTo(file.writable);
  } catch (err) {
    await Deno.remove(part).catch(() => {});
    throw err;
  }
  const bytes = (await Deno.stat(part)).size;
  if (bytes === 0) {
    await Deno.remove(part).catch(() => {});
    throw new Error(`download failed: ${url}: empty file`);
  }
  await Deno.rename(part, dest);
  return bytes;
}

/** One voice as the catalog (voices.json) lists it. */
export const CatalogVoiceSchema = z.object({
  voice: z.string(),
  language: z.string(),
  languageName: z.string(),
  country: z.string(),
  name: z.string(),
  quality: z.string(),
  speakers: z.number(),
  modelBytes: z.number().nullable(),
  installed: z.boolean(),
});
export type CatalogVoice = z.infer<typeof CatalogVoiceSchema>;

const RawVoices = z.record(
  z.string(),
  z.object({
    name: z.string(),
    language: z.object({
      code: z.string(),
      name_english: z.string().default(""),
      country_english: z.string().default(""),
    }).loose(),
    quality: z.string(),
    num_speakers: z.number().default(1),
    files: z.record(
      z.string(),
      z.object({ size_bytes: z.number() }).loose(),
    ).default({}),
  }).loose(),
);

/** Fetch voices.json and mark which voices are installed in `dir`. */
export async function catalog(
  base: string,
  dir: string,
  signal?: AbortSignal,
): Promise<CatalogVoice[]> {
  const url = `${base.replace(/\/+$/, "")}/voices.json`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    await res.body?.cancel();
    throw new Error(
      `could not read the voice catalog: ${url}: HTTP ${res.status}`,
    );
  }
  const raw = RawVoices.parse(await res.json());
  const installed = new Set(await installedVoices(dir));
  return Object.entries(raw).map(([key, v]) => {
    const model = Object.entries(v.files).find(([p]) =>
      p.endsWith(`/${key}.onnx`)
    );
    return {
      voice: key,
      language: v.language.code,
      languageName: v.language.name_english,
      country: v.language.country_english,
      name: v.name,
      quality: v.quality,
      speakers: v.num_speakers,
      modelBytes: model ? model[1].size_bytes : null,
      installed: installed.has(key),
    };
  }).sort((a, b) => a.voice.localeCompare(b.voice));
}

export interface SynthesisOptions {
  speaker?: number;
  lengthScale?: number;
  noiseScale?: number;
  noiseWScale?: number;
  sentenceSilence?: number;
  volume?: number;
  cuda?: boolean;
  signal?: AbortSignal;
}

/** The argv for one `piper` run from a text file into a WAV file. */
export function synthesizeArgs(
  files: { model: string; config: string },
  textFile: string,
  wavFile: string,
  o: SynthesisOptions,
): string[] {
  const args = ["-m", files.model, "-c", files.config, "-i", textFile];
  args.push("-f", wavFile);
  if (o.speaker !== undefined) args.push("-s", String(o.speaker));
  if (o.lengthScale !== undefined) {
    args.push("--length-scale", String(o.lengthScale));
  }
  if (o.noiseScale !== undefined) {
    args.push("--noise-scale", String(o.noiseScale));
  }
  if (o.noiseWScale !== undefined) {
    args.push("--noise-w-scale", String(o.noiseWScale));
  }
  if (o.sentenceSilence !== undefined) {
    args.push("--sentence-silence", String(o.sentenceSilence));
  }
  if (o.volume !== undefined) args.push("--volume", String(o.volume));
  if (o.cuda) args.push("--cuda");
  return args;
}

/** Run piper once: `textFile` in, `wavFile` out. */
export async function synthesizeFile(
  bin: string,
  files: { model: string; config: string },
  textFile: string,
  wavFile: string,
  o: SynthesisOptions,
): Promise<void> {
  await run({
    bin,
    args: synthesizeArgs(files, textFile, wavFile, o),
    signal: o.signal,
  });
}

export interface WavInfo {
  sampleRate: number;
  channels: number;
  bitsPerSample: number;
  seconds: number;
}

/** Format and length of a PCM WAV, from its RIFF chunks. */
export function wavInfo(bytes: Uint8Array): WavInfo {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (o: number) => String.fromCharCode(...bytes.subarray(o, o + 4));
  if (bytes.length < 12 || tag(0) !== "RIFF" || tag(8) !== "WAVE") {
    throw new Error("piper did not write a WAV file");
  }
  let fmt: Omit<WavInfo, "seconds"> | null = null;
  let o = 12;
  while (o + 8 <= bytes.length) {
    const id = tag(o);
    const len = v.getUint32(o + 4, true);
    // a short or truncated fmt chunk is skipped, so it ends as "no fmt"
    if (id === "fmt " && len >= 16 && o + 24 <= bytes.length) {
      fmt = {
        channels: v.getUint16(o + 10, true),
        sampleRate: v.getUint32(o + 12, true),
        bitsPerSample: v.getUint16(o + 22, true),
      };
    } else if (id === "data" && fmt) {
      const dataBytes = Math.min(len, bytes.length - o - 8);
      const frame = fmt.channels * (fmt.bitsPerSample / 8);
      return {
        ...fmt,
        seconds: frame > 0 && fmt.sampleRate > 0
          ? Math.round((dataBytes / frame / fmt.sampleRate) * 1000) / 1000
          : 0,
      };
    }
    o += 8 + len + (len % 2);
  }
  throw new Error("piper wrote a WAV file with no fmt or data chunk");
}
