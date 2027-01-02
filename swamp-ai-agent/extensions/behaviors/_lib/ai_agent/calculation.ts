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

export const MAX_RECORDS = 1000;
export const MAX_BYTES = 1024 * 1024;

const Field = z.string().min(1).max(200);
const Text = z.string().max(1000);

const ConditionSchema = z.discriminatedUnion("is", [
  z.strictObject({
    field: Field,
    is: z.literal("equals"),
    value: z.union([Text, z.number(), z.boolean()]),
  }),
  z.strictObject({
    field: Field,
    is: z.enum(["below", "above"]),
    value: z.union([Text, z.number()]).describe("A number or a date"),
  }),
  z.strictObject({
    field: Field,
    is: z.enum(["within_next_days", "within_last_days"]),
    value: z.number().int().min(0).max(36_500).describe(
      "How many days, with today included",
    ),
  }),
]);

const where = z.array(ConditionSchema).max(5).describe(
  "Keep only the records for which all of these hold. Empty keeps every record",
);

/** the whole list of what a saved workflow can work out: never an expression */
export const CalculationSchema = z.discriminatedUnion("then", [
  z.strictObject({ where, then: z.enum(["each", "count"]) }),
  z.strictObject({ where, then: z.enum(["least", "greatest"]), by: Field }),
  z.strictObject({ where, then: z.literal("all_equal"), field: Field }),
  z.strictObject({
    where,
    then: z.literal("last_more_than_before"),
    field: Field,
    by: Field,
  }),
]);

export type Calculation = z.infer<typeof CalculationSchema>;
export type Condition = Calculation["where"][number];
export type DataRecord = Readonly<Record<string, unknown>>;

export type CalculationResult =
  | { readonly records: readonly DataRecord[] }
  | { readonly count: number }
  | { readonly record: DataRecord }
  | { readonly allEqual: boolean }
  | { readonly lastIsMore: boolean };

export interface Calculated {
  readonly result: CalculationResult;
  /** what the result was worked out from: to check it, never to save it */
  readonly from: readonly DataRecord[];
}

/** says which field is at fault, never a value */
export class CalculationError extends Error {
  override name = "CalculationError";
}

const quoted = (text: string) => JSON.stringify(text);

type Kind = "number" | "month" | "day" | "time";

interface Ordered {
  readonly kind: Kind;
  readonly at: number;
}

const DATE =
  /^(\d{4}-(?:0[1-9]|1[0-2]))(?:(-\d\d)(T\d\d:\d\d(?::\d\d(?:\.\d+)?)?(Z|[+-]\d\d:\d\d)?)?)?$/;

function dateOf(text: string): Ordered | undefined {
  const [, month, day, time, zone] = DATE.exec(text) ?? [];
  if (month === undefined) return undefined;
  if (day === undefined) return { kind: "month", at: Date.parse(month) };
  const midnight = Date.parse(month + day);
  // a day that its month doesn't have
  if (
    Number.isNaN(midnight) ||
    new Date(midnight).toISOString().slice(0, 10) !== month + day
  ) return undefined;
  if (time === undefined) return { kind: "day", at: midnight };
  const at = Date.parse(zone === undefined ? `${text}Z` : text);
  return Number.isNaN(at) ? undefined : { kind: "time", at };
}

/** only numbers and dates: as text, version 5.10 would come before 5.9 */
function orderedOf(value: unknown, field: string): Ordered {
  const ordered = typeof value === "number"
    ? { kind: "number" as const, at: value }
    : typeof value === "string"
    ? dateOf(value)
    : undefined;
  if (ordered === undefined) {
    throw new CalculationError(
      `${quoted(field)} is not a number or a date in every record`,
    );
  }
  return ordered;
}

function sameKind(a: Ordered, b: Ordered, field: string): void {
  if (a.kind !== b.kind) throw mixed(field);
}

const mixed = (field: string) =>
  new CalculationError(`${quoted(field)} has values of different types`);

function valueOf(record: DataRecord, field: string): unknown {
  const value = Object.hasOwn(record, field) ? record[field] : undefined;
  if (value === undefined || value === null) {
    throw new CalculationError(`A record has no ${quoted(field)}`);
  }
  return value;
}

function plainOf(record: DataRecord, field: string) {
  const value = valueOf(record, field);
  if (!["string", "number", "boolean"].includes(typeof value)) {
    throw new CalculationError(
      `${quoted(field)} is not text, a number or true or false in every record`,
    );
  }
  return value;
}

const DAY = 24 * 60 * 60 * 1000;
const dayOf = (ms: number) => Math.floor(ms / DAY);

function holds(record: DataRecord, condition: Condition, today: Date): boolean {
  const { field } = condition;
  switch (condition.is) {
    case "equals": {
      const own = plainOf(record, field);
      if (typeof own !== typeof condition.value) throw mixed(field);
      return own === condition.value;
    }
    case "below":
    case "above": {
      const own = orderedOf(valueOf(record, field), field);
      const limit = orderedOf(condition.value, field);
      sameKind(own, limit, field);
      return condition.is === "below" ? own.at < limit.at : own.at > limit.at;
    }
    case "within_next_days": {
      const ahead = daysAhead(record, field, today);
      return ahead >= 0 && ahead <= condition.value;
    }
    case "within_last_days": {
      const ahead = daysAhead(record, field, today);
      return ahead <= 0 && -ahead <= condition.value;
    }
  }
}

function daysAhead(record: DataRecord, field: string, today: Date): number {
  const { kind, at } = orderedOf(valueOf(record, field), field);
  if (kind !== "day" && kind !== "time") {
    throw new CalculationError(`${quoted(field)} is not a day in every record`);
  }
  return dayOf(at) - dayOf(today.getTime());
}

function recordsOf(list: readonly unknown[]): readonly DataRecord[] {
  if (list.length > MAX_RECORDS) {
    throw new CalculationError(
      `There are more than ${MAX_RECORDS} records to calculate with`,
    );
  }
  for (const item of list) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      throw new CalculationError("A result is not a list of records");
    }
  }
  if (new TextEncoder().encode(JSON.stringify(list)).length > MAX_BYTES) {
    throw new CalculationError("The records to calculate with are over 1 MB");
  }
  return list as readonly DataRecord[];
}

/** the records from least to greatest, each with its place */
function sorted(records: readonly DataRecord[], by: string) {
  const placed = records.map((record) => ({
    record,
    by: orderedOf(valueOf(record, by), by),
  }));
  for (const one of placed) sameKind(one.by, placed[0].by, by);
  return placed.sort((a, b) => a.by.at - b.by.at);
}

const tie = (by: string) =>
  new CalculationError(`Records share the same ${quoted(by)}`);

function twoNeeded(records: readonly DataRecord[]): void {
  if (records.length < 2) {
    throw new CalculationError("There are fewer than two records to compare");
  }
}

/** works it out from whole records, or throws: never a guess */
export function calculate(
  calculation: Calculation,
  list: readonly unknown[],
  today: Date,
): Calculated {
  const all = recordsOf(list);
  // every condition on every record, or a gap could hide behind another one
  const kept = all.filter((record) =>
    calculation.where
      .map((condition) => holds(record, condition, today))
      .every(Boolean)
  );
  switch (calculation.then) {
    case "each":
      return { result: { records: kept }, from: kept };
    case "count":
      return { result: { count: kept.length }, from: kept };
    case "least":
    case "greatest": {
      const { by, then } = calculation;
      const order = sorted(kept, by);
      if (then === "greatest") order.reverse();
      const [first, next] = order;
      if (first === undefined) {
        throw new CalculationError("No record is left to choose from");
      }
      if (next !== undefined && next.by.at === first.by.at) throw tie(by);
      return { result: { record: first.record }, from: [first.record] };
    }
    case "all_equal": {
      twoNeeded(kept);
      const values = kept.map((record) => plainOf(record, calculation.field));
      if (values.some((value) => typeof value !== typeof values[0])) {
        throw mixed(calculation.field);
      }
      return {
        result: { allEqual: values.every((value) => value === values[0]) },
        from: kept,
      };
    }
    case "last_more_than_before": {
      const { field, by } = calculation;
      twoNeeded(kept);
      const [last, before, earlier] = sorted(kept, by).reverse();
      if (last.by.at === before.by.at || before.by.at === earlier?.by.at) {
        throw tie(by);
      }
      const [now, then] = [last, before].map(({ record }) =>
        orderedOf(valueOf(record, field), field)
      );
      sameKind(now, then, field);
      return {
        result: { lastIsMore: now.at > then.at },
        from: [before.record, last.record],
      };
    }
  }
}

/** shows a condition's value: a draft can name the input that gives it */
export type ShowValue = (value: Condition["value"], index: number) => string;

function conditionInWords(
  { field, is, value }: Condition,
  index: number,
  show: ShowValue,
): string {
  const [name, shown] = [quoted(field), show(value, index)];
  switch (is) {
    case "equals":
      return `${name} is ${shown}`;
    case "below":
    case "above":
      return `${name} is ${is} ${shown}`;
    case "within_next_days":
      return `${name} is from today to ${shown} days ahead (UTC)`;
    case "within_last_days":
      return `${name} is from ${shown} days ago to today (UTC)`;
  }
}

function resultInWords(calculation: Calculation): string {
  switch (calculation.then) {
    case "each":
      return "gives each of them";
    case "count":
      return "counts them";
    case "least":
    case "greatest":
      return `gives the one with the ${calculation.then} ${
        quoted(calculation.by)
      }`;
    case "all_equal":
      return `says whether ${quoted(calculation.field)} is the same in all`;
    case "last_more_than_before":
      return `sorts them by ${quoted(calculation.by)} and says whether ${
        quoted(calculation.field)
      } is more in the last than in the one before`;
  }
}

/** for whoever reviews a draft */
export function calculationInWords(
  calculation: Calculation,
  show: ShowValue = (value) => JSON.stringify(value),
): string {
  const conditions = calculation.where.map((condition, index) =>
    conditionInWords(condition, index, show)
  );
  const kept = conditions.length === 0
    ? "Takes all records"
    : `Takes the records where ${conditions.join(" and ")}`;
  return `${kept}, and ${resultInWords(calculation)}.`;
}
