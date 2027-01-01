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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

import {
  call,
  type Doc,
  type E2bArgs,
  find,
  GONE,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
  sandboxName,
} from "./e2b.ts";

/** As E2B writes them: "abc123:default", or "team/name:tag" for a named one */
const SNAPSHOT_ID = /^(?:[a-z0-9_-]+\/)?[a-z0-9_-]+(?::[A-Za-z0-9_.-]+)?$/;

function snapshotId(context: MethodContext, args: { id?: string }): string {
  const id = args.id ?? context.globalArgs.snapshotId;
  if (typeof id !== "string" || !SNAPSHOT_ID.test(id)) {
    throw new Error(
      `Set snapshotId to the ID of a snapshot, such as "abc123:default"${
        id === undefined ? "" : `, not "${id}"`
      }`,
    );
  }
  return id;
}

export const listSnapshots = (
  g: E2bArgs,
  query: { sandboxID?: string; name?: string } = {},
): Promise<Doc[]> => listAll(g, "/snapshots", query);

/** Data instance names cannot hold a slash, and a colon is safer left out. */
const recordOf = (id: string) => id.replaceAll(/[/:]/g, ".");

/** The ID with the tag that E2B assumes when there is none. */
const tagged = (id: string) => id.includes(":") ? id : `${id}:default`;

/** A snapshot, or null when it does not exist. */
export async function findSnapshot(
  g: E2bArgs,
  id: string,
): Promise<Doc | null> {
  const found = await listSnapshots(g, { name: id });
  return found.find(({ snapshotID, names }) =>
    [snapshotID, ...(Array.isArray(names) ? names : [])].some((known) =>
      known === tagged(id) || String(known).endsWith(`/${tagged(id)}`)
    )
  ) ?? null;
}

/** Deletes a snapshot. One that is gone already is fine. */
export async function removeSnapshot(g: E2bArgs, id: string): Promise<void> {
  try {
    await call(g, {
      method: "DELETE",
      path: `/templates/${encodeURIComponent(id)}`,
    });
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
}

async function store(
  context: MethodContext,
  live: Doc,
): Promise<MethodResult> {
  return {
    dataHandles: [
      await context.writeResource(
        "state",
        recordOf(String(live.snapshotID)),
        live,
      ),
    ],
  };
}

async function writeGone(
  context: MethodContext,
  id: string,
  live: Doc | null,
): Promise<MethodResult> {
  const snapshotID = String(live?.snapshotID ?? tagged(id));
  const handle = await context.writeResource("state", recordOf(snapshotID), {
    ...live,
    snapshotID,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

export async function getSnapshot(
  context: MethodContext,
  args: { id?: string },
): Promise<MethodResult> {
  const id = snapshotId(context, args);
  const live = await findSnapshot(context.globalArgs, id);
  if (!live) throw new Error(`Snapshot "${id}" not found`);
  return await store(context, live);
}

/** Like get, but records a missing snapshot instead of failing. */
export async function syncSnapshot(
  context: MethodContext,
): Promise<MethodResult> {
  const id = snapshotId(context, {});
  const live = await findSnapshot(context.globalArgs, id);
  return live ? await store(context, live) : await writeGone(context, id, null);
}

export async function listAndStoreSnapshots(
  context: MethodContext,
  args: { sandbox?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  let sandboxID: string | undefined;
  if (args.sandbox !== undefined) {
    const name = sandboxName(args.sandbox, "sandbox");
    const doc = await find(
      { ...context, globalArgs: g, readResource: undefined },
      name,
    );
    // E2B still lists the snapshots of a deleted sandbox, by its ID.
    sandboxID = doc ? String(doc.sandboxID) : name;
  }
  const dataHandles: unknown[] = [];
  for (const live of await listSnapshots(g, { sandboxID })) {
    if (!SNAPSHOT_ID.test(String(live.snapshotID))) {
      context.logger.warning("Skipped a snapshot with an unusual ID: {id}", {
        id: String(live.snapshotID),
      });
      continue;
    }
    dataHandles.push(...(await store(context, live)).dataHandles);
  }
  return { dataHandles };
}

/**
 * Deletes a snapshot, but only something that E2B lists as one: the call for
 * it deletes templates as well.
 */
export async function deleteSnapshot(
  context: MethodContext,
  args: { id?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const id = snapshotId(context, args);
  const live = await findSnapshot(g, id);
  if (live) await removeSnapshot(g, String(live.snapshotID));
  return await writeGone(context, id, live);
}
