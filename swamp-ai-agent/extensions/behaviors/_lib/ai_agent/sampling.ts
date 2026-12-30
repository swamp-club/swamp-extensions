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

/** how much an answer varies; many models take none of these */
export const SamplingSchema = z.object({
  temperature: z.number().optional(),
  topP: z.number().optional(),
  seed: z.number().optional(),
});

export type Sampling = Readonly<z.infer<typeof SamplingSchema>>;
export type SamplingName = keyof Sampling;

/** each as a refusal or a request may write it */
const WRITTEN: Record<SamplingName, RegExp> = {
  temperature: /\btemperature\b/i,
  topP: /\btop[ _-]?p\b/i,
  seed: /\bseed\b/i,
};
export const SAMPLING = Object.keys(WRITTEN) as SamplingName[];

export const samplingNamed = (text: string): SamplingName[] =>
  SAMPLING.filter((name) => WRITTEN[name].test(text));

/** what of a repeated request can hold the question's or a tool's own words */
const WORDS = new Set(["messages", "tools", "response_format"]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isMessage = (value: unknown) =>
  isRecord(value) && "role" in value && "content" in value;

/** what a server's error says, without the request it may repeat */
function saidIn(value: unknown, depth = 0): string {
  if (typeof value === "string") {
    const inner = depth < 8 ? objectIn(value) : undefined;
    return inner === undefined
      // a line break may be written as \n
      ? withoutRequest(value).replaceAll(/\\[nrt]/g, " ")
      : saidIn(inner, depth + 1);
  }
  if (Array.isArray(value) && depth < 8) {
    return value.map((one) => saidIn(one, depth + 1)).join(" ");
  }
  if (!isRecord(value) || depth >= 8 || isMessage(value)) return "";
  const { messages } = value;
  const isRequest = Array.isArray(messages) && messages.some(isMessage);
  return Object.entries(value).filter(([name, one]) =>
    isRequest
      ? typeof one !== "number" && !WORDS.has(name)
      // some say beside what is wrong which part of the request it is in
      : !(name === "input" && "loc" in value)
  ).map(([name, one]) => `${name} ${saidIn(one, depth + 1)}`).join(" ");
}

/** a text without the request in it, which is the object that has `messages` */
function withoutRequest(text: string): string {
  const at = text.search(/["']messages\\*["']\s*:/);
  let start = at;
  for (let open = 0; start >= 0; start--) {
    if (text[start] === "}") open++;
    if (text[start] === "{" && open-- === 0) break;
  }
  if (start < 0) return text;
  const end = text.lastIndexOf("}");
  return `${text.slice(0, start)} ${end < at ? "" : text.slice(end + 1)}`;
}

function objectIn(text: string): object | undefined {
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === "object" && value !== null ? value : undefined;
  } catch {
    return undefined;
  }
}

/** the settings that a server's error is about; its body may be any text */
export const samplingRefusedIn = (
  message: string,
  body: string,
): SamplingName[] => samplingNamed(`${saidIn(message)} ${saidIn(body)}`);

export function samplingOf(
  from: Sampling,
  without: ReadonlySet<SamplingName> = new Set(),
): Sampling | undefined {
  const kept = SAMPLING.filter((name) =>
    from[name] !== undefined && !without.has(name)
  );
  return kept.length === 0
    ? undefined
    : Object.fromEntries(kept.map((name) => [name, from[name]]));
}

/** what a request body has as it was asked for */
export function samplingSent(
  asked: Sampling,
  body: Record<string, unknown>,
): SamplingName[] {
  const { temperature, topP = body.top_p, seed } = body;
  const sent: Record<SamplingName, unknown> = { temperature, topP, seed };
  return SAMPLING.filter((name) =>
    asked[name] !== undefined && sent[name] === asked[name]
  );
}
