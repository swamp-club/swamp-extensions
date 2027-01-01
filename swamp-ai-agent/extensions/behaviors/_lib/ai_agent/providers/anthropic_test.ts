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

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import type { ModelMessage } from "../provider.ts";
import { createAnthropicProvider } from "./anthropic.ts";
import { withEnv } from "../../../../../testing/env.ts";
import {
  assertModelProviderConformance,
  assertOutputWithinHeld,
  assertUsageNeverUndercounts,
  type ScriptedReply,
  type ScriptedService,
} from "../../../../../testing/provider_conformance.ts";

const KEY = "sk-test-key";
const STOP = { done: "end_turn", length: "max_tokens", refused: "refusal" };

interface Received {
  readonly text: string;
  readonly headers: Headers;
}

Deno.test("createAnthropicProvider: never allows more output than was held, thinking included", async () => {
  const sent = await assertOutputWithinHeld(
    "anthropic",
    (baseUrl) => createAnthropicProvider({ apiKey: KEY, baseUrl }),
    ({ max_tokens }) => max_tokens,
  );
  const kinds = new Set(sent.map(({ body, effort, held }) => {
    const { type = "none", budget_tokens: budget = 0 } =
      (body.thinking ?? {}) as { type?: string; budget_tokens?: number };
    if (type === "enabled") {
      assert(budget >= 1024 && held - budget >= 1024, `${budget} of ${held}`);
    }
    return effort === undefined ? "unasked" : type;
  }));
  // or this shows less than it says
  assertEquals(kinds, new Set(["unasked", "enabled", "adaptive", "none"]));
});

/** a local server that speaks as much of the Messages API as the adapter uses */
async function withAnthropic(
  script: readonly (
    | ScriptedReply
    | Record<string, unknown>[]
    | { readonly rawUsage: unknown }
  )[],
  use: (
    service: ScriptedService & { requests: Received[]; url: string },
  ) => Promise<void>,
): Promise<void> {
  const requests: Received[] = [];
  const release = Promise.withResolvers<void>();
  const answer = (content: unknown[], stop: string, usage?: unknown) =>
    Response.json({
      type: "message",
      id: "msg_1",
      role: "assistant",
      model: "claude-opus-5-6",
      content,
      stop_reason: stop,
      stop_sequence: null,
      ...(usage === undefined ? {} : { usage }),
    });
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (req) => {
      requests.push({ text: await req.text(), headers: req.headers });
      const reply = script[requests.length - 1];
      if (reply === undefined) return new Response(null, { status: 418 });
      if (Array.isArray(reply)) {
        return answer([...reply], "tool_use", {
          input_tokens: 10,
          output_tokens: 5,
          inference_geo: "us",
        });
      }
      if (typeof reply === "object" && "rawUsage" in reply) {
        const text = [{ type: "text", text: "A" }];
        return answer(text, "end_turn", reply.rawUsage);
      }
      if (reply === "hang") {
        await release.promise;
        return new Response();
      }
      if (reply === "drop") {
        return new Response(
          new ReadableStream({ start: (c) => c.error(new Error("cut")) }),
        );
      }
      if ("redirect" in reply) {
        return new Response(null, {
          status: 307,
          headers: { location: reply.redirect },
        });
      }
      if ("status" in reply) {
        return Response.json({
          type: "error",
          error: { type: "some_error", message: "no", ...reply.error },
        }, {
          status: reply.status,
          headers: reply.retryAfterSeconds === undefined
            ? {}
            : { "retry-after": String(reply.retryAfterSeconds) },
        });
      }
      const calls = reply.toolCalls ?? [];
      return answer(
        [
          ...(reply.text === undefined
            ? []
            : [{ type: "text", text: reply.text }]),
          ...calls.map(({ id, tool, json }) => ({
            type: "tool_use",
            id,
            name: tool,
            input: JSON.parse(json),
          })),
        ],
        calls.length > 0 ? "tool_use" : STOP[reply.finish],
        reply.usage === null ? undefined : {
          input_tokens: reply.usage.input,
          output_tokens: reply.usage.output,
          cache_read_input_tokens: reply.usage.cacheRead,
          cache_creation_input_tokens: reply.usage.cacheWrite,
        },
      );
    },
  );
  const url = `http://127.0.0.1:${server.addr.port}/v1`;
  try {
    await use({
      provider: createAnthropicProvider({
        apiKey: KEY,
        baseUrl: url,
      }),
      model: "claude-opus-5-6",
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
  name: "createAnthropicProvider: does what the runtime relies on",
  ...PROVIDER_TEST,
  fn: () => assertModelProviderConformance(withAnthropic),
});

Deno.test({
  name:
    "createAnthropicProvider: sends thinking back unchanged, and only what a model takes",
  ...PROVIDER_TEST,
  fn: () =>
    withAnthropic([
      [
        { type: "thinking", thinking: "", signature: "SIGNED" },
        { type: "tool_use", id: "t1", name: "look", input: {} },
      ],
      { text: "x", finish: "done", usage: null },
    ], async ({ provider, requests, model }) => {
      const question: ModelMessage = { from: "caller", text: "Q" };
      const call = {
        model,
        effort: "low" as const,
        instructions: "I",
        rule: "R",
        messages: [question],
        tools: [{
          name: "look",
          description: "d",
          inputSchema: { type: "object", properties: {} },
        }],
        maxOutputTokens: 2000,
        signal: new AbortController().signal,
      };
      const turn = await provider.call(call);
      assertEquals([provider.mayBeRegional, turn.usage?.region], [true, "us"]);
      await provider.call({
        ...call,
        messages: [question, { from: "model", turn }, {
          from: "tools",
          results: [{ callId: "t1", tool: "look", ok: true, text: "R" }],
        }],
      }).catch(() => {});
      const [first, second] = requests.map(({ text }) => JSON.parse(text));
      assertEquals(second.messages[1].content, [
        { type: "thinking", thinking: "", signature: "SIGNED" },
        { type: "tool_use", id: "t1", name: "look", input: {} },
      ]);
      // or the provider can't read the earlier turns from its cache
      assertEquals(second.messages.slice(0, 1), first.messages);
      assertEquals([second.system, second.tools], [first.system, first.tools]);
      assertEquals(first.cache_control, { type: "ephemeral" });
      assertEquals(first.output_config, { effort: "low" });
      assertEquals(first.max_tokens, 2000);
      for (const refused of ["temperature", "top_p", "top_k", "stream"]) {
        assertEquals(refused in first, false, refused);
      }
      assertEquals(requests[0].headers.get("x-api-key"), KEY);
    }),
});

Deno.test({
  name:
    "createAnthropicProvider: has the tools cached apart from the question, and the turns with it",
  ...PROVIDER_TEST,
  fn: async () => {
    const tool = (name: string) => ({
      name,
      description: "d",
      inputSchema: {},
    });
    const cached = { type: "ephemeral" };
    for (
      const [model, names, marks] of [
        ["claude-opus-5-6", ["a", "b", "c"], [undefined, undefined, cached]],
        // thinks to a budget, so its request is made a second time
        ["claude-haiku-4-5", ["a", "b"], [undefined, cached]],
        ["claude-opus-5-6", [], undefined],
      ] as const
    ) {
      await withAnthropic(
        [{ rawUsage: { input_tokens: 1, output_tokens: 1 } }],
        async ({ provider, requests }) => {
          await provider.call({
            model,
            effort: "high",
            instructions: "I",
            rule: "R",
            messages: [{ from: "caller", text: "Q" }],
            tools: names.map(tool),
            maxOutputTokens: 8000,
            signal: new AbortController().signal,
          });
          const body = JSON.parse(requests[0].text);
          assertEquals(
            body.thinking?.type,
            model === "claude-haiku-4-5" ? "enabled" : "adaptive",
          );
          assertEquals(
            body.tools?.map((
              { cache_control }: { cache_control?: unknown },
            ) => cache_control),
            marks,
          );
          assertEquals(body.cache_control, cached);
        },
      );
    }
  },
});

Deno.test({
  name: "createAnthropicProvider: no usage makes a call look cheaper",
  ...PROVIDER_TEST,
  fn: () =>
    assertUsageNeverUndercounts(
      (rawUsage, use) => withAnthropic([{ rawUsage }], use),
      [
        {
          name: "cached input is apart from the rest",
          usage: {
            input_tokens: 100,
            cache_read_input_tokens: 400,
            cache_creation_input_tokens: 500,
            output_tokens: 100,
            inference_geo: "global",
          },
          charged: 4980,
        },
        {
          name: "does not say where",
          usage: { input_tokens: 100, output_tokens: 100 },
          charged: 2640,
        },
        {
          name: "kept in the US",
          usage: { input_tokens: 100, output_tokens: 100, inference_geo: "us" },
          charged: 2640,
        },
        { name: "none", usage: undefined, charged: "worst case" },
        {
          name: "no output",
          usage: { input_tokens: 100 },
          charged: "worst case",
        },
        {
          name: "less than nothing",
          usage: { input_tokens: -5, output_tokens: 100 },
          charged: "worst case",
        },
      ],
    ),
});

Deno.test({
  name: "createAnthropicProvider: takes no address or key from the environment",
  ...PROVIDER_TEST,
  fn: () =>
    withAnthropic([], async (elsewhere) => {
      await withAnthropic(
        [{ text: "x", finish: "done", usage: null }],
        async ({ provider, requests, model }) => {
          await withEnv({
            ANTHROPIC_BASE_URL: elsewhere.url,
            ANTHROPIC_API_KEY: "from-the-environment",
          }, async () => {
            await provider.call({
              model,
              instructions: "I",
              rule: "R",
              messages: [{ from: "caller", text: "Q" }],
              tools: [],
              maxOutputTokens: 2000,
              signal: new AbortController().signal,
            }).catch(() => {});
          });
          assertEquals(requests[0].headers.get("x-api-key"), KEY);
        },
      );
      assert(elsewhere.requests.length === 0);
    }),
});

Deno.test({
  name:
    "createAnthropicProvider: counts the very request it would send, and nothing else goes with it",
  ...PROVIDER_TEST,
  fn: async () => {
    const seen: { path: string; key: string | null; body: unknown }[] = [];
    let reply = () => Response.json({ input_tokens: 4321 });
    const server = Deno.serve(
      { port: 0, hostname: "127.0.0.1", onListen: () => {} },
      async (req) => {
        seen.push({
          path: new URL(req.url).pathname,
          key: req.headers.get("x-api-key"),
          body: await req.json(),
        });
        return reply();
      },
    );
    try {
      const provider = createAnthropicProvider({
        apiKey: KEY,
        baseUrl: `http://127.0.0.1:${server.addr.port}/v1`,
      });
      const call = {
        model: "claude-opus-5-6",
        effort: "low" as const,
        instructions: "I",
        rule: "R",
        messages: [{ from: "caller" as const, text: "Q" }],
        tools: [{ name: "look", description: "d", inputSchema: {} }],
        maxOutputTokens: 2000,
        signal: new AbortController().signal,
      };
      assertEquals(await provider.countInput!(call), 4321);
      await provider.call(call).catch(() => {});
      const [counted, sent] = seen;
      assertEquals(
        [counted.path, sent.path, counted.key],
        ["/v1/messages/count_tokens", "/v1/messages", KEY],
      );
      const { max_tokens, ...rest } = sent.body as Record<string, unknown>;
      assertEquals([max_tokens, counted.body], [2000, rest]);
      for (
        const other of [
          () => Response.json({ error: {} }, { status: 404 }),
          () => Response.json({ input_tokens: -1 }),
          () => Response.json({}),
        ]
      ) {
        reply = other;
        assertEquals(await provider.countInput!(call), undefined);
      }
    } finally {
      await server.shutdown();
    }
  },
});
