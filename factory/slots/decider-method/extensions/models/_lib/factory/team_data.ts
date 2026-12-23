// Generated from factory/_shared/lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import { FactoryError } from "./errors.ts";

/** A team's JSON Schema for a ledger's `data`, with the team's version of it. */
export const TeamSchemaSchema = z.object({
  version: z.string().min(1),
  schema: z.record(z.string(), z.unknown()),
}).strict();
export type TeamSchema = z.infer<typeof TeamSchemaSchema>;

/** Keywords that describe a schema and check nothing. */
const ANNOTATIONS = ["description", "examples", "title"];

/** The one draft supported: an older one gives some keywords other meanings. */
const DRAFT = "https://json-schema.org/draft/2020-12/schema";

/**
 * The keywords each type supports. zod ignores a keyword it does not know, or
 * one on the wrong type, so anything outside this table is refused by name
 * rather than left unchecked. A test proves each one is enforced.
 */
export const SUPPORTED_KEYWORDS: Readonly<Record<string, readonly string[]>> = {
  object: ["additionalProperties", "properties", "required"],
  array: ["items", "maxItems", "minItems", "uniqueItems"],
  string: ["const", "enum", "format", "maxLength", "minLength", "pattern"],
  number: [
    "const",
    "enum",
    "exclusiveMaximum",
    "exclusiveMinimum",
    "maximum",
    "minimum",
    "multipleOf",
  ],
  integer: [
    "const",
    "enum",
    "exclusiveMaximum",
    "exclusiveMinimum",
    "maximum",
    "minimum",
    "multipleOf",
  ],
  boolean: ["const", "enum"],
  null: [],
};

export const SUPPORTED_FORMATS: readonly string[] = [
  "date",
  "date-time",
  "email",
  "uri",
  "uuid",
];

const COMBINERS = ["allOf", "anyOf"];

/**
 * zod compiles a pattern without Unicode mode, where `\p{L}` and `\u{1F600}`
 * are valid and match something else entirely.
 */
function isRegExp(value: unknown): boolean {
  if (typeof value !== "string" || /\\[pP]|\\u\{/.test(value)) return false;
  try {
    new RegExp(value);
    return true;
  } catch {
    return false;
  }
}

const isNumber = (value: unknown) => Number.isFinite(value);
const isCount = (value: unknown) =>
  Number.isSafeInteger(value) && Number(value) >= 0;
const isPrimitive = (value: unknown) =>
  ["string", "number", "boolean"].includes(typeof value);

/** What a keyword's value must be; zod may ignore a value of another type. */
const VALUES: Readonly<
  Record<string, readonly [(value: unknown) => boolean, string]>
> = {
  const: [isPrimitive, "a string, number or boolean"],
  enum: [
    (v) => Array.isArray(v) && v.length > 0 && v.every(isPrimitive),
    "a list of strings, numbers or booleans",
  ],
  exclusiveMaximum: [isNumber, "a number"],
  exclusiveMinimum: [isNumber, "a number"],
  format: [(v) => typeof v === "string", "a string"],
  maxItems: [isCount, "a whole number"],
  maxLength: [isCount, "a whole number"],
  maximum: [isNumber, "a number"],
  minItems: [isCount, "a whole number"],
  minLength: [isCount, "a whole number"],
  minimum: [isNumber, "a number"],
  multipleOf: [(v) => isNumber(v) && Number(v) > 0, "a number above 0"],
  pattern: [isRegExp, "a regular expression without \\p or \\u{}"],
  uniqueItems: [(v) => typeof v === "boolean", "true or false"],
};

function unsupported(path: string, why: string): FactoryError {
  return new FactoryError(
    "schema_unsupported",
    `The data schema is refused at ${path || "its root"}: ${why}`,
  );
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertSupported(schema: unknown, path: string): void {
  if (!isObject(schema)) throw unsupported(path, "expected a schema object");
  const keywords = Object.keys(schema).filter((k) => !ANNOTATIONS.includes(k));
  const at = (key: string) => path ? `${path}.${key}` : key;

  const combiner = keywords.find((k) => COMBINERS.includes(k));
  if (combiner) {
    if (keywords.length > 1) {
      throw unsupported(path, `"${combiner}" must stand alone`);
    }
    const options = schema[combiner];
    if (!Array.isArray(options) || options.length === 0) {
      throw unsupported(at(combiner), "expected a list of schemas");
    }
    options.forEach((o, i) => assertSupported(o, at(`${combiner}.${i}`)));
    return;
  }

  const type = schema.type;
  if (typeof type !== "string" || !Object.hasOwn(SUPPORTED_KEYWORDS, type)) {
    throw unsupported(
      path,
      `"type" must be one of ${Object.keys(SUPPORTED_KEYWORDS).join(", ")}`,
    );
  }
  for (const keyword of keywords) {
    if (keyword !== "type" && !SUPPORTED_KEYWORDS[type].includes(keyword)) {
      throw unsupported(path, `"${keyword}" is not supported on ${type}`);
    }
    const value = VALUES[keyword];
    if (value && !value[0](schema[keyword])) {
      throw unsupported(path, `"${keyword}" must be ${value[1]}`);
    }
  }
  if (type === "object") assertObjectSupported(schema, path, at);
  if (type === "array") assertSupported(schema.items, at("items"));
  if (
    schema.format !== undefined &&
    !SUPPORTED_FORMATS.includes(String(schema.format))
  ) {
    throw unsupported(
      path,
      `format must be one of ${SUPPORTED_FORMATS.join(", ")}`,
    );
  }
}

function assertObjectSupported(
  schema: Record<string, unknown>,
  path: string,
  at: (key: string) => string,
): void {
  const properties = schema.properties ?? {};
  if (!isObject(properties)) {
    throw unsupported(at("properties"), "expected an object of schemas");
  }
  for (const [name, property] of Object.entries(properties)) {
    assertSupported(property, at(`properties.${name}`));
  }
  const required = schema.required ?? [];
  if (!Array.isArray(required)) {
    throw unsupported(at("required"), "expected a list of property names");
  }
  for (const name of required) {
    if (typeof name !== "string" || !Object.hasOwn(properties, name)) {
      throw unsupported(path, `"${name}" is required but not in properties`);
    }
  }
  const extra = schema.additionalProperties;
  if (extra !== undefined && typeof extra !== "boolean") {
    assertSupported(extra, at("additionalProperties"));
  }
}

/** Checks a ledger's `data` against the schemas a team set. */
export class TeamData {
  readonly #common: Compiled | undefined;
  readonly #byKind: ReadonlyMap<string, Compiled>;

  private constructor(
    common: Compiled | undefined,
    byKind: ReadonlyMap<string, Compiled>,
  ) {
    this.#common = common;
    this.#byKind = byKind;
  }

  /** Compiles `dataSchema`, and `kindSchemas` where a ledger has kinds. */
  static compile(settings: {
    dataSchema?: TeamSchema;
    kindSchemas?: Readonly<Record<string, TeamSchema>>;
  }): TeamData {
    return new TeamData(
      settings.dataSchema && compileSchema(settings.dataSchema),
      new Map(
        Object.entries(settings.kindSchemas ?? {}).map((
          [kind, schema],
        ) => [kind, compileSchema(schema)]),
      ),
    );
  }

  /**
   * Returns the version of the schema the data passed, or undefined when the
   * team set none. A kind's own schema replaces the common one. A refusal
   * names fields and never repeats values, which may be private.
   */
  validate(data: unknown, kind?: string): string | undefined {
    const compiled =
      (kind === undefined ? undefined : this.#byKind.get(kind)) ??
        this.#common;
    if (!compiled) return undefined;
    const result = compiled.schema.safeParse(data ?? {});
    if (result.success) return compiled.version;
    const fields = result.error.issues.map((issue) =>
      `${issue.path.map(String).join(".") || "data"} (${issue.code})`
    );
    throw new FactoryError(
      "data_invalid",
      `data does not match the team's schema ${compiled.version}: ${
        [...new Set(fields)].join(", ")
      }`,
    );
  }
}

interface Compiled {
  readonly version: string;
  readonly schema: z.ZodType;
}

function compileSchema(team: TeamSchema): Compiled {
  const { $schema, ...schema } = team.schema;
  if ($schema !== undefined && $schema !== DRAFT) {
    throw unsupported("", `"$schema" may only be ${DRAFT}`);
  }
  assertSupported(schema, "");
  if (schema.type !== "object") {
    throw unsupported("", "a data schema must have type object");
  }
  try {
    return {
      version: team.version,
      schema: z.fromJSONSchema(
        schema as Parameters<typeof z.fromJSONSchema>[0],
      ),
    };
  } catch (error) {
    throw unsupported("", error instanceof Error ? error.message : "invalid");
  }
}
