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

// The dashboard hands the app its port before the app's own socket opens,
// and refuses a request sent before then. The app follows the connection
// here and holds its first reads until it is up.

/** How long the first reads wait for the socket before the page shows anyway. */
export const FIRST_CONNECTION_WAIT_MS = 10_000;

export interface ConnectionWatch {
  /** The connection as last heard; false until something says otherwise. */
  readonly connected: boolean;
  /** A connection event from the dashboard. */
  update(connected: boolean): void;
  /** What the session said at connect, unless an event already came. */
  settle(initial: boolean): void;
  /** Resolves once connected, or after `ms` with the page still disconnected. */
  ready(ms: number): Promise<boolean>;
}

export function watchConnection(): ConnectionWatch {
  let connected = false;
  let heard = false;
  const waiting = new Set<() => void>();
  const set = (next: boolean) => {
    connected = next;
    if (!next) return;
    for (const resolve of waiting) resolve();
    waiting.clear();
  };
  return {
    get connected() {
      return connected;
    },
    update(next) {
      heard = true;
      set(next);
    },
    settle(initial) {
      if (!heard) set(initial);
    },
    ready(ms) {
      if (connected) return Promise.resolve(true);
      return new Promise<boolean>((resolve) => {
        const done = () => {
          clearTimeout(timer);
          waiting.delete(done);
          resolve(connected);
        };
        const timer = setTimeout(done, ms);
        waiting.add(done);
      });
    },
  };
}
