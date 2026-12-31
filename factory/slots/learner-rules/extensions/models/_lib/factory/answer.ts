// Generated from factory/_shared/lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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

import type { DataRecord, RecordsContext, ResourceHandle } from "./context.ts";
import { FactoryError } from "./errors.ts";

/**
 * What a called behavior wrote in one record. On a remote worker the answer
 * says only which version that is, so exactly that version is read. Never the
 * latest: that may be another run's.
 */
export async function valuesOf(
  { queryData, dataRepository }: RecordsContext,
  behavior: string,
  { name, version, attributes }: ResourceHandle,
): Promise<Record<string, unknown> | undefined> {
  if (attributes || version === undefined) return attributes;
  const records = await queryData?.([
    `modelName == ${JSON.stringify(behavior)}`,
    `name == ${JSON.stringify(name)}`,
    `version == ${version}`,
    `ns == ${JSON.stringify(dataRepository?.namespace ?? "")}`,
  ].join(" && ")) as DataRecord[] | undefined;
  // One deleted and created again counts its versions from 1 once more.
  const found = records?.toSorted((a, b) =>
    +new Date(a.createdAt) - +new Date(b.createdAt)
  ).at(-1);
  if (found) return found.attributes;
  throw new FactoryError(
    "answer_unreadable",
    `"${behavior}" answered with version ${version} of "${name}", which cannot be read here`,
  );
}

/** The values of the record with this name, among those a call answered with. */
export async function valuesNamed(
  context: RecordsContext,
  behavior: string,
  resources: readonly ResourceHandle[],
  name: string,
): Promise<Record<string, unknown> | undefined> {
  const found = resources.find((one) => one.name === name);
  return found && await valuesOf(context, behavior, found);
}
