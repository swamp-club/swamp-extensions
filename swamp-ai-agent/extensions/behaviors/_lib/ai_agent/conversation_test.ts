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

import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import {
  type Answer,
  AnswerSchema,
  conversationTo,
  newAnswerId,
  NoSuchAnswerError,
} from "./conversation.ts";

const answerOf = (over: Partial<Answer>): Answer => ({
  question: "Q",
  askedBy: "user:ann",
  askedAt: "2026-12-29T00:00:00.000Z",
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

const readFrom = (saved: Map<string, unknown>) => (name: string) =>
  Promise.resolve(saved.get(name) ?? null);

const refusalOf = async (work: Promise<unknown>) => {
  const error = await assertRejects(() => work, NoSuchAnswerError);
  return [error.name, error.message];
};

Deno.test("conversationTo: people see only their own turns, none is lost, and every refusal is the same", async () => {
  const REFUSAL = await refusalOf(
    conversationTo(newAnswerId(), "user:ann", readFrom(new Map())),
  );
  const people = ["user:ann", "user:bob", "ghost"];
  const step = fc.record({
    who: fc.constantFrom(...people),
    follows: fc.option(fc.nat()),
    expires: fc.option(fc.nat(), { freq: 5 }),
  });
  await fc.assert(
    fc.asyncProperty(
      fc.array(step, { minLength: 1, maxLength: 30 }),
      async (steps) => {
        const saved = new Map<string, unknown>();
        // what each person was told, kept apart from the code under test
        const told = new Map<
          string,
          { who: string; turns: string[]; cut: boolean }
        >();
        for (const [i, { who, follows, expires }] of steps.entries()) {
          const ids = [...told.keys()];
          if (expires !== null && ids.length > 0) {
            saved.delete(ids[expires % ids.length]);
          }
          const after = follows === null || ids.length === 0
            ? undefined
            : ids[follows % ids.length];
          let before: string[] = [];
          let cut = false;
          if (after !== undefined) {
            const { who: owner, turns, cut: was } = told.get(after)!;
            const work = conversationTo(after, who, readFrom(saved));
            if (owner !== who || !saved.has(after)) {
              assertEquals(await refusalOf(work), REFUSAL);
              continue;
            }
            const { turns: used, omitted } = await work;
            before = used.map(({ question }) => question);
            assertEquals(
              used.map(({ askedAt }) => askedAt),
              before.map((question) => question.replace("Q", "T")),
            );
            // it always says so when there was more
            cut = was || before.length < turns.length;
            assertEquals(
              omitted,
              !cut ? undefined : before.length === 20 ? "too_long" : "expired",
            );
            // an expired turn hides the ones before it, and nothing else
            assertEquals(before, turns.slice(turns.length - before.length));
          }
          const id = newAnswerId();
          saved.set(
            id,
            answerOf({
              question: `Q${i}`,
              askedBy: who,
              askedAt: `T${i}`,
              ...(after === undefined ? {} : { after }),
            }),
          );
          told.set(id, { who, turns: [...before, `Q${i}`], cut });
          assertEquals(
            (await conversationTo(id, who, readFrom(saved))).turns.map((t) =>
              t.question
            ),
            [...before, `Q${i}`].slice(-20),
          );
        }
      },
    ),
    { numRuns: 200, seed: 6545 },
  );
});

Deno.test("conversationTo: an answer that the first version saved can still be followed", async () => {
  const id = newAnswerId();
  const first = {
    question: "Q",
    askedBy: "user:ann",
    askedAt: "2026-12-29T09:00:00.000Z",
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
  };
  const { turns } = await conversationTo(
    id,
    "user:ann",
    readFrom(new Map([[id, first]])),
  );
  assertEquals(turns, [{
    askedAt: "2026-12-29T09:00:00.000Z",
    question: "Q",
    answer: "A",
  }]);
});

Deno.test("conversationTo: never reads a name that is not an answer's, and says no more of it", async () => {
  const read: string[] = [];
  const REFUSAL = await refusalOf(
    conversationTo(newAnswerId(), "user:ann", readFrom(new Map())),
  );
  for (
    const id of [
      "price",
      "",
      "answer-",
      "../x",
      `${newAnswerId()}/..`,
      "answer-1",
    ]
  ) {
    assertEquals(
      await refusalOf(conversationTo(id, "user:ann", (name) => {
        read.push(name);
        return Promise.resolve(answerOf({}));
      })),
      REFUSAL,
      id,
    );
  }
  assertEquals(read, []);
  const id = newAnswerId();
  for (
    const other of [
      { odd: true },
      answerOf({ askedBy: "user:bob" }),
      // or it would tell that someone's question failed
      answerOf({ askedBy: "user:bob", status: "failed", answer: undefined }),
    ]
  ) {
    assertEquals(
      await refusalOf(
        conversationTo(id, "user:ann", readFrom(new Map([[id, other]]))),
      ),
      REFUSAL,
    );
  }
});

Deno.test("conversationTo: your own question without an answer says so", async () => {
  const id = newAnswerId();
  const saved = new Map([[
    id,
    answerOf({ status: "limit", answer: undefined, reason: "R" }),
  ]]);
  await assertRejects(
    () => conversationTo(id, "user:ann", readFrom(saved)),
    Error,
    "got no answer",
  );
});

Deno.test("conversationTo: a record that follows itself ends, and a long talk is cut at its start", async () => {
  const id = newAnswerId();
  const loop = new Map([[id, answerOf({ after: id })]]);
  assertEquals(
    (await conversationTo(id, "user:ann", readFrom(loop))).turns.length,
    1,
  );
  const [first, last] = [newAnswerId(), newAnswerId()];
  const long = new Map([
    [first, answerOf({ answer: "x".repeat(40_000) })],
    [last, answerOf({ answer: "y".repeat(40_000), after: first })],
  ]);
  const { turns, omitted } = await conversationTo(
    last,
    "user:ann",
    readFrom(long),
  );
  assertEquals([turns.map(({ answer }) => answer[0]), omitted], [
    ["y"],
    "too_long",
  ]);
});

Deno.test("AnswerSchema: steps of a form this version doesn't know hide no answer", () => {
  const known = [{ kind: "dream", at: 1, ms: 2 }];
  const read = (steps: unknown) =>
    AnswerSchema.parse({ ...answerOf({}), steps }).steps;
  assertEquals(read(known), known);
  assertEquals(read([{ kind: "model", at: "later" }]), undefined);
  assertEquals(read("none"), undefined);
  // one from before there were any
  assertEquals(AnswerSchema.parse(answerOf({})).steps, undefined);
});
