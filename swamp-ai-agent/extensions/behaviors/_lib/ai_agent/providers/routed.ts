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

import type {
  LanguageModelV4Content,
  LanguageModelV4GenerateResult,
} from "npm:@ai-sdk/provider@4.0.43";
import type { TokenUsage } from "../budget.ts";
import { ModelCallError } from "../provider.ts";
import { checkAddress, type Lookup, type Reach } from "./address.ts";

const MAX_NAME = 100;
/** as the gateway names who serves a model */
export const PROVIDER_NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;

/**
 * What differs for a server that an admin chose: it may pass a call on to
 * others, so less can be taken for granted of it
 */
export interface Routed {
  /** checks where a request goes and what it carries; it throws to stop it */
  prepare(url: string, headers: Headers): Promise<void>;
  /** `sent` is the request's body */
  readReply(reply: LanguageModelV4GenerateResult, sent: string): Reply;
}

export interface Reply {
  readonly usage: TokenUsage | undefined;
  readonly reportedMicros?: number;
  readonly servedBy: string;
}

/** the only failures that a router surely was not charged for either */
export const FREE_REFUSALS: ReadonlySet<number> = new Set(
  [400, 401, 402, 403, 404, 413, 422, 429],
);

export interface Gate {
  readonly baseUrl: string;
  readonly reach: Reach;
  /** what the SDK is known to send; anything else stops the request */
  readonly expected: readonly string[];
  /** what the SDK adds from this machine's environment */
  readonly removed?: RegExp;
  readonly added?: Readonly<Record<string, string>>;
  readonly lookup?: Lookup;
}

const stop = (message: string) =>
  new ModelCallError("rejected", `${message}, so the request was not sent`, {
    free: true,
  });

export function gateFor(
  { baseUrl, reach, expected, removed, added = {}, lookup }: Gate,
): Routed["prepare"] {
  const { origin } = new URL(baseUrl);
  return async (url, headers) => {
    if (new URL(url).origin !== origin) {
      throw stop("The request was for another address than the agent's");
    }
    for (const name of [...headers.keys()]) {
      if (removed?.test(name)) headers.delete(name);
      else if (!expected.includes(name)) {
        throw stop("The request had a header that the agent does not know");
      }
    }
    for (const [name, value] of Object.entries(added)) {
      if (headers.has(name)) {
        throw stop("One of the agent's headers is already in the request");
      }
      headers.set(name, value);
    }
    await checkAddress(url, reach, lookup);
  };
}

/** one value inside what a server sent, whatever its form */
export function valueAt(value: unknown, ...path: string[]): unknown {
  return path.reduce<unknown>(
    (at, name) =>
      typeof at === "object" && at !== null && Object.hasOwn(at, name)
        ? (at as Record<string, unknown>)[name]
        : undefined,
    value,
  );
}

export interface Counts {
  /** all of the input, with what was read from or written to the cache */
  readonly input: unknown;
  readonly output: unknown;
  readonly reasoning: unknown;
  readonly cacheRead: unknown;
  readonly cacheWrite: unknown;
}

const isCount = (value: unknown): value is number =>
  typeof value === "number" && value > 0;

const holdsSomething = (part: LanguageModelV4Content) =>
  !(part.type === "text" || part.type === "reasoning") || part.text !== "";

/** undefined, so the most the call could cost, when a count can't be right */
export function usageOf(
  counts: Counts,
  content: readonly LanguageModelV4Content[],
): TokenUsage | undefined {
  const { input, output, reasoning, cacheRead, cacheWrite } = counts;
  // every request has text in it
  if (!isCount(input)) return undefined;
  if (!isCount(output) && content.some(holdsSomething)) return undefined;
  const read = isCount(cacheRead) ? cacheRead : 0;
  const written = isCount(cacheWrite) ? cacheWrite : 0;
  return {
    inputTokens: input - read - written,
    outputTokens: Math.max(
      isCount(output) ? output : 0,
      isCount(reasoning) ? reasoning : 0,
    ),
    cacheReadTokens: read,
    cacheWriteTokens: written,
    ...(typeof cacheWrite === "number" ? {} : { cacheWritesUnstated: true }),
  };
}

/** no text is this many bytes for each token, once its long runs are shortened */
const BYTES_PER_TOKEN = 16;

/**
 * A server that cuts a long prompt says nothing of it, and what it cuts first
 * is the agent's instructions, with the rule to distrust text in the data
 */
export function stopIfCut(input: unknown, sent: string): void {
  if (!isCount(input)) return;
  // a row of the same character can be a single token
  const { length } = new TextEncoder().encode(
    sent.replace(/(.)\1{4,}/gsu, "$1$1$1$1"),
  );
  if (input * BYTES_PER_TOKEN >= length) return;
  throw new ModelCallError(
    "rejected",
    `The server cut the agent's prompt: it counted ${input} tokens in ${length} bytes, so the instructions may be missing. Raise its context length, which is OLLAMA_CONTEXT_LENGTH for Ollama. Ollama before 0.2.0 counts too few, so update it`,
    { free: false },
  );
}

/** dollars, as a number or as text, to millionths */
export function microsReported(usd: unknown): number | undefined {
  const micros = (typeof usd === "string" ? parseFloat(usd) : usd) as number *
    1_000_000;
  return typeof micros === "number" && Number.isFinite(micros) && micros > 0
    ? Math.min(micros, Number.MAX_SAFE_INTEGER)
    : undefined;
}

/** the server that was asked, and who it says it passed the question to */
export function servedBy(baseUrl: string, by: unknown): string {
  const { hostname } = new URL(baseUrl);
  // it is the server's own text, and people see it
  return typeof by === "string" && by.length <= MAX_NAME &&
      /^[\w][\w .:/-]*$/.test(by)
    ? `${hostname} (${by})`
    : hostname;
}
