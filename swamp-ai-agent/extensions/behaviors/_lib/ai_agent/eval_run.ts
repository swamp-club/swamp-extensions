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
/** why a case did not run to its end */
export type Stopped = "time" | "cost" | "tool_calls";

export interface RunPlan<C, R> {
  readonly cases: readonly C[];
  /** the most that all may cost, and the most that one may */
  readonly costMicros: number;
  readonly caseMicros: number;
  /** when all must have ended, and how long one may take, by `now` */
  readonly endsAt: number;
  readonly caseMs: number;
  readonly now: () => number;
  /** true once nothing more may start, whatever is left */
  readonly halted: () => Stopped | "cancelled" | undefined;
  /** `late` for one that began after others, with less time than they had */
  run(one: C, late: boolean): Promise<{
    readonly result: R;
    readonly costMicros: number;
  }>;
  skipped(one: C, why: Stopped): R;
}

const AT_ONCE = 10;

/**
 * Runs the cases side by side, and gives a result for each, in their order. One
 * starts only if all it may cost still fits, next to all that those still
 * running may cost, and if there is time for it to end
 */
export async function runCases<C, R>(plan: RunPlan<C, R>): Promise<R[]> {
  const { cases, now, caseMs, caseMicros } = plan;
  const results: R[] = [];
  const running = new Map<number, Promise<void>>();
  let spent = 0;
  let slowest: number | undefined;
  let next = 0;
  let broken: { readonly error: unknown } | undefined;

  const inTheWay = (): Stopped | "cancelled" | undefined => {
    const halted = plan.halted();
    if (halted !== undefined) return halted;
    if (spent + (running.size + 1) * caseMicros > plan.costMicros) {
      return "cost";
    }
    return plan.endsAt - now() < (slowest ?? caseMs / 2) ? "time" : undefined;
  };
  const start = (at: number, late: boolean) => {
    const began = now();
    const ended = plan.run(cases[at], late).then(({ result, costMicros }) => {
      results[at] = result;
      spent += costMicros;
      slowest = Math.max(slowest ?? 0, now() - began);
    }).catch((error) => {
      broken ??= { error };
    }).finally(() => running.delete(at));
    running.set(at, ended);
  };

  let first = true;
  while (next < cases.length && broken === undefined) {
    const why = inTheWay();
    if (why === undefined && running.size < AT_ONCE) {
      start(next++, !first);
      continue;
    }
    first = false;
    // one that ends gives back what it did not use
    if (running.size > 0) {
      await Promise.race(running.values());
      continue;
    }
    if (why === "cancelled" || why === undefined) break;
    for (; next < cases.length; next++) {
      results[next] = plan.skipped(cases[next], why);
    }
  }
  // none may go on after the access that they share is closed
  await Promise.all(running.values());
  if (broken !== undefined) throw broken.error;
  return results;
}
