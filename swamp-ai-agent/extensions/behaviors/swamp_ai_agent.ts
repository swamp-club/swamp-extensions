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
import {
  ceilingOf,
  repeatable,
  type Settings,
  settingsProblems,
  SettingsSchema,
} from "./_lib/ai_agent/config.ts";
import {
  type Answer,
  AnswerSchema,
  type Conversation,
  conversationTo,
  newAnswerId,
  type PriceFrom,
} from "./_lib/ai_agent/conversation.ts";
import {
  commandFor,
  DraftError,
  draftNameOf,
  type DraftRecord,
  DraftRecordSchema,
  DraftSchema,
  type Offer,
  OfferSchema,
  ownDraft,
  ownDraftsQuery,
  toolsIn,
} from "./_lib/ai_agent/draft.ts";
import {
  attemptNameOf,
  AttemptSchema,
  basisOf,
  CHECK_SECONDS,
  isRecent,
  mayUse,
  tryDraft,
} from "./_lib/ai_agent/draft_check.ts";
import { evaluate, shortfallOf } from "./_lib/ai_agent/eval.ts";
import { evalsOf } from "./_lib/ai_agent/eval_cases.ts";
import {
  EvalReportSchema,
  EvalReportsSchema,
  newReportId,
  OwnReportSchema,
  ownReportsQuery,
  reportsOf,
  reportWith,
} from "./_lib/ai_agent/eval_reports.ts";
import {
  ConversationSchema,
  conversationsOf,
  ConversationsSchema,
  conversationWith,
  deletionOrder,
  DeletionSchema,
  followersOf,
  NoSuchConversationError,
  ownAnswersQuery,
  ownOf,
  type StoredRecord,
} from "./_lib/ai_agent/own_answers.ts";
import { maskOf, MASKS_SINCE } from "./_lib/ai_agent/masking.ts";
import { PriceListRecordSchema } from "./_lib/ai_agent/price_list.ts";
import {
  answerQuestion,
  atLimit,
  type Ended,
  failed,
  unasked,
} from "./_lib/ai_agent/question.ts";
import {
  askerOf,
  closeAccess,
  noteOf,
  NotReadyError,
  type ReadyContext,
  usd,
  withReadyAgent,
} from "./_lib/ai_agent/ready.ts";
import { couldRepeat, type Repeat, repeatOf } from "./_lib/ai_agent/repeats.ts";
import {
  isExpired,
  keptFor,
  overruled,
  type Timed,
  timeLeft,
  TIMES,
  traceTime,
  unexpired,
} from "./_lib/ai_agent/retention.ts";
import {
  runToolsOff,
  RunToolsSchema,
  type ToolResult,
  toolResult,
  ToolResultSchema,
} from "./_lib/ai_agent/run_tools.ts";
import { samplingOf } from "./_lib/ai_agent/sampling.ts";
import { sentTo, textOf } from "./_lib/ai_agent/sent.ts";
import {
  besides,
  Keeper,
  leftBehind,
  NOTE,
  type Note,
  notesQuery,
  OwnTraceSchema,
  traceFor,
  traceNameOf,
  traceQuery,
  TraceSchema,
} from "./_lib/ai_agent/trace.ts";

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

// not strict, for the same reason as `ask`'s
const EvalArgsSchema = z.object({
  cases: z.array(z.string().max(100)).min(1).optional().describe(
    "The names of the test cases to run. All of them if left out",
  ),
  failOnFailure: z.boolean().default(true).describe(
    "Whether the run fails if a case does not pass. The report is saved either way",
  ),
});

const TraceArgsSchema = z.object({
  id: z.string().max(100).describe("The id of one of your answers"),
});

const AnswerArgsSchema = z.object({
  id: z.string().max(100).describe("The id of one of your answers"),
});

const ReportArgsSchema = z.object({
  id: z.string().max(100).describe("The id of one of your eval reports"),
});

/** the parts of swamp's method context that reading one's own answers uses */
export interface OwnContext {
  readonly definition: { readonly name: string };
  /** who started the run, as swamp knows them */
  readonly initiatedBy?: string;
  queryData(predicate: string, select?: string): Promise<readonly unknown[]>;
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
}

/** the parts of swamp's method context that deleting one's own answers uses */
export interface DeleteContext extends OwnContext {
  readonly logger: AskContext["logger"];
  /** removes every version of one saved record */
  deleteResource(name: string): Promise<void>;
}

/** the parts of swamp's method context that `ask` uses */
export interface AskContext extends ReadyContext {
  readonly definition: { readonly name: string };
  readonly globalArgs: Settings;
  readonly signal: AbortSignal;
  /** swamp's own notes on the run: in a workflow, which run of it */
  readonly tagOverrides?: Readonly<Record<string, string>>;
  /** its tags on the run itself: from an app, which app */
  readonly runtimeTags?: Readonly<Record<string, string>>;
  /** knows the vault values that this run has read */
  readonly redactor?: unknown;
  deleteResource(name: string): Promise<void>;
  queryData(predicate: string, select?: string): Promise<readonly unknown[]>;
}

/** reads saved answers, and says of one past its time that there is none */
async function unexpiredAnswers(
  askedBy: string,
  { definition, readResource, queryData }: AskContext,
): Promise<(name: string) => Promise<unknown>> {
  const found = await queryData(
    ownAnswersQuery(definition.name, askedBy),
    TIMES,
  ) as readonly (Timed & { readonly name: string })[];
  const expired = new Set(
    found.filter((one) => isExpired(one)).map(({ name }) => name),
  );
  return async (name) => expired.has(name) ? null : await readResource(name);
}

/** saves what the tools returned, and gives the way to take it back */
async function saveTrace(
  keeper: Keeper | undefined,
  id: string,
  askedBy: string,
  lifetime: string,
  { writeResource, deleteResource, logger }: AskContext,
): Promise<{ readonly kept: boolean; undo(why: string): Promise<void> }> {
  const none = { kept: false, undo: () => Promise.resolve() };
  const record = keeper?.record(id, askedBy);
  if (record === undefined) return none;
  const name = traceNameOf(id);
  let handle: unknown;
  try {
    handle = await writeResource("trace", name, record, { lifetime });
  } catch (error) {
    logger.warn("What the tools returned could not be kept: {error}", {
      error: error instanceof Error ? error.message : String(error),
    });
    return none;
  }
  const undo = async (why: string) => {
    try {
      await deleteResource(nameOf(handle) ?? name);
      logger.warn("What the tools returned is not kept: {why}", { why });
    } catch {
      // an answer that was paid for must not be lost to this
      logger.warn(
        "What the tools returned should not be kept, as {why}, but could not be deleted. It can't be opened as yours, and swamp has it under {name}",
        { why, name: nameOf(handle) ?? name },
      );
    }
  };
  if (!isAsAsked(handle, name, lifetime)) {
    await undo(OTHER_RULES);
    return none;
  }
  return { kept: true, undo };
}

const OTHER_RULES =
  "a workflow's step or the agent's own resources set another lifetime or name";

const nameOf = (handle: unknown) =>
  (handle as { readonly name?: string } | undefined)?.name;

/** whether swamp keeps a record under the name and for the time it was given */
const isAsAsked = (handle: unknown, name: string, lifetime: string) =>
  (nameOf(handle) ?? name) === name &&
  overruled({ lifetime, stored: true }, handle) === undefined;

async function ask(args: z.infer<typeof AskSchema>, context: AskContext) {
  const settings = context.globalArgs;
  const { logger } = context;
  const { askedBy } = askerOf(context);
  const startedAt = new Date();
  const started = performance.now();
  const sent = sentTo(settings, args);
  const text = textOf(sent);
  const kept = keptFor(settings.keepAnswersFor, context.tagOverrides);
  if (args.after !== undefined && !kept.stored) {
    throw new Error(
      `${
        kept.why ?? "This agent keeps no answers"
      }, so a question can't follow an earlier one. Ask without \`after\``,
    );
  }
  const outOfTime = AbortSignal.timeout(settings.limits.seconds * 1000);
  // part of checking the input: a refusal here is not a question that ran
  const earlier: Conversation = args.after === undefined
    ? { turns: [] }
    : await conversationTo(
      args.after,
      askedBy,
      await unexpiredAnswers(askedBy, context),
    );
  // swamp keeps the log, so it has no text of an answer that is not kept, and
  // never the input: the log outlives a conversation that is deleted
  if (kept.stored) {
    logger.info("Question: {question}", {
      question: sent.question ?? "(only input)",
    });
  }

  const { model } = settings;
  const mask = maskOf(context.redactor);
  const wanted = kept.stored && settings.trace?.toolResults === true;
  const keeper = wanted && mask !== undefined ? new Keeper(mask) : undefined;
  if (wanted && mask === undefined) {
    logger.warn(
      "What the tools return is not kept, as it can't be masked. That needs swamp {version} or newer",
      { version: MASKS_SINCE },
    );
  }
  let missing = 0;
  let priceFrom: PriceFrom | undefined;
  let ended: Ended;
  try {
    ended = await withReadyAgent(
      settings,
      context,
      AbortSignal.any([context.signal, outOfTime]),
      (agent) => {
        missing = agent.opened.missing;
        priceFrom = agent.priceFrom;
        return answerQuestion(agent.question({
          text,
          earlier,
          startedAt,
          signal: context.signal,
          keeper,
          onModelCall: ({ costMicros }, estimated) =>
            logger.info("Model call: {cost}{estimated}", {
              cost: usd(costMicros),
              estimated: estimated ? ", the most it could have been" : "",
            }),
          onToolCall: (tool) => logger.info("Tool: {tool}", { tool }),
        }));
      },
    );
  } catch (error) {
    // nothing past the first model call throws
    if (context.signal.aborted) throw new Error("The question was cancelled");
    if (!(error instanceof NotReadyError)) throw error;
    if (outOfTime.aborted) {
      ended = unasked(atLimit("seconds"));
    } else {
      logger.warn("The question could not start: {error}", {
        error: error.why,
      });
      ended = unasked(failed("not_started", error.message));
    }
  }

  const seconds = Math.round((performance.now() - started) / 100) / 10;
  const { outcome, spend, effortDropped, samplingUnused, ...used } = ended;
  const sampling = samplingOf(model);
  if (outcome.status === "cancelled") throw new Error(outcome.reason);
  if (
    args.after !== undefined && await context.readResource(args.after) === null
  ) {
    logger.info("It cost {cost}", { cost: usd(spend.costMicros) });
    throw new Error(
      "The conversation this follows is no longer there, so the answer was not saved",
    );
  }
  const note = noteOf(missing, earlier, { effortDropped, samplingUnused });
  const id = newAnswerId();
  const answered = outcome.status === "answered";
  const lifetime = traceTime(settings.trace?.keepFor, kept);
  // first, so that an answer that can be seen has its trace already
  const trace = await saveTrace(keeper, id, askedBy, lifetime, context);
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
    ...(priceFrom === undefined ? {} : { priceFrom }),
    ...(sampling === undefined ? {} : { sampling }),
    ...(samplingUnused.length === 0
      ? {}
      : { samplingUnused: [...samplingUnused] }),
    toolCalls: [...used.toolCalls],
    steps: [...used.steps],
    ...(trace.kept ? { trace: lifetime } : {}),
    inputTokens: spend.inputTokens + spend.cacheReadTokens +
      spend.cacheWriteTokens,
    outputTokens: spend.outputTokens,
    costUsd: spend.costMicros / 1_000_000,
    seconds,
  };
  const save = (record: Answer) =>
    context.writeResource("answer", id, record, { lifetime: kept.lifetime });
  let handle = await save(record).catch(async (error) => {
    if (trace.kept) await trace.undo("the answer could not be saved");
    throw error;
  });
  if (trace.kept && !isAsAsked(handle, id, kept.lifetime)) {
    await trace.undo(OTHER_RULES);
    // it says that a trace is kept
    const { trace: _, ...without } = record;
    handle = await save(without).catch((error) => {
      logger.warn(
        "The answer {id} is saved, but still says that what the tools returned is kept: {error}",
        { id, error: error instanceof Error ? error.message : String(error) },
      );
      return handle;
    });
  }
  const other = overruled(kept, handle);
  if (other !== undefined) logger.warn("{other}", { other });
  const cost = usd(spend.costMicros);
  if (!kept.stored) {
    logger.info("It cost {cost}", { cost });
    if (other === undefined) {
      logger.info("{why}, so this one is not kept", {
        why: kept.why ?? "This agent keeps no answers",
      });
    }
    // the app shows the error in place of a record, and tells by the cost
    if (!answered) throw new Error(`${outcome.reason}. It cost ${cost}`);
    // swamp's own summary of a run cuts long text
    logger.info("To see a long answer whole, ask with --json", {});
    return { dataHandles: [handle] };
  }
  if (note !== undefined) logger.warn("{note}", { note });
  if (!answered) {
    throw new Error(`${outcome.reason}. It is saved as ${id}`);
  }
  logger.info("Answer: {answer}", { answer: outcome.answer });
  logger.info("It cost {cost}. To follow it up, ask with after={id}", {
    cost,
    id,
  });
  // the app shows the answer first, and then asks for the offer itself
  const inApp = Object.hasOwn(context.runtimeTags ?? {}, "swamp.app");
  if (!inApp && couldRepeat(record, repeatable(settings))) {
    const { times, command } = await offerFor(id, context);
    if (command !== undefined) {
      logger.info(
        "You have asked this in {times} conversations. A workflow can do it without a model. To see it, and save it if you may create a workflow of that name: {command}",
        { times, command },
      );
    }
  }
  return { dataHandles: [handle] };
}

const noOffer = (costUsd: number): Offer => ({ offered: false, costUsd });

/**
 * A workflow in place of a question that somebody keeps asking, or none. The
 * answer is there already, so nothing that goes wrong here may say otherwise
 */
async function offerFor(id: string, context: AskContext): Promise<Offer> {
  const { globalArgs: settings, logger, tagOverrides, definition } = context;
  const inWorkflow = tagOverrides?.workflowRunId !== undefined;
  if (runToolsOff(settings) !== undefined || inWorkflow) return noOffer(0);
  let costUsd = 0;
  try {
    const { records, askedBy } = await own(context);
    const answers = unexpired(records);
    const repeat = repeatOf(id, answers, askedBy, repeatable(settings));
    if (repeat === undefined) return noOffer(0);
    const offer = (): Offer => ({
      offered: true,
      times: repeat.alike.length,
      command: commandFor(definition.name, id),
      costUsd,
    });
    const drafts = unexpired((await own(context, ownDraftsQuery)).records);
    const known = ownDraft(id, drafts, askedBy);
    if (known !== undefined) {
      return await isUsable(known, context, true) ? offer() : noOffer(0);
    }
    const attempt = await attemptNameOf(askedBy, repeat, settings);
    if (isRecent(await context.readResource(attempt))) return noOffer(0);
    const spent = ownOf(answers, askedBy).get(id)!;
    const tried = await tryRepeat(repeat, spent, askedBy, context);
    costUsd = tried.costUsd;
    if (costUsd > 0) {
      logger.info("To look for a workflow cost {cost}", {
        cost: usd(costUsd * 1_000_000),
      });
    }
    if (!tried.ok) {
      logger.info("No workflow is offered for this: {why}", { why: tried.why });
      return noOffer(costUsd);
    }
    const answer = answers.find(({ name }) => name === id)!;
    await saveDraft(tried.draft, timeLeft(answer), context);
    return offer();
  } catch (error) {
    logger.info("No workflow is offered for this: {why}", {
      // any other error could quote what was asked or found
      why: error instanceof NotReadyError
        ? error.why
        : error instanceof DraftError
        ? error.message
        : "Something in the agent itself went wrong",
    });
    return noOffer(costUsd);
  }
}

/** opens the agent once more, as an answer's own access has ended */
function tryRepeat(
  repeat: Repeat,
  spent: Answer,
  askedBy: string,
  context: AskContext,
) {
  const { globalArgs: settings, readResource, writeResource } = context;
  const signal = AbortSignal.any([
    context.signal,
    AbortSignal.timeout(CHECK_SECONDS * 1000),
  ]);
  return withReadyAgent(
    settings,
    context,
    signal,
    ({ me, question }) =>
      tryDraft({
        agent: context.definition.name,
        settings,
        askedBy,
        repeat,
        spent,
        me,
        cel: () => context.createCelEnvironment(),
        base: question({
          text: "",
          earlier: { turns: [] },
          startedAt: new Date(),
          signal,
        }),
        redactor: context.redactor,
        signal,
        readAttempt: (name) => readResource(name),
        saveAttempt: (name, attempt) =>
          writeResource("attempt", name, attempt, { lifetime: "30d" }),
      }),
  );
}

/** whether a draft's tools are as they were, for whoever asks */
async function isUsable(
  draft: DraftRecord,
  context: AskContext,
  /** also whether they could save it and run it */
  toOffer = false,
): Promise<boolean> {
  const { globalArgs: settings, signal, logger, definition } = context;
  const { asCaller } = askerOf(context);
  const me = await asCaller({ ceiling: ceilingOf(settings), signal });
  try {
    return await basisOf(me, settings, toolsIn(draft)) === draft.basis &&
      (!toOffer || await mayUse(me, definition.name));
  } finally {
    closeAccess(me, logger);
  }
}

/** a draft goes no later than its answer, or is not kept at all */
async function saveDraft(
  draft: DraftRecord,
  lifetime: string | undefined,
  { writeResource, deleteResource }: AskContext,
) {
  if (lifetime === undefined) {
    throw new DraftError("The answer it is made from is about to expire");
  }
  const name = draftNameOf(draft.answer);
  const handle = await writeResource("draft", name, draft, { lifetime });
  if (isAsAsked(handle, name, lifetime)) return;
  await deleteResource(nameOf(handle) ?? name);
  throw new DraftError(OTHER_RULES);
}

async function offerWorkflow(
  { id }: z.infer<typeof AnswerArgsSchema>,
  context: AskContext,
) {
  const { records, askedBy } = await own(context);
  if (!ownOf(unexpired(records), askedBy).has(id)) {
    throw new NoSuchConversationError();
  }
  const handle = await context.writeResource(
    "offer",
    "offer",
    { ...await offerFor(id, context) },
  );
  return { dataHandles: [handle] };
}

/** for `swamp workflow create --from`, which runs it again before it saves */
async function draft(
  { id }: z.infer<typeof AnswerArgsSchema>,
  context: AskContext,
) {
  const off = runToolsOff(context.globalArgs);
  if (off !== undefined) throw new DraftError(off);
  const { records, askedBy } = await own(context, ownDraftsQuery);
  const found = ownDraft(id, unexpired(records), askedBy);
  const answers = ownOf(unexpired((await own(context)).records), askedBy);
  if (found === undefined || !answers.has(id)) {
    throw new DraftError(
      "You have no draft from an answer with that id. It may have expired, or been deleted",
    );
  }
  if (!await isUsable(found, context)) {
    throw new DraftError(
      "The agent's tools have changed since this draft was checked, or you may no longer use them",
    );
  }
  const { workflow, warnings } = found;
  const handle = await context.writeResource(
    "workflowDraft",
    "workflowDraft",
    { workflow, warnings },
  );
  return { dataHandles: [handle] };
}

async function runTools(
  args: z.infer<typeof RunToolsSchema>,
  context: AskContext,
) {
  const result: ToolResult = await toolResult(args, context);
  const { logger, globalArgs, tagOverrides } = context;
  const kept = keptFor(globalArgs.keepAnswersFor, tagOverrides);
  const handle = await context.writeResource(
    "toolResult",
    `result-${crypto.randomUUID()}`,
    result,
    { lifetime: kept.lifetime },
  );
  const other = overruled(kept, handle);
  if (other !== undefined) logger.warn("{other}", { other });
  // who may not read this behavior's data sees it only here
  logger.info("Result: {result}", { result: JSON.stringify(result) });
  return { dataHandles: [handle] };
}

/** what the person asking has asked this agent, whoever may read its data */
async function own(
  { definition, initiatedBy, queryData }: OwnContext,
  queryFor = ownAnswersQuery,
): Promise<{ records: readonly StoredRecord[]; askedBy: string }> {
  if (initiatedBy === undefined) {
    throw new Error("swamp did not say who is asking");
  }
  const found = await queryData(queryFor(definition.name, initiatedBy));
  return { records: found as readonly StoredRecord[], askedBy: initiatedBy };
}

async function conversations(
  { skip }: z.infer<typeof ConversationsArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(context);
  const found = conversationsOf(unexpired(records), askedBy, skip);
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
  const drafts = unexpired((await own(context, ownDraftsQuery)).records);
  const found = conversationWith(
    id,
    unexpired(records),
    askedBy,
    (id) =>
      ownDraft(id, drafts, askedBy) && commandFor(context.definition.name, id),
  );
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
  const { definition, queryData, deleteResource } = context;
  const { records, askedBy } = await own(context);
  // read after the answers: each of those had its trace before it was saved,
  // and a draft comes while the agent is busy, so never during a delete
  const notes = async () =>
    await queryData(notesQuery(definition.name), NOTE) as readonly Note[];
  let kept = await notes();
  const deleteNote = async (note: string) => {
    try {
      await deleteResource(note);
    } catch (error) {
      // swamp's own cleanup may have been first
      if ((await notes()).some(({ name }) => name === note)) throw error;
    }
  };
  let next = deletionOrder(id, records, askedBy);
  while (next.length > 0) {
    for (const name of next) {
      for (const note of besides(name)) {
        if (kept.some((one) => one.name === note)) await deleteNote(note);
      }
      await deleteResource(name);
      deleted.add(name);
    }
    // a question that was being answered may have been saved since
    next = followersOf(deleted, (await own(context)).records, askedBy);
    kept = await notes();
  }
  for (const name of leftBehind(kept)) {
    // none of this conversation's, which is gone by now
    await deleteNote(name).catch((error) =>
      context.logger.warn(
        "{name}, which is left from another question, could not be deleted: {error}",
        { name, error: error instanceof Error ? error.message : String(error) },
      )
    );
  }
  context.logger.info("Deleted {count} of your saved answers", {
    count: deleted.size,
  });
  const handle = await context.writeResource("deletion", "deletion", {
    answers: deleted.size,
  });
  return { dataHandles: [handle] };
}

async function trace(
  { id }: z.infer<typeof TraceArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(
    context,
    (agent, askedBy) =>
      `${ownAnswersQuery(agent, askedBy)} && name == ${JSON.stringify(id)}`,
  );
  const there = unexpired(records).some(({ name }) => name === id);
  const { queryData, definition: { name } } = context;
  const found = there ? await queryData(traceQuery(name, id)) : [];
  const handle = await context.writeResource(
    "ownTrace",
    "ownTrace",
    traceFor(id, found as readonly StoredRecord[], askedBy),
  );
  return { dataHandles: [handle] };
}

/** the parts of swamp's method context that `eval` uses */
export interface EvalMethodContext extends AskContext {
  readonly modelType: unknown;
  readonly definitionRepository: {
    findByName(
      type: unknown,
      name: string,
    ): Promise<{ readonly globalArguments: Record<string, unknown> } | null>;
  };
}

async function evalCases(
  { cases, failOnFailure }: z.infer<typeof EvalArgsSchema>,
  context: EvalMethodContext,
) {
  const { globalArgs: settings, logger, modelType, definition } = context;
  const saved = await context.definitionRepository.findByName(
    modelType,
    definition.name,
  );
  if (saved === null) {
    throw new Error("The agent's saved settings could not be read");
  }
  const evals = evalsOf(
    settings,
    saved.globalArguments.evals,
    cases,
    () => context.createCelEnvironment(),
  );
  const report = await evaluate(settings, evals, context).catch((error) => {
    if (error instanceof NotReadyError && !context.signal.aborted) {
      logger.warn("The eval could not start: {error}", { error: error.why });
    }
    throw context.signal.aborted ? new Error("The eval was cancelled") : error;
  });
  const id = newReportId();
  const kept = keptFor(settings.keepAnswersFor, context.tagOverrides);
  const handle = await context.writeResource("evalReport", id, report, {
    lifetime: kept.lifetime,
  });
  const other = overruled(kept, handle);
  if (other !== undefined) logger.warn("{other}", { other });
  const shortfall = shortfallOf(report);
  logger.info("{passed} of {all} cases passed. It cost {cost}", {
    passed: report.passed,
    all: report.cases.length,
    cost: usd(report.costUsd * 1_000_000),
  });
  if (shortfall !== undefined && failOnFailure) {
    throw new Error(
      kept.stored
        ? `${shortfall}. The report is saved as ${id}`
        : `${shortfall}. The report is not kept. To see one, run with failOnFailure=false and --json`,
    );
  }
  if (!kept.stored) return { dataHandles: [handle] };
  logger.info("The report is saved as {id}", { id });
  return { dataHandles: [handle] };
}

async function evalReports(
  { skip }: z.infer<typeof ConversationsArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(context, ownReportsQuery);
  const handle = await context.writeResource(
    "evalReports",
    "evalReports",
    reportsOf(unexpired(records), askedBy, skip),
  );
  return { dataHandles: [handle] };
}

async function evalReport(
  { id }: z.infer<typeof ReportArgsSchema>,
  context: OwnContext,
) {
  const { records, askedBy } = await own(context, ownReportsQuery);
  const handle = await context.writeResource(
    "ownEvalReport",
    "ownEvalReport",
    reportWith(id, unexpired(records), askedBy),
  );
  return { dataHandles: [handle] };
}

async function deleteEvalReport(
  { id }: z.infer<typeof ReportArgsSchema>,
  context: DeleteContext,
) {
  const { records, askedBy } = await own(context, ownReportsQuery);
  await context.deleteResource(reportWith(id, records, askedBy).id);
  context.logger.info("Deleted your report {id}", { id });
  return { dataHandles: [] };
}

/** an agent that an admin sets up, and that answers as whoever asks */
export const behavior = {
  type: "@swamp/swamp-ai-agent",
  version: "2027.01.02.1",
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
  }, {
    toVersion: "2026.12.29.5",
    description:
      "Test cases for an agent, in a new setting; the ones you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "More ways to say how long answers are kept; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "More model providers, and prices of your own; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.3",
    description:
      "New settings for how much answers vary; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "Answers have their steps, and a new setting keeps what tools returned; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.5",
    description: "Fixes; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.1",
    description:
      "Claude and OpenAI models cache an agent's tools; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.2",
    description:
      "The model is told the date and time; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.02.1",
    description:
      "Saved workflows run the agent's tools without a model, and are on unless offerWorkflows is false; the settings you have still work",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  definedBy: "admin" as const,
  globalArguments: SettingsSchema,
  checks: {
    "model-settings": {
      description:
        "The model's settings work together. `swamp behavior validate` says so before anybody asks",
      // a question makes sure by itself, and what was saved can always be deleted
      appliesTo: ["eval"],
      execute: ({ globalArgs }: { readonly globalArgs: Settings }) => {
        const errors = settingsProblems(globalArgs);
        return Promise.resolve({ pass: errors.length === 0, errors });
      },
    },
  },
  resources: {
    answer: {
      description:
        "One question and its answer. Anyone who may read this behavior's data can read it, whoever asked.",
      schema: AnswerSchema,
      lifetime: "30d" as const,
      garbageCollection: 5,
    },
    trace: {
      description:
        "What an agent's tools returned for one answer, if an admin turned that on. Anyone who may read this behavior's data can read it, whoever asked.",
      schema: TraceSchema,
      lifetime: "7d" as const,
      garbageCollection: 5,
    },
    toolResult: {
      description:
        "What the agent's tools gave a saved workflow, or what was worked out from it. Anyone who may read this behavior's data can read it, whoever ran it.",
      schema: ToolResultSchema,
      lifetime: "30d" as const,
      garbageCollection: 5,
    },
    draft: {
      description:
        "A workflow that could take the place of a question somebody keeps asking. Anyone who may read this behavior's data can read it, whoever asked.",
      schema: DraftRecordSchema,
      lifetime: "30d" as const,
      garbageCollection: 5,
    },
    attempt: {
      description:
        "That the agent looked for such a workflow, so that it doesn't look again for 30 days. Its name is a hash.",
      schema: AttemptSchema,
      lifetime: "30d" as const,
      garbageCollection: 1,
    },
    evalReport: {
      description:
        "One eval: its cases, their answers and what passed. Anyone who may read this behavior's data can read it, whoever ran it.",
      schema: EvalReportSchema,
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
    ownTrace: {
      description:
        "What the tools returned for one of your answers. It is not kept.",
      schema: OwnTraceSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    evalReports: {
      description: "Your eval reports from this agent. It is not kept.",
      schema: EvalReportsSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    ownEvalReport: {
      description: "One of your eval reports. It is not kept.",
      schema: OwnReportSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    offer: {
      description:
        "Whether a workflow can take the place of one of your questions. It is not kept.",
      schema: OfferSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 1,
    },
    workflowDraft: {
      description:
        "One of your drafts, for swamp workflow create --from. It is not kept.",
      schema: DraftSchema,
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
    run_tools: {
      description:
        "Run the agent's own tools without the model, for a saved workflow. It reads only what you may read.",
      // it only reads, but agents are given only read and list methods, and
      // none may have another's tools
      kind: "action" as const,
      arguments: RunToolsSchema,
      execute: runTools,
    },
    offer_workflow: {
      description:
        "See whether a workflow can take the place of a question you keep asking. It can cost up to what is left of the question's own limit.",
      // it only reads, but may cost money, so no agent can have it as a tool
      kind: "action" as const,
      arguments: AnswerArgsSchema,
      execute: offerWorkflow,
    },
    draft: {
      description:
        "The workflow that was offered for one of your own answers, for swamp workflow create --from.",
      kind: "read" as const,
      arguments: AnswerArgsSchema,
      execute: draft,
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
    trace: {
      description:
        "Read what the tools returned for one of your own answers, if this agent keeps it.",
      // it only reads, but agents are given only read and list methods, and
      // none should get at what another agent kept
      kind: "action" as const,
      arguments: TraceArgsSchema,
      execute: trace,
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
    eval: {
      description:
        "Run the agent's test cases and check the answers. It reads only what you may read. It can cost up to the agent's evals.costUsd.",
      // it only reads, but agents are given only read and list methods, and
      // none may spend this much by itself
      kind: "action" as const,
      arguments: EvalArgsSchema,
      execute: evalCases,
    },
    eval_reports: {
      description: "List your own eval reports from this agent, latest first.",
      kind: "list" as const,
      arguments: ConversationsArgsSchema,
      execute: evalReports,
    },
    eval_report: {
      description: "Read one of your own eval reports from this agent.",
      kind: "read" as const,
      arguments: ReportArgsSchema,
      execute: evalReport,
    },
    delete_eval_report: {
      description:
        "Delete one of your own eval reports. The logs of its run stay.",
      kind: "action" as const,
      arguments: ReportArgsSchema,
      execute: deleteEvalReport,
    },
  },
};
