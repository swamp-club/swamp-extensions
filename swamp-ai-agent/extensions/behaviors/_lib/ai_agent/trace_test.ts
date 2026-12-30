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

import { assert, assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import { newAnswerId } from "./conversation.ts";
import {
  Keeper,
  leftBehind,
  MAX_TRACE_BYTES,
  NoSuchTraceError,
  NOTE,
  notesQuery,
  traceFor,
  traceNameOf,
  traceQuery,
  TraceSchema,
} from "./trace.ts";

const ID = newAnswerId();
const keeper = (mask: (text: string) => string | undefined = (text) => text) =>
  new Keeper(mask);
const bytesOf = (value: unknown) =>
  new TextEncoder().encode(JSON.stringify(value)).length;

Deno.test("Keeper: masks the whole text before it cuts, so no part of a secret is left", () => {
  const secret = "mAdeUpSecret";
  const own = keeper((text) => text.replaceAll(secret, "***"));
  // across the cut of a tool's result, and of the model's text
  own.keep(0, "x".repeat(95) + secret + "y".repeat(50), 100);
  own.keep(1, "x".repeat(9995) + secret + "y".repeat(50));
  const { entries } = own.record(ID, "user:ann")!;
  assertEquals(
    entries[0].text,
    `${"x".repeat(95)}***yy\n[cut: 148 characters in all]`,
  );
  assert(entries[1].text!.startsWith(`${"x".repeat(9995)}***yy\n[cut: `));
  assert(!JSON.stringify(entries).includes("mAde"));
});

Deno.test("Keeper: says what it left out, and keeps what still fits", () => {
  const own = keeper((text) => text === "UNSURE" ? undefined : text);
  own.keep(0, "UNSURE");
  own.leave(1, "shortened");
  own.keep(2, "é".repeat(1_900_000), Infinity);
  own.keep(3, "é".repeat(100_000), Infinity);
  own.keep(4, "small");
  assertEquals(
    own.record(ID, "user:ann")!.entries.map(({ step, left, text }) => [
      step,
      left ?? text!.length,
    ]),
    [[0, "unmasked"], [1, "shortened"], [2, 1_900_000], [3, "too_large"], [
      4,
      5,
    ]],
  );
});

Deno.test("Keeper: up to its size, and not a byte over", () => {
  const room = (length: number) => {
    const own = keeper();
    own.keep(0, "x".repeat(length), Infinity);
    return own.record(ID, "user:ann")!.entries[0].left;
  };
  // 20,000 are held back for saying what was left out
  const most = MAX_TRACE_BYTES - 20_000 - bytesOf({ step: 0, text: "" }) - 1;
  assertEquals([room(most), room(most + 1)], [undefined, "too_large"]);
  const full = keeper();
  full.keep(0, "x".repeat(most), Infinity);
  // the most steps that a question can have
  for (let i = 1; i < 300; i++) full.keep(i, "x".repeat(1000));
  const record = full.record(ID, `user:${"n".repeat(200)}`)!;
  assert(bytesOf(record) <= MAX_TRACE_BYTES, `${bytesOf(record)}`);
  TraceSchema.parse(record);
});

Deno.test("Keeper: nothing kept is no record", () => {
  assertEquals(keeper().record(ID, "user:ann"), undefined);
});

Deno.test("traceFor: somebody else's, an expired one and none say the same", () => {
  const entries = [{ step: 0, text: "T" }];
  const record = (
    over: Record<string, unknown> = {},
    createdAt = new Date(),
  ) => ({
    name: "trace-renamed",
    lifetime: "1h",
    createdAt: createdAt.toISOString(),
    attributes: { answer: ID, askedBy: "user:ann", entries, ...over },
  });
  assertEquals(traceFor(ID, [record()], "user:ann"), { answer: ID, entries });
  const messages = [
    [],
    [record({ askedBy: "user:bob" })],
    [record({ answer: newAnswerId() })],
    [record({}, new Date(Date.now() - 3_601_000))],
    [record({ entries: "?" })],
  ].map((records) =>
    assertThrows(() => traceFor(ID, records, "user:ann"), NoSuchTraceError)
      .message
  );
  assertEquals(new Set(messages).size, 1);
});

Deno.test("Keeper: a mask that breaks costs the text, and nothing else", () => {
  const own = keeper(() => {
    throw new RangeError("too deep");
  });
  own.keep(0, "TEXT");
  assertEquals(own.record(ID, "user:ann")!.entries, [
    { step: 0, left: "unmasked" },
  ]);
});

Deno.test("the queries: look into no record, as swamp would read all of them", () => {
  for (const query of [traceQuery("a", ID), notesQuery("a"), NOTE]) {
    assert(!/attributes|content/.test(query), query);
  }
});

Deno.test("leftBehind: only those without an answer, once no question can be running", () => {
  const now = Date.now();
  const note = (name: string, minutes: number, spec = "trace") => ({
    name,
    spec,
    createdAt: new Date(now - minutes * 60_000).toISOString(),
  });
  assertEquals(
    leftBehind([
      note(ID, 900, "answer"),
      note(traceNameOf(ID), 900),
      note("trace-new", 119),
      note("trace-left", 121),
      { ...note("trace-no-time", 0), createdAt: undefined },
      note("answer-other", 900, "answer"),
    ], now),
    ["trace-left"],
  );
});
