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

/**
 * Test helper: write a staged version straight into a FakeGcs, the way
 * `@swamp/video/stage` lays it out, with knobs to break it.
 *
 * @module
 */

import type { FakeGcs } from "./gcs/fake.ts";
import { MANIFEST, type Manifest, sha256Hex } from "./staged.ts";

export interface FakeVersion {
  video?: Uint8Array<ArrayBuffer>;
  captions?: string;
  thumbnail?: Uint8Array<ArrayBuffer>;
  title?: string;
  description?: string;
  tags?: string[];
  playlistId?: string;
  /** Change the manifest before it's written. */
  edit?: (m: Manifest) => void;
}

export function fakeBytes(n: number, seed = 1): Uint8Array<ArrayBuffer> {
  const b = new Uint8Array(n);
  for (let i = 0; i < n; i++) b[i] = (i * seed) % 251;
  return b;
}

export function putVersion(
  fake: FakeGcs,
  bucket: string,
  slug: string,
  version: string,
  v: FakeVersion = {},
): { manifest: Manifest; manifestSha256: string } {
  const prefix = `videos/${slug}/${version}/`;
  const enc = new TextEncoder();
  const files: Manifest["files"] = [];
  const add = (
    name: string,
    role: "video" | "captions" | "thumbnail",
    bytes: Uint8Array<ArrayBuffer>,
  ) => {
    fake.put(bucket, prefix + name, bytes);
    files.push({ name, role, sha256: sha256Hex(bytes), bytes: bytes.length });
  };
  add("video.mp4", "video", v.video ?? fakeBytes(300 * 1024));
  add(
    "captions.srt",
    "captions",
    enc.encode(v.captions ?? "1\n00:00:00,000 --> 00:00:02,000\nHi\n"),
  );
  add("thumbnail.jpg", "thumbnail", v.thumbnail ?? fakeBytes(20 * 1024, 7));
  const manifest: Manifest = {
    schemaVersion: 1,
    slug,
    version,
    title: v.title ?? "A demo",
    description: v.description ??
      "What it does.\n\n0:00 Intro\n0:20 Middle\n0:40 End",
    chapters: [
      { at: 0, title: "Intro" },
      { at: 20, title: "Middle" },
      { at: 40, title: "End" },
    ],
    tags: v.tags ?? [],
    ...(v.playlistId ? { playlistId: v.playlistId } : {}),
    files,
    createdAt: new Date().toISOString(),
  };
  v.edit?.(manifest);
  const raw = enc.encode(JSON.stringify(manifest, null, 2) + "\n");
  fake.put(bucket, prefix + MANIFEST, raw);
  return { manifest, manifestSha256: sha256Hex(raw) };
}
