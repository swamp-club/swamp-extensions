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
import { ModelCallError } from "../provider.ts";
import { withEnv } from "../../../../../testing/env.ts";
import {
  assertModelProviderConformance,
  assertOutputWithinHeld,
  assertUsageNeverUndercounts,
} from "../../../../../testing/provider_conformance.ts";
import {
  assertFewRefusalsAreFree,
  assertGoneIsNotFree,
  assertStoppedIsFree,
  callOf,
  type OpenRouted,
} from "../../../../../testing/routed.ts";
import {
  type Answered,
  withFetch,
  withScript,
} from "../../../../../testing/scripted_server.ts";
import {
  type CompatibleAccess,
  createCompatibleProvider,
} from "./openai_compatible.ts";
import { gateFor } from "./routed.ts";

const KEY = "made-up-router-key";
const MODEL = "anthropic/claude-opus-5.6";
const ROUTER = "https://openrouter.ai/api/v1";
const FINISH = { done: "stop", length: "length", refused: "content_filter" };
const anywhere = { reach: "anywhere" } as const;
const outside = () => Promise.resolve(["1.1.1.1"]);

const reply = (
  message: Record<string, unknown> = { content: "A" },
  over: Record<string, unknown> = {},
) => ({
  id: "c1",
  model: MODEL,
  choices: [{
    index: 0,
    message: { role: "assistant", ...message },
    finish_reason: "stop",
  }],
  usage: { prompt_tokens: 100, completion_tokens: 1 },
  ...over,
});

const render = ({ text, toolCalls = [], finish, usage }: Answered) => ({
  ...reply(),
  choices: [{
    message: {
      role: "assistant",
      content: text ?? null,
      ...(toolCalls.length === 0 ? {} : {
        tool_calls: toolCalls.map(({ id, tool, json }) => ({
          id,
          type: "function",
          function: { name: tool, arguments: json },
        })),
      }),
    },
    finish_reason: toolCalls.length > 0 ? "tool_calls" : FINISH[finish],
  }],
  usage: usage === null ? undefined : {
    prompt_tokens: usage.input + usage.cacheRead + usage.cacheWrite,
    prompt_tokens_details: {
      cached_tokens: usage.cacheRead,
      cache_write_tokens: usage.cacheWrite,
    },
    completion_tokens: usage.output,
  },
});

const openWith =
  (over: Partial<CompatibleAccess> = {}): OpenRouted => (script, use) =>
    withScript(script, render, (url, requests) =>
      use({
        provider: createCompatibleProvider({
          baseUrl: `${url}/v1`,
          apiKey: KEY,
          ...anywhere,
          ...over,
        }),
        model: MODEL,
        received: () => requests.map(({ text }) => text),
        requests,
      }));
const open = openWith();

/** what OpenRouter is sent, and what is made of its reply */
async function routed(answer: unknown) {
  const seen: Record<string, unknown>[] = [];
  let turn;
  await withFetch((url, { body }) => {
    assertEquals(url, `${ROUTER}/chat/completions`);
    seen.push(JSON.parse(String(body)));
    return Response.json(answer);
  }, async () => {
    turn = await createCompatibleProvider({
      baseUrl: ROUTER,
      apiKey: KEY,
      lookup: outside,
      ...anywhere,
    }).call(callOf(MODEL));
  });
  return {
    sent: seen[0],
    ...turn! as { reportedMicros?: number; servedBy?: string },
  };
}

// the SDK's fetch keeps connections open between calls
const test = (name: string, fn: () => Promise<void>) =>
  Deno.test({ name, fn, sanitizeResources: false, sanitizeOps: false });

test("openai-compatible: does what the runtime relies on", () =>
  assertModelProviderConformance(open, { busyIsFree: false }));

test("openai-compatible: only a refusal that is surely free counts as free", async () => {
  await assertFewRefusalsAreFree(open);
  await assertGoneIsNotFree(
    (baseUrl) => createCompatibleProvider({ baseUrl, ...anywhere }),
    MODEL,
  );
});

test("openai-compatible: never allows more output than was held, thinking included", async () => {
  await assertOutputWithinHeld(
    "openai",
    (baseUrl) => createCompatibleProvider({ baseUrl, ...anywhere }),
    ({ max_tokens }) => max_tokens,
  );
});

test("openai-compatible: no usage makes a call look cheaper", async () => {
  const usage = (input: unknown, output: unknown, more = {}) => ({
    usage: { prompt_tokens: input, completion_tokens: output, ...more },
  });
  const tool = {
    content: null,
    tool_calls: [{ id: "t", function: { name: "look", arguments: "{}" } }],
  };
  await assertUsageNeverUndercounts(
    (given, use) => {
      const { message, ...over } = given as Record<string, unknown>;
      return open([{
        raw: reply(message as Record<string, unknown> | undefined, over),
      }], use);
    },
    [
      {
        name: "cache writes told apart",
        usage: usage(1000, 100, {
          prompt_tokens_details: {
            cached_tokens: 400,
            cache_write_tokens: 500,
          },
        }),
        charged: 400 + 80 + 2500 + 2000,
      },
      {
        name: "no word on cache writes, so all may be one",
        usage: usage(1000, 100),
        charged: 7000,
      },
      {
        name: "more reasoning than output",
        usage: usage(1000, 100, {
          prompt_tokens_details: { cache_write_tokens: 0 },
          completion_tokens_details: { reasoning_tokens: 500 },
        }),
        charged: 14_000,
      },
      {
        name: "more cached than there was input",
        usage: usage(100, 100, {
          prompt_tokens_details: { cached_tokens: 200 },
        }),
        charged: "worst case",
      },
      ...[undefined, null, 0, -5, 1.5].flatMap((none) => [
        {
          name: `input is ${none}`,
          usage: usage(none, 100),
          charged: "worst case" as const,
        },
        ...[{ content: "A" }, tool, { content: "", reasoning: "R" }].map(
          (message) => ({
            name: `output is ${none}`,
            usage: { ...usage(100, none), message },
            charged: "worst case" as const,
          }),
        ),
      ]),
      { name: "none", usage: { usage: undefined }, charged: "worst case" },
      { name: "null", usage: { usage: null }, charged: "worst case" },
      {
        name: "no output, and nothing came",
        usage: {
          ...usage(1000, 0, {
            prompt_tokens_details: { cache_write_tokens: 0 },
          }),
          message: { content: "" },
        },
        charged: 4000,
      },
    ],
  );
});

test("openai-compatible: a prompt that the server cut ends the question", async () => {
  const answered = async (text: string, tokens: unknown, cached = 0) => {
    let said = "whole";
    await open([{
      raw: reply(undefined, {
        usage: {
          prompt_tokens: tokens,
          prompt_tokens_details: { cached_tokens: cached },
          completion_tokens: 5,
        },
      }),
    }], async ({ provider }) => {
      await provider.call(
        callOf(MODEL, { messages: [{ from: "caller", text }] }),
      ).catch((error) => {
        assert(error instanceof ModelCallError);
        assertEquals([error.failure, error.free], ["rejected", false]);
        said = error.message;
      });
    });
    return said;
  };
  // as Ollama 0.40 did with 4,096 tokens of context, whether cached or not
  const long = "filler words here. ".repeat(9000);
  for (const cached of [0, 2049]) {
    const said = await answered(long, 2050, cached);
    assertStringIncludes(said, "cut the agent's prompt");
    assertStringIncludes(said, "OLLAMA_CONTEXT_LENGTH");
    assertStringIncludes(said, "before 0.2.0 counts too few");
  }
  // what it counted when it had room, also for a question asked again
  const short = "filler words here. ".repeat(500);
  assertEquals(await answered(long, 36_034), "whole");
  assertEquals(await answered(short, 2024, 2023), "whole");
  // few tokens, but nothing is missing
  assertEquals(
    await answered((" ".repeat(70) + "x\n").repeat(300), 922),
    "whole",
  );
  // no count is nothing to go by, and costs the most it could
  assertEquals(await answered(long, undefined), "whole");
});

test("openai-compatible: OpenRouter keeps nothing, says what it charged and who answered", async () => {
  const { sent, reportedMicros, servedBy } = await routed(
    reply(undefined, {
      provider: "Some Host",
      usage: { prompt_tokens: 100, completion_tokens: 1, cost: 0.0025 },
    }),
  );
  assertEquals(sent.provider, { data_collection: "deny" });
  assertEquals([reportedMicros, servedBy], [2500, "openrouter.ai (Some Host)"]);
  // with a key of one's own there, its fee and the host's price are apart
  const usage = {
    prompt_tokens: 100,
    completion_tokens: 1,
    cost: 0.0001,
    cost_details: { upstream_inference_cost: 0.002 },
  };
  assertEquals(
    (await routed(reply(undefined, { usage: { ...usage, is_byok: true } })))
      .reportedMicros,
    2100,
  );
  assertEquals((await routed(reply(undefined, { usage }))).reportedMicros, 100);

  // nobody else is asked for it, and what they say of a cost has no known unit
  await open([{
    raw: reply(undefined, { provider: "X", usage: { ...usage, cost: 9 } }),
  }], async ({ provider, requests }) => {
    const turn = await provider.call(callOf(MODEL));
    assertEquals([turn.reportedMicros, turn.servedBy], [
      undefined,
      "127.0.0.1",
    ]);
    assertEquals("provider" in JSON.parse(requests[0].text), false);
  });
});

test("openai-compatible: a key and headers go only if there are some", async () => {
  await openWith({ headers: { "X-Team": "TEAM" } })(
    [{ raw: reply() }],
    async ({ provider, requests }) => {
      await provider.call(callOf(MODEL));
      const [{ headers, path }] = requests;
      assertEquals(path, "/v1/chat/completions");
      assertEquals(
        [headers.get("authorization"), headers.get("x-team")],
        [`Bearer ${KEY}`, "TEAM"],
      );
    },
  );
  await withEnv(
    { OPENAI_API_KEY: "ENV", OPENAI_BASE_URL: "https://env.example" },
    () =>
      openWith({ apiKey: undefined })(
        [{ raw: reply() }],
        async ({ provider, requests }) => {
          await provider.call(callOf(MODEL));
          assertEquals(requests[0].headers.get("authorization"), null);
        },
      ),
  );
});

test("openai-compatible: a request that must not go out is stopped, for free", async () => {
  await openWith({ headers: { "content-type": "text/plain" } })(
    [],
    ({ provider, requests }) =>
      assertStoppedIsFree(provider, MODEL, "already in the request", requests),
  );
  const seen: string[] = [];
  await withFetch((url) => {
    seen.push(url);
    return Response.json(reply());
  }, async () => {
    for (
      const [reach, address, says] of [
        ["anywhere", "169.254.169.254", "metadata"],
        ["private", "1.1.1.1", "private network"],
      ] as const
    ) {
      const provider = createCompatibleProvider({
        baseUrl: "http://model.example/v1",
        reach,
        lookup: () => Promise.resolve([address]),
      });
      await assertStoppedIsFree(provider, MODEL, says, seen);
    }
  });
});

Deno.test("a router's request: only to the agent's address, with headers that are known", async () => {
  const prepare = gateFor({
    baseUrl: "https://a.example/v1",
    reach: "anywhere",
    expected: ["authorization"],
    removed: /^x-gone$/,
    lookup: outside,
  });
  const headers = new Headers({ authorization: "K", "x-gone": "1" });
  await prepare("https://a.example/v1/chat", headers);
  assertEquals([...headers.keys()], ["authorization"]);
  for (
    const [url, name, says] of [
      [
        "https://a.example/v1",
        "x-new",
        "a header that the agent does not know",
      ],
      ["https://b.example/v1", "authorization", "another address"],
      ["http://a.example/v1", "authorization", "another address"],
      ["https://a.example:444/v1", "authorization", "another address"],
    ]
  ) {
    const error = await prepare(url, new Headers({ [name]: "SECRET" }))
      .then(() => undefined, (error) => error);
    assert(error?.free === true && error.message.includes(says), url);
    assert(!error.message.includes("SECRET"));
  }
});
