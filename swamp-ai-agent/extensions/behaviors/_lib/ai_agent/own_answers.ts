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
import { type Answer, ANSWER_ID, AnswerSchema } from "./conversation.ts";

const PAGE = 50;
const MAX_TITLE = 100;

const TurnSchema = AnswerSchema.omit({ askedBy: true }).extend({
  id: z.string(),
});

const page = z.object({
  more: z.boolean().describe("Older ones were left out"),
});

export const ConversationsSchema = page.extend({
  conversations: z.array(z.object({
    id: z.string().describe("The id of any answer in it finds it"),
    title: z.string(),
    startedAt: z.string(),
    updatedAt: z.string(),
    turns: z.number().int().positive(),
  })),
});

export const ConversationSchema = page.extend({
  turns: z.array(TurnSchema).describe("Oldest first"),
});

export type OwnAnswer = z.infer<typeof TurnSchema>;

/** what is read of a record; the rest is for its schema to say */
export interface StoredRecord {
  readonly name: string;
  readonly attributes?: unknown;
}

/** says the same of someone else's conversation as of one that is not there */
export class NoSuchConversationError extends Error {
  constructor() {
    super("You have no conversation with that id. It may have expired");
  }
}

/** finds one person's answers from one agent, and nothing of another behavior's */
export function ownAnswersQuery(agent: string, askedBy: string): string {
  return `modelName == ${JSON.stringify(agent)} && specName == "answer" && ` +
    `attributes.askedBy == ${JSON.stringify(askedBy)}`;
}

/** The query is not trusted to have kept other people's out */
function ownOf(
  records: readonly StoredRecord[],
  askedBy: string,
): Map<string, Answer> {
  const own = new Map<string, Answer>();
  for (const { name, attributes } of records) {
    const parsed = AnswerSchema.safeParse(attributes);
    if (
      ANSWER_ID.test(name) && parsed.success && parsed.data.askedBy === askedBy
    ) own.set(name, parsed.data);
  }
  return own;
}

/**
 * The conversations these answers make, turns oldest first. An answer belongs
 * with the one it follows. Answers whose earlier turns have expired stay
 * together, as they lead to the same missing one
 */
function grouped(own: ReadonlyMap<string, Answer>): OwnAnswer[][] {
  const groups = new Map<string, OwnAnswer[]>();
  for (const [id, { askedBy: _, ...answer }] of own) {
    let root = id;
    const seen = new Set<string>();
    while (!seen.has(root)) {
      seen.add(root);
      root = own.get(root)?.after ?? root;
    }
    const group = groups.get(root) ?? [];
    group.push({ id, ...answer });
    groups.set(root, group);
  }
  return [...groups.values()].map((turns) =>
    turns.sort((a, b) => a.askedAt.localeCompare(b.askedAt))
  );
}

/** One person's conversations, the last used first */
export function conversationsOf(
  records: readonly StoredRecord[],
  askedBy: string,
  skip: number,
): z.infer<typeof ConversationsSchema> {
  const all = grouped(ownOf(records, askedBy)).map((turns) => {
    const question = turns[0].question.trim().replaceAll(/\s+/g, " ");
    return {
      id: turns[0].id,
      title: question.length > MAX_TITLE
        ? `${question.slice(0, MAX_TITLE - 1)}…`
        : question,
      startedAt: turns[0].askedAt,
      updatedAt: turns[turns.length - 1].askedAt,
      turns: turns.length,
    };
  }).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return {
    conversations: all.slice(skip, skip + PAGE),
    more: all.length > skip + PAGE,
  };
}

/** The last turns of the conversation that holds this answer */
export function conversationWith(
  id: string,
  records: readonly StoredRecord[],
  askedBy: string,
): z.infer<typeof ConversationSchema> {
  const turns = grouped(ownOf(records, askedBy)).find((turns) =>
    turns.some((turn) => turn.id === id)
  );
  if (turns === undefined) throw new NoSuchConversationError();
  return { turns: turns.slice(-PAGE), more: turns.length > PAGE };
}
