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

import type { Free, ModelPricing } from "./pricing.ts";
import type { TokenUsage } from "./budget.ts";
import type { Sampling, SamplingName } from "./sampling.ts";

export const EFFORTS = ["low", "medium", "high"] as const;

/** how much a model thinks, which is most of what it costs */
export type ModelEffort = typeof EFFORTS[number];

export interface ToolDefinition {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: Record<string, unknown>;
}

export interface ModelToolCall {
  readonly id: string;
  readonly tool: string;
  readonly arguments: unknown;
}

export type ModelFinish =
  /** it answered, or asked for tools */
  | "done"
  /** cut off at the output limit, so nothing in it may be acted on */
  | "length"
  /** the provider's safety checks stopped it */
  | "refused"
  | "other";

export interface ModelTurn {
  readonly text: string;
  readonly toolCalls: readonly ModelToolCall[];
  readonly finish: ModelFinish;
  /** absent when the provider did not say */
  readonly usage: TokenUsage | undefined;
  /** the provider's own form of this turn, which it is sent back unchanged */
  readonly native: unknown;
  /** what the provider says it charged, in millionths of a dollar */
  readonly reportedMicros?: number;
  /** who gave the answer, where the agent's settings don't already say it */
  readonly servedBy?: string;
}

export interface ModelToolResult {
  readonly callId: string;
  readonly tool: string;
  readonly ok: boolean;
  readonly text: string;
}

export type ModelMessage =
  | { readonly from: "caller"; readonly text: string }
  | { readonly from: "model"; readonly turn: ModelTurn }
  | { readonly from: "tools"; readonly results: readonly ModelToolResult[] };

export interface ModelCall {
  readonly model: string;
  readonly effort?: ModelEffort;
  /** the same for every question, so a provider can reuse what it has read */
  readonly instructions: string;
  /** more instructions, for this question alone; always sent, and after the others */
  readonly rule: string;
  /** only ever added to within a run, so a provider can reuse what it has read */
  readonly messages: readonly ModelMessage[];
  readonly tools: readonly ToolDefinition[];
  readonly maxOutputTokens: number;
  readonly signal: AbortSignal;
  /** told when `maxOutputTokens` leaves too little for the thinking asked for */
  readonly onEffortDropped?: () => void;
  readonly sampling?: Sampling;
  /** told which of `sampling` the model did without, or got another value of */
  readonly onSamplingUnused?: (names: readonly SamplingName[]) => void;
}

export interface ModelTerms {
  readonly pricing: ModelPricing | Free;
  readonly maxOutputTokens: number;
}

export type ModelFailure =
  | "credentials"
  | "billing"
  | "rate_limited"
  | "overloaded"
  | "rejected"
  | "unreachable";

/**
 * its message is shown and saved, so it never holds the key, the prompt or the
 * provider's own words, which can quote either
 */
export class ModelCallError extends Error {
  readonly failure: ModelFailure;
  /** true only when the provider surely charged nothing */
  readonly free: boolean;
  readonly retryAfterMs: number | undefined;
  /** what the call carried and the provider refused it over */
  readonly refusedSampling: readonly SamplingName[];

  constructor(
    failure: ModelFailure,
    message: string,
    options: {
      readonly free: boolean;
      readonly retryAfterMs?: number;
      readonly refusedSampling?: readonly SamplingName[];
    },
  ) {
    super(message);
    this.name = "ModelCallError";
    this.failure = failure;
    this.free = options.free;
    this.retryAfterMs = options.retryAfterMs;
    this.refusedSampling = options.refusedSampling ?? [];
  }
}

/**
 * One call, one attempt: it runs no tool and retries nothing, since every
 * attempt is budgeted before it is made
 */
export interface ModelProvider {
  readonly name: string;
  /** the provider's own name for a model, from its name on the price list */
  modelName(listed: string): string;
  /** what the price list puts before that name, when it is not the provider's */
  readonly listPrefix?: string;
  /** a call may be charged at a regional price, even if only its reply says so */
  readonly mayBeRegional: boolean;
  call(call: ModelCall): Promise<ModelTurn>;
  /**
   * the provider's own count of a call's input, where it has one that costs
   * nothing; undefined when it gives none
   */
  countInput?(call: ModelCall): Promise<number | undefined>;
}
