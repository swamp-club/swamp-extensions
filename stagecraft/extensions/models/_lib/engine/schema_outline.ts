// Copyright (C) 2026 System Initiative, Inc.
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

// A JSON Schema read as a list of fields for people: each property with its
// type, whether it is required, its description and its constraints, and the
// fields of an object or of an array's object items under it. The field
// explorer's value box and the work item's stage read show this instead of the
// schema's source. Pure and DOM-free.

export interface OutlineNode {
  name: string;
  /** "string", "integer ≥ 1", "one of a, b", "array of object". */
  type: string;
  required: boolean;
  description?: string;
  /** Constraints and keywords that are not the type: format, pattern,
   * "no other fields", a default. */
  notes: string[];
  children: OutlineNode[];
}

export interface SchemaOutline {
  /** The top level's type and notes ("object, no other fields"). */
  summary: string;
  description?: string;
  fields: OutlineNode[];
}

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Deeper than this, a node lists no children (a recursive $defs, say). */
const MAX_DEPTH = 6;

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const literal = (v: unknown) => typeof v === "string" ? v : JSON.stringify(v);

function typeOf(schema: Json): string {
  if (Array.isArray(schema.enum)) {
    return `one of ${schema.enum.map(literal).join(", ")}`;
  }
  if ("const" in schema) return `exactly ${literal(schema.const)}`;
  if (typeof schema.$ref === "string") return `see ${schema.$ref}`;
  for (const key of ["oneOf", "anyOf"] as const) {
    const options = schema[key];
    if (Array.isArray(options)) {
      const word = key === "oneOf" ? "one of" : "any of";
      return `${word}: ${
        options.map((o) => isObject(o) ? typeOf(o) : "any").join(" | ")
      }`;
    }
  }
  const t = schema.type;
  const base = Array.isArray(t)
    ? t.join(" or ")
    : typeof t === "string"
    ? t
    : isObject(schema.properties)
    ? "object"
    : "any";
  if (base === "array" && isObject(schema.items)) {
    return `array of ${typeOf(schema.items)}`;
  }
  const bounds: string[] = [];
  if (typeof schema.minimum === "number") bounds.push(`≥ ${schema.minimum}`);
  if (typeof schema.maximum === "number") bounds.push(`≤ ${schema.maximum}`);
  return bounds.length > 0 ? `${base} ${bounds.join(" ")}` : base;
}

function notesOf(schema: Json): string[] {
  const notes: string[] = [];
  if (typeof schema.format === "string") notes.push(`format ${schema.format}`);
  if (typeof schema.pattern === "string") {
    notes.push(`matches ${schema.pattern}`);
  }
  if (typeof schema.minLength === "number" && schema.minLength > 0) {
    notes.push(`at least ${plural(schema.minLength, "character")}`);
  }
  if (typeof schema.maxLength === "number") {
    notes.push(`at most ${plural(schema.maxLength, "character")}`);
  }
  if (typeof schema.minItems === "number" && schema.minItems > 0) {
    notes.push(`at least ${plural(schema.minItems, "item")}`);
  }
  if (schema.uniqueItems === true) notes.push("no repeats");
  if ("default" in schema) notes.push(`default ${literal(schema.default)}`);
  const objectLike = isObject(schema.properties) ||
    schema.type === "object";
  if (objectLike && schema.additionalProperties === false) {
    notes.push("no other fields");
  }
  return notes;
}

/** The fields under an object schema, or under an array's object items. */
function childrenOf(schema: Json, depth: number): OutlineNode[] {
  if (depth >= MAX_DEPTH) return [];
  const target = schema.type === "array" && isObject(schema.items)
    ? schema.items
    : schema;
  const properties = target.properties;
  if (!isObject(properties)) return [];
  const required = new Set(
    Array.isArray(target.required) ? target.required.map(String) : [],
  );
  return Object.entries(properties).map(([name, raw]) => {
    const property = isObject(raw) ? raw : {};
    const node: OutlineNode = {
      name,
      type: raw === true ? "any" : raw === false ? "never" : typeOf(property),
      required: required.has(name),
      notes: notesOf(property),
      children: childrenOf(property, depth + 1),
    };
    if (typeof property.description === "string") {
      node.description = property.description;
    }
    return node;
  });
}

export function schemaOutline(schema: unknown): SchemaOutline {
  const root = isObject(schema) ? schema : {};
  const fields = childrenOf(root, 0);
  const notes = notesOf(root);
  const outline: SchemaOutline = {
    summary: [typeOf(root), ...notes].join(", "),
    fields,
  };
  if (typeof root.description === "string") {
    outline.description = root.description;
  }
  return outline;
}

/** One line for a schema's row: "object · 3 fields". */
export function schemaSummary(schema: unknown): string {
  const outline = schemaOutline(schema);
  const n = outline.fields.length;
  const type = outline.summary.split(",")[0];
  return n === 0 ? type : `${type} · ${n} field${n === 1 ? "" : "s"}`;
}
