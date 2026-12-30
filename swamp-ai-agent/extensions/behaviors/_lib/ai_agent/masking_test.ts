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
import { fakeRedactor } from "../../../../testing/fake_redactor.ts";
import { maskOf } from "./masking.ts";

/** as it is found once every escape is undone */
function plain(text: string): string {
  for (let i = 0; i < 20; i++) {
    text = text.replace(
      /\\(?:u([0-9a-f]{4})|([^]))/gi,
      (_, code, one) =>
        code
          ? String.fromCharCode(parseInt(code, 16))
          : one === "n"
          ? "\n"
          : one,
    );
  }
  return text;
}

const SHAPES = {
  plain: "mAdeUpPlain7",
  quote: 'mAdeUp"quoted7',
  "line break": "mAdeUp\nbroken7",
  both: 'mAdeUp"both\nof them7',
  backslash: "mAdeUp\\slash7",
};

for (const [shape, secret] of Object.entries(SHAPES)) {
  Deno.test(`mask: a secret with a ${shape} is found however deep it is in JSON`, () => {
    const mask = maskOf(fakeRedactor({ stored: [secret] }))!;
    let text = `before ${secret} after`;
    for (let depth = 0; depth < 6; depth++) {
      const masked = mask(text);
      assert(masked !== undefined, `nothing at depth ${depth}`);
      assert(!plain(masked).includes(secret), `left at depth ${depth}`);
      assert(plain(masked).includes("before *** after"), masked);
      text = JSON.stringify([{ depth, inside: text, [`of ${depth}`]: 1 }]);
    }
  });
}

Deno.test("mask: also what a method read itself, and what is in sensitive JSON", () => {
  const redactor = fakeRedactor({ shown: ["mAdeShown1"], json: ["mAdeJson2"] });
  const text = '{"a":"mAdeShown1","b":"mAdeJson2","c":3}';
  assertEquals(maskOf(redactor)!(text), '{"a":"***","b":"***","c":3}');
});

Deno.test("mask: a secret in a key goes too", () => {
  const secret = SHAPES.both;
  const mask = maskOf(fakeRedactor({ stored: [secret] }))!;
  const masked = mask(JSON.stringify([JSON.stringify({ [secret]: 1 })]));
  assertEquals(masked, JSON.stringify([JSON.stringify({ "***": 1 })]));
  // a key that is JSON itself
  const key = JSON.stringify({ secret });
  assertEquals(
    mask(JSON.stringify({ [key]: 1 })),
    JSON.stringify({ [JSON.stringify({ secret: "***" })]: 1 }),
  );
});

Deno.test("mask: leaves text as it is when there is nothing to mask", () => {
  const mask = maskOf(fakeRedactor({ stored: ["mAdeUp"] }))!;
  for (
    const text of [
      '{ "big": 12345678901234567890,  "path": "C:\\\\dir\\\\n" }',
      "not JSON \\ at all \\u00e9",
      "",
    ]
  ) assertEquals(mask(text), text);
});

Deno.test("mask: around a masked string, JSON stays as it was written", () => {
  const secret = SHAPES.both;
  const mask = maskOf(fakeRedactor({ stored: [secret] }))!;
  const json = (value: string) =>
    `{ "id": 1234567890123456789, "a": 1.0,\n "in": ${
      JSON.stringify(JSON.stringify({ pw: value }))
    } }`;
  assertEquals(mask(json(secret)), json("***"));
});

Deno.test("mask: JSON nested deeper than a program can call itself", () => {
  const secret = SHAPES.both;
  const mask = maskOf(fakeRedactor({ stored: [secret] }))!;
  const inside = JSON.stringify(JSON.stringify({ secret }));
  const deep = "[".repeat(200_000) + inside + "]".repeat(200_000);
  assert(!plain(mask(deep) ?? "").includes(secret));
});

Deno.test("mask: gives nothing when it can't be made sure", () => {
  const secret = SHAPES.both;
  const mask = maskOf(fakeRedactor({ stored: [secret] }))!;
  const deep = JSON.stringify(JSON.stringify({ secret }));
  // JSON in the middle of other text can't be read as JSON
  assertEquals(mask(`It said ${deep}`), undefined);
  // deeper than it looks
  let text = "a";
  for (let i = 0; i < 12; i++) text = JSON.stringify(text);
  assertEquals(mask(text), undefined);
});

Deno.test("mask: there is none without a redactor that knows everything it should", () => {
  assertEquals(maskOf(undefined), undefined);
  const { redact, redactLog, addShownSecret } = fakeRedactor({});
  assertEquals(maskOf({ redact, redactLog }), undefined);
  assertEquals(maskOf({ redact, addShownSecret }), undefined);
});
