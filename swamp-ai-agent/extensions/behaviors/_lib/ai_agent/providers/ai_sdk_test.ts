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
import type { LanguageModelV4 } from "npm:@ai-sdk/provider@4.0.43";
import { callOf } from "../../../../../testing/routed.ts";
import { ModelCallError } from "../provider.ts";
import { AiSdkProvider } from "./ai_sdk.ts";

Deno.test("AiSdkProvider: a request for more output than was held is never sent", async () => {
  let arrived = 0;
  await using server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    () => {
      arrived++;
      return Response.json({}, { status: 400 });
    },
  );
  const url = `http://127.0.0.1:${server.addr.port}`;
  const callWith = (body: unknown) => {
    const provider = new AiSdkProvider({
      name: "test",
      outputLimitOf: ({ limit }) => limit,
      // stands for an SDK that sends something else than it was asked for
      model: (_, fetch) => ({
        doGenerate: async () => {
          await fetch(url, { method: "POST", body: JSON.stringify(body) })
            .then((response) => response.body?.cancel());
          throw new Error("no answer");
        },
      } as unknown as LanguageModelV4),
    });
    return assertRejects(() =>
      provider.call({
        model: "m",
        instructions: "I",
        rule: "R",
        tools: [],
        messages: [{ from: "caller", text: "Q" }],
        maxOutputTokens: 2000,
        signal: new AbortController().signal,
      }), ModelCallError);
  };
  for (const body of [{ limit: 2001 }, { limit: "2000" }, {}]) {
    const error = await callWith(body);
    assertEquals([error.failure, error.free, arrived], ["rejected", true, 0]);
  }
  await callWith({ limit: 2000 });
  assertEquals(arrived, 1);
});

Deno.test("AiSdkProvider: what fails before a request leaves is free only where that is known", async () => {
  const failing = (routed: boolean, sends: boolean) => {
    const provider = new AiSdkProvider({
      name: "test",
      outputLimitOf: () => 1,
      model: (_, fetch) => ({
        doGenerate: async () => {
          if (sends) {
            await fetch("http://127.0.0.1:1", { body: "{}" }).catch(() => {});
          }
          throw new Error("the SDK's own");
        },
      } as unknown as LanguageModelV4),
      ...(routed
        ? {
          routed: {
            prepare: () => Promise.resolve(),
            readReply: () => ({ usage: undefined, servedBy: "" }),
          },
        }
        : {}),
    });
    return assertRejects(() => provider.call(callOf("m")), ModelCallError);
  };
  for (
    const [routed, sends, free] of [
      [true, false, true],
      [true, true, false],
      [false, false, false],
    ]
  ) {
    const error = await failing(routed, sends);
    assertEquals([error.failure, error.free], ["unreachable", free]);
  }
});

Deno.test("AiSdkProvider: a setting that didn't go out as it was set is told, though the SDK says nothing", async () => {
  await using server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    () => Response.json({}),
  );
  const url = `http://127.0.0.1:${server.addr.port}`;
  const unusedOf = async (body: Record<string, unknown>) => {
    const unused = new Set<string>();
    const provider = new AiSdkProvider({
      name: "test",
      outputLimitOf: () => 1,
      model: (_, fetch) => ({
        doGenerate: async () => {
          await fetch(url, { method: "POST", body: JSON.stringify(body) })
            .then((response) => response.body?.cancel());
          return {
            content: [],
            finishReason: { unified: "stop" },
            usage: { inputTokens: {}, outputTokens: {} },
            warnings: [],
          };
        },
      } as unknown as LanguageModelV4),
    });
    await provider.call(callOf("m", {
      sampling: { temperature: 0.5, seed: 7 },
      onSamplingUnused: (names) => names.forEach((name) => unused.add(name)),
    }));
    return [...unused];
  };
  assertEquals(await unusedOf({ temperature: 0.5, seed: 7 }), []);
  assertEquals(await unusedOf({ temperature: 0.5 }), ["seed"]);
  assertEquals(await unusedOf({ temperature: 1, seed: 7 }), ["temperature"]);
});
