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

import { describe, expect, test } from "bun:test";
import {
  agentsFrom,
  askedIn,
  conversationsIn,
  costOf,
  keptFor,
  parsePath,
  pathFor,
  savedAs,
  sentIn,
  summaryOf,
  toolsSoFar,
  turnFrom,
  turnsIn,
} from "./model.ts";

const ID = "answer-0c5d6b1b-90e5-490f-bf84-a7a8bbc89fb5";
const TURN = {
  question: "Is it up?",
  askedAt: "2026-12-29T10:00:00.000Z",
  status: "answered",
  answer: "Yes.",
  model: "claude-test-1",
  modelCalls: 2,
  toolCalls: [{ tool: "look", arguments: { host: "a" }, ok: true }],
  inputTokens: 500,
  outputTokens: 20,
  costUsd: 0.0018,
  estimated: false,
};
const wrote = (specName: string, attributes: unknown, name = specName) => ({
  dataArtifacts: [
    { name: "price", attributes: {}, tags: { specName: "price" } },
    { name, attributes, tags: { specName } },
  ],
});

describe("where the app is", () => {
  test("a path leads back to the same place, whatever the agent is called", () => {
    for (
      const route of [
        {},
        { agent: "helper" },
        { agent: "a/b c%2F", conversation: ID },
      ]
    ) expect(parsePath(pathFor(route))).toEqual(route);
    expect(parsePath("/%E0%A4%A")).toEqual({ agent: "%E0%A4%A" });
  });
});

describe("agents", () => {
  test("only this extension's, by name", () => {
    expect(agentsFrom([
      { name: "zeta", type: "@swamp/swamp-ai-agent" },
      { name: "shell", type: "command/shell" },
      { name: "alpha", type: "@swamp/swamp-ai-agent", description: "ops" },
    ])).toEqual([{ name: "alpha", description: "ops" }, { name: "zeta" }]);
  });

  test("a summary leaves the key's setting out", () => {
    const summary = summaryOf({
      model: { provider: "anthropic", id: "m", apiKey: "KEY-SETTING" },
      instructions: "Help.",
      tools: [
        { name: "look", behavior: "web", method: "look_up" },
        { nothing: 1 },
      ],
      inputSchema: { type: "object" },
    });
    expect(summary).toEqual({
      model: "anthropic · m",
      instructions: "Help.",
      tools: [{ name: "look", target: "web.look_up" }],
      inputSchema: { type: "object" },
      keepAnswersFor: "30d",
    });
    expect(JSON.stringify(summary)).not.toContain("KEY-SETTING");
    expect(summaryOf(null).tools).toEqual([]);
  });

  test("how long answers are kept, in words", () => {
    expect(["30d", "1y", "12h", "infinite"].map(keptFor)).toEqual([
      "for 30 days",
      "for 1 year",
      "for 12 hours",
      "for good",
    ]);
  });
});

describe("what a run wrote", () => {
  test("the answer of an ask, with its id", () => {
    expect(askedIn(wrote("answer", TURN, ID))).toMatchObject({
      id: ID,
      answer: "Yes.",
      toolCalls: [{ tool: "look", ok: true }],
    });
    expect(askedIn({ dataArtifacts: [] })).toBeUndefined();
  });

  test("a list and a conversation, without what can't be read", () => {
    const one = { id: ID, title: "Up?", updatedAt: "x", turns: 2 };
    expect(conversationsIn(
      wrote("conversations", { conversations: [one, {}, 3], more: true }),
    )).toEqual({ conversations: [one], more: true });
    const { turns, more, root } = turnsIn(
      wrote("conversation", {
        id: "answer-first",
        turns: [{ id: ID, ...TURN }, { id: 1 }],
      }),
    );
    expect([turns.map(({ id }) => id), more]).toEqual([[ID], false]);
    expect(root).toBe("answer-first");
    expect(turnsIn({ dataArtifacts: [] })).toEqual({ turns: [], more: false });
  });

  test("a status it doesn't know is not shown as an answer", () => {
    expect(turnFrom(ID, { ...TURN, status: "new" })?.status).toBe("failed");
  });

  test("the record of a question that failed, from its error", () => {
    expect(savedAs(`It used its limit. It is saved as ${ID}`)).toBe(ID);
    expect(savedAs(`Nothing here about ${ID}`)).toBeUndefined();
  });
});

describe("what is shown", () => {
  test("the tools called so far, from the log", () => {
    expect(toolsSoFar(["Question: x", "Tool: look", "12:00 INF Tool: a-b"]))
      .toEqual(["look", "a-b"]);
  });

  test("the input apart from the question, and only when there is one", () => {
    expect(sentIn('Up?\n\nInput:\n{"host":"a"}'))
      .toEqual({ text: "Up?", input: { host: "a" } });
    for (const typed of ["Up?", "Why?\n\nInput:\nnone", "A\n\nInput:\n[1]"]) {
      expect(sentIn(typed)).toEqual({ text: typed });
    }
  });

  test("a cost that is only a bound says so", () => {
    const turn = turnFrom(ID, TURN)!;
    expect(costOf(turn)).toBe("$0.0018");
    expect(costOf({ ...turn, estimated: true })).toBe("at most $0.0018");
  });
});
