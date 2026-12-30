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
import type { ToolCallMade } from "./question.ts";
import { cutTo } from "./sent.ts";
import type { CelEnvironment } from "./tools.ts";

const MAX_EXPRESSION = 1000;
const MAX_LOOPS = 2;
const MAX_CHARS = 100_000;
const MAX_WORK = 10_000_000;
const MAX_SHOWN = 200;
const MAX_CHECK_MS = 500;
const MAX_CHECKS_MS = 2000;
/** the longest text, and the longest list, that a step may make */
const MAX_TEXT = 1_000_000;
const MAX_ENTRIES = 100_000;
/** all that the steps of one check may make, in bytes */
const MAX_MADE = 50_000_000;

/** what a case's expressions can use, by these names */
export interface CheckValues {
  readonly answer: string;
  readonly output: unknown;
  /** the tools called, in order */
  readonly tools: readonly string[];
  readonly toolCalls: readonly (ToolCallMade & { readonly mocked: boolean })[];
  readonly modelCalls: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly costUsd: number;
  readonly seconds: number;
}

export interface Checked {
  readonly expression: string;
  readonly passed: boolean;
  /** why it did not pass */
  readonly result?: string;
}

// what CEL allows between two words: space, and comments up to the line's end
const GAP = String.raw`(?:\s|//[^\r\n]*[\r\n])*`;
// a pattern can take forever, and the others can multiply a text's size
const REFUSED = new RegExp(
  String.raw`\b(matches|json|hex|join|base64)${GAP}\(`,
);
const SPLIT = new RegExp(String.raw`\bsplit${GAP}\(`);
const LOOPS = new RegExp(
  String.raw`\.${GAP}(?:all|exists|exists_one|map|filter|bind)${GAP}\(`,
  "g",
);

/** `bind` counts too: it can double its value each time it is used */
const loopsIn = (expression: string) => expression.match(LOOPS)?.length ?? 0;

/**
 * What is wrong with an expression, before any case runs
 */
export function expressionProblem(
  expression: string,
  cel: () => CelEnvironment,
): string | undefined {
  if (expression.length > MAX_EXPRESSION) {
    return `is longer than ${MAX_EXPRESSION} characters`;
  }
  const refused = REFUSED.exec(expression)?.[1];
  if (refused !== undefined) {
    return `uses ${refused}, which checks can't${
      refused === "matches" ? ". Use contains, startsWith or endsWith" : ""
    }`;
  }
  if (loopsIn(expression) > MAX_LOOPS) {
    return `has more than ${MAX_LOOPS} of all, exists, exists_one, map, filter and bind`;
  }
  try {
    cel().parse(expression);
  } catch {
    return "is not a CEL expression";
  }
  return undefined;
}

/** how many values there are in something, and how many characters */
function sizeOf(value: unknown): { values: number; chars: number } {
  const size = { values: 0, chars: 0 };
  // not by recursion: a model can nest lists deeper than that goes
  const left = [value];
  while (left.length > 0) {
    const next = left.pop();
    size.values++;
    if (typeof next === "string") size.chars += next.length;
    else if (Array.isArray(next)) {
      for (const one of next) left.push(one);
    } else if (typeof next === "object" && next !== null) {
      for (const [name, one] of Object.entries(next)) {
        size.chars += name.length;
        left.push(one);
      }
    }
  }
  return size;
}

/** steps that only hand on a value there already is */
const HAND_ON = new Set(["id", "value", ".", ".?", "[]", "[?]", "?:"]);

/** about how many bytes a value takes, without what is in its entries */
function weightOf(value: unknown): number {
  if (typeof value === "string") {
    return value.length > MAX_TEXT ? Infinity : 32 + value.length * 2;
  }
  if (value instanceof Uint8Array) {
    return value.length > MAX_TEXT ? Infinity : 32 + value.length;
  }
  if (typeof value !== "object" || value === null) return 0;
  const entries = Array.isArray(value)
    ? value.length
    : value instanceof Map || value instanceof Set
    ? value.size
    : Object.keys(value).length;
  return entries > MAX_ENTRIES ? Infinity : 32 + entries * 16;
}

/** Stops an expression that goes on too long, or that makes too much */
class Guard {
  stopped: "time" | "size" | undefined;
  readonly #late: () => boolean;
  #left: number;

  constructor(late: () => boolean, most = MAX_MADE) {
    this.#late = late;
    this.#left = most;
  }

  /** asked before each step, as `exists` goes on after an error */
  before(): void {
    if (this.stopped === undefined && this.#late()) this.stopped = "time";
    if (this.stopped !== undefined) throw new Error("stopped");
  }

  after(op: unknown, value: unknown): void {
    if (HAND_ON.has(op as string)) return;
    this.#left -= weightOf(value);
    if (this.#left >= 0) return;
    this.stopped ??= "size";
    throw new Error("stopped");
  }
}

interface Step {
  readonly op?: unknown;
  args?: unknown;
  evaluate(...given: unknown[]): unknown;
}

/**
 * Has a guard look at every step of a parsed expression. Nothing can safely
 * stop an expression from outside: a Worker's `terminate` leaves it running,
 * and the time limit of Node's `vm` can end the whole process
 */
function watch(root: Step, guard: Guard): void {
  const kind = Object.getPrototypeOf(root);
  const left: unknown[] = [root];
  const seen = new Set<unknown>();
  while (left.length > 0) {
    const next = left.pop();
    if (Array.isArray(next)) {
      left.push(...next);
      continue;
    }
    if (
      typeof next !== "object" || next === null || seen.has(next) ||
      Object.getPrototypeOf(next) !== kind
    ) continue;
    seen.add(next);
    const step = next as Step;
    let evaluate = step.evaluate;
    const watched = (...given: unknown[]) => {
      guard.before();
      const value = evaluate.apply(step, given);
      guard.after(step.op, value);
      return value;
    };
    Object.defineProperty(step, "evaluate", {
      get: () => watched,
      // a step picks its way of working when it first runs
      set: (picked: Step["evaluate"]) => void (evaluate = picked),
    });
    left.push(step.args);
  }
}

function run(
  cel: CelEnvironment,
  expression: string,
  values: Record<string, unknown>,
  guard: Guard,
): unknown {
  const parsed = cel.parse(expression) as
    & ((values: Record<string, unknown>) => unknown)
    & { readonly ast: Step };
  watch(parsed.ast, guard);
  return parsed(values);
}

const EACH = "items.all(x, x.n > 0)";
/** a loop in every place where an expression can have one */
const LOOPS_ANYWHERE = [
  EACH,
  "items.exists(x, x.n < 0)",
  "items.exists_one(x, x.n < 0)",
  "items.map(x, x.n + 1.0)",
  "items.map(x, x.n > 0, x.n)",
  "items.filter(x, x.n > 0)",
  "[1].all(y, items.all(x, x.n > 0))",
  "cel.bind(a, items.map(x, x.n + 1.0), a)",
  "cel.bind(a, 1.0, items.map(x, x.n + a))",
  `!${EACH}`,
  "-items.filter(x, x.n > 0).size()",
  `${EACH} && true`,
  `false || ${EACH}`,
  `${EACH} ? 1 : 2`,
  `true ? ${EACH} : false`,
  `false ? true : ${EACH}`,
  `${EACH} == true`,
  `true in [${EACH}]`,
  `{"a": ${EACH}}`,
  `{"a": ${EACH}}.a`,
  `{"a": ${EACH}}.?a`,
  `{"a": 1}[${EACH} ? "a" : "b"]`,
  `[1][?${EACH} ? 0 : 1]`,
  `string(${EACH})`,
  `"a".contains(string(${EACH}))`,
];
/** every way for a step to make something */
const MAKES = [
  "string(x.n)",
  'x.text + "b"',
  "x.text.lowerAscii()",
  'x.text.split("")',
  "bytes(x.text)",
  "[x.n]",
  "[x.n] + [x.n]",
  '{"a": x.n}',
  "items.map(y, y.n)",
  "items.filter(y, y.n > 0)",
];

/**
 * Whether a guard really stops expressions on this version of swamp, as how
 * they run is its library's own business. The items count for themselves how
 * often they are read, so work that goes on out of the guard's sight shows
 */
function guardWorks(cel: CelEnvironment): boolean {
  const SIZE = 20;
  let reads = 0;
  const items = Array.from({ length: SIZE }, () => ({
    text: "a",
    get n() {
      reads++;
      return 1;
    },
  }));
  /** what came of it, after how many steps, and what was read once stopped */
  const tried = (expression: string, steps: number, most?: number) => {
    reads = 0;
    let taken = 0;
    let atStop: number | undefined;
    const guard = new Guard(() => {
      if (++taken <= steps) return false;
      atStop ??= reads;
      return true;
    }, most);
    let ended = false;
    try {
      run(cel, expression, { items }, guard);
      ended = true;
    } catch {
      // the guard says why, and `ended` that something did
    }
    const { stopped } = guard;
    return { ended, stopped, taken, reads, late: reads - (atStop ?? reads) };
  };
  return LOOPS_ANYWHERE.every((expression) => {
    const whole = tried(expression, Infinity);
    const cut = tried(expression, SIZE);
    // each item takes three steps at least: `x`, its `n`, and what uses that
    return whole.ended && whole.reads >= SIZE && whole.taken >= SIZE * 3 &&
      !cut.ended && cut.stopped === "time" && cut.late === 0;
  }) && MAKES.every((made) => {
    const expression = `items.map(x, ${made})`;
    // no room for as many as there are, but for the list that they go in
    const cut = tried(`${expression}.size()`, Infinity, SIZE * 32 - 1);
    return tried(expression, Infinity).ended && !cut.ended &&
      cut.stopped === "size";
  });
}

/** what the checks of one eval may take together; serve does nothing else meanwhile */
export class CheckTime {
  #left = MAX_CHECKS_MS;
  #works: boolean | undefined;

  get spent(): boolean {
    return this.#left <= 0;
  }

  /** once for each eval, before its first check */
  works(cel: () => CelEnvironment): boolean {
    if (this.#works === undefined) {
      try {
        this.#works = guardWorks(cel());
      } catch {
        this.#works = false;
      }
    }
    return this.#works;
  }

  /** what `evaluate` was stopped for, if it was */
  limits(evaluate: (guard: Guard) => void): Guard["stopped"] {
    const began = performance.now();
    const end = began + Math.min(this.#left, MAX_CHECK_MS);
    const guard = new Guard(() => performance.now() > end);
    try {
      evaluate(guard);
    } finally {
      this.#left -= performance.now() - began;
    }
    return guard.stopped;
  }
}

const TOO_LARGE = "The answer is too large for this check";

export function check(
  expressions: readonly string[],
  given: CheckValues,
  cel: () => CelEnvironment,
  time: CheckTime,
): Checked[] {
  const size = sizeOf(given);
  return expressions.map((expression) => {
    const failed = (result: string) => ({ expression, passed: false, result });
    // splitting can make a value of each character, and a list can be typed in
    const values = size.values + expression.length / 2 +
      (SPLIT.test(expression) ? size.chars : 0);
    // how often it goes around, and what each part of it may do every time
    const work = values ** loopsIn(expression) *
      (1 + size.chars / 1000 + values / 100) * (1 + expression.length / 50);
    // most of what is too large need not even start
    if (size.chars > MAX_CHARS || work > MAX_WORK) return failed(TOO_LARGE);
    if (!time.works(cel)) {
      return failed(
        "It can't be run, as this version of swamp runs checks in another way",
      );
    }
    if (time.spent) {
      return failed("The checks before it took all the time there is for them");
    }
    let result: unknown;
    let problem: string | undefined;
    const stopped = time.limits((guard) => {
      try {
        result = run(cel(), expression, { ...given }, guard);
      } catch (error) {
        // the first line says what is wrong; the rest points into the expression
        [problem] = (error instanceof Error ? error.message : String(error))
          .split("\n");
      }
    });
    if (stopped === "size") return failed(TOO_LARGE);
    if (stopped === "time") return failed("It took too long");
    if (problem !== undefined) {
      return failed(cutTo(`It could not be worked out: ${problem}`, MAX_SHOWN));
    }
    return result === true
      ? { expression, passed: true }
      : failed(cutTo(`It was ${brief(result)}`, MAX_SHOWN));
  });
}

/** any result of an expression as JSON, and no more of it than is shown */
function brief(result: unknown): string {
  let text = "";
  const full = () => text.length > MAX_SHOWN;
  const each = (parts: Iterable<unknown>, write: (part: unknown) => void) => {
    let first = true;
    for (const part of parts) {
      if (full()) return;
      if (!first) text += ",";
      first = false;
      write(part);
    }
  };
  const write = (value: unknown): void => {
    if (typeof value === "string") {
      text += JSON.stringify(value.slice(0, MAX_SHOWN));
    } else if (typeof value === "number" || typeof value === "bigint") {
      text += String(value);
    } else if (value instanceof Date) text += JSON.stringify(value);
    else if (Array.isArray(value) || value instanceof Set) {
      text += "[";
      each(value, write);
      text += "]";
    } else if (
      value instanceof Map ||
      Object.getPrototypeOf(value ?? 0) === Object.prototype
    ) {
      text += "{";
      const entries = value instanceof Map
        ? value
        : Object.entries(value as Record<string, unknown>);
      each(entries, (entry) => {
        const [name, one] = entry as [unknown, unknown];
        text += `${JSON.stringify(String(name).slice(0, MAX_SHOWN))}:`;
        write(one);
      });
      text += "}";
    } else {text += typeof value === "object" && value
        ? "an object"
        : String(value);}
  };
  write(result);
  return text;
}
