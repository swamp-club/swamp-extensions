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

import { parse as parseCel } from "npm:@marcbachmann/cel-js@7.6.1";
import { type CelNode, isCelNode, mapOf, refOf } from "./cel_refs.ts";
import type { GateSpec } from "./definition_schema.ts";

// ---------------------------------------------------------------------------
// Gates as required clauses, for telling whether two sibling transitions can
// both pass (graph.ts, the propulsion rule).
//
// A literal says what an atom evaluates to: `a.v < 2` is true, `"x" in
// evidence` is false. A clause is an `||` of literals, at least one of which
// holds whenever the gate passes; a gate requires every clause it yields.
// Two transitions are exclusive when one requires a clause every literal of
// which contradicts a single-literal clause the other requires.
//
// The translation must only ever claim what really holds when a gate passes,
// so the check can miss an exclusive pair but never invent one. It rests on
// cel-js semantics, each pinned by gate_clauses_test.ts:
//
// - A cel gate passes only when the expression is exactly true; an error or
//   another value fails it (gates.ts).
// - `a && b` is true only when both are true, and false only when one is
//   false; `a || b` is true only when one is true, and false only when both
//   are false. An error or non-bool on the other side is absorbed or
//   propagated, never turned into the opposite answer.
// - `!e` is true only when e is false, and false only when e is true.
// - `a != b` is `!(a == b)`, errors included, and `==` is symmetric.
// - `a > b` is `b < a`, and `a >= b` is `b <= a`.
// - `a < b` and `b <= a` are never both true (NaN makes both false, so their
//   both being false is not a contradiction).
// - `m["k"]` is `m.k`, and on a product map `has(m.k)` is `"k" in m`.
// - The same subexpression evaluates the same way in every gate: sibling
//   transitions read one run, and CEL here has nothing nondeterministic.
//
// Only `&&`, `||` and `!` are descended; every other boolean subexpression is
// one atom, so a macro's local variables never escape into a shared atom.
// ---------------------------------------------------------------------------

/** What a literal claims about. `key` identifies the atom: equal keys are the
 * same expression in canonical form. */
export type Atom =
  | { kind: "exists" | "expr"; key: string }
  | { kind: "eq" | "lt" | "le"; left: string; right: string; key: string };

/** The atom evaluates, without error, to `value`. */
export interface Literal {
  atom: Atom;
  value: boolean;
}

/** At least one literal holds. Never empty. */
export type Clause = Literal[];

/** The most clauses distributing `||` over `&&` may produce; past it the
 * expression yields no clauses, which only drops requirements. */
const MAX_CLAUSES = 32;

let unmatched = 0;

/**
 * A canonical text for an operand, or null when it holds something with no
 * stable spelling (a bytes or uint literal, an unknown node). Source
 * positions are ignored, literals carry their type, and `m["k"]` reads as
 * `m.k`.
 */
function termKey(node: unknown): string | null {
  if (Array.isArray(node)) {
    const parts = node.map(termKey);
    return parts.some((p) => p === null) ? null : `[${parts.join(",")}]`;
  }
  if (typeof node === "string") return JSON.stringify(node);
  if (!isCelNode(node)) return null;
  if (node.op === "value") return literalKey(node.args);
  if (node.op === "id") {
    return typeof node.args === "string" ? `id:${node.args}` : null;
  }
  if (node.op === "." || node.op === "[]") {
    const [target, key] = node.args as [unknown, unknown];
    const name = node.op === "." && typeof key === "string"
      ? key
      : isCelNode(key) && key.op === "value" && typeof key.args === "string"
      ? key.args
      : null;
    if (name !== null) {
      const t = termKey(target);
      return t === null ? null : `.(${t},${JSON.stringify(name)})`;
    }
  }
  const args = termKey(
    Array.isArray(node.args) || isCelNode(node.args) ||
      typeof node.args === "string"
      ? node.args
      : undefined,
  );
  return args === null ? null : `${node.op}(${args})`;
}

function literalKey(value: unknown): string | null {
  if (value === null) return "null";
  switch (typeof value) {
    case "bigint":
      return `int:${value}`;
    case "number":
      return `double:${value}`;
    case "string":
      return `string:${JSON.stringify(value)}`;
    case "boolean":
      return `bool:${value}`;
    default:
      return null;
  }
}

/** A key no other atom shares, for an operand with no canonical text. */
function uniqueKey(): string {
  return `unmatched#${unmatched++}`;
}

/** The comparison atom `left op right` for op in ==, <, <=. */
function comparison(
  kind: "eq" | "lt" | "le",
  leftNode: unknown,
  rightNode: unknown,
): Atom {
  const l = termKey(leftNode);
  const r = termKey(rightNode);
  if (l === null || r === null) return { kind: "expr", key: uniqueKey() };
  // == is symmetric: one order for both spellings.
  const [left, right] = kind === "eq" && r < l ? [r, l] : [l, r];
  return { kind, left, right, key: `${kind}(${left},${right})` };
}

/** The atom a non-logical boolean expression is. */
function atomOf(node: CelNode): { atom: Atom; negated: boolean } {
  const args = node.args as unknown[];
  switch (node.op) {
    case "==":
      return { atom: comparison("eq", args[0], args[1]), negated: false };
    case "!=":
      return { atom: comparison("eq", args[0], args[1]), negated: true };
    case "<":
      return { atom: comparison("lt", args[0], args[1]), negated: false };
    case ">":
      return { atom: comparison("lt", args[1], args[0]), negated: false };
    case "<=":
      return { atom: comparison("le", args[0], args[1]), negated: false };
    case ">=":
      return { atom: comparison("le", args[1], args[0]), negated: false };
    case "in": {
      const [left, right] = args;
      const map = mapOf(right);
      if (
        map !== null && isCelNode(left) && left.op === "value" &&
        typeof left.args === "string"
      ) {
        return { atom: existsAtom(map, left.args), negated: false };
      }
      break;
    }
    case "call": {
      const [name, callArgs] = args as [unknown, unknown[]];
      if (name === "has" && callArgs.length === 1 && isCelNode(callArgs[0])) {
        const ref = refOf(callArgs[0]);
        if (ref !== null) {
          return { atom: existsAtom(ref.map, ref.name), negated: false };
        }
      }
      break;
    }
  }
  const key = termKey(node);
  return {
    atom: { kind: "expr", key: key === null ? uniqueKey() : `expr(${key})` },
    negated: false,
  };
}

function existsAtom(map: string, name: string): Atom {
  return { kind: "exists", key: `exists(${map},${JSON.stringify(name)})` };
}

/** Every pairing of one clause from each side, or none past the cap. */
function distribute(a: Clause[], b: Clause[]): Clause[] {
  if (a.length === 0 || b.length === 0) return [];
  if (a.length * b.length > MAX_CLAUSES) return [];
  return a.flatMap((x) => b.map((y) => [...x, ...y]));
}

/** The clauses that hold whenever a parsed expression evaluates to `value`. */
export function clausesWhen(node: unknown, value: boolean): Clause[] {
  if (!isCelNode(node)) return [];
  if (node.op === "!_") return clausesWhen(node.args, !value);
  if (node.op === "&&" || node.op === "||") {
    // cel-js 7 nests a chain as binary nodes, but every operand is taken, so
    // an n-ary node never drops a side of an || (which would claim too much).
    if (!Array.isArray(node.args) || node.args.length === 0) return [];
    const sides = node.args.map((arg) => clausesWhen(arg, value));
    // && true and || false need every side; && false and || true need one.
    return (node.op === "&&") === value
      ? sides.flat()
      : sides.reduce(distribute);
  }
  const { atom, negated } = atomOf(node);
  return [[{ atom, value: value !== negated }]];
}

/** The clauses a cel expression requires to pass; none if it does not parse. */
export function celClauses(expr: string): Clause[] {
  try {
    return clausesWhen(parseCel(expr).ast, true);
  } catch {
    return [];
  }
}

/** The clauses a gate requires to pass. evidence-recorded passes only on
 * evidence recorded in this stage and cycle, and the cel evidence map holds
 * that same record (cel_context.ts), so it requires the cel test of exactly
 * that. Other gate types yield none here. */
export function gateClauses(gate: GateSpec): Clause[] {
  switch (gate.type) {
    case "cel":
      return celClauses(gate.config.expr);
    case "evidence-recorded": {
      // Names match NAME_PATTERN (definition_schema.ts), so quoting is safe.
      const x = `evidence[${JSON.stringify(gate.config.name)}]`;
      return celClauses(
        `${JSON.stringify(gate.config.name)} in evidence && ` +
          `${x}.stage == stage.id && ${x}.cycle == stage.cycle`,
      );
    }
    default:
      return [];
  }
}

/** Whether two literals can never both hold. */
export function contradicts(x: Literal, y: Literal): boolean {
  if (x.atom.key === y.atom.key) return x.value !== y.value;
  if (!x.value || !y.value) return false;
  const [a, b] = [x.atom, y.atom];
  if (
    a.kind === "lt" && b.kind === "le" || a.kind === "le" && b.kind === "lt"
  ) {
    return a.left === b.right && a.right === b.left;
  }
  return false;
}

/** Whether some clause of `required` is contradicted, literal by literal, by
 * the single-literal clauses of `other`. */
function refutes(required: Clause[], other: Clause[]): boolean {
  const units = other.filter((c) => c.length === 1).map((c) => c[0]);
  return required.some((clause) =>
    clause.length > 0 &&
    clause.every((literal) => units.some((u) => contradicts(literal, u)))
  );
}

/** Whether two sibling transitions' cel and evidence-recorded gates can never
 * all pass at once. */
export function clausesExclusive(a: GateSpec[], b: GateSpec[]): boolean {
  const ca = a.flatMap(gateClauses);
  const cb = b.flatMap(gateClauses);
  return refutes(ca, cb) || refutes(cb, ca);
}
