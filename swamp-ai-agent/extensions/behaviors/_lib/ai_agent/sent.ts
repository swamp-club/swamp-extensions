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

import { type JsonSchema, problemsOf } from "./json_schema.ts";

type Input = Record<string, unknown>;

/** What somebody sent: what they typed, and the input that went with it */
export interface Sent {
  readonly question?: string;
  readonly input?: Input;
}

// JSON has no line breaks of its own, so the last mark is always the real one
const MARK = "Input:\n";
const GAP = "\n\n";

/** What was sent, once it is known to be something this agent takes */
export function sentTo(
  { inputSchema }: { readonly inputSchema?: JsonSchema },
  args: Sent,
): Sent {
  const { input } = args;
  const question = args.question?.trim() === "" ? undefined : args.question;
  if (inputSchema === undefined) {
    if (input !== undefined) throw new Error("This agent takes no input");
    if (question === undefined) throw new Error("Give a question");
    return { question };
  }
  if (question === undefined && Object.keys(input ?? {}).length === 0) {
    throw new Error("Give a question, or input");
  }
  const problems = problemsOf(inputSchema, input ?? {});
  if (problems.length > 0) {
    throw new Error(
      `The input is not what this agent takes: ${problems.join("; ")}`,
    );
  }
  return { question, input: input ?? {} };
}

/** as one text, which is what the model gets and the record keeps */
export function textOf({ question, input }: Sent): string {
  return [
    ...(question === undefined ? [] : [question]),
    ...(input === undefined ? [] : [MARK + JSON.stringify(input)]),
  ].join(GAP);
}

/**
 * The two apart again. Somebody can type text of this form themselves, so use
 * it only to show things. The app reads it the same way, in `chat/model.ts`
 */
export function sentIn(text: string): Sent {
  const last = text.lastIndexOf(GAP + MARK);
  const at = last >= 0 ? last + GAP.length : 0;
  if (!text.startsWith(MARK, at)) return { question: text };
  try {
    const input: unknown = JSON.parse(text.slice(at + MARK.length));
    if (typeof input === "object" && input !== null && !Array.isArray(input)) {
      return {
        ...(last >= 0 ? { question: text.slice(0, last) } : {}),
        input: input as Input,
      };
    }
  } catch {
    // somebody typed that themselves
  }
  return { question: text };
}

/** One line for a list: what was typed, else the input's values */
export function titleOf(text: string): string {
  const { question = "", input = {} } = sentIn(text);
  const title = question.trim() !== "" ? question : Object.entries(input)
    .map(([name, value]) =>
      `${name}: ${typeof value === "string" ? value : JSON.stringify(value)}`
    ).join(", ");
  return title.replaceAll(/\s+/g, " ").trim();
}

const characters = new Intl.Segmenter("en", { granularity: "grapheme" });

/** Cut to `max`, never inside a character that is made of several */
export function cutTo(text: string, max: number): string {
  if (text.length <= max) return text;
  let cut = "";
  for (const { segment } of characters.segment(text)) {
    if (cut.length + segment.length > max - 1) break;
    cut += segment;
  }
  return `${cut}…`;
}
