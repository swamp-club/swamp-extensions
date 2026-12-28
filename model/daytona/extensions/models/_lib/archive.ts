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

const BLOCK = 512;
const MAX_BYTES = 64 * 1024 * 1024;
/** The same date for every file, so that the same files give the same tar. */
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

/** Everything in a directory, sorted by name. */
async function* entriesIn(
  local: string,
  below: string,
  excluded: (path: string) => boolean,
): AsyncGenerator<Entry> {
  const names = (await Array.fromAsync(Deno.readDir(local)))
    .map(({ name }) => name).sort();
  for (const name of names) {
    const path = below + name;
    if (excluded(path)) continue;
    const file = `${local}/${name}`;
    const info = await Deno.lstat(file);
    const entry = { path, size: 0, local: file, target: "" };
    if (info.isSymlink) {
      const target = await Deno.readLink(file);
      yield { ...entry, kind: "link", mode: 0o777, target };
    } else if (info.isDirectory) {
      const mode = (info.mode ?? 0o755) & 0o777;
      yield { ...entry, path: `${path}/`, kind: "directory", mode };
      yield* entriesIn(file, `${path}/`, excluded);
    } else if (info.isFile) {
      const mode = (info.mode ?? 0o644) & 0o777;
      yield { ...entry, kind: "file", mode, size: info.size };
    }
    // Sockets and the like cannot be copied.
  }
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

const tooLarge = () =>
  new Error(
    "it holds more than the 64 MiB that Daytona takes. Leave out what the " +
      "build does not need with exclude",
  );

/** Packs what is in a directory, so that its own name is not in the tar. */
export async function packContext(
  source: string,
  exclude: string[],
): Promise<Uint8Array> {
  const parts: Uint8Array[] = [];
  let size = 0;
  const add = (part: Uint8Array) => {
    size += part.length;
    if (size > MAX_BYTES) {
      throw tooLarge();
    }
    parts.push(part);
  };
  try {
    for await (const entry of entriesIn(source, "", excluder(exclude))) {
      // Before reading it, which could take more memory than there is.
      if (entry.size > MAX_BYTES) throw tooLarge();
      const content = entry.kind === "file"
        ? await Deno.readFile(entry.local)
        : new Uint8Array();
      for (const part of tar(entry, content)) add(part);
    }
    add(new Uint8Array(2 * BLOCK));
  } catch (error) {
    throw new Error(
      `Cannot pack "${source}": ${
        error instanceof Error ? error.message : error
      }`,
    );
  }
  return new Uint8Array(await new Blob(parts as BlobPart[]).arrayBuffer());
}
