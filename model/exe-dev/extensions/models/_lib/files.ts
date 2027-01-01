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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type ExeDevArgs,
  type MethodContext,
  type MethodResult,
  quote,
  sshBytes,
} from "./exe_dev.ts";
import { recordName, target } from "./vm.ts";

/** Larger files should use scp, which needs an SSH key instead of a token. */
export const MAX_FILE_BYTES = 100 * 1024 * 1024;

/** As base64 this leaves room for the path within the 64KB command limit. */
export const CHUNK_BYTES = 36_000;

const COMMAND_TIMEOUT_MS = 10 * 60_000;
// Alpine-style images have sha256sum too; macOS, for the tests, may not.
const SHA256 =
  'sha() { if command -v sha256sum >/dev/null; then sha256sum < "$1"; ' +
  'else shasum -a 256 < "$1"; fi | cut -d" " -f1; }';

function remotePath(path: string): string {
  if (path.startsWith("~")) {
    throw new Error(
      `Remote path "${path}": ~ is not expanded. Use an absolute path, or ` +
        "one relative to the home directory",
    );
  }
  if (path.endsWith("/")) {
    throw new Error(`Remote path "${path}" must name a file, not a directory`);
  }
  if (path.length > 4096) throw new Error("Remote path is too long");
  // Keeps a leading dash from being read as an option.
  return path.startsWith("/") ? path : `./${path}`;
}

function toBase64(bytes: Uint8Array): string {
  let text = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(text);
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
    `"${path}" is ${size} bytes; at most ${MAX_FILE_BYTES} can be copied over ` +
      "the API. Use scp for larger files",
  );

/** Runs a script on the VM and returns its raw stdout. */
async function script(
  g: ExeDevArgs,
  vm: string,
  what: string,
  body: string,
  waitMs = 0,
  maxOutputBytes = 65_536,
): Promise<Uint8Array> {
  const result = await sshBytes(g, vm, `set -e; ${body}`, {
    timeoutMs: COMMAND_TIMEOUT_MS,
    waitMs,
    maxOutputBytes,
  });
  if (result.exitCode !== 0) {
    const detail = new TextDecoder().decode(result.stderr).trim();
    throw new Error(
      `${what} on "${vm}" failed: ${
        detail.slice(0, 500) || `exit code ${result.exitCode}`
      }`,
    );
  }
  return result.stdout;
}

async function store(
  context: MethodContext,
  vm: string,
  record: Record<string, unknown>,
): Promise<MethodResult> {
  const handle = await context.writeResource("file", recordName(vm, "file"), {
    vm_name: vm,
    ...record,
    copiedAt: new Date().toISOString(),
  });
  return { dataHandles: [handle] };
}

/**
 * Writes a local file to a VM. The content goes to a temporary file beside the
 * destination, which replaces it only after the checksum matches.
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
  const vm = target(context, args);
  const destination = remotePath(args.destination);
  const { size: statSize, isFile } = await Deno.stat(args.source);
  if (!isFile) throw new Error(`"${args.source}" is not a file`);
  if (statSize > MAX_FILE_BYTES) throw tooLarge(args.source, statSize);
  const content = await Deno.readFile(args.source);
  const hash = await sha256(content);
  const what = `Uploading to "${args.destination}"`;

  // A link is written through, by replacing the file it points to.
  const vars = `dest=${quote(destination)}; ` +
    `if [ -L "$dest" ]; then if [ ! -e "$dest" ]; then ` +
    `echo "$dest is a broken link" >&2; exit 1; fi; ` +
    `dest=$(readlink -f "$dest"); fi; ` +
    `tmp="$dest.swamp-${crypto.randomUUID()}"`;
  try {
    // An existing file's mode is kept, by copying the file and emptying it.
    await script(
      g,
      vm,
      what,
      `${vars}; if [ -d "$dest" ]; then echo "$dest is a directory" >&2; exit 1; fi; ` +
        `if [ -e "$dest" ]; then cp -p "$dest" "$tmp"; fi; : > "$tmp"` +
        (args.mode ? `; chmod ${args.mode} "$tmp"` : ""),
      args.waitSeconds * 1000,
    );
    for (let i = 0; i < content.length; i += CHUNK_BYTES) {
      const chunk = toBase64(content.subarray(i, i + CHUNK_BYTES));
      await script(
        g,
        vm,
        what,
        `${vars}; printf %s ${chunk} | base64 -d >> "$tmp"`,
      );
    }
    await script(
      g,
      vm,
      what,
      `${vars}; ${SHA256}; if [ "$(sha "$tmp")" != ${hash} ]; then ` +
        `echo "checksum mismatch" >&2; exit 1; fi; mv -f "$tmp" "$dest"`,
    );
  } catch (error) {
    await script(g, vm, "Cleaning up", `${vars}; rm -f "$tmp"`)
      .catch(() => {});
    throw error;
  }
  return await store(context, vm, {
    direction: "upload",
    source: args.source,
    destination: args.destination,
    size: content.length,
    sha256: hash,
  });
}

/** Reads a file from a VM into a local file, replacing it when complete. */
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
  const vm = target(context, args);
  const path = quote(remotePath(args.source));
  const what = `Downloading "${args.source}"`;
  const facts = await script(
    g,
    vm,
    what,
    `src=${path}; ${SHA256}; if [ ! -f "$src" ]; then ` +
      `echo "$src is not a file" >&2; exit 1; fi; wc -c < "$src"; sha "$src"; ` +
      `stat -c %a "$src" 2>/dev/null || stat -f %Lp "$src"`,
    args.waitSeconds * 1000,
  );
  const [sizeText, hash, modeText] = new TextDecoder().decode(facts).trim()
    .split(/\s+/);
  const size = Number(sizeText);
  if (!Number.isInteger(size) || !/^[0-9a-f]{64}$/.test(hash ?? "")) {
    throw new Error(`${what} on "${vm}" failed: could not read its checksum`);
  }
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);

  const content = await script(g, vm, what, `cat ${path}`, 0, size + 1);
  if (content.length !== size) {
    throw new Error(
      `${what} on "${vm}" failed: expected ${size} bytes and got ` +
        `${content.length}${content.length > size ? " or more" : ""}`,
    );
  }
  if (await sha256(content) !== hash) {
    throw new Error(
      `${what} on "${vm}" failed: the content does not match its checksum; ` +
        "the file may have changed while it was read",
    );
  }
  // A replaced file keeps its mode, as in an upload. A new one takes the
  // VM's, but never lets other people write to it.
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
  return await store(context, vm, {
    direction: "download",
    source: args.source,
    destination: args.destination,
    size,
    sha256: hash,
  });
}
