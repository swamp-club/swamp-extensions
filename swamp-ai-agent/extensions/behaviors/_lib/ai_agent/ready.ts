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
import type { AsCaller, OpenAsCaller } from "./caller.ts";
import {
  ceilingOf,
  type ModelSettings,
  type SetPrice,
  type Settings,
  settingsProblems,
} from "./config.ts";
import type { Conversation, PriceFrom } from "./conversation.ts";
import { OMITTED } from "./conversation.ts";
import { answerCheck, type JsonSchema } from "./json_schema.ts";
import { termsOf } from "./kept_price.ts";
import { fetchPriceCatalog } from "./price_catalog.ts";
import type { PricedModel } from "./price_list.ts";
import { atDearestRegion, dearerOf, type ModelPrice } from "./pricing.ts";
import type { ModelProvider, ModelTerms } from "./provider.ts";
import { createAnthropicProvider } from "./providers/anthropic.ts";
import { createGatewayProvider } from "./providers/gateway.ts";
import { createOpenAIProvider } from "./providers/openai.ts";
import { createCompatibleProvider } from "./providers/openai_compatible.ts";
import type { Ended, Question } from "./question.ts";
import { samplingOf } from "./sampling.ts";
import { type CelEnvironment, type OpenedTools, openTools } from "./tools.ts";

const PRICE = "price";
/** a server without the internet has a price of its own, and should not wait long */
const OPTIONAL_LIST_TIMEOUT_MS = 3000;

/** the parts of swamp's method context that getting an agent ready uses */
export interface ReadyContext {
  /** who started the run, as swamp knows them */
  readonly initiatedBy?: string;
  readonly logger: Record<
    "info" | "warn",
    (message: string, values: Record<string, unknown>) => void
  >;
  readonly asCaller?: OpenAsCaller;
  createCelEnvironment(): CelEnvironment;
  readResource(name: string): Promise<Record<string, unknown> | null>;
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
    overrides?: { readonly lifetime: string },
  ): Promise<unknown>;
}

function providerFor(model: ModelSettings): ModelProvider {
  const { provider, apiKey = "", baseURL: baseUrl } = model;
  switch (provider) {
    case "anthropic":
      return createAnthropicProvider({ apiKey, baseUrl });
    case "openai":
      return createOpenAIProvider({ apiKey, baseUrl });
    case "gateway":
      return createGatewayProvider({
        apiKey,
        baseUrl,
        providers: model.gatewayProviders,
      });
    case "openai-compatible":
      if (baseUrl === undefined) throw new Error("It has no baseURL");
      return createCompatibleProvider({
        baseUrl,
        apiKey: model.apiKey,
        headers: model.headers,
        reach: model.price === "free" ? "private" : "anywhere",
      });
  }
}

const UNPRICED: Record<
  Exclude<PricedModel, { ok: true }>["problem"],
  string
> = {
  expired:
    "the public price list could not be read, and no price from the last three days is kept",
  not_listed:
    "it is not on the public price list. Use the provider's own name for it, without a date",
  no_price: "the public price list gives it no price",
  unknown_format: "its price is not in a form the agent can read",
  varies: "its price varies, so no limit could be kept",
  no_tools: "the public price list does not say that it can use tools",
  variant: "that name is a way of calling another model, not a model",
  ambiguous: "the public price list has it more than once",
};

/**
 * What a record or a run's error says of an agent that could not start. The
 * error itself goes only to the log: it can name what a reader of the records
 * may not see
 */
const NOT_READY = {
  provider: "The agent's model provider could not be set up",
  access: "swamp did not let the agent act as the person asking",
  tools: "The agent's tools could not be set up",
  price: "The agent's model has no price that can be used",
  run: "The agent failed after it started",
};

/** its message is for anyone; `why` is only for the log */
export class NotReadyError extends Error {
  readonly why: string;
  /** whether the agent was ready, and failed later */
  readonly started: boolean;

  constructor(part: keyof typeof NOT_READY, cause: unknown) {
    super(`${NOT_READY[part]}. The run's log says why`);
    this.started = part === "run";
    this.why = cause instanceof Error ? cause.message : String(cause);
  }
}

export const usd = (micros: number) => `$${(micros / 1_000_000).toFixed(4)}`;

/** who is asking, and the way to read as them */
export function askerOf(
  { asCaller, initiatedBy }: ReadyContext,
): { readonly asCaller: OpenAsCaller; readonly askedBy: string } {
  if (asCaller === undefined) {
    throw new Error(
      "This agent reads only as the person asking, and this run has no way to do that. It needs a newer swamp, and a run that is not on a remote worker or started by another agent",
    );
  }
  if (initiatedBy === undefined) {
    throw new Error(
      "swamp did not say who is asking, so the agent can't start",
    );
  }
  return { asCaller, askedBy: initiatedBy };
}

const pricingOf = (price: Exclude<SetPrice, "free">): ModelPrice => ({
  input: price.inputUsdPerMillion,
  output: price.outputUsdPerMillion,
  cacheRead: price.cacheReadUsdPerMillion ?? price.inputUsdPerMillion,
  cacheWrite: price.cacheWriteUsdPerMillion,
});

async function priceOf(
  { model }: Settings,
  provider: ModelProvider,
  context: ReadyContext,
  signal: AbortSignal,
): Promise<{ readonly terms: ModelTerms; readonly from: PriceFrom }> {
  const { price, maxOutputTokens: most = Infinity } = model;
  if (price === "free") {
    return {
      terms: { pricing: price, maxOutputTokens: most },
      from: "free",
    };
  }
  const gateway = model.provider === "gateway";
  const mayBeSet = gateway || model.provider === "openai-compatible";
  const priced = await termsOf(provider, model.id, {
    load: () => context.readResource(PRICE),
    save: (record) => context.writeResource(PRICE, PRICE, record),
    warn: (message) => context.logger.warn("{message}", { message }),
    signal,
    optional: price !== undefined,
    fetchCatalog: (signal) =>
      fetchPriceCatalog(signal, {
        url: model.priceList,
        ...(price === undefined || gateway
          ? {}
          : { timeoutMs: OPTIONAL_LIST_TIMEOUT_MS }),
      }),
  });
  const set = price && pricingOf(price);
  if (priced.ok) {
    const { pricing, maxOutputTokens } = priced.terms;
    // only OpenAI and Anthropic say which region a call was kept in
    const listed = mayBeSet ? atDearestRegion(pricing) : pricing;
    return {
      terms: {
        pricing: set === undefined ? listed : dearerOf(listed, set),
        maxOutputTokens: Math.min(maxOutputTokens, most),
      },
      from: set === undefined ? "list" : "both",
    };
  }
  // most of the gateway's models are listed, perhaps at more than was set
  const unknown = gateway && priced.problem === "expired";
  if (set === undefined || unknown) {
    throw new Error(
      `The model ${model.id} can't be used: ${UNPRICED[priced.problem]}${
        mayBeSet && !unknown
          ? ". Set `price` to what your provider charges"
          : ""
      }`,
    );
  }
  if (most === Infinity) {
    throw new Error(
      `The model ${model.id} needs \`maxOutputTokens\`, as the public price list does not say how long its replies can be`,
    );
  }
  return { terms: { pricing: set, maxOutputTokens: most }, from: "setting" };
}

/** what each question brings; the rest comes from the agent's settings */
export type Asked =
  & Pick<Question, "text" | "earlier" | "startedAt" | "signal">
  & Partial<
    Pick<
      Question,
      "limits" | "tools" | "onModelCall" | "onToolCall" | "keeper"
    >
  >;

export interface ReadyAgent {
  /** swamp as whoever asks, until `use` ends */
  readonly me: AsCaller;
  readonly opened: OpenedTools;
  readonly priceFrom: PriceFrom;
  question(asked: Asked): Question;
}

/** what the access was used for must not be lost to this, and the end of the run closes it too */
export function closeAccess(
  me: AsCaller,
  logger: ReadyContext["logger"],
): void {
  try {
    me.close();
  } catch (error) {
    logger.warn("The agent's access could not be closed: {error}", {
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

export const inForm = (instructions: string, schema: JsonSchema) =>
  `${instructions}\n\nGive your final answer as JSON and nothing else, matching this JSON Schema:\n${
    JSON.stringify(schema)
  }`;

/** an agent with its access, tools and price, for as long as `use` takes */
export async function withReadyAgent<T>(
  settings: Settings,
  context: ReadyContext,
  signal: AbortSignal,
  use: (agent: ReadyAgent) => Promise<T>,
): Promise<T> {
  const { model, limits, instructions, outputSchema } = settings;
  const { asCaller } = askerOf(context);
  const problems = settingsProblems(settings);
  if (problems.length > 0) {
    throw new Error(`This agent's settings can't work: ${problems.join("; ")}`);
  }
  let part: keyof typeof NOT_READY = "provider";
  try {
    const provider = providerFor(model);
    part = "access";
    const me = await asCaller({ ceiling: ceilingOf(settings), signal });
    try {
      part = "tools";
      const opened = await openTools(
        me,
        settings,
        () => context.createCelEnvironment(),
      );
      // a tool refused only because time ran out is not a missing one
      signal.throwIfAborted();
      part = "price";
      const { terms, from } = await priceOf(
        settings,
        provider,
        context,
        signal,
      );
      part = "run";
      return await use({
        me,
        opened,
        priceFrom: from,
        question: (asked) => ({
          limits,
          tools: opened.tools,
          ...asked,
          instructions: outputSchema === undefined
            ? instructions
            : inForm(instructions, outputSchema),
          provider,
          model: model.id,
          effort: model.effort,
          sampling: samplingOf(model),
          terms,
          check: outputSchema && answerCheck(outputSchema),
        }),
      });
    } finally {
      closeAccess(me, context.logger);
    }
  } catch (error) {
    throw new NotReadyError(part, error);
  }
}

/** what an answer had to do without */
export function noteOf(
  missing: number,
  { omitted }: Conversation,
  { effortDropped, samplingUnused }: Pick<
    Ended,
    "effortDropped" | "samplingUnused"
  >,
): string | undefined {
  const notes = [
    ...(omitted === undefined ? [] : [OMITTED[omitted]]),
    ...(missing === 0 ? [] : [
      `${missing} of this agent's tools can't be found, or can't be used with your access, so it worked without ${
        missing === 1 ? "it" : "them"
      }.`,
    ]),
    ...(effortDropped
      ? ["Effort dropped: the limit leaves too little for thinking."]
      : []),
    ...(samplingUnused.length === 0 ? [] : [
      `Not used for all of this answer: ${
        samplingUnused.join(", ")
      }. Current Claude and OpenAI reasoning models don't take these settings.`,
    ]),
  ];
  return notes.length === 0 ? undefined : notes.join(" ");
}
