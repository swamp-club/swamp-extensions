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

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { ModelCallError, type ModelMessage } from "../provider.ts";
import { createOpenAIProvider } from "./openai.ts";
import { withEnv } from "../../../../../testing/env.ts";
import {
  assertModelProviderConformance,
  assertOutputWithinHeld,
  assertUsageNeverUndercounts,
  type ScriptedReply,
  type ScriptedService,
} from "../../../../../testing/provider_conformance.ts";

const KEY = "sk-test-key";

Deno.test("createOpenAIProvider: never allows more output than was held, thinking included", async () => {
  const sent = await assertOutputWithinHeld(
    "openai",
    (baseUrl) => createOpenAIProvider({ apiKey: KEY, baseUrl }),
    ({ max_output_tokens }) => max_output_tokens,
  );
  assert(sent.some(({ body }) => body.reasoning !== undefined));
});

const MODEL = "gpt-6.2-sol";
const INCOMPLETE = {
  done: null,
  length: { reason: "max_output_tokens" },
  refused: { reason: "content_filter" },
};
const CALL = {
  model: MODEL,
  instructions: "I",
  rule: "R",
  messages: [{ from: "caller", text: "Q" }] as ModelMessage[],
  tools: [],
  maxOutputTokens: 2000,
};
const signal = () => new AbortController().signal;

interface Received {
  readonly text: string;
  readonly headers: Headers;
}

function message(...content: Record<string, unknown>[]) {
  return { type: "message", id: "msg_1", role: "assistant", content };
}

function response(output: unknown[], over: Record<string, unknown> = {}) {
  return {
    id: "resp_1",
    object: "response",
    created_at: 1,
    model: MODEL,
    status: "completed",
    output,
    ...over,
  };
}

/** a local server that speaks as much of the Responses API as the adapter uses */
async function withOpenAI(
  script: readonly (ScriptedReply | { readonly raw: unknown })[],
  use: (
    service: ScriptedService & { requests: Received[]; url: string },
  ) => Promise<void>,
): Promise<void> {
  const requests: Received[] = [];
  const release = Promise.withResolvers<void>();
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (req) => {
      requests.push({ text: await req.text(), headers: req.headers });
      const reply = script[requests.length - 1];
      if (reply === undefined) return new Response(null, { status: 418 });
      if (reply === "hang") {
        await release.promise;
        return new Response();
      }
      if (reply === "drop") {
        return new Response(
          new ReadableStream({ start: (c) => c.error(new Error("cut")) }),
        );
      }
      if ("raw" in reply) return Response.json(reply.raw);
      if ("redirect" in reply) {
        return new Response(null, {
          status: 307,
          headers: { location: reply.redirect },
        });
      }
      if ("status" in reply) {
        return Response.json({
          error: {
            type: "some_error",
            message: "no",
            ...reply.error,
            code: null,
          },
        }, {
          status: reply.status,
          headers: reply.retryAfterSeconds === undefined
            ? {}
            : { "retry-after": String(reply.retryAfterSeconds) },
        });
      }
      const { text, toolCalls = [], finish, usage } = reply;
      return Response.json(response([
        ...(text === undefined
          ? []
          : [message({ type: "output_text", text, annotations: [] })]),
        ...toolCalls.map(({ id, tool, json }, i) => ({
          type: "function_call",
          id: `fc_${i}`,
          call_id: id,
          name: tool,
          arguments: json,
        })),
      ], {
        incomplete_details: INCOMPLETE[finish],
        // here the cached tokens are part of the input
        ...(usage === null ? {} : {
          usage: {
            input_tokens: usage.input + usage.cacheRead + usage.cacheWrite,
            input_tokens_details: {
              cached_tokens: usage.cacheRead,
              cache_write_tokens: usage.cacheWrite,
            },
            output_tokens: usage.output,
            output_tokens_details: { reasoning_tokens: usage.output - 1 },
          },
        }),
      }));
    },
  );
  const url = `http://127.0.0.1:${server.addr.port}/v1`;
  try {
    await use({
      provider: createOpenAIProvider({
        apiKey: KEY,
        baseUrl: url,
      }),
      model: MODEL,
      received: () => requests.map(({ text }) => text),
      requests,
      url,
    });
  } finally {
    release.resolve();
    await server.shutdown();
  }
}

// the SDK's fetch keeps connections open between calls
const PROVIDER_TEST = { sanitizeResources: false, sanitizeOps: false };

Deno.test({
  name: "createOpenAIProvider: does what the runtime relies on",
  ...PROVIDER_TEST,
  fn: () => assertModelProviderConformance(withOpenAI),
});

Deno.test({
  name:
    "createOpenAIProvider: sends reasoning back unchanged, keeps nothing at OpenAI and picks the priced tier",
  ...PROVIDER_TEST,
  fn: () => {
    const reasoning = {
      type: "reasoning",
      id: "rs_1",
      encrypted_content: "SEALED",
      summary: [],
    };
    const looked = {
      type: "function_call",
      id: "fc_1",
      call_id: "t1",
      name: "look",
      arguments: "{}",
    };
    return withOpenAI([
      { raw: response([reasoning, looked]) },
      { text: "x", finish: "done", usage: null },
    ], async ({ provider, requests }) => {
      const call = {
        ...CALL,
        effort: "low" as const,
        tools: [{
          name: "look",
          description: "d",
          inputSchema: { type: "object", properties: {} },
        }],
        signal: signal(),
      };
      const turn = await provider.call(call);
      await provider.call({
        ...call,
        messages: [...call.messages, { from: "model", turn }, {
          from: "tools",
          results: [{ callId: "t1", tool: "look", ok: true, text: "R" }],
        }],
      });
      const [first, second] = requests.map(({ text }) => JSON.parse(text));
      const sent = second.input.slice(first.input.length);
      assertEquals(
        sent.map((item: Record<string, unknown>) => item.type),
        ["reasoning", "function_call", "function_call_output"],
      );
      assertEquals(sent[0].encrypted_content, "SEALED");
      // or the provider can't read the earlier turns from its cache
      assertEquals(second.input.slice(0, first.input.length), first.input);
      assertEquals(second.tools, first.tools);
      assertEquals(first.store, false);
      assertEquals(first.service_tier, "default");
      assertEquals(first.include, ["reasoning.encrypted_content"]);
      assertEquals(first.reasoning, { effort: "low" });
      assertEquals(first.max_output_tokens, 2000);
      // strict would make the model fill in every optional argument
      assertEquals(first.tools[0].strict, false);
      for (const refused of ["temperature", "top_p", "stream"]) {
        assertEquals(refused in first, false, refused);
      }
      assertEquals(requests[0].headers.get("authorization"), `Bearer ${KEY}`);
    });
  },
});

Deno.test({
  name:
    "createOpenAIProvider: has what questions share cached, apart from the rule and the question",
  ...PROVIDER_TEST,
  fn: async () => {
    const mark = { prompt_cache_breakpoint: { mode: "explicit" } };
    const apart = [[{ type: "input_text", text: "I", ...mark }], "R"];
    const joined = ["I\n\nR"];
    for (
      const [model, system] of [
        ["gpt-5.6", apart],
        ["gpt-6-sol", apart],
        ["gpt-6.2-sol", apart],
        ["gpt-10.1", apart],
        // these refuse the mark, and cache by themselves
        ["gpt-5-2025-08-07", joined],
        // the SDK doesn't know this one, and would send the mark
        ["gpt-5.3-codex", joined],
        ["gpt-5.5-pro", joined],
        ["gpt-4o", joined],
        ["o3", joined],
        ["gpt-oss-120b", joined],
      ] as const
    ) {
      await withOpenAI(
        [{ text: "x", finish: "done", usage: null }],
        async ({ provider, requests }) => {
          await provider.call({ ...CALL, model, signal: signal() });
          const { input } = JSON.parse(requests[0].text);
          assertEquals(
            input.map(({ content }: { content: unknown }) => content),
            [...system, [{ type: "input_text", text: "Q" }]],
            model,
          );
        },
      );
    }
  },
});

Deno.test({
  name: "createOpenAIProvider: no usage makes a call look cheaper",
  ...PROVIDER_TEST,
  fn: () =>
    assertUsageNeverUndercounts(
      (usage, use) =>
        withOpenAI([{
          raw: response([
            message({ type: "output_text", text: "A", annotations: [] }),
          ], { usage }),
        }], use),
      [
        {
          name: "cached input and reasoning are parts of the totals",
          usage: {
            input_tokens: 1000,
            input_tokens_details: {
              cached_tokens: 400,
              cache_write_tokens: 500,
            },
            output_tokens: 100,
            output_tokens_details: { reasoning_tokens: 80 },
          },
          charged: 2490,
        },
        {
          name: "no details",
          usage: { input_tokens: 1000, output_tokens: 100 },
          charged: 3000,
        },
        {
          name: "a long prompt, most of it cached",
          usage: {
            input_tokens: 300_000,
            input_tokens_details: { cached_tokens: 290_000 },
            output_tokens: 1000,
          },
          charged: 113_000,
        },
        {
          name: "more reasoning than output",
          usage: {
            input_tokens: 1000,
            output_tokens: 100,
            output_tokens_details: { reasoning_tokens: 500 },
          },
          charged: 7000,
        },
        {
          name: "more cached than there was input",
          usage: {
            input_tokens: 1000,
            input_tokens_details: { cached_tokens: 2000 },
            output_tokens: 100,
          },
          charged: "worst case",
        },
        { name: "none", usage: undefined, charged: "worst case" },
        {
          name: "no output",
          usage: { input_tokens: 1000 },
          charged: "worst case",
        },
        {
          name: "less than nothing",
          usage: { input_tokens: 1000, output_tokens: -100 },
          charged: "worst case",
        },
      ],
    ),
});

Deno.test({
  name:
    "createOpenAIProvider: a failure inside an accepted reply may have been charged",
  ...PROVIDER_TEST,
  fn: () =>
    withOpenAI([{
      raw: response([], {
        status: "failed",
        error: {
          type: "server_error",
          code: "server_error",
          message: "broke",
          param: null,
        },
      }),
    }], async ({ provider }) => {
      const error = await assertRejects(
        () => provider.call({ ...CALL, signal: signal() }),
        ModelCallError,
      );
      assertEquals([error.failure, error.free], ["unreachable", false]);
      assert(!error.message.includes("broke"));
    }),
});

Deno.test({
  name: "createOpenAIProvider: a refusal in the reply's text is a refusal",
  ...PROVIDER_TEST,
  fn: () =>
    withOpenAI([{
      raw: response([message({ type: "refusal", refusal: "I can't" })]),
    }], async ({ provider }) => {
      const turn = await provider.call({ ...CALL, signal: signal() });
      assertEquals(turn.finish, "refused");
    }),
});

Deno.test({
  name: "createOpenAIProvider: a regional address is priced as regional",
  ...PROVIDER_TEST,
  fn: async () => {
    const real = globalThis.fetch;
    const asked: string[] = [];
    globalThis.fetch = (input) => {
      asked.push(String(input));
      return Promise.resolve(Response.json(response([], {
        usage: { input_tokens: 1, output_tokens: 1 },
      })));
    };
    try {
      const regionAt = async (baseUrl?: string) => {
        const provider = createOpenAIProvider({
          apiKey: KEY,
          baseUrl,
        });
        const turn = await provider.call({ ...CALL, signal: signal() });
        assertEquals(
          provider.mayBeRegional,
          turn.usage?.region !== undefined,
        );
        return turn.usage?.region;
      };
      assertEquals(await regionAt("https://eu.api.openai.com/v1"), "eu");
      assertEquals(await regionAt(), undefined);
      assertEquals(asked, [
        "https://eu.api.openai.com/v1/responses",
        "https://api.openai.com/v1/responses",
      ]);
    } finally {
      globalThis.fetch = real;
    }
  },
});

Deno.test({
  name: "createOpenAIProvider: takes no address or key from the environment",
  ...PROVIDER_TEST,
  fn: () =>
    withOpenAI([], async (elsewhere) => {
      await withOpenAI(
        [{ text: "x", finish: "done", usage: null }],
        async ({ provider, requests }) => {
          await withEnv({
            OPENAI_BASE_URL: elsewhere.url,
            OPENAI_API_KEY: "from-the-environment",
          }, async () => {
            await provider.call({ ...CALL, signal: signal() });
          });
          assertEquals(
            requests[0].headers.get("authorization"),
            `Bearer ${KEY}`,
          );
        },
      );
      assert(elsewhere.requests.length === 0);
    }),
});
