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
  call,
  inSession,
  type MethodContext,
  type MethodResult,
  recordName,
  send,
  type Session,
  target,
  timing,
  type VercelArgs,
} from "./sandbox_api.ts";
import { runCommand, start } from "./command.ts";

export const MAX_FILE_BYTES = 100 * 1024 * 1024;

const SCRIPT_TIMEOUT_MS = 10 * 60_000;
// Every Linux image has sha256sum; macOS, for the tests, may not.
const SHA256 =
  'sha() { if command -v sha256sum >/dev/null; then sha256sum < "$1"; ' +
  'else shasum -a 256 < "$1"; fi | cut -d" " -f1; }';

/** Quotes a value as one word for the shell. */
export function quote(value: string): string {
  if (value.includes("\0")) throw new Error("A path cannot hold a null byte");
  return `'${value.replaceAll("'", `'"'"'`)}'`;
}

function remotePath(path: string): string {
  if (path.startsWith("~")) {
    throw new Error(
      `Sandbox path "${path}": ~ is not expanded. Use an absolute path, or ` +
        "one relative to the sandbox's working directory",
    );
  }
  if (path.endsWith("/")) {
    throw new Error(`Sandbox path "${path}" must name a file, not a directory`);
  }
  // Keeps a leading dash from being read as an option.
  return path.startsWith("/") ? path : `./${path}`;
}

async function sha256(bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return Array.from(
    new Uint8Array(hash),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
}

const tooLarge = (path: string, size: number) =>
  new Error(
    `"${path}" is ${size} bytes; at most ${MAX_FILE_BYTES} can be copied`,
  );

/** A gzipped tar archive that holds one file. */
export async function tarball(
  name: string,
  content: Uint8Array,
): Promise<Uint8Array> {
  const header = new Uint8Array(512);
  const put = (text: string, at: number) =>
    header.set(new TextEncoder().encode(text), at);
  const octal = (value: number, width: number) =>
    value.toString(8).padStart(width - 1, "0") + "\0";
  put(name, 0);
  put(octal(0o600, 8), 100);
  put(octal(0, 8), 108); // owner
  put(octal(0, 8), 116); // group
  put(octal(content.length, 12), 124);
  put(octal(Math.floor(Date.now() / 1000), 12), 136);
  put(" ".repeat(8), 148); // the checksum counts itself as spaces
  put("0", 156); // an ordinary file
  put("ustar\x0000", 257);
  const sum = header.reduce((total, byte) => total + byte, 0);
  put(sum.toString(8).padStart(6, "0") + "\0 ", 148);
  const padding = new Uint8Array((512 - content.length % 512) % 512 + 1024);
  const archive = new Blob([header, content, padding] as BlobPart[]).stream()
    .pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(archive).arrayBuffer());
}

/** Runs a script in the sandbox and returns its output. */
async function script(
  g: VercelArgs,
  name: string,
  what: string,
  body: string,
  waitMs: number,
  sudo?: boolean,
): Promise<string> {
  const result = await runCommand(g, name, `set -e; ${body}`, {
    timeoutMs: SCRIPT_TIMEOUT_MS,
    waitMs,
    maxOutputBytes: 65_536,
    sudo,
  });
  if (result.exitCode !== 0) {
    throw new Error(
      `${what} in "${name}" failed: ${
        result.stderr.trim().slice(0, 500) || `exit code ${result.exitCode}`
      }`,
    );
  }
  return result.stdout;
}

/** Deletes a file in a session, if the session is still running. */
async function removeFile(
  g: VercelArgs,
  session: Session,
  path: string,
): Promise<void> {
  const id = await start(g, session, `rm -f ${quote(path)}`, {
    timeoutMs: 10_000,
  });
  await call(g, {
    method: "GET",
    path: `/v2/sandboxes/sessions/${session.id}/cmd/${encodeURIComponent(id)}`,
    query: { wait: "true" },
  });
}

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
 * Writes a local file to a sandbox. The content goes to a temporary file
 * first, and replaces the destination in one step once its checksum matches.
 */
export async function uploadFile(
  context: MethodContext,
  args: {
    name?: string;
    source: string;
    destination: string;
    mode?: string;
    sudo?: boolean;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const destination = remotePath(args.destination);
  const { size, isFile } = await Deno.stat(args.source);
  if (!isFile) throw new Error(`"${args.source}" is not a file`);
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);
  const content = await Deno.readFile(args.source);
  const hash = await sha256(content);
  const what = `Uploading to "${args.destination}"`;
  const waitMs = args.waitSeconds * 1000;

  // The archive holds a short name, whatever the destination is called.
  const sent = `swamp-${crypto.randomUUID()}`;
  const archive = await tarball(sent, content);
  let used: Session | undefined;
  try {
    // A link is written through, by replacing the file it points to, and an
    // existing file's owner and mode are kept by copying it first.
    await inSession(g, name, waitMs, async (session) => {
      used = session;
      const resp = await send(g, {
        method: "POST",
        path: `/v2/sandboxes/sessions/${session.id}/fs/write`,
        raw: {
          type: "application/gzip",
          content: archive,
          headers: { "x-cwd": "/tmp" },
        },
        timeoutMs: SCRIPT_TIMEOUT_MS,
      });
      await resp.body?.cancel();
    });
    await script(
      g,
      name,
      what,
      `dest=${quote(destination)}; sent=/tmp/${sent}; ${SHA256}; ` +
        `if [ -L "$dest" ]; then if [ ! -e "$dest" ]; then ` +
        `echo "$dest is a broken link" >&2; exit 1; fi; ` +
        `dest=$(readlink -f "$dest"); fi; ` +
        `if [ -d "$dest" ]; then echo "$dest is a directory" >&2; exit 1; fi; ` +
        `tmp="$dest.${sent}"; trap 'rm -f "$tmp"' EXIT; ` +
        `if [ -e "$dest" ]; then cp -p "$dest" "$tmp"; fi; ` +
        `cat "$sent" > "$tmp"; ` +
        (args.mode ? `chmod ${args.mode} "$tmp"; ` : "") +
        `if [ "$(sha "$tmp")" != ${hash} ]; then ` +
        `echo "checksum mismatch" >&2; exit 1; fi; mv -f "$tmp" "$dest"`,
      waitMs,
      args.sudo,
    );
  } finally {
    // The copy is done, or failed for a better reason than this could give.
    // It goes to the same session, since a stopped sandbox is not worth
    // starting, and paying for, to delete one file.
    if (used) await removeFile(g, used, `/tmp/${sent}`).catch(() => {});
  }
  return await store(context, name, {
    direction: "upload",
    source: args.source,
    destination: args.destination,
    size: content.length,
    sha256: hash,
  });
}

/** Reads a response's content, but no more than `max` bytes of it. */
async function readUpTo(resp: Response, max: number): Promise<Uint8Array> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of resp.body ?? []) {
    chunks.push(chunk);
    size += chunk.length;
    if (size > max) break;
  }
  return new Uint8Array(await new Blob(chunks as BlobPart[]).arrayBuffer());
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
  const name = target(context, args);
  const source = remotePath(args.source);
  const what = `Downloading "${args.source}"`;
  const waitMs = args.waitSeconds * 1000;
  const facts = await script(
    g,
    name,
    what,
    `src=${quote(source)}; ${SHA256}; if [ ! -f "$src" ]; then ` +
      `echo "$src is not a file" >&2; exit 1; fi; wc -c < "$src"; sha "$src"; ` +
      `stat -c %a "$src" 2>/dev/null || stat -f %Lp "$src"`,
    waitMs,
  );
  const [sizeText, hash, modeText] = facts.trim().split(/\s+/);
  const size = Number(sizeText);
  if (!Number.isInteger(size) || !/^[0-9a-f]{64}$/.test(hash ?? "")) {
    throw new Error(
      `${what} from "${name}" failed: could not read its checksum`,
    );
  }
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);

  const content = await inSession(g, name, waitMs, async (session) => {
    const resp = await send(g, {
      method: "POST",
      path: `/v2/sandboxes/sessions/${session.id}/fs/read`,
      body: { path: source, cwd: session.cwd },
      timeoutMs: Math.max(SCRIPT_TIMEOUT_MS, timing.requestTimeoutMs),
    });
    return await readUpTo(resp, size);
  });
  if (content.length !== size || await sha256(content) !== hash) {
    throw new Error(
      `${what} from "${name}" failed: the content does not match its ` +
        "checksum; the file may have changed while it was read",
    );
  }

  // A replaced file keeps its mode, as in an upload. A new one takes the
  // sandbox's, but never lets other people write to it.
  // A link is written through, by replacing the file it points to.
  const link = await Deno.lstat(args.destination).catch(() => null);
  const local = link?.isSymlink
    ? await Deno.realPath(args.destination).catch(() => {
      throw new Error(`"${args.destination}" is a broken link`);
    })
    : args.destination;
  const existing = await Deno.stat(local).catch(() => null);
  const remoteMode = /^[0-7]{3,4}$/.test(modeText ?? "")
    ? parseInt(modeText, 8) & 0o755
    : 0o644;
  const temporary = `${local}.swamp-${crypto.randomUUID()}`;
  try {
    await Deno.writeFile(temporary, content, { createNew: true, mode: 0o600 });
    if (Deno.build.os !== "windows") {
      await Deno.chmod(
        temporary,
        existing?.mode ? existing.mode & 0o777 : remoteMode,
      );
    }
    await Deno.rename(temporary, local);
  } catch (error) {
    await Deno.remove(temporary).catch(() => {});
    throw error;
  }
  return await store(context, name, {
    direction: "download",
    source: args.source,
    destination: args.destination,
    size,
    sha256: hash,
  });
}
