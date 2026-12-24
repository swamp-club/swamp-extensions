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

import type { DataRecord, RunModelResult } from "../lib/context.ts";

/**
 * What calls from a remote worker answered. Swamp hands the caller only which
 * version of which record each is, and the values must be read by that.
 */
export class RemoteAnswers {
  readonly #records: DataRecord[] = [];

  /** The answer as a remote worker gets it. */
  withoutValues(modelName: string, result: RunModelResult): RunModelResult {
    if (!result.ok) return result;
    return {
      ok: true,
      resources: result.resources.map(({ attributes = {}, ...handle }) => {
        const version = this.#records.push({
          name: handle.name,
          version: this.#records.length + 1,
          modelType: "",
          modelName,
          createdAt: new Date(),
          attributes: structuredClone(attributes),
        });
        return { ...handle, version };
      }),
    };
  }

  /** The one record a query names in full, by behavior, name and version. */
  read(query: string): DataRecord[] {
    return this.#records.filter(({ modelName, name, version }) =>
      query === [
        `modelName == ${JSON.stringify(modelName)}`,
        `name == ${JSON.stringify(name)}`,
        `version == ${version}`,
        'ns == ""',
      ].join(" && ")
    );
  }
}
