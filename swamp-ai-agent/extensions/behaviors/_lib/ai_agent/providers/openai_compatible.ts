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

import { createOpenAICompatible } from "npm:@ai-sdk/openai-compatible@3.0.112";
import type { ModelProvider } from "../provider.ts";
import { samplingOf } from "../sampling.ts";
import type { Lookup, Reach } from "./address.ts";
import { AiSdkProvider } from "./ai_sdk.ts";
import {
  gateFor,
  microsReported,
  servedBy,
  stopIfCut,
  usageOf,
  valueAt,
} from "./routed.ts";

const NAME = "openai-compatible";

export interface CompatibleAccess {
  readonly baseUrl: string;
  readonly apiKey?: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly reach: Reach;
  readonly lookup?: Lookup;
}

/** what OpenRouter says a call cost; with the customer's own key there are two parts */
function openRouterMicros(usage: unknown): number | undefined {
  const cost = microsReported(valueAt(usage, "cost")) ?? 0;
  const upstream = valueAt(usage, "is_byok") === true
    ? microsReported(valueAt(usage, "cost_details", "upstream_inference_cost"))
    : undefined;
  return cost + (upstream ?? 0) || undefined;
}

/** any server that speaks OpenAI's chat completions */
export function createCompatibleProvider(
  { baseUrl, apiKey, headers, reach, lookup }: CompatibleAccess,
): ModelProvider {
  const isOpenRouter = /(^|\.)openrouter\.ai$/.test(new URL(baseUrl).hostname);
  return new AiSdkProvider({
    name: NAME,
    listPrefix: "",
    model: (name, fetch) =>
      createOpenAICompatible({
        name: NAME,
        apiKey,
        baseURL: baseUrl,
        fetch,
        ...(isOpenRouter
          ? {
            transformRequestBody: (body) => ({
              ...body,
              provider: {
                // or it may use hosts that keep the questions, or train on them
                data_collection: "deny",
                // or it may use hosts that ignore these and don't say so
                ...(samplingOf({ ...body, topP: body.top_p }) === undefined
                  ? {}
                  : { require_parameters: true }),
              },
            }),
          }
          : {}),
      }).chatModel(name),
    outputLimitOf: (body) => body.max_tokens,
    ...(isOpenRouter ? { noHostStatus: 404 } : {}),
    routed: {
      prepare: gateFor({
        baseUrl,
        reach,
        expected: ["authorization", "content-type", "user-agent"],
        added: headers,
        lookup,
      }),
      readReply: ({ usage: { raw }, content, response }, sent) => {
        const input = valueAt(raw, "prompt_tokens");
        stopIfCut(input, sent);
        const reportedMicros = isOpenRouter ? openRouterMicros(raw) : undefined;
        return {
          // the SDK's own numbers have 0 where the server gave none
          usage: usageOf({
            input,
            cacheRead: valueAt(raw, "prompt_tokens_details", "cached_tokens"),
            cacheWrite: valueAt(
              raw,
              "prompt_tokens_details",
              "cache_write_tokens",
            ),
            output: valueAt(raw, "completion_tokens"),
            reasoning: valueAt(
              raw,
              "completion_tokens_details",
              "reasoning_tokens",
            ),
          }, content),
          ...(reportedMicros === undefined ? {} : { reportedMicros }),
          servedBy: servedBy(
            baseUrl,
            isOpenRouter ? valueAt(response?.body, "provider") : undefined,
          ),
        };
      },
    },
  });
}
