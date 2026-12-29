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

import { expect, test } from "bun:test";
import { codeCopyOf, copyOf, jsonCopyOf, showHidden } from "./text.ts";

const CODER = "\u{1F469}\u200D\u{1F4BB}";

test("hidden characters are named; line breaks, tabs and joined emoji are not", () => {
  for (
    const [text, shown] of [
      ["a\nb\tc\r\nd", "a\nb\tc\nd"],
      ["a\u202Eb\u2066c", "a[U+202E]b[U+2066]c"],
      ["\uFEFF\u00AD\u200B", "[U+FEFF][U+00AD][U+200B]"],
      ["\x1b[0m\x7f\u009b\r", "[U+001B][0m[U+007F][U+009B][U+000D]"],
      ["\u2028\u2029", "[U+2028][U+2029]"],
      ["\u{E0041}", "[U+E0041]"],
      [CODER, CODER],
      [
        "\u{1F469}\u{1F3FD}\u200D\u{1F4BB}",
        "\u{1F469}\u{1F3FD}\u200D\u{1F4BB}",
      ],
      ["\u2764\uFE0F\u200D\u{1F525}", "\u2764\uFE0F\u200D\u{1F525}"],
      ["r\u200Dm", "r[U+200D]m"],
      ["\u{1F469}\u200D", "\u{1F469}[U+200D]"],
      ["\u200D\u{1F4BB}", "[U+200D]\u{1F4BB}"],
    ]
  ) expect(showHidden(text)).toBe(shown);
});

test("a copy leaves out control characters, and counts them", () => {
  expect(copyOf("a\x1b[201~\r\nb\tc\n")).toEqual({
    text: "a[201~\nb\tc\n",
    removed: 1,
  });
  expect(copyOf("a\rb\u009b")).toEqual({ text: "ab", removed: 2 });
  // seen on the page in code, and harmless to a terminal
  expect(copyOf("a\u202Eb")).toEqual({ text: "a\u202Eb", removed: 0 });
});

test("a copied command doesn't end in the line break that would run it", () => {
  for (const end of ["", "\n", "\r\n"]) {
    expect(codeCopyOf(`ls\npwd${end}`)).toEqual({
      text: "ls\npwd",
      removed: 0,
    });
  }
});

test("a JSON copy is the same data, with hidden characters written out", () => {
  const value = {
    a: "\x1b\u009b\u202E\u{E0041}\u2028",
    b: [CODER, null, 1.5],
    "k\u200B": "\n",
  };
  const { text, removed } = jsonCopyOf(value);
  expect(JSON.parse(text)).toEqual(value);
  expect(removed).toBe(0);
  expect(showHidden(text)).toBe(text);
  expect(text).toContain("\\u202e");
  expect(text).toContain(CODER);
});
