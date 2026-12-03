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
 * The parts of swamp's method context the voxtype behaviors use.
 *
 * @module
 */

export interface Logger {
  debug: (msg: string) => void;
  info: (msg: string) => void;
  warn: (msg: string) => void;
  error: (msg: string) => void;
}

/** Writes one file resource (swamp's DataWriter, the part used here). */
export interface FileWriter {
  writeAll: (content: Uint8Array) => Promise<unknown>;
}

export interface VoxtypeContext {
  signal: AbortSignal;
  repoDir?: string;
  globalArgs: Record<string, unknown>;
  logger: Logger;
  writeResource: (
    specName: string,
    name: string,
    data: Record<string, unknown>,
  ) => Promise<unknown>;
  createFileWriter: (
    specName: string,
    name: string,
    overrides?: { contentType?: string },
  ) => FileWriter;
}

/** A path from an argument: absolute, ~/, or relative to the repo. */
export function resolvePath(ctx: VoxtypeContext, p: string): string {
  if (p === "~" || p.startsWith("~/")) {
    const home = Deno.env.get("HOME");
    if (!home) throw new Error(`cannot expand ${p}: HOME is not set`);
    return home + p.slice(1);
  }
  if (p.startsWith("/")) return p;
  return `${ctx.repoDir ?? Deno.cwd()}/${p}`;
}
