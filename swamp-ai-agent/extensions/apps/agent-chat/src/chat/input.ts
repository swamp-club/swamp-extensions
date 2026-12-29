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

/**
 * A form for an agent's structured input, from its inputSchema: one field per
 * property, read into a value, and checked with the validator the agent uses
 * itself, so the form refuses exactly what a run would.
 */
import { Validator } from "@cfworker/json-schema";

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** How a property is edited. */
export type FieldKind =
  | "text"
  | "number"
  | "integer"
  | "boolean"
  | "enum"
  | "list"
  | "json";

export interface Field {
  name: string;
  kind: FieldKind;
  required: boolean;
  description?: string;
  /** The choices of an enum. */
  options?: (string | number | boolean)[];
  /** What a list holds, one per line. */
  itemKind?: "text" | "number" | "integer";
  default?: unknown;
}

/** The form's raw values: text for most fields, a flag for booleans. */
export type FormState = Record<string, string | boolean | undefined>;

/** A type, with a nullable `["string", "null"]` read as its non-null part. */
function typeOf(schema: Obj): string | undefined {
  const t = schema.type;
  if (typeof t === "string") return t;
  if (Array.isArray(t)) {
    const real = t.filter((x) => x !== "null");
    return real.length === 1 && typeof real[0] === "string"
      ? real[0]
      : undefined;
  }
  return undefined;
}

function itemKindOf(items: unknown): Field["itemKind"] | undefined {
  if (!isObj(items) || items.enum) return undefined;
  const t = typeOf(items);
  return t === "string"
    ? "text"
    : t === "number"
    ? "number"
    : t === "integer"
    ? "integer"
    : undefined;
}

/** One field per property; anything a field can't edit is edited as JSON. */
export function inputFields(schema: unknown): Field[] {
  if (!isObj(schema) || !isObj(schema.properties)) return [];
  const required = new Set(
    Array.isArray(schema.required) ? schema.required : [],
  );
  return Object.entries(schema.properties).map(([name, raw]) => {
    const p = isObj(raw) ? raw : {};
    const base = {
      name,
      required: required.has(name),
      ...(typeof p.description === "string"
        ? { description: p.description }
        : {}),
      ...("default" in p ? { default: p.default } : {}),
    };
    if (Array.isArray(p.enum) && p.enum.every((o) => o !== null && !isObj(o))) {
      return {
        ...base,
        kind: "enum",
        options: p.enum as (string | number | boolean)[],
      };
    }
    const t = typeOf(p);
    if (t === "string") return { ...base, kind: "text" };
    if (t === "number" || t === "integer" || t === "boolean") {
      return { ...base, kind: t };
    }
    const itemKind = t === "array" ? itemKindOf(p.items) : undefined;
    if (itemKind) return { ...base, kind: "list", itemKind };
    return { ...base, kind: "json" };
  });
}

/** Whether the agent can be sent nothing but a prompt. */
export function inputRequired(schema: unknown): boolean {
  return isObj(schema) && Array.isArray(schema.required) &&
    schema.required.length > 0;
}

function shown(field: Field, value: unknown): string | boolean | undefined {
  if (value === undefined || value === null) return undefined;
  switch (field.kind) {
    case "boolean":
      return value === true;
    case "list":
      return Array.isArray(value) ? value.join("\n") : JSON.stringify(value);
    case "json":
      return JSON.stringify(value, null, 2);
    default:
      return String(value);
  }
}

/** The form for a value (the last one sent, say), else the schema's defaults. */
export function formState(fields: Field[], value?: Obj): FormState {
  const state: FormState = {};
  for (const f of fields) {
    state[f.name] = shown(f, value ? value[f.name] : f.default);
  }
  return state;
}

/** The field's value, or why it can't be read; undefined when left empty. */
function parse(
  field: Field,
  raw: string | boolean | undefined,
): { value?: unknown; error?: string } {
  if (raw === undefined) return {};
  if (field.kind === "boolean") return { value: raw === true };
  const text = String(raw);
  if (text.trim() === "") return {};
  const number = (s: string, integer: boolean) => {
    const n = Number(s.trim());
    if (!Number.isFinite(n)) return { error: "not a number" };
    if (integer && !Number.isInteger(n)) return { error: "not a whole number" };
    return { value: n };
  };
  switch (field.kind) {
    case "number":
    case "integer":
      return number(text, field.kind === "integer");
    case "enum": {
      const option = field.options?.find((o) => String(o) === text);
      return option === undefined ? { error: "not one of the choices" } : {
        value: option,
      };
    }
    case "list": {
      const items = text.split("\n").map((l) => l.trim()).filter(Boolean);
      if (field.itemKind === "text") return { value: items };
      const out: number[] = [];
      for (const item of items) {
        const n = number(item, field.itemKind === "integer");
        if (n.error) return { error: `${item}: ${n.error}` };
        out.push(n.value as number);
      }
      return { value: out };
    }
    case "json":
      try {
        return { value: JSON.parse(text) };
      } catch {
        return { error: "not valid JSON" };
      }
    default:
      return { value: text };
  }
}

/** The input a form holds, and each field it can't read. */
export function readForm(
  fields: Field[],
  state: FormState,
): { value: Obj; errors: Record<string, string> } {
  const value: Obj = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const { value: v, error } = parse(f, state[f.name]);
    if (error) errors[f.name] = error;
    else if (v !== undefined) value[f.name] = v;
  }
  return { value, errors };
}

/** Errors that only point at the real problem beneath them. */
const WRAPPERS = new Set([
  "properties",
  "items",
  "prefixItems",
  "additionalProperties",
  "unevaluatedProperties",
  "allOf",
  "anyOf",
  "oneOf",
  "$ref",
  "dependentSchemas",
]);

/** A validator error in plain words. */
function plain(keyword: string, error: string): string {
  if (keyword === "required") return "required";
  if (keyword === "false") return "not a property of this input";
  if (keyword === "enum") {
    const list = /any of (\[.*\])/.exec(error)?.[1];
    try {
      return `one of ${(JSON.parse(list ?? "") as unknown[]).join(", ")}`;
    } catch {
      return error;
    }
  }
  if (keyword === "type") {
    const want = /Expected "([^"]+)"/.exec(error)?.[1];
    if (want) {
      return `should be ${want === "integer" ? "a whole number" : want}`;
    }
  }
  return error.replace(/^Instance /, "").replace(/\.$/, "");
}

/**
 * Check an input against the agent's schema, as the agent will. Problems are
 * keyed by the property they belong to, or by "" for the input as a whole.
 */
export function validateInput(
  schema: unknown,
  value: unknown,
): Record<string, string> {
  if (!isObj(schema)) return {};
  const result = new Validator(schema, "2020-12", false).validate(
    value,
  );
  if (result.valid) return {};
  const real = result.errors.filter((e) => !WRAPPERS.has(e.keyword));
  const problems: Record<string, string> = {};
  for (const e of real.length ? real : result.errors) {
    const missing = /required property "([^"]+)"/.exec(e.error);
    const [key = "", ...rest] = e.instanceLocation.replace(/^#\/?/, "")
      .split("/").filter(Boolean).map(decodeURIComponent);
    const where = missing ? missing[1] : key;
    // a list's item says which one it is
    const item = rest.length && /^\d+$/.test(rest[0])
      ? `item ${Number(rest[0]) + 1}: `
      : "";
    problems[where] ??= item + plain(e.keyword, e.error);
  }
  return problems;
}

/** Why an input can't be sent yet, naming the fields that are only missing. */
export function blockerIn(problems: Record<string, string>): string {
  const missing = Object.keys(problems).filter((name) =>
    problems[name] === "required"
  );
  return missing.length === Object.keys(problems).length
    ? `Needs ${missing.join(", ")}`
    : "The input has problems to fix";
}

/** Whether an input holds anything. */
export const isEmptyInput = (value: Obj | undefined) =>
  !value || Object.keys(value).length === 0;
