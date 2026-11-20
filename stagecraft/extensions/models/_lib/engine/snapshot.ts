// Copyright (C) 2026 System Initiative, Inc.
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

import { z } from "npm:zod@4.6.7";
import { digestOf } from "./canonical.ts";
import type { IncludeRef, IncludeText } from "./includes.ts";

// ---------------------------------------------------------------------------
// A factory's snapshot of its included files (swamp-club #4937). A work item
// started on an enrolled worker cannot read the repository (its directory is
// an empty dispatch directory), so it reads the files' texts from this record
// on the factory instead. The record names the definition it was taken for,
// as written (references, not texts), and each file's path, digest and text.
//
// Fresh means the sources are unchanged, never an age: the record is
// rewritten whenever a reader that can see the files finds them, or the
// definition, different (validate, the factory's snapshot method, and a start
// or repin in the repository), and only then, so unchanged sources write
// nothing.
// ---------------------------------------------------------------------------

export const SNAPSHOT_SPEC = "snapshot";
export const SNAPSHOT_NAME = "snapshot";

export const SnapshotSchema = z.object({
  /** The digest of the definition as written, includes unread. */
  definitionDigest: z.string(),
  takenAt: z.string(),
  files: z.array(z.object({
    path: z.string(),
    sha256: z.string(),
    text: z.string(),
  })),
});

export type Snapshot = z.infer<typeof SnapshotSchema>;

/** A snapshot as read, with the record version it was read at. */
export interface StoredSnapshot {
  version: number;
  snapshot: Snapshot;
}

/** The digest a snapshot is taken for: the definition as written (upgraded),
 * so editing the tracker, publish mode or scenarios leaves it current. */
export function writtenDigest(definition: unknown): Promise<string> {
  return digestOf(definition);
}

/**
 * The snapshot of `texts` for the definition `digest` names, or null when a
 * file could not be read (a snapshot holds only files that can be
 * included). Files are listed once each, in path order.
 */
export function takeSnapshot(
  digest: string,
  refs: readonly IncludeRef[],
  texts: ReadonlyMap<string, IncludeText>,
  now: string,
): Snapshot | null {
  const files: Snapshot["files"] = [];
  for (const path of [...new Set(refs.map((r) => r.path))].sort()) {
    const found = texts.get(path);
    if (found === undefined || !found.ok) return null;
    files.push({ path, sha256: found.sha256, text: found.text });
  }
  return { definitionDigest: digest, takenAt: now, files };
}

/** Whether `latest` already says what `next` would: the same definition and
 * the same files, by digest. */
export function sameSnapshot(
  latest: Snapshot | null,
  next: Snapshot,
): boolean {
  if (latest === null || latest.definitionDigest !== next.definitionDigest) {
    return false;
  }
  const key = (s: Snapshot) =>
    s.files.map((f) => `${f.path}\u0000${f.sha256}`).sort().join("\n");
  return key(latest) === key(next);
}

/** A snapshot's files as the texts applyIncludes takes. */
export function snapshotTexts(snapshot: Snapshot): Map<string, IncludeText> {
  return new Map(
    snapshot.files.map((f) => [
      f.path,
      { ok: true as const, text: f.text, sha256: f.sha256 },
    ]),
  );
}

/** A record's payload as a snapshot, or null when it is not one. */
export function asSnapshot(content: unknown): Snapshot | null {
  const parsed = SnapshotSchema.safeParse(content);
  return parsed.success ? parsed.data : null;
}
