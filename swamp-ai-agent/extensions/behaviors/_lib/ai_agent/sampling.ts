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

/** as `samplingNamed`, where a line break may be written as \n */
export const samplingNamedIn = (json: string): SamplingName[] =>
  samplingNamed(json.replaceAll(/\\[nrt]/g, " "));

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
