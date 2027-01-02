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
import { isRecord, type JsonSchema } from "./json_schema.ts";

const MOST = 1000;
const MAX_TEXT = 1000;
/** as serve has it */
const MAX_QUERY = 4096;

const InputSchema = z.strictObject({
  type: z.enum(["string", "integer", "boolean"]),
  description: z.string().min(1).max(1000).optional().describe(
    "What it is, for the model",
  ),
});

export const DataQuerySchema = z.strictObject({
  name: z.string().regex(
    /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/,
    "starts with a letter, and uses only letters, digits, _ or -",
  ).describe("The tool's name as the model sees it"),
  description: z.string().min(1).describe(
    "What it finds and when to use it, for the model",
  ),
  predicate: z.string().min(1).max(MAX_QUERY).describe(
    "As in swamp data query. {{name}} is the value of an input, and stands beside a comparison or `in`",
  ),
  select: z.string().min(1).max(MAX_QUERY).optional().describe(
    'What to give for each match, such as {"name": name, "free": attributes.free}. Its name and attributes if left out',
  ),
  sort: z.strictObject({
    field: z.string().min(1).describe("createdAt, size or tags.<key>"),
    direction: z.enum(["asc", "desc"]),
  }).optional(),
  limit: z.number().int().min(1).max(MOST).optional().describe(
    "The most it gives. With `sort` they are the first ones. Without it, more than this is an error for a saved workflow. 1000 if left out",
  ),
  inputs: z.record(
    z.string().regex(/^[a-zA-Z]\w{0,63}$/, "is a plain word"),
    InputSchema,
  ).default({}).describe("What the model fills in, each of them needed"),
  maxResultChars: z.number().int().min(100).max(200_000).default(20_000)
    .describe("A longer result is cut to this many characters"),
});

export type DataQuery = z.infer<typeof DataQuerySchema>;

/** a data query has none of these, though swamp's other expressions do */
const OPTIONAL = new Set([".?", "[?]"]);
const hasOptional = (tree: unknown): boolean =>
  nodesIn(tree).some(({ op, args }) => OPTIONAL.has(op) || hasOptional(args));

const PLACE = /\{\{(\w+)\}\}/g;

/** a node as swamp's own parser gives it */
interface Node {
  readonly op: string;
  readonly args: unknown;
  readonly start: number;
  readonly end: number;
}

const isNode = (value: unknown): value is Node =>
  isRecord(value) && typeof value.op === "string" &&
  typeof value.start === "number" && typeof value.end === "number";

const nodesIn = (value: unknown): Node[] =>
  isNode(value) ? [value] : Array.isArray(value) ? value.flatMap(nodesIn) : [];

const COMPARES = new Set(["==", "!=", "<", "<=", ">", ">="]);

/** the whole values that are compared with something, by where they stand */
function compared({ op, args }: Node, into: Map<number, number>): void {
  const parts = nodesIn(args);
  const values = COMPARES.has(op) ? parts : op === "in"
    // one side, or a list written out
    ? parts.flatMap((part, i) =>
      i === 1 && part.op === "list" ? nodesIn(part.args) : [part]
    )
    : [];
  for (const { op, start, end } of values) {
    if (op === "value") into.set(start, end);
  }
  for (const part of parts) compared(part, into);
}

/** what is wrong with a query's inputs, or undefined */
export function queryProblem(
  { predicate, select, inputs }: DataQuery,
  parse: (expression: string) => unknown,
): string | undefined {
  if (select?.includes("{{")) return "an input can't be used in its select";
  const used = new Set<string>();
  const places: [start: number, end: number][] = [];
  let shift = 0;
  const marked = predicate.replaceAll(PLACE, (whole, name, at) => {
    used.add(name);
    // stands for any value: each is one literal in the same place
    const marker = JSON.stringify(`input-${name}`);
    places.push([at + shift, at + shift + marker.length]);
    shift += marker.length - whole.length;
    return marker;
  });
  if (marked.includes("{{")) {
    return "an input in its predicate is written {{name}}";
  }
  const unknown = [...used].find((name) => !Object.hasOwn(inputs, name));
  if (unknown !== undefined) return `its predicate uses no input ${unknown}`;
  const unused = Object.keys(inputs).find((name) => !used.has(name));
  if (unused !== undefined) return `its predicate never uses ${unused}`;
  // a function that evaluates it, with the tree beside it
  const treeOf = (text: string) =>
    (parse(text) as { readonly ast?: unknown }).ast;
  let tree: unknown;
  try {
    tree = treeOf(marked);
    if (hasOptional([tree, select === undefined ? [] : treeOf(select)])) {
      return "a data query can't use .? or [?";
    }
  } catch {
    return "its predicate or select is not a CEL expression";
  }
  const found = new Map<number, number>();
  if (isNode(tree)) compared(tree, found);
  return places.every(([start, end]) => found.get(start) === end)
    ? undefined
    : "an input in its predicate has to stand alone, beside ==, !=, <, <=, >, >= or in";
}

/** what the model is shown, and what a call is checked with */
export const inputsSchema = ({ inputs }: DataQuery): JsonSchema => ({
  type: "object",
  properties: Object.fromEntries(
    Object.entries(inputs).map(([name, { type, description }]) => [name, {
      type,
      ...(description === undefined ? {} : { description }),
      ...(type === "string" ? { maxLength: MAX_TEXT } : {}),
    }]),
  ),
  required: Object.keys(inputs),
  additionalProperties: false,
});

/** the value as one literal of a query, or undefined */
function literalOf(
  type: DataQuery["inputs"][string]["type"],
  value: unknown,
): string | undefined {
  switch (type) {
    case "string":
      // half a surrogate pair would become an escape that means something else
      return typeof value === "string" && value.length <= MAX_TEXT &&
          value.isWellFormed()
        ? JSON.stringify(value)
        : undefined;
    case "integer":
      return Number.isSafeInteger(value) ? String(value) : undefined;
    case "boolean":
      return typeof value === "boolean" ? String(value) : undefined;
  }
}

export type Filled =
  | { readonly ok: true; readonly predicate: string }
  | { readonly ok: false; readonly reason: string };

/** security: all at once, so that a value with {{other}} in it stays a value */
export function filled(
  { predicate, inputs }: DataQuery,
  args: Readonly<Record<string, unknown>>,
): Filled {
  const extra = Object.keys(args).find((name) => !Object.hasOwn(inputs, name));
  if (extra !== undefined) {
    return {
      ok: false,
      reason: `The tool does not take ${JSON.stringify(extra)}.`,
    };
  }
  const literals = new Map<string, string>();
  for (const [name, { type }] of Object.entries(inputs)) {
    const literal = Object.hasOwn(args, name)
      ? literalOf(type, args[name])
      : undefined;
    if (literal === undefined) {
      return {
        ok: false,
        reason: `${name} must be ${
          {
            string: `text of at most ${MAX_TEXT} characters`,
            integer: "a whole number",
            boolean: "true or false",
          }[type]
        }.`,
      };
    }
    literals.set(name, literal);
  }
  const whole = predicate.replaceAll(PLACE, (_, name) => literals.get(name)!);
  return whole.length > MAX_QUERY
    ? {
      ok: false,
      reason:
        `With these values the query is over ${MAX_QUERY} characters, which is the most swamp takes.`,
    }
    : { ok: true, predicate: whole };
}

/** what swamp is asked: one more than may come, to know that there are more */
export const requestOf = (
  { select, sort, limit }: DataQuery,
  predicate: string,
) => ({
  predicate,
  ...(select === undefined ? {} : { select }),
  ...(sort === undefined ? {} : { sort }),
  limit: isFirst({ sort, limit }) ? limit : (limit ?? MOST) + 1,
});

/** whether the admin asked for the first few, and no more */
const isFirst = ({ sort, limit }: Pick<DataQuery, "sort" | "limit">) =>
  sort !== undefined && limit !== undefined;

export interface Matches {
  readonly records: readonly Record<string, unknown>[];
  /** whether there are others */
  readonly more: boolean;
}

/** each match as one record, or undefined for a reply it can't read */
export function matchesIn(
  query: DataQuery,
  payload: unknown,
): Matches | undefined {
  const data = isRecord(payload) ? payload.data : undefined;
  if (!isRecord(data)) return undefined;
  const { results, projected } = data;
  const all = isRecord(projected)
    ? projected.shape === "scalar" ? projected.values : projected.rows
    : results;
  if (!Array.isArray(all)) return undefined;
  const records = all.map((one: unknown) =>
    isRecord(projected)
      ? isRecord(one) ? one : { value: one }
      : isRecord(one)
      ? { name: one.name, ...(isRecord(one.attributes) ? one.attributes : {}) }
      : { value: one }
  );
  const most = query.limit ?? MOST;
  return {
    records: records.slice(0, most),
    more: !isFirst(query) && records.length > most,
  };
}
