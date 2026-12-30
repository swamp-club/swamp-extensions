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
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { callOf } from "../../../../testing/routed.ts";
import { withFetch } from "../../../../testing/scripted_server.ts";
import type { QuestionLimits } from "./budget.ts";
import type { ModelCall, ModelProvider } from "./provider.ts";
import { createAnthropicProvider } from "./providers/anthropic.ts";
import { createGatewayProvider } from "./providers/gateway.ts";
import { createOpenAIProvider } from "./providers/openai.ts";
import { createCompatibleProvider } from "./providers/openai_compatible.ts";
import { answerQuestion, type Ended, type Question } from "./question.ts";
import { noteOf } from "./ready.ts";
import {
  type Sampling,
  type SamplingName,
  samplingRefusedIn,
} from "./sampling.ts";

const ALL: Sampling = { temperature: 0.25, topP: 0.75, seed: 7 };
const SECRET = "made-up-secret-Zq8";
const LIMITS: QuestionLimits = {
  costUsd: 1,
  seconds: 30,
  modelCalls: 10,
  toolCalls: 5,
};
const outside = () => Promise.resolve(["1.1.1.1"]);

type Body = Record<string, unknown>;

interface Service {
  readonly provider: ModelProvider;
  /** takes sampling settings, as far as the provider ever does */
  readonly model: string;
  readonly reply: Body;
}

const compatible = (baseUrl: string): Service => ({
  provider: createCompatibleProvider({
    baseUrl,
    apiKey: "k",
    reach: "anywhere",
    lookup: outside,
  }),
  model: "some-maker/some-model",
  reply: {
    choices: [{
      message: { role: "assistant", content: "A" },
      finish_reason: "stop",
    }],
    usage: { prompt_tokens: 100, completion_tokens: 1 },
  },
});

const LITELLM = compatible("https://router.example/v1");
const OPENROUTER = compatible("https://openrouter.ai/api/v1");
const ANTHROPIC: Service = {
  provider: createAnthropicProvider({ apiKey: "k" }),
  model: "claude-sonnet-4-6",
  reply: {
    type: "message",
    id: "msg",
    role: "assistant",
    model: "m",
    content: [{ type: "text", text: "A" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 100, output_tokens: 1, inference_geo: "global" },
  },
};
const OPENAI: Service = {
  provider: createOpenAIProvider({ apiKey: "k" }),
  model: "gpt-4.1",
  reply: {
    id: "resp",
    object: "response",
    created_at: 1,
    model: "m",
    status: "completed",
    output: [{
      type: "message",
      id: "msg",
      role: "assistant",
      content: [{ type: "output_text", text: "A", annotations: [] }],
    }],
    usage: { input_tokens: 100, output_tokens: 1 },
  },
};
const GATEWAY: Service = {
  provider: createGatewayProvider({ apiKey: "k", lookup: outside }),
  model: "openai/gpt-4.1",
  reply: {
    content: [{ type: "text", text: "A" }],
    finishReason: { unified: "stop", raw: "stop" },
    usage: { inputTokens: { total: 100 }, outputTokens: { total: 1 } },
    warnings: [],
  },
};

const refusal = (status: number, message: string) =>
  Response.json({ error: { type: "invalid_request_error", message } }, {
    status,
  });

/** the settings in a request, by the names it has for them */
const samplingIn = (body: Body): Body =>
  Object.fromEntries(
    ["temperature", "topP", "top_p", "seed"].filter((name) => name in body)
      .map((name) => [name, body[name]]),
  );

/** one whole question; `answer` gives what the server says to each request */
async function ask(
  service: Service,
  over: Partial<Question> = {},
  answer: (body: Body, index: number) => Response | undefined = () => undefined,
): Promise<{ ended: Ended; bodies: Body[] }> {
  const bodies: Body[] = [];
  let ended: Ended | undefined;
  await withFetch((_, init) => {
    const body = JSON.parse(String(init.body));
    bodies.push(body);
    return answer(body, bodies.length - 1) ?? Response.json(service.reply);
  }, async () => {
    ended = await answerQuestion({
      text: "Q",
      earlier: { turns: [] },
      instructions: "I",
      provider: service.provider,
      model: service.model,
      sampling: ALL,
      terms: {
        pricing: { input: 1, output: 1, cacheRead: 1, cacheWrite: 1 },
        maxOutputTokens: 8000,
      },
      limits: LIMITS,
      tools: {
        definitions: [],
        accessEnded: () => Promise.resolve(false),
        call: () => Promise.resolve({ ok: true, text: "SEEN" }),
      },
      startedAt: new Date(),
      signal: new AbortController().signal,
      wait: () => Promise.resolve(),
      ...over,
    });
  });
  return { ended: ended!, bodies };
}

const noteFor = (ended: Ended) => noteOf(0, { turns: [] }, ended);

Deno.test("sampling: a request without the settings has none of them, nor a flag for them", async () => {
  for (const service of [ANTHROPIC, OPENAI, GATEWAY, LITELLM, OPENROUTER]) {
    const { ended, bodies } = await ask(service, { sampling: undefined });
    assertEquals([ended.outcome.status, bodies.length], ["answered", 1]);
    assertEquals(samplingIn(bodies[0]), {});
    assertEquals(
      bodies[0].provider,
      service === OPENROUTER ? { data_collection: "deny" } : undefined,
    );
    assertEquals([ended.samplingUnused, noteFor(ended)], [[], undefined]);
  }
});

Deno.test("sampling: each provider gets what it takes in one request, and the rest is told", async () => {
  const NOT = "Current Claude and OpenAI reasoning models don't take these";
  for (
    const [service, model, effort, sent, unused] of [
      [LITELLM, , , { temperature: 0.25, top_p: 0.75, seed: 7 }, []],
      [OPENROUTER, , , { temperature: 0.25, top_p: 0.75, seed: 7 }, []],
      [GATEWAY, , , ALL, []],
      [OPENAI, , , { temperature: 0.25, top_p: 0.75 }, ["seed"]],
      // one that reasons
      [OPENAI, "gpt-5.6-sol", , {}, ["temperature", "topP", "seed"]],
      // it takes one of the two
      [ANTHROPIC, , , { temperature: 0.25 }, ["topP", "seed"]],
      [ANTHROPIC, , "low", {}, ["temperature", "topP", "seed"]],
      [ANTHROPIC, "claude-opus-5-5", , {}, ["temperature", "topP", "seed"]],
      // newer than the SDK
      [ANTHROPIC, "claude-opus-5-6", , {}, ["temperature", "topP", "seed"]],
    ] as [
      Service,
      string | undefined,
      Question["effort"],
      Body,
      SamplingName[],
    ][]
  ) {
    const { ended, bodies } = await ask(service, {
      model: model ?? service.model,
      effort,
    });
    assertEquals([ended.outcome.status, bodies.length], ["answered", 1]);
    assertEquals(samplingIn(bodies[0]), sent, model);
    assertEquals(ended.samplingUnused, unused, model);
    const note = noteFor(ended);
    if (unused.length === 0) assertEquals(note, undefined);
    else {
      assertStringIncludes(
        note!,
        `Not used for all of this answer: ${unused.join(", ")}.`,
      );
      assertStringIncludes(note!, NOT);
    }
  }
});

Deno.test("sampling: a value the SDK changed counts as not used", async () => {
  const unused = new Set<SamplingName>();
  await withFetch(() => Response.json(ANTHROPIC.reply), async () => {
    await ANTHROPIC.provider.call(callOf(ANTHROPIC.model, {
      sampling: { temperature: 1.5 },
      onSamplingUnused: (names) => names.forEach((name) => unused.add(name)),
    }));
  });
  assertEquals([...unused], ["temperature"]);
});

Deno.test("sampling: a setting refused by name is left out, for the rest of the question", async () => {
  for (
    const [service, status, written] of [
      [LITELLM, 400, "seed"],
      [LITELLM, 422, "Seed"],
      [LITELLM, 400, "sampling\nseed"],
      [GATEWAY, 400, "seed"],
      [OPENROUTER, 400, "seed"],
    ] as const
  ) {
    const { ended, bodies } = await ask(
      service,
      {
        // the first answer is in the wrong form, so there is a call after it
        check: ((left) => () =>
          left-- > 0
            ? { ok: false as const, problem: "P" }
            : { ok: true as const, output: 1 })(1),
      },
      ({ seed }) =>
        seed === undefined
          ? undefined
          : refusal(status, `Unsupported: ${written}`),
    );
    assertEquals(ended.outcome.status, "answered");
    assertEquals(
      bodies.map(({ seed }) =>
        seed
      ),
      [7, undefined, undefined],
    );
    assertEquals(bodies.map(({ temperature }) => temperature), [
      0.25,
      0.25,
      0.25,
    ]);
    assertEquals([ended.modelCalls, ended.samplingUnused], [3, ["seed"]]);
    // a refusal is free
    assertEquals([ended.spend.inputTokens, ended.estimated], [200, false]);
  }
});

Deno.test("sampling: a server that refuses them one by one is asked at most three times more", async () => {
  const one = ({ temperature, top_p, seed }: Body) =>
    temperature !== undefined
      ? refusal(400, "temperature")
      : top_p !== undefined
      ? refusal(400, "top_p")
      : seed !== undefined
      ? refusal(400, "seed")
      : undefined;
  const { ended, bodies } = await ask(LITELLM, {}, one);
  assertEquals([ended.outcome.status, bodies.length], ["answered", 4]);
  assertEquals(ended.samplingUnused, ["temperature", "topP", "seed"]);

  // one that names them whatever it is sent
  const { ended: stubborn, bodies: tried } = await ask(
    LITELLM,
    {},
    () => refusal(400, "temperature, top_p and seed"),
  );
  assertEquals(tried.length, 2);
  assertEquals(stubborn.outcome, {
    status: "failed",
    code: "model_rejected",
    reason: "The model provider openai-compatible did not accept the request",
  });
});

Deno.test("sampling: any other refusal is told as it is, after one call", async () => {
  for (
    const [service, sampling, status, message] of [
      [LITELLM, ALL, 400, "no such thing"],
      // it was not in the request
      [LITELLM, { seed: 7 }, 400, "temperature"],
      [LITELLM, undefined, 400, "temperature"],
      [OPENAI, ALL, 400, "seed"],
      // it can mean anything
      [LITELLM, ALL, 404, "seed"],
      [LITELLM, ALL, 409, "seed"],
      [OPENROUTER, undefined, 404, "No endpoints found"],
    ] as const
  ) {
    const { ended, bodies } = await ask(
      service,
      { sampling },
      () => refusal(status, message),
    );
    assertEquals(
      [bodies.length, ended.outcome.status],
      [1, "failed"],
      `${status} ${message}`,
    );
  }
});

Deno.test("sampling: asking again keeps to the limits, and the reason names the setting", async () => {
  const refuse = () => refusal(400, "temperature is not supported");
  const { ended, bodies } = await ask(LITELLM, {
    limits: { ...LIMITS, modelCalls: 1 },
  }, refuse);
  assertEquals([bodies.length, ended.outcome.status], [1, "limit"]);
  assertEquals(
    "reason" in ended.outcome && ended.outcome.reason,
    "The model provider openai-compatible did not accept temperature, and the question reached its limit on model calls before it could be asked without",
  );

  // a limit that has nothing to do with the refusal before it
  const { ended: later } = await ask(LITELLM, {
    limits: { ...LIMITS, modelCalls: 2 },
    check: () => ({ ok: false, problem: "P" }),
  }, (_, index) => index === 0 ? refuse() : undefined);
  assertEquals(
    "reason" in later.outcome && later.outcome.reason,
    "The question reached its limit on model calls before there was an answer",
  );

  // the clock passes the limit while the first call is under way
  const startedAt = new Date();
  let late = false;
  const { ended: slow, bodies: once } = await ask(LITELLM, {
    startedAt,
    now: () => new Date(startedAt.getTime() + (late ? 31_000 : 0)),
  }, () => {
    late = true;
    return refuse();
  });
  assertEquals([once.length, slow.outcome.status], [1, "limit"]);
  assertStringIncludes(
    "reason" in slow.outcome ? slow.outcome.reason : "",
    "temperature, and the question reached its time limit",
  );
});

Deno.test("sampling: every way a refusal may write a name, in whatever form it comes", async () => {
  for (const written of ["top_p", "topP", "top-p", "top p", "TOP_P"]) {
    const { ended } = await ask(
      LITELLM,
      {},
      ({ top_p }) =>
        top_p === undefined ? undefined : refusal(400, `no ${written}`),
    );
    assertEquals(
      [ended.outcome.status, ended.samplingUnused],
      ["answered", ["topP"]],
      written,
    );
  }
  const { ended } = await ask(
    LITELLM,
    {},
    ({ seed }) =>
      seed === undefined
        ? undefined
        : Response.json({ detail: "Unsupported:\nseed" }, { status: 422 }),
  );
  assertEquals(ended.samplingUnused, ["seed"]);
});

Deno.test("sampling: a request that an error repeats is not a refusal of its settings", () => {
  const sent = {
    model: "m",
    temperature: 0.2,
    top_p: 0.9,
    seed: 7,
    response_format: { type: "json_schema", json_schema: { name: "seed" } },
    messages: [{ role: "user", content: "What temperature is it? A {seed}?" }],
    tools: [{ function: { name: "look", description: "A temperature" } }],
  };
  const text = JSON.stringify(sent);
  const python = text.replaceAll('"', "'");
  const [message] = sent.messages;
  for (
    const body of [
      { detail: [{ loc: ["body", "model"], msg: "No such", input: sent }] },
      { detail: [{ loc: ["body", "messages", 0], input: message }] },
      { detail: [{ loc: ["body", 0, "content"], input: message.content }] },
      { error: { message: "Too long", at: message } },
      { error: { message: "Too long", request: sent } },
      { error: { message: "Too long" }, body: text },
      { error: { message: "Too long", ...sent } },
      { error: { message: `No such model: ${text}. Try another` } },
      { error: { message: `No such model: ${python}` } },
      {
        error: {
          metadata: {
            raw: '{"detail":[{"loc":["content"],"input":"What temperature?"}]}',
          },
        },
      },
      // cut off by the server
      { error: { message: `Failed: ${text.slice(0, -90)}` } },
      { error: { message: "Failed", metadata: { raw: `{"sent":${text}}` } } },
    ]
  ) {
    assertEquals(
      samplingRefusedIn("Too long", JSON.stringify(body)),
      [],
      JSON.stringify(body),
    );
  }
  // the same errors, when they are about a setting
  for (
    const body of [
      { detail: [{ loc: ["body", "seed"], msg: "Extra", input: sent }] },
      { detail: "seed: not permitted" },
      { error: { message: "Bad value", param: "seed" } },
      { error: { message: "Unsupported value: 'seed' does not support 7" } },
      { error: { message: "No support for parameters: {'seed': 7}, for m" } },
      { error: { message: `No {"seed": 7} in ${text}` } },
      { error: { message: "No", metadata: { raw: '{"detail":"no seed"}' } } },
      { error: { unsupported: { seed: 7 } } },
      { errors: { seed: ["not supported"] } },
      { messages: ["seed is not supported"] },
      { message: `seed is not supported: ${text}` },
      { message: `In ${text}: seed is not supported` },
      { message: "seed is not supported", ...sent },
      { validation: { body: { keys: ["seed"], message: "not allowed" } } },
      { request: "seed is not allowed" },
      { input: { seed: "not allowed" } },
    ]
  ) {
    assertEquals(
      samplingRefusedIn("Bad Request", JSON.stringify(body)),
      ["seed"],
      JSON.stringify(body),
    );
  }
  assertEquals(samplingRefusedIn("no seed", ""), ["seed"]);
  assertEquals(samplingRefusedIn("", "<p>no seed</p>"), ["seed"]);
  assertEquals(samplingRefusedIn("", String.raw`Unsupported:\nseed`), ["seed"]);
});

Deno.test("sampling: a very long or deep error is read in no time", () => {
  const started = performance.now();
  samplingRefusedIn("", "\\".repeat(1_000_000));
  samplingRefusedIn("", `'messages'${" ".repeat(1_000_000)}`);
  samplingRefusedIn("", "{".repeat(1_000_000) + "'messages':");
  samplingRefusedIn("", "[".repeat(100_000) + "]".repeat(100_000));
  assert(performance.now() - started < 2000);
});

Deno.test("sampling: a question that fails still says what its requests went without", async () => {
  const { ended } = await ask(
    ANTHROPIC,
    { model: "claude-opus-5-5" },
    () => refusal(529, "busy"),
  );
  assertEquals(
    [ended.outcome.status, ended.samplingUnused],
    ["failed", ["temperature", "topP", "seed"]],
  );
});

Deno.test("sampling: a server's words are only searched, never told", async () => {
  for (const modelCalls of [1, 10]) {
    const { ended } = await ask(
      LITELLM,
      { limits: { ...LIMITS, modelCalls } },
      () => refusal(400, `temperature ${SECRET}`),
    );
    assert(!JSON.stringify([ended, noteFor(ended)]).includes(SECRET));
  }
});

Deno.test("sampling: the gateway's warnings are heard, whatever their form", async () => {
  const warned = (warnings: unknown[]) => () =>
    Response.json({ ...GATEWAY.reply, warnings });
  for (
    const [warnings, unused] of [
      [[{ type: "unsupported", feature: "temperature" }], ["temperature"]],
      [[{ type: "unsupported", feature: "topP" }], ["topP"]],
      [[{ type: "other", message: "top_p and seed were ignored" }], [
        "topP",
        "seed",
      ]],
      // it was used, in another way
      [[{ type: "compatibility", feature: "temperature" }], []],
      [[{ type: "unsupported", feature: "toolChoice" }, null, 1, {}], []],
    ] as const
  ) {
    const { ended, bodies } = await ask(GATEWAY, {}, warned([...warnings]));
    assertEquals([ended.outcome.status, bodies.length], ["answered", 1]);
    assertEquals(ended.samplingUnused, [...unused]);
  }
});

Deno.test("sampling: OpenRouter must use hosts that take them, and is asked once more without if it has none", async () => {
  const { ended, bodies } = await ask(
    OPENROUTER,
    {},
    (_, index) => index === 0 ? refusal(404, "No endpoints found") : undefined,
  );
  assertEquals(ended.outcome.status, "answered");
  assertEquals(bodies.map(({ provider }) => provider), [
    { data_collection: "deny", require_parameters: true },
    { data_collection: "deny" },
  ]);
  assertEquals(samplingIn(bodies[1]), {});
  assertEquals(ended.samplingUnused, ["temperature", "topP", "seed"]);
  for (const sampling of [{ temperature: 0 }, { topP: 1 }, { seed: 0 }]) {
    const { bodies: [body] } = await ask(OPENROUTER, { sampling });
    assertEquals(
      (body.provider as Body).require_parameters,
      true,
      JSON.stringify(sampling),
    );
  }

  // the 404 was about something else
  const { ended: gone, bodies: twice } = await ask(
    OPENROUTER,
    {},
    () => refusal(404, "no such model"),
  );
  assertEquals([twice.length, gone.outcome.status], [2, "failed"]);
});

Deno.test("sampling: Anthropic's free count is not asked about them", async () => {
  let counted: Body | undefined;
  const call: ModelCall = callOf(ANTHROPIC.model, { sampling: ALL });
  await withFetch((_, init) => {
    counted = JSON.parse(String(init.body));
    return Response.json({ input_tokens: 5 });
  }, async () => {
    assertEquals(await ANTHROPIC.provider.countInput!(call), 5);
  });
  assertEquals(samplingIn(counted!), {});
});
