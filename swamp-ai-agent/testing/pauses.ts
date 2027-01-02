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

const real = globalThis.setTimeout;

/** every pause ends at once, and is listed by how long it would have been */
export async function withoutPauses(
  test: (pauses: readonly number[]) => Promise<void>,
): Promise<void> {
  const pauses: number[] = [];
  globalThis.setTimeout = ((done: () => void, ms = 0) => {
    pauses.push(ms);
    return real(done, 0);
  }) as typeof globalThis.setTimeout;
  try {
    await test(pauses);
  } finally {
    globalThis.setTimeout = real;
  }
}

/** lets everything that waits for no time at all go on */
export async function settled(): Promise<void> {
  for (let turn = 0; turn < 10; turn++) {
    await new Promise<void>((done) => real(done, 0));
  }
}
