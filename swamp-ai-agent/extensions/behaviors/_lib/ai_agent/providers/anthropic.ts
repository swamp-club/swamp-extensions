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

import { createAnthropic } from "npm:@ai-sdk/anthropic@4.0.126";
import type { ModelCall, ModelEffort, ModelProvider } from "../provider.ts";
import { AiSdkProvider, type ProviderAccess, type Refit } from "./ai_sdk.ts";

const ANYWHERE: ReadonlySet<string> = new Set(["global", "not_available"]);
const API_URL = "https://api.anthropic.com/v1";
const COUNT_TIMEOUT_MS = 5000;
/** has Anthropic cache a request up to where this is, for about five minutes */
export const CACHED = { cacheControl: { type: "ephemeral" } } as const;
/** the least that Anthropic takes as a thinking budget */
const MIN_THINKING_TOKENS = 1024;
const MIN_ANSWER_TOKENS = 1024;
const THINKING_SHARE: Record<ModelEffort, number> = {
  low: 0.1,
  medium: 0.3,
  high: 0.6,
};
/** what a count takes of a request; it refuses the rest */
const COUNTED = [
  "model",
  "messages",
  "system",
  "tools",
  "tool_choice",
  "thinking",
  "output_config",
  "cache_control",
];

/** free, with rate limits of its own; a proxy may not have it */
async function countTokens(
  url: string,
  init: RequestInit,
): Promise<number | undefined> {
  const request: Record<string, unknown> = JSON.parse(String(init.body));
  const response = await fetch(`${url}/count_tokens`, {
    ...init,
    body: JSON.stringify(
      Object.fromEntries(
        COUNTED.filter((name) => name in request)
          .map((name) => [name, request[name]]),
      ),
    ),
    redirect: "error",
    signal: AbortSignal.any([
      ...(init.signal ? [init.signal] : []),
      AbortSignal.timeout(COUNT_TIMEOUT_MS),
    ]),
  });
  if (!response.ok) {
    await response.body?.cancel();
    return undefined;
  }
  const { input_tokens: count } = await response.json();
  return Number.isSafeInteger(count) && count > 0 ? count : undefined;
}

/** an older model thinks to a budget, which the SDK adds on top of the output held for the call */
function thinkWithinLimit(
  { thinking }: Record<string, unknown>,
  { effort, maxOutputTokens }: ModelCall,
): Refit | undefined {
  const added = (thinking as { budget_tokens?: number } | undefined)
    ?.budget_tokens;
  if (added === undefined || effort === undefined) return undefined;
  const budgetTokens = Math.max(
    MIN_THINKING_TOKENS,
    Math.floor(maxOutputTokens * THINKING_SHARE[effort]),
  );
  const left = maxOutputTokens - budgetTokens;
  if (left < MIN_ANSWER_TOKENS) {
    return { options: { reasoning: undefined }, effortDropped: true };
  }
  return {
    options: {
      reasoning: undefined,
      maxOutputTokens: left,
      providerOptions: {
        anthropic: { ...CACHED, thinking: { type: "enabled", budgetTokens } },
      },
    },
  };
}

export function createAnthropicProvider(access: ProviderAccess): ModelProvider {
  return new AiSdkProvider({
    name: "anthropic",
    // the list writes claude-opus-5.6 for claude-opus-5-6
    modelName: (listed) => listed.replaceAll(".", "-"),
    model: (name, fetch) =>
      createAnthropic({
        apiKey: access.apiKey,
        // always given, or the SDK takes one from the environment and sends it the key
        baseURL: access.baseUrl ?? API_URL,
        fetch,
      })(name),
    countRequest: countTokens,
    outputLimitOf: (body) => body.max_tokens,
    refit: thinkWithinLimit,
    // each turn repeats the ones before it, so they are read from the cache
    providerOptions: { anthropic: CACHED },
    // the next question has the same tools, but not the same turns
    cacheMarks: () => ({ tools: { anthropic: CACHED } }),
    // a workspace may keep its calls in one place, at a higher price
    regionOf: ({ inference_geo: geo }) =>
      // a proxy may drop it, and then the call counts at the dearest region
      typeof geo !== "string"
        ? "unstated"
        : ANYWHERE.has(geo)
        ? undefined
        : geo,
  });
}
