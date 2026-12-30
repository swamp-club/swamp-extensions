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

/** How an agent got to its answer: its steps, and what was kept of them. */
import {
  type AgentSummary,
  isObj,
  num,
  objects,
  str,
  timeOf,
  tookFor,
  type Turn,
  type Written,
  written,
} from "./model.ts";

export interface Step {
  /** "model", "tool" or "correction"; a later agent may have others. */
  kind: string;
  /** Milliseconds after the question. */
  at: number;
  ms: number;
  ended?: string;
  inputTokens?: number;
  outputTokens?: number;
  costUsd?: number;
  /** Its tokens and cost are the most they can have been. */
  estimated: boolean;
  /** Which of the turn's tool calls it is. */
  call?: number;
  /** How much of its result the model was given. */
  chars?: number;
}

/** What was kept of one step: its text, or why there is none. */
export interface Kept {
  text?: string;
  left?: string;
}
export type Trace = ReadonlyMap<number, Kept>;

export const stepsFrom = (v: unknown): Step[] =>
  objects(v).flatMap((step) => {
    const at = num(step.at);
    const ms = num(step.ms);
    return at === undefined || ms === undefined ? [] : [{
      kind: str(step.kind) ?? "",
      at: Math.max(0, at),
      ms: Math.max(0, ms),
      ended: str(step.ended),
      inputTokens: num(step.inputTokens),
      outputTokens: num(step.outputTokens),
      costUsd: num(step.costUsd),
      estimated: step.estimated === true,
      call: num(step.call),
      chars: num(step.chars),
    }];
  });

/** What a run of `trace` gave, by step. */
export function traceIn(run: Written): Trace {
  const entries = objects(written(run, "ownTrace")?.attributes.entries);
  return new Map(entries.flatMap(({ step, text, left }) => {
    const at = num(step);
    return at === undefined ? [] : [[at, { text: str(text), left: str(left) }]];
  }));
}

/** Where a step's bar goes, in percent of the time the answer took. */
export function barOf(
  { at, ms }: Step,
  steps: readonly Step[],
): { left: number; width: number } {
  const all = Math.max(1, ...steps.map((step) => step.at + step.ms));
  // one that took no time can still be seen, also at the very end
  const width = Math.max(1, ms / all * 100);
  return { left: Math.min(at / all * 100, 100 - width), width };
}

/** "1.2 s", from milliseconds. */
export const secondsOf = (ms: number): string =>
  ms < 50 ? "< 0.1 s" : tookFor(Math.round(ms / 100) / 10);

const NAMES: Record<string, string> = {
  model: "Model call",
  correction: "Asked for a correction",
};

export function nameOf({ kind, call }: Step, { toolCalls }: Turn): string {
  return kind === "tool"
    ? toolCalls[call ?? -1]?.tool ?? "Tool"
    : NAMES[kind] ?? (kind || "Step");
}

const ENDED: Record<string, string> = {
  tools: "It asked for tools",
  answer: "It gave an answer",
  length: "Its answer was cut off at the most it may write",
  refused: "It refused",
  rate_limited: "The provider was asked too often",
  overloaded: "The provider was too busy",
  credentials: "The provider didn't take the key",
  billing: "The provider account has no credit",
  rejected: "The provider refused the request",
  unreachable: "The provider could not be reached",
  stopped: "It was stopped before it ended",
};

export const endedAs = (ended: string): string =>
  ENDED[ended] ?? ended.replaceAll("_", " ");

/** Whether a step went wrong, as far as it says. */
export function wentWrong({ kind, ended, call }: Step, turn: Turn): boolean {
  return kind === "tool"
    ? turn.toolCalls[call ?? -1]?.ok !== true
    : kind === "model" && ended !== "tools" && ended !== "answer";
}

const LEFT: Record<string, string> = {
  shortened:
    "swamp may have shortened what this returned, so it isn't kept: a secret could have been cut in two.",
  too_large: "This was too large to keep along with the rest.",
  unmasked:
    "This isn't kept, as it could not be made sure that no secret is in it.",
};

/** Why there is no text to show for a step. */
export function whyNone(kept: Kept | undefined): string {
  if (kept?.left === undefined) return "Nothing is kept of this step.";
  return LEFT[kept.left] ?? `Nothing is kept of this step: ${kept.left}`;
}

/** Before anybody asks an agent that keeps what its tools return. */
export function keepsResults(
  { toolResultsFor }: Pick<AgentSummary, "toolResultsFor">,
): string | undefined {
  return toolResultsFor === undefined
    ? undefined
    : `This agent keeps what its tools return for ${
      timeOf(toolResultsFor) ?? toolResultsFor
    }. Whoever may read its data can read it.`;
}

/**
 * The data in a text that is JSON. Not if it has a number so long that reading
 * it would change it: then only the text is right
 */
export function dataIn(text: string): object | undefined {
  if (!/^\s*[[{]/.test(text)) return undefined;
  const bare = text.replaceAll(/"[^"\\]*(?:\\[^][^"\\]*)*"/g, "");
  if (/[\d.]{16,}/.test(bare)) return undefined;
  try {
    const data: unknown = JSON.parse(text);
    return isObj(data) || Array.isArray(data) ? data : undefined;
  } catch {
    return undefined;
  }
}
