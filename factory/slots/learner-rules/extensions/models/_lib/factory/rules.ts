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

import type { CelContext, CelProgram } from "./context.ts";
import { FactoryError } from "./errors.ts";

/** A rule a ledger accepts from a team. */
export interface RuleSpec {
  /** The variables the ledger documents for this rule. */
  readonly variables: readonly string[];
  /**
   * What the rule counts as when it throws or gives something other than true
   * or false: true for a rule that blocks, false for a rule that allows.
   */
  readonly failsAs: boolean;
}

export interface RuleOutcome {
  readonly value: boolean;
  /** Why the rule could not be evaluated, when `value` is its `failsAs`. */
  readonly failure?: string;
}

/** The names CEL itself provides: the types and the optional library. */
const CEL_NAMES = new Set([
  "bool",
  "bytes",
  "double",
  "int",
  "list",
  "map",
  "null_type",
  "optional",
  "string",
  "type",
  "uint",
]);

/** Macros whose leading arguments name loop variables. */
const LOOP_MACROS = new Set(["all", "exists", "exists_one", "filter", "map"]);

const PLAIN_OPS = new Set([
  "!=",
  "!_",
  "%",
  "&&",
  "*",
  "+",
  "-",
  "-_",
  "/",
  "<",
  "<=",
  "==",
  ">",
  ">=",
  "?:",
  "[?]",
  "[]",
  "in",
  "list",
  "||",
]);

interface Node {
  op: string;
  args: unknown;
}

function isNode(value: unknown): value is Node {
  return typeof value === "object" && value !== null &&
    typeof (value as Node).op === "string" && "args" in value;
}

function asNode(value: unknown): Node {
  if (!isNode(value)) throw new Error("has a part this version cannot check");
  return value;
}

function asList(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [value];
}

/**
 * The variables an expression reads, leaving out the ones it binds itself.
 * Throws on a kind of node it does not know, so a CEL feature added later is
 * refused until this walk covers it.
 */
function freeVariables(root: unknown): Set<string> {
  const free = new Set<string>();

  function visit(value: unknown, bound: ReadonlySet<string>): void {
    const node = asNode(value);
    const args = asList(node.args);
    if (node.op === "value") return;
    if (node.op === "id") {
      const name = String(node.args);
      if (!bound.has(name) && !CEL_NAMES.has(name)) free.add(name);
      return;
    }
    if (node.op === "." || node.op === ".?") {
      visit(args[0], bound);
      return;
    }
    if (node.op === "map") {
      for (const entry of args) {
        for (const part of asList(entry)) visit(part, bound);
      }
      return;
    }
    if (node.op === "call") {
      for (const arg of asList(args[1])) visit(arg, bound);
      return;
    }
    if (node.op === "rcall") {
      visitMethod(String(args[0]), args[1], asList(args[2]), bound);
      return;
    }
    if (!PLAIN_OPS.has(node.op)) {
      throw new Error(`uses "${node.op}", which rules do not support`);
    }
    for (const arg of args) visit(arg, bound);
  }

  function visitMethod(
    name: string,
    receiver: unknown,
    args: unknown[],
    bound: ReadonlySet<string>,
  ): void {
    const target = asNode(receiver);
    if (name === "bind" && target.op === "id" && target.args === "cel") {
      visit(args[1], bound);
      visit(args[2], new Set([...bound, String(asNode(args[0]).args)]));
      return;
    }
    visit(receiver, bound);
    if (!LOOP_MACROS.has(name)) {
      for (const arg of args) visit(arg, bound);
      return;
    }
    const variable = asNode(args[0]);
    if (variable.op !== "id") {
      throw new Error(`gives ${name} no loop variable`);
    }
    const inner = new Set([...bound, String(variable.args)]);
    for (const arg of args.slice(1)) visit(arg, inner);
  }

  visit(root, new Set());
  return free;
}

function messageOf(error: unknown): string {
  const text = error instanceof Error ? error.message : String(error);
  return text.split("\n")[0];
}

/** A team's rules, parsed and checked, ready to evaluate many times. */
export class RuleSet {
  readonly #specs: Readonly<Record<string, RuleSpec>>;
  readonly #programs: ReadonlyMap<string, CelProgram>;

  private constructor(
    specs: Readonly<Record<string, RuleSpec>>,
    programs: ReadonlyMap<string, CelProgram>,
  ) {
    this.#specs = specs;
    this.#programs = programs;
  }

  /**
   * Compiles the rules a team set. Refuses a rule the ledger does not have,
   * one that does not parse, and one that reads a variable the ledger does not
   * document. Call it at the start of every method as well as from a check: a
   * run can skip its checks.
   */
  static compile(
    context: CelContext,
    specs: Readonly<Record<string, RuleSpec>>,
    expressions: Readonly<Record<string, string | undefined>>,
  ): RuleSet {
    const programs = new Map<string, CelProgram>();
    for (const [name, expression] of Object.entries(expressions)) {
      if (expression === undefined) continue;
      if (!Object.hasOwn(specs, name)) {
        throw new FactoryError("rule_invalid", `There is no rule "${name}"`);
      }
      try {
        const program = context.createCelEnvironment().parse(expression);
        const allowed = specs[name].variables;
        for (const variable of freeVariables(program.ast)) {
          if (!allowed.includes(variable)) {
            throw new Error(
              `reads "${variable}"; it may read ${allowed.join(", ")}`,
            );
          }
        }
        programs.set(name, program);
      } catch (error) {
        throw new FactoryError(
          "rule_invalid",
          `Rule "${name}" is refused: ${messageOf(error)}`,
        );
      }
    }
    return new RuleSet(specs, programs);
  }

  has(name: string): boolean {
    return this.#programs.has(name);
  }

  /** Evaluates a rule the team set; undefined when it did not set it. */
  evaluate(
    name: string,
    variables: Record<string, unknown>,
  ): RuleOutcome | undefined {
    const program = this.#programs.get(name);
    if (!program) return undefined;
    const { failsAs } = this.#specs[name];
    try {
      const value = program(variables);
      if (typeof value === "boolean") return { value };
      return {
        value: failsAs,
        failure: `Rule "${name}" gave no true or false`,
      };
    } catch (error) {
      return {
        value: failsAs,
        failure: `Rule "${name}" could not be evaluated: ${messageOf(error)}`,
      };
    }
  }
}
