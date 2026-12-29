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

import { z } from "npm:zod@4.6.7";
import type { OpenAsCaller } from "./_lib/ai_agent/caller.ts";
import {
  ceilingOf,
  type Settings,
  SettingsSchema,
} from "./_lib/ai_agent/config.ts";
import {
  type Answer,
  AnswerSchema,
  type Conversation,
  conversationTo,
  newAnswerId,
  OMITTED,
} from "./_lib/ai_agent/conversation.ts";
import { answerCheck, problemsOf } from "./_lib/ai_agent/json_schema.ts";
import { termsOf } from "./_lib/ai_agent/kept_price.ts";
import {
  ConversationSchema,
  conversationsOf,
  ConversationsSchema,
  conversationWith,
  deletionOrder,
  DeletionSchema,
  followersOf,
  ownAnswersQuery,
  type StoredRecord,
} from "./_lib/ai_agent/own_answers.ts";
import { fetchPriceCatalog } from "./_lib/ai_agent/price_catalog.ts";
import {
  type PricedModel,
  PriceListRecordSchema,
} from "./_lib/ai_agent/price_list.ts";
import type { ModelProvider } from "./_lib/ai_agent/provider.ts";
import { createAnthropicProvider } from "./_lib/ai_agent/providers/anthropic.ts";
import { createOpenAIProvider } from "./_lib/ai_agent/providers/openai.ts";
import {
  answerQuestion,
  atLimit,
  type Ended,
  failed,
  unasked,
} from "./_lib/ai_agent/question.ts";
import { type Sent, textOf } from "./_lib/ai_agent/sent.ts";
import { type CelEnvironment, openTools } from "./_lib/ai_agent/tools.ts";

const PRICE = "price";

// not strict: swamp passes a behavior's settings in with a method's arguments,
// and refuses an input that is not one of these itself
const AskSchema = z.object({
  question: z.string().max(20_000).optional().describe(
    "Needed unless the agent has an input schema and gets some input",
  ),
  after: z.string().max(100).optional().describe(
    "The id of your earlier answer that this question follows",
  ),
  input: z.record(z.string(), z.unknown()).optional().describe(
    "Values for the question, when the agent has an input schema",
  ),
});

const ConversationsArgsSchema = z.object({
  skip: z.number().int().nonnegative().default(0).describe(
    "How many of the latest to pass over",
  ),
});

const ConversationArgsSchema = z.object({
  id: z.string().max(100).describe("The id of any of your answers in it"),
});

/** the parts of swamp's method context that reading one's own answers uses */
export interface OwnContext {
  readonly definition: { readonly name: string };
  /** who started the run, as swamp knows them */
  readonly initiatedBy?: string;
  queryData(predicate: string): Promise<readonly unknown[]>;
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
}

/** the parts of swamp's method context that deleting one's own answers uses */
export interface DeleteContext extends OwnContext {
  readonly logger: Pick<AskContext["logger"], "info">;
  /** removes every version of one saved record */
  deleteResource(name: string): Promise<void>;
}

/** the parts of swamp's method context that `ask` uses */
export interface AskContext {
  readonly globalArgs: Settings;
  readonly signal: AbortSignal;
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

const PROVIDERS = {
  anthropic: createAnthropicProvider,
  openai: createOpenAIProvider,
};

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

async function priceOf(
  { model }: Settings,
  provider: ModelProvider,
  context: AskContext,
  signal: AbortSignal,
) {
  const priced = await termsOf(provider, model.id, {
    load: () => context.readResource(PRICE),
    save: (record) => context.writeResource(PRICE, PRICE, record),
    warn: (message) => context.logger.warn("{message}", { message }),
    signal,
    fetchCatalog: (signal) =>
      fetchPriceCatalog(signal, { url: model.priceList }),
  });
  if (priced.ok) return priced.terms;
  throw new Error(
    `The model ${model.id} can't be used: ${UNPRICED[priced.problem]}`,
  );
}

/** what was sent, once it is known to be something this agent takes */
function sentTo(
  { inputSchema }: Settings,
  args: z.infer<typeof AskSchema>,
): Sent {
  const { input } = args;
  const question = args.question?.trim() === "" ? undefined : args.question;
  if (inputSchema === undefined) {
    if (input !== undefined) throw new Error("This agent takes no input");
    if (question === undefined) throw new Error("Give a question");
    return { question };
  }
  if (question === undefined && Object.keys(input ?? {}).length === 0) {
    throw new Error("Give a question, or input");
  }
  const problems = problemsOf(inputSchema, input ?? {});
  if (problems.length > 0) {
    throw new Error(
      `The input is not what this agent takes: ${problems.join("; ")}`,
    );
  }
  return { question, input: input ?? {} };
}

/**
 * What a question that never started says in its record. The error itself goes
 * only to the log: it can name what a reader of the records may not see
 */
const NOT_STARTED = {
  provider: "The agent's model provider could not be set up",
  access: "swamp did not let the agent act as the person asking",
  tools: "The agent's tools could not be set up",
  price: "The agent's model has no price that can be used",
};

function noteOf(
  missing: number,
  { omitted }: Conversation,
  effortDropped: boolean,
) {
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
  ];
  return notes.length === 0 ? undefined : notes.join(" ");
}

async function ask(args: z.infer<typeof AskSchema>, context: AskContext) {
  const settings = context.globalArgs;
  const { asCaller, initiatedBy: askedBy, logger } = context;
  if (asCaller === undefined) {
    throw new Error(
      "This agent reads only as the person asking, and this run has no way to do that. It needs a newer swamp, and a run that is not on a remote worker or started by another agent",
    );
  }
  if (askedBy === undefined) {
    throw new Error(
      "swamp did not say who is asking, so the agent can't start",
    );
  }
  const startedAt = new Date();
  const started = performance.now();
  const sent = sentTo(settings, args);
  const text = textOf(sent);
  const outOfTime = AbortSignal.timeout(settings.limits.seconds * 1000);
  // part of checking the input: a refusal here is not a question that ran
  const earlier: Conversation = args.after === undefined
    ? { turns: [] }
    : await conversationTo(
      args.after,
      askedBy,
      (name) => context.readResource(name),
    );
  // not the input: the log outlives a conversation that is deleted
  logger.info("Question: {question}", {
    question: sent.question ?? "(only input)",
  });

  const { model } = settings;
  let missing = 0;
  let step: keyof typeof NOT_STARTED = "provider";
  let ended: Ended;
  try {
    ended = await toEnd();
  } catch (error) {
    // nothing past the first model call throws
    if (context.signal.aborted) throw new Error("The question was cancelled");
    if (outOfTime.aborted) {
      ended = unasked(atLimit("seconds"));
    } else {
      logger.warn("The question could not start: {error}", {
        error: error instanceof Error ? error.message : String(error),
      });
      ended = unasked(
        failed("not_started", `${NOT_STARTED[step]}. The run's log says why`),
      );
    }
  }

  async function toEnd(): Promise<Ended> {
    const signal = AbortSignal.any([context.signal, outOfTime]);
    const { limits, outputSchema } = settings;
    const provider = PROVIDERS[model.provider]({
      apiKey: model.apiKey,
      baseUrl: model.baseURL,
    });
    step = "access";
    const me = await asCaller!({ ceiling: ceilingOf(settings), signal });
    try {
      step = "tools";
      const opened = await openTools(
        me,
        settings,
        () => context.createCelEnvironment(),
      );
      // a tool refused only because time ran out is not a missing one
      signal.throwIfAborted();
      missing = opened.missing;
      step = "price";
      const terms = await priceOf(settings, provider, context, signal);
      return await answerQuestion({
        text,
        earlier,
        instructions: outputSchema === undefined
          ? settings.instructions
          : `${settings.instructions}\n\nGive your final answer as JSON and nothing else, matching this JSON Schema:\n${
            JSON.stringify(outputSchema)
          }`,
        provider,
        model: model.id,
        effort: model.effort,
        terms,
        limits,
        tools: opened.tools,
        check: outputSchema && answerCheck(outputSchema),
        startedAt,
        signal: context.signal,
        onModelCall: ({ costMicros }, estimated) =>
          logger.info("Model call: {cost}{estimated}", {
            cost: usd(costMicros),
            estimated: estimated ? ", the most it could have been" : "",
          }),
        onToolCall: (tool) => logger.info("Tool: {tool}", { tool }),
      });
    } finally {
      me.close();
    }
  }

  const seconds = Math.round((performance.now() - started) / 100) / 10;
  const { outcome, spend, effortDropped, ...used } = ended;
  if (outcome.status === "cancelled") throw new Error(outcome.reason);
  if (
    args.after !== undefined && await context.readResource(args.after) === null
  ) {
    logger.info("It cost {cost}", { cost: usd(spend.costMicros) });
    throw new Error(
      "The conversation this follows is no longer there, so the answer was not saved",
    );
  }
  const note = noteOf(missing, earlier, effortDropped);
  const id = newAnswerId();
  const answered = outcome.status === "answered";
  const record: Answer = {
    question: text,
    askedBy,
    askedAt: startedAt.toISOString(),
    ...(args.after === undefined ? {} : { after: args.after }),
    status: outcome.status,
    ...(answered ? { answer: outcome.answer } : { reason: outcome.reason }),
    ...(answered && outcome.output !== undefined
      ? { output: outcome.output }
      : {}),
    ...(note === undefined ? {} : { note }),
    provider: model.provider,
    model: model.id,
    ...used,
    toolCalls: [...used.toolCalls],
    inputTokens: spend.inputTokens + spend.cacheReadTokens +
      spend.cacheWriteTokens,
    outputTokens: spend.outputTokens,
    costUsd: spend.costMicros / 1_000_000,
    seconds,
  };
  const handle = await context.writeResource("answer", id, record, {
    lifetime: settings.keepAnswersFor,
  });
  if (note !== undefined) logger.warn("{note}", { note });
  if (!answered) {
    throw new Error(`${outcome.reason}. It is saved as ${id}`);
  }
  logger.info("Answer: {answer}", { answer: outcome.answer });
  logger.info("It cost {cost}. To follow it up, ask with after={id}", {
    cost: usd(spend.costMicros),
    id,
  });
  return { dataHandles: [handle] };
}

/** what the person asking has asked this agent, whoever may read its data */
async function own(
  { definition, initiatedBy, queryData }: OwnContext,
): Promise<{ records: readonly StoredRecord[]; askedBy: string }> {
  if (initiatedBy === undefined) {
    throw new Error("swamp did not say who is asking");
  }
  const found = await queryData(ownAnswersQuery(definition.name, initiatedBy));
  return { records: found as readonly StoredRecord[], askedBy: initiatedBy };
}

async function conversations(
  { skip }: z.infer<typeof ConversationsArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(context);
  const found = conversationsOf(records, askedBy, skip);
  const handle = await context.writeResource(
    "conversations",
    "conversations",
    found,
  );
  return { dataHandles: [handle] };
}

async function conversation(
  { id }: z.infer<typeof ConversationArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(context);
  const found = conversationWith(id, records, askedBy);
  const handle = await context.writeResource(
    "conversation",
    "conversation",
    found,
  );
  return { dataHandles: [handle] };
}

async function deleteConversation(
  { id }: z.infer<typeof ConversationArgsSchema>,
  context: DeleteContext,
) {
  const deleted = new Set<string>();
  const { records, askedBy } = await own(context);
  let next = deletionOrder(id, records, askedBy);
  while (next.length > 0) {
    for (const name of next) {
      await context.deleteResource(name);
      deleted.add(name);
    }
    // a question that was being answered may have been saved since
    next = followersOf(deleted, (await own(context)).records, askedBy);
  }
  context.logger.info("Deleted {count} of your saved answers", {
    count: deleted.size,
  });
  const handle = await context.writeResource("deletion", "deletion", {
    answers: deleted.size,
  });
  return { dataHandles: [handle] };
}

const usd = (micros: number) => `$${(micros / 1_000_000).toFixed(4)}`;

/** an agent that an admin sets up, and that answers as whoever asks */
export const behavior = {
  type: "@swamp/swamp-ai-agent",
  version: "2026.12.29.4",
  upgrades: [{
    toVersion: "2026.12.29.2",
    description: "New methods; the settings are the same",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.29.3",
    description: "A method to delete a conversation; the settings are the same",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.29.4",
    description: "A question can be input alone; the settings are the same",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  definedBy: "admin" as const,
  globalArguments: SettingsSchema,
  resources: {
    answer: {
      description:
        "One question and its answer. Anyone who may read this behavior's data can read it, whoever asked.",
      schema: AnswerSchema,
      lifetime: "30d" as const,
      garbageCollection: 5,
    },
    price: {
      description: "What the agent's model costs, from the public price list",
      schema: PriceListRecordSchema,
      lifetime: "infinite" as const,
      garbageCollection: 2,
    },
    // these go to whoever ran the method and are never kept: a copy would
    // be readable by others, and outlast the answers in it
    conversations: {
      description: "Your conversations with this agent. It is not kept.",
      schema: ConversationsSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    conversation: {
      description: "One of your conversations. It is not kept.",
      schema: ConversationSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    deletion: {
      description: "What delete_conversation deleted. It is not kept.",
      schema: DeletionSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
  },
  methods: {
    ask: {
      description:
        "Ask the agent a question. It reads only what you may read, and changes nothing.",
      kind: "read" as const,
      arguments: AskSchema,
      execute: ask,
    },
    conversations: {
      description:
        "List your own conversations with this agent, the last used first.",
      kind: "list" as const,
      arguments: ConversationsArgsSchema,
      execute: conversations,
    },
    conversation: {
      description: "Read one of your own conversations with this agent.",
      kind: "read" as const,
      arguments: ConversationArgsSchema,
      execute: conversation,
    },
    delete_conversation: {
      description:
        "Delete one of your own conversations with this agent. The logs of its runs stay.",
      // never `delete`: swamp then marks all that the agent saved as deleted,
      // whoever asked for it
      kind: "action" as const,
      arguments: ConversationArgsSchema,
      execute: deleteConversation,
    },
  },
};
