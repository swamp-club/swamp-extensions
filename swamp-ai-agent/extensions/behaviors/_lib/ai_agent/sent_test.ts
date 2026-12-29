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

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import examples from "../../../apps/agent-chat/src/chat/sent_examples.json" with {
  type: "json",
};
import { cutTo, type Sent, sentIn, textOf, titleOf } from "./sent.ts";

Deno.test("sent: what is saved, read back and titled is what the app has too", () => {
  for (const { saved, title, ...sent } of examples) {
    assertEquals(textOf(sent as Sent), saved);
    assertEquals(sentIn(saved), sent as Sent);
    assertEquals(titleOf(saved), title);
  }
});

Deno.test("sent: a title is cut between characters, never inside one", () => {
  const coder = "\u{1F469}\u200D\u{1F4BB}";
  assertEquals(cutTo("a".repeat(100), 100), "a".repeat(100));
  assertEquals(cutTo("a".repeat(101), 100), `${"a".repeat(99)}…`);
  for (let before = 90; before <= 100; before++) {
    const cut = cutTo("a".repeat(before) + coder.repeat(3), 100);
    assert(cut.length <= 100);
    const rest = cut.slice(before, -1);
    assertEquals(rest, coder.repeat(rest.length / coder.length));
  }
});
