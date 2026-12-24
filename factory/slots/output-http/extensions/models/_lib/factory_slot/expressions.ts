// Generated from factory/_shared/slot_lib/ - do not edit this copy.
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

import type { CelContext, CelProgram } from "../factory/context.ts";
import { RuleSet } from "../factory/rules.ts";

/** An expression, and the variables it may read. */
export interface Expression {
  readonly cel: string;
  readonly variables: readonly string[];
}

/**
 * What an expression gave, as JSON can hold it. CEL's whole numbers are
 * BigInts, which JSON refuses.
 */
function plain(value: unknown): unknown {
  if (typeof value === "bigint") {
    const number = Number(value);
    if (!Number.isSafeInteger(number)) throw new Error("a number is too large");
    return number;
  }
  if (Array.isArray(value)) return value.map(plain);
  if (value === null || typeof value !== "object") return value;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype) {
    throw new Error("it gives something that is not plain data");
  }
  return Object.fromEntries(
    Object.entries(value).map(([key, inner]) => [key, plain(inner)]),
  );
}

/** Expressions that give any value, where a ledger's rules give yes or no. */
export class Expressions {
  private constructor(
    private readonly programs: ReadonlyMap<string, CelProgram>,
  ) {}

  /** Refuses what does not parse or reads a variable it may not. */
  static compile(
    context: CelContext,
    expressions: Readonly<Record<string, Expression>>,
  ): Expressions {
    const all = Object.entries(expressions);
    RuleSet.compile(
      context,
      Object.fromEntries(
        all.map((
          [name, { variables }],
        ) => [name, { variables, failsAs: false }]),
      ),
      Object.fromEntries(all.map(([name, { cel }]) => [name, cel])),
    );
    return new Expressions(
      new Map(
        all.map(([name, { cel }]) => [
          name,
          context.createCelEnvironment().parse(cel),
        ]),
      ),
    );
  }

  /**
   * The value of an expression. Throws, naming it, when there is none. What
   * CEL says of it is left out, since that can quote the sender's text.
   */
  value(name: string, variables: Record<string, unknown>): unknown {
    try {
      return plain(this.programs.get(name)!(variables));
    } catch {
      throw new Error(`"${name}" gives no value for it`);
    }
  }
}
