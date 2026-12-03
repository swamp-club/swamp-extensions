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
 * Test doubles: a method context that keeps what it is given to write, and
 * a fake process boundary that records argv and answers each binary from a
 * handler.
 *
 * @module
 */

import type { VoxtypeContext } from "./context.ts";
import {
  type ExecRequest,
  type ExecResult,
  resetCommandExecutor,
  setCommandExecutor,
} from "./exec.ts";

export interface Written {
  spec: string;
  name: string;
  data: Record<string, unknown>;
}

export interface WrittenFile {
  spec: string;
  name: string;
  contentType?: string;
  bytes: Uint8Array;
}

export interface FakeContext extends VoxtypeContext {
  written: Written[];
  files: WrittenFile[];
  logs: string[];
}

export function fakeContext(
  globalArgs: Record<string, unknown> = {},
  repoDir?: string,
): FakeContext {
  const written: Written[] = [];
  const files: WrittenFile[] = [];
  const logs: string[] = [];
  const log = (level: string) => (msg: string) => logs.push(`${level}: ${msg}`);
  // swamp refuses two data items with one name in a run, whatever the spec
  const names = new Set<string>();
  const claim = (name: string) => {
    if (names.has(name)) {
      throw new Error(`Duplicate data instance name '${name}'`);
    }
    names.add(name);
  };
  return {
    written,
    files,
    logs,
    signal: new AbortController().signal,
    repoDir,
    globalArgs,
    logger: {
      debug: log("debug"),
      info: log("info"),
      warn: log("warn"),
      error: log("error"),
    },
    writeResource: (spec, name, data) => {
      claim(name);
      written.push({ spec, name, data: JSON.parse(JSON.stringify(data)) });
      return Promise.resolve({ spec, name });
    },
    createFileWriter: (spec, name, overrides) => ({
      writeAll: (bytes) => {
        claim(name);
        files.push({ spec, name, contentType: overrides?.contentType, bytes });
        return Promise.resolve({ spec, name });
      },
    }),
  };
}

/** Answer for one call: a result, or a thrown error (e.g. NotFound). */
export type Handler = (req: ExecRequest) => Partial<ExecResult> | Error;

/**
 * Install a fake executor. `handlers` answer by binary name; a binary with
 * no handler is "not found". Returns the recorded calls.
 */
export function fakeExec(handlers: Record<string, Handler>): ExecRequest[] {
  const calls: ExecRequest[] = [];
  setCommandExecutor((req) => {
    calls.push({ bin: req.bin, args: [...req.args] });
    const h = handlers[req.bin];
    if (!h) return Promise.reject(new Deno.errors.NotFound(req.bin));
    const out = h(req);
    if (out instanceof Error) return Promise.reject(out);
    return Promise.resolve({
      exitCode: out.exitCode ?? 0,
      stdout: out.stdout ?? "",
      stderr: out.stderr ?? "",
    });
  });
  return calls;
}

export function restoreExec(): void {
  resetCommandExecutor();
}

/** A minimal 16 kHz mono 16-bit WAV of `samples` silent samples. */
export function wavBytes(samples = 16): Uint8Array {
  const data = samples * 2;
  const buf = new ArrayBuffer(44 + data);
  const v = new DataView(buf);
  const str = (o: number, s: string) =>
    [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + data, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true);
  v.setUint32(28, 32000, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, data, true);
  return new Uint8Array(buf);
}

/** What `voxtype transcribe` prints for `text`. */
export function transcribeStdout(file: string, text: string): string {
  return `Loading audio file: "${file}"\n` +
    "Audio format: 16000 Hz, 1 channel(s), Int\n" +
    "Processing 41982 samples (2.62s)...\n\n" +
    `${text}\n`;
}

/** `voxtype info models --json` with whisper base.en installed. */
export const CATALOG_JSON = JSON.stringify({
  engines: {
    whisper: {
      default: "base.en",
      models: [
        {
          name: "tiny.en",
          download_arg: "tiny.en",
          downloadable: true,
          installed: false,
        },
        {
          name: "base.en",
          download_arg: "base.en",
          downloadable: true,
          installed: true,
        },
      ],
    },
    parakeet: {
      default: "parakeet-ultra-Q8_0.gguf",
      models: [
        {
          name: "parakeet-ultra-Q8_0.gguf",
          download_arg: "parakeet-ultra-Q8_0.gguf",
          downloadable: true,
          installed: false,
        },
      ],
    },
    moonshine: { default: "base", models: [] },
  },
  pending_gguf: [],
  verified: false,
});
