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

import type { EventSourceExport } from "@swamp-club/swamp-testing";
import type { SourceEvent } from "../extensions/eventSources/_lib/event.ts";

/** A run of the source, as serve would have it. */
export interface Host {
  readonly emitted: SourceEvent[];
  /** Settles as the source's `run` does. */
  readonly ended: Promise<void>;
  stop(): void;
}

/** Runs the source the way serve does, with the outcome of `emit` up to the test. */
export function start(
  source: Pick<EventSourceExport, "create">,
  config: Record<string, unknown>,
  emit: (event: SourceEvent) => Promise<void> = () => Promise.resolve(),
): Host {
  const controller = new AbortController();
  const { signal } = controller;
  const emitted: SourceEvent[] = [];
  const ended = (async () => {
    const created = await source.create(config);
    await created.run({
      signal,
      emit: (event) => {
        emitted.push(event as SourceEvent);
        return new Promise((resolve, reject) => {
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          });
          emit(event as SourceEvent).then(resolve, reject);
        });
      },
    });
  })();
  // a test that expects a failure awaits it later
  ended.catch(() => {});
  return { emitted, ended, stop: () => controller.abort() };
}
