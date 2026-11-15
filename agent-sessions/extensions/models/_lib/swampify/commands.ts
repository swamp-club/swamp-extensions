/**
 * Command lines as compare reads them: which swamp commands a call ran, and
 * the inputs it passed. Quoted text is never a command.
 *
 * @module
 */

import type { SwampifyTarget } from "./swamp_runs.ts";

/** A swamp run a call made: what it ran and, for a behavior, which method. */
export interface SwampRunCall {
  readonly kind: "behavior" | "workflow";
  readonly name: string;
  readonly method?: string;
}

/**
 * A command line's segments (split on `;`, `|`, `||`, `&&` and newlines) as
 * tokens, with quotes honoured: a separator or space inside quotes is part of
 * its token, and the quotes themselves are dropped.
 */
function shellSegments(text: string): string[][] {
  const segments: string[][] = [];
  let tokens: string[] = [];
  let current = "";
  let started = false;
  let quote: string | undefined;
  const endToken = () => {
    if (started) tokens.push(current);
    current = "";
    started = false;
  };
  const endSegment = () => {
    endToken();
    if (tokens.length > 0) segments.push(tokens);
    tokens = [];
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote !== undefined) {
      if (ch === quote) quote = undefined;
      else current += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      started = true;
    } else if (ch === "\n" || ch === ";") {
      endSegment();
    } else if (ch === "|" || (ch === "&" && text[i + 1] === "&")) {
      if (text[i + 1] === ch) i++;
      endSegment();
    } else if (/\s/.test(ch)) {
      endToken();
    } else {
      current += ch;
      started = true;
    }
  }
  endSegment();
  return segments;
}

function isSwamp(token: string): boolean {
  return token === "swamp" || token.endsWith("/swamp") ||
    token.endsWith("\\swamp.exe") || token === "swamp.exe";
}

const ENV_ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/;

/**
 * Where a segment's command word is swamp: its first token, after any
 * `NAME=value` assignments and an `env` prefix with its flags. Quoted text
 * (an echo, a commit message) mentioning swamp is never a run, separators
 * inside it included.
 */
function swampCommandAt(tokens: readonly string[]): number {
  let i = 0;
  while (i < tokens.length && ENV_ASSIGNMENT.test(tokens[i])) i++;
  if (tokens[i] === "env") {
    i++;
    while (
      i < tokens.length &&
      (tokens[i].startsWith("-") || ENV_ASSIGNMENT.test(tokens[i]))
    ) {
      // -u takes a name
      if (tokens[i] === "-u") i++;
      i++;
    }
  }
  return i < tokens.length && isSwamp(tokens[i]) ? i : -1;
}

/** Flags of swamp's own that take a value, so the value is not a subcommand. */
const VALUE_FLAGS = new Set(["--repo-dir", "--log-level"]);

/**
 * Each swamp command a command line runs, as its words after `swamp`, with
 * swamp's own flags (and their values) left out.
 */
export function swampCommandWords(text: string): string[][] {
  const out: string[][] = [];
  for (const tokens of shellSegments(text)) {
    const at = swampCommandAt(tokens);
    if (at === -1) continue;
    const words: string[] = [];
    for (let i = at + 1; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.startsWith("-")) {
        if (VALUE_FLAGS.has(t)) i++;
        continue;
      }
      words.push(t);
    }
    out.push(words);
  }
  return out;
}

/**
 * The swamp runs a command line makes: `swamp behavior run <name> <method>`,
 * its `swamp model` aliases (`model run`, `model method run`, `behavior
 * method run`), and `swamp workflow run <name>`.
 */
export function swampRunCalls(text: string): SwampRunCall[] {
  const out: SwampRunCall[] = [];
  for (const words of swampCommandWords(text)) {
    const [group, a, b, c, d] = words;
    if (group === "workflow" && a === "run" && b) {
      out.push({ kind: "workflow", name: b });
    } else if (group === "behavior" || group === "model") {
      if (a === "run" && b) {
        out.push({ kind: "behavior", name: b, ...(c ? { method: c } : {}) });
      } else if (a === "method" && b === "run" && c) {
        out.push({ kind: "behavior", name: c, ...(d ? { method: d } : {}) });
      } else if (a && b === "method" && c === "run") {
        // the name-first form: swamp model <name> method run <method>
        out.push({ kind: "behavior", name: a, ...(d ? { method: d } : {}) });
      }
    }
  }
  return out;
}

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Whether a command line passes `key=value` as an input. */
export function passesInput(text: string, key: string, value: string): boolean {
  return new RegExp(
    `(?:^|[\\s'"=])${escape(key)}=['"]?${escape(value)}['"]?(?=[\\s'"]|$)`,
  ).test(text);
}

/** Whether a command line passes `key=` inline with any value. */
export function passesAnyInput(text: string, key: string): boolean {
  return new RegExp(`(?:^|[\\s'"=])${escape(key)}=`).test(text);
}

export function runsMethod(
  text: string,
  behavior: string,
  method: string,
): boolean {
  return swampRunCalls(text).some((r) =>
    r.kind === "behavior" && r.name === behavior && r.method === method
  );
}

/** Whether a command line runs the built target. */
export function runsTarget(text: string, target: SwampifyTarget): boolean {
  return swampRunCalls(text).some((r) =>
    r.kind === target.kind && r.name === target.name
  );
}
