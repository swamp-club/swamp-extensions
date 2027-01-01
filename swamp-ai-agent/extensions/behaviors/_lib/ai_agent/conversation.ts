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
import { SamplingSchema } from "./sampling.ts";
import { StepSchema } from "./steps.ts";

const MAX_TURNS = 20;
const MAX_CHARS = 48_000;
export const ANSWER_ID =
  /^answer-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const count = z.number().int().nonnegative();

/** where an agent's price came from */
export type PriceFrom = "list" | "setting" | "both" | "free";

/** any text, as a later version may have others; before 2026.12.30.2 none was saved */
export const PriceFromSchema = z.string()
  .describe(
    "Where the price came from: the public price list, the agent's settings, the higher of both, or a model that costs nothing",
  );

/** one question and how it ended; it never changes once saved */
export const AnswerSchema = z.object({
  question: z.string(),
  askedBy: z.string(),
  askedAt: z.string(),
  after: z.string().optional().describe("The answer this question follows"),
  status: z.enum(["answered", "limit", "failed", "cancelled"]),
  answer: z.string().optional(),
  output: z.unknown().optional().describe(
    "The answer as data, when the agent has an output schema",
  ),
  reason: z.string().optional().describe("Why there is no answer"),
  note: z.string().optional().describe("What the answer had to do without"),
  provider: z.string(),
  model: z.string(),
  modelCalls: count,
  toolCalls: z.array(z.object({
    tool: z.string(),
    arguments: z.unknown(),
    ok: z.boolean(),
  })),
  inputTokens: count,
  outputTokens: count,
  costUsd: z.number().nonnegative().describe(
    "At the agent's price for the model; the provider's bill may differ",
  ),
  estimated: z.boolean().describe(
    "A call's use is not known, so the most it could have cost was counted",
  ),
  priceFrom: PriceFromSchema.optional(),
  servedBy: z.string().optional().describe(
    "Which server answered, for gateway and openai-compatible",
  ),
  sampling: SamplingSchema.optional().describe("As the agent sets it"),
  // any text, so that a later version's records can still be listed
  samplingUnused: z.array(z.string()).optional().describe(
    "What of `sampling` is known not to have been used for all of the answer",
  ),
  // records saved before 2026.12.29.4 have none, and one that doesn't match
  // this schema is left out of every list
  seconds: z.number().nonnegative().optional().describe(
    "How long it took, without the wait for an agent that was busy",
  ),
  // a later version's may differ, and that must not hide the answer
  steps: z.array(StepSchema).optional().catch(undefined).describe(
    "What was done for it, in order, in figures only. Since 2026.12.30.4",
  ),
  trace: z.string().optional().describe(
    "For how long the agent keeps what its tools returned here, if it does",
  ),
});

export type Answer = z.infer<typeof AnswerSchema>;

export interface Turn {
  readonly askedAt: string;
  readonly question: string;
  readonly answer: string;
}

export interface Conversation {
  /** oldest first */
  readonly turns: readonly Turn[];
  /** why turns before these are not used, when there are any */
  readonly omitted?: "expired" | "too_long";
}

/** for the asker, the record and the model */
export const OMITTED: Record<NonNullable<Conversation["omitted"]>, string> = {
  expired: "Earlier turns of this conversation had expired and were not used.",
  too_long: "This conversation is long, so its earliest turns were not used.",
};

export function newAnswerId(): string {
  return `answer-${crypto.randomUUID()}`;
}

/** says the same of an answer that is someone else's as of one that is not there */
export class NoSuchAnswerError extends Error {
  constructor() {
    super(
      "There is no answer with that id for you to follow. It may have expired, or been deleted. Ask without `after` to start again",
    );
  }
}

/**
 * The turns that lead to `after`. Each must have been asked by the person
 * asking now
 */
export async function conversationTo(
  after: string,
  askedBy: string,
  read: (name: string) => Promise<unknown>,
): Promise<Conversation> {
  const turns: Turn[] = [];
  const seen = new Set<string>();
  let chars = 0;
  let id: string | undefined = after;
  while (id !== undefined && turns.length < MAX_TURNS && !seen.has(id)) {
    seen.add(id);
    // a name of any other form could be another of this behavior's records
    const found: unknown = ANSWER_ID.test(id) ? await read(id) : null;
    // the oldest turns expire first
    if (found === null && turns.length > 0) {
      return { turns, omitted: "expired" };
    }
    const parsed = AnswerSchema.safeParse(found);
    if (!parsed.success || parsed.data.askedBy !== askedBy) {
      throw new NoSuchAnswerError();
    }
    const { askedAt, question, status, answer, after: before }: Answer =
      parsed.data;
    if (status !== "answered" || answer === undefined) {
      throw new Error(
        "That question got no answer, so there is nothing to follow. Ask again without `after`, or follow the answer before it",
      );
    }
    chars += question.length + answer.length;
    if (chars > MAX_CHARS && turns.length > 0) {
      return { turns, omitted: "too_long" };
    }
    turns.unshift({ askedAt, question, answer });
    id = before;
  }
  return id === undefined || seen.has(id)
    ? { turns }
    : { turns, omitted: "too_long" };
}
