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

import { createGateway } from "npm:@ai-sdk/gateway@4.0.180";
import type { APICallError } from "npm:@ai-sdk/provider@4.0.43";
import type { ModelProvider } from "../provider.ts";
import type { Lookup } from "./address.ts";
import { AiSdkProvider } from "./ai_sdk.ts";
import { CACHED } from "./anthropic.ts";
import { openAICacheMarks } from "./openai.ts";
import {
  gateFor,
  microsReported,
  PROVIDER_NAME,
  servedBy,
  usageOf,
  valueAt,
} from "./routed.ts";

const API_URL = "https://ai-gateway.vercel.sh/v4/ai";

const ONLY_OTHERS =
  /No available providers match the 'only' filter: .{0,2000}?Available providers are: ([a-z0-9, -]{1,1000})/;

/** the only words of a reply that are shown: names, each checked to be one */
function adviceOn({ statusCode, message }: APICallError): string | undefined {
  const names = statusCode === 400
    ? ONLY_OTHERS.exec(message)?.[1].split(",").map((name) => name.trim())
    : undefined;
  return names?.every((name) => PROVIDER_NAME.test(name))
    ? `It has this model only from ${
      names.slice(0, 10).join(", ")
    }, which the agent may not use. An admin can name one in the agent's \`gatewayProviders\`, with its \`price\``
    : undefined;
}

export interface GatewayAccess {
  readonly apiKey: string;
  readonly baseUrl?: string;
  /** the only providers it may use, in place of the model's own maker */
  readonly providers?: readonly string[];
  readonly lookup?: Lookup;
}

/** Vercel's AI Gateway */
export function createGatewayProvider(
  { apiKey, baseUrl = API_URL, providers, lookup }: GatewayAccess,
): ModelProvider {
  if (apiKey.trim() === "") {
    // the SDK would look for one of Vercel's own, with requests nobody checks
    throw new Error("The gateway needs a key");
  }
  const servers = (model: string) => providers ?? [model.split("/")[0]];
  return new AiSdkProvider({
    name: "gateway",
    // its models have the price list's own names
    listPrefix: "",
    model: (name, fetch) =>
      createGateway({ apiKey, baseURL: baseUrl, fetch })(name),
    outputLimitOf: (body) => body.maxOutputTokens,
    advice: adviceOn,
    providerOptions: (model) => ({
      gateway: { only: [...servers(model)] },
      // as when OpenAI is asked directly: it keeps nothing, at the usual price
      ...(model.startsWith("openai/")
        ? { openai: { store: false, serviceTier: "default" } }
        : {}),
    }),
    // unasked, the gateway has nothing cached for Claude
    cacheMarks: (model) =>
      model.startsWith("anthropic/")
        ? { tools: { anthropic: CACHED }, messages: { anthropic: CACHED } }
        : model.startsWith("openai/")
        ? openAICacheMarks(model.slice("openai/".length))
        : {},
    routed: {
      prepare: gateFor({
        baseUrl,
        reach: "anywhere",
        expected: [
          "ai-gateway-auth-method",
          "ai-gateway-protocol-version",
          "ai-language-model-id",
          "ai-language-model-specification-version",
          "ai-language-model-streaming",
          "authorization",
          "content-type",
          "user-agent",
        ],
        removed: /^(x-vercel-oidc-token|ai-o11y-.*)$/,
        lookup,
      }),
      readReply: ({ usage, content, providerMetadata }) => {
        const said = valueAt(providerMetadata, "gateway");
        const costs = ["gatewayCost", "cost", "marketCost"].flatMap((name) =>
          microsReported(valueAt(said, name)) ?? []
        );
        return {
          usage: usageOf({
            input: valueAt(usage, "inputTokens", "total"),
            cacheRead: valueAt(usage, "inputTokens", "cacheRead"),
            cacheWrite: valueAt(usage, "inputTokens", "cacheWrite"),
            output: valueAt(usage, "outputTokens", "total"),
            reasoning: valueAt(usage, "outputTokens", "reasoning"),
          }, content),
          ...(costs.length === 0 ? {} : { reportedMicros: Math.max(...costs) }),
          servedBy: servedBy(
            baseUrl,
            valueAt(said, "routing", "finalProvider") ??
              valueAt(said, "routing", "resolvedProvider"),
          ),
        };
      },
    },
  });
}
