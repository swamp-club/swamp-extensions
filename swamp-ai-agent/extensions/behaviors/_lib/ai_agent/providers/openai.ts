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
import { AiSdkProvider, type ProviderAccess } from "./ai_sdk.ts";

const API_URL = "https://api.openai.com/v1";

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
    region,
  });
}
