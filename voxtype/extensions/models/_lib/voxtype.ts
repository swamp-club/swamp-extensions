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
 * The voxtype CLI, as the behaviors use it: version, engines, doctor, the
 * model catalog, model downloads, resolved config, and one-shot file
 * transcription (`voxtype transcribe`). Never the daemon, the hotkey or the
 * typing output: these behaviors only turn audio into text.
 *
 * @module
 */

import { z } from "zod";
import { exec, NotInstalledError, run } from "./exec.ts";

export const EngineSchema = z.object({
  name: z.string(),
  compiled: z.boolean(),
  active: z.boolean(),
});
export type Engine = z.infer<typeof EngineSchema>;

export const DoctorCheckSchema = z.object({
  id: z.string(),
  severity: z.string(),
  message: z.string(),
  fix: z.string().optional(),
});

export const DoctorSchema = z.object({
  ok: z.boolean(),
  errors: z.number(),
  warnings: z.number(),
  checks: z.array(DoctorCheckSchema),
});
export type Doctor = z.infer<typeof DoctorSchema>;

const RawCatalog = z.object({
  engines: z.record(
    z.string(),
    z.object({
      default: z.string().optional(),
      models: z.array(
        z.object({
          name: z.string(),
          download_arg: z.string().optional(),
          downloadable: z.boolean().optional(),
          installed: z.boolean(),
        }).loose(),
      ),
    }).loose(),
  ),
}).loose();

export const CatalogModelSchema = z.object({
  name: z.string(),
  downloadArg: z.string(),
  downloadable: z.boolean(),
  installed: z.boolean(),
  default: z.boolean(),
});
export type CatalogModel = z.infer<typeof CatalogModelSchema>;

export const CatalogEngineSchema = z.object({
  engine: z.string(),
  default: z.string().nullable(),
  models: z.array(CatalogModelSchema),
});
export type CatalogEngine = z.infer<typeof CatalogEngineSchema>;

/** Installed version ("1.3.2"), or null when the binary is not there. */
export async function version(
  bin: string,
  signal?: AbortSignal,
): Promise<string | null> {
  try {
    const out = await run({ bin, args: ["--version"], signal });
    const m = out.stdout.match(/(\d+\.\d+\.\d+\S*)/);
    return m ? m[1] : out.stdout.trim();
  } catch (err) {
    if (err instanceof NotInstalledError) return null;
    throw err;
  }
}

/** Transcription engines and which are compiled into this binary. */
export async function engines(
  bin: string,
  signal?: AbortSignal,
): Promise<Engine[]> {
  const out = await run({ bin, args: ["info", "engines", "--json"], signal });
  return z.array(EngineSchema).parse(JSON.parse(out.stdout));
}

/** `voxtype doctor --json`; it exits 1 when a check failed, still with JSON. */
export async function doctor(
  bin: string,
  signal?: AbortSignal,
): Promise<Doctor> {
  const out = await exec({ bin, args: ["doctor", "--json"], signal });
  try {
    return DoctorSchema.parse(JSON.parse(out.stdout));
  } catch {
    throw new Error(
      `voxtype doctor gave no JSON (exit ${out.exitCode}): ${
        out.stderr.trim().split("\n").slice(-5).join("\n")
      }`,
    );
  }
}

/** The model catalog per engine, optionally for one engine. */
export async function catalog(
  bin: string,
  engine: string | undefined,
  signal?: AbortSignal,
): Promise<CatalogEngine[]> {
  const args = ["info", "models", "--json"];
  if (engine) args.push("--engine", engine);
  const out = await run({ bin, args, signal });
  const raw = RawCatalog.parse(JSON.parse(out.stdout));
  return Object.entries(raw.engines)
    .map(([name, e]) => ({
      engine: name,
      default: e.default ?? null,
      models: e.models.map((m) => ({
        name: m.name,
        downloadArg: m.download_arg ?? m.name,
        downloadable: m.downloadable ?? false,
        installed: m.installed,
        default: m.name === e.default,
      })),
    }))
    .sort((a, b) => a.engine.localeCompare(b.engine));
}

/** Find a model by name or download argument, with its engine. */
export function findModel(
  engines: CatalogEngine[],
  name: string,
): { engine: string; model: CatalogModel } | undefined {
  for (const e of engines) {
    const model = e.models.find((m) =>
      m.name === name || m.downloadArg === name
    );
    if (model) return { engine: e.engine, model };
  }
  return undefined;
}

/** Download a model (`voxtype setup --download --model <name>`). */
export async function downloadModel(
  bin: string,
  name: string,
  activate: boolean,
  signal?: AbortSignal,
): Promise<void> {
  const args = ["setup", "--download", "--model", name, "--quiet"];
  if (activate) args.push("--activate");
  await run({ bin, args, signal });
}

/** A resolved config value (`voxtype config get <key> --json`). */
export async function configGet(
  bin: string,
  key: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const out = await exec({
    bin,
    args: ["config", "get", key, "--json"],
    signal,
  });
  if (out.exitCode !== 0) return null;
  try {
    const v = (JSON.parse(out.stdout) as { value?: unknown }).value;
    return v === undefined || v === null ? null : String(v);
  } catch {
    return null;
  }
}

export interface TranscribeOptions {
  engine?: string;
  model?: string;
  language?: string;
  threads?: number;
  prompt?: string;
  signal?: AbortSignal;
}

/** The argv for one `voxtype transcribe` of a WAV file. */
export function transcribeArgs(file: string, o: TranscribeOptions): string[] {
  const args = ["--quiet"];
  if (o.engine) args.push("--engine", o.engine);
  if (o.model) args.push("--model", o.model);
  if (o.language) args.push("--language", o.language);
  if (o.threads) args.push("--threads", String(o.threads));
  if (o.prompt) args.push("--initial-prompt", o.prompt);
  args.push("transcribe", file);
  return args;
}

export interface Transcription {
  text: string;
  /** Audio length voxtype reports processing, when it reports it. */
  audioSeconds: number | null;
}

/**
 * Parse `voxtype transcribe` stdout. VoxType prints status lines ("Loading
 * audio file", "Audio format", "Resampling from", "Processing N samples
 * (Xs)...", and with VAD on "VAD backend", "VAD: ..."), then the transcript
 * after a blank line (`println!("\n{text}")`). Everything before the first
 * blank line is status, whatever it says; everything after it is the text.
 * No blank line means voxtype stopped before transcribing (VAD found no
 * speech), so the text is empty. The audio length comes from the
 * "Processing" line wherever it sits in the status block, or is null.
 */
export function parseTranscribeOutput(stdout: string): Transcription {
  const lines = stdout.split(/\r?\n/);
  const blank = lines.findIndex((l) => l.trim() === "");
  const header = blank < 0 ? lines : lines.slice(0, blank);
  const body = blank < 0 ? [] : lines.slice(blank + 1);
  let audioSeconds: number | null = null;
  for (const line of header) {
    const m = line.match(/^Processing \d+ samples \(([\d.]+)s\)/);
    if (m) audioSeconds = Number(m[1]);
  }
  const text = body.join("\n").trim();
  return { text: MARKERS_ONLY.test(text) ? "" : text, audioSeconds };
}

/**
 * Text that is only whisper's non-speech markers ("[BLANK_AUDIO]", "[MUSIC]",
 * "(cough)"): whisper.cpp writes them as text for silence and noise, so
 * they mean no speech. Markers among words are kept.
 */
const MARKERS_ONLY = /^(?:\s*(?:\[[^\]\n]*\]|\([^)\n]*\)))+\s*$/;

/** Transcribe one WAV file. */
export async function transcribeFile(
  bin: string,
  file: string,
  o: TranscribeOptions,
): Promise<Transcription> {
  const out = await run({
    bin,
    args: transcribeArgs(file, o),
    signal: o.signal,
  });
  return parseTranscribeOutput(out.stdout);
}
