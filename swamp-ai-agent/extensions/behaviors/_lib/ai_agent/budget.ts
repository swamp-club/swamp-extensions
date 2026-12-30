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
  dearestUpTo,
  factorIn,
  type Free,
  hasRegionalPrice,
  maxFactorOf,
  type ModelPricing,
  priceFor,
} from "./pricing.ts";

const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);

const SpendSchema = z.object({
  inputTokens: count,
  outputTokens: count,
  cacheReadTokens: count,
  cacheWriteTokens: count,
  // whole millionths of a dollar, so sums are exact
  costMicros: count,
});

export type Spend = z.infer<typeof SpendSchema>;

/** what one question may use; it stops at the first it reaches */
export interface QuestionLimits {
  readonly costUsd: number;
  readonly seconds: number;
  readonly modelCalls: number;
  readonly toolCalls: number;
}

export type LimitName = "cost" | "seconds" | "model_calls" | "tool_calls";

export type TokenUsage = Omit<Spend, "costMicros"> & {
  /** where the provider kept this call, if that has a price of its own */
  readonly region?: string;
  /** input that was not read from the cache may have been written to it */
  readonly cacheWritesUnstated?: boolean;
};

export function microsOf(usd: number): number {
  return Math.round(usd * 1_000_000);
}

/** rounds up, except for what floating point adds to a whole number */
function wholeMicros(micros: number): number {
  return Math.ceil(micros - 1e-6);
}

export function costMicros(
  usage: TokenUsage,
  pricing: ModelPricing | Free,
): number {
  if (pricing === "free") return 0;
  const price = priceFor(
    pricing,
    usage.inputTokens + usage.cacheReadTokens + usage.cacheWriteTokens,
  );
  const input = usage.cacheWritesUnstated
    ? Math.max(price.input, price.cacheWrite)
    : price.input;
  return wholeMicros(
    factorIn(pricing, usage.region) *
      (usage.inputTokens * input + usage.outputTokens * price.output +
        usage.cacheReadTokens * price.cacheRead +
        usage.cacheWriteTokens * price.cacheWrite),
  );
}

export interface ModelCallRequest {
  /** no request can be charged more input tokens than this */
  readonly inputTokenBound: number;
  readonly maxOutputTokens: number;
  /** fewer than this is not worth a call */
  readonly minOutputTokens: number;
}

export interface ModelCallReservation {
  /** what the provider must be told, so the call can't cost more */
  readonly maxOutputTokens: number;
  readonly worstCase: Spend;
}

export type Admission<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly limit: LimitName };

/** what one question may still use; anything it admits is counted before it happens */
export class RunBudget {
  readonly #limits: QuestionLimits;
  readonly #pricing: ModelPricing | Free;
  readonly #endsAt: number;
  #spentMicros = 0;
  #reserved: ModelCallReservation | undefined;
  #modelCalls = 0;
  #toolCalls = 0;

  constructor(
    limits: QuestionLimits,
    pricing: ModelPricing | Free,
    startedAt: Date,
  ) {
    this.#limits = limits;
    this.#pricing = pricing;
    this.#endsAt = startedAt.getTime() + limits.seconds * 1000;
  }

  get spentMicros(): number {
    return this.#spentMicros;
  }

  remainingMs(now: Date): number {
    return Math.max(0, this.#endsAt - now.getTime());
  }

  admitModelCall(
    request: ModelCallRequest,
    now: Date,
  ): Admission<ModelCallReservation> {
    if (this.#reserved !== undefined) {
      throw new Error("A model call is already under way for this question");
    }
    const { inputTokenBound, maxOutputTokens, minOutputTokens } = request;
    if (
      !Number.isSafeInteger(inputTokenBound) || inputTokenBound < 0 ||
      !Number.isSafeInteger(maxOutputTokens) ||
      !Number.isSafeInteger(minOutputTokens) || minOutputTokens < 1 ||
      maxOutputTokens < minOutputTokens
    ) {
      throw new Error("Invalid token bounds for a model call");
    }
    if (this.remainingMs(now) === 0) return { ok: false, limit: "seconds" };
    if (this.#modelCalls >= this.#limits.modelCalls) {
      return { ok: false, limit: "model_calls" };
    }
    const held = this.#holdFor(request);
    if (held === undefined) return { ok: false, limit: "cost" };
    this.#modelCalls++;
    this.#reserved = {
      maxOutputTokens: held.outputTokens,
      worstCase: {
        inputTokens: inputTokenBound,
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        ...held,
      },
    };
    return { ok: true, value: this.#reserved };
  }

  /** the most output that the money left allows, and what the call then costs at most */
  #holdFor(
    { inputTokenBound, maxOutputTokens, minOutputTokens }: ModelCallRequest,
  ): Pick<Spend, "outputTokens" | "costMicros"> | undefined {
    if (this.#pricing === "free") {
      return { outputTokens: maxOutputTokens, costMicros: 0 };
    }
    // a prompt can be charged as new, read from the cache or written to it
    const { input, cacheRead, cacheWrite, output: outputRate } = dearestUpTo(
      this.#pricing,
      inputTokenBound,
    );
    const factor = maxFactorOf(this.#pricing);
    const output = outputRate * factor;
    const inputMicros = wholeMicros(
      inputTokenBound * Math.max(input, cacheRead, cacheWrite) * factor,
    );
    const left = microsOf(this.#limits.costUsd) - this.#spentMicros -
      inputMicros;
    const affordable = Math.min(maxOutputTokens, Math.floor(left / output));
    return affordable < minOutputTokens ? undefined : {
      outputTokens: affordable,
      costMicros: inputMicros + wholeMicros(affordable * output),
    };
  }

  /** without a usage that can be read, the call counts as its worst case */
  settleModelCall(
    usage: TokenUsage | undefined,
    /** what the provider says it charged; it counts when it is more */
    reportedMicros = 0,
  ): {
    readonly spend: Spend;
    readonly estimated: boolean;
    /** what was held for the call, when the provider charged more than that */
    readonly overHeldMicros?: number;
  } {
    const reserved = this.#reserved;
    if (reserved === undefined) {
      throw new Error("No model call is under way for this question");
    }
    this.#reserved = undefined;
    const read = usage === undefined ||
        (usage.region !== undefined && !hasRegionalPrice(this.#pricing))
      ? undefined
      : SpendSchema.safeParse({
        ...usage,
        costMicros: costMicros(usage, this.#pricing),
      });
    const counted = read?.success ? read.data : reserved.worstCase;
    const spend = {
      ...counted,
      costMicros: Math.max(counted.costMicros, wholeMicros(reportedMicros)),
    };
    this.#spentMicros += spend.costMicros;
    const held = reserved.worstCase.costMicros;
    return {
      spend,
      estimated: read?.success !== true,
      ...(spend.costMicros > held ? { overHeldMicros: held } : {}),
    };
  }

  admitToolCall(now: Date): Admission<undefined> {
    if (this.remainingMs(now) === 0) return { ok: false, limit: "seconds" };
    if (this.#toolCalls >= this.#limits.toolCalls) {
      return { ok: false, limit: "tool_calls" };
    }
    this.#toolCalls++;
    return { ok: true, value: undefined };
  }
}
