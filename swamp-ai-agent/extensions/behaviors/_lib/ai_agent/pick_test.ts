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
import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { FakeProvider, type Step } from "../../../../testing/fake_provider.ts";
import {
  canAffordPick,
  hasNumber,
  hasValue,
  isInQuestion,
  NoPickError,
  pickCalculation,
  type PickCase,
  pickedFrom,
} from "./pick.ts";
import type { Question } from "./question.ts";

const PRICE = { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 };
const TERMS = { pricing: PRICE, maxOutputTokens: 8000 };
const SERVERS = [
  { name: "db-1", owner: "web", free: 4, size: "10" },
  { name: "web-1", owner: "data", free: 55, size: "20" },
];
const CASES: PickCase[] = [10, 20, 60].map((n) => ({
  question: `Which servers have under ${n}% free?`,
  answer: n === 60 ? "db-1 and web-1" : "db-1",
  records: SERVERS,
}));
const where = (over: Record<string, unknown> = {}) => ({
  field: "free",
  is: "below",
  always: null,
  perQuestion: [10, 20, 60],
  ...over,
});
type Reply = Parameters<typeof pickedFrom>[0];
const reply = (over: Record<string, unknown> = {}) =>
  ({ where: [where()], then: "each", field: null, by: null, ...over }) as Reply;

function asking(step: Step) {
  const provider = new FakeProvider(() => step);
  const base: Question = {
    text: "OLD",
    earlier: { turns: [] },
    instructions: "SETTINGS",
    provider,
    model: "m",
    terms: TERMS,
    limits: { costUsd: 9, seconds: 99, modelCalls: 9, toolCalls: 9 },
    tools: {
      definitions: [{ name: "look", description: "", inputSchema: {} }],
      call: () => Promise.reject(new Error("never")),
      accessEnded: () => Promise.resolve(false),
    },
    startedAt: new Date(0),
    signal: new AbortController().signal,
    wait: () => Promise.resolve(),
  };
  return { provider, base };
}
const LIMITS = { costUsd: 1, seconds: 10 };

Deno.test("pickedFrom: a value for each question, or one for all", () => {
  const { calculations, varied } = pickedFrom(reply(), CASES)!;
  assertEquals(varied, [0]);
  assertEquals(
    calculations,
    [10, 20, 60].map((value) => ({
      where: [{ field: "free", is: "below" as const, value }],
      then: "each" as const,
    })),
  );
  const fixed = CASES.map((one) => ({ ...one, question: "under 10 free?" }));
  const same = reply({ where: [where({ always: 10, perQuestion: null })] });
  assertEquals(pickedFrom(same, fixed)?.varied, []);
});

Deno.test("pickedFrom: none is no pick, and unused fields are left out", () => {
  assertEquals(pickedFrom(reply({ then: "none" }), CASES), undefined);
  const least = reply({ where: [], then: "least", field: "name", by: "free" });
  assertEquals(pickedFrom(least, CASES)?.calculations[0], {
    where: [],
    then: "least",
    by: "free",
  });
});

Deno.test("pickedFrom: text is a number only where the records hold numbers", () => {
  const values = (over: Record<string, unknown>) =>
    pickedFrom(reply({ where: [where(over)] }), CASES)!.calculations
      .map(({ where }) => where[0].value);
  const perQuestion = ["10", "20", "60"];
  assertEquals(values({ perQuestion }), [10, 20, 60]);
  assertEquals(
    values({ field: "size", is: "equals", perQuestion }),
    perQuestion,
  );
});

Deno.test("pickedFrom: refuses what it can't stand behind, without the value", () => {
  const bad = [
    reply({ where: [where({ perQuestion: [10, 20, 4321] })] }),
    reply({ where: [where({ perQuestion: [10, 20] })] }),
    reply({ where: [where({ perQuestion: null })] }),
    reply({ where: [where({ field: "4321" })] }),
    reply({ then: "greatest", by: null }),
    reply({ then: "all_equal", field: "4321" }),
  ];
  for (const one of bad) {
    const { message } = assertThrows(() => pickedFrom(one, CASES), NoPickError);
    assert(!message.includes("4321"), message);
  }
});

Deno.test("hasValue: whole words, days for times, and numbers as words", () => {
  assert(hasValue("It is db-1.", "db-1"));
  assert(!hasValue("It is db-10.", "db-1"));
  assert(!hasValue("It is my-db-1.", "db-1"));
  assert(hasValue("on 2027-01-02", "2027-01-02T10:00:00Z"));
  assert(!hasValue("anything", ""));
  assert(hasNumber("There are three.", 3));
  assert(!hasNumber("There are 13.", 3));
  for (const part of ["5.5 TB", "0.5 TB", "5,000 files", "3,5", "1,005"]) {
    assert(!hasNumber(`${part} on 3 disks`, 5), part);
  }
  for (const whole of ["5.", "5, or so", "5.5 and 5", "(5)", "4, 5, 6", "5%"]) {
    assert(hasNumber(whole, 5), whole);
  }
  assert(hasNumber("It is 5.5.", 5.5));
  assert(isInQuestion("under 10% free", 10));
  // "no" and "one" are seldom numbers, and nothing else is one at all
  for (const odd of [0, false, null, "", [], "0"]) {
    assert(!hasNumber("No, there is no such server.", odd), String(odd));
  }
  for (const odd of [1, true, "1"]) {
    assert(!hasNumber("This one is full.", odd), String(odd));
  }
  assert(!hasNumber("There are two.", "2"));
  assert(hasNumber("There are 0 and 1.", 0));
});

Deno.test("pickedFrom: text where a number belongs is refused", () => {
  const named = CASES.map((one) => ({ ...one, question: "is web free?" }));
  for (const is of ["below", "equals", "within_last_days"]) {
    const one = reply({
      where: [where({ is, always: "web", perQuestion: null })],
    });
    assertThrows(() => pickedFrom(one, named), NoPickError, "text where");
  }
});

Deno.test("pickCalculation: one call that holds only the cases", async () => {
  const { base, provider } = asking({ text: JSON.stringify(reply()) });
  const { picked } = await pickCalculation(CASES, base, LIMITS);
  assertEquals(picked?.varied, [0]);
  assertEquals(provider.calls.length, 1);
  const [sent] = provider.calls;
  assertEquals(sent.tools, []);
  assert(!JSON.stringify(sent).includes("SETTINGS"));
  assert(!JSON.stringify(sent).includes("OLD"));
  assertStringIncludes(JSON.stringify(sent.messages), "under 60% free?");
});

Deno.test("pickCalculation: a reply that isn't in the form is not asked for again", async () => {
  const { base, provider } = asking({ text: "db-1" });
  const error = await assertRejects(
    () => pickCalculation(CASES, base, LIMITS),
    NoPickError,
  );
  assertEquals(provider.calls.length, 1);
  assert(error.costUsd > 0);
});

Deno.test("pickCalculation: no call when it could cost or hold too much", async () => {
  const { base, provider } = asking({ text: "{}" });
  const long = [{ ...CASES[0], answer: "x".repeat(24_000) }];
  await assertRejects(
    () => pickCalculation(CASES, base, { ...LIMITS, costUsd: 0.01 }),
    NoPickError,
  );
  await assertRejects(() => pickCalculation(long, base, LIMITS), NoPickError);
  assertEquals(provider.calls.length, 0);
});

Deno.test("canAffordPick: money for it is enough for the longest prompt", async () => {
  let costUsd = 0.01;
  while (!canAffordPick(TERMS, costUsd)) costUsd += 0.005;
  assert(costUsd < 0.25, `${costUsd}`);
  const { base, provider } = asking({
    text: JSON.stringify(reply({ then: "none" })),
  });
  const longest = CASES.map((one) => ({ ...one, answer: "x".repeat(7700) }));
  await pickCalculation(longest, base, { ...LIMITS, costUsd });
  assertEquals(provider.calls.length, 1);
});
