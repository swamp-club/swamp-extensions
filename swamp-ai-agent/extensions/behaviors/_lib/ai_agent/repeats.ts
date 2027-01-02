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

import { ANSWER_ID } from "./conversation.ts";
import { isRecord } from "./json_schema.ts";
import { type OwnAnswer, ownOf, type StoredRecord } from "./own_answers.ts";
import type { ToolCall } from "./run_tools.ts";

const MAX_CALLS = 10;
const CONVERSATIONS = 3;
export const CHECKED = 3;
export const REPEAT_DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

/** one saved answer, and the calls it came from */
export interface Repeated {
  readonly id: string;
  readonly question: string;
  /** as text, also for an agent that answers as data */
  readonly answer: string;
  readonly askedAt: string;
  readonly calls: readonly ToolCall[];
}

export interface Repeat {
  /** the same tools in the same order, with the same argument names */
  readonly pattern: string;
  /** the answer that is being looked at */
  readonly asked: Repeated;
  /** it and the others like it, each from a conversation of its own */
  readonly alike: readonly Repeated[];
  /** those to check a draft against, as different as there are; `asked` is first */
  readonly checked: readonly Repeated[];
}

/** a schedule or a program asks the same thing because it was told to */
export const isPerson = (askedBy: string) => !askedBy.startsWith("service:");

const patternOf = (calls: readonly ToolCall[]) =>
  JSON.stringify(
    calls.map(({ tool, arguments: args }) => [tool, Object.keys(args).sort()]),
  );

function repeatedOf(
  id: string,
  { after, status, answer, output, toolCalls, question, askedAt }: Omit<
    OwnAnswer,
    "id"
  >,
  tools: ReadonlySet<string>,
): Repeated | undefined {
  if (after !== undefined || status !== "answered" || answer === undefined) {
    return undefined;
  }
  if (toolCalls.length === 0 || toolCalls.length > MAX_CALLS) return undefined;
  const calls = toolCalls.flatMap(({ tool, arguments: args, ok }) =>
    ok && tools.has(tool) && isRecord(args) ? [{ tool, arguments: args }] : []
  );
  return calls.length !== toolCalls.length ? undefined : {
    id,
    question,
    answer: output === undefined ? answer : JSON.stringify(output),
    askedAt,
    calls,
  };
}

/** whether an answer could be one of several at all, before any other is read */
export const couldRepeat = (
  answer: Parameters<typeof repeatedOf>[1] & { readonly askedBy: string },
  tools: readonly { readonly name: string }[],
) =>
  isPerson(answer.askedBy) &&
  repeatedOf("", answer, new Set(tools.map(({ name }) => name))) !== undefined;

/** other arguments first, then other words, then the latest */
function mostDifferent(
  asked: Repeated,
  others: readonly Repeated[],
): readonly Repeated[] {
  const chosen = [asked];
  const argumentsOf = ({ calls }: Repeated) =>
    JSON.stringify(
      calls.map(({ arguments: args }) =>
        Object.entries(args).sort(([a], [b]) => a < b ? -1 : 1)
      ),
    );
  const wordsOf = ({ question }: Repeated) => question.trim().toLowerCase();
  for (const key of [argumentsOf, wordsOf, ({ id }: Repeated) => id]) {
    for (const one of others) {
      if (chosen.length === CHECKED) return chosen;
      if (!chosen.some((other) => key(other) === key(one))) chosen.push(one);
    }
  }
  return chosen;
}

/** whether this answer is one of several that somebody got in the same way */
export function repeatOf(
  id: string,
  /** only those not past their time */
  records: readonly StoredRecord[],
  askedBy: string,
  tools: readonly { readonly name: string }[],
  now = Date.now(),
): Repeat | undefined {
  if (!ANSWER_ID.test(id) || !isPerson(askedBy)) return undefined;
  const names = new Set(tools.map(({ name }) => name));
  const own = [...ownOf(records, askedBy)].flatMap(([id, answer]) => {
    const found = repeatedOf(id, answer, names);
    return found === undefined ? [] : [found];
  });
  const asked = own.find((one) => one.id === id);
  if (asked === undefined) return undefined;
  const pattern = patternOf(asked.calls);
  const others = own.filter((one) =>
    one.id !== id && patternOf(one.calls) === pattern &&
    now - Date.parse(one.askedAt) <= REPEAT_DAYS * DAY
  ).sort((a, b) =>
    b.askedAt.localeCompare(a.askedAt) || (a.id < b.id ? -1 : 1)
  );
  return others.length + 1 < CONVERSATIONS ? undefined : {
    pattern,
    asked,
    alike: [asked, ...others],
    checked: mostDifferent(asked, others),
  };
}
