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
  asRecord,
  call,
  type Doc,
  type E2bArgs,
  E2bError,
  GONE,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
  nameOf,
  parseJson,
  recordName,
  sendToVolume,
  timing,
} from "./e2b.ts";
import { MAX_FILE_BYTES, sha256, tooLarge, writeLocal } from "./files.ts";

const NAME = /^[A-Za-z0-9_-]{1,128}$/;
const MAX_LISTED = 10_000;

function volumeName(context: MethodContext, args: { name?: string }): string {
  const name = args.name ?? context.globalArgs.name;
  if (typeof name !== "string" || !NAME.test(name)) {
    throw new Error(
      "Set name to the name of a volume: at most 128 letters, digits, " +
        "hyphens and underscores",
    );
  }
  return name;
}

const pathOf = (live: Doc) =>
  `/volumes/${encodeURIComponent(String(live.volumeID))}`;

/** Looks a volume up by name or ID. E2B itself reads one only by its ID. */
async function findVolume(g: E2bArgs, name: string): Promise<Doc | null> {
  const all = await listAll(g, "/volumes", {});
  return all.find((volume) => volume.name === name) ??
    all.find((volume) => volume.volumeID === name) ?? null;
}

async function requireVolume(g: E2bArgs, name: string): Promise<Doc> {
  const live = await findVolume(g, name);
  if (!live) throw new Error(`Volume "${name}" not found`);
  return live;
}

/** The token that E2B returns with a volume is left out. */
const stateOf = ({ volumeID, name }: Doc): Doc => ({ volumeID, name });

async function store(context: MethodContext, live: Doc): Promise<MethodResult> {
  return {
    dataHandles: [
      await context.writeResource("state", String(live.name), stateOf(live)),
    ],
  };
}

async function writeGone(
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  const record = String(live?.name ?? name);
  const handle = await context.writeResource("state", record, {
    ...(live ? stateOf(live) : {}),
    name: record,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

export async function createVolume(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = volumeName(context, {});
  if (await findVolume(g, name)) {
    throw new Error(`Volume "${name}" already exists`);
  }
  try {
    const live = await call(g, {
      method: "POST",
      path: "/volumes",
      body: { name },
      // E2B takes no key to recognise a repeat by.
      noRepeat: true,
    });
    return await store(context, live);
  } catch (error) {
    // The answer was lost: there was no such volume before, so it is this one.
    const lost = error instanceof E2bError && error.outcomeUnknown;
    const live = lost ? await findVolume(g, name).catch(() => null) : null;
    if (!live) throw error;
    return await store(context, live);
  }
}

export async function getVolume(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = volumeName(context, args);
  return await store(context, await requireVolume(context.globalArgs, name));
}

/** Like get, but records a missing volume instead of failing. */
export async function syncVolume(
  context: MethodContext,
): Promise<MethodResult> {
  const name = volumeName(context, {});
  const live = await findVolume(context.globalArgs, name);
  return live
    ? await store(context, live)
    : await writeGone(context, name, null);
}

export async function listAndStoreVolumes(
  context: MethodContext,
): Promise<MethodResult> {
  const dataHandles: unknown[] = [];
  for (const live of await listAll(context.globalArgs, "/volumes", {})) {
    dataHandles.push(...(await store(context, live)).dataHandles);
  }
  return { dataHandles };
}

/**
 * Deletes a volume with its files. E2B does so even under a sandbox that has
 * it mounted, whose programs then fail to read it, so this looks first.
 */
export async function deleteVolume(
  context: MethodContext,
  args: { name?: string; force: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = volumeName(context, args);
  const live = await findVolume(g, name);
  if (live) {
    if (!args.force) {
      const users = (await listAll(g, "/v2/sandboxes", {
        state: "running,paused",
      })).filter(({ volumeMounts }) =>
        Array.isArray(volumeMounts) &&
        volumeMounts.some((mount) => asRecord(mount)?.name === live.name)
      );
      if (users.length) {
        throw new Error(
          `Volume "${name}" is in use by ${users.map(nameOf).join(", ")}. ` +
            "Delete those sandboxes first, or set force",
        );
      }
    }
    try {
      await call(g, { method: "DELETE", path: pathOf(live) });
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, name, live);
}

// --- Files ---

/** A volume together with the token that opens its content for an hour. */
async function open(g: E2bArgs, name: string): Promise<Doc> {
  const live = await requireVolume(g, name);
  return await call(g, { method: "GET", path: pathOf(live) });
}

const contentPath = (volume: Doc, what: "file" | "dir" | "path") =>
  `/volumecontent/${encodeURIComponent(String(volume.volumeID))}/${what}`;

const json = async (resp: Response): Promise<unknown> =>
  parseJson(await resp.text());

async function storeFile(
  context: MethodContext,
  volume: Doc,
  record: Doc,
): Promise<MethodResult> {
  const name = String(volume.name);
  const handle = await context.writeResource("file", recordName(name, "file"), {
    volume: name,
    ...record,
    copiedAt: new Date().toISOString(),
  });
  return { dataHandles: [handle] };
}

export async function uploadToVolume(
  context: MethodContext,
  args: { name?: string; source: string; destination: string; mode?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const { source, destination } = args;
  if (destination.endsWith("/")) {
    throw new Error(`"${destination}" must name a file, not a directory`);
  }
  const { size, isFile } = await Deno.stat(source);
  if (!isFile) throw new Error(`"${source}" is not a file`);
  if (size > MAX_FILE_BYTES) throw tooLarge(source, size);
  const content = await Deno.readFile(source);
  const volume = await open(g, volumeName(context, args));
  const written = asRecord(
    await sendToVolume(g, volume, {
      method: "PUT",
      path: contentPath(volume, "file"),
      query: {
        path: destination,
        // Replaces a file that is there, and makes the directories above it.
        force: "true",
        mode: args.mode && String(parseInt(args.mode, 8)),
      },
      raw: { type: "application/octet-stream", content },
      timeoutMs: timing.copyTimeoutMs,
    }, json),
  );
  if (written?.size !== content.length) {
    throw new Error(
      `Uploading to "${destination}" failed: E2B stored ` +
        `${written?.size ?? "an unknown number of"} bytes of ${content.length}`,
    );
  }
  return await storeFile(context, volume, {
    direction: "upload",
    source,
    destination,
    size: content.length,
    sha256: await sha256(content),
  });
}

export async function downloadFromVolume(
  context: MethodContext,
  args: { name?: string; source: string; destination: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const { source, destination } = args;
  const volume = await open(g, volumeName(context, args));
  // Asked for the content of a directory, E2B breaks the connection.
  const entry = asRecord(
    await sendToVolume(g, volume, {
      method: "GET",
      path: contentPath(volume, "path"),
      query: { path: source },
    }, json),
  );
  if (entry?.type !== "file") {
    throw new Error(`"${source}" is a ${entry?.type ?? "missing"}, not a file`);
  }
  const size = Number(entry.size);
  if (size > MAX_FILE_BYTES) throw tooLarge(source, size);
  const content = await sendToVolume(g, volume, {
    method: "GET",
    path: contentPath(volume, "file"),
    query: { path: source },
    timeoutMs: timing.copyTimeoutMs,
  }, async (resp) => new Uint8Array(await resp.arrayBuffer()));
  if (content.length !== size) {
    throw new Error(
      `Downloading "${source}" failed: got ${content.length} bytes of ` +
        `${size}; the file may have changed while it was read`,
    );
  }
  await writeLocal(destination, content, Number(entry.mode ?? 0o644) & 0o755);
  return await storeFile(context, volume, {
    direction: "download",
    source,
    destination,
    size,
    sha256: await sha256(content),
  });
}

export async function listFiles(
  context: MethodContext,
  args: { name?: string; path: string; depth: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const volume = await open(g, volumeName(context, args));
  const files = await sendToVolume(g, volume, {
    method: "GET",
    path: contentPath(volume, "dir"),
    query: { path: args.path, depth: String(args.depth) },
  }, json);
  if (!Array.isArray(files)) throw new Error("E2B returned no list of files");
  const name = String(volume.name);
  const handle = await context.writeResource(
    "files",
    recordName(name, "files"),
    {
      volume: name,
      path: args.path,
      depth: args.depth,
      files: files.slice(0, MAX_LISTED),
      truncated: files.length > MAX_LISTED,
      listedAt: new Date().toISOString(),
    },
  );
  return { dataHandles: [handle] };
}

/** Deletes a file or a directory. One that is gone already is fine. */
export async function deletePath(
  context: MethodContext,
  args: { name?: string; path: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const volume = await open(g, volumeName(context, args));
  try {
    await sendToVolume(g, volume, {
      method: "DELETE",
      path: contentPath(volume, "path"),
      query: { path: args.path },
    }, (resp) => resp.body?.cancel());
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  return { dataHandles: [] };
}
