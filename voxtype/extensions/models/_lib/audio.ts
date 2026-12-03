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
 * Getting audio into the shape `voxtype transcribe` reads: a WAV file. Audio
 * arrives as a file path or as base64 text (what a swamp app's
 * `blobToBase64` makes of a recording). A WAV is used as it is; anything
 * else (webm/opus from a browser, ogg, mp3, m4a...) goes through ffmpeg to
 * 16 kHz mono 16-bit PCM WAV.
 *
 * @module
 */

import { encodeHex } from "jsr:@std/encoding@1.0.10/hex";
import { run } from "./exec.ts";

/** True when the bytes start with a RIFF/WAVE header. */
export function isWav(bytes: Uint8Array): boolean {
  if (bytes.length < 12) return false;
  const tag = (o: number) => String.fromCharCode(...bytes.subarray(o, o + 4));
  return tag(0) === "RIFF" && tag(8) === "WAVE";
}

/**
 * Decode base64 audio. Accepts plain base64 (as `blobToBase64` writes it), a
 * `data:<mime>;base64,` URL, URL-safe base64 and embedded whitespace.
 */
export function decodeBase64(text: string): {
  bytes: Uint8Array;
  mimeType?: string;
} {
  let body = text.trim();
  let mimeType: string | undefined;
  const dataUrl = body.match(/^data:([^;,]*)(?:;[^,]*)?;base64,/);
  if (dataUrl) {
    mimeType = dataUrl[1] || undefined;
    body = body.slice(dataUrl[0].length);
  }
  body = body.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  while (body.length % 4 !== 0) body += "=";
  let bin: string;
  try {
    bin = atob(body);
  } catch {
    throw new Error("audioBase64 is not valid base64");
  }
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, mimeType };
}

/** Hex sha256 of the bytes. */
export async function sha256(bytes: Uint8Array): Promise<string> {
  const buf = new Uint8Array(bytes).buffer;
  return encodeHex(new Uint8Array(await crypto.subtle.digest("SHA-256", buf)));
}

/** A file extension for a mime type, so ffmpeg's probe has a hint. */
export function extensionFor(mimeType: string | undefined): string {
  const base = (mimeType ?? "").split(";")[0].trim().toLowerCase();
  const known: Record<string, string> = {
    "audio/wav": "wav",
    "audio/x-wav": "wav",
    "audio/wave": "wav",
    "audio/webm": "webm",
    "video/webm": "webm",
    "audio/ogg": "ogg",
    "audio/opus": "opus",
    "audio/mpeg": "mp3",
    "audio/mp3": "mp3",
    "audio/mp4": "m4a",
    "audio/x-m4a": "m4a",
    "audio/aac": "aac",
    "audio/flac": "flac",
  };
  return known[base] ?? "bin";
}

/**
 * The ffmpeg demuxer for each audio type a caller may send as bytes. Bytes
 * from a caller (an app's recording) are decoded only as one of these, named
 * with -f, so ffmpeg never probes them: probing could pick a playlist or
 * reference format (HLS, concat) that opens other files on the host.
 */
const DEMUXERS: Record<string, { format: string; options?: string[] }> = {
  webm: { format: "matroska" },
  ogg: { format: "ogg" },
  opus: { format: "ogg" },
  mp3: { format: "mp3" },
  // mp4 and m4a can reference external media ("drefs"): keep that off
  m4a: { format: "mov", options: ["-enable_drefs", "0"] },
  aac: { format: "aac" },
  flac: { format: "flac" },
};

/** The audio types bytes may be sent as, for error messages and docs. */
export const ACCEPTED_TYPES =
  "audio/wav, audio/webm, audio/ogg, audio/opus, audio/mpeg, audio/mp4, " +
  "audio/aac, audio/flac";

export interface PreparedAudio {
  /** The WAV file voxtype reads. */
  wavPath: string;
  sha256: string;
  bytes: number;
  /** True when ffmpeg converted the input to WAV. */
  converted: boolean;
}

/**
 * Turn input bytes into a WAV voxtype can read, under `workDir`. `original`
 * is the path the bytes came from, when they came from a file: a WAV file is
 * then read in place.
 */
export async function prepareAudio(
  input: { bytes: Uint8Array; mimeType?: string; original?: string },
  workDir: string,
  ffmpeg: string,
  signal?: AbortSignal,
): Promise<PreparedAudio> {
  if (input.bytes.length === 0) throw new Error("the audio is empty");
  const digest = await sha256(input.bytes);
  if (isWav(input.bytes)) {
    let wavPath = input.original;
    if (!wavPath) {
      wavPath = `${workDir}/input.wav`;
      await Deno.writeFile(wavPath, input.bytes);
    }
    return {
      wavPath,
      sha256: digest,
      bytes: input.bytes.length,
      converted: false,
    };
  }
  // A file the caller named is the caller's own: ffmpeg reads it as it is.
  // Bytes are decoded only as the type they were sent as.
  let source = input.original;
  let inputOptions: string[] = [];
  if (!source) {
    const ext = extensionFor(input.mimeType);
    const demuxer = DEMUXERS[ext];
    if (!demuxer) {
      throw new Error(
        `audio sent as ${
          input.mimeType ? `"${input.mimeType}"` : "bytes with no mimeType"
        } is not a WAV file, and is not a type this behavior decodes: send ` +
          `mimeType as one of ${ACCEPTED_TYPES}`,
      );
    }
    source = `${workDir}/input.${ext}`;
    await Deno.writeFile(source, input.bytes);
    inputOptions = [
      "-protocol_whitelist",
      "file",
      ...(demuxer.options ?? []),
      "-f",
      demuxer.format,
    ];
  }
  const wavPath = `${workDir}/converted.wav`;
  await run({
    bin: ffmpeg,
    args: [
      "-nostdin",
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      ...inputOptions,
      "-i",
      source,
      "-vn",
      "-ar",
      "16000",
      "-ac",
      "1",
      "-c:a",
      "pcm_s16le",
      wavPath,
    ],
    signal,
  });
  return {
    wavPath,
    sha256: digest,
    bytes: input.bytes.length,
    converted: true,
  };
}
