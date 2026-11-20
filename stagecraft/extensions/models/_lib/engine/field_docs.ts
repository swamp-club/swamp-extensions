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

// The stage fields a factory definition may hold, read from the definition
// schema's field documentation (definition_schema.ts, FieldDoc): what each
// does, whether it is required, its default, its allowed values and the work
// modes that accept it. The studio's field explorer and REFERENCE.md's
// generated field tables both read this, so the two cannot drift. Pure and
// DOM-free.

import type { z } from "npm:zod@4.6.7";
import {
  type FieldDoc,
  type FieldGroup,
  type FieldKind,
  GateSchema,
  StageSchema,
  type WorkMode,
} from "./definition_schema.ts";

/** How a field's value is shaped, from its zod type. */
export type FieldShape =
  | "text"
  | "number"
  | "boolean"
  | "choice"
  | "list"
  | "map"
  | "object"
  | "value";

export interface FieldInfo {
  name: string;
  /** Dotted from the stage, with [] for a list's items: work.context.inject,
   * transitions[].gates[].config.minApprovals. */
  path: string;
  description: string;
  required: boolean;
  default?: string | number | boolean;
  defaultText?: string;
  group?: FieldGroup;
  kind?: FieldKind;
  modes?: readonly WorkMode[];
  requiredInModes: boolean;
  shape: FieldShape;
  /** The values a choice, or a list of choices, allows. */
  values?: readonly (string | number | boolean)[];
  /** An object's fields, or the fields of a list's object items. */
  fields?: FieldInfo[];
  /** A union's object variants (tracker entry triggers, gates), by tag. */
  variants?: VariantInfo[];
}

export interface VariantInfo {
  /** The variant's tag: a gate's type, or a trigger's literal or key. */
  tag: string;
  description?: string;
  fields: FieldInfo[];
}

// zod 4 keeps a schema's definition on _zod.def; these are the parts read
// here. A kind not handled below throws, so a new wrapper fails the tests
// rather than dropping a field.
interface Def {
  type: string;
  innerType?: z.ZodType;
  in?: z.ZodType;
  out?: z.ZodType;
  shape?: Record<string, z.ZodType>;
  element?: z.ZodType;
  valueType?: z.ZodType;
  options?: z.ZodType[];
  discriminator?: string;
  entries?: Record<string, string | number>;
  values?: (string | number | boolean)[];
}

const defOf = (schema: z.ZodType): Def =>
  (schema as unknown as { _zod: { def: Def } })._zod.def;

/** The schema's own field documentation, looking through optional
 * wrappers it was attached outside or inside of. */
function docOf(schema: z.ZodType): FieldDoc | undefined {
  let at: z.ZodType | undefined = schema;
  while (at !== undefined) {
    const meta = at.meta() as Partial<FieldDoc> | undefined;
    if (meta?.description !== undefined) return meta as FieldDoc;
    const def = defOf(at);
    at = def.type === "optional" ? def.innerType : undefined;
  }
  return undefined;
}

/** The schema under optional wrappers and pipes: what the value is. */
function core(schema: z.ZodType): z.ZodType {
  let at = schema;
  for (;;) {
    const def = defOf(at);
    if (def.type === "optional") at = def.innerType!;
    else if (def.type === "pipe") at = def.out!;
    else return at;
  }
}

function literalValues(schema: z.ZodType): (string | number | boolean)[] {
  const def = defOf(core(schema));
  if (def.type === "enum") return Object.values(def.entries ?? {});
  if (def.type === "literal") return def.values ?? [];
  return [];
}

function shapeOf(schema: z.ZodType): FieldShape {
  const def = defOf(core(schema));
  switch (def.type) {
    case "string":
      return "text";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    case "enum":
    case "literal":
      return "choice";
    case "array":
      return "list";
    case "record":
      return "map";
    case "object":
      return "object";
    case "union":
    case "unknown":
      return "value";
    default:
      throw new Error(`field_docs: unhandled zod type '${def.type}'`);
  }
}

function variantsOf(
  union: z.ZodType,
  path: string,
): { values: (string | number | boolean)[]; variants: VariantInfo[] } {
  const def = defOf(union);
  const values: (string | number | boolean)[] = [];
  const variants: VariantInfo[] = [];
  for (const option of def.options ?? []) {
    const od = defOf(core(option));
    if (od.type === "literal") {
      values.push(...(od.values ?? []));
      continue;
    }
    if (od.type !== "object") continue;
    const shape = od.shape ?? {};
    const tag = def.discriminator !== undefined
      ? String(literalValues(shape[def.discriminator])[0])
      : Object.keys(shape).join(", ");
    // A tagged variant's fields are told apart in their path:
    // transitions[].gates[cel].config.expr.
    const at = def.discriminator === undefined
      ? path
      : path.endsWith("[]")
      ? `${path.slice(0, -2)}[${tag}]`
      : `${path}[${tag}]`;
    variants.push({
      tag,
      description: (option.meta() as Partial<FieldDoc> | undefined)
        ?.description,
      fields: fieldsOf(option, at),
    });
  }
  return { values, variants };
}

/** One field, read from its schema. */
function fieldInfo(name: string, schema: z.ZodType, at: string): FieldInfo {
  const path = at === "" ? name : `${at}.${name}`;
  const fieldDoc = docOf(schema);
  const def = defOf(core(schema));
  const info: FieldInfo = {
    name,
    path,
    description: fieldDoc?.description ?? "",
    required: !(schema as unknown as { _zod: { optin?: string } })._zod
      .optin,
    requiredInModes: fieldDoc?.requiredInModes === true,
    shape: shapeOf(schema),
  };
  if (fieldDoc?.default !== undefined) info.default = fieldDoc.default;
  if (fieldDoc?.defaultText !== undefined) {
    info.defaultText = fieldDoc.defaultText;
  }
  if (fieldDoc?.group !== undefined) info.group = fieldDoc.group;
  if (fieldDoc?.kind !== undefined) info.kind = fieldDoc.kind;
  if (fieldDoc?.modes !== undefined) info.modes = fieldDoc.modes;
  const values = literalValues(schema);
  if (values.length > 0) info.values = values;
  if (def.type === "object") info.fields = fieldsOf(schema, path);
  if (def.type === "array") {
    const element = core(def.element!);
    const ed = defOf(element);
    const items = `${path}[]`;
    if (ed.type === "object") info.fields = fieldsOf(element, items);
    if (ed.type === "union") {
      info.variants = variantsOf(element, items).variants;
    }
    const choices = literalValues(element);
    if (choices.length > 0) info.values = choices;
  }
  if (def.type === "union") {
    const { values: literals, variants } = variantsOf(core(schema), path);
    if (literals.length > 0) info.values = literals;
    if (variants.length > 0) info.variants = variants;
  }
  return info;
}

/** The fields of an object schema, in the order the schema declares them. */
export function fieldsOf(schema: z.ZodType, at = ""): FieldInfo[] {
  const def = defOf(core(schema));
  if (def.type !== "object") {
    throw new Error(`field_docs: '${at}' is not an object (${def.type})`);
  }
  return Object.entries(def.shape ?? {}).map(([name, field]) =>
    fieldInfo(name, field, at)
  );
}

/** Every field a stage may hold, nested fields included. */
export const STAGE_FIELDS: FieldInfo[] = fieldsOf(StageSchema);

/** The work block's fields. */
export const WORK_FIELDS: FieldInfo[] = STAGE_FIELDS
  .find((f) => f.name === "work")!.fields!;

/** Each gate type, with its description and fields. */
export const GATE_TYPES: VariantInfo[] = variantsOf(GateSchema, "gates[]")
  .variants;

/** The stage field at a dotted path (work.context.inject). */
export function stageField(path: string): FieldInfo | undefined {
  let fields: FieldInfo[] | undefined = STAGE_FIELDS;
  let found: FieldInfo | undefined;
  for (const name of path.split(".")) {
    found = fields?.find((f) => f.name === name);
    fields = found?.fields;
  }
  return found;
}

/** Whether a work mode accepts the field. */
export const appliesTo = (field: FieldInfo, mode: WorkMode): boolean =>
  field.modes === undefined || field.modes.includes(mode);

/** Every field reachable from a stage, depth first, gate variants and
 * trigger variants included: for the tests that every one is documented. */
export function allStageFields(): FieldInfo[] {
  const out: FieldInfo[] = [];
  const walk = (fields: FieldInfo[]) => {
    for (const f of fields) {
      out.push(f);
      if (f.fields !== undefined) walk(f.fields);
      for (const v of f.variants ?? []) walk(v.fields);
    }
  };
  walk(STAGE_FIELDS);
  return out;
}

/** A field's default, written for people: the literal, or its words. */
export function defaultLabel(field: FieldInfo): string | undefined {
  if (field.default !== undefined) return String(field.default);
  return field.defaultText;
}
