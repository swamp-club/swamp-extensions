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
import { assertEquals } from "jsr:@std/assert@1.0.19";
import { storedAnswer } from "../../../../testing/repeat_answers.ts";
import { type Answer, newAnswerId } from "./conversation.ts";
import type { StoredRecord } from "./own_answers.ts";
import { repeatOf } from "./repeats.ts";

const IDS = Array.from({ length: 6 }, () => newAnswerId());
const TOOLS = [{ name: "look" }, { name: "list" }];
const look = (args: Record<string, unknown>, ok = true, tool = "look") => ({
  tool,
  arguments: args,
  ok,
});
const find = (
  records: readonly StoredRecord[],
  askedBy = "user:ann",
  id = IDS[0],
) => repeatOf(id, records, askedBy, TOOLS);
/** the same question on three hosts, with the last one changed */
const three = (over: Partial<Answer> = {}, hoursAgo = 2) => [
  storedAnswer(IDS[0]),
  storedAnswer(IDS[1], {}, 1),
  storedAnswer(IDS[2], over, hoursAgo),
];

Deno.test("repeatOf: the same calls in three conversations are a repeat", () => {
  const found = find(three())!;
  assertEquals(found.asked.id, IDS[0]);
  assertEquals(found.alike.map(({ id }) => id), IDS.slice(0, 3));
  assertEquals(found.checked.map(({ id }) => id), IDS.slice(0, 3));
});

Deno.test("repeatOf: two conversations are not enough", () => {
  assertEquals(find(three().slice(0, 2)), undefined);
});

Deno.test("repeatOf: what doesn't count as another conversation", () => {
  const cases: Record<string, Partial<Answer>> = {
    "someone else's": { askedBy: "user:bob" },
    "a follow-up": { after: IDS[0] },
    "a failed question": { status: "failed", answer: undefined },
    "a failed call": { toolCalls: [look({ host: "c" }, false)] },
    "another tool": { toolCalls: [look({ host: "c" }, true, "list")] },
    "other argument names": { toolCalls: [look({ host: "c", depth: 1 })] },
    "one call more": {
      toolCalls: [look({ host: "c" }), look({ host: "d" })],
    },
    "no call": { toolCalls: [] },
  };
  for (const [name, over] of Object.entries(cases)) {
    assertEquals(find(three(over)), undefined, name);
  }
  assertEquals(find(three({}, 31 * 24)), undefined, "over 30 days ago");
});

Deno.test("repeatOf: only for a person, a first question and tools the agent has", () => {
  const service = [0, 1, 2].map((i) =>
    storedAnswer(IDS[i], { askedBy: "service:nightly" }, i)
  );
  assertEquals(find(service, "service:nightly"), undefined);
  assertEquals(find(three(), "user:ann", IDS[5]), undefined);
  assertEquals(find(three(), "user:ann", "nonsense"), undefined);
  assertEquals(repeatOf(IDS[0], three(), "user:ann", []), undefined);
});

Deno.test("repeatOf: the order of argument names doesn't matter", () => {
  const records = [
    { host: "a", depth: 1 },
    { depth: 2, host: "b" },
    { host: "c", depth: 3 },
  ].map((args, i) => storedAnswer(IDS[i], { toolCalls: [look(args)] }, i));
  assertEquals(find(records)?.alike.length, 3);
});

Deno.test("repeatOf: checks against other arguments before newer answers", () => {
  const records = ["a", "a", "a", "a", "b"].map((host, i) =>
    storedAnswer(IDS[i], { toolCalls: [look({ host })] }, i)
  );
  const found = find(records)!;
  assertEquals(found.alike.length, 5);
  assertEquals(found.checked.map(({ id }) => id), [IDS[0], IDS[4], IDS[1]]);
});

Deno.test("repeatOf: an answer as data is compared as its data", () => {
  const records = three().map(({ name, attributes }) => ({
    name,
    attributes: { ...attributes as Answer, output: { host: name } },
  }));
  assertEquals(find(records)?.asked.answer, JSON.stringify({ host: IDS[0] }));
});
