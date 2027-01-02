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

/** What the app shows, read out of swamp's replies. */
import { type EvalSettings, evalsOf } from "./evals.ts";
import { type Step, stepsFrom } from "./steps.ts";

export type Obj = Record<string, unknown>;

export const isObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);
export const str = (v: unknown) => typeof v === "string" ? v : undefined;
export const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : undefined;
export const objects = (v: unknown): Obj[] =>
  Array.isArray(v) ? v.filter(isObj) : [];

const AGENT_TYPE = "@swamp/swamp-ai-agent";
const ANSWER_ID = /answer-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/;

export interface Agent {
  name: string;
  description?: string;
}

export interface AgentSummary {
  model?: string;
  instructions?: string;
  tools: { name: string; target?: string; description?: string }[];
  inputSchema?: Obj;
  /** Whether it answers with data, in a form its settings name. */
  structured: boolean;
  keepAnswersFor: string;
  /** For how long it keeps what tools return for a question asked here. */
  toolResultsFor?: string;
  /** Whether it offers a workflow for a question somebody keeps asking. */
  offersWorkflows: boolean;
  evals?: EvalSettings;
}

export interface ToolCall {
  tool: string;
  arguments: unknown;
  ok: boolean;
}

/** One question and how it ended. */
export interface Turn {
  id: string;
  question: string;
  askedAt: string;
  status: "answered" | "limit" | "failed" | "cancelled";
  answer?: string;
  /** The answer as data, when the agent has an output schema. */
  output?: unknown;
  /** Why there is no answer. */
  reason?: string;
  note?: string;
  model: string;
  modelCalls: number;
  toolCalls: ToolCall[];
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  estimated: boolean;
  priceFrom?: string;
  /** For an agent whose model provider passes questions on. */
  servedBy?: string;
  /** Unset on answers from before it was saved. */
  seconds?: number;
  /** Unset on answers from before they were saved. */
  steps?: Step[];
  /** For how long what its tools returned is kept, if it is. */
  trace?: string;
  /** The command that shows a workflow in place of this question, and saves it. */
  offer?: string;
  /** Nothing is known of it but its reason. */
  unrecorded?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  turns: number;
  /** How many of its questions got no answer. */
  unanswered: number;
}

/** Where the app is: an agent, and a conversation or eval report of the viewer's. */
export interface Route {
  agent?: string;
  conversation?: string;
  evals?: boolean;
  /** Only with `evals`. */
  report?: string;
}

/** In place of a conversation's id, which starts with "answer-". */
const EVALS = "evals";

export function parsePath(path: string): Route {
  const [agent, second, report] = path.split("/").filter(Boolean).map(
    (part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    },
  );
  if (agent === undefined) return {};
  if (second === EVALS) {
    return { agent, evals: true, ...(report === undefined ? {} : { report }) };
  }
  return {
    agent,
    ...(second === undefined ? {} : { conversation: second }),
  };
}

export function pathFor(
  { agent, conversation, evals, report }: Route,
): string {
  return "/" +
    (evals ? [agent, EVALS, report] : [agent, conversation]).filter((part) =>
      part !== undefined
    )
      .map(encodeURIComponent).join("/");
}

export function agentsFrom(
  results: readonly { name: string; type: string; description?: string }[],
): Agent[] {
  return results.filter(({ type }) => type === AGENT_TYPE)
    .map(({ name, description }) => ({
      name,
      ...(description ? { description } : {}),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** What an agent's settings say about it. The key's setting is left out. */
export function summaryOf(globalArguments: unknown): AgentSummary {
  const g = isObj(globalArguments) ? globalArguments : {};
  const model = isObj(g.model)
    ? [str(g.model.provider), str(g.model.id)].filter(Boolean).join(" · ")
    : "";
  const instructions = str(g.instructions);
  const evals = evalsOf(g);
  const keepAnswersFor = str(g.keepAnswersFor) ?? "30d";
  const toolResultsFor = resultsFor(g.trace, keepAnswersFor);
  return {
    ...(model ? { model } : {}),
    ...(instructions ? { instructions } : {}),
    tools: [
      ...objects(g.tools),
      ...objects(isObj(g.reads) ? g.reads.queries : undefined),
    ].flatMap(({ name, behavior, method, description }) =>
      typeof name !== "string" ? [] : [{
        name,
        ...(str(behavior) && str(method)
          ? { target: `${behavior}.${method}` }
          : {}),
        ...(str(description) ? { description: str(description) } : {}),
      }]
    ),
    ...(isObj(g.inputSchema) ? { inputSchema: g.inputSchema } : {}),
    structured: isObj(g.outputSchema),
    keepAnswersFor,
    ...(toolResultsFor ? { toolResultsFor } : {}),
    offersWorkflows: g.offerWorkflows !== false && keepsHere(keepAnswersFor),
    ...(evals ? { evals } : {}),
  };
}

const UNITS: Record<string, string> = {
  m: "minute",
  h: "hour",
  d: "day",
  w: "week",
  mo: "month",
  y: "year",
};

/** "kept for 30 days", from an agent's `keepAnswersFor`. */
export function keptFor(keep: string): string {
  if (keep === "ephemeral") return "not kept";
  if (!keepsHere(keep)) return "kept only when a workflow asks";
  return `kept for ${timeOf(keep) ?? "good"}`;
}

const TIME = /^(\d+)(m|h|d|w|mo|y)$/;

/** "30 days", from one of swamp's times. */
export function timeOf(time: string): string | undefined {
  const [, count, unit] = TIME.exec(time) ?? [];
  if (count === undefined) return undefined;
  return `${count} ${UNITS[unit]}${count === "1" ? "" : "s"}`;
}

const HOURS: Record<string, number> = {
  m: 1 / 60,
  h: 1,
  d: 24,
  w: 7 * 24,
  mo: 30 * 24,
  y: 365 * 24,
};

function hoursOf(time: string): number {
  const [, count, unit] = TIME.exec(time) ?? [];
  return count === undefined ? Infinity : Number(count) * HOURS[unit];
}

/** As the agent does it: 7 days unless set, and no longer than the answer. */
function resultsFor(trace: unknown, answers: string): string | undefined {
  if (!isObj(trace) || trace.toolResults !== true || !keepsHere(answers)) {
    return undefined;
  }
  const own = str(trace.keepFor) ?? "7d";
  return hoursOf(answers) < hoursOf(own) ? answers : own;
}

/** Whether an answer that is asked for here can be read again. */
export const keepsHere = (keep: string): boolean =>
  !["ephemeral", "job", "workflow"].includes(keep);

/** In one sentence, for an agent that doesn't. */
export const notKept = (keep: string): string =>
  keep === "ephemeral"
    ? "This agent doesn't keep answers."
    : "This agent keeps answers only when a workflow asks.";

export const toolCallsFrom = (v: unknown): ToolCall[] =>
  objects(v).map((call) => ({
    tool: str(call.tool) ?? "",
    arguments: call.arguments,
    ok: call.ok === true,
  }));

export function turnFrom(id: unknown, v: unknown): Turn | undefined {
  if (typeof id !== "string" || !isObj(v)) return undefined;
  const { question, askedAt, status } = v;
  if (typeof question !== "string" || typeof askedAt !== "string") {
    return undefined;
  }
  return {
    id,
    question,
    askedAt,
    status: status === "answered" || status === "limit" ||
        status === "cancelled"
      ? status
      : "failed",
    answer: str(v.answer),
    output: v.output,
    reason: str(v.reason),
    note: str(v.note),
    model: str(v.model) ?? "",
    modelCalls: num(v.modelCalls) ?? 0,
    toolCalls: toolCallsFrom(v.toolCalls),
    inputTokens: num(v.inputTokens) ?? 0,
    outputTokens: num(v.outputTokens) ?? 0,
    costUsd: num(v.costUsd) ?? 0,
    estimated: v.estimated === true,
    priceFrom: str(v.priceFrom),
    servedBy: str(v.servedBy),
    seconds: num(v.seconds),
    ...(Array.isArray(v.steps) ? { steps: stepsFrom(v.steps) } : {}),
    trace: str(v.trace),
    offer: str(v.offer),
  };
}

/** What a finished run wrote. */
export interface Written {
  readonly dataArtifacts: readonly {
    readonly name: string;
    readonly attributes?: unknown;
    readonly tags?: Readonly<Record<string, string>>;
  }[];
}

export function written({ dataArtifacts }: Written, spec: string) {
  const found = dataArtifacts.find(({ tags }) => tags?.specName === spec);
  return found && isObj(found.attributes)
    ? { name: found.name, attributes: found.attributes }
    : undefined;
}

/** The turn that a run of `ask` ended with. */
export function askedIn(run: Written): Turn | undefined {
  const answer = written(run, "answer");
  return answer && turnFrom(answer.name, answer.attributes);
}

/** Whether the agent could offer a workflow for it. Only the agent can tell. */
export const mayRepeat = ({ status, toolCalls }: Turn): boolean =>
  status === "answered" && toolCalls.length > 0 &&
  toolCalls.every(({ ok }) => ok);

/** The command that a run of `offer_workflow` offers, if it does. */
export function offerIn(run: Written): string | undefined {
  const offer = written(run, "offer")?.attributes;
  return offer?.offered === true ? str(offer.command) : undefined;
}

export function conversationsIn(
  run: Written,
): { conversations: Conversation[]; more: boolean } {
  const page = written(run, "conversations")?.attributes;
  return {
    conversations: objects(page?.conversations).flatMap((c) =>
      typeof c.id !== "string" ? [] : [{
        id: c.id,
        title: str(c.title) ?? "",
        updatedAt: str(c.updatedAt) ?? "",
        turns: num(c.turns) ?? 0,
        unanswered: num(c.unanswered) ?? 0,
      }]
    ),
    more: page?.more === true,
  };
}

export interface Turns {
  /** The conversation's id in the list; a link can use any answer's. */
  root?: string;
  turns: Turn[];
  more: boolean;
}

export function turnsIn(run: Written): Turns {
  const page = written(run, "conversation")?.attributes;
  return {
    root: str(page?.id),
    turns: objects(page?.turns).flatMap((turn) =>
      turnFrom(turn.id, turn) ?? []
    ),
    more: page?.more === true,
  };
}

/** The record of a question that ended without an answer, from its error. */
export function savedAs(error: string): string | undefined {
  return new RegExp(`It is saved as (${ANSWER_ID.source})`).exec(error)?.[1];
}

/**
 * A question that ended without an answer, from an agent that keeps none, out
 * of its error
 */
export function unkeptTurn(sent: Sent, error: string): Turn | undefined {
  // only one that ran says so
  if (!/\. It cost \$\d+(\.\d+)?$/.test(error.trim())) return undefined;
  return {
    id: "unkept",
    question: textOf(sent),
    askedAt: new Date().toISOString(),
    status: "failed",
    reason: error,
    model: "",
    modelCalls: 0,
    toolCalls: [],
    inputTokens: 0,
    outputTokens: 0,
    costUsd: 0,
    estimated: false,
    unrecorded: true,
  };
}

/** The tools an unfinished run has called, from its log. */
export function toolsSoFar(output: readonly string[]): string[] {
  return output.flatMap((line) => /\bTool: ([\w-]+)\s*$/.exec(line)?.[1] ?? []);
}

/** What somebody sent: what they typed, and the input that went with it. */
export interface Sent {
  question?: string;
  input?: Obj;
}

const MARK = "Input:\n";
const GAP = "\n\n";

/** As one text, the way the agent saves it. */
export function textOf({ question, input }: Sent): string {
  return [
    ...(question === undefined ? [] : [question]),
    ...(input === undefined ? [] : [MARK + JSON.stringify(input)]),
  ].join(GAP);
}

/**
 * The two apart again. `sent.ts` in the extension does the same, and both are
 * tested with `sent_examples.json`.
 */
export function sentIn(text: string): Sent {
  const last = text.lastIndexOf(GAP + MARK);
  const at = last >= 0 ? last + GAP.length : 0;
  if (!text.startsWith(MARK, at)) return { question: text };
  try {
    const input: unknown = JSON.parse(text.slice(at + MARK.length));
    if (isObj(input)) {
      return {
        ...(last >= 0 ? { question: text.slice(0, last) } : {}),
        input,
      };
    }
  } catch {
    // someone typed that themselves
  }
  return { question: text };
}

/** One line for a list: what was typed, else the input's values. */
export function titleOf(text: string): string {
  const { question = "", input = {} } = sentIn(text);
  const title = question.trim() !== "" ? question : Object.entries(input)
    .map(([name, value]) =>
      `${name}: ${typeof value === "string" ? value : JSON.stringify(value)}`
    ).join(", ");
  return title.replaceAll(/\s+/g, " ").trim();
}

/** "2.3 s", or "1 min 5 s". */
export function tookFor(seconds: number): string {
  if (seconds < 60) return `${seconds} s`;
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)} min ${whole % 60} s`;
}

/** An answer's time, model calls and cost, in one line. */
export function factsOf(
  turn: Pick<Turn, "seconds" | "modelCalls" | "costUsd" | "estimated">,
): string {
  return [
    ...(turn.seconds === undefined ? [] : [tookFor(turn.seconds)]),
    `${turn.modelCalls} model call${turn.modelCalls === 1 ? "" : "s"}`,
    costOf(turn),
  ].join(" · ");
}

/** "$0.0031", or a bound when a call's use is not known. */
export function costOf(
  { costUsd, estimated }: Pick<Turn, "costUsd" | "estimated">,
): string {
  return `${estimated ? "at most " : ""}$${costUsd.toFixed(4)}`;
}

const PRICED: Record<string, string> = {
  setting: "at the price set for this agent",
  both:
    "at the higher of the public list price and the price set for this agent",
  free: "as this agent's model is set as free",
};

/** What the cost was worked out from; older answers all used the public list. */
export function pricedBy(
  { priceFrom }: { readonly priceFrom?: string },
): string {
  return PRICED[priceFrom ?? ""] ?? "at the public list price";
}
