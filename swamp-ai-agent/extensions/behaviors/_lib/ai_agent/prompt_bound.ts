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

import type { ModelMessage, ToolDefinition } from "./provider.ts";
import type { TokenUsage } from "./budget.ts";

/** what a provider adds around tools and messages, well above what any documents */
const FIXED_TOKENS = 2048;
const TOKENS_PER_PART = 64;
/** how much higher a provider may count the same text the next time */
export const RECOUNT_MARGIN = 1.1;

const encoder = new TextEncoder();
const bytesOf = (value: unknown) =>
  encoder.encode(JSON.stringify(value) ?? "").length;

export interface Prompt {
  readonly instructions: string;
  readonly rule: string;
  readonly tools: readonly ToolDefinition[];
  readonly messages: readonly ModelMessage[];
}

/**
 * a token is at least one byte, so text the provider has not yet counted counts
 * by its bytes. Text it has counted may count a little higher when it is sent
 * again, so a margin is held for that. Holds only while a question's messages
 * are added to
 */
export class PromptBound {
  #counted = 0;
  #messages = 0;
  readonly #tools = new Set<string>();
  #last: Prompt | undefined;

  of(prompt: Prompt): number {
    const tools = prompt.tools.filter((tool) => !this.#tools.has(tool.name));
    // a model's turn was counted as its output
    const messages = prompt.messages.slice(this.#messages)
      .filter((message) => message.from !== "model");
    this.#last = prompt;
    return Math.ceil(this.#counted * RECOUNT_MARGIN) + FIXED_TOKENS +
      (this.#counted === 0
        ? bytesOf(prompt.instructions) + bytesOf(prompt.rule)
        : 0) +
      tools.reduce((sum, tool) => sum + bytesOf(tool) + TOKENS_PER_PART, 0) +
      messages.reduce(
        (sum, message) =>
          sum + bytesOf(message) +
          TOKENS_PER_PART *
            (message.from === "tools" ? message.results.length + 1 : 1),
        0,
      );
  }

  /** after a call the provider answered; the most it could be, without a usage */
  counted(
    usage: TokenUsage | undefined,
    most: { readonly inputTokens: number; readonly outputTokens: number },
  ): void {
    if (this.#last === undefined) throw new Error("No prompt was measured");
    const used = usage ?? { ...most, cacheReadTokens: 0, cacheWriteTokens: 0 };
    this.#counted = used.inputTokens + used.cacheReadTokens +
      used.cacheWriteTokens + used.outputTokens;
    this.#messages = this.#last.messages.length;
    for (const tool of this.#last.tools) this.#tools.add(tool.name);
  }
}
