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

import { expect, test } from "bun:test";
import { navigateSender, type SenderClock } from "./navigate.ts";

/** A clock moved by hand, running what falls due as it moves. */
function fakeClock() {
  let now = 1000;
  const due: Array<{ at: number; run: () => void }> = [];
  const clock: SenderClock = {
    now: () => now,
    later: (run, ms) => void due.push({ at: now + ms, run }),
  };
  const advance = (ms: number) => {
    const end = now + ms;
    for (;;) {
      const next = due.filter((j) =>
        j.at <= end
      ).sort((a, b) => a.at - b.at)[0];
      if (next === undefined) break;
      due.splice(due.indexOf(next), 1);
      now = next.at;
      next.run();
    }
    now = end;
  };
  return { clock, advance, sent: [] as Array<[number, string]>, at: () => now };
}

test("a move after a quiet spell is sent at once", () => {
  const c = fakeClock();
  const send = navigateSender((p) => c.sent.push([c.at(), p]), c.clock, 300);
  send("/f/team/board");
  c.advance(400);
  send("/w/eng-1");
  expect(c.sent).toEqual([[1000, "/f/team/board"], [1400, "/w/eng-1"]]);
});

test("quick moves are kept apart, and the latest is sent last", () => {
  const c = fakeClock();
  const send = navigateSender((p) => c.sent.push([c.at(), p]), c.clock, 300);
  send("/f/team/design");
  c.advance(50);
  send("/f/team/board");
  c.advance(50);
  send("/f/team/simulate");
  c.advance(50);
  send("/w/eng-1");
  c.advance(300);
  expect(c.sent).toEqual([[1000, "/f/team/design"], [1300, "/w/eng-1"]]);
  // The gap counts from the delayed send too.
  send("/f/team/board");
  c.advance(300);
  expect(c.sent.at(-1)).toEqual([1600, "/f/team/board"]);
});
