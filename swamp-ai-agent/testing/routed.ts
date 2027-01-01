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
  type ModelCall,
  ModelCallError,
  type ModelProvider,
} from "../extensions/behaviors/_lib/ai_agent/provider.ts";
import type { ScriptedReply, ScriptedService } from "./provider_conformance.ts";
import type { Received } from "./scripted_server.ts";

export interface RoutedService extends ScriptedService {
  readonly requests: Received[];
}

export type OpenRouted = (
  script: readonly (ScriptedReply | { readonly raw: unknown })[],
  use: (service: RoutedService) => Promise<void>,
) => Promise<void>;

export const callOf = (
  model: string,
  over: Partial<ModelCall> = {},
): ModelCall => ({
  model,
  instructions: "I",
  rule: "R",
  messages: [{ from: "caller", text: "Q" }],
  tools: [],
  maxOutputTokens: 2000,
  signal: new AbortController().signal,
  ...over,
});

export const failureOf = async (
  provider: ModelProvider,
  model: string,
): Promise<ModelCallError> =>
  await assertRejects(
    () => provider.call(callOf(model)),
    ModelCallError,
  );

const REFUSALS: [status: number, failure: string, free: boolean][] = [
  [400, "rejected", true],
  [401, "credentials", true],
  [402, "billing", true],
  [403, "credentials", true],
  [404, "rejected", true],
  [408, "rejected", false],
  [409, "rejected", false],
  [413, "rejected", true],
  [418, "rejected", false],
  [422, "rejected", true],
  [429, "rate_limited", true],
  [500, "overloaded", false],
  [502, "overloaded", false],
  [503, "overloaded", false],
  [529, "overloaded", false],
];

/** a router may refuse after its own provider was paid, so few refusals are free */
export async function assertFewRefusalsAreFree(
  open: OpenRouted,
): Promise<void> {
  for (const [status, failure, free] of REFUSALS) {
    await open([{ status }], async ({ provider, model, requests }) => {
      const error = await failureOf(provider, model);
      assertEquals([error.failure, error.free], [failure, free], `${status}`);
      assertEquals(requests.length, 1);
    });
  }
  // told as what it is, and still not free
  await open(
    [{ status: 409, error: { type: "insufficient_quota" } }],
    async ({ provider, model }) => {
      const { failure, free } = await failureOf(provider, model);
      assertEquals([failure, free], ["billing", false]);
    },
  );
  // an error in the body of a success
  await open(
    [{ raw: { error: { message: "no", code: 429 } } }],
    async ({ provider, model }) => {
      const { failure, free } = await failureOf(provider, model);
      assertEquals([failure, free], ["unreachable", false]);
    },
  );
}

/** no answer came, but the request had left */
export async function assertGoneIsNotFree(
  at: (baseUrl: string) => ModelProvider,
  model: string,
): Promise<void> {
  // no one listens there, and a port that was just let go may be taken again
  const { failure, free } = await failureOf(
    at("http://127.0.0.1:1/v1"),
    model,
  );
  assertEquals([failure, free], ["unreachable", false]);
}

/** a request that was stopped here cost nothing, and nobody saw it */
export async function assertStoppedIsFree(
  provider: ModelProvider,
  model: string,
  says: string,
  seen: readonly unknown[],
): Promise<void> {
  const { failure, free, message } = await failureOf(provider, model);
  assertEquals([failure, free], ["rejected", true]);
  assert(message.includes(says), message);
  assertEquals(seen.length, 0);
}
