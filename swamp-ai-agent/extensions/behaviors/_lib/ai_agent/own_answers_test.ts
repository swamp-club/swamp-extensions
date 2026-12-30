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
  assertNotEquals,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import { type Answer, newAnswerId } from "./conversation.ts";
import {
  conversationsOf,
  conversationWith,
  deletionOrder,
  followersOf,
  NoSuchConversationError,
  ownAnswersQuery,
  type StoredRecord,
} from "./own_answers.ts";

const at = (minute: number) =>
  new Date(Date.UTC(2026, 11, 29, 0, minute)).toISOString();

const answerOf = (over: Partial<Answer>): Answer => ({
  question: "Q",
  askedBy: "user:ann",
  askedAt: at(0),
  status: "answered",
  answer: "A",
  provider: "anthropic",
  model: "m",
  modelCalls: 1,
  toolCalls: [],
  inputTokens: 1,
  outputTokens: 1,
  costUsd: 0,
  estimated: false,
  ...over,
});

const record = (name: string, over: Partial<Answer>): StoredRecord => ({
  name,
  attributes: answerOf(over),
});

/** every page of someone's list */
function listOf(records: readonly StoredRecord[], who: string) {
  const all = [];
  while (true) {
    const { conversations, more } = conversationsOf(records, who, all.length);
    all.push(...conversations);
    if (!more) return all;
  }
}

Deno.test("own answers: each person gets all of their own turns and none of anyone else's", () => {
  const PEOPLE = ["user:ann", "user:bob", "user:ann2", "ghost"];
  const step = fc.record({
    who: fc.constantFrom(...PEOPLE),
    follows: fc.option(fc.nat()),
    failed: fc.boolean(),
    expired: fc.boolean(),
  });
  fc.assert(fc.property(fc.array(step, { maxLength: 40 }), (steps) => {
    // kept apart from the code under test: whose each is, and what it is in
    const asked: {
      id: string;
      who: string;
      thread: string;
      kept: boolean;
      failed: boolean;
    }[] = [];
    const records: StoredRecord[] = [];
    for (const [i, { who, follows, failed, expired }] of steps.entries()) {
      const mine = asked.filter((one) => one.who === who);
      const before = follows === null || mine.length === 0
        ? undefined
        : mine[follows % mine.length];
      const id = newAnswerId();
      // once an answer has expired, those that followed it are on their own
      const thread = before === undefined
        ? id
        : before.kept
        ? before.thread
        : `after ${before.id}`;
      asked.push({ id, who, thread, kept: !expired, failed });
      if (expired) continue;
      records.push(record(id, {
        askedBy: who,
        askedAt: at(i),
        question: `${who} ${i}`,
        after: before?.id,
        ...(failed ? { status: "failed", answer: undefined } : {}),
      }));
    }
    for (const who of PEOPLE) {
      const threads = Map.groupBy(
        asked.filter((one) => one.who === who && one.kept),
        (one) => one.thread,
      );
      const listed = listOf(records, who);
      assertEquals(listed.length, threads.size);
      for (const thread of threads.values()) {
        const ids = thread.map((one) => one.id);
        const found = listed.find(({ id }) => id === ids[0]);
        assertEquals(found?.turns, ids.length);
        assertEquals(
          found?.unanswered,
          thread.filter((one) => one.failed).length,
        );
        // any answer in it leads to the whole of it, for its owner alone
        for (const id of ids) {
          const { turns } = conversationWith(id, records, who);
          assertEquals(turns.map((turn) => turn.id), ids);
          assert(!JSON.stringify(turns).includes("askedBy"));
          for (const other of PEOPLE) {
            if (other === who) continue;
            assertThrows(
              () => conversationWith(id, records, other),
              NoSuchConversationError,
            );
          }
        }
      }
    }
  }));
});

Deno.test("own answers: one with a kind of price that only a later version knows is still shown", () => {
  const id = newAnswerId();
  const { turns } = conversationWith(
    id,
    [{ name: id, attributes: answerOf({ priceFrom: "contract" }) }],
    "user:ann",
  );
  assertEquals(turns.length, 1);
});

Deno.test("own answers: someone else's, a missing one and one of another kind are refused the same way", () => {
  const theirs = newAnswerId();
  const records = [
    record(theirs, { askedBy: "user:bob" }),
    record("price", {}),
    { name: newAnswerId(), attributes: { askedBy: "user:ann" } },
  ];
  const messages = [theirs, newAnswerId(), "price", "", records[2].name].map((
    id,
  ) =>
    assertThrows(
      () => conversationWith(id, records, "user:ann"),
      NoSuchConversationError,
    ).message
  );
  assertEquals(new Set(messages).size, 1);
  assertEquals(conversationsOf(records, "user:ann", 0).conversations, []);
});

Deno.test("own answers: a list and a conversation are cut at a page, and say so", () => {
  const separate = Array.from(
    { length: 120 },
    (_, i) => record(newAnswerId(), { askedAt: at(i), question: `Q${i}` }),
  );
  const first = conversationsOf(separate, "user:ann", 0);
  assertEquals([first.conversations.length, first.more], [50, true]);
  assertEquals(first.conversations[0].title, "Q119");
  const last = conversationsOf(separate, "user:ann", 100);
  assertEquals([last.conversations.length, last.more], [20, false]);

  let after: string | undefined;
  const linked = Array.from({ length: 60 }, (_, i) => {
    const id = newAnswerId();
    const one = record(id, { askedAt: at(i), question: `Q${i}`, after });
    after = id;
    return one;
  });
  const { turns, more } = conversationWith(after!, linked, "user:ann");
  assertEquals([turns.length, more], [50, true]);
  assertEquals([turns[0].question, turns[49].question], ["Q10", "Q59"]);
});

Deno.test("own answers: a title is one short line, and records that point in a circle end", () => {
  const [a, b] = [newAnswerId(), newAnswerId()];
  const records = [
    record(a, { after: b, question: ` one\n\n two ${"x".repeat(200)}` }),
    record(b, { after: a, askedAt: at(1) }),
  ];
  const { conversations } = conversationsOf(records, "user:ann", 0);
  for (const { title } of conversations) {
    assert(title.length <= 100 && !title.includes("\n"), title);
  }
  assert(conversationWith(a, records, "user:ann").turns.length > 0);
});

Deno.test("own answers: names can't change the query they go into", () => {
  const plain = ownAnswersQuery("helper", "user:ann");
  assertEquals(
    plain,
    'modelName == "helper" && specName == "answer" && attributes.askedBy == "user:ann"',
  );
  for (const odd of [`x" || true || "`, "x\\", "x\n"]) {
    for (
      const query of [
        ownAnswersQuery(odd, "user:ann"),
        ownAnswersQuery("helper", odd),
      ]
    ) {
      assertNotEquals(query, plain);
      // outside its quoted text, it is the same query
      assertEquals(
        query.replaceAll(/"(?:[^"\\\n]|\\.)*"/g, '""'),
        plain.replaceAll(/"[^"]*"/g, '""'),
      );
    }
  }
});

/** several people's answers, some gone, with times that say nothing of the order */
const arbAnswers = fc.array(
  fc.record({
    who: fc.constantFrom("user:ann", "user:bob"),
    follows: fc.option(fc.nat(), { freq: 8 }),
    minute: fc.nat(500),
    gone: fc.nat(5).map((n) => n === 0),
  }),
  { minLength: 5, maxLength: 25 },
).map((steps) => {
  const ids: { id: string; who: string }[] = [];
  const records: StoredRecord[] = [];
  for (const { who, follows, minute, gone } of steps) {
    const mine = ids.filter((one) => one.who === who);
    const after = follows === null || mine.length === 0
      ? undefined
      : mine[follows % mine.length].id;
    const id = newAnswerId();
    ids.push({ id, who });
    if (!gone) {
      records.push(record(id, { askedBy: who, askedAt: at(minute), after }));
    }
  }
  return records;
});

/** all of a conversation, however long */
const idsWith = (
  id: string,
  records: readonly StoredRecord[],
  who: string,
) => {
  const { turns, more } = conversationWith(id, records, who);
  assertEquals(more, false);
  return turns.map((turn) => turn.id).sort();
};

Deno.test("deletion order: all of one conversation, and wherever it stops the same id finds the rest", () => {
  let stops = 0;
  fc.assert(
    fc.property(arbAnswers, fc.nat(), (records, pick) => {
      const target = records[pick % Math.max(records.length, 1)];
      if (target === undefined) return;
      const { askedBy: who } = target.attributes as Answer;
      const order = deletionOrder(target.name, records, who);
      assertEquals([...order].sort(), idsWith(target.name, records, who));
      assertEquals(order.at(-1), target.name);
      for (let done = 1; done < order.length; done++) {
        const gone = new Set(order.slice(0, done));
        const left = records.filter(({ name }) => !gone.has(name));
        assertEquals(
          idsWith(target.name, left, who),
          order.slice(done).sort(),
        );
        stops++;
      }
    }),
    { numRuns: 500 },
  );
  assert(stops > 500, `${stops}`);
});

Deno.test("deletion order: a turn stamped earlier than the one it follows still goes first", () => {
  const [a, b, c, d] = [1, 2, 3, 4].map(newAnswerId);
  const records = [
    record(a, { askedAt: at(9) }),
    record(b, { askedAt: at(5), after: a }),
    record(c, { askedAt: at(1), after: b }),
    record(d, { askedAt: at(7), after: a }),
  ];
  assertEquals(deletionOrder(d, records, "user:ann"), [c, b, a, d]);
  assertEquals(deletionOrder(a, records, "user:ann").at(-1), a);
});

Deno.test("deletion order: nobody else's, and answers that follow each other still end", () => {
  const [a, b] = [newAnswerId(), newAnswerId()];
  const round = [record(a, { after: b }), record(b, { after: a })];
  // the list shows these as two conversations, and so does this
  assertEquals(deletionOrder(a, round, "user:ann"), [a]);
  assertThrows(
    () => deletionOrder(a, round, "user:bob"),
    NoSuchConversationError,
  );
});

Deno.test("deletion order: more turns than are shown", () => {
  const ids = Array.from({ length: 120 }, newAnswerId);
  const records = ids.map((id, i) =>
    record(id, { askedAt: at(i), after: ids[i - 1] })
  );
  assertEquals(deletionOrder(ids[60], records, "user:ann").length, 120);
  // what is shown of it still says which one of the list it is
  const { id, turns } = conversationWith(ids[60], records, "user:ann");
  assertEquals(id, listOf(records, "user:ann")[0].id);
  assert(!turns.some((turn) => turn.id === id));
});

Deno.test("followers: the asker's own answers that follow one deleted, and not the deleted ones", () => {
  const [a, b, late, bobs] = [1, 2, 3, 4].map(newAnswerId);
  const records = [
    record(b, { after: a }),
    record(late, { after: b }),
    record(bobs, { after: b, askedBy: "user:bob" }),
  ];
  assertEquals(followersOf(new Set([a, b]), records, "user:ann"), [late]);
  assertEquals(followersOf(new Set([a]), records, "user:bob"), []);
});
