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

import type { TokenUsage } from "../extensions/behaviors/_lib/ai_agent/budget.ts";
import {
  type ModelCall,
  ModelCallError,
  type ModelFailure,
  type ModelFinish,
  type ModelProvider,
  type ModelToolCall,
  type ModelTurn,
} from "../extensions/behaviors/_lib/ai_agent/provider.ts";

/** how much of the most it could be one call is charged, each from 0 to 1 */
export interface Share {
  readonly input: number;
  readonly cacheRead: number;
  readonly cacheWrite: number;
  readonly output: number;
}

export type Step =
  | {
    readonly text?: string;
    readonly toolCalls?: readonly Omit<ModelToolCall, "id">[];
    readonly finish?: ModelFinish;
    readonly share?: Share;
    readonly usage?: "told" | "missing";
  }
  | {
    readonly failure: ModelFailure;
    readonly free: boolean;
    readonly retryAfterMs?: number;
    readonly share?: Share;
  }
  | { readonly throws: unknown }
  | "hang";

/** by its own reading of what it was sent, not by what the agent reckons */
export type Charge = (usage: TokenUsage) => number;

const SMALL: Share = { input: 0.1, cacheRead: 0, cacheWrite: 0, output: 0.01 };
const bytes = (value: unknown) =>
  new TextEncoder().encode(JSON.stringify(value)).length;

/** a model that follows a script, and keeps its own bill */
export class FakeProvider implements ModelProvider {
  readonly name = "fake";
  readonly mayBeRegional = false;
  readonly calls: ModelCall[] = [];
  readonly answered = new WeakMap<ModelTurn, number>();
  readonly #counted = new Map<string, number>();
  /** how much higher it counts text it has counted before; 1 is the same */
  recount: () => number = () => 1;
  #factor = 1;
  bill = 0;

  constructor(
    readonly script: (call: ModelCall, index: number) => Step,
    readonly charge: Charge = () => 0,
  ) {}

  modelName(listed: string): string {
    return listed;
  }

  async call(call: ModelCall): Promise<ModelTurn> {
    call.signal.throwIfAborted();
    this.calls.push(call);
    const step = this.script(call, this.calls.length - 1);
    if (step === "hang") {
      return await new Promise((_, reject) =>
        call.signal.addEventListener(
          "abort",
          () => reject(call.signal.reason),
          { once: true },
        )
      );
    }
    if ("throws" in step) throw step.throws;
    const usage = this.#use(call, step.share ?? SMALL);
    if ("failure" in step) {
      if (!step.free) this.bill += this.charge(usage);
      throw new ModelCallError(step.failure, `It said ${step.failure}`, step);
    }
    this.bill += this.charge(usage);
    const turn: ModelTurn = {
      text: step.text ?? "",
      toolCalls: (step.toolCalls ?? []).map((made, i) => ({
        ...made,
        id: `call-${this.calls.length}-${i}`,
      })),
      finish: step.finish ?? "done",
      usage: step.usage === "missing" ? undefined : usage,
      native: null,
    };
    this.answered.set(turn, usage.outputTokens);
    return turn;
  }

  /** no more than its bytes, and the same each time it is sent */
  #tokensOf(part: unknown, share: number): number {
    const text = JSON.stringify(part);
    const before = this.#counted.get(text);
    if (before !== undefined) return before * this.#factor;
    const counted = Math.floor(bytes(part) * share);
    this.#counted.set(text, counted);
    return counted;
  }

  #use(call: ModelCall, share: Share): TokenUsage {
    this.#factor = this.recount();
    const prompt = Math.floor(
      this.#tokensOf(call.instructions, share.input) +
        this.#tokensOf(call.rule, share.input) +
        this.#tokensOf(call.tools, share.input) +
        call.messages.reduce(
          (sum, message) =>
            sum +
            (message.from === "model"
              ? (this.answered.get(message.turn) ?? 0) * this.#factor
              : this.#tokensOf(message, share.input)),
          0,
        ),
    );
    const cacheReadTokens = Math.floor(prompt * share.cacheRead);
    const cacheWriteTokens = Math.floor(
      (prompt - cacheReadTokens) * share.cacheWrite,
    );
    return {
      inputTokens: prompt - cacheReadTokens - cacheWriteTokens,
      cacheReadTokens,
      cacheWriteTokens,
      outputTokens: Math.floor(call.maxOutputTokens * share.output),
    };
  }
}
