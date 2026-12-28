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

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

import {
  type MethodContext,
  type MethodResult,
  open,
  recordName,
  running,
  target,
  timing,
} from "./daytona.ts";

export const MAX_FILE_BYTES = 100 * 1024 * 1024;

function remotePath(path: string): string {
  if (!path.startsWith("/") || path.endsWith("/")) {
    throw new Error(
      `Sandbox path "${path}" must be the absolute path of a file`,
    );
  }
  return path;
}

export async function sha256(bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return Array.from(
    new Uint8Array(hash),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
}

export const tooLarge = (path: string, size: number) =>
  new Error(
    `"${path}" is ${size} bytes; at most ${MAX_FILE_BYTES} can be copied`,
  );

async function store(
  context: MethodContext,
  name: string,
  record: Record<string, unknown>,
): Promise<MethodResult> {
  const handle = await context.writeResource("file", recordName(name, "file"), {
    sandbox: name,
    ...record,
    copiedAt: new Date().toISOString(),
  });
  return { dataHandles: [handle] };
}

/**
 * Writes a local file to a sandbox. Daytona replaces the destination in one
 * step, keeps the owner and mode of a file that is there, writes through a
 * link, and makes the directories above a new file.
 */
export async function uploadFile(
  context: MethodContext,
  args: {
    name?: string;
    source: string;
    destination: string;
    mode?: string;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const path = remotePath(args.destination);
  const { size, isFile } = await Deno.stat(args.source);
  if (!isFile) throw new Error(`"${args.source}" is not a file`);
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);
  const content = await Deno.readFile(args.source);
  const name = target(context, args);
  const doc = await running(context, name, args.waitSeconds * 1000);
  const session = open(g, name, doc);
  await session.send({
    method: "POST",
    path: "/files/upload",
    query: { path, atomic: "true" },
    file: content,
    timeoutMs: timing.copyTimeoutMs,
  }, (resp) => resp.body?.cancel());
  if (args.mode) {
    await session.send({
      method: "POST",
      path: "/files/permissions",
      query: { path, mode: args.mode },
    }, (resp) => resp.body?.cancel());
  }
  const info = await session.call({
    method: "GET",
    path: "/files/info",
    query: { path },
  });
  // Of a link, this is the size of the link itself.
  const isLink = String(info.mode ?? "").toUpperCase().startsWith("L");
  if (!isLink && info.size !== content.length) {
    throw new Error(
      `Uploading to "${path}" in "${name}" failed: ${info.size} bytes ` +
        `arrived of ${content.length}`,
    );
  }
  return await store(context, name, {
    direction: "upload",
    source: args.source,
    destination: args.destination,
    size: content.length,
    sha256: await sha256(content),
  });
}

/** Writes a local file, replacing one that is there when complete. */
export async function writeLocal(
  destination: string,
  content: Uint8Array,
  mode: number,
): Promise<void> {
  // A replaced file keeps its mode, as in an upload. A new one takes the
  // one given.
  // A link is written through, by replacing the file it points to.
  const link = await Deno.lstat(destination).catch(() => null);
  const local = link?.isSymlink
    ? await Deno.realPath(destination).catch(() => {
      throw new Error(`"${destination}" is a broken link`);
    })
    : destination;
  const existing = await Deno.stat(local).catch(() => null);
  const temporary = `${local}.swamp-${crypto.randomUUID()}`;
  try {
    await Deno.writeFile(temporary, content, { createNew: true, mode: 0o600 });
    if (Deno.build.os !== "windows") {
      await Deno.chmod(
        temporary,
        existing?.mode ? existing.mode & 0o777 : mode,
      );
    }
    await Deno.rename(temporary, local);
  } catch (error) {
    await Deno.remove(temporary).catch(() => {});
    throw error;
  }
}

/** Reads a file from a sandbox into a local one, replacing it when complete. */
export async function downloadFile(
  context: MethodContext,
  args: {
    name?: string;
    source: string;
    destination: string;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const path = remotePath(args.source);
  const name = target(context, args);
  const doc = await running(context, name, args.waitSeconds * 1000);
  const session = open(g, name, doc);
  const query = { path };
  const info = await session.call({
    method: "GET",
    path: "/files/info",
    query,
  });
  if (info.isDir) throw new Error(`"${path}" is a directory, not a file`);
  if (Number(info.size) > MAX_FILE_BYTES) {
    throw tooLarge(path, Number(info.size));
  }
  const content = await session.send({
    method: "GET",
    path: "/files/download",
    query,
    timeoutMs: timing.copyTimeoutMs,
  }, async (resp) => {
    // The size above can be that of a link, or old by now.
    const chunks: Uint8Array[] = [];
    let size = 0;
    for await (const chunk of resp.body ?? []) {
      size += chunk.length;
      if (size > MAX_FILE_BYTES) return null;
      chunks.push(chunk);
    }
    return new Uint8Array(await new Blob(chunks as BlobPart[]).arrayBuffer());
  });
  if (!content) {
    throw new Error(
      `"${path}" has more than the ${MAX_FILE_BYTES} bytes that can be copied`,
    );
  }
  const mode = String(info.permissions ?? "");
  await writeLocal(
    args.destination,
    content,
    /^[0-7]{3,4}$/.test(mode) ? parseInt(mode, 8) & 0o755 : 0o644,
  );
  return await store(context, name, {
    direction: "download",
    source: args.source,
    destination: args.destination,
    size: content.length,
    sha256: await sha256(content),
  });
}
