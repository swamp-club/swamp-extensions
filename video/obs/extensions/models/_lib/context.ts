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
 * The parts of swamp's method context @swamp/video/obs uses, and the path
 * and latest-record helpers it shares with @swamp/video/brand (copied:
 * extensions can't import each other).
 *
 * @module
 */

export interface Logger {
  debug: (msg: string) => void;
  info: (msg: string) => void;
  warn: (msg: string) => void;
  error: (msg: string) => void;
}

export interface DataRecord {
  name?: string;
  version: number;
  attributes?: Record<string, unknown>;
}

export interface ObsContext {
  signal: AbortSignal;
  repoDir?: string;
  /** This instance; its name reads its own earlier data. */
  definition: { name: string };
  globalArgs: Record<string, unknown>;
  logger: Logger;
  writeResource: (
    specName: string,
    name: string,
    data: Record<string, unknown>,
  ) => Promise<unknown>;
  readModelData: (
    modelName: string,
    specName?: string,
  ) => Promise<DataRecord[]>;
}

/** An instance's latest record of a spec, optionally with a given name. */
export async function readLatest(
  ctx: ObsContext,
  instance: string,
  specName: string,
  name?: string,
): Promise<Record<string, unknown> | undefined> {
  const records = await ctx.readModelData(instance, specName);
  return records
    .filter((r) => name === undefined || r.name === name)
    .sort((a, b) => b.version - a.version)[0]?.attributes;
}
