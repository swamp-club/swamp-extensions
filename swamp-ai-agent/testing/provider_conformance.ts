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
import {
  EFFORTS,
  type ModelCall,
  ModelCallError,
  type ModelEffort,
  type ModelProvider,
  type ModelTerms,
} from "../extensions/behaviors/_lib/ai_agent/provider.ts";
import {
  listedModel,
  parsePriceCatalog,
} from "../extensions/behaviors/_lib/ai_agent/price_catalog.ts";
import { RunBudget } from "../extensions/behaviors/_lib/ai_agent/budget.ts";

/** what the service behind a provider is scripted to do with one request */
export type ScriptedReply =
  | {
    readonly text?: string;
    /** arguments as the model wrote them, which need not be JSON */
    readonly toolCalls?: readonly { id: string; tool: string; json: string }[];
    readonly finish: "done" | "length" | "refused";
    /** null when the service leaves it out */
    readonly usage: null | {
      readonly input: number;
      readonly output: number;
      readonly cacheRead: number;
      readonly cacheWrite: number;
    };
  }
  | {
    readonly status: number;
    readonly retryAfterSeconds?: number;
    readonly error?: { readonly type: string; readonly message?: string };
  }
  | { readonly redirect: string }
  | "drop"
  | "hang";

export interface ScriptedService {
  readonly provider: ModelProvider;
  readonly model: string;
  /** requests the service received, in order, as text */
  readonly received: () => readonly string[];
}

const TOOL = {
  name: "look",
  description: "Looks something up.",
  inputSchema: {
    type: "object",
    properties: { at: { type: "string" } },
    required: ["at"],
    additionalProperties: false,
  },
};
const USAGE = { input: 70, output: 7, cacheRead: 5, cacheWrite: 3 };

const LISTED = parsePriceCatalog(
  JSON.parse(
    await Deno.readTextFile(
      new URL(
        "../extensions/behaviors/_lib/ai_agent/testdata/price_catalog.json",
        import.meta.url,
      ),
    ),
  ),
);

/** by a saved copy of the public price list */
export function listedTerms(
  provider: ModelProvider,
  model: string,
): ModelTerms | undefined {
  const listed = listedModel(LISTED, provider, model);
  return "pricing" in listed ? listed : undefined;
}

/** what the runtime relies on in every ModelProvider, against a scripted service */
export async function assertModelProviderConformance(
  open: (
    script: readonly ScriptedReply[],
    use: (service: ScriptedService) => Promise<void>,
  ) => Promise<void>,
  /** a router's "busy" may come after a call it had to pay for */
  { busyIsFree = true }: { readonly busyIsFree?: boolean } = {},
): Promise<void> {
  const callOf = (
    { model }: ScriptedService,
    over: Partial<ModelCall> = {},
  ): ModelCall => ({
    model,
    instructions: "INSTRUCTIONS",
    rule: "THE RULE",
    messages: [{ from: "caller", text: "QUESTION" }],
    tools: [TOOL],
    maxOutputTokens: 1234,
    signal: new AbortController().signal,
    ...over,
  });

  await open([], (service) => {
    assert(listedTerms(service.provider, service.model) !== undefined);
    assertEquals(
      listedTerms(service.provider, "no-such-model"),
      undefined,
      "a model the price list does not know has no terms",
    );
    return Promise.resolve();
  });

  await open(
    [{ text: "ANSWER", finish: "done", usage: USAGE }],
    async (service) => {
      const turn = await service.provider.call(callOf(service));
      assertEquals([turn.text, turn.toolCalls.length, turn.finish], [
        "ANSWER",
        0,
        "done",
      ]);
      const { region: _, ...usage } = turn.usage!;
      assertEquals(usage, {
        inputTokens: 70,
        outputTokens: 7,
        cacheReadTokens: 5,
        cacheWriteTokens: 3,
      }, "the four counts never overlap");
      const [request] = service.received();
      for (
        const part of ["INSTRUCTIONS", "THE RULE", "QUESTION", "look", "1234"]
      ) {
        assert(request.includes(part), `the service was not sent ${part}`);
      }
      assert(
        request.indexOf("INSTRUCTIONS") < request.indexOf("THE RULE"),
        "the rule differs for each question, so it goes after what doesn't",
      );
    },
  );

  await open([
    {
      toolCalls: [
        { id: "call-1", tool: "look", json: '{"at":"HERE"}' },
        { id: "call-2", tool: "look", json: '{"at":7}' },
        { id: "call-3", tool: "unknown_tool", json: "{}" },
      ],
      finish: "done",
      usage: USAGE,
    },
    { text: "ANSWER", finish: "done", usage: USAGE },
  ], async (service) => {
    const first = callOf(service);
    const turn = await service.provider.call(first);
    assertEquals(service.received().length, 1, "it takes one step");
    assertEquals(
      turn.toolCalls.map(({ id, tool }) => [id, tool]),
      [["call-1", "look"], ["call-2", "look"], ["call-3", "unknown_tool"]],
      "it hands back every call, a bad one too, for the runtime to judge",
    );
    assertEquals(turn.toolCalls[0].arguments, { at: "HERE" });
    await service.provider.call({
      ...first,
      messages: [...first.messages, { from: "model", turn }, {
        from: "tools",
        results: turn.toolCalls.map((call, i) => ({
          callId: call.id,
          tool: call.tool,
          ok: i === 0,
          text: `RESULT-${i}`,
        })),
      }],
    });
    const sent = service.received()[1];
    for (const i of [0, 1, 2]) {
      assertEquals(
        sent.split(`RESULT-${i}`).length,
        2,
        "each result is sent once",
      );
      assertEquals(
        sent.split(`call-${i + 1}`).length,
        3,
        "each call has itself and one result",
      );
    }
  });

  for (const finish of ["length", "refused"] as const) {
    await open([{ text: "PART", finish, usage: USAGE }], async (service) => {
      assertEquals(
        (await service.provider.call(callOf(service))).finish,
        finish,
      );
    });
  }

  await open(
    [{ text: "ANSWER", finish: "done", usage: null }],
    async (service) => {
      const turn = await service.provider.call(callOf(service))
        .catch((error: unknown) => {
          assert(error instanceof ModelCallError && !error.free);
        });
      assert(
        turn === undefined || turn.usage === undefined,
        "missing usage is never read as free",
      );
    },
  );

  const failures: [ScriptedReply, string, boolean][] = [
    [{ status: 401 }, "credentials", true],
    [{ status: 429, retryAfterSeconds: 7 }, "rate_limited", true],
    [{ status: 402 }, "billing", true],
    [{ status: 429, error: { type: "insufficient_quota" } }, "billing", true],
    [
      {
        status: 400,
        error: {
          type: "invalid_request_error",
          message: "Your credit balance is too low to access the API",
        },
      },
      "billing",
      true,
    ],
    [{ status: 529 }, "overloaded", busyIsFree],
    [{ status: 500 }, "overloaded", false],
    [
      { status: 400, error: { type: "bad", message: "QUOTED" } },
      "rejected",
      true,
    ],
    [
      { status: 401, error: { type: "bad", message: "QUOTED" } },
      "credentials",
      true,
    ],
    ["drop", "unreachable", false],
  ];
  for (const [reply, failure, free] of failures) {
    await open([reply, reply, reply], async (service) => {
      const error = await assertRejects(
        () => service.provider.call(callOf(service)),
        ModelCallError,
      );
      assertEquals([error.failure, error.free], [failure, free]);
      assertEquals(service.received().length, 1, "it retries nothing");
      if (failure === "rate_limited") assertEquals(error.retryAfterMs, 7000);
      assert(!error.message.includes("QUESTION"));
      // a reply can quote the key or the prompt back
      assertEquals(
        Object.keys(error).sort(),
        ["failure", "free", "name", "refusedSampling", "retryAfterMs"],
      );
      // and this has only our own names in it, never the reply's words
      assertEquals(error.refusedSampling, []);
      assert(!error.message.includes("QUOTED") && error.cause === undefined);
    });
  }

  const elsewhere: string[] = [];
  const other = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    (request) => {
      elsewhere.push(request.url);
      return Response.json({});
    },
  );
  try {
    const redirect = `http://127.0.0.1:${other.addr.port}/`;
    await open([{ redirect }], async (service) => {
      await assertRejects(() => service.provider.call(callOf(service)));
      assertEquals([service.received().length, elsewhere.length], [1, 0]);
    });
  } finally {
    await other.shutdown();
  }

  await open(["hang"], async (service) => {
    const controller = new AbortController();
    const call = service.provider.call(
      callOf(service, { signal: controller.signal }),
    );
    call.catch(() => {});
    while (service.received().length === 0) {
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    controller.abort(new Error("stop"));
    await assertRejects(() => call);
  });
}

export interface UsageCase {
  readonly name: string;
  /** the reply's usage, as the service writes it */
  readonly usage: unknown;
  /** what the service charges, or "worst case" when that can't be told */
  readonly charged: number | "worst case";
}

/** no usage a service can write makes a run look cheaper than it was */
export async function assertUsageNeverUndercounts(
  open: (
    usage: unknown,
    use: (service: ScriptedService) => Promise<void>,
  ) => Promise<void>,
  cases: readonly UsageCase[],
): Promise<void> {
  for (const { name, usage, charged } of cases) {
    await open(usage, async ({ provider, model }) => {
      const now = new Date();
      const budget = new RunBudget(
        {
          costUsd: 100,
          seconds: 60,
          modelCalls: 1,
          toolCalls: 1,
        },
        listedTerms(provider, model)!.pricing,
        now,
      );
      const admitted = budget.admitModelCall({
        inputTokenBound: 400_000,
        maxOutputTokens: 5000,
        minOutputTokens: 1,
      }, now);
      assert(admitted.ok);
      const turn = await provider.call({
        model,
        instructions: "I",
        rule: "R",
        messages: [{ from: "caller", text: "Q" }],
        tools: [],
        maxOutputTokens: 5000,
        signal: new AbortController().signal,
      }).catch((error: unknown) => {
        assert(error instanceof ModelCallError && !error.free, name);
      });
      budget.settleModelCall(turn?.usage);
      assertEquals(
        budget.spentMicros,
        charged === "worst case"
          ? admitted.value.worstCase.costMicros
          : charged,
        name,
      );
    });
  }
}

export interface SentRequest {
  readonly body: Record<string, unknown>;
  readonly effort: ModelEffort | undefined;
  readonly held: number;
}

/**
 * Every listed model of a provider, with every effort, judged by the request
 * that arrives: it may allow no more output than was held for the call
 */
export async function assertOutputWithinHeld(
  name: string,
  providerAt: (baseUrl: string) => ModelProvider,
  limitOf: (body: Record<string, unknown>) => unknown,
): Promise<SentRequest[]> {
  const list: { data: { id: string; type: string }[] } = JSON.parse(
    await Deno.readTextFile(
      new URL(
        "../extensions/behaviors/_lib/ai_agent/testdata/price_catalog.json",
        import.meta.url,
      ),
    ),
  );
  const sent: SentRequest[] = [];
  let body: Record<string, unknown> | undefined;
  await using server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (request) => {
      body = await request.json();
      return Response.json({ error: { message: "no" } }, { status: 400 });
    },
  );
  const provider = providerAt(`http://127.0.0.1:${server.addr.port}/v1`);
  const models = list.data.filter(({ id, type }) =>
    type === "language" && id.startsWith(`${name}/`)
  ).map(({ id }) => provider.modelName(id.slice(name.length + 1)));
  assert(models.length > 20, `${models.length} models`);
  for (const model of models) {
    for (const effort of [undefined, ...EFFORTS]) {
      for (const held of [1024, 2000, 4096, 16_000]) {
        body = undefined;
        await provider.call({
          model,
          effort,
          instructions: "I",
          rule: "R",
          tools: [TOOL],
          messages: [{ from: "caller", text: "Q" }],
          maxOutputTokens: held,
          signal: new AbortController().signal,
        }).catch(() => {});
        const what = `${model}, effort ${effort}, ${held} held`;
        assert(body !== undefined, `${what}: nothing was sent`);
        const limit = limitOf(body);
        assert(
          typeof limit === "number" && limit <= held,
          `${what}: the request allows ${limit}`,
        );
        sent.push({ body, effort, held });
      }
    }
  }
  return sent;
}
