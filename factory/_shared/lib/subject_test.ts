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

import { assertEquals, assertRejects, assertThrows } from "@std/assert";
import fc from "fast-check";
import { FactoryError } from "./errors.ts";
import {
  formatSubject,
  isStale,
  ledgerInstanceName,
  parseOwnSubject,
  parseSubject,
  sameSubject,
  type Subject,
  subjectKey,
} from "./subject.ts";

const word = (pattern: RegExp) => fc.stringMatching(pattern);

const anySubject: fc.Arbitrary<Subject> = fc.record({
  kind: word(/^[a-z][a-z0-9_]{0,8}$/),
  id: word(/^[A-Za-z0-9._/-]{1,12}$/),
  digest: word(/^[A-Za-z0-9.:_/-]{1,20}$/),
  round: fc.integer({ min: 1, max: 1_000_000 }),
});

/** Few enough values that equal and stale pairs are common. */
const closeSubject: fc.Arbitrary<Subject> = fc.record({
  kind: fc.constantFrom("plan", "commit"),
  id: fc.constantFrom("wi-1", "wi-2"),
  digest: fc.constantFrom("v1", "v2"),
  round: fc.integer({ min: 1, max: 2 }),
});

Deno.test("subject: parse and format are inverses", () => {
  fc.assert(fc.property(anySubject, (subject) => {
    assertEquals(parseSubject(formatSubject(subject)), subject);
  }));
});

Deno.test("subject: any text either is refused or formats back to itself", () => {
  const nearly = fc.array(
    fc.constantFrom("a", "1", "0", ":", "@", "#", " ", "-", "B"),
    { maxLength: 12 },
  ).map((parts) => parts.join(""));
  fc.assert(
    fc.property(nearly, (text) => {
      let subject: Subject;
      try {
        subject = parseSubject(text);
      } catch (error) {
        assertEquals((error as FactoryError).code, "subject_invalid");
        return;
      }
      assertEquals(formatSubject(subject), text);
    }),
    { numRuns: 5000 },
  );
});

Deno.test("subject: a digest may hold a colon", () => {
  assertEquals(parseSubject("request:pay-881@sha256:77ae#1"), {
    kind: "request",
    id: "pay-881",
    digest: "sha256:77ae",
    round: 1,
  });
});

Deno.test("subject: equality is an equivalence", () => {
  fc.assert(
    fc.property(closeSubject, closeSubject, closeSubject, (a, b, c) => {
      assertEquals(sameSubject(a, { ...a }), true);
      assertEquals(sameSubject(a, b), sameSubject(b, a));
      if (sameSubject(a, b) && sameSubject(b, c)) {
        assertEquals(sameSubject(a, c), true);
      }
    }),
    { numRuns: 1000 },
  );
});

Deno.test("subject: staleness is symmetric, irreflexive and about one thing", () => {
  fc.assert(
    fc.property(closeSubject, closeSubject, (a, b) => {
      assertEquals(isStale(a, a), false);
      assertEquals(isStale(a, b), isStale(b, a));
      const sameThing = a.kind === b.kind && a.id === b.id;
      assertEquals(isStale(a, b), sameThing && !sameSubject(a, b));
    }),
    { numRuns: 1000 },
  );
});

Deno.test("subject: malformed text and parts are refused", () => {
  for (
    const text of [
      "",
      "plan",
      "plan:wi-1",
      "plan:wi-1@v1",
      "plan:wi-1#1",
      "plan:wi-1@v1#0",
      "plan:wi-1@v1#01",
      "plan:wi-1@v1#1.5",
      "plan:wi-1@#1",
      "plan:@v1#1",
      "Plan:wi-1@v1#1",
      "plan:wi 1@v1#1",
      "plan:a:b@v1#1",
      "plan:a@b@v1#1",
      "plan:wi-1@v1#2#1",
      "plan:wi-1@v1#1\n",
    ]
  ) assertThrows(() => parseSubject(text), FactoryError, "Invalid subject");
  assertThrows(
    () => formatSubject({ kind: "plan", id: "a@b", digest: "v1", round: 1 }),
    FactoryError,
  );
});

Deno.test("subject: keys are data names that differ by digest and round", async () => {
  const base = { kind: "commit", id: "wi-1", digest: "a/b:c", round: 1 };
  const keys = await Promise.all([
    subjectKey(base),
    subjectKey({ ...base, digest: "a/b:d" }),
    subjectKey({ ...base, round: 2 }),
  ]);
  assertEquals(new Set(keys).size, 3);
  for (const key of keys) {
    assertEquals(/^commit-r\d-[0-9a-f]{16}$/.test(key), true);
  }
  await assertRejects(() => subjectKey({ ...base, id: "" }), FactoryError);
});

Deno.test("parseOwnSubject: refuses another item's subject", () => {
  const name = ledgerInstanceName("wi-1", "findings");
  assertEquals(name, "wi-1-findings");
  assertEquals(parseOwnSubject("plan:wi-1@v1#1", name, "findings").id, "wi-1");
  const error = assertThrows(
    () => parseOwnSubject("plan:wi-2@v1#1", name, "findings"),
    FactoryError,
  );
  assertEquals(error.code, "subject_other_item");
});
