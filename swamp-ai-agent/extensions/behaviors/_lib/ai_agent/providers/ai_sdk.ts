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

import {
  APICallError,
  type LanguageModelV4,
  type LanguageModelV4CallOptions,
  type LanguageModelV4Content,
  type LanguageModelV4Message,
  type LanguageModelV4Usage,
  type SharedV4ProviderOptions,
  type SharedV4Warning,
} from "npm:@ai-sdk/provider@4.0.43";
import {
  type ModelCall,
  ModelCallError,
  type ModelFinish,
  type ModelMessage,
  type ModelProvider,
  type ModelTurn,
} from "../provider.ts";
import type { TokenUsage } from "../budget.ts";
import {
  SAMPLING,
  type SamplingName,
  samplingNamed,
  samplingRefusedIn,
  samplingSent,
} from "../sampling.ts";
import { FREE_REFUSALS, type Routed, valueAt } from "./routed.ts";

export interface ProviderAccess {
  readonly apiKey: string;
  /** a proxy or region to use in place of the provider's usual address */
  readonly baseUrl?: string;
}

export interface Refit {
  readonly options: Partial<LanguageModelV4CallOptions>;
  /** the call goes without the thinking it was to have */
  readonly effortDropped?: boolean;
}

export interface CacheMarks {
  /** sends them apart from the question's own rule, for a model that takes two */
  readonly instructions?: SharedV4ProviderOptions;
  readonly tools?: SharedV4ProviderOptions;
  readonly messages?: SharedV4ProviderOptions;
}

export interface AiSdkProviderOptions {
  readonly name: string;
  /** when it differs from the price list's name */
  readonly modelName?: (listed: string) => string;
  readonly listPrefix?: string;
  /** made for each call; its requests must go through the fetch it is given */
  readonly model: (
    name: string,
    fetch: typeof globalThis.fetch,
  ) => LanguageModelV4;
  readonly providerOptions?:
    | SharedV4ProviderOptions
    | ((model: string) => SharedV4ProviderOptions);
  /** what goes with a part of the request, to have all up to its end cached */
  readonly cacheMarks?: (model: string) => CacheMarks;
  /** the most output, thinking included, that a request body allows */
  readonly outputLimitOf: (body: Record<string, unknown>) => unknown;
  /** what to ask of the SDK instead, when the body it made for a call won't do */
  readonly refit?: (
    body: Record<string, unknown>,
    call: ModelCall,
  ) => Refit | undefined;
  /** asks the provider to count a request the SDK made, where that is free */
  readonly countRequest?: (
    url: string,
    init: RequestInit,
  ) => Promise<number | undefined>;
  /** where every call is kept, when the address alone decides that */
  readonly region?: string;
  /** where one call was kept, if not anywhere, read from its own usage */
  readonly regionOf?: (raw: Record<string, unknown>) => string | undefined;
  /** what to do about a refusal, in our own words, where the reply tells */
  readonly advice?: (error: APICallError) => string | undefined;
  /** a status that may mean no host takes a setting, though it names none */
  readonly noHostStatus?: number;
  /** for a server that an admin chose */
  readonly routed?: Routed;
}

/** a model behind the AI SDK, one step and one attempt at a time */
export class AiSdkProvider implements ModelProvider {
  readonly name: string;
  readonly mayBeRegional: boolean;
  readonly listPrefix?: string;
  readonly #options: AiSdkProviderOptions;

  constructor(options: AiSdkProviderOptions) {
    this.name = options.name;
    this.listPrefix = options.listPrefix;
    this.mayBeRegional = options.region !== undefined ||
      options.regionOf !== undefined;
    this.#options = options;
  }

  modelName(listed: string): string {
    return this.#options.modelName?.(listed) ?? listed;
  }

  async call(call: ModelCall): Promise<ModelTurn> {
    const { routed } = this.#options;
    let accepted = false;
    let left = false;
    let sent = "";
    let sampled: SamplingName[] = [];
    const { sampling = {} } = call;
    const without = (isUnused: (name: SamplingName) => boolean) => {
      const unused = SAMPLING.filter((name) =>
        sampling[name] !== undefined && isUnused(name)
      );
      if (unused.length > 0) call.onSamplingUnused?.(unused);
    };
    let stopped: ModelCallError | undefined;
    // an SDK may wrap what its fetch throws
    const stop = (error: unknown) => {
      if (error instanceof ModelCallError) stopped = error;
      throw error;
    };
    try {
      const model = this.#options.model(call.model, async (url, init) => {
        // no more is held for the call than this, whatever the SDK made of it
        const body = bodyOf(init);
        const limit = this.#options.outputLimitOf(body);
        if (typeof limit !== "number" || limit > call.maxOutputTokens) {
          return stop(
            new ModelCallError(
              "rejected",
              "The request asked for more output than was held for it, so it was not sent",
              { free: true },
            ),
          );
        }
        let headers = init?.headers;
        if (routed !== undefined) {
          headers = new Headers(headers);
          await routed.prepare(String(url), headers as Headers).catch(stop);
          call.signal.throwIfAborted();
        }
        sampled = samplingSent(sampling, body);
        without((name) => !sampled.includes(name));
        left = true;
        sent = String(init?.body);
        // a redirect would take the key and the prompt to another address
        const response = await fetch(url, {
          ...init,
          headers,
          redirect: "error",
        });
        accepted = response.ok;
        return response;
      });
      const { options, effortDropped } = await this.#optionsFor(call);
      if (effortDropped) call.onEffortDropped?.();
      const result = await model.doGenerate(options);
      const native = result.content.flatMap(promptPart);
      const ignored = result.warnings.flatMap(samplingIn);
      without((name) => ignored.includes(name));
      return {
        text: native.map((part) => part.type === "text" ? part.text : "")
          .join(""),
        toolCalls: native.flatMap((part) =>
          part.type === "tool-call"
            ? [{
              id: part.toolCallId,
              tool: part.toolName,
              arguments: part.input,
            }]
            : []
        ),
        finish: FINISH[result.finishReason.unified] ?? "other",
        ...(routed?.readReply(result, sent) ??
          { usage: this.#usageOf(result.usage) }),
        native,
      };
    } catch (error) {
      if (call.signal.aborted) throw call.signal.reason;
      if (stopped !== undefined) throw stopped;
      if (error instanceof ModelCallError) throw error;
      const said = apiErrorIn(error);
      const isRouted = routed !== undefined;
      throw said === undefined || isRouted && !left
        ? noAnswerFrom(this.name, isRouted && !left)
        : callErrorOf(
          this.name,
          said,
          accepted,
          isRouted,
          this.#options.advice?.(said),
          said.statusCode === this.#options.noHostStatus
            ? sampled
            : refusedOver(said).filter((name) => sampled.includes(name)),
        );
    }
  }

  async countInput(call: ModelCall): Promise<number | undefined> {
    const { countRequest } = this.#options;
    if (countRequest === undefined) return undefined;
    // the SDK writes the request, so the one counted is the one that is sent
    const { options } = await this.#optionsFor(call);
    const made = await this.#made(call, options);
    return made && await countRequest(made.url, made.init);
  }

  async #optionsFor(
    call: ModelCall,
  ): Promise<Refit & { readonly options: LanguageModelV4CallOptions }> {
    const options = this.#optionsOf(call);
    const { refit } = this.#options;
    if (refit === undefined) return { options };
    const made = await this.#made(call, options);
    const changed = made && refit(bodyOf(made.init), call);
    return { ...changed, options: { ...options, ...changed?.options } };
  }

  /** the request the SDK would send */
  async #made(
    call: ModelCall,
    options: LanguageModelV4CallOptions,
  ): Promise<{ url: string; init: RequestInit } | undefined> {
    let made: { url: string; init: RequestInit } | undefined;
    const model = this.#options.model(call.model, (url, init = {}) => {
      made = { url: String(url), init };
      return Promise.reject(new Error("This request is only looked at"));
    });
    try {
      await model.doGenerate(options);
    } catch {
      // as meant: nothing was sent
    }
    return made;
  }

  #optionsOf(call: ModelCall): LanguageModelV4CallOptions {
    const { providerOptions, cacheMarks } = this.#options;
    const marks = cacheMarks?.(call.model);
    return {
      prompt: [
        ...systemMessages(call, marks?.instructions),
        ...lastMarked(call.messages.map(promptMessage), marks?.messages),
      ],
      tools: lastMarked(
        call.tools.map((tool) => ({
          type: "function" as const,
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
        })),
        marks?.tools,
      ),
      maxOutputTokens: call.maxOutputTokens,
      abortSignal: call.signal,
      reasoning: call.effort,
      ...call.sampling,
      providerOptions: typeof providerOptions === "function"
        ? providerOptions(call.model)
        : providerOptions,
    };
  }

  #usageOf(usage: LanguageModelV4Usage): TokenUsage | undefined {
    const { total, noCache, cacheRead = 0, cacheWrite = 0 } = usage.inputTokens;
    const output = usage.outputTokens;
    if (
      total === undefined || output.total === undefined || output.total < 0
    ) return undefined;
    // where the total and its parts disagree, the larger is what may be charged
    const uncached = total - cacheRead - cacheWrite;
    const region = this.#options.region ??
      this.#options.regionOf?.(usage.raw ?? {});
    return {
      inputTokens: Math.max(noCache ?? uncached, uncached),
      outputTokens: Math.max(
        output.total,
        Math.max(output.text ?? 0, 0) + (output.reasoning ?? 0),
      ),
      cacheReadTokens: cacheRead,
      cacheWriteTokens: cacheWrite,
      ...(region === undefined ? {} : { region }),
    };
  }
}

/** one message unless marked, as some servers' templates drop a second one */
function systemMessages(
  { instructions, rule }: ModelCall,
  mark?: SharedV4ProviderOptions,
): LanguageModelV4Message[] {
  return mark === undefined
    ? [{ role: "system", content: `${instructions}\n\n${rule}` }]
    : [
      { role: "system", content: instructions, providerOptions: mark },
      { role: "system", content: rule },
    ];
}

const lastMarked = <T extends object>(
  items: readonly T[],
  mark?: SharedV4ProviderOptions,
): T[] =>
  items.map((item, at) =>
    mark !== undefined && at === items.length - 1
      ? { ...item, providerOptions: mark }
      : item
  );

const bodyOf = (init?: RequestInit): Record<string, unknown> =>
  JSON.parse(String(init?.body));

type AssistantPart = Extract<
  LanguageModelV4Message,
  { role: "assistant" }
>["content"][number];

/** a reply's part as the next request sends it back; the agent asks for no other kind */
function promptPart(part: LanguageModelV4Content): AssistantPart[] {
  switch (part.type) {
    case "text":
    case "reasoning":
      return [{
        type: part.type,
        text: part.text,
        // holds the signature a thinking block is refused without
        providerOptions: part.providerMetadata,
      }];
    case "tool-call":
      return [{
        type: part.type,
        toolCallId: part.toolCallId,
        toolName: part.toolName,
        input: parsed(part.input),
        providerOptions: part.providerMetadata,
      }];
    default:
      return [];
  }
}

function parsed(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    // the runtime refuses it as arguments that are not an object
    return json;
  }
}

const FINISH: Record<string, ModelFinish | undefined> = {
  "stop": "done",
  "tool-calls": "done",
  "length": "length",
  "content-filter": "refused",
};

function promptMessage(message: ModelMessage): LanguageModelV4Message {
  switch (message.from) {
    case "caller":
      return { role: "user", content: [{ type: "text", text: message.text }] };
    case "model":
      return {
        role: "assistant",
        content: message.turn.native as AssistantPart[],
      };
    case "tools":
      return {
        role: "tool",
        content: message.results.map((result) => ({
          type: "tool-result",
          toolCallId: result.callId,
          toolName: result.tool,
          output: {
            type: result.ok ? "text" : "error-text",
            value: result.text,
          },
        })),
      };
  }
}

/** the settings that a reply says were left out; a server may have written it */
function samplingIn(warning: SharedV4Warning): SamplingName[] {
  const type = valueAt(warning, "type");
  return type === "unsupported" || type === "other"
    ? samplingNamed(
      `${valueAt(warning, "feature")} ${valueAt(warning, "message")}`,
    )
    : [];
}

/** its words can quote the question, so they are only searched */
const refusedOver = (error: APICallError): SamplingName[] =>
  error.statusCode === 400 || error.statusCode === 422
    ? samplingRefusedIn(error.message, error.responseBody ?? "")
    : [];

const GATEWAY_ERROR = Symbol.for("vercel.ai.gateway.error");

/** the reply that a failure is about; the gateway's own errors wrap it */
function apiErrorIn(error: unknown): APICallError | undefined {
  const inner = error instanceof Error && GATEWAY_ERROR in error
    ? error.cause
    : error;
  return APICallError.isInstance(inner) ? inner : undefined;
}

/** unless nothing was sent, it may still have been charged for */
function noAnswerFrom(provider: string, free = false): ModelCallError {
  return new ModelCallError(
    "unreachable",
    `No whole answer came from the model provider ${provider}`,
    { free },
  );
}

const BILLING =
  /"(billing_error|insufficient_quota|credit_balance_exhausted)"|credit balance is too low/;

function callErrorOf(
  provider: string,
  error: APICallError,
  accepted: boolean,
  isRouted: boolean,
  advice: string | undefined,
  refusedSampling: readonly SamplingName[],
): ModelCallError {
  const { responseHeaders } = error;
  // the SDK gives a failure inside an accepted reply a status of its own
  const status = accepted ? 200 : error.statusCode;
  // a success that could not be read may have been charged for
  if (status === undefined || status < 400) {
    return noAnswerFrom(provider);
  }
  const free = !isRouted || FREE_REFUSALS.has(status);
  if (status === 401 || status === 403) {
    return new ModelCallError(
      "credentials",
      `The model provider ${provider} refused the agent's key`,
      { free: true },
    );
  }
  // OpenAI says it with a 429, though asking again won't help
  if (
    status === 402 ||
    status < 500 && BILLING.test(error.responseBody ?? "")
  ) {
    return new ModelCallError(
      "billing",
      `The model provider ${provider} refused the agent's account over billing: it may be out of credit or at its spending limit`,
      { free },
    );
  }
  if (status === 429 || status >= 500) {
    const seconds = Number(responseHeaders?.["retry-after"]);
    return new ModelCallError(
      status === 429 ? "rate_limited" : "overloaded",
      status === 429
        ? `The model provider ${provider} is limiting how fast the agent may ask`
        : `The model provider ${provider} is busy or failing`,
      {
        // 529 and 503 turn a request away; any other 5xx may have done the
        // work, and a router may say either after someone else did it
        free: isRouted
          ? free
          : status === 429 || status === 529 || status === 503,
        ...(Number.isFinite(seconds) && seconds > 0
          ? { retryAfterMs: seconds * 1000 }
          : {}),
      },
    );
  }
  return new ModelCallError(
    "rejected",
    `The model provider ${provider} did not accept the request${
      advice === undefined ? "" : `. ${advice}`
    }`,
    { free, refusedSampling },
  );
}
