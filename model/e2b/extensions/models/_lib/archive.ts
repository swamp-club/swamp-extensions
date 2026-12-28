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

const BLOCK = 512;
const MAX_BYTES = 100 * 1024 * 1024;
/**
 * The same date for every file, so that the same files give the same archive,
 * by which E2B recognises a step it has built before. Not zero, because zip
 * cannot hold dates before 1980.
 */
const DATE = Date.UTC(2000, 0, 1) / 1000;

interface Entry {
  /** Path in the archive, with slashes */
  path: string;
  kind: "file" | "directory" | "link";
  mode: number;
  size: number;
  /** Local path of a file */
  local: string;
  /** Where a link leads */
  target: string;
}

const encoder = new TextEncoder();

/**
 * Whether a path is left out: a pattern names a file or directory at any
 * depth, or with a slash in it a path below the one copied. `*` stands for
 * anything but a slash.
 */
function excluder(patterns: string[]): (path: string) => boolean {
  const tests = patterns.map((pattern) => {
    const clean = pattern.replace(/^\.?\/+|\/+$/g, "");
    const source = clean.split("*")
      .map((part) => part.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"))
      .join("[^/]*");
    return new RegExp(`${clean.includes("/") ? "^" : "(^|/)"}${source}$`);
  });
  return (path) => tests.some((test) => test.test(path));
}

async function collect(
  local: string,
  path: string,
  below: string,
  excluded: (path: string) => boolean,
  found: Found,
): Promise<void> {
  const { entries } = found;
  // Follow a link that was asked for by name, but keep those found inside.
  const info = below ? await Deno.lstat(local) : await Deno.stat(local);
  const entry = { path, size: 0, local, target: "" };
  if (info.isSymlink) {
    const target = await Deno.readLink(local);
    entries.push({ ...entry, kind: "link", mode: 0o777, target });
  } else if (info.isDirectory) {
    entries.push({
      ...entry,
      path: `${path}/`,
      kind: "directory",
      mode: (info.mode ?? 0o755) & 0o777,
    });
    const names = (await Array.fromAsync(Deno.readDir(local)))
      .map(({ name }) => name).sort();
    for (const name of names) {
      const next = below ? `${below}/${name}` : name;
      if (excluded(next)) continue;
      await collect(
        `${local}/${name}`,
        `${path}/${name}`,
        next,
        excluded,
        found,
      );
    }
  } else if (info.isFile) {
    found.size += info.size;
    if (found.size > MAX_BYTES) {
      throw new Error(
        `the files hold more than the ${MAX_BYTES} bytes that can be copied. ` +
          "Leave out what the template does not need with exclude",
      );
    }
    entries.push({
      ...entry,
      kind: "file",
      mode: (info.mode ?? 0o644) & 0o777,
      size: info.size,
    });
  }
  // Sockets and the like cannot be copied.
}

function header(
  path: Uint8Array,
  type: string,
  mode: number,
  size: number,
  target: Uint8Array,
): Uint8Array {
  const block = new Uint8Array(BLOCK);
  const put = (at: number, text: string) => block.set(encoder.encode(text), at);
  const octal = (at: number, length: number, value: number) =>
    put(at, value.toString(8).padStart(length - 1, "0"));
  block.set(path.subarray(0, 100), 0);
  octal(100, 8, mode);
  octal(108, 8, 0);
  octal(116, 8, 0);
  octal(124, 12, size);
  octal(136, 12, DATE);
  put(148, "        ");
  put(156, type);
  block.set(target.subarray(0, 100), 157);
  put(257, "ustar\x0000");
  const sum = block.reduce((total, byte) => total + byte, 0);
  put(148, `${sum.toString(8).padStart(6, "0")}\0 `);
  return block;
}

const padded = (content: Uint8Array) => {
  const whole = new Uint8Array(Math.ceil(content.length / BLOCK) * BLOCK);
  whole.set(content);
  return whole;
};

/** One line of the extra header that holds what the plain one has no room for. */
function extra(key: string, value: string): Uint8Array {
  const rest = encoder.encode(` ${key}=${value}\n`);
  let length = rest.length;
  // The length counts its own digits.
  while (length !== rest.length + String(length).length) {
    length = rest.length + String(length).length;
  }
  return new Uint8Array([...encoder.encode(String(length)), ...rest]);
}

function* tar(
  entry: Entry,
  content: Uint8Array,
): Generator<Uint8Array> {
  const path = encoder.encode(entry.path);
  const target = encoder.encode(entry.target);
  const isLong = (bytes: Uint8Array, text: string) =>
    bytes.length > 100 || bytes.length !== text.length;
  const more = [
    ...(isLong(path, entry.path) ? extra("path", entry.path) : []),
    ...(isLong(target, entry.target) ? extra("linkpath", entry.target) : []),
  ];
  if (more.length) {
    const none = new Uint8Array();
    yield header(encoder.encode("more"), "x", 0o644, more.length, none);
    yield padded(new Uint8Array(more));
  }
  const type = { file: "0", link: "2", directory: "5" }[entry.kind];
  yield header(path, type, entry.mode, content.length, target);
  yield padded(content);
}

export interface Archive {
  /** What the files are called in the archive */
  name: string;
  /** SHA-256 of the archive before compression */
  hash: string;
  content: Uint8Array;
}

/** What was found so far. */
interface Found {
  entries: Entry[];
  size: number;
}

/** Packs a local file or directory. */
export async function pack(
  source: string,
  exclude: string[],
): Promise<Archive> {
  let real: string;
  try {
    real = await Deno.realPath(source);
  } catch (error) {
    throw new Error(
      `Cannot read "${source}": ${
        error instanceof Error ? error.message : error
      }`,
    );
  }
  // The name counts, because a file copied to a directory keeps it.
  const typed = source.replaceAll("\\", "/").replace(/\/+$/, "").split("/")
    .at(-1)!;
  const name = /^\.{0,2}$/.test(typed) ? "files" : typed;
  const entries: Entry[] = [];
  try {
    await collect(real, name, "", excluder(exclude), { entries, size: 0 });
  } catch (error) {
    throw new Error(
      `Cannot copy "${source}": ${
        error instanceof Error ? error.message : error
      }`,
    );
  }
  const parts: Uint8Array[] = [];
  for (const entry of entries) {
    const content = entry.kind === "file"
      ? await Deno.readFile(entry.local)
      : new Uint8Array();
    parts.push(...tar(entry, content));
  }
  if (!entries.length) {
    throw new Error(`"${source}" is not a file or directory`);
  }
  parts.push(new Uint8Array(2 * BLOCK));
  const whole = new Blob(parts as BlobPart[]);
  const hash = await crypto.subtle.digest("SHA-256", await whole.arrayBuffer());
  const packed = whole.stream().pipeThrough(new CompressionStream("gzip"));
  return {
    name,
    hash: Array.from(
      new Uint8Array(hash),
      (byte) => byte.toString(16).padStart(2, "0"),
    ).join(""),
    content: new Uint8Array(await new Response(packed).arrayBuffer()),
  };
}
