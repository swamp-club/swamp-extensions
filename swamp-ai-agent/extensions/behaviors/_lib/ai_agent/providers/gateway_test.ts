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

import { assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import { withEnv } from "../../../../../testing/env.ts";
import {
  assertModelProviderConformance,
  assertUsageNeverUndercounts,
} from "../../../../../testing/provider_conformance.ts";
import {
  assertFewRefusalsAreFree,
  assertGoneIsNotFree,
  assertStoppedIsFree,
  callOf,
  failureOf,
  type OpenRouted,
} from "../../../../../testing/routed.ts";
import {
  type Answered,
  withFetch,
  withScript,
} from "../../../../../testing/scripted_server.ts";
import { createGatewayProvider } from "./gateway.ts";

const KEY = "made-up-gateway-key";
const MODEL = "anthropic/claude-opus-5.6";
const FINISH = { done: "stop", length: "length", refused: "content-filter" };

const reply = (over: Record<string, unknown> = {}) => ({
  content: [{ type: "text", text: "A" }],
  finishReason: { unified: "stop", raw: "end_turn" },
  usage: { inputTokens: { total: 10 }, outputTokens: { total: 1 } },
  warnings: [],
  ...over,
});

const render = ({ text, toolCalls = [], finish, usage }: Answered) =>
  reply({
    content: [
      ...(text === undefined ? [] : [{ type: "text", text }]),
      ...toolCalls.map(({ id, tool, json }) => ({
        type: "tool-call",
        toolCallId: id,
        toolName: tool,
        input: json,
      })),
    ],
    finishReason: { unified: FINISH[finish] },
    usage: usage === null ? { inputTokens: {}, outputTokens: {} } : {
      inputTokens: {
        total: usage.input + usage.cacheRead + usage.cacheWrite,
        cacheRead: usage.cacheRead,
        cacheWrite: usage.cacheWrite,
      },
      outputTokens: { total: usage.output },
    },
  });

const open: OpenRouted = (script, use) =>
  withScript(script, render, (url, requests) =>
    use({
      provider: createGatewayProvider({ apiKey: KEY, baseUrl: `${url}/v4/ai` }),
      model: MODEL,
      received: () => requests.map(({ text }) => text),
      requests,
    }));

// the SDK's fetch keeps connections open between calls
const test = (name: string, fn: () => Promise<void>) =>
  Deno.test({ name, fn, sanitizeResources: false, sanitizeOps: false });

test("gateway: does what the runtime relies on", () =>
  assertModelProviderConformance(open, { busyIsFree: false }));

test("gateway: only a refusal that is surely free counts as free", async () => {
  await assertFewRefusalsAreFree(open);
  await assertGoneIsNotFree(
    (baseUrl) => createGatewayProvider({ apiKey: KEY, baseUrl }),
    MODEL,
  );
});

test("gateway: says which providers have a model that its maker's does not", async () => {
  const messageFor = async (message: string, status = 400) => {
    let said = "";
    await open(
      [{ status, error: { type: "invalid_request_error", message } }],
      async ({ provider }) => {
        const error = await failureOf(provider, MODEL);
        assertEquals([error.failure, error.free], ["rejected", true]);
        said = error.message;
      },
    );
    return said;
  };
  const plain = "The model provider gateway did not accept the request";
  // as the gateway wrote it on 2026-12-30
  const from = (names: string) =>
    `No available providers match the 'only' filter: openai. Available providers are: ${names}`;
  assertEquals(
    await messageFor(from("azure, some-cloud")),
    `${plain}. It has this model only from azure, some-cloud, which the agent may not use. An admin can name one in the agent's \`gatewayProviders\`, with its \`price\``,
  );
  // nothing but names is ever shown
  for (const names of ["", "QUOTED", "azure and QUOTED", "azure, -x", ",,"]) {
    const said = await messageFor(from(names));
    assertEquals(said.includes("QUOTED") || said.includes("-x"), false, said);
  }
  assertEquals(await messageFor(from("a b c, azure")), plain);
  assertEquals(await messageFor("something else"), plain);
});

test("gateway: each kind of its own errors keeps its meaning", async () => {
  for (
    const [type, status, failure, free] of [
      ["authentication_error", 401, "credentials", true],
      ["forbidden", 403, "credentials", true],
      ["access_policy_denied", 403, "credentials", true],
      ["insufficient_funds", 402, "billing", true],
      ["rate_limit_exceeded", 429, "rate_limited", true],
      ["invalid_request_error", 400, "rejected", true],
      ["model_not_found", 404, "rejected", true],
      ["not_found", 404, "rejected", true],
      ["failed_dependency", 424, "rejected", false],
      ["internal_server_error", 500, "overloaded", false],
    ] as const
  ) {
    await open([{ status, error: { type } }], async ({ provider }) => {
      const error = await failureOf(provider, MODEL);
      assertEquals([error.failure, error.free], [failure, free], type);
    });
  }
});

test("gateway: no usage or reported cost makes a call look cheaper", async () => {
  const usage = (input: unknown, output: unknown, more = {}) => ({
    usage: {
      inputTokens: { total: input, ...more },
      outputTokens: { total: output },
    },
  });
  await assertUsageNeverUndercounts(
    (over, use) => open([{ raw: reply(over as Record<string, unknown>) }], use),
    [
      {
        name: "cache writes told apart",
        usage: usage(1000, 100, { cacheRead: 400, cacheWrite: 500 }),
        charged: 400 + 80 + 2500 + 2000,
      },
      {
        name: "no word on cache writes, so all may be one",
        usage: usage(1000, 100, { cacheRead: 400 }),
        charged: 600 * 5 + 80 + 2000,
      },
      ...[undefined, null, 0, -5].flatMap((none) => [
        {
          name: `input is ${none}`,
          usage: usage(none, 100),
          charged: "worst case" as const,
        },
        {
          name: `output is ${none}`,
          usage: usage(100, none),
          charged: "worst case" as const,
        },
      ]),
      { name: "none", usage: { usage: undefined }, charged: "worst case" },
      {
        name: "no output, and nothing came",
        usage: { ...usage(1000, 0, { cacheWrite: 0 }), content: [] },
        charged: 4000,
      },
    ],
  );
  const reported = async (gateway: Record<string, unknown>) => {
    let micros: number | undefined;
    await open(
      [{ raw: reply({ providerMetadata: { gateway } }) }],
      async ({ provider }) => {
        micros = (await provider.call(callOf(MODEL))).reportedMicros;
      },
    );
    return micros;
  };
  assertEquals(await reported({ cost: "0.0025" }), 2500);
  assertEquals(await reported({ cost: "0", marketCost: "0.003" }), 3000);
  assertEquals(await reported({ cost: 0.5, marketCost: "0.003" }), 500_000);
  // with what the gateway adds for itself
  assertEquals(await reported({ cost: "0.002", gatewayCost: "0.0021" }), 2100);
  for (const cost of ["free", "", null, -1, {}, "NaN", "Infinity"]) {
    assertEquals(await reported({ cost }), undefined, `${cost}`);
  }
});

test("gateway: asks only the model's maker, or whom the agent names", async () => {
  const sent = async (model: string, providers?: string[]) => {
    let body: Record<string, unknown> = {};
    await withScript([{ raw: reply() }], render, async (url, requests) => {
      await createGatewayProvider({ apiKey: KEY, baseUrl: url, providers })
        .call(callOf(model));
      assertEquals(requests[0].headers.get("ai-language-model-id"), model);
      body = JSON.parse(requests[0].text);
    });
    return body.providerOptions;
  };
  assertEquals(await sent(MODEL), { gateway: { only: ["anthropic"] } });
  assertEquals(await sent(MODEL, ["bedrock", "vertex"]), {
    gateway: { only: ["bedrock", "vertex"] },
  });
  // as when OpenAI is asked directly
  assertEquals(await sent("openai/gpt-6.2-sol"), {
    gateway: { only: ["openai"] },
    openai: { store: false, serviceTier: "default" },
  });
});

test("gateway: has Claude and OpenAI cache what the next call repeats, and asks nothing of others", async () => {
  const tool = (name: string) => ({ name, description: "d", inputSchema: {} });
  const question = { from: "caller" as const, text: "Q" };
  const marksOf = (items: { providerOptions?: unknown }[]) =>
    items.map(({ providerOptions }) => providerOptions);
  const cached = { anthropic: { cacheControl: { type: "ephemeral" } } };
  const joined = [{ role: "system", content: "I\n\nR" }];
  for (
    const [model, mark, system] of [
      [MODEL, cached, joined],
      ["openai/gpt-6.2-sol", undefined, [
        {
          role: "system",
          content: "I",
          providerOptions: {
            openai: { promptCacheBreakpoint: { mode: "explicit" } },
          },
        },
        { role: "system", content: "R" },
      ]],
      ["openai/gpt-5.5", undefined, joined],
      ["some-maker/claude-like", undefined, joined],
    ] as const
  ) {
    await open([
      {
        toolCalls: [{ id: "t1", tool: "b", json: "{}" }],
        finish: "done",
        usage: null,
      },
      { raw: reply() },
      { raw: reply() },
    ], async ({ provider, requests }) => {
      const tools = [tool("a"), tool("b")];
      const turn = await provider.call(
        callOf(model, { messages: [question], tools }),
      );
      await provider.call(callOf(model, {
        messages: [question, { from: "model", turn }, {
          from: "tools",
          results: [{ callId: "t1", tool: "b", ok: true, text: "R" }],
        }],
        tools,
      }));
      await provider.call(callOf(model));
      const [first, second, bare] = requests.map(({ text }) =>
        JSON.parse(text)
      );
      assertEquals(marksOf(first.tools), [undefined, mark]);
      assertEquals(second.tools, first.tools);
      assertEquals(first.prompt.slice(0, -1), system);
      assertEquals(marksOf(first.prompt.slice(-1)), [mark]);
      const turns = second.prompt.slice(system.length);
      assertEquals(marksOf(turns), [undefined, undefined, mark]);
      assertEquals(bare.tools ?? [], []);
    });
  }
});

test("gateway: says who answered, in no words of its own choosing", async () => {
  for (
    const [routing, by] of [
      [
        { finalProvider: "bedrock", resolvedProvider: "anthropic" },
        " (bedrock)",
      ],
      [{ resolvedProvider: "anthropic" }, " (anthropic)"],
      [{ finalProvider: "<b>\nx" }, ""],
      [{ finalProvider: "x".repeat(101) }, ""],
      [undefined, ""],
    ] as const
  ) {
    await open(
      [{ raw: reply({ providerMetadata: { gateway: { routing } } }) }],
      async ({ provider }) => {
        const { servedBy } = await provider.call(callOf(MODEL));
        assertEquals(servedBy, `127.0.0.1${by}`);
      },
    );
  }
});

test("gateway: never allows more output than was held, thinking included", async () => {
  for (const effort of [undefined, "low", "medium", "high"] as const) {
    await open([{ raw: reply() }], async ({ provider, requests }) => {
      await provider.call(
        callOf("openai/gpt-6.2-sol", { effort, maxOutputTokens: 1024 }),
      );
      const body = JSON.parse(requests[0].text);
      assertEquals([body.maxOutputTokens, body.reasoning], [1024, effort]);
    });
  }
});

const VERCEL = {
  VERCEL: "1",
  VERCEL_OIDC_TOKEN: "OIDC-TOKEN",
  VERCEL_ENV: "ENV-NAME",
  VERCEL_REGION: "REGION-NAME",
  VERCEL_PROJECT_ID: "PROJECT-ID",
  VERCEL_DEPLOYMENT_ID: "DEPLOYMENT-ID",
  AI_GATEWAY_API_KEY: "KEY-OF-THE-ENVIRONMENT",
};
const CONTEXT = Symbol.for("@vercel/request-context");

test("gateway: nothing of the environment goes out, and all goes to one address", async () => {
  const context = globalThis as { [CONTEXT]?: unknown };
  context[CONTEXT] = {
    get: () => ({
      headers: {
        "x-vercel-id": "REQUEST-ID",
        "x-vercel-oidc-token": "CONTEXT-TOKEN",
      },
    }),
  };
  const seen: { url: string; headers: Headers }[] = [];
  try {
    await withEnv(VERCEL, () =>
      withFetch((url, { headers }) => {
        seen.push({ url, headers: new Headers(headers) });
        return Response.json(reply());
      }, async () => {
        await createGatewayProvider({
          apiKey: KEY,
          lookup: () => Promise.resolve(["1.1.1.1"]),
        }).call(callOf(MODEL));
      }));
  } finally {
    delete context[CONTEXT];
  }
  assertEquals(seen.map(({ url }) => url), [
    "https://ai-gateway.vercel.sh/v4/ai/language-model",
  ]);
  const { "user-agent": _, ...headers } = Object.fromEntries(seen[0].headers);
  assertEquals(headers, {
    "ai-gateway-auth-method": "api-key",
    "ai-gateway-protocol-version": "0.0.1",
    "ai-language-model-id": MODEL,
    "ai-language-model-specification-version": "4",
    "ai-language-model-streaming": "false",
    authorization: `Bearer ${KEY}`,
    "content-type": "application/json",
  });
});

test("gateway: without a key it asks nobody for one", async () => {
  await withEnv(VERCEL, () => {
    for (const apiKey of ["", "  ", "\n"]) {
      assertThrows(() => createGatewayProvider({ apiKey }), Error, "a key");
    }
    return Promise.resolve();
  });
});

test("gateway: a name that leads to a metadata address is not asked", async () => {
  const seen: string[] = [];
  await withFetch((url) => {
    seen.push(url);
    return Response.json(reply());
  }, () =>
    assertStoppedIsFree(
      createGatewayProvider({
        apiKey: KEY,
        lookup: () => Promise.resolve(["169.254.169.254"]),
      }),
      MODEL,
      "metadata",
      seen,
    ));
});
