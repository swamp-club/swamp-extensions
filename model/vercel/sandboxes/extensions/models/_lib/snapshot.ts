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

// Auto-generated shared helper for Vercel sandbox extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

import {
  asRecord,
  call,
  type Doc,
  GONE,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
  project,
  sandboxName,
  settled,
  type VercelArgs,
} from "./sandbox_api.ts";

function snapshotId(context: MethodContext, args: { id?: string }): string {
  const id = args.id ?? context.globalArgs.snapshotId;
  if (typeof id !== "string" || !/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error(
      `Set snapshotId to the ID of a snapshot, such as "snap_abc123"${
        id === undefined ? "" : `, not "${id}"`
      }`,
    );
  }
  return id;
}

const snapshotPath = (id: string) => `/v2/sandboxes/snapshots/${id}`;

export async function listSnapshots(
  g: VercelArgs,
  sandbox?: string,
): Promise<Doc[]> {
  return await listAll(g, "/v2/sandboxes/snapshots", "snapshots", {
    project: project(g),
    name: sandbox,
  });
}

/** A snapshot, or null when it does not exist or has been deleted. */
async function findSnapshot(g: VercelArgs, id: string): Promise<Doc | null> {
  try {
    const doc = await call(g, { method: "GET", path: snapshotPath(id) });
    const snapshot = asRecord(doc.snapshot);
    if (!snapshot) throw new Error(`Vercel returned no snapshot for "${id}"`);
    // Vercel goes on answering for a snapshot that was deleted or expired.
    return snapshot.status === "deleted" ? null : snapshot;
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

async function writeGone(
  context: MethodContext,
  id: string,
  live: Doc | null,
): Promise<MethodResult> {
  const handle = await context.writeResource("state", id, {
    ...live,
    id,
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
  if (!live) throw new Error(`Snapshot "${id}" not found, or deleted`);
  return { dataHandles: [await context.writeResource("state", id, live)] };
}

/** Like get, but records a missing snapshot instead of failing. */
export async function syncSnapshot(
  context: MethodContext,
): Promise<MethodResult> {
  const id = snapshotId(context, {});
  const live = await findSnapshot(context.globalArgs, id);
  if (!live) return await writeGone(context, id, null);
  return { dataHandles: [await context.writeResource("state", id, live)] };
}

export async function listAndStoreSnapshots(
  context: MethodContext,
  args: { sandbox?: string },
): Promise<MethodResult> {
  const sandbox = args.sandbox === undefined
    ? undefined
    : sandboxName(args.sandbox, "sandbox");
  const dataHandles: unknown[] = [];
  for (const live of await listSnapshots(context.globalArgs, sandbox)) {
    if (live.status === "deleted") continue;
    const id = snapshotId(context, { id: String(live.id) });
    dataHandles.push(await context.writeResource("state", id, live));
  }
  return { dataHandles };
}

export async function deleteSnapshot(
  context: MethodContext,
  args: { id?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const id = snapshotId(context, args);
  const live = await findSnapshot(g, id);
  if (live) {
    try {
      await settled(
        g,
        { method: "DELETE", path: snapshotPath(id) },
        async () => (await findSnapshot(g, id)) ? null : {},
      );
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, id, live);
}
