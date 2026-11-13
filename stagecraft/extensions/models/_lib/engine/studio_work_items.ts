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

import type { StudioEvent } from "./studio_server.ts";
import { type QueryData, versionSignature } from "./work_item_reads.ts";

// ---------------------------------------------------------------------------
// The studio's live updates of work items: a poll of run record versions,
// telling the page when what it shows has changed. The reads themselves are
// in work_item_reads.ts, which the factory's waiting method shares and which
// imports nothing of the studio's server.
// ---------------------------------------------------------------------------

export interface WorkItemWatch {
  /**
   * Watch the run records `predicate` matches, telling `event` when any is
   * written, added or removed. The first ask reads where they stand, so a
   * change after it is never missed; asking again keeps the watch alive.
   */
  ask(event: StudioEvent, predicate: string): Promise<void>;
  /**
   * Like ask, for what is not run records: watch what `read` gives, under
   * `id`, telling `event` when it differs. A read that fails is tried again
   * on the next poll. `current`, what read gives now, saves the first read
   * when the caller has just made it.
   */
  askRead(
    event: StudioEvent,
    id: string,
    read: () => Promise<string>,
    current?: string,
  ): Promise<void>;
  /**
   * One poll: read each watch's versions and tell each that changed. A watch
   * not asked for in the expiry is dropped, so a closed page costs nothing.
   */
  tick(): Promise<void>;
  /** How many watches are live, for the tests. */
  size(): number;
}

/**
 * The studio's poll of run records. Run records can be in any datastore
 * (S3, GCS), not files the studio could watch, so a change is seen by
 * reading each watched set's work items and versions, a projection rather
 * than whole records, every few seconds while a page asks for it.
 */
export function watchWorkItems(
  query: QueryData,
  emit: (event: StudioEvent) => void,
  options: {
    now?: () => number;
    expiryMs?: number;
    // The first read of a watch, when it should not be the poll's query.
    askQuery?: QueryData;
  } = {},
): WorkItemWatch {
  const now = options.now ?? Date.now;
  const expiryMs = options.expiryMs ?? 5 * 60 * 1000;
  const watches = new Map<
    string,
    {
      event: StudioEvent;
      read: () => Promise<string>;
      signature: string;
      askedAt: number;
    }
  >();
  const askRead = async (
    event: StudioEvent,
    id: string,
    read: () => Promise<string>,
    current?: string,
    // The first read, when it is not `read` (ask's askQuery).
    first: () => Promise<string> = read,
  ) => {
    const key = JSON.stringify([event, id]);
    const held = watches.get(key);
    if (held !== undefined) {
      held.askedAt = now();
      return;
    }
    const signature = current ?? await first();
    watches.set(key, { event, read, signature, askedAt: now() });
  };
  return {
    ask: (event, predicate) =>
      askRead(
        event,
        predicate,
        () => versionSignature(query, predicate),
        undefined,
        options.askQuery === undefined
          ? undefined
          : () => versionSignature(options.askQuery!, predicate),
      ),
    askRead,
    async tick() {
      for (const [id, watch] of watches) {
        if (now() - watch.askedAt > expiryMs) {
          watches.delete(id);
          continue;
        }
        let signature: string;
        try {
          signature = await watch.read();
        } catch {
          // A read that failed (a datastore hiccup); the next poll tries again.
          continue;
        }
        if (signature === watch.signature) continue;
        watch.signature = signature;
        emit(watch.event);
      }
    },
    size: () => watches.size,
  };
}
