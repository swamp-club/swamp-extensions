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
import type { Timed } from "./retention.ts";
import { cutTo, titleOf } from "./sent.ts";

const PAGE = 50;
const MAX_TITLE = 100;

const TurnSchema = AnswerSchema.omit({ askedBy: true }).extend({
  id: z.string(),
  offer: z.string().optional().describe(
    "The command that shows a workflow made from this answer, and saves it after a yes",
  ),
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
    unanswered: z.number().int().nonnegative().describe(
      "How many of its questions failed or reached a limit",
    ),
  })),
});

export const ConversationSchema = page.extend({
  id: z.string().describe("The id that your list has for it"),
  turns: z.array(TurnSchema).describe("Oldest first"),
});

export const DeletionSchema = z.object({
  answers: z.number().int().positive().describe("How many were deleted"),
});

export type OwnAnswer = Omit<z.infer<typeof TurnSchema>, "offer">;

/** what is read of a record; the rest is for its schema to say */
export interface StoredRecord extends Timed {
  readonly name: string;
  readonly attributes?: unknown;
}

/** says the same of someone else's conversation as of one that is not there */
export class NoSuchConversationError extends Error {
  constructor() {
    super(
      "You have no conversation with that id. It may have expired, or been deleted",
    );
  }
}

/** finds one person's answers from one agent, and nothing of another behavior's */
export function ownAnswersQuery(agent: string, askedBy: string): string {
  return `modelName == ${JSON.stringify(agent)} && specName == "answer" && ` +
    `attributes.askedBy == ${JSON.stringify(askedBy)}`;
}

/** The query is not trusted to have kept other people's out */
export function ownOf(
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
  const all = grouped(ownOf(records, askedBy)).map((turns) => ({
    id: turns[0].id,
    title: cutTo(titleOf(turns[0].question), MAX_TITLE),
    startedAt: turns[0].askedAt,
    updatedAt: turns[turns.length - 1].askedAt,
    turns: turns.length,
    unanswered: turns.filter(({ status }) => status !== "answered").length,
  })).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return {
    conversations: all.slice(skip, skip + PAGE),
    more: all.length > skip + PAGE,
  };
}

/** Every turn of the conversation that holds this answer, oldest first */
function turnsWith(
  id: string,
  records: readonly StoredRecord[],
  askedBy: string,
): OwnAnswer[] {
  const turns = grouped(ownOf(records, askedBy)).find((turns) =>
    turns.some((turn) => turn.id === id)
  );
  if (turns === undefined) throw new NoSuchConversationError();
  return turns;
}

/** The last turns of the conversation that holds this answer */
export function conversationWith(
  id: string,
  records: readonly StoredRecord[],
  askedBy: string,
  /** the command for a workflow that was offered with an answer */
  offerFor: (id: string) => string | undefined = () => undefined,
): z.infer<typeof ConversationSchema> {
  const turns = turnsWith(id, records, askedBy);
  return {
    id: turns[0].id,
    turns: turns.slice(-PAGE).map((turn) => {
      const offer = offerFor(turn.id);
      return offer === undefined ? turn : { ...turn, offer };
    }),
    more: turns.length > PAGE,
  };
}

/**
 * All of the conversation that holds this answer, in an order that can stop
 * anywhere and leave the rest where the same id finds it: other branches first,
 * each turn before the one it follows, then the line to this answer from its
 * start. Never by time, as the machines that stamped the turns can disagree
 */
export function deletionOrder(
  id: string,
  records: readonly StoredRecord[],
  askedBy: string,
): string[] {
  const turns = new Map(
    turnsWith(id, records, askedBy).map((turn) => [turn.id, turn]),
  );
  const line = new Set<string>();
  for (
    let at: string | undefined = id;
    at !== undefined && turns.has(at) && !line.has(at);
    at = turns.get(at)?.after
  ) line.add(at);

  const followers = Map.groupBy(turns.values(), (turn) => turn.after);
  const seen = new Set<string>();
  // the line's turns are where the other branches start
  const next = [
    ...line,
    ...[...turns.values()].filter(({ after }) =>
      after === undefined || !turns.has(after)
    ).map((turn) => turn.id),
  ];
  while (next.length > 0) {
    const at = next.pop()!;
    if (seen.has(at)) continue;
    seen.add(at);
    next.push(...(followers.get(at) ?? []).map((turn) => turn.id));
  }
  return [
    ...[...seen].filter((one) => !line.has(one)).reverse(),
    ...[...line].reverse(),
  ];
}

/** The person's own answers that follow one of these and are not one of them */
export function followersOf(
  deleted: ReadonlySet<string>,
  records: readonly StoredRecord[],
  askedBy: string,
): string[] {
  return [...ownOf(records, askedBy)].filter(([id, { after }]) =>
    after !== undefined && deleted.has(after) && !deleted.has(id)
  ).map(([id]) => id);
}
