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

// Telling the dashboard where the studio moved. The dashboard drops a
// navigate message that comes within 250 ms of the one before
// (MIN_NAVIGATION_GAP_MS in swamp's dashboard broker), so a quick run of
// moves would leave its address on an older view. The sender keeps the
// messages apart and always sends the latest path last.

/** Kept a little wider than the dashboard's 250 ms, for delivery jitter. */
export const NAVIGATE_GAP_MS = 300;

/** The clock the sender keeps time by; the tests pass a fake one. */
export interface SenderClock {
  now(): number;
  later(run: () => void, ms: number): void;
}

const realClock: SenderClock = {
  now: () => Date.now(),
  later: (run, ms) => void setTimeout(run, ms),
};

/**
 * A sender of paths that posts each at once when the gap allows, and
 * otherwise posts only the latest once the gap has passed.
 */
export function navigateSender(
  post: (path: string) => void,
  clock: SenderClock = realClock,
  gapMs = NAVIGATE_GAP_MS,
): (path: string) => void {
  let last = -Infinity;
  let pending: string | null = null;
  const flush = () => {
    if (pending === null) return;
    const path = pending;
    pending = null;
    last = clock.now();
    post(path);
  };
  return (path) => {
    if (pending !== null) {
      pending = path;
      return;
    }
    const waited = clock.now() - last;
    if (waited >= gapMs) {
      last = clock.now();
      post(path);
      return;
    }
    pending = path;
    clock.later(flush, gapMs - waited);
  };
}
