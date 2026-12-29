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

import { Validator } from "npm:@cfworker/json-schema@4.1.6";
import type { AnswerCheck } from "./question.ts";

export type JsonSchema = Record<string, unknown>;

const MAX_PROBLEMS = 10;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** what is wrong with a value, or nothing */
export function problemsOf(schema: JsonSchema, value: unknown): string[] {
  const { valid, errors } = new Validator(schema, "2020-12", false)
    .validate(value);
  if (valid) return [];
  // the innermost name the problem; those around them only say "does not match"
  const inner = errors.filter(({ error }) =>
    !/does not match|do not match/.test(error)
  );
  return (inner.length > 0 ? inner : errors).slice(0, MAX_PROBLEMS)
    .map(({ instanceLocation, error }) => `${instanceLocation}: ${error}`);
}

/** a method's arguments as the model is shown them, and what makes that useless */
export function shownArguments(
  schema: JsonSchema,
  fixed: Record<string, unknown>,
  expose?: readonly string[],
): { readonly schema: JsonSchema; readonly problems: string[] } {
  const all = isRecord(schema.properties) ? schema.properties : {};
  const required = (Array.isArray(schema.required) ? schema.required : [])
    .filter((name): name is string => typeof name === "string");
  const isFixed = (name: string) => Object.hasOwn(fixed, name);
  const shown = Object.keys(all).filter((name) =>
    !isFixed(name) && (expose === undefined || expose.includes(name))
  );
  const { $schema: _, required: __, ...rest } = schema;
  return {
    schema: {
      ...rest,
      type: "object",
      properties: Object.fromEntries(shown.map((name) => [name, all[name]])),
      required: required.filter((name) => shown.includes(name)),
      additionalProperties: false,
    },
    problems: [
      ...(expose ?? []).flatMap((name) =>
        !Object.hasOwn(all, name)
          ? [`it exposes ${name}, which the method does not take`]
          : isFixed(name)
          ? [`it both exposes and fixes ${name}`]
          : []
      ),
      ...required.flatMap((name) =>
        isFixed(name) || shown.includes(name)
          ? []
          : [`the method needs ${name}, which it neither exposes nor fixes`]
      ),
    ],
  };
}

export function answerCheck(schema: JsonSchema): AnswerCheck {
  return (text) => {
    // models often put JSON in a code block
    const json = /^```(?:json)?\s*\n([\s\S]*?)\n?```$/.exec(text)?.[1] ?? text;
    let output: unknown;
    try {
      output = JSON.parse(json);
    } catch {
      return { ok: false, problem: "It is not JSON." };
    }
    const problems = problemsOf(schema, output);
    return problems.length === 0
      ? { ok: true, output }
      : { ok: false, problem: problems.join("\n") };
  };
}
