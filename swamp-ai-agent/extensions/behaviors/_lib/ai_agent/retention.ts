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

/** a time, or one of swamp's words for how long data lives */
export const KEEP_FOR =
  /^([1-9]\d*(m|h|d|w|mo|y)|infinite|ephemeral|job|workflow)$/;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** the same as swamp's, or a record would be hidden before or after its end */
const UNITS: Record<string, number> = {
  m: MINUTE,
  h: 60 * MINUTE,
  d: DAY,
  w: 7 * DAY,
  mo: 30 * DAY,
  y: 365 * DAY,
};

export interface Kept {
  readonly lifetime: string;
  /** false when the record goes to whoever asked and nowhere else */
  readonly stored: boolean;
  /** what to tell somebody whose agent keeps answers, but not this one */
  readonly why?: string;
}

/** how long what this run saves is kept */
export function keptFor(
  setting: string,
  tags: { readonly workflowId?: string; readonly workflowRunId?: string } = {},
): Kept {
  if (setting === "ephemeral") return { lifetime: setting, stored: false };
  // swamp removes these once the run's record is gone, so never without one
  if (
    (setting === "job" || setting === "workflow") &&
    (!tags.workflowId || !tags.workflowRunId)
  ) {
    return {
      lifetime: "ephemeral",
      stored: false,
      why: "This agent keeps answers only when a workflow asks",
    };
  }
  return { lifetime: setting, stored: true };
}

const msOf = (time: string): number | undefined => {
  const [, count, unit] = /^(\d+)([a-z]+)$/.exec(time) ?? [];
  return unit !== undefined && Object.hasOwn(UNITS, unit)
    ? Number(count) * UNITS[unit]
    : undefined;
};

/** whether it is a time, from 30 minutes to a year */
export function isTraceTime(time: string): boolean {
  const ms = msOf(time) ?? 0;
  return ms >= 30 * MINUTE && ms <= UNITS.y;
}

/** how long a trace is kept: never longer than its answer */
export function traceTime(keepFor: string | undefined, kept: Kept): string {
  const answer = msOf(kept.lifetime);
  if (answer === undefined && kept.lifetime !== "infinite") {
    return kept.lifetime;
  }
  const own = keepFor ?? "7d";
  return answer !== undefined && answer < msOf(own)! ? kept.lifetime : own;
}

/** how long a record has left, or undefined when that is no time at all */
export function timeLeft(
  { lifetime, createdAt }: Timed,
  now = Date.now(),
): string | undefined {
  if (lifetime === "infinite") return lifetime;
  const ends = Date.parse(String(createdAt)) + (msOf(String(lifetime)) ?? NaN);
  const minutes = Math.floor((ends - now) / MINUTE);
  return minutes >= 1 ? `${minutes}m` : undefined;
}

/** what swamp says of a record's time */
export interface Timed {
  readonly lifetime?: unknown;
  readonly createdAt?: unknown;
}

/** all that following an answer needs of the others: whose they are, the query says */
export const TIMES =
  '{"name": name, "lifetime": lifetime, "createdAt": createdAt}';

/**
 * Whether a record is past its time. swamp only marks it: it can still be read
 * until somebody cleans up
 */
export function isExpired(
  { lifetime, createdAt }: Timed,
  now = Date.now(),
): boolean {
  const ms = msOf(String(lifetime));
  // the rest have no end that can be told from the record
  return ms !== undefined && now > Date.parse(String(createdAt)) + ms;
}

export function unexpired<T extends Timed>(records: readonly T[]): T[] {
  const now = Date.now();
  return records.filter((record) => !isExpired(record, now));
}

/** what to say when swamp keeps a record for another time than it was asked to */
export function overruled(kept: Kept, handle: unknown): string | undefined {
  const { lifetime } =
    (handle as { readonly metadata?: Timed } | undefined)?.metadata ?? {};
  return lifetime === undefined || lifetime === kept.lifetime
    ? undefined
    : `The workflow's step or the agent's own resources set another lifetime for this: ${lifetime}, not ${kept.lifetime}`;
}
