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

import { createOpenAI } from "npm:@ai-sdk/openai@4.0.142";
import type { ModelProvider } from "../provider.ts";
import {
  AiSdkProvider,
  type CacheMarks,
  type ProviderAccess,
} from "./ai_sdk.ts";

const API_URL = "https://api.openai.com/v1";
const CACHED_TO_HERE = {
  openai: { promptCacheBreakpoint: { mode: "explicit" } },
} as const;

/** has the tools and instructions cached, for at least 30 minutes, by a model that takes the mark */
export function openAICacheMarks(model: string): CacheMarks {
  const [, major, minor = 0] = /^gpt-(\d+)(?:\.(\d+))?/.exec(model) ?? [];
  // before GPT-5.6 a request with the mark is refused, and the SDK doesn't know every such model
  return Number(major) > 5 || (Number(major) === 5 && Number(minor) >= 6)
    ? { instructions: CACHED_TO_HERE }
    : {};
}

export function createOpenAIProvider(access: ProviderAccess): ModelProvider {
  const baseURL = access.baseUrl ?? API_URL;
  // no reply says that a call was charged as regional, but its address does
  const region = /^(.+)\.api\.openai\.com$/.exec(new URL(baseURL).hostname)
    ?.[1];
  return new AiSdkProvider({
    name: "openai",
    model: (name, fetch) =>
      createOpenAI({
        apiKey: access.apiKey,
        // always given, or the SDK takes one from the environment and sends it the key
        baseURL,
        fetch,
      }).responses(name),
    outputLimitOf: (body) => body.max_output_tokens,
    providerOptions: {
      openai: {
        // or OpenAI keeps what the agent read for at least 30 days
        store: false,
        // or the project's own setting can pick a tier at a higher price
        serviceTier: "default",
        reasoningSummary: null,
      },
    },
    // unasked, GPT-5.6 and later cache only up to the question, which the next doesn't share
    cacheMarks: openAICacheMarks,
    region,
  });
}
