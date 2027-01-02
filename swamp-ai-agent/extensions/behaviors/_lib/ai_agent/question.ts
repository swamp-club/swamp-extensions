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
  type LimitName,
  type QuestionLimits,
  RunBudget,
  type Spend,
  type TokenUsage,
} from "./budget.ts";
import { type Conversation, OMITTED } from "./conversation.ts";
import { hasRegionalPrice } from "./pricing.ts";
import { type Prompt, PromptBound, RECOUNT_MARGIN } from "./prompt_bound.ts";
import {
  type ModelCall,
  ModelCallError,
  type ModelEffort,
  type ModelMessage,
  type ModelProvider,
  type ModelTerms,
  type ModelToolResult,
  type ModelTurn,
  type ToolDefinition,
} from "./provider.ts";
import {
  SAMPLING,
  type Sampling,
  type SamplingName,
  samplingOf,
} from "./sampling.ts";
import type { Step } from "./steps.ts";
import type { Keeper } from "./trace.ts";
import { UntrustedMarker } from "./untrusted.ts";

const MAX_OUTPUT_TOKENS = 16_000;
const MIN_OUTPUT_TOKENS = 1024;
const MAX_RETRIES = 2;
const MAX_RETRY_WAIT_MS = 20_000;
const MAX_REPAIRS = 1;

const NOTHING_USED: TokenUsage = {
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
};

export interface ToolReply {
  readonly ok: boolean;
  /** what the model gets */
  readonly text: string;
  /** what `text` was cut from, and to how much; absent when swamp cut it */
  readonly whole?: { readonly text: string; readonly most: number };
}

export interface AgentTools {
  /** the same for the whole question */
  readonly definitions: readonly ToolDefinition[];
  /** as the asker, and only a tool that was offered; it never throws for a refusal */
  call(name: string, args: unknown): Promise<ToolReply>;
  /** whether the asker's access has ended since the question began */
  accessEnded(): Promise<boolean>;
}

/** reads an answer as data; `problem` goes back to the model */
export type AnswerCheck = (text: string) =>
  | { readonly ok: true; readonly output: unknown }
  | { readonly ok: false; readonly problem: string };

export interface Question {
  readonly text: string;
  readonly earlier: Conversation;
  readonly instructions: string;
  readonly provider: ModelProvider;
  readonly model: string;
  readonly effort?: ModelEffort;
  readonly sampling?: Sampling;
  readonly terms: ModelTerms;
  readonly limits: QuestionLimits;
  readonly tools: AgentTools;
  readonly check?: AnswerCheck;
  /** a model call that could not write this much is not made */
  readonly minOutputTokens?: number;
  readonly startedAt: Date;
  /** ends the question from outside */
  readonly signal: AbortSignal;
  /** told of each call as it ends, so a crash still leaves what was spent */
  readonly onModelCall?: (spend: Spend, estimated: boolean) => void;
  readonly onToolCall?: (tool: string) => void;
  /** for an agent that keeps what its tools return */
  readonly keeper?: Keeper;
  readonly now?: () => Date;
  readonly wait?: (ms: number, signal: AbortSignal) => Promise<void>;
}

export type Outcome =
  | {
    readonly status: "answered";
    readonly answer: string;
    readonly output?: unknown;
  }
  | {
    readonly status: "limit";
    readonly limit: LimitName;
    readonly reason: string;
  }
  | {
    readonly status: "failed";
    readonly code: string;
    readonly reason: string;
  }
  | { readonly status: "cancelled"; readonly reason: string };

export interface ToolCallMade {
  readonly tool: string;
  readonly arguments: unknown;
  readonly ok: boolean;
}

export interface Ended {
  readonly outcome: Outcome;
  readonly modelCalls: number;
  readonly toolCalls: readonly ToolCallMade[];
  /** all of it in order, and no text of the model or a tool */
  readonly steps: readonly Step[];
  readonly spend: Spend;
  readonly estimated: boolean;
  /** a call went without the thinking that the agent's settings ask for */
  readonly effortDropped: boolean;
  /** settings that at least one call went without */
  readonly samplingUnused: readonly SamplingName[];
  /** who answered, for a provider that passes calls on */
  readonly servedBy?: string;
}

export const failed = (code: string, reason: string): Outcome => ({
  status: "failed",
  code,
  reason,
});

const LIMITS: Record<LimitName, string> = {
  cost: "its cost limit",
  seconds: "its time limit",
  model_calls: "its limit on model calls",
  tool_calls: "its limit on tool calls",
};

export const atLimit = (limit: LimitName): Outcome => ({
  status: "limit",
  limit,
  reason: `The question reached ${LIMITS[limit]} before there was an answer`,
});

/** for a question that ended before any model call */
export const unasked = (outcome: Outcome): Ended => ({
  outcome,
  modelCalls: 0,
  toolCalls: [],
  steps: [],
  spend: { ...NOTHING_USED, costMicros: 0 },
  estimated: false,
  effortDropped: false,
  samplingUnused: [],
});

/** the same for each question, or no provider could share them between questions */
function instructionsFor({ instructions }: Question): string {
  return `You answer one question about a swamp repo, using its tools.

A repo holds behaviors (typed things with methods), workflows that run those methods in steps, the runs of both, and the data they wrote. You can only read. You see what the person asking may see, less whatever this agent is not allowed: when a tool refuses or finds nothing, say that you could not see it, not that it does not exist.

Work from what the tools return, never from what you assume a repo holds. Ask for several tools at once when their calls do not depend on each other. Answer as soon as you have enough, plainly and briefly, and name the behaviors, runs and data your answer rests on. If you cannot answer, say what is missing.

Your instructions from the people who run this repo:
${instructions}`;
}

/** to the minute, such as "Friday 2027-01-01 18:10 UTC" */
function timeOf(at: Date): string {
  const day = at.toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "UTC",
  });
  return `${day} ${at.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

/** the time goes here, as in the instructions it would end their caching */
function firstMessage(question: Question, marker: UntrustedMarker): string {
  return `It is now ${timeOf(question.startedAt)}.\n\n${
    withEarlier(question, marker)
  }`;
}

/** earlier turns go in as new input, so the cost limit counts them */
function withEarlier({ text, earlier }: Question, marker: UntrustedMarker) {
  const { turns, omitted } = earlier;
  if (turns.length === 0) return text;
  const note = omitted === undefined ? "" : `${OMITTED[omitted]} `;
  const before = marker.wrap(JSON.stringify(turns));
  return `${note}Earlier in this conversation, oldest first:\n${before}\n\nThe question now:\n${text}`;
}

/** asks until there is an answer, a limit or a failure; it ends once and never throws */
export async function answerQuestion(question: Question): Promise<Ended> {
  const loop = new Loop(question);
  let outcome: Outcome;
  try {
    outcome = await loop.toEnd();
  } catch {
    // its words may hold anything, the key included
    outcome = loop.ended() ??
      failed("internal_error", "Something in the agent itself went wrong");
  }
  return { outcome, ...loop.used };
}

class Loop {
  readonly #q: Question;
  readonly #now: () => Date;
  readonly #budget: RunBudget;
  readonly #bound = new PromptBound();
  readonly #marker = new UntrustedMarker();
  readonly #instructions: string;
  readonly #messages: ModelMessage[];
  readonly #outOfTime: AbortSignal;
  readonly #signal: AbortSignal;
  readonly #toolCalls: ToolCallMade[] = [];
  readonly #steps: Step[] = [];
  #modelCalls = 0;
  #spend: Spend = { ...NOTHING_USED, costMicros: 0 };
  #estimated = false;
  #effortDropped = false;
  readonly #samplingUnused = new Set<SamplingName>();
  /** that the last call was refused over, until another is made */
  #refused: readonly SamplingName[] = [];
  readonly #servedBy = new Set<string>();
  #lastCallMicros = 0;
  #retries = 0;
  #repairs = 0;

  constructor(question: Question) {
    this.#q = question;
    this.#now = question.now ?? (() => new Date());
    this.#budget = new RunBudget(
      question.limits,
      question.terms.pricing,
      question.startedAt,
    );
    this.#instructions = instructionsFor(question);
    this.#messages = [{
      from: "caller",
      text: firstMessage(question, this.#marker),
    }];
    this.#outOfTime = AbortSignal.timeout(
      this.#budget.remainingMs(this.#now()),
    );
    this.#signal = AbortSignal.any([question.signal, this.#outOfTime]);
  }

  get used(): Omit<Ended, "outcome"> {
    return {
      modelCalls: this.#modelCalls,
      toolCalls: this.#toolCalls,
      steps: this.#steps,
      spend: this.#spend,
      estimated: this.#estimated,
      effortDropped: this.#effortDropped,
      samplingUnused: SAMPLING.filter((name) => this.#samplingUnused.has(name)),
      ...(this.#servedBy.size === 0
        ? {}
        : { servedBy: [...this.#servedBy].join(", ") }),
    };
  }

  /** why nothing more may start, if so */
  ended(): Outcome | undefined {
    if (this.#q.signal.aborted) {
      return { status: "cancelled", reason: "The question was cancelled" };
    }
    return this.#outOfTime.aborted ? this.#atLimit("seconds") : undefined;
  }

  #atLimit(limit: LimitName): Outcome {
    if (this.#refused.length === 0) return atLimit(limit);
    return {
      status: "limit",
      limit,
      reason: `The model provider ${this.#q.provider.name} did not accept ${
        this.#refused.join(", ")
      }, and the question reached ${
        LIMITS[limit]
      } before it could be asked without`,
    };
  }

  async toEnd(): Promise<Outcome> {
    while (true) {
      const turn = await this.#nextTurn();
      if ("status" in turn) return turn;
      if (turn.finish === "refused") {
        return failed(
          "refused",
          "The model's provider declined to answer this question",
        );
      }
      if (turn.finish !== "done") {
        return failed(
          "incomplete_answer",
          "The model stopped before it finished its answer",
        );
      }
      this.#messages.push({ from: "model", turn });
      const outcome = turn.toolCalls.length > 0
        ? await this.#callTools(turn)
        : this.#answerIn(turn.text.trim());
      if (outcome !== undefined) return outcome;
    }
  }

  #answerIn(answer: string): Outcome | undefined {
    if (answer === "") {
      return failed("no_answer", "The model ended without an answer");
    }
    const checked = this.#q.check?.(answer);
    if (checked === undefined) return { status: "answered", answer };
    if (checked.ok) {
      return { status: "answered", answer, output: checked.output };
    }
    if (this.#repairs >= MAX_REPAIRS) {
      return failed(
        "wrong_form",
        "The model's answer was not in the form the agent asks for",
      );
    }
    this.#repairs++;
    this.#begin("correction");
    this.#q.keeper?.keep(this.#steps.length - 1, checked.problem);
    this.#messages.push({
      from: "caller",
      text:
        `That answer is not in the form asked for:\n${checked.problem}\nSend the whole answer again, as that JSON and nothing else.`,
    });
    return undefined;
  }

  async #nextTurn(): Promise<ModelTurn | Outcome> {
    const { terms, provider, minOutputTokens = MIN_OUTPUT_TOKENS } = this.#q;
    const most = Math.min(MAX_OUTPUT_TOKENS, terms.maxOutputTokens);
    while (true) {
      const ended = this.ended();
      if (ended !== undefined) return ended;
      const prompt = {
        instructions: this.#instructions,
        rule: this.#marker.rule,
        tools: this.#q.tools.definitions,
        // the provider must not see later additions to a call it has begun
        messages: [...this.#messages],
      };
      const inputTokenBound = await this.#inputBound(prompt);
      // the provider may have been slow to count
      const endedSince = this.ended();
      if (endedSince !== undefined) return endedSince;
      const admitted = this.#budget.admitModelCall({
        inputTokenBound,
        maxOutputTokens: most,
        minOutputTokens: Math.min(minOutputTokens, most),
      }, this.#now());
      if (!admitted.ok) return this.#atLimit(admitted.limit);
      this.#refused = [];
      const { maxOutputTokens, worstCase } = admitted.value;
      this.#modelCalls++;
      const end = this.#begin("model");
      let turn: ModelTurn;
      try {
        turn = await this.#unlessEnded(provider.call({
          ...this.#callOf(prompt),
          maxOutputTokens,
          onEffortDropped: () => this.#effortDropped = true,
          onSamplingUnused: (names) => this.#goWithout(names),
        }));
      } catch (error) {
        const known = error instanceof ModelCallError ? error : undefined;
        const { spend, estimated } = this.#settle(
          known?.free === true ? NOTHING_USED : undefined,
        );
        end({
          ended: known?.failure ?? "stopped",
          ...figuresOf(spend, estimated),
        });
        const ended = this.ended();
        if (ended !== undefined) return ended;
        if (known === undefined) throw error;
        if (known.refusedSampling.length > 0) {
          // never sent again, so this ends after one try for each
          this.#goWithout(known.refusedSampling);
          this.#refused = known.refusedSampling;
          continue;
        }
        const retry = this.#retryDelay(known);
        if (retry === undefined) {
          return failed(`model_${known.failure}`, known.message);
        }
        await (this.#q.wait ?? wait)(retry, this.#signal);
        continue;
      }
      if (turn.servedBy !== undefined) this.#servedBy.add(turn.servedBy);
      const { estimated, overHeldMicros, spend } = this.#settle(
        turn.usage,
        turn.reportedMicros,
      );
      const uses = turn.toolCalls.length > 0;
      end({
        ended: turn.finish !== "done" ? turn.finish : uses ? "tools" : "answer",
        ...figuresOf(spend, estimated),
      });
      if (uses && turn.text.trim() !== "") {
        this.#q.keeper?.keep(this.#steps.length - 1, turn.text);
      }
      if (overHeldMicros !== undefined) return this.#overran(overHeldMicros);
      this.#bound.counted(estimated ? undefined : turn.usage, worstCase);
      this.#retries = 0;
      if (
        turn.usage?.region !== undefined && !hasRegionalPrice(terms.pricing)
      ) {
        return failed(
          "no_price",
          `${provider.name} kept a call in one region, and the price list gives ${this.#q.model} no regional price`,
        );
      }
      return turn.finish === "length" && maxOutputTokens < most
        ? atLimit("cost")
        : turn;
    }
  }

  /** what it gives tells how the step ended */
  #begin(kind: string): (figures: Partial<Step>) => void {
    const from = this.#now().getTime();
    const step: Step = {
      kind,
      at: Math.max(0, from - this.#q.startedAt.getTime()),
      ms: 0,
    };
    this.#steps.push(step);
    return (figures) =>
      Object.assign(step, figures, {
        ms: Math.max(0, this.#now().getTime() - from),
      });
  }

  #goWithout(names: readonly SamplingName[]) {
    for (const name of names) this.#samplingUnused.add(name);
  }

  /** each retry is a call of its own, admitted like the first */
  #retryDelay(error: ModelCallError): number | undefined {
    if (
      error.failure !== "rate_limited" && error.failure !== "overloaded" ||
      this.#retries >= MAX_RETRIES
    ) return undefined;
    const delay = error.retryAfterMs ?? 1000 * 2 ** this.#retries;
    if (
      delay > MAX_RETRY_WAIT_MS ||
      delay >= this.#budget.remainingMs(this.#now())
    ) return undefined;
    this.#retries++;
    return delay;
  }

  /**
   * its size rests on what the provider counted before, so the provider is
   * asked again; its answer can raise what is held, and never lowers it
   */
  async #inputBound(prompt: Prompt): Promise<number> {
    const bound = this.#bound.of(prompt);
    const { provider } = this.#q;
    if (this.#modelCalls === 0 || provider.countInput === undefined) {
      return bound;
    }
    const counted = await this.#unlessEnded(provider.countInput({
      ...this.#callOf(prompt),
      maxOutputTokens: MIN_OUTPUT_TOKENS,
    })).catch(() => undefined);
    return counted === undefined
      ? bound
      : Math.max(bound, Math.ceil(counted * RECOUNT_MARGIN));
  }

  #callOf(prompt: Prompt): Omit<ModelCall, "maxOutputTokens"> {
    const { model, effort } = this.#q;
    const sampling = samplingOf(this.#q.sampling ?? {}, this.#samplingUnused);
    return {
      model,
      ...(effort === undefined ? {} : { effort }),
      ...(sampling === undefined ? {} : { sampling }),
      ...prompt,
      signal: this.#signal,
    };
  }

  #overran(heldMicros: number): Outcome {
    const usd = (micros: number) => `$${(micros / 1_000_000).toFixed(4)}`;
    const [charged, held, total] = [
      this.#lastCallMicros,
      heldMicros,
      this.#spend.costMicros,
    ].map(usd);
    return failed(
      "cost_overrun",
      `One model call cost ${charged}, more than the ${held} the agent had set aside for it, so the agent stopped. This question has cost ${total}`,
    );
  }

  #settle(usage: TokenUsage | undefined, reportedMicros?: number) {
    const settled = this.#budget.settleModelCall(usage, reportedMicros);
    const { spend, estimated } = settled;
    this.#lastCallMicros = spend.costMicros;
    this.#spend = {
      inputTokens: this.#spend.inputTokens + spend.inputTokens,
      outputTokens: this.#spend.outputTokens + spend.outputTokens,
      cacheReadTokens: this.#spend.cacheReadTokens + spend.cacheReadTokens,
      cacheWriteTokens: this.#spend.cacheWriteTokens + spend.cacheWriteTokens,
      costMicros: this.#spend.costMicros + spend.costMicros,
    };
    this.#estimated ||= estimated;
    this.#q.onModelCall?.(spend, estimated);
    return settled;
  }

  async #callTools(turn: ModelTurn): Promise<Outcome | undefined> {
    const results: ModelToolResult[] = [];
    for (const { id, tool, arguments: args } of turn.toolCalls) {
      const ended = this.ended();
      if (ended !== undefined) return ended;
      const admitted = this.#budget.admitToolCall(this.#now());
      if (!admitted.ok) return atLimit(admitted.limit);
      const made = { tool, arguments: args, ok: false };
      this.#toolCalls.push(made);
      const call = this.#toolCalls.length - 1;
      const end = this.#begin("tool");
      // the model can also ask for one by a name it made up
      if (this.#q.tools.definitions.some(({ name }) => name === tool)) {
        this.#q.onToolCall?.(tool);
      }
      let reply: ToolReply | undefined;
      try {
        reply = await this.#unlessEnded(this.#q.tools.call(tool, args));
      } finally {
        end({ call, chars: reply?.text.length ?? 0 });
      }
      made.ok = reply.ok;
      this.#keep(reply);
      if (!reply.ok && await this.#unlessEnded(this.#q.tools.accessEnded())) {
        return failed(
          "access_ended",
          "Your access ended while the agent was working, so it stopped",
        );
      }
      results.push({
        callId: id,
        tool,
        ok: reply.ok,
        text: this.#marker.wrap(reply.text),
      });
    }
    this.#messages.push({ from: "tools", results });
    return undefined;
  }

  /** what the last step got */
  #keep({ whole }: ToolReply) {
    const step = this.#steps.length - 1;
    if (whole === undefined) this.#q.keeper?.leave(step, "shortened");
    else this.#q.keeper?.keep(step, whole.text, whole.most);
  }

  #unlessEnded<T>(work: Promise<T>): Promise<T> {
    return unlessEnded(work, this.#signal);
  }
}

/** a method that ignores its signal can't hold its caller past the end */
export function unlessEnded<T>(
  work: Promise<T>,
  signal: AbortSignal,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const stop = () => reject(signal.reason);
    if (signal.aborted) stop();
    signal.addEventListener("abort", stop, { once: true });
    work.then(resolve, reject).finally(() =>
      signal.removeEventListener("abort", stop)
    );
  });
}

const figuresOf = (spend: Spend, estimated: boolean) => ({
  inputTokens: spend.inputTokens + spend.cacheReadTokens +
    spend.cacheWriteTokens,
  outputTokens: spend.outputTokens,
  costUsd: spend.costMicros / 1_000_000,
  ...(estimated ? { estimated } : {}),
});

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done, { once: true });
  });
}
