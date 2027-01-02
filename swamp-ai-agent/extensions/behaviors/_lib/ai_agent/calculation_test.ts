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
import {
  calculate,
  type Calculation,
  CalculationError,
  calculationInWords,
  CalculationSchema,
  type Condition,
  MAX_BYTES,
  MAX_RECORDS,
} from "./calculation.ts";

const NOW = new Date("2027-01-02T23:30:00Z");
const SERVERS = [
  { name: "a", owner: "web", free: 9, seen: "2027-01-02T01:00:00Z" },
  { name: "b", owner: "web", free: 41, seen: "2026-12-27T00:00:00Z" },
  { name: "c", owner: "data", free: 10, seen: "2026-12-26T23:59:59Z" },
];

const run = (calculation: unknown, list: readonly unknown[] = SERVERS) =>
  calculate(CalculationSchema.parse(calculation), list, NOW);
const names = (where: Condition[], list?: readonly unknown[]) =>
  run({ where, then: "each" }, list).from.map(({ name }) => name);
const fails = (calculation: unknown, list: readonly unknown[], why: string) =>
  assertThrows(() => run(calculation, list), CalculationError, why);

Deno.test("each condition keeps the records it says", () => {
  const cases: [Condition[], string[]][] = [
    [[], ["a", "b", "c"]],
    [[{ field: "owner", is: "equals", value: "web" }], ["a", "b"]],
    [[{ field: "free", is: "below", value: 10 }], ["a"]],
    [[{ field: "free", is: "above", value: 10 }], ["b"]],
    [[{ field: "seen", is: "above", value: "2026-12-27T00:59:59+01:00" }], [
      "a",
      "b",
    ]],
    [[
      { field: "owner", is: "equals", value: "web" },
      { field: "free", is: "below", value: 41 },
    ], ["a"]],
    [[{ field: "owner", is: "equals", value: "nobody" }], []],
  ];
  for (const [where, expected] of cases) assertEquals(names(where), expected);
});

Deno.test("days are whole UTC days, with today and the last one included", () => {
  const at = (name: string, seen: string) => ({ name, seen });
  const list = [
    at("a week ago", "2026-12-26T23:59:59Z"),
    at("six days ago", "2026-12-27"),
    at("today, in another zone", "2027-01-03T01:00:00+02:00"),
    at("today, with no zone", "2027-01-02T00:00:00"),
    at("in six days", "2027-01-08T23:59:59.999Z"),
    at("in a week", "2027-01-09"),
  ];
  const within = (is: "within_next_days" | "within_last_days", value: number) =>
    names([{ field: "seen", is, value }], list);
  assertEquals(
    within("within_last_days", 6),
    list.slice(1, 4).map((r) => r.name),
  );
  assertEquals(
    within("within_next_days", 6),
    list.slice(2, 5).map((r) => r.name),
  );
  assertEquals(
    within("within_next_days", 0),
    list.slice(2, 4).map((r) => r.name),
  );
});

Deno.test("each result is whole records, a count or a yes or no", () => {
  const [a, b, c] = SERVERS;
  const results: [unknown, unknown][] = [
    [{ where: [], then: "each" }, { records: [a, b, c] }],
    [{ where: [], then: "count" }, { count: 3 }],
    [{ where: [], then: "least", by: "free" }, { record: a }],
    [{ where: [], then: "greatest", by: "seen" }, { record: a }],
    [{ where: [], then: "all_equal", field: "owner" }, { allEqual: false }],
  ];
  for (const [calculation, expected] of results) {
    assertEquals(run(calculation).result, expected);
  }
  assertEquals(
    run({ where: [], then: "all_equal", field: "owner" }, [a, b]).result,
    { allEqual: true },
  );
  assertEquals(run({ where: [], then: "each" }, []).result, { records: [] });
  assertEquals(run({ where: [], then: "count" }, []).result, { count: 0 });
});

Deno.test("last_more_than_before compares the last two, in any order given", () => {
  const spend = (usd: number, month: string) => ({ usd, month });
  const calculation = {
    where: [],
    then: "last_more_than_before",
    field: "usd",
    by: "month",
  };
  const list = [
    spend(7, "2026-12"),
    spend(900, "2026-10"),
    spend(5, "2026-11"),
  ];
  const { result, from } = run(calculation, list);
  assertEquals(result, { lastIsMore: true });
  assertEquals(from, [list[2], list[0]]);
  for (const usd of [5, 4]) {
    assertEquals(
      run(calculation, [spend(usd, "2026-12"), ...list.slice(1)]).result,
      { lastIsMore: false },
    );
  }
});

Deno.test("a tie that could change the result is an error", () => {
  const list = [1, 1, 2, 3, 3].map((n) => ({ n, usd: 1 }));
  for (const then of ["least", "greatest"]) {
    fails({ where: [], then, by: "n" }, list, 'the same "n"');
  }
  const last = {
    where: [],
    then: "last_more_than_before",
    field: "usd",
    by: "n",
  };
  fails(last, list, 'the same "n"');
  fails(
    last,
    [{ n: 1, usd: 1 }, { n: 1, usd: 2 }, { n: 2, usd: 3 }],
    "the same",
  );
  // the same moment, written in two ways
  fails({ where: [], then: "greatest", by: "t" }, [
    { t: "2027-01-01T12:00:00Z" },
    { t: "2027-01-01T13:00:00+01:00" },
  ], "the same");
  assertEquals(
    run({ where: [], then: "least", by: "n" }, list.slice(1)).result,
    { record: list[1] },
  );
});

Deno.test("a missing field is an error, also in a record that another condition drops", () => {
  const where = [
    { field: "owner", is: "equals", value: "web" },
    { field: "free", is: "below", value: 10 },
  ];
  for (const gap of [{}, { free: null }]) {
    fails(
      { where, then: "count" },
      [...SERVERS, { owner: "data", ...gap }],
      'no "free"',
    );
  }
  fails({ where: [], then: "least", by: "toString" }, SERVERS, "no ");
  fails(
    { where: [], then: "all_equal", field: "__proto__" },
    SERVERS,
    'no "__proto__"',
  );
});

Deno.test("mixed types and text that has no order are errors", () => {
  const least = { where: [], then: "least", by: "x" };
  const equal = { where: [], then: "all_equal", field: "x" };
  const list = (...values: unknown[]) => values.map((x) => ({ x }));
  fails(least, list(1, "2027-01-01"), "different types");
  fails(least, list("2027-01-01", "2027-01-01T00:00:00Z"), "different types");
  for (const text of ["5.10.0", "10", "2026-02-30", "2026-13-01", "soon"]) {
    fails(least, list(text), "not a number or a date");
  }
  fails(equal, list(1, "1"), "different types");
  fails(equal, list({ a: 1 }, { a: 1 }), "not text, a number");
  const only = (is: string, value: unknown) => ({
    where: [{ field: "x", is, value }],
    then: "count",
  });
  fails(only("equals", "10"), list(10), "different types");
  fails(only("below", "10"), list(9), "not a number or a date");
  fails(only("below", "2027-01-01"), list(9), "different types");
  fails(only("within_next_days", 3), list("2027-01"), "not a day");
  fails(only("within_next_days", 3), list(1_800_000_000), "not a day");
});

Deno.test("too few, too many, too large, or not records: an error", () => {
  const count = { where: [], then: "count" };
  fails({ where: [], then: "least", by: "free" }, [], "No record is left");
  fails({ where: [], then: "all_equal", field: "free" }, [SERVERS[0]], "two");
  fails(
    {
      where: [],
      then: "last_more_than_before",
      field: "free",
      by: "seen",
    },
    [SERVERS[0]],
    "two",
  );
  const many = Array.from({ length: MAX_RECORDS }, (_, n) => ({ n }));
  assertEquals(run(count, many).result, { count: MAX_RECORDS });
  fails(count, [...many, { n: 0 }], "more than 1000");
  // counted in bytes, so letters of more than one count in full
  const wide = [{ text: "é".repeat(MAX_BYTES / 2) }];
  fails(count, wide, "over 1 MB");
  for (const item of [null, 1, "a", [1]]) fails(count, [item], "not a list");
});

Deno.test("an error never tells a value", () => {
  const secret = "s3cret-value";
  for (
    const calculation of [
      { where: [], then: "least", by: "x" },
      { where: [{ field: "x", is: "equals", value: 1 }], then: "count" },
      { where: [{ field: "x", is: "below", value: 1 }], then: "count" },
      {
        where: [{ field: "x", is: "within_last_days", value: 1 }],
        then: "each",
      },
    ]
  ) {
    const error = assertThrows(() => run(calculation, [{ x: secret }]));
    assert(!(error as Error).message.includes(secret));
  }
});

Deno.test("the schema takes the fixed list and nothing else", () => {
  const ok = { field: "x", is: "below", value: 1 };
  for (
    const wrong of [
      {},
      { then: "each" },
      { where: [], then: "none" },
      { where: [], then: "sum", field: "x" },
      { where: [], then: "each", field: "x" },
      { where: [], then: "least" },
      { where: [], then: "count", expression: "1 + 1" },
      { where: Array(6).fill(ok), then: "count" },
      { where: [{ ...ok, is: "matches" }], then: "count" },
      { where: [{ ...ok, extra: 1 }], then: "count" },
      { where: [{ ...ok, value: null }], then: "count" },
      { where: [{ ...ok, value: Infinity }], then: "count" },
      { where: [{ ...ok, is: "within_next_days", value: 1.5 }], then: "count" },
      { where: [{ ...ok, is: "within_next_days", value: -1 }], then: "count" },
      { where: [{ ...ok, is: "within_next_days", value: "3" }], then: "count" },
    ]
  ) {
    assert(!CalculationSchema.safeParse(wrong).success, JSON.stringify(wrong));
  }
});

Deno.test("in words, with a value or the input that gives it", () => {
  const calculation: Calculation = {
    where: [
      { field: "owner", is: "equals", value: "web" },
      { field: "seen", is: "within_last_days", value: 7 },
    ],
    then: "greatest",
    by: "free",
  };
  assertEquals(
    calculationInWords(calculation),
    'Takes the records where "owner" is "web" and "seen" is from 7 days ago to today (UTC), and gives the one with the greatest "free".',
  );
  assertEquals(
    calculationInWords(calculation, (_, index) => `the input v${index}`),
    'Takes the records where "owner" is the input v0 and "seen" is from the input v1 days ago to today (UTC), and gives the one with the greatest "free".',
  );
  assertEquals(
    calculationInWords({ where: [], then: "count" }),
    "Takes all records, and counts them.",
  );
  assertEquals(
    calculationInWords({
      where: [],
      then: "last_more_than_before",
      field: "usd",
      by: "month",
    }),
    'Takes all records, and sorts them by "month" and says whether "usd" is more in the last than in the one before.',
  );
});
