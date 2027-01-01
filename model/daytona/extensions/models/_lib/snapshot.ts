// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

import {
  checkName,
  find,
  type MethodContext,
  type MethodResult,
} from "./daytona.ts";
import { deleteOne, getOne, type Kind, storeAll, syncOne } from "./records.ts";

export const SNAPSHOT: Kind = {
  what: "snapshot",
  path: "/snapshots",
  items: "snapshots",
  names: /^[A-Za-z0-9_-]{1,128}$/,
  rule: "at most 128 letters, digits, hyphens and underscores",
};

export const getSnapshot = (context: MethodContext, args: { name?: string }) =>
  getOne(SNAPSHOT, context, args);

export const syncSnapshot = (context: MethodContext) =>
  syncOne(SNAPSHOT, context);

export async function listAndStoreSnapshots(
  context: MethodContext,
  args: { sandbox?: string },
): Promise<MethodResult> {
  if (args.sandbox === undefined) return await storeAll(SNAPSHOT, context);
  const name = checkName(args.sandbox, "sandbox");
  // The records of this model are of snapshots, so they do not help here.
  const doc = await find({ ...context, readResource: undefined }, name);
  if (!doc) throw new Error(`Sandbox "${name}" not found`);
  return await storeAll(
    SNAPSHOT,
    context,
    (live) => live.sandbox_id === doc.id,
  );
}

export const deleteSnapshot = (
  context: MethodContext,
  args: { name?: string },
) => deleteOne(SNAPSHOT, context, args);
