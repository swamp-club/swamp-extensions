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

// ---------------------------------------------------------------------------
// The refusal for a key with no work item (swamp-club #4922, #4359). swamp
// creates an instance for any method run under a name it lacks, so a typo,
// or a command run from another repository than the one holding the work
// item, reaches the method as a work item that never started. The refusal
// says where it looked and how to look elsewhere, and lists the keys here
// that look like the one asked for. It never suggests start: following that
// from the wrong repository would begin a second, empty work item.
// ---------------------------------------------------------------------------

import { type RepoKind, repoKindOf } from "./publish_after_write.ts";

/** At most this many similar keys are listed. */
export const SIMILAR_KEYS_MAX = 5;

/**
 * The refusal for `key`, which has no work item here: the repository it
 * looked in (named when the method's directory is one; an enrolled worker's
 * is an empty dispatch directory), how to reach another, and the similar
 * keys among `startedKeys`, this repository's started work items. A
 * `startedKeys` that fails leaves the list out, so the refusal still says
 * the rest. When a tracker's ticket index here has claimed the key
 * (`claimedBy`), the work item is only waiting for its start: the refusal
 * says so and points at the start command claim printed instead.
 */
export async function noWorkItemRefusal(
  repoDir: unknown,
  key: string,
  startedKeys: () => Promise<string[]>,
  claimedBy: () => Promise<{ tracker: string; display?: string } | null> = () =>
    Promise.resolve(null),
  repoKind: (dir: string) => Promise<RepoKind> = repoKindOf,
): Promise<string> {
  let claim: { tracker: string; display?: string } | null = null;
  try {
    claim = await claimedBy();
  } catch {
    // Without the index, the refusal below still says where it looked.
  }
  if (claim !== null) {
    return `work item '${key}' has not started: it is claimed as '${key}' by ` +
      `tracker '${claim.tracker}'` +
      (claim.display === undefined ? "" : ` (ticket ${claim.display})`) +
      "; run the start command claim printed, or claim the ticket again to " +
      "print it";
  }
  const dir = typeof repoDir === "string" && repoDir !== ""
    ? repoDir
    : undefined;
  const named = dir !== undefined && await repoKind(dir) !== "none";
  let keys: string[] = [];
  try {
    keys = await startedKeys();
  } catch {
    // The list is a help; the refusal stands without it.
  }
  const similar = similarKeys(key, keys);
  return `no work item '${key}' in this repository` +
    (named ? ` (${dir})` : "") +
    ". It may be in another one: run the command from that repository, or " +
    "pass --repo-dir <path>." +
    (similar.length === 0
      ? ""
      : ` Work items here with a similar key: ${similar.join(", ")}.`);
}

/**
 * The keys like `key`, nearest first, at most SIMILAR_KEYS_MAX: one that
 * extends it at a '-' (`cue-15` finds `cue-15-cue-board`, the key claim
 * gave when the plain one was taken), one it extends at a '-', or one at
 * most two edits away.
 */
export function similarKeys(key: string, keys: readonly string[]): string[] {
  const scored: { key: string; score: number }[] = [];
  for (const other of keys) {
    if (other === key) continue;
    const related = other.startsWith(`${key}-`) || key.startsWith(`${other}-`);
    const distance = editDistance(key, other);
    if (!related && distance > 2) continue;
    scored.push({ key: other, score: related ? 0 : distance });
  }
  return scored
    .sort((a, b) => a.score - b.score || a.key.localeCompare(b.key))
    .slice(0, SIMILAR_KEYS_MAX)
    .map((s) => s.key);
}

/** Edit distance with adjacent transpositions (optimal string alignment). */
export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from(
    { length: a.length + 1 },
    (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i === 0 ? j : i),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + cost,
      );
      if (
        i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]
      ) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
