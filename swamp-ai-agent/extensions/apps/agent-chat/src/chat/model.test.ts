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
  factsOf,
  keepsHere,
  keptFor,
  mayRepeat,
  offerIn,
  parsePath,
  pathFor,
  pricedBy,
  savedAs,
  type Sent,
  sentIn,
  summaryOf,
  textOf,
  titleOf,
  tookFor,
  toolsSoFar,
  turnFrom,
  turnsIn,
  unkeptTurn,
} from "./model.ts";
import examples from "./sent_examples.json" with { type: "json" };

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
      reads: { queries: [{ name: "low", description: "Low disks" }] },
      inputSchema: { type: "object" },
    });
    expect(summary).toEqual({
      offersWorkflows: true,
      model: "anthropic · m",
      instructions: "Help.",
      tools: [
        { name: "look", target: "web.look_up" },
        { name: "low", description: "Low disks" },
      ],
      inputSchema: { type: "object" },
      structured: false,
      keepAnswersFor: "30d",
    });
    expect(JSON.stringify(summary)).not.toContain("KEY-SETTING");
    expect(summaryOf(null).tools).toEqual([]);
    expect(summaryOf({ outputSchema: {} }).structured).toBe(true);
  });

  test("how long answers are kept, in words", () => {
    expect(
      ["30d", "1y", "12h", "1m", "infinite", "ephemeral", "job", "workflow"]
        .map((keep) => [keptFor(keep), keepsHere(keep)]),
    ).toEqual([
      ["kept for 30 days", true],
      ["kept for 1 year", true],
      ["kept for 12 hours", true],
      ["kept for 1 minute", true],
      ["kept for good", true],
      ["not kept", false],
      ["kept only when a workflow asks", false],
      ["kept only when a workflow asks", false],
    ]);
  });

  test("a failure with no record is shown only when the question ran", () => {
    const ran = "The question reached its limit. It cost $0.0018";
    const turn = unkeptTurn({ question: "Q", input: { a: 1 } }, ran);
    expect(turn?.reason).toBe(ran);
    expect(sentIn(turn!.question)).toEqual({ question: "Q", input: { a: 1 } });
    for (
      const other of [
        "Rate-limited by server",
        "It cost $0.0018",
        "Tool said: x. It cost $5 to build",
      ]
    ) expect(unkeptTurn({ question: "Q" }, other)).toBeUndefined();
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
    const other = { ...one, unanswered: 1 };
    expect(conversationsIn(
      wrote("conversations", {
        conversations: [one, {}, 3, other],
        more: true,
      }),
      // one from before it was counted shows no badge
    )).toEqual({
      conversations: [{ ...one, unanswered: 0 }, other],
      more: true,
    });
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

  test("an offer, or none when the agent has none", () => {
    const command = "swamp workflow create <name> --from a.draft";
    const offer = { offered: true, times: 3, command, costUsd: 0 };
    expect(offerIn(wrote("offer", offer))).toBe(command);
    expect(offerIn(wrote("offer", { ...offer, offered: false })))
      .toBeUndefined();
    expect(offerIn({ dataArtifacts: [] })).toBeUndefined();
    const { turns } = turnsIn(
      wrote("conversation", { turns: [{ id: ID, ...TURN, offer: command }] }),
    );
    expect(turns[0].offer).toBe(command);
  });

  test("an offer is asked for only when an answer came from its tools", () => {
    const turn = (over: object) => turnFrom(ID, { ...TURN, ...over })!;
    expect(mayRepeat(turn({}))).toBe(true);
    for (
      const over of [
        { status: "limit" },
        { toolCalls: [] },
        { toolCalls: [...TURN.toolCalls, { tool: "look", ok: false }] },
      ]
    ) expect(mayRepeat(turn(over))).toBe(false);
    expect(summaryOf({}).offersWorkflows).toBe(true);
    expect(summaryOf({ offerWorkflows: false }).offersWorkflows).toBe(false);
    expect(summaryOf({ keepAnswersFor: "job" }).offersWorkflows).toBe(false);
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

  test("a question and its input, as the agent saves, reads and titles them", () => {
    for (const { saved, title, ...sent } of examples) {
      expect(textOf(sent as Sent)).toBe(saved);
      expect(sentIn(saved)).toEqual(sent as Sent);
      expect(titleOf(saved)).toBe(title);
    }
  });

  test("an answer's time, model calls and cost; no time where none was saved", () => {
    const turn = turnFrom(ID, TURN)!;
    expect(factsOf(turn)).toBe("2 model calls · $0.0018");
    expect(factsOf({ ...turn, modelCalls: 1, seconds: 2.3 })).toBe(
      "2.3 s · 1 model call · $0.0018",
    );
    expect([0, 59.9, 60, 125.4].map(tookFor)).toEqual([
      "0 s",
      "59.9 s",
      "1 min 0 s",
      "2 min 5 s",
    ]);
  });

  test("a cost that is only a bound says so", () => {
    const turn = turnFrom(ID, TURN)!;
    expect(costOf(turn)).toBe("$0.0018");
    expect(costOf({ ...turn, estimated: true })).toBe("at most $0.0018");
  });

  test("a cost says which price it is from, and who answered", () => {
    const from = (priceFrom?: unknown) =>
      pricedBy(turnFrom(ID, { ...TURN, priceFrom })!);
    // an answer from before it was saved, and a value from a later version
    for (const old of [undefined, 7, "list", "something"]) {
      expect(from(old)).toBe("at the public list price");
    }
    expect(from("setting")).toBe("at the price set for this agent");
    expect(from("both")).toContain("the higher of");
    expect(from("free")).toContain("set as free");
    expect(turnFrom(ID, { ...TURN, servedBy: "a.example (x)" })!.servedBy)
      .toBe("a.example (x)");
  });
});
