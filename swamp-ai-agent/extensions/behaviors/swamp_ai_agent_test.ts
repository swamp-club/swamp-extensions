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
  assertMatch,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { fakeCaller, LOOK_UP } from "../../testing/fake_caller.ts";
import { realCel } from "../../testing/real_cel.ts";
import type { CeilingEntry } from "./_lib/ai_agent/caller.ts";
import { SettingsSchema } from "./_lib/ai_agent/config.ts";
import {
  type EvalReport,
  EvalReportSchema,
  newReportId,
} from "./_lib/ai_agent/eval_reports.ts";
import { AnswerSchema, newAnswerId } from "./_lib/ai_agent/conversation.ts";
import { fakeRedactor } from "../../testing/fake_redactor.ts";
import { traceNameOf, TraceSchema } from "./_lib/ai_agent/trace.ts";
import { ownAnswersQuery } from "./_lib/ai_agent/own_answers.ts";
import {
  type AskContext,
  behavior,
  type DeleteContext,
  type EvalMethodContext,
  type OwnContext,
} from "./swamp_ai_agent.ts";

const KEY = "made-up-key-Zq7";
const LIST = {
  data: [{
    id: "anthropic/claude-test-1",
    type: "language",
    tags: ["tool-use"],
    max_tokens: 8000,
    pricing: { input: "0.000003", output: "0.000015" },
  }, {
    // one that thinks to a budget, with too little output for it here
    id: "anthropic/claude-haiku-4.5",
    type: "language",
    tags: ["tool-use"],
    max_tokens: 1500,
    pricing: { input: "0.000001", output: "0.000005" },
  }],
};

type Content = Record<string, unknown>[];
const says = (text: string): Content => [{ type: "text", text }];
const uses = (input: unknown, name = "look"): Content => [
  { type: "tool_use", id: "t1", name, input },
];

/** a reply can depend on what was asked, for questions asked side by side */
type Reply = Content | ((asked: string) => Response | Promise<Response>);
const replyWith = (content: Content) =>
  Response.json({
    type: "message",
    id: "msg",
    role: "assistant",
    model: "claude-test-1",
    content,
    stop_reason: content[0].type === "tool_use" ? "tool_use" : "end_turn",
    usage: { input_tokens: 100, output_tokens: 10, inference_geo: "global" },
  });

interface Seen {
  readonly headers: Headers;
  readonly text: string;
}

/** one agent, a local price list and a provider that follows a script */
async function withAgent(
  over: Record<string, unknown>,
  caller: ReturnType<typeof fakeCaller>,
  use: (agent: {
    ask(
      args: Record<string, unknown>,
      as?: Partial<AskContext>,
    ): Promise<unknown>;
    evaluate(
      args?: Record<string, unknown>,
      as?: Partial<EvalMethodContext>,
    ): Promise<unknown>;
    /** one of the methods that take an answer's id; gives what it saved */
    withId(
      method: "offer_workflow" | "draft" | "conversation",
      id: string,
      as?: Partial<AskContext>,
    ): Promise<Record<string, unknown>>;
    script(...replies: Reply[]): void;
    /** only what the model was asked, not the free counts */
    asked: Seen[];
    saved: Map<string, Record<string, unknown>>;
    /** swamp's own notes on each record */
    times: Map<string, { lifetime?: string; createdAt: string }>;
    queries: string[];
    logged: string[];
    ceilings: (readonly CeilingEntry[])[];
  }) => Promise<void>,
): Promise<void> {
  const asked: Seen[] = [];
  const logged: string[] = [];
  const saved = new Map<string, Record<string, unknown>>();
  const times = new Map<string, { lifetime?: string; createdAt: string }>();
  const queries: string[] = [];
  const ceilings: (readonly CeilingEntry[])[] = [];
  let replies: Reply[] = [];
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (request) => {
      const { pathname } = new URL(request.url);
      if (pathname === "/list") return Response.json(LIST);
      if (pathname.endsWith("/count_tokens")) {
        return Response.json({ input_tokens: 100 });
      }
      const text = await request.text();
      asked.push({ headers: request.headers, text });
      const reply = replies.length > 1 ? replies.shift()! : replies[0];
      return typeof reply === "function" ? await reply(text) : replyWith(reply);
    },
  );
  const at = `http://127.0.0.1:${server.addr.port}`;
  const log = (message: string, values: Record<string, unknown>) => {
    logged.push(
      message.replaceAll(/\{(\w+)\}/g, (_, name) => String(values[name])),
    );
  };
  const context: EvalMethodContext = {
    definition: { name: "helper" },
    modelType: "@swamp/swamp-ai-agent",
    definitionRepository: {
      findByName: (type, name) => {
        assertEquals([type, name], ["@swamp/swamp-ai-agent", "helper"]);
        return Promise.resolve({ globalArguments: over });
      },
    },
    globalArgs: SettingsSchema.parse({
      instructions: "INSTRUCTIONS",
      ...over,
      model: {
        provider: "anthropic",
        id: "claude-test-1",
        apiKey: KEY,
        baseURL: `${at}/v1`,
        priceList: `${at}/list`,
        ...over.model as Record<string, unknown> | undefined,
      },
    }),
    signal: new AbortController().signal,
    initiatedBy: "user:ann",
    logger: { info: log, warn: log },
    createCelEnvironment: () => ({ parse: () => {}, evaluate: () => true }),
    asCaller: ({ ceiling }) => {
      ceilings.push(ceiling);
      return Promise.resolve(caller.me);
    },
    readResource: (name) => Promise.resolve(saved.get(name) ?? null),
    // another agent has answers of the same names, all of them past their time
    queryData: (predicate) => {
      queries.push(predicate);
      const all = [...times].flatMap(([name, timed]) => [
        {
          name,
          ...timed,
          modelName: "helper",
          attributes: saved.get(name),
        },
        { name, lifetime: "1m", createdAt: LONG_AGO, modelName: "other" },
      ]).filter(({ name }) =>
        predicate.includes(`specName == "${name.split("-")[0]}"`)
      );
      const of = /modelName == "([^"]+)"/.exec(predicate)?.[1];
      return Promise.resolve(
        all.filter(({ modelName }) => of === undefined || of === modelName),
      );
    },
    deleteResource: (name) => {
      saved.delete(name);
      times.delete(name);
      return Promise.resolve();
    },
    writeResource: (spec, name, data, overrides) => {
      const { schema } = behavior
        .resources[spec as "answer" | "price" | "evalReport" | "trace"] as {
          schema: { parse(data: unknown): unknown };
        };
      times.set(name, {
        lifetime: overrides?.lifetime,
        createdAt: new Date().toISOString(),
      });
      saved.set(name, schema.parse(data) as Record<string, unknown>);
      return Promise.resolve({ name, metadata: { ...overrides } });
    },
  };
  try {
    await use({
      ask: (args, as = {}) =>
        Promise.resolve().then(() =>
          behavior.methods.ask.execute(
            // swamp passes the settings in with the arguments
            behavior.methods.ask.arguments.parse({
              ...context.globalArgs,
              ...args,
            }),
            { ...context, ...as },
          )
        ),
      evaluate: (args = {}, as = {}) =>
        Promise.resolve().then(() =>
          behavior.methods.eval.execute(
            behavior.methods.eval.arguments.parse({
              ...context.globalArgs,
              ...args,
            }),
            { ...context, createCelEnvironment: realCel, ...as },
          )
        ),
      withId: async (method, id, as = {}) => {
        const { execute } = behavior.methods[method] as {
          execute(args: { id: string }, context: AskContext): Promise<unknown>;
        };
        await execute({ id }, { ...context, ...as });
        return saved.get(
          {
            offer_workflow: "offer",
            draft: "workflowDraft",
            conversation: "conversation",
          }[method],
        )!;
      },
      script: (...next) => {
        replies = next;
      },
      asked,
      saved,
      times,
      queries,
      logged,
      ceilings,
    });
  } finally {
    await server.shutdown();
  }
}

const LOOK = {
  tools: [{ name: "look", behavior: "web", method: "look_up" }],
};
const web = (over: Parameters<typeof fakeCaller>[1] = {}) =>
  fakeCaller({ "web.look_up": LOOK_UP }, over);
const answers = (saved: Map<string, Record<string, unknown>>) =>
  [...saved].filter(([name]) => name.startsWith("answer-")).map((
    [id, data],
  ) => ({ id, ...AnswerSchema.parse(data) }));

// the SDK's fetch keeps connections open between calls
const test = (name: string, fn: () => Promise<void>) =>
  Deno.test({ name, fn, sanitizeResources: false, sanitizeOps: false });

test("ask: answers from its tools, as the asker, and saves who asked what", async () => {
  const caller = web();
  await withAgent(LOOK, caller, async (agent) => {
    agent.script(uses({ host: "a" }), says("It is up."));
    await agent.ask({ question: "Is a up?" });
    assertEquals(agent.ceilings, [[
      { actions: ["read", "run"], resource: "model:web" },
    ]]);
    assertStringIncludes(agent.asked[0].text, "INSTRUCTIONS");
    assertStringIncludes(agent.asked[1].text, "SEEN");
    const [answer] = answers(agent.saved);
    assertEquals(
      [
        answer.question,
        answer.askedBy,
        answer.status,
        answer.answer,
        answer.modelCalls,
        answer.toolCalls,
        answer.costUsd,
      ],
      [
        "Is a up?",
        "user:ann",
        "answered",
        "It is up.",
        2,
        [{ tool: "look", arguments: { host: "a" }, ok: true }],
        0.0009,
      ],
    );
    // what a tool returned is not copied out from under its own grants
    assert(!JSON.stringify([...agent.saved]).includes("SEEN"));
    assertStringIncludes(agent.logged.join("\n"), "It is up.");
    assertStringIncludes(agent.logged.join("\n"), `after=${answer.id}`);
    assertEquals(agent.logged.filter((line) => line.startsWith("Tool: ")), [
      "Tool: look",
    ]);
    assertEquals(caller.state.closed, 1);
  });
});

test("ask: a follow-up brings your own earlier turn, and nobody else's", async () => {
  await withAgent(LOOK, web(), async (agent) => {
    agent.script(says("FIRST ANSWER"));
    await agent.ask({ question: "FIRST QUESTION" });
    const [{ id }] = answers(agent.saved);
    agent.script(says("SECOND"));
    await agent.ask({ question: "And then?", after: id });
    assertStringIncludes(agent.asked[1].text, "FIRST ANSWER");
    const [first, second] = answers(agent.saved);
    assertStringIncludes(agent.asked[1].text, first.askedAt);
    assertMatch(agent.asked[1].text, /It is now \w+day \d{4}-\d\d-\d\d/);
    // the model is told the time, and the record has only what was asked
    assertEquals([first.question, second.question], [
      "FIRST QUESTION",
      "And then?",
    ]);
    assertEquals(second.after, id);
    const refusal = async (after: string) =>
      (await assertRejects(
        () =>
          agent.ask({ question: "Tell me", after }, {
            initiatedBy: "user:bob",
          }),
        Error,
      )).message;
    const theirs = await refusal(id);
    assertEquals(theirs, await refusal(`answer-${crypto.randomUUID()}`));
    assertEquals(theirs, await refusal("price"));
    assertEquals(
      [agent.asked.length, agent.logged.join().includes("Tell me")],
      [
        2,
        false,
      ],
    );
  });
});

test("ask: says in its record and its log what it had to do without", async () => {
  const caller = web({ hidden: ["web.look_up"] });
  await withAgent(LOOK, caller, async (agent) => {
    agent.script(says("A"));
    await agent.ask({ question: "One" });
    const [first] = answers(agent.saved);
    await agent.ask({ question: "Two", after: first.id });
    const second = answers(agent.saved)[1];
    agent.saved.delete(first.id);
    await agent.ask({ question: "Three", after: second.id });
    const third = answers(agent.saved).at(-1)!;
    assertEquals(
      second.note,
      "1 of this agent's tools can't be found, or can't be used with your access, so it worked without it.",
    );
    assertStringIncludes(third.note!, "had expired and were not used");
    assert(agent.logged.includes(third.note!));
    // the model must not lean on what it was not given either
    assertStringIncludes(agent.asked[2].text, "had expired and were not used");
    assert(!JSON.stringify(third).includes("web"), "it names no hidden tool");
  });
});

test("ask: a question without an answer keeps its record and fails its run", async () => {
  await withAgent(
    { ...LOOK, limits: { modelCalls: 1 } },
    web(),
    async (agent) => {
      agent.script(uses({ host: "a" }));
      const error = await assertRejects(
        () => agent.ask({ question: "Q" }),
        Error,
      );
      const [record] = answers(agent.saved);
      assertEquals([record.status, record.answer], ["limit", undefined]);
      assertStringIncludes(record.reason!, "limit on model calls");
      assertStringIncludes(error.message, record.id);
    },
  );
});

const LONG_AGO = "2001-01-01T00:00:00Z";

test("ask: an answer past its time can't be followed, and is no longer used", async () => {
  await withAgent({ ...LOOK, keepAnswersFor: "30m" }, web(), async (agent) => {
    agent.script(says("FIRST ANSWER"), says("SECOND"), says("THIRD"));
    await agent.ask({ question: "One" });
    const [first] = answers(agent.saved);
    assertEquals(agent.times.get(first.id)?.lifetime, "30m");
    await agent.ask({ question: "Two", after: first.id });
    const second = answers(agent.saved)[1];
    agent.times.get(first.id)!.createdAt = LONG_AGO;
    await agent.ask({ question: "Three", after: second.id });
    assert(!agent.asked[2].text.includes("FIRST ANSWER"));
    assertStringIncludes(answers(agent.saved)[2].note!, "had expired");
    await assertRejects(
      () => agent.ask({ question: "Four", after: first.id }),
      Error,
      "It may have expired",
    );
    assertEquals(agent.asked.length, 3);
    // once for each question that follows one, however long its conversation
    assertEquals(
      agent.queries,
      Array(3).fill(ownAnswersQuery("helper", "user:ann")),
    );
  });
});

test("ask: one that keeps nothing leaves no text in the log and names nothing saved", async () => {
  const nothing = { ...LOOK, limits: { modelCalls: 1 } };
  for (
    const [keepAnswersFor, why] of [
      ["ephemeral", "This agent keeps no answers"],
      ["workflow", "only when a workflow asks"],
      ["job", "only when a workflow asks"],
    ]
  ) {
    await withAgent({ ...nothing, keepAnswersFor }, web(), async (agent) => {
      agent.script(says("ANSWERED"), uses({ host: "a" }));
      await agent.ask({ question: "ASKED" });
      const failure = await assertRejects(
        () => agent.ask({ question: "ASKED" }),
        Error,
        "limit on model calls",
      );
      const ids = answers(agent.saved).map(({ id }) => id);
      assertEquals(
        ids.map((id) => agent.times.get(id)?.lifetime),
        ["ephemeral", "ephemeral"],
      );
      const told = agent.logged.join("\n") + failure.message;
      for (const kept of ["ASKED", "ANSWERED", ...ids]) {
        assert(!told.includes(kept), `${keepAnswersFor}: ${kept}`);
      }
      assertStringIncludes(told, why);
      assertStringIncludes(told, "It cost $");
      assertStringIncludes(told, "whole, ask with --json");
      await assertRejects(
        () => agent.ask({ question: "ASKED", after: ids[0] }),
        Error,
        why,
      );
      assertEquals(agent.asked.length, 2, "a refusal costs nothing");
    });
  }
});

test("ask and eval: say so when swamp keeps a record for another time", async () => {
  const over = evalsWith([{ name: "one", question: "Q" }]);
  await withAgent(
    { ...over, keepAnswersFor: "ephemeral" },
    web(),
    async (agent) => {
      agent.script(says("A"));
      const warnings = () =>
        agent.logged.filter((line) =>
          line.includes("another lifetime for this: infinite, not ephemeral")
        ).length;
      await agent.ask({ question: "Q" });
      await agent.evaluate();
      assertEquals(warnings(), 0);
      const writeResource = () =>
        Promise.resolve({ metadata: { lifetime: "infinite" } });
      const priced = {
        readResource: (name: string) =>
          Promise.resolve(agent.saved.get(name) ?? null),
        writeResource,
      };
      await agent.ask({ question: "Q" }, priced);
      assertEquals(warnings(), 1);
      await agent.evaluate({}, priced);
      assertEquals(warnings(), 2);
    },
  );
});

test("ask: job and workflow keep an answer that a workflow asked for", async () => {
  const tagOverrides = { workflowId: "w", workflowRunId: "r" };
  await withAgent(
    { ...LOOK, keepAnswersFor: "workflow" },
    web(),
    async (agent) => {
      agent.script(says("A"));
      await agent.ask({ question: "Q" }, { tagOverrides });
      const [{ id }] = answers(agent.saved);
      assertEquals(agent.times.get(id)?.lifetime, "workflow");
      assertStringIncludes(agent.logged.join("\n"), `after=${id}`);
      await agent.ask({ question: "Q", after: id }, { tagOverrides });
    },
  );
});

test("ask: input can be the whole question, for an agent that takes some", async () => {
  const schema = { type: "object", properties: { n: {} } };
  await withAgent({ inputSchema: schema }, web(), async (agent) => {
    agent.script(says("A"));
    for (
      const nothing of [{}, { question: "" }, { question: " \n" }, {
        question: " ",
        input: {},
      }]
    ) {
      await assertRejects(() => agent.ask(nothing), Error, "or input");
    }
    assertEquals([agent.asked, answers(agent.saved)], [[], []]);
    // the schema, not the agent, says whether a blank value will do
    for (const input of [{ n: 1 }, { n: "" }, { n: null }]) {
      agent.saved.clear();
      await agent.ask({ question: "  ", input });
      const [{ id, question }] = answers(agent.saved);
      assertEquals(question, `Input:\n${JSON.stringify(input)}`);
      assertStringIncludes(
        agent.asked.at(-1)!.text,
        JSON.stringify(question).slice(1, -1),
      );
      await agent.ask({ question: "And then?", after: id });
    }
    // the log stays when a conversation is deleted, so it leaves input out
    const log = agent.logged.join("\n");
    assertStringIncludes(log, "Question: (only input)");
    assert(!log.includes('"n"'));
  });
  await withAgent({}, web(), async (agent) => {
    for (const question of [undefined, "", "   "]) {
      await assertRejects(
        () => agent.ask({ question }),
        Error,
        "Give a question",
      );
    }
    assertEquals([agent.asked, answers(agent.saved)], [[], []]);
  });
});

test("ask: each record says how long it took, whatever came of it", async () => {
  const { now } = performance;
  let clock = 0;
  performance.now = () => clock;
  const after = (ms: number, reply: () => Response) => () => {
    clock += ms;
    return reply();
  };
  const reply = (content: Content) => () => replyWith(content);
  const only = (saved: Map<string, Record<string, unknown>>) => {
    const [{ status, seconds }] = answers(saved);
    return [status, seconds];
  };
  try {
    await withAgent({}, web(), async (agent) => {
      agent.script(after(2340, reply(says("A"))));
      await agent.ask({ question: "Q" });
      assertEquals(only(agent.saved), ["answered", 2.3]);
      agent.saved.clear();
      agent.script(after(500, () => new Response("no", { status: 400 })));
      await assertRejects(() => agent.ask({ question: "Q" }));
      assertEquals(only(agent.saved), ["failed", 0.5]);
      agent.saved.clear();
      await assertRejects(() =>
        agent.ask({ question: "Q" }, {
          asCaller: () => {
            clock += 700;
            return Promise.reject(new Error("no"));
          },
        })
      );
      assertEquals(only(agent.saved), ["failed", 0.7]);
    });
    await withAgent(
      { ...LOOK, limits: { modelCalls: 1 } },
      web(),
      async (agent) => {
        agent.script(after(400, reply(uses({ host: "a" }))));
        await assertRejects(() => agent.ask({ question: "Q" }));
        assertEquals(only(agent.saved), ["limit", 0.4]);
      },
    );
  } finally {
    performance.now = now;
  }
});

test("ask: nothing starts without someone to ask as, a price, or valid input", async () => {
  const caller = web();
  const schema = { type: "object", properties: { n: { type: "number" } } };
  await withAgent({ ...LOOK, inputSchema: schema }, caller, async (agent) => {
    agent.script(says("A"));
    const q = { question: "Q" };
    await assertRejects(
      () => agent.ask(q, { asCaller: undefined }),
      Error,
      "newer swamp",
    );
    await assertRejects(
      () => agent.ask(q, { initiatedBy: undefined }),
      Error,
      "who is asking",
    );
    await assertRejects(
      () => agent.ask({ ...q, input: { n: "x" } }),
      Error,
      "not what this agent takes",
    );
    assertEquals([agent.asked, caller.ran, answers(agent.saved)], [[], [], []]);
    await agent.ask({ ...q, input: { n: 1 } });
    assertStringIncludes(agent.asked[0].text, '{\\"n\\":1}');
  });
  await withAgent({}, web(), async (agent) => {
    const settings = SettingsSchema.parse({
      instructions: "I",
      model: {
        provider: "anthropic",
        id: "claude-unknown",
        apiKey: KEY,
        baseURL: "http://127.0.0.1:1/v1",
        priceList: "http://127.0.0.1:1/list",
      },
    });
    await assertRejects(
      () => agent.ask({ question: "Q" }, { globalArgs: settings }),
      Error,
      "no price that can be used",
    );
    assertStringIncludes(
      agent.logged.join("\n"),
      "no price from the last three days",
    );
    assertEquals(agent.asked, []);
  });
});

test("ask: a refusal or a time-out before the first model call is saved as what it was", async () => {
  const outcome = async (
    over: Record<string, unknown>,
    caller: ReturnType<typeof web>,
    as: (settings: AskContext["globalArgs"]) => Partial<AskContext> =
      () => ({}),
  ) => {
    let ended: unknown[] = [];
    await withAgent({ ...LOOK, ...over }, caller, async (agent) => {
      const settings = SettingsSchema.parse({
        ...LOOK,
        ...over,
        instructions: "I",
        model: {
          provider: "anthropic",
          id: "claude-test-1",
          apiKey: KEY,
          baseURL: "http://127.0.0.1:1/v1",
          priceList: "http://127.0.0.1:1/list",
        },
      });
      const error = await assertRejects(
        () => agent.ask({ question: "Q" }, as(settings)),
        Error,
      );
      const [record, ...more] = answers(agent.saved);
      assertEquals([more, agent.asked], [[], []]);
      assertStringIncludes(error.message, record.reason!);
      assertStringIncludes(error.message, record.id);
      assertEquals([record.modelCalls, record.costUsd], [0, 0]);
      ended = [record.status, record.reason, record.note];
    });
    return ended;
  };
  const TIME = [
    "limit",
    "The question reached its time limit before there was an answer",
    undefined,
  ];
  const second = { limits: { seconds: 1 } };
  // swamp refuses each request once its signal has ended
  const slow = web({
    request: () =>
      new Promise((resolve) =>
        setTimeout(
          () => resolve({ ok: false, code: "cancelled", message: "ended" }),
          1100,
        )
      ),
  });
  assertEquals(await outcome(second, slow), TIME);
  // a price list that never comes
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const hanging = outcome(second, web(), (settings) => ({
    globalArgs: {
      ...settings,
      model: {
        ...settings.model,
        priceList: `http://127.0.0.1:${listener.addr.port}/list`,
      },
    },
  }));
  const connection = await listener.accept();
  assertEquals(await hanging, TIME);
  connection.close();
  listener.close();

  const [status, reason] = await outcome({}, web(), (globalArgs) => ({
    globalArgs,
  }));
  assertEquals(status, "failed");
  assertEquals(
    reason,
    "The agent's model has no price that can be used. The run's log says why",
  );
  const wrong = await outcome(
    {},
    fakeCaller({ "web.look_up": { ...LOOK_UP, kind: "update" } }),
  );
  assertEquals(
    wrong[1],
    "The agent's tools could not be set up. The run's log says why",
  );
  assertEquals(
    (await outcome({}, web(), () => ({
      asCaller: () => Promise.reject(new Error("swamp says no")),
    }))).slice(0, 2),
    [
      "failed",
      "swamp did not let the agent act as the person asking. The run's log says why",
    ],
  );
});

test("ask: why a question could not start is in the log, and not in what is saved", async () => {
  const wrong = fakeCaller({ "web.look_up": { ...LOOK_UP, kind: "update" } });
  await withAgent(LOOK, wrong, async (agent) => {
    const error = await assertRejects(
      () => agent.ask({ question: "Q" }),
      Error,
    );
    const [record] = answers(agent.saved);
    for (const said of [error.message, JSON.stringify(record)]) {
      assertEquals(/look|web/.test(said), false, said);
    }
    assertStringIncludes(
      agent.logged.join("\n"),
      "web's method look_up is not declared read",
    );
  });
});

test("ask: says when the limit left no room for the thinking it was set to", async () => {
  const dropped = "Effort dropped: the limit leaves too little for thinking.";
  const id = "claude-haiku-4-5";
  await withAgent({ model: { id, effort: "high" } }, web(), async (agent) => {
    agent.script(says("A"));
    await agent.ask({ question: "Q" });
    assertEquals(answers(agent.saved)[0].note, dropped);
    assert(agent.logged.includes(dropped));
    assertEquals(JSON.parse(agent.asked[0].text).thinking, undefined);
    // also when that call brings no answer
    agent.script(() => Response.json({}, { status: 400 }));
    await assertRejects(() => agent.ask({ question: "Q" }));
    const failed = answers(agent.saved)[1];
    assertEquals([failed.status, failed.note], ["failed", dropped]);
  });
  for (const model of [{ id }, { effort: "high" }]) {
    await withAgent({ model }, web(), async (agent) => {
      agent.script(says("A"));
      await agent.ask({ question: "Q" });
      assertEquals(answers(agent.saved)[0].note, undefined);
    });
  }
});

test("ask: cancelled before the first model call, it leaves no record", async () => {
  await withAgent(
    LOOK,
    web({ request: () => new Promise(() => {}) }),
    async (agent) => {
      // swamp ends a request with its signal; this one is told by hand
      const stop = new AbortController();
      const asking = agent.ask({ question: "Q" }, {
        signal: stop.signal,
        asCaller: ({ signal }) =>
          Promise.resolve(
            web({
              request: () =>
                new Promise((_, reject) =>
                  signal!.addEventListener(
                    "abort",
                    () => reject(signal!.reason),
                  )
                ),
            }).me,
          ),
      });
      setTimeout(() => stop.abort(), 50);
      await assertRejects(() => asking, Error, "The question was cancelled");
      assertEquals(answers(agent.saved), []);
    },
  );
});

test("ask: nothing given to it can change the agent", async () => {
  await withAgent(LOOK, web(), async (agent) => {
    agent.script(says("A"));
    await agent.ask({ question: "Q" });
    await agent.ask({
      question: "Q",
      model: { provider: "openai", id: "MINE", baseURL: "http://127.0.0.1:1" },
      instructions: "MINE",
      tools: [],
      reads: { resources: ["data:*"], tools: "all" },
      limits: { costUsd: 100 },
      outputSchema: {},
      apiKey: "MINE",
    });
    const [plain, meddled] = agent.asked;
    // the mark around data is new for each question
    const unmarked = ({ text }: Seen) => text.replaceAll(/[0-9a-f]{32}/g, "");
    assertEquals(unmarked(meddled), unmarked(plain));
    assertEquals(meddled.headers.get("x-api-key"), KEY);
    assertEquals(agent.ceilings[1], agent.ceilings[0]);
  });
});

test("ask: gives the answer as data when the agent has an output schema", async () => {
  const outputSchema = {
    type: "object",
    properties: { up: { type: "boolean" } },
    required: ["up"],
  };
  await withAgent({ outputSchema }, web(), async (agent) => {
    agent.script(says('{"up":"yes"}'), says('```json\n{"up":true}\n```'));
    await agent.ask({ question: "Q" });
    const [{ output, modelCalls }] = answers(agent.saved);
    assertEquals([output, modelCalls], [{ up: true }, 2]);
    assertStringIncludes(agent.asked[1].text, "not in the form asked for");
  });
});

test("ask: a cancelled question is stopped, and leaves no record", async () => {
  const caller = web({ runModel: () => new Promise(() => {}) });
  await withAgent(LOOK, caller, async (agent) => {
    agent.script(uses({ host: "a" }));
    await assertRejects(
      () => agent.ask({ question: "Q" }, { signal: AbortSignal.timeout(200) }),
      Error,
      "cancelled",
    );
    assertEquals([answers(agent.saved), caller.state.closed], [[], 1]);
  });
});

test("ask: the key goes to the provider in its header, and nowhere else", async () => {
  const quoted = (status: number) => () =>
    Response.json({
      type: "error",
      error: { type: "invalid_request_error", message: `bad key ${KEY}` },
    }, { status });
  const caller = web({
    runModel: () =>
      Promise.resolve({ ok: false, error: { message: "refused" } }),
  });
  await withAgent(LOOK, caller, async (agent) => {
    const errors: string[] = [];
    for (
      const script of [
        [uses({ host: "a" }), says("A")],
        [quoted(400)],
        [quoted(401)],
        [quoted(402)],
        [quoted(500)],
        [() => new Response(`<html>${KEY}`)],
        [() => Response.json({ [KEY]: KEY })],
        [uses(KEY.length, "gone"), quoted(403)],
      ]
    ) {
      agent.script(...script);
      await agent.ask({ question: "Q" }).catch((error: Error) => {
        errors.push(`${error.message}\n${error.stack}\n${Deno.inspect(error)}`);
      });
    }
    assert(errors.length >= 6);
    const places = JSON.stringify([
      agent.asked.map(({ text }) => text),
      [...agent.saved],
      agent.logged,
      errors,
      caller.ran,
      agent.ceilings,
    ]);
    for (const form of [KEY, btoa(KEY), btoa(`:${KEY}`), encodeURI(KEY)]) {
      assertEquals(places.includes(form), false);
    }
    for (const { headers } of agent.asked) {
      const holding = [...headers].filter(([, value]) => value.includes(KEY));
      assertEquals(holding.map(([name]) => name), ["x-api-key"]);
    }
  });
});

const PRICE = {
  inputUsdPerMillion: 1,
  outputUsdPerMillion: 100,
  cacheWriteUsdPerMillion: 1,
};
const gatewayReply = (over: Record<string, unknown> = {}) => () =>
  Response.json({
    content: [{ type: "text", text: "A" }],
    finishReason: { unified: "stop" },
    usage: {
      inputTokens: { total: 100, cacheWrite: 0 },
      outputTokens: { total: 10 },
    },
    providerMetadata: { gateway: { routing: { finalProvider: "anthropic" } } },
    ...over,
  });
const compatibleReply = (usage: unknown) => () =>
  Response.json({
    choices: [{
      message: { role: "assistant", content: "A" },
      finish_reason: "stop",
    }],
    usage,
  });
const COUNTED = {
  prompt_tokens: 1000,
  completion_tokens: 10,
  prompt_tokens_details: { cache_write_tokens: 0 },
};

/** the record of one question to such an agent, and what its log said */
async function asked(
  model: Record<string, unknown>,
  reply: Reply,
  over: Record<string, unknown> = {},
) {
  let result: [ReturnType<typeof answers>[number], string, number] | undefined;
  await withAgent({ ...LOOK, ...over, model }, web(), async (agent) => {
    agent.script(reply);
    await agent.ask({ question: "Q" }).catch(() => {});
    result = [
      answers(agent.saved)[0],
      agent.logged.join("\n"),
      agent.asked.length,
    ];
  });
  return result!;
}

const GATEWAY = { provider: "gateway", id: "anthropic/claude-test-1" };
const ROUTER = { provider: "openai-compatible", id: "some/model" };

test("price: the list's, the agent's own, the dearer of both, or free, and the answer says which", async () => {
  for (
    const [model, reply, costUsd, priceFrom] of [
      [GATEWAY, gatewayReply(), 0.00045, "list"],
      // the list's input is dearer, the agent's output is
      [{ ...GATEWAY, price: PRICE }, gatewayReply(), 0.0013, "both"],
      [
        { ...ROUTER, price: PRICE, maxOutputTokens: 4000 },
        compatibleReply(COUNTED),
        0.002,
        "setting",
      ],
      [
        { ...ROUTER, id: GATEWAY.id, price: PRICE },
        compatibleReply(COUNTED),
        0.004,
        "both",
      ],
      [
        { ...ROUTER, apiKey: undefined, price: "free", maxOutputTokens: 4000 },
        compatibleReply(COUNTED),
        0,
        "free",
      ],
    ] as const
  ) {
    const [answer] = await asked(model, reply);
    assertEquals(
      [answer.status, answer.costUsd, answer.priceFrom, answer.estimated],
      ["answered", costUsd, priceFrom, false],
    );
    assertEquals(
      answer.servedBy,
      model.provider === "gateway" ? "127.0.0.1 (anthropic)" : "127.0.0.1",
    );
  }
});

test("price: a model without one is not asked, and the log says what to set", async () => {
  for (
    const [model, says] of [
      [ROUTER, "not on the public price list"],
      [ROUTER, "Set `price` to what your provider charges"],
      [{ ...ROUTER, price: PRICE }, "needs `maxOutputTokens`"],
    ] as const
  ) {
    const [answer, log, calls] = await asked(model, compatibleReply(COUNTED));
    assertEquals([answer.status, calls], ["failed", 0]);
    assertStringIncludes(log, says);
  }
});

test("settings that can't work together stop a question and an eval before anything is sent", async () => {
  const model = { ...GATEWAY, effort: "low" };
  await withAgent(
    { ...evalsWith([{ name: "one", question: "Q" }]), model },
    web(),
    async (agent) => {
      agent.script(gatewayReply());
      for (const run of [() => agent.ask({ question: "Q" }), agent.evaluate]) {
        await assertRejects(() => run(), Error, "provider: anthropic");
      }
      assertEquals([agent.asked.length, agent.saved.size], [0, 0]);
      const settings = SettingsSchema.parse({
        model: { ...model, apiKey: KEY },
        instructions: "I",
      });
      const { pass, errors } = await behavior.checks["model-settings"].execute({
        globalArgs: settings,
      });
      assertEquals([pass, errors.length], [false, 1]);
    },
  );
});

test("price: a price of the agent's own holds while the list is out of reach", async () => {
  const nowhere = { priceList: "http://127.0.0.1:1/list", price: PRICE };
  const [answer] = await asked(
    { ...ROUTER, ...nowhere, maxOutputTokens: 4000 },
    compatibleReply(COUNTED),
  );
  assertEquals([answer.priceFrom, answer.costUsd], ["setting", 0.002]);
  // the gateway's may be listed at more, and nothing says that it isn't
  const [refused, why, calls] = await asked(
    { ...GATEWAY, ...nowhere, maxOutputTokens: 4000 },
    gatewayReply(),
  );
  assertEquals([refused.status, calls], ["failed", 0]);
  assertStringIncludes(why, "price list could not be read, and no price");
  assertEquals(why.includes("Set `price`"), false);
  // and a free model never asks for it
  const [free, log] = await asked({
    ...ROUTER,
    ...nowhere,
    apiKey: undefined,
    price: "free",
    maxOutputTokens: 4000,
  }, compatibleReply(COUNTED));
  assertEquals([free.priceFrom, log.includes("price list")], ["free", false]);
});

test("price: a list that has no such model is read once an hour, not for each question", async () => {
  const model = { ...ROUTER, price: PRICE, maxOutputTokens: 4000 };
  await withAgent({ ...LOOK, model }, web(), async (agent) => {
    agent.script(compatibleReply(COUNTED));
    await agent.ask({ question: "One" });
    const kept = agent.saved.get("price");
    await agent.ask({ question: "Two" });
    assertEquals(agent.saved.get("price"), kept);
    assertEquals(agent.asked.length, 2);
  });
});

test("maxOutputTokens: a small one is used as it is, and one above the list's is not", async () => {
  for (const [most, sent] of [[50, 50], [100_000, 8000]]) {
    await withAgent(
      { ...LOOK, model: { ...GATEWAY, maxOutputTokens: most } },
      web(),
      async (agent) => {
        agent.script(gatewayReply());
        await agent.ask({ question: "Q" });
        assertEquals(JSON.parse(agent.asked[0].text).maxOutputTokens, sent);
      },
    );
  }
});

test("price: a call that cost more than was held for it ends the question", async () => {
  for (
    const over of [
      // more output than was allowed, as thinking beyond the limit would be
      {
        usage: { inputTokens: { total: 100 }, outputTokens: { total: 90_000 } },
      },
      { providerMetadata: { gateway: { cost: "2.5" } } },
    ]
  ) {
    const [{ status, reason, costUsd, modelCalls }] = await asked(
      GATEWAY,
      gatewayReply(over),
    );
    assertEquals([status, modelCalls, costUsd > 0.5], ["failed", 1, true]);
    assertStringIncludes(reason!, "more than the");
  }
});

test("price: a region the gateway may use counts at the dearest one's price", async () => {
  const [entry] = LIST.data;
  const { input, output } = entry.pricing;
  Object.assign(entry.pricing, {
    regional: {
      us: {
        input: String(Number(input) * 2),
        output: String(Number(output) * 2),
      },
      eu: { input, output },
    },
  });
  try {
    const [{ costUsd }] = await asked(GATEWAY, gatewayReply());
    assertEquals(costUsd, 0.0009);
  } finally {
    delete (entry.pricing as Record<string, unknown>).regional;
  }
});

test("free: the limits on calls still hold, and an eval of it costs nothing", async () => {
  const model = {
    ...ROUTER,
    apiKey: undefined,
    price: "free",
    maxOutputTokens: 4000,
  };
  const wants = () =>
    Response.json({
      choices: [{
        message: {
          role: "assistant",
          tool_calls: [{
            id: "t1",
            function: { name: "look", arguments: '{"host":"a"}' },
          }],
        },
        finish_reason: "tool_calls",
      }],
      // no usage at all
    });
  const [answer] = await asked(model, wants, { limits: { modelCalls: 3 } });
  assertEquals(
    [answer.status, answer.modelCalls, answer.costUsd],
    ["limit", 3, 0],
  );
  await withAgent(
    { ...evalsWith([{ name: "one", question: "Q" }]), model },
    web(),
    async (agent) => {
      agent.script(compatibleReply(null));
      await agent.evaluate();
      const [report] = [...agent.saved].filter(([name]) =>
        name.startsWith("eval-")
      ).map(([, data]) => EvalReportSchema.parse(data));
      assertEquals(
        [report.passed, report.costUsd, report.priceFrom, report.servedBy],
        [1, 0, "free", "127.0.0.1"],
      );
    },
  );
});

Deno.test("conversations: only for the person swamp names, and never kept", async () => {
  const id = newAnswerId();
  const answer = (askedBy: string, question: string) => ({
    question,
    askedBy,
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
  });
  const written: [string, Record<string, unknown>][] = [];
  const as = (initiatedBy?: string): OwnContext => ({
    definition: { name: "helper" },
    initiatedBy,
    // a query that kept nobody out
    queryData: () =>
      Promise.resolve([
        { name: id, attributes: answer("user:ann", "ANN") },
        { name: newAnswerId(), attributes: answer("user:bob", "BOB") },
      ]),
    writeResource: (spec, _name, data, ...overrides: unknown[]) => {
      // a lifetime given here would win over the resource's own
      assertEquals(overrides, []);
      written.push([spec, data]);
      return Promise.resolve({});
    },
  });
  const { conversations, conversation } = behavior.methods;
  await conversations.execute({ skip: 0 }, as("user:ann"));
  await conversation.execute({ id }, as("user:ann"));
  assertEquals(written.map(([spec]) => spec), [
    "conversations",
    "conversation",
  ]);
  for (const [spec, data] of written) {
    assertStringIncludes(JSON.stringify(data), "ANN");
    assert(!JSON.stringify(data).includes("BOB"));
    const { schema, lifetime } =
      behavior.resources[spec as "conversation" | "conversations"];
    schema.parse(data);
    assertEquals(lifetime, "ephemeral");
  }
  await assertRejects(() => conversation.execute({ id }, as("user:bob")));
  await assertRejects(() => conversations.execute({ skip: 0 }, as(undefined)));
  assertEquals(written.length, 2);
});

/** a behavior's records, and a context that deletes them for one person */
function kept(
  records: Record<string, unknown>,
  expired: (name: string) => boolean = () => false,
) {
  const store = new Map(Object.entries(records));
  const written: [string, Record<string, unknown>][] = [];
  const logged: string[] = [];
  let left = Infinity;
  let onQuery: (nth: number) => void = () => {};
  let onDelete: (name: string) => void = () => {};
  let queries = 0;
  const as = (initiatedBy?: string): DeleteContext => ({
    definition: { name: "helper" },
    initiatedBy,
    logger: {
      info: (message, values) => logged.push(message + JSON.stringify(values)),
      warn: (message, values) => logged.push(message + JSON.stringify(values)),
    },
    queryData: (predicate) => {
      const specOf = (name: string) =>
        /^(trace|draft)/.exec(name)?.[0] ?? "answer";
      const found = [...store].filter(([name]) =>
        specOf(name) === "answer"
          ? /specName == "(?!trace|draft)/.test(predicate)
          : predicate.includes(`specName == "${specOf(name)}"`)
      ).map(([name, attributes]) => ({
        name,
        spec: specOf(name),
        attributes,
        lifetime: "30d",
        createdAt: expired(name) ? LONG_AGO : new Date().toISOString(),
      }));
      onQuery(++queries);
      return Promise.resolve(found);
    },
    deleteResource: (name) => {
      if (left-- <= 0) return Promise.reject(new Error("the disk is full"));
      onDelete(name);
      assert(store.delete(name), "deleted twice");
      return Promise.resolve();
    },
    writeResource: (spec, _name, data, ...overrides: unknown[]) => {
      assertEquals(overrides, []);
      written.push([spec, data]);
      return Promise.resolve({});
    },
  });
  return {
    as,
    store,
    written,
    logged,
    failAfter: (count: number) => void (left = count),
    onQuery: (hook: typeof onQuery) => void (onQuery = hook),
    onDelete: (hook: typeof onDelete) => void (onDelete = hook),
  };
}

const saved = (askedBy: string, after?: string) => ({
  question: `SECRETQ of ${askedBy}`,
  askedBy,
  askedAt: "2026-12-29T00:00:00.000Z",
  ...(after === undefined ? {} : { after }),
  status: "answered",
  answer: "SECRETA",
  provider: "anthropic",
  model: "m",
  modelCalls: 1,
  toolCalls: [],
  inputTokens: 1,
  outputTokens: 1,
  costUsd: 0,
  estimated: false,
});

Deno.test("delete: one's own conversation and nothing else, saying only how many", async () => {
  const [one, two, other, bobs] = [1, 2, 3, 4].map(newAnswerId);
  const all = kept({
    [one]: saved("user:ann"),
    [two]: saved("user:ann", one),
    [other]: saved("user:ann"),
    [bobs]: saved("user:bob", one),
    price: { model: "m" },
  });
  const { delete_conversation: method, conversation } = behavior.methods;
  const missing = await assertRejects(
    () => conversation.execute({ id: newAnswerId() }, all.as("user:ann")),
    Error,
  );
  for (const id of [bobs, "price", newAnswerId()]) {
    await assertRejects(
      () => method.execute({ id }, all.as("user:ann")),
      Error,
      missing.message,
    );
  }
  await assertRejects(() => method.execute({ id: one }, all.as(undefined)));
  assertEquals(all.store.size, 5);

  await method.execute({ id: two }, all.as("user:ann"));
  assertEquals([...all.store.keys()], [other, bobs, "price"]);
  assertEquals(all.written, [["deletion", { answers: 2 }]]);
  const { schema, lifetime } = behavior.resources.deletion;
  schema.parse(all.written[0][1]);
  assertEquals(lifetime, "ephemeral");
  assert(!all.logged.join().includes("SECRET"));
});

Deno.test("delete: not of a kind that would mark everybody's answers as deleted", () => {
  // swamp marks all that a behavior saved after a method of kind delete
  assertEquals(behavior.methods.delete_conversation.kind, "action");
});

Deno.test("delete: one that fails halfway is finished by the same id", async () => {
  const [a, b, c, side] = [1, 2, 3, 4].map(newAnswerId);
  for (const id of [a, b, c, side]) {
    for (let done = 0; done < 4; done++) {
      const all = kept({
        [a]: saved("user:ann"),
        [b]: saved("user:ann", a),
        [c]: saved("user:ann", b),
        [side]: saved("user:ann", a),
        [newAnswerId()]: saved("user:bob"),
      });
      const again = () =>
        behavior.methods.delete_conversation.execute(
          { id },
          all.as("user:ann"),
        );
      all.failAfter(done);
      await assertRejects(again, Error, "the disk is full");
      assertEquals(all.store.size, 5 - done);
      all.failAfter(Infinity);
      await again();
      assertEquals(all.store.size, 1);
    }
  }
});

Deno.test("delete: follow-ups saved meanwhile go too, and a follow-up of those", async () => {
  const [one, late, later, bobs] = [1, 2, 3, 4].map(newAnswerId);
  const all = kept({ [one]: saved("user:ann") });
  all.onQuery((nth) => {
    if (nth === 1) {
      all.store.set(late, saved("user:ann", one));
      all.store.set(bobs, saved("user:bob", one));
    }
    if (nth === 2) all.store.set(later, saved("user:ann", late));
  });
  await behavior.methods.delete_conversation.execute(
    { id: one },
    all.as("user:ann"),
  );
  assertEquals([...all.store.keys()], [bobs]);
  assertEquals(all.written, [["deletion", { answers: 3 }]]);
});

Deno.test("ask: an answer is not saved once the one it follows is gone", async () => {
  await withAgent({}, fakeCaller({}), async (agent) => {
    agent.script(says("FIRST"));
    await agent.ask({ question: "One" });
    const [first] = answers(agent.saved);
    const before = agent.logged.length;
    agent.script(() => {
      agent.saved.delete(first.id);
      return Response.json({
        type: "message",
        id: "msg",
        role: "assistant",
        model: "claude-test-1",
        content: says("LATEANSWER"),
        stop_reason: "end_turn",
        usage: {
          input_tokens: 100,
          output_tokens: 10,
          inference_geo: "global",
        },
      });
    });
    await assertRejects(
      () => agent.ask({ question: "Two", after: first.id }),
      Error,
      "is no longer there, so the answer was not saved",
    );
    assertEquals(answers(agent.saved), []);
    const log = agent.logged.slice(before).join("\n");
    assert(!log.includes("LATEANSWER"), log);
    assertStringIncludes(log, "It cost $");
  });
});

const evalsWith = (
  cases: Record<string, unknown>[],
  over: Record<string, unknown> = {},
) => ({ ...LOOK, evals: { costUsd: 10, cases }, ...over });
const reports = (saved: Map<string, Record<string, unknown>>) =>
  [...saved].filter(([name]) => name.startsWith("eval-")).map(([id, data]) => ({
    id,
    ...EvalReportSchema.parse(data),
  }));
const statuses = ({ cases }: EvalReport) => cases.map(({ status }) => status);

test("eval: asks each case as whoever runs it, and saves what passed", async () => {
  const caller = web();
  const cases = [
    {
      name: "up",
      question: "Is a up?",
      assert: ['answer.contains("up")', '"look" in tools', "modelCalls == 2"],
    },
    { name: "short", question: "SECRETQ", assert: ["size(answer) < 3"] },
    { name: "plain", question: "Anything?" },
  ];
  await withAgent(evalsWith(cases), caller, async (agent) => {
    agent.script((text) =>
      replyWith(
        text.includes("Is a up?") && !text.includes("SEEN")
          ? uses({ host: "a" })
          : says("SECRETA is up"),
      )
    );
    const error = await assertRejects(() => agent.evaluate(), Error);
    const [report] = reports(agent.saved);
    assertEquals(
      error.message,
      `Of 3 cases, 1 failed (short). The report is saved as ${report.id}`,
    );
    assertEquals(statuses(report), ["passed", "failed", "passed"]);
    assertEquals(
      [report.askedBy, report.passed, report.failed, report.notRun],
      ["user:ann", 2, 1, 0],
    );
    assertEquals(report.cases[0].toolCalls, [
      { tool: "look", arguments: { host: "a" }, ok: true, mocked: false },
    ]);
    assertEquals(report.cases[1].checks, [{
      expression: "size(answer) < 3",
      passed: false,
      result: "It was false",
    }]);
    assertEquals(report.costUsd, 0.0018);
    // access is asked for once, and only what was opened is closed
    assertEquals([agent.ceilings.length, caller.state.closed], [1, 1]);
    assertEquals(answers(agent.saved), []);
    // the log and the error stay when the report is deleted
    assert(!`${agent.logged.join()}${error.message}`.includes("SECRET"));
    assert(agent.logged.includes("Case short: failed"));
    assert(agent.logged.includes("up: tool look"));

    agent.saved.clear();
    await agent.evaluate({ failOnFailure: false, cases: ["short"] });
    assertEquals(statuses(reports(agent.saved)[0]), ["failed"]);
  });
});

test("eval: a report that is not kept is named nowhere, and the run says how to see it", async () => {
  const over = evalsWith([{ name: "short", question: "Q", assert: ["false"] }]);
  await withAgent(
    { ...over, keepAnswersFor: "ephemeral" },
    web(),
    async (agent) => {
      agent.script(says("SECRETA"));
      const { message } = await assertRejects(() => agent.evaluate(), Error);
      const [{ id }] = reports(agent.saved);
      assertEquals(agent.times.get(id)?.lifetime, "ephemeral");
      assertStringIncludes(message, "run with failOnFailure=false and --json");
      await agent.evaluate({ failOnFailure: false });
      const told = agent.logged.join("\n") + message;
      for (const text of [id, "saved as", "SECRETA"]) {
        assert(!told.includes(text), text);
      }
    },
  );
});

test("eval: a mock stands in for a tool, and gives nobody any access", async () => {
  const look = (host: string) => ({
    name: host,
    question: host,
    mocks: { look: { seen: "MOCKED" } },
    assert: ["toolCalls.all(c, c.mocked)", 'answer == "done"'],
  });
  const script = (host: string) => (text: string) =>
    replyWith(text.includes("t1") ? says("done") : uses({ host }));
  const caller = web();
  await withAgent(evalsWith([look("a")]), caller, async (agent) => {
    agent.script(script("a"));
    await agent.evaluate();
    assertEquals(caller.ran, []);
    assertStringIncludes(agent.asked[1].text, "MOCKED");
    const [{ cases: [one] }] = reports(agent.saved);
    assertEquals([one.mocks, one.toolCalls[0].mocked], [
      { look: { seen: "MOCKED" } },
      true,
    ]);
  });
  // arguments that the method doesn't take are still refused
  await withAgent(evalsWith([look("a")]), caller, async (agent) => {
    agent.script((text) =>
      replyWith(text.includes("t1") ? says("done") : uses({ gone: 1 }))
    );
    await agent.evaluate({ failOnFailure: false });
    assert(!agent.asked[1].text.includes("MOCKED"));
    const [{ cases: [one] }] = reports(agent.saved);
    assertEquals([one.toolCalls[0].mocked, one.status], [false, "failed"]);
  });
  // somebody who can't use the tool isn't given its mock either
  await withAgent(
    evalsWith([look("a")]),
    web({ hidden: ["web.look_up"] }),
    async (agent) => {
      agent.script(script("a"));
      await agent.evaluate({ failOnFailure: false });
      assert(!JSON.stringify(agent.asked).includes("MOCKED"));
      assertStringIncludes(
        reports(agent.saved)[0].cases[0].note!,
        "can't be found, or can't be used with your access",
      );
    },
  );
  // one of swamp's own tools, and a name the agent does not have
  const own = {
    name: "own",
    question: "Q",
    mocks: { data_query: '{"data":{"results":[],"total":0}}' },
  };
  await withAgent(
    evalsWith([own], { reads: { resources: ["data:*"] } }),
    caller,
    async (agent) => {
      agent.script(uses({}, "data_query"), says("done"));
      await agent.evaluate();
      assertEquals(caller.read, []);
      assertStringIncludes(agent.asked[1].text, "may");
    },
  );
  await withAgent(evalsWith([own]), caller, async (agent) => {
    await assertRejects(() => agent.evaluate(), Error, 'mocks "data_query"');
    assertEquals([agent.asked, reports(agent.saved)], [[], []]);
  });
});

test("eval: nothing is paid for until every case is right", async () => {
  await withAgent(
    evalsWith([{ name: "one", question: "Q", assert: ["(("] }]),
    web(),
    async (agent) => {
      agent.script(says("A"));
      await assertRejects(() => agent.evaluate(), Error, "not a CEL");
      await assertRejects(() => agent.evaluate({ cases: [] }), Error);
      assertEquals([agent.asked, agent.ceilings, reports(agent.saved)], [
        [],
        [],
        [],
      ]);
      // people can still ask it
      await agent.ask({ question: "Q" });
      assertEquals(answers(agent.saved).length, 1);
    },
  );
  await withAgent(
    evalsWith([{ name: "one", question: "Q" }]),
    web(),
    async (agent) => {
      agent.script(says("A"));
      const nobody: Partial<EvalMethodContext> = {
        definitionRepository: { findByName: () => Promise.resolve(null) },
      };
      await assertRejects(
        () => agent.evaluate({}, nobody),
        Error,
        "saved settings could not be read",
      );
      await assertRejects(() => agent.evaluate({}, { asCaller: undefined }));
      await assertRejects(() => agent.evaluate({}, { initiatedBy: undefined }));
      const refused = await assertRejects(
        () =>
          agent.evaluate({}, {
            asCaller: () => Promise.reject(new Error("WHY")),
          }),
        Error,
        "swamp did not let the agent act",
      );
      assert(!refused.message.includes("WHY"));
      assertStringIncludes(agent.logged.join(), "WHY");
      assertEquals([agent.asked, reports(agent.saved)], [[], []]);
    },
  );
});

test("eval: keeps to one count of tool runs, one cost and one time for all", async () => {
  const many = Array.from({ length: 20 }, (_, i) => ({
    name: `case-${i}`,
    question: "Q",
  }));
  const caller = web();
  await withAgent(
    evalsWith(many, { limits: { modelCalls: 20, toolCalls: 20 } }),
    caller,
    async (agent) => {
      agent.script(uses({ host: "a" }));
      await agent.evaluate({ failOnFailure: false });
      assertEquals(caller.ran.length, 100);
      const [report] = reports(agent.saved);
      assert(report.notRun >= 10, String(report.notRun));
      assertStringIncludes(
        report.cases.at(-1)!.reason!,
        "run the agent's tools 100 times",
      );
    },
  );
  await withAgent(
    evalsWith(many, { evals: { costUsd: 0.5, cases: many.slice(0, 3) } }),
    web(),
    async (agent) => {
      agent.script(says("A"));
      await agent.evaluate({ failOnFailure: false });
      // the full $0.50 no longer fits once anything has been spent
      const [report] = reports(agent.saved);
      assertEquals(statuses(report), ["passed", "not_run", "not_run"]);
      assertStringIncludes(report.cases[1].reason!, "cost limit");
    },
  );
  await withAgent(
    evalsWith(many.slice(0, 11), { limits: { seconds: 1 } }),
    web(),
    async (agent) => {
      agent.script(async () => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return replyWith(says("A"));
      });
      const error = await assertRejects(() => agent.evaluate(), Error);
      assertStringIncludes(error.message, "1 did not run (case-10)");
    },
  );
});

test("eval: a case that had the whole time and ran out of it has failed", async () => {
  const cases = [{ name: "one", question: "Q" }];
  await withAgent(
    evalsWith(cases, { ...LOOK, limits: { seconds: 1 } }),
    web({ runModel: () => new Promise(() => {}) }),
    async (agent) => {
      agent.script(uses({ host: "a" }));
      await agent.evaluate({ failOnFailure: false });
      const [{ cases: [one] }] = reports(agent.saved);
      assertEquals(one.status, "failed");
      assertStringIncludes(one.reason!, "its time limit");
    },
  );
});

test("eval: arguments for a mocked tool of swamp's own are checked too", async () => {
  const caller = web({
    tools: () => [{
      name: "data_query",
      description: "",
      inputSchema: {
        type: "object",
        properties: { predicate: { type: "string" } },
        required: ["predicate"],
      },
    }],
  });
  const cases = [{ name: "one", question: "Q", mocks: { data_query: "CAN" } }];
  await withAgent(
    evalsWith(cases, { reads: { resources: ["data:*"] } }),
    caller,
    async (agent) => {
      agent.script(
        uses({ predicate: 3 }, "data_query"),
        uses({ predicate: "true" }, "data_query"),
        says("done"),
      );
      await agent.evaluate();
      assert(!agent.asked[1].text.includes("CAN"));
      assertStringIncludes(agent.asked[2].text, "CAN");
      const [{ cases: [one] }] = reports(agent.saved);
      assertEquals(one.toolCalls.map(({ ok }) => ok), [false, true]);
      assertEquals(caller.read, []);
    },
  );
});

test("ask and eval: what was paid for is kept when the access can't be closed", async () => {
  const cases = [{ name: "one", question: "Q", assert: ["true"] }];
  const caller = web({
    close: () => {
      throw new Error("SECRETWHY");
    },
  });
  await withAgent(evalsWith(cases), caller, async (agent) => {
    agent.script(says("A"));
    await agent.ask({ question: "Q" });
    const [one] = answers(agent.saved);
    assertEquals([one.status, one.answer], ["answered", "A"]);
    assert(one.costUsd > 0);
    assertStringIncludes(agent.logged.join(), "SECRETWHY");
    agent.logged.length = 0;
    await agent.evaluate();
    assertEquals(statuses(reports(agent.saved)[0]), ["passed"]);
    assertStringIncludes(agent.logged.join(), "SECRETWHY");
    assert(!JSON.stringify([...agent.saved]).includes("SECRETWHY"));
  });
});

test("eval: a case that breaks takes no other with it, and counts in full", async () => {
  const cases = ["one", "two"].map((name) => ({ name, question: name }));
  await withAgent(evalsWith(cases), web(), async (agent) => {
    agent.script(says("A"));
    const logged: string[] = [];
    await agent.evaluate({ failOnFailure: false }, {
      logger: {
        info: (message, values) => {
          if (message.includes("model call") && values.name === "one") {
            throw new Error("SECRETWHY");
          }
        },
        warn: (_, values) => void logged.push(JSON.stringify(values)),
      },
    });
    const [report] = reports(agent.saved);
    assertEquals(statuses(report), ["failed", "passed"]);
    assert(!JSON.stringify(report).includes("SECRETWHY"));
  });
});

test("eval: with no time left to start, it says that and saves nothing", async () => {
  await withAgent(
    evalsWith([{ name: "one", question: "Q" }], { limits: { seconds: 1 } }),
    web({
      request: () =>
        new Promise((resolve) =>
          setTimeout(
            () => resolve({ ok: false, code: "cancelled", message: "ended" }),
            1100,
          )
        ),
    }),
    async (agent) => {
      await assertRejects(
        () => agent.evaluate(),
        Error,
        "ran out of time before any case could start",
      );
      assertEquals([agent.asked, reports(agent.saved)], [[], []]);
    },
  );
});

test("eval: a cancelled one saves nothing", async () => {
  await withAgent(
    evalsWith([{ name: "one", question: "Q" }]),
    web({ runModel: () => new Promise(() => {}) }),
    async (agent) => {
      agent.script(uses({ host: "a" }));
      await assertRejects(
        () => agent.evaluate({}, { signal: AbortSignal.timeout(200) }),
        Error,
        "The eval was cancelled",
      );
      assertEquals(reports(agent.saved), []);
    },
  );
});

test("eval: the key is in nothing it saves, logs or says", async () => {
  await withAgent(
    evalsWith([{ name: "one", question: "Q", assert: ["false"] }]),
    web(),
    async (agent) => {
      agent.script(() =>
        Response.json({
          type: "error",
          error: { type: "invalid_request_error", message: `bad ${KEY}` },
        }, { status: 400 })
      );
      const error = await assertRejects(() => agent.evaluate(), Error);
      const all = [[...agent.saved], agent.logged, error.message, error.stack];
      assertEquals(reports(agent.saved)[0].cases[0].status, "failed");
      assert(!JSON.stringify(all).includes(KEY));
    },
  );
});

Deno.test("expired: conversations and reports are not shown, but still deleted by their ids", async () => {
  const [old, late, gone, report] = [
    newAnswerId(),
    newAnswerId(),
    newAnswerId(),
    newReportId(),
  ];
  const all = kept({
    [old]: saved("user:ann"),
    [late]: saved("user:ann", old),
    [gone]: saved("user:ann"),
    [report]: {
      askedBy: "user:ann",
      startedAt: "2026-12-29T00:00:00.000Z",
      provider: "anthropic",
      model: "m",
      passed: 0,
      failed: 0,
      notRun: 0,
      costUsd: 0,
      estimated: false,
      seconds: 1,
      cases: [],
    },
  }, (name) => name !== late);
  const ann = all.as("user:ann");
  const { methods } = behavior;
  await methods.conversations.execute({ skip: 0 }, ann);
  await methods.conversation.execute({ id: late }, ann);
  await methods.eval_reports.execute({ skip: 0 }, ann);
  const [list, one, reports] = all.written.map(([, data]) => data) as [
    { conversations: { id: string; turns: number }[] },
    { id: string; turns: { id: string }[] },
    { reports: unknown[] },
  ];
  assertEquals(list.conversations.map(({ id, turns }) => [id, turns]), [
    [late, 1],
  ]);
  assertEquals([one.id, one.turns.map(({ id }) => id)], [late, [late]]);
  assertEquals(reports.reports, []);
  for (const id of [old, gone]) {
    await assertRejects(
      () => methods.conversation.execute({ id }, ann),
      Error,
      "It may have expired",
    );
  }
  await assertRejects(
    () => methods.eval_report.execute({ id: report }, ann),
    Error,
    "It may have expired",
  );
  // nobody has to see an answer to have it deleted
  await methods.delete_conversation.execute({ id: late }, ann);
  assertEquals([...all.store.keys()], [gone, report]);
  await methods.delete_conversation.execute({ id: gone }, ann);
  await methods.delete_eval_report.execute({ id: report }, ann);
  assertEquals(all.store.size, 0);
});

Deno.test("eval reports: list, read and delete only one's own", async () => {
  const [anns, bobs] = [1, 2].map(newReportId);
  const report = (askedBy: string) => ({
    askedBy,
    startedAt: "2026-12-29T00:00:00.000Z",
    provider: "anthropic",
    model: "m",
    passed: 0,
    failed: 0,
    notRun: 0,
    costUsd: 0,
    estimated: false,
    seconds: 1,
    cases: [],
  });
  const all = kept({
    [anns]: report("user:ann"),
    [bobs]: report("user:bob"),
    [newAnswerId()]: saved("user:ann"),
  });
  const { eval_reports, eval_report, delete_eval_report } = behavior.methods;
  const ann = all.as("user:ann");
  await eval_reports.execute({ skip: 0 }, ann);
  await eval_report.execute({ id: anns }, ann);
  assertEquals(all.written.map(([spec]) => spec), [
    "evalReports",
    "ownEvalReport",
  ]);
  for (const [spec, data] of all.written) {
    const { schema, lifetime } =
      behavior.resources[spec as "evalReports" | "ownEvalReport"];
    schema.parse(data);
    assertEquals(lifetime, "ephemeral");
    assert(!JSON.stringify(data).includes(bobs));
  }
  for (const method of [eval_report, delete_eval_report]) {
    await assertRejects(
      () => method.execute({ id: bobs }, ann),
      Error,
      "no eval report",
    );
    await assertRejects(() => method.execute({ id: anns }, all.as(undefined)));
  }
  await delete_eval_report.execute({ id: anns }, ann);
  assertEquals([all.store.has(anns), all.store.size], [false, 2]);
  // swamp marks all that a behavior saved after a method of kind delete
  assertEquals(delete_eval_report.kind, "action");
  // no agent may have this one as a tool
  assertEquals(behavior.methods.eval.kind, "action");
});

Deno.test("source: one way to read, one place that runs a method, and the key stays in the adapters", async () => {
  const dir = new URL("./", import.meta.url);
  const lib = new URL("./_lib/ai_agent/", dir);
  const sources = new Map<string, string>();
  for (const at of [dir, lib, new URL("./providers/", lib)]) {
    for await (const { name, isFile } of Deno.readDir(at)) {
      if (isFile && name.endsWith(".ts") && !name.endsWith("_test.ts")) {
        sources.set(name, await Deno.readTextFile(new URL(name, at)));
      }
    }
  }
  assert(sources.size > 15);
  const having = (pattern: RegExp) =>
    [...sources].filter(([, text]) => pattern.test(text)).map(([name]) => name)
      .sort();
  assertEquals(
    having(
      /readModelData|findResource|dataRepository|definitionRepository|vaultService|dataQueryService|repoDir|Deno\.|node:/,
    ),
    ["address.ts", "swamp_ai_agent.ts"],
  );
  // only to look a model's address up
  assertEquals(sources.get("address.ts")!.match(/Deno\.|node:[\w/]+/g), [
    "node:dns/promises",
  ]);
  // only for what an eval's cases say before swamp puts values in
  assertEquals(
    sources.get("swamp_ai_agent.ts")!.match(
      /readModelData|findResource|dataRepository|definitionRepository[^;]*|vaultService|dataQueryService|repoDir|Deno\.|node:|\bsaved\b[.!]\w+\.?\w*/g,
    )?.map((found) => found.replaceAll(/\s+/g, " ")),
    [
      "definitionRepository: { findByName( type: unknown, name: string, ): Promise<{ readonly globalArguments: Record<string, unknown> } | null>",
      "definitionRepository.findByName( modelType, definition.name, )",
      "saved.globalArguments.evals",
    ],
  );
  // each query is for the records of whoever is asking
  assertEquals(having(/queryData/), ["swamp_ai_agent.ts"]);
  assertEquals(
    sources.get("swamp_ai_agent.ts")!.match(/queryData\([^;]*/g)?.map((
      found,
    ) => found.replaceAll(/\s+/g, " ")),
    [
      "queryData(predicate: string, select?: string): Promise<readonly unknown[]>",
      "queryData(predicate: string, select?: string): Promise<readonly unknown[]>",
      "queryData( ownAnswersQuery(definition.name, askedBy), TIMES, ) as readonly (Timed & { readonly name: string })[]",
      "queryData(queryFor(definition.name, initiatedBy))",
      "queryData(notesQuery(definition.name), NOTE) as readonly Note[]",
      "queryData(traceQuery(name, id)) : []",
    ],
  );
  assertEquals(having(/\.runModel\(/), ["tools.ts"]);
  assertEquals(having(/\.readResource\(/), ["ready.ts", "swamp_ai_agent.ts"]);
  assertEquals(having(/\bfetch\(/), [
    "ai_sdk.ts",
    "anthropic.ts",
    "price_catalog.ts",
  ]);
  assertEquals(having(/apiKey/), [
    "ai_sdk.ts",
    "anthropic.ts",
    "config.ts",
    "gateway.ts",
    "openai.ts",
    "openai_compatible.ts",
    "ready.ts",
  ]);
});

const SAMPLED = { temperature: 0.2, seed: 7 };
const OWN = {
  ...ROUTER,
  apiKey: undefined,
  price: "free",
  maxOutputTokens: 4000,
};
const refusesSeed: Reply = (body) =>
  JSON.parse(body).seed === undefined
    ? (compatibleReply(COUNTED) as (body: string) => Response)(body)
    : Response.json({ error: { message: "seed" } }, { status: 400 });

test("sampling: the record has what was set and what wasn't used, answered or not", async () => {
  const [plain] = await asked(OWN, compatibleReply(COUNTED));
  assertEquals(
    ["sampling", "samplingUnused", "note"].filter((name) => name in plain),
    [],
  );
  // a server may ignore them, but that is told in the README, not each time
  const [used] = await asked(
    { ...OWN, ...SAMPLED },
    compatibleReply(COUNTED),
  );
  assertEquals(
    [used.sampling, used.samplingUnused, used.note],
    [SAMPLED, undefined, undefined],
  );
  const [without, log] = await asked({ ...OWN, ...SAMPLED }, refusesSeed);
  assertEquals(
    [without.status, without.sampling, without.samplingUnused],
    ["answered", SAMPLED, ["seed"]],
  );
  assertStringIncludes(without.note!, "Not used for all of this answer: seed.");
  assertStringIncludes(log, without.note!);
  const [failed] = await asked({ ...OWN, ...SAMPLED }, refusesSeed, {
    limits: { modelCalls: 1 },
  });
  assertEquals([failed.status, failed.samplingUnused], ["limit", ["seed"]]);
  assertStringIncludes(failed.reason!, "did not accept seed");
});

test("records that 2026.12.30.2 saved can still be read", () => {
  const spent = { costUsd: 0.002, estimated: false, seconds: 1.2 };
  const model = {
    provider: "openai-compatible",
    model: "some/model",
    priceFrom: "setting",
    servedBy: "127.0.0.1",
  };
  const answer = {
    question: "Q",
    askedBy: "user:ann",
    askedAt: "2026-12-30T10:00:00.000Z",
    status: "answered",
    answer: "A",
    modelCalls: 1,
    toolCalls: [],
    inputTokens: 1000,
    outputTokens: 10,
    ...model,
    ...spent,
  };
  assertEquals<unknown>(AnswerSchema.parse(answer), answer);
  const report = {
    askedBy: "user:ann",
    startedAt: "2026-12-30T10:00:00.000Z",
    passed: 1,
    failed: 0,
    notRun: 0,
    cases: [],
    ...model,
    ...spent,
  };
  assertEquals<unknown>(EvalReportSchema.parse(report), report);
  return Promise.resolve();
});

test("sampling: an answer that went without a setting can be followed up", async () => {
  await withAgent(
    { ...LOOK, model: { ...OWN, ...SAMPLED } },
    web(),
    async (agent) => {
      agent.script(refusesSeed);
      await agent.ask({ question: "One" });
      const [{ id }] = answers(agent.saved);
      await agent.ask({ question: "Two", after: id });
      assertEquals(answers(agent.saved).map(({ status }) => status), [
        "answered",
        "answered",
      ]);
      // each question finds out for itself
      assertEquals(
        agent.asked.map(({ text }) => JSON.parse(text).seed),
        [7, undefined, 7, undefined],
      );
    },
  );
});

test("sampling: a case still passes without a setting, and the report says so", async () => {
  const reportOf = async (model: Record<string, unknown>, reply: Reply) => {
    let report;
    await withAgent(
      {
        ...evalsWith([
          { name: "one", question: "Q" },
          { name: "two", question: "Q" },
        ]),
        model,
      },
      web(),
      async (agent) => {
        agent.script(reply);
        await agent.evaluate();
        report = [...agent.saved].filter(([name]) => name.startsWith("eval-"))
          .map(([, data]) => EvalReportSchema.parse(data))[0];
      },
    );
    return report! as ReturnType<typeof EvalReportSchema.parse>;
  };
  const without = await reportOf({ ...OWN, ...SAMPLED }, refusesSeed);
  assertEquals(
    [without.passed, without.sampling, without.samplingUnused],
    [2, SAMPLED, ["seed"]],
  );
  for (const { note } of without.cases) assertStringIncludes(note!, "seed");
  assertStringIncludes(without.samplingNote!, "can ignore");

  // refused in one case only: the other may still have been ignored
  let refused = 0;
  const once = await reportOf(
    { ...OWN, seed: 7 },
    (body) =>
      JSON.parse(body).seed !== undefined && refused++ === 0
        ? Response.json({ error: { message: "seed" } }, { status: 400 })
        : (compatibleReply(COUNTED) as (body: string) => Response)(body),
  );
  assertEquals([once.passed, once.samplingUnused], [2, ["seed"]]);
  assertStringIncludes(once.samplingNote!, "can ignore");
  const gated = await reportOf({ ...GATEWAY, seed: 7 }, gatewayReply());
  assertStringIncludes(gated.samplingNote!, "can ignore");

  // neither where all of them are known not to be used, nor where none is set
  const none = await reportOf({ ...OWN, seed: 7 }, refusesSeed);
  assertEquals([none.passed, none.samplingNote], [2, undefined]);
  const plain = await reportOf(OWN, compatibleReply(COUNTED));
  assertEquals([plain.sampling, plain.samplingNote], [undefined, undefined]);
  // Anthropic refuses what it doesn't take
  const direct = await reportOf(SAMPLED, says("A"));
  assertEquals(
    [direct.passed, direct.samplingUnused, direct.samplingNote],
    [2, ["temperature", "seed"], undefined],
  );
  const older = { ...LIST.data[0], id: "anthropic/claude-sonnet-4.6" };
  LIST.data.push(older);
  try {
    const taken = await reportOf(
      { id: "claude-sonnet-4-6", temperature: 0.2 },
      says("A"),
    );
    assertEquals(
      [taken.passed, taken.sampling, taken.samplingUnused, taken.samplingNote],
      [2, { temperature: 0.2 }, undefined, undefined],
    );
  } finally {
    LIST.data.splice(LIST.data.indexOf(older), 1);
  }
});

const KEEPS = { ...LOOK, trace: { toolResults: true } };
const SECRET = 'mAdeUp"secret\nof two lines';
const knows = { redactor: fakeRedactor({ stored: [SECRET] }) };
const traces = (saved: Map<string, Record<string, unknown>>) =>
  [...saved].filter(([name]) => name.startsWith("trace-")).map((
    [name, data],
  ) => ({ name, ...TraceSchema.parse(data) }));
const finds = (mark: string) =>
  web({
    runModel: () =>
      Promise.resolve({
        ok: true,
        resources: [{
          kind: "resource",
          specName: "found",
          name: "one",
          attributes: { mark, inside: JSON.stringify({ mark }) },
        }],
      }),
  });
const WHY: Content = [...says("MODELTEXT"), ...uses({ host: "a" })];

test("trace: every answer has its steps, and no text of a tool or the model", async () => {
  // the setting off, and as it is without one
  for (const trace of [undefined, { toolResults: false }]) {
    await withAgent({ ...LOOK, trace }, finds("TOOLTEXT"), async (agent) => {
      agent.script(WHY, says("DONE"));
      await agent.ask({ question: "Q" }, knows);
      const [answer] = answers(agent.saved);
      assertEquals(answer.steps?.map(({ kind }) => kind), [
        "model",
        "tool",
        "model",
      ]);
      assertEquals([answer.trace, traces(agent.saved)], [undefined, []]);
      assert(!/TOOLTEXT|MODELTEXT/.test(JSON.stringify([...agent.saved])));
    });
  }
});

test("trace: kept only when an admin turned it on, masked, and out of the log", async () => {
  await withAgent(KEEPS, finds(SECRET), async (agent) => {
    agent.script(WHY, says("DONE"));
    await agent.ask({ question: "Q" }, knows);
    const [answer] = answers(agent.saved);
    const [trace] = traces(agent.saved);
    assertEquals([trace.answer, trace.askedBy], [answer.id, "user:ann"]);
    assertEquals(trace.entries.map(({ step }) => step), [0, 1]);
    assertEquals(trace.entries[0].text, "MODELTEXT");
    assertStringIncludes(trace.entries[1].text!, "***");
    assert(!JSON.stringify(trace).includes("mAde"));
    // before the answer, which says for how long
    assertEquals([...agent.saved.keys()].slice(-2), [trace.name, answer.id]);
    assertEquals([answer.trace, agent.times.get(trace.name)?.lifetime], [
      "7d",
      "7d",
    ]);
    assert(!/MODELTEXT|mAde|\*\*\*/.test(agent.logged.join("\n")));
  });
});

test("trace: nothing is kept where it can't be masked, and the answer is", async () => {
  const { redact, redactLog } = fakeRedactor({});
  for (const redactor of [undefined, { redact, redactLog }]) {
    await withAgent(KEEPS, finds("TOOLTEXT"), async (agent) => {
      agent.script(WHY, says("DONE"));
      await agent.ask({ question: "Q" }, { redactor });
      assertEquals(traces(agent.saved), []);
      assertEquals(answers(agent.saved)[0].status, "answered");
      assertStringIncludes(agent.logged.join("\n"), "20261229.165459.0");
      assert(!/TOOLTEXT|MODELTEXT/.test(JSON.stringify([...agent.saved])));
    });
  }
});

test("trace: goes with an answer that is not kept, and one of a limit has it", async () => {
  for (const keepAnswersFor of ["job", "workflow"]) {
    await withAgent({ ...KEEPS, keepAnswersFor }, web(), async (agent) => {
      agent.script(WHY, says("DONE"));
      // nobody's workflow asks
      await agent.ask({ question: "Q" }, knows);
      assertEquals(traces(agent.saved), []);
      const tagOverrides = { workflowId: "w", workflowRunId: "r" };
      agent.script(WHY, says("DONE"));
      await agent.ask({ question: "Q" }, { ...knows, tagOverrides });
      const [trace] = traces(agent.saved);
      assertEquals(agent.times.get(trace.name)?.lifetime, keepAnswersFor);
    });
  }
  const limits = { modelCalls: 1 };
  await withAgent({ ...KEEPS, limits }, web(), async (agent) => {
    agent.script(WHY);
    await assertRejects(() => agent.ask({ question: "Q" }, knows));
    assertEquals(answers(agent.saved)[0].trace, "7d");
    assertEquals(traces(agent.saved)[0].entries.length, 2);
  });
});

/** a context whose writes swamp changes, as a workflow's step can */
const changing = (
  saved: Map<string, Record<string, unknown>>,
  spec: string,
  over: { lifetime?: string; suffix?: string; fails?: boolean },
): Partial<AskContext> => ({
  ...knows,
  writeResource: (to, name, data, overrides) => {
    const mine = to === spec ? over : {};
    if (mine.fails) return Promise.reject(new Error("DISKFULL"));
    const as = name + (mine.suffix ?? "");
    saved.set(as, data);
    return Promise.resolve({
      name: as,
      metadata: { lifetime: mine.lifetime ?? overrides?.lifetime },
    });
  },
});

test("trace: is taken back when swamp keeps it or the answer otherwise than asked", async () => {
  for (const spec of ["trace", "answer"]) {
    for (
      const over of [{ lifetime: "ephemeral" }, { lifetime: "1y" }, {
        suffix: "-eu",
      }]
    ) {
      await withAgent(KEEPS, web(), async (agent) => {
        agent.script(WHY, says("DONE"));
        await agent.ask({ question: "Q" }, changing(agent.saved, spec, over));
        const names = [...agent.saved.keys()];
        assertEquals(names.filter((name) => name.startsWith("trace")), []);
        assertEquals(
          names.filter((name) => name.startsWith("answer")).length,
          1,
        );
        assertStringIncludes(
          agent.logged.join("\n"),
          "is not kept: a workflow's",
        );
        // nor does the answer say so, which everything else of it is still in
        const [one] = answers(agent.saved);
        assertEquals([one.answer, one.trace], ["DONE", undefined]);
        assertEquals(one.steps?.length, 3);
      });
    }
  }
});

test("trace: an answer is not lost when it can't be saved a second time", async () => {
  await withAgent(KEEPS, web(), async (agent) => {
    agent.script(WHY, says("DONE"));
    const over = changing(agent.saved, "answer", { lifetime: "1y" });
    let writes = 0;
    await agent.ask({ question: "Q" }, {
      ...over,
      writeResource: (spec, ...rest) =>
        spec === "answer" && ++writes === 2
          ? Promise.reject(new Error("DISKFULL"))
          : over.writeResource!(spec, ...rest),
    });
    assertEquals(writes, 2);
    assertEquals(answers(agent.saved).map(({ answer }) => answer), ["DONE"]);
    assertStringIncludes(agent.logged.join("\n"), "still says that");
  });
});

test("trace: an answer that is kept as asked is saved once", async () => {
  await withAgent(KEEPS, web(), async (agent) => {
    agent.script(WHY, says("DONE"));
    const over = changing(agent.saved, "answer", {});
    const writes: string[] = [];
    await agent.ask({ question: "Q" }, {
      ...over,
      writeResource: (spec, ...rest) => {
        writes.push(spec);
        return over.writeResource!(spec, ...rest);
      },
    });
    assertEquals(writes.filter((spec) => spec === "answer").length, 1);
    assertEquals(answers(agent.saved)[0].trace, "7d");
  });
});

test("trace: one that can't be saved or deleted never costs the answer", async () => {
  await withAgent(KEEPS, web(), async (agent) => {
    agent.script(WHY, says("DONE"));
    const { saved } = agent;
    await agent.ask(
      { question: "Q" },
      changing(saved, "trace", { fails: true }),
    );
    assertEquals(answers(saved).map(({ trace }) => trace), [undefined]);
    assertStringIncludes(
      agent.logged.join("\n"),
      "could not be kept: DISKFULL",
    );
    agent.script(WHY, says("DONE"));
    await agent.ask({ question: "Q" }, {
      ...changing(saved, "trace", { lifetime: "1y" }),
      deleteResource: () => Promise.reject(new Error("no")),
    });
    assertEquals(answers(saved).length, 2);
    assertStringIncludes(agent.logged.join("\n"), "could not be deleted");
  });
});

test("trace: is taken back when its answer can't be saved", async () => {
  await withAgent(KEEPS, web(), async (agent) => {
    agent.script(WHY, says("DONE"));
    await assertRejects(
      () =>
        agent.ask(
          { question: "Q" },
          changing(agent.saved, "answer", { fails: true }),
        ),
      Error,
      "DISKFULL",
    );
    assertEquals(
      [...agent.saved.keys()].filter((name) => name !== "price"),
      [],
    );
  });
});

test("trace: an eval keeps none", async () => {
  const over = { ...evalsWith([{ name: "one", question: "Q" }]), ...KEEPS };
  await withAgent(over, web(), async (agent) => {
    agent.script(WHY, says("DONE"));
    await agent.evaluate({}, knows);
    assertEquals(traces(agent.saved), []);
    assert(!JSON.stringify([...agent.saved]).includes("MODELTEXT"));
  });
});

const kepts = (answer: string, askedBy = "user:ann") => ({
  answer,
  askedBy,
  entries: [{ step: 1, text: "SECRETRESULT" }],
});

Deno.test("trace: opens only your own, and only while its answer is there", async () => {
  const [mine, bobs, gone, old] = [1, 2, 3, 4].map(newAnswerId);
  const all = kept({
    [mine]: saved("user:ann"),
    [old]: saved("user:ann"),
    [bobs]: saved("user:bob"),
    [traceNameOf(mine)]: kepts(mine),
    [traceNameOf(bobs)]: kepts(bobs, "user:bob"),
    [traceNameOf(gone)]: kepts(gone),
    [traceNameOf(old)]: kepts(old),
  }, (name) => name === old);
  const { trace } = behavior.methods;
  await trace.execute({ id: mine }, all.as("user:ann"));
  const [[spec, data]] = all.written;
  assertEquals([spec, data], ["ownTrace", {
    answer: mine,
    entries: kepts(mine).entries,
  }]);
  assertEquals(behavior.resources.ownTrace.lifetime, "ephemeral");
  behavior.resources.ownTrace.schema.parse(data);
  assertEquals(all.logged, []);
  const refusals = new Set<string>();
  for (
    const id of [
      bobs,
      gone,
      old,
      newAnswerId(),
      traceNameOf(mine),
      'x" || true',
    ]
  ) {
    const { message } = await assertRejects(
      () => trace.execute({ id }, all.as("user:ann")),
      Error,
    );
    refusals.add(message);
  }
  assertEquals(refusals.size, 1);
  await assertRejects(() => trace.execute({ id: mine }, all.as(undefined)));
  // an agent can only be given read and list methods
  assertEquals(trace.kind, "action");
});

Deno.test("delete: a trace goes before its answer, wherever it stops", async () => {
  const [a, b, bobs] = [1, 2, 3].map(newAnswerId);
  const [ofA, ofB, ofBob] = [a, b, bobs].map(traceNameOf);
  for (let done = 0; done < 4; done++) {
    const all = kept({
      [a]: saved("user:ann"),
      [b]: saved("user:ann", a),
      [bobs]: saved("user:bob"),
      [ofA]: kepts(a),
      [ofB]: kepts(b),
      [ofBob]: kepts(bobs, "user:bob"),
    }, (name) => name === ofA);
    const again = () =>
      behavior.methods.delete_conversation.execute(
        { id: b },
        all.as("user:ann"),
      );
    all.failAfter(done);
    await assertRejects(again, Error, "the disk is full");
    // no trace is ever without its answer
    assertEquals(all.store.has(ofA) && !all.store.has(a), false);
    assertEquals(all.store.has(ofB) && !all.store.has(b), false);
    all.failAfter(Infinity);
    await again();
    assertEquals([...all.store.keys()], [bobs, ofBob]);
  }
});

Deno.test("delete: also traces that were left without an answer, once old", async () => {
  const [one, other, late, bobs] = [1, 2, 3, 4].map(newAnswerId);
  const all = kept({
    [one]: saved("user:ann"),
    [other]: saved("user:ann"),
    [bobs]: saved("user:bob"),
    [traceNameOf(other)]: kepts(other),
    [traceNameOf(bobs)]: kepts(bobs, "user:bob"),
    "trace-left": kepts(newAnswerId()),
    "trace-left-by-bob": kepts(newAnswerId(), "user:bob"),
    "trace-new": kepts(newAnswerId()),
  }, (name) => name !== "trace-new" && name.startsWith("trace"));
  all.onQuery((nth) => {
    // after the first look at what there is
    if (nth !== 2) return;
    all.store.set(late, saved("user:ann", one));
    all.store.set(traceNameOf(late), kepts(late));
  });
  await behavior.methods.delete_conversation.execute(
    { id: one },
    all.as("user:ann"),
  );
  assertEquals([...all.store.keys()], [
    other,
    bobs,
    traceNameOf(other),
    traceNameOf(bobs),
    "trace-new",
  ]);
});

Deno.test("delete: goes on when swamp's cleanup was first, and stops when a trace is still there", async () => {
  const id = newAnswerId();
  const trace = traceNameOf(id);
  const failing = (isGone: boolean) => {
    const all = kept({ [id]: saved("user:ann"), [trace]: kepts(id) });
    all.onDelete((name) => {
      if (name !== trace) return;
      if (isGone) all.store.delete(name);
      throw new Error("NOTHERE");
    });
    const run = () =>
      behavior.methods.delete_conversation.execute({ id }, all.as("user:ann"));
    return { all, run };
  };
  const gone = failing(true);
  await gone.run();
  assertEquals([...gone.all.store.keys()], []);
  const there = failing(false);
  await assertRejects(there.run, Error, "NOTHERE");
  // so the same id finishes it
  assertEquals([...there.all.store.keys()], [id, trace]);
});

Deno.test("delete: is done although what another question left can't be deleted", async () => {
  const id = newAnswerId();
  const all = kept({
    [id]: saved("user:ann"),
    "trace-left": kepts(newAnswerId()),
    "trace-more": kepts(newAnswerId()),
  }, (name) => name.startsWith("trace"));
  all.onDelete((name) => {
    if (name === "trace-left") throw new Error("NOTNOW");
  });
  await behavior.methods.delete_conversation.execute(
    { id },
    all.as("user:ann"),
  );
  assertEquals([...all.store.keys()], ["trace-left"]);
  assertEquals(all.written.map(([, data]) => data), [{ answers: 1 }]);
  assertStringIncludes(all.logged.join("\n"), "NOTNOW");
});

test("eval: a method's canned nothing is told as a real one", async () => {
  for (const nothing of [{}, [], "", " ", null, "null", "{}"]) {
    const one = { name: "one", question: "Q", mocks: { look: nothing } };
    await withAgent(evalsWith([one]), web(), async (agent) => {
      agent.script(uses({ host: "a" }), says("done"));
      await agent.evaluate();
      assertStringIncludes(agent.asked[1].text, "Nothing came back");
    });
  }
  const some = { name: "one", question: "Q", mocks: { look: { a: 0 } } };
  await withAgent(evalsWith([some]), web(), async (agent) => {
    agent.script(uses({ host: "a" }), says("done"));
    await agent.evaluate();
    assert(!agent.asked[1].text.includes("Nothing came back"));
  });
});

/** may do all that an offer needs */
const offered = (over: Parameters<typeof fakeCaller>[1] = {}) => {
  const caller = web(over);
  return {
    ...caller,
    me: {
      ...caller.me,
      request:
        ((type, payload) =>
          type === "access.can-i"
            ? Promise.resolve({ ok: true, payload: { callerMay: "yes" } })
            : caller.me.request(type, payload)) as typeof caller.me.request,
    },
  };
};
type Agent = Parameters<Parameters<typeof withAgent>[2]>[0];
const ROOMY = { ...LOOK, limits: { costUsd: 1, seconds: 60 } };
const MASKS = { redactor: fakeRedactor({}) };
const IN_APP = { ...MASKS, runtimeTags: { "swamp.app": "agent-chat" } };

/** asks the same of some hosts, and gives the last answer's id */
async function askOf(
  agent: Agent,
  hosts: readonly string[],
  as?: Partial<AskContext>,
): Promise<string> {
  for (const host of hosts) {
    agent.script(uses({ host }), says(`${host} has SEEN and MORE.`));
    await agent.ask({ question: `How is ${host}?` }, { ...MASKS, ...as });
  }
  return answers(agent.saved).at(-1)!.id;
}
const OFFER = "workflow create <name> --from helper.draft";
const offers = (agent: Agent) =>
  agent.logged.filter((line) => line.includes(OFFER)).length;

test("offer: on the third time, after the answer, and the draft is the asker's alone", async () => {
  await withAgent(ROOMY, offered(), async (agent) => {
    await askOf(agent, ["a", "b"]);
    assertEquals(offers(agent), 0);
    const id = await askOf(agent, ["c"]);
    assertEquals(offers(agent), 1);
    const at = (text: string) =>
      agent.logged.findIndex((line) => line.includes(text));
    assert(at("c has SEEN") < at(OFFER));
    const { turns } = await agent.withId("conversation", id) as {
      turns: { offer?: string }[];
    };
    assertStringIncludes(turns[0].offer!, `id=${id}`);
    const first = await agent.withId("draft", id);
    assertEquals(Object.keys(first).sort(), ["warnings", "workflow"]);
    // what is shown is what is saved
    assertEquals(await agent.withId("draft", id), first);

    const refusal = async (id: string, as: Partial<AskContext>) =>
      (await assertRejects(() => agent.withId("draft", id, as), Error)).message;
    const theirs = await refusal(id, { initiatedBy: "user:bob" });
    assertEquals(theirs, await refusal(newAnswerId(), {}));
    await assertRejects(
      () => agent.withId("offer_workflow", id, { initiatedBy: "user:bob" }),
      Error,
      "You have no conversation with that id",
    );
    agent.times.get(`draft-${id}`)!.createdAt = LONG_AGO;
    assertEquals(await refusal(id, {}), theirs);
  });
});

test("offer: an app gets the answer alone, and then asks for the offer", async () => {
  await withAgent(ROOMY, offered(), async (agent) => {
    const id = await askOf(agent, ["a", "b", "c"], IN_APP);
    assertEquals([offers(agent), agent.saved.has(`draft-${id}`)], [0, false]);
    const offer = await agent.withId("offer_workflow", id, IN_APP);
    assertEquals([offer.offered, offer.times], [true, 3]);
    assertStringIncludes(String(offer.command), `id=${id}`);
    // the second time it is there already
    const asked = agent.asked.length;
    assertEquals(await agent.withId("offer_workflow", id, IN_APP), offer);
    assertEquals(agent.asked.length, asked);
  });
});

test("offer: none when it is off, in a workflow, for a service, or without the rights", async () => {
  const workflow = { tagOverrides: { workflowRunId: "r" } };
  for (
    const [over, caller, as] of [
      [{ offerWorkflows: false }, offered(), {}],
      [{ keepAnswersFor: "ephemeral" }, offered(), {}],
      [{}, offered(), workflow],
      [{}, offered(), { initiatedBy: "service:nightly" }],
      [{}, web(), {}],
    ] as const
  ) {
    await withAgent({ ...ROOMY, ...over }, caller, async (agent) => {
      const id = await askOf(agent, ["a", "b", "c"], as);
      const { offered } = await agent.withId("offer_workflow", id, {
        ...MASKS,
        ...as,
      });
      assertEquals([offers(agent), offered], [0, false]);
      const names = [...agent.saved.keys()];
      assert(!names.some((name) => /^(draft|attempt)-/.test(name)), `${names}`);
    });
  }
});

test("offer: whatever fails after the answer, the answer stands and the log quotes nothing", async () => {
  const fails: Partial<AskContext> = {
    readResource: (name) =>
      name.startsWith("attempt")
        ? Promise.reject(new Error("SECRETVALUE"))
        : Promise.resolve(null),
  };
  await withAgent(ROOMY, offered(), async (agent) => {
    await askOf(agent, ["a", "b"]);
    const id = await askOf(agent, ["c"], fails);
    assertEquals(answers(agent.saved).length, 3);
    assertEquals([offers(agent), agent.saved.has(`draft-${id}`)], [0, false]);
    const log = agent.logged.join("\n");
    assert(!log.includes("SECRETVALUE"), log);
    assertStringIncludes(log, "No workflow is offered for this");
  });
});

test("draft: refused once a tool points elsewhere, or saved workflows are off", async () => {
  const caller = offered();
  await withAgent(ROOMY, caller, async (agent) => {
    const id = await askOf(agent, ["a", "b", "c"]);
    const settings = (over: Record<string, unknown>) => ({
      globalArgs: SettingsSchema.parse({
        model: { provider: "anthropic", id: "claude-test-1", apiKey: KEY },
        instructions: "OTHER",
        ...ROOMY,
        ...over,
      }),
    });
    // other instructions change nothing that a workflow runs
    await agent.withId("draft", id, settings({}));
    const [tool] = LOOK.tools;
    await assertRejects(
      () =>
        agent.withId(
          "draft",
          id,
          settings({ tools: [{ ...tool, arguments: { depth: 1 } }] }),
        ),
      Error,
      "tools have changed",
    );
    await assertRejects(() =>
      agent.withId("draft", id, settings({ offerWorkflows: false }))
    );
    const { closed } = caller.state;
    await agent.withId("draft", id);
    assertEquals(caller.state.closed, closed + 1);
  });
});

Deno.test("delete: a draft goes before its answer, and one without an answer once old", async () => {
  const [a, bobs, gone, recent] = [1, 2, 3, 4].map(newAnswerId);
  for (let done = 0; done < 2; done++) {
    const all = kept({
      [a]: saved("user:ann"),
      [bobs]: saved("user:bob"),
      [`draft-${a}`]: {},
      [`draft-${bobs}`]: {},
      [`draft-${gone}`]: {},
      [`draft-${recent}`]: {},
    }, (name) => name === `draft-${gone}`);
    const again = () =>
      behavior.methods.delete_conversation.execute(
        { id: a },
        all.as("user:ann"),
      );
    all.failAfter(done);
    await assertRejects(again, Error, "the disk is full");
    assert(all.store.has(a), "the answer went first");
    all.failAfter(Infinity);
    await again();
    assertEquals([...all.store.keys()], [
      bobs,
      `draft-${bobs}`,
      `draft-${recent}`,
    ]);
  }
});

test("draft: it goes no later than its answer, and not without it", async () => {
  await withAgent(ROOMY, offered(), async (agent) => {
    const id = await askOf(agent, ["a", "b", "c"], IN_APP);
    // the answer is a day from its end
    const old = Date.now() - 29 * 24 * 60 * 60 * 1000;
    agent.times.get(id)!.createdAt = new Date(old).toISOString();
    await agent.withId("offer_workflow", id, IN_APP);
    const { lifetime } = agent.times.get(`draft-${id}`)!;
    assert(["1439m", "1440m"].includes(lifetime!), lifetime);
    const missing = (await assertRejects(
      () => agent.withId("draft", newAnswerId()),
      Error,
    )).message;
    for (
      const end of [
        () => agent.times.get(id)!.createdAt = LONG_AGO,
        () => agent.times.delete(id),
      ]
    ) {
      await agent.withId("draft", id);
      const before = { ...agent.times.get(id)! };
      end();
      await assertRejects(() => agent.withId("draft", id), Error, missing);
      agent.times.set(id, before);
    }
  });
});

test("offer: one that is there is offered again only while it can be used", async () => {
  const caller = offered();
  let may = "yes";
  const { request } = caller.me;
  caller.me.request = (type, payload) =>
    type === "access.can-i"
      ? Promise.resolve({ ok: true, payload: { callerMay: may } })
      : request(type, payload);
  await withAgent(ROOMY, caller, async (agent) => {
    const id = await askOf(agent, ["a", "b", "c"]);
    const isOffered = async (as: Partial<AskContext> = {}) =>
      (await agent.withId("offer_workflow", id, { ...MASKS, ...as })).offered;
    assertEquals(await isOffered(), true);
    may = "no";
    assertEquals(await isOffered(), false);
    may = "yes";
    const [tool] = LOOK.tools;
    const globalArgs = SettingsSchema.parse({
      model: { provider: "anthropic", id: "claude-test-1", apiKey: KEY },
      instructions: "I",
      ...ROOMY,
      tools: [{ ...tool, arguments: { depth: 1 } }],
    });
    assertEquals(await isOffered({ globalArgs }), false);
  });
});
