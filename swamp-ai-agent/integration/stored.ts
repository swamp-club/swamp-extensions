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

import { assert } from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import type { Access, Datastore } from "./harness.ts";

/** Reads what swamp stores, however it is packed, to look for some text in it. */

const LTX_HEADER = 100;
const SIZED = 1;

/** one LZ4 block, which says nothing of its own size */
function unpackLz4(from: Uint8Array, size: number): Uint8Array {
  const to = new Uint8Array(size);
  let at = 0;
  let out = 0;
  const length = (start: number) => {
    if (start < 15) return start;
    let more: number;
    do start += more = from[at++]; while (more === 255);
    return start;
  };
  while (at < from.length) {
    const token = from[at++];
    const literals = length(token >> 4);
    if (at + literals > from.length || out + literals > size) {
      throw new Error("LZ4 literals run past the end");
    }
    to.set(from.subarray(at, at + literals), out);
    at += literals;
    out += literals;
    if (at >= from.length) break;
    const back = from[at++] | from[at++] << 8;
    const end = out + length(token & 15) + 4;
    if (back === 0 || back > out || end > size) {
      throw new Error("LZ4 match is out of range");
    }
    // byte by byte, as a match can overlap what it writes
    for (; out < end; out++) to[out] = to[out - back];
  }
  if (out !== size) throw new Error(`LZ4 gave ${out} bytes, not ${size}`);
  return to;
}

/** the database pages in one of litestream's files */
function unpackLtx(bytes: Uint8Array): Uint8Array[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const pageSize = view.getUint32(8);
  const pages: Uint8Array[] = [];
  let at = LTX_HEADER;
  while (true) {
    const page = view.getUint32(at);
    const flags = view.getUint16(at + 4);
    if (page === 0 && flags === 0) return pages;
    if (flags !== SIZED) throw new Error(`An LTX page with flags ${flags}`);
    const size = view.getUint32(at + 6);
    at += 10;
    pages.push(unpackLz4(bytes.subarray(at, at + size), pageSize));
    at += size;
  }
}

const latin1 = new TextDecoder("latin1");
const starts = (bytes: Uint8Array, text: string) =>
  latin1.decode(bytes.subarray(0, text.length)) === text;

async function gunzip(bytes: Uint8Array<ArrayBuffer>): Promise<Uint8Array> {
  const unpacked = new Blob([bytes]).stream()
    .pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(unpacked).arrayBuffer());
}

/** all that is in a stored object. One of a kind not known here throws */
export async function textOfObject(
  name: string,
  bytes: Uint8Array<ArrayBuffer>,
): Promise<string> {
  if (starts(bytes, "LTX1")) {
    return unpackLtx(bytes).map((page) => latin1.decode(page)).join("\n");
  }
  if (starts(bytes, "\x1f\x8b")) return latin1.decode(await gunzip(bytes));
  // serve's own random key for access tokens: 256 bits, with no room for more
  if (name.endsWith("/token-secrets/encryption-key") && bytes.length === 32) {
    return "";
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error(`${name} is stored in a form this can't read`);
  }
}

/** all that is in a file, where programs and databases are expected */
async function textOfFile(
  bytes: Uint8Array<ArrayBuffer>,
): Promise<string> {
  return latin1.decode(
    starts(bytes, "\x1f\x8b") ? await gunzip(bytes) : bytes,
  );
}

/**
 * How a text can stand in what is stored: as it is, or inside base64, which is
 * how swamp's commit log holds small records. Where it falls in there changes
 * how it looks, so there is one for each way
 */
export function formsOf(text: string): string[] {
  return [
    text,
    ...[0, 1, 2].map((shift) => {
      const before = Math.ceil(shift * 4 / 3);
      const whole = btoa(" ".repeat(shift) + text);
      const known = Math.floor((shift + text.length) / 3) * 4;
      return whole.slice(shift === 0 ? 0 : 4, known) ||
        whole.slice(before, known);
    }),
  ];
}

export async function* filesUnder(
  dir: string,
): AsyncGenerator<[string, Uint8Array<ArrayBuffer>]> {
  for await (const { name, isDirectory, isFile } of Deno.readDir(dir)) {
    const path = join(dir, name);
    if (isDirectory) yield* filesUnder(path);
    if (isFile) yield [path, await Deno.readFile(path)];
  }
}

/** every object of the emulator's bucket, whoever put it there */
async function* objectsOf(
  { type, config }: Datastore,
): AsyncGenerator<[string, Uint8Array<ArrayBuffer>]> {
  const { bucket, endpoint, apiEndpoint } = config as Record<string, string>;
  const s3 = type.includes("s3");
  const list = s3
    ? `${endpoint}/${bucket}?list-type=2`
    : `${apiEndpoint}/storage/v1/b/${bucket}/o?`;
  let next = "";
  do {
    const page = await (await fetch(list + next)).text();
    const names = s3
      ? [...page.matchAll(/<Key>([^<]+)<\/Key>/g)].map(([, key]) => key)
      : (JSON.parse(page).items ?? []).map(({ name }: { name: string }) =>
        name
      );
    for (const name of names) {
      const response = await fetch(
        s3
          ? `${endpoint}/${bucket}/${
            name.split("/").map(encodeURIComponent).join("/")
          }`
          : `${apiEndpoint}/storage/v1/b/${bucket}/o/${
            encodeURIComponent(name)
          }?alt=media`,
      );
      if (response.status === 404) {
        // a serve that is running removed it since the list was made
        await response.body?.cancel();
        continue;
      }
      assert(response.ok, `${name}: ${response.status}`);
      yield [`${type}/${name}`, await response.bytes()];
    }
    const token = s3
      ? /<NextContinuationToken>([^<]+)</.exec(page)?.[1]
      : JSON.parse(page).nextPageToken;
    next = token === undefined
      ? ""
      : `&${s3 ? "continuation-token" : "pageToken"}=${
        encodeURIComponent(token)
      }`;
  } while (next !== "");
}

/** where each mark was found, and how many files and objects were looked at */
export async function search(
  { dir }: Access,
  marks: readonly string[],
  datastore?: Datastore,
) {
  const found = new Map(marks.map((mark) => [mark, [] as string[]]));
  const looked = { files: 0, objects: 0 };
  const look = (name: string, text: string) => {
    for (const [mark, at] of found) {
      if (formsOf(mark).some((form) => text.includes(form))) at.push(name);
    }
  };
  for await (const [name, bytes] of filesUnder(dir)) {
    looked.files++;
    look(name, await textOfFile(bytes));
  }
  if (datastore !== undefined) {
    for await (const [name, bytes] of objectsOf(datastore)) {
      looked.objects++;
      look(name, await textOfObject(name, bytes));
    }
  }
  return { found, looked };
}
