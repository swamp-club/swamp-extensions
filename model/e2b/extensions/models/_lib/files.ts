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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

import { runCommand } from "./command.ts";
import {
  type MethodContext,
  type MethodResult,
  readInside,
  recordName,
  running,
  sendInside,
  type Session,
  target,
  timing,
} from "./e2b.ts";

export const MAX_FILE_BYTES = 100 * 1024 * 1024;
const SCRIPT_TIMEOUT_MS = 5 * 60_000;

/** Quotes a value for sh. */
const quote = (value: string) => `'${value.replaceAll("'", `'"'"'`)}'`;

function remotePath(path: string): string {
  if (path.startsWith("~")) {
    throw new Error(
      `Sandbox path "${path}": ~ is not expanded. Use an absolute path, or ` +
        "one relative to the user's home directory",
    );
  }
  if (path.endsWith("/")) {
    throw new Error(`Sandbox path "${path}" must name a file, not a directory`);
  }
  // Keeps a leading dash from being read as an option.
  return path.startsWith("/") ? path : `./${path}`;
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

/** The checksum of a file, on Linux distributions large and small. */
const SHA256 = "sha() { if command -v sha256sum >/dev/null; then " +
  'sha256sum < "$1"; else shasum -a 256 < "$1"; fi | cut -d " " -f 1; }';

/** Runs a script in the sandbox and returns its output. */
async function script(
  context: MethodContext,
  session: Session,
  what: string,
  body: string,
  sudo?: boolean,
): Promise<string> {
  const result = await runCommand(
    context.globalArgs,
    session,
    `set -e; ${body}`,
    { timeoutMs: SCRIPT_TIMEOUT_MS, maxOutputBytes: 65_536, sudo },
  );
  if (result.exitCode !== 0) {
    throw new Error(
      `${what} in "${session.name}" failed: ${
        result.stderr.trim().slice(0, 500) || `exit code ${result.exitCode}`
      }`,
    );
  }
  return result.stdout;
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
 * A command does that part, because E2B's file API ignores permissions.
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
  const destination = remotePath(args.destination);
  const { size, isFile } = await Deno.stat(args.source);
  if (!isFile) throw new Error(`"${args.source}" is not a file`);
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);
  const content = await Deno.readFile(args.source);
  const hash = await sha256(content);
  const what = `Uploading to "${args.destination}"`;

  const { session } = await running(
    context,
    target(context, args),
    args.waitSeconds * 1000,
  );
  const id = crypto.randomUUID();
  const dir = `/tmp/.swamp-upload-${id}`;
  const sent = `${dir}/content`;
  try {
    // Made first, so that other users of the sandbox cannot read the content.
    await script(context, session, what, `mkdir -m 700 ${dir}`, args.sudo);
    await sendInside(session, {
      method: "POST",
      path: "/files",
      query: { path: sent, username: args.sudo ? "root" : undefined },
      raw: { type: "application/octet-stream", content },
      timeoutMs: timing.copyTimeoutMs,
    }, (resp) => resp.text());
    // A link is written through, by replacing the file it points to, and an
    // existing file's owner and mode are kept by copying it first.
    await script(
      context,
      session,
      what,
      `dest=${quote(destination)}; ${SHA256}; ` +
        `if [ -L "$dest" ]; then if [ ! -e "$dest" ]; then ` +
        `echo "$dest is a broken link" >&2; exit 1; fi; ` +
        `dest=$(readlink -f "$dest"); fi; ` +
        `if [ -d "$dest" ]; then echo "$dest is a directory" >&2; exit 1; fi; ` +
        `tmp="$dest.swamp-${id}"; trap 'rm -f "$tmp"' EXIT; ` +
        `if [ -e "$dest" ]; then ` +
        `if [ ! -w "$dest" ]; then echo "$dest is not writable" >&2; exit 1; ` +
        `fi; cp -p "$dest" "$tmp"; fi; ` +
        `cat ${sent} > "$tmp"; ` +
        (args.mode ? `chmod ${args.mode} "$tmp"; ` : "") +
        `if [ "$(sha "$tmp")" != ${hash} ]; then ` +
        `echo "checksum mismatch" >&2; exit 1; fi; mv -f "$tmp" "$dest"`,
      args.sudo,
    );
  } finally {
    // The copy is done, or failed for a better reason than this could give.
    await script(context, session, what, `rm -rf ${dir}`, args.sudo)
      .catch(() => {});
  }
  return await store(context, session.name, {
    direction: "upload",
    source: args.source,
    destination: args.destination,
    size: content.length,
    sha256: hash,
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
    sudo?: boolean;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const source = remotePath(args.source);
  const what = `Downloading "${args.source}"`;
  const { session } = await running(
    context,
    target(context, args),
    args.waitSeconds * 1000,
  );
  // The command also proves that its user may read the file, which E2B's
  // file API does not check.
  const facts = await script(
    context,
    session,
    what,
    `src=${quote(source)}; ${SHA256}; if [ ! -f "$src" ]; then ` +
      `echo "$src is not a file" >&2; exit 1; fi; ` +
      `if [ ! -r "$src" ]; then echo "$src is not readable" >&2; exit 1; fi; ` +
      `wc -c < "$src"; sha "$src"; ` +
      `stat -c %a "$src" 2>/dev/null || stat -f %Lp "$src"; ` +
      `readlink -f "$src"`,
    args.sudo,
  );
  const [sizeText, hash, modeText, ...rest] = facts.trim().split("\n")
    .map((line) => line.trim());
  const path = rest.join("\n");
  const size = Number(sizeText);
  if (
    !Number.isInteger(size) || !/^[0-9a-f]{64}$/.test(hash ?? "") ||
    !path.startsWith("/")
  ) {
    throw new Error(
      `${what} from "${session.name}" failed: could not read its checksum`,
    );
  }
  if (size > MAX_FILE_BYTES) throw tooLarge(args.source, size);

  // One byte more, to notice a file that has grown.
  const content = await readInside(session, path, size + 1, args.sudo);
  if (content.length !== size || await sha256(content) !== hash) {
    throw new Error(
      `${what} from "${session.name}" failed: the content does not match its ` +
        "checksum; the file may have changed while it was read",
    );
  }

  await writeLocal(
    args.destination,
    content,
    /^[0-7]{3,4}$/.test(modeText ?? "") ? parseInt(modeText, 8) & 0o755 : 0o644,
  );
  return await store(context, session.name, {
    direction: "download",
    source: args.source,
    destination: args.destination,
    size,
    sha256: hash,
  });
}
