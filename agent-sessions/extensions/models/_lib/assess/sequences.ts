/**
 * Call steps and repeated sequences (swamp-club#4621). A call becomes zero
 * or more steps: each shell segment that does something (read-only
 * programs, `cd` and git's read-only subcommands dropped) is `program
 * subcommand`; a skill is `skill <name>`; an MCP tool `mcp <server>.<tool>`;
 * a swamp call `swamp <subcommand>`, its aliases folded to one name
 * (`swamp model` is `swamp behavior`). Reads, searches, file edits, web
 * fetches, subagents, help lookups (a `help` subcommand or a `--help` word)
 * and the harness's own tools make no step: they are the part of a chore
 * that changes from run to run, or only look something up (swamp-club#4990).
 * Steps come from the call's stored text, which is already redacted.
 *
 * @module
 */

import type { AgentSessionToolCall } from "../contract/session_record.ts";
import { SWAMPIFY_LIMITS } from "../contract/swampify.ts";
import {
  baseName,
  GIT_READ_ONLY,
  gitSubcommand,
  READ_ONLY,
} from "../classify/label.ts";
import { program, segments, words } from "../classify/shell.ts";
import type { Cost, MinedTurn } from "./sessions.ts";

/** The shortest and longest sequence mined; the contract allows up to 8 steps. */
export const MIN_SEQUENCE = 2;
export const MAX_SEQUENCE = 5;

// A name safe to store as a step: plain words only.
const PROGRAM_NAME = /^[A-Za-z0-9][\w.+-]{0,63}$/;
const SUBCOMMAND = /^[a-z][a-z0-9-]{0,39}$/;
const SKILL_NAME = /^[\w:.@/-]{1,100}$/;

/** A shell segment's subcommand: its first plain word after any flags. */
function subcommand(segment: string, prog: string): string | undefined {
  if (prog === "git") {
    const sub = gitSubcommand(segment);
    return SUBCOMMAND.test(sub) ? sub : undefined;
  }
  for (const w of words(segment).slice(1)) {
    if (w.startsWith("-")) continue;
    return SUBCOMMAND.test(w) ? w : undefined;
  }
  return undefined;
}

// Programs that only probe or set up the shell: they are never the chore.
const SETUP = new Set([
  "id",
  "whoami",
  "hostname",
  "uname",
  "nproc",
  "command",
  "type",
  "hash",
  "source",
  ".",
  "eval",
  "exec",
  "env",
  "printenv",
  "unset",
  "trap",
  "wait",
  "jobs",
  "ssh-agent",
  "ssh-add",
  "clear",
  "exit",
  "kill",
  "pkill",
]);

// An interpreter given its code inline (-c, -e, a heredoc or stdin): the
// code changes from run to run, as an edit does.
const INTERPRETERS = new Set([
  "python",
  "python3",
  "node",
  "bun",
  "ruby",
  "perl",
  "php",
  "bash",
  "sh",
  "zsh",
]);

function inlineScript(prog: string, segment: string): boolean {
  if (!INTERPRETERS.has(prog)) return false;
  const rest = words(segment).slice(1);
  return rest.length === 0 ||
    rest.some((w) =>
      w === "-" || w.startsWith("<<") || w === "-c" || w === "-e" ||
      w === "-lc" || w === "-ic"
    ) ||
    // Only flags: the code comes on stdin.
    rest.every((w) => w.startsWith("-"));
}

/** swamp subcommands that are another name for one: one chore, one step. */
const SWAMP_ALIASES: Readonly<Record<string, string>> = {
  model: "behavior",
  behaviour: "behavior",
};

/** A segment that only asks for help: a `help` subcommand or a `--help` word. */
function helpLookup(segment: string, prog: string): boolean {
  return words(segment).slice(1).includes("--help") ||
    subcommand(segment, prog) === "help";
}

/** The programs a shell call runs that do something, with their segments. */
export function actingSegments(
  command: string,
): Array<{ program: string; segment: string }> {
  const out: Array<{ program: string; segment: string }> = [];
  for (const segment of segments(command)) {
    const prog = baseName(program(segment));
    if (
      !PROGRAM_NAME.test(prog) || prog === "cd" || READ_ONLY.has(prog) ||
      SETUP.has(prog) || inlineScript(prog, segment)
    ) {
      continue;
    }
    if (prog === "git" && GIT_READ_ONLY.has(gitSubcommand(segment))) continue;
    if (helpLookup(segment, prog)) continue;
    out.push({ program: prog, segment });
  }
  return out;
}

/** The steps one call makes, in order. */
export function callSteps(call: AgentSessionToolCall): string[] {
  const cap = (s: string) => s.slice(0, SWAMPIFY_LIMITS.stepLength);
  switch (call.toolKind) {
    case "shell": {
      if (call.tool === "BashOutput" || call.tool === "KillShell") return [];
      return actingSegments(call.text).map(({ program: prog, segment }) => {
        const found = subcommand(segment, prog);
        const sub = prog === "swamp" && found !== undefined
          ? SWAMP_ALIASES[found] ?? found
          : found;
        return cap(sub ? `${prog} ${sub}` : prog);
      });
    }
    case "skill":
      return SKILL_NAME.test(call.text) ? [cap(`skill ${call.text}`)] : [];
    case "mcp": {
      const m = /^mcp__(.+?)__(.+)$/.exec(call.tool);
      return m ? [cap(`mcp ${m[1]}.${m[2]}`)] : [];
    }
    default:
      return [];
  }
}

/** One step in a session, with the call and turn it came from. */
export interface Step {
  readonly step: string;
  readonly call: AgentSessionToolCall;
  readonly turn: MinedTurn;
}

/**
 * A session's steps in call order. A step the same as the one before it
 * (a test run twice) is folded into it, so a sequence's steps are distinct
 * neighbours.
 */
export function sessionSteps(turns: readonly MinedTurn[]): Step[] {
  const out: Step[] = [];
  for (const turn of turns) {
    for (const call of turn.calls) {
      for (const step of callSteps(call)) {
        const last = out.at(-1);
        if (last && last.step === step) continue;
        out.push({ step, call, turn });
      }
    }
  }
  return out;
}

/** One match of a sequence: where it ran and what its calls cost. */
export interface SequenceMatch {
  readonly key: string;
  /** The index of its first step in the session's steps. */
  readonly start: number;
  readonly steps: readonly string[];
  readonly matchSteps: readonly Step[];
}

/**
 * Every window of {@link MIN_SEQUENCE} to {@link MAX_SEQUENCE} consecutive
 * steps whose steps are all distinct, keyed by its steps joined with a
 * newline.
 */
export function sequenceMatches(steps: readonly Step[]): SequenceMatch[] {
  const out: SequenceMatch[] = [];
  for (let i = 0; i < steps.length; i++) {
    const seen = new Set<string>([steps[i].step]);
    for (let n = 2; n <= MAX_SEQUENCE && i + n <= steps.length; n++) {
      const next = steps[i + n - 1].step;
      if (seen.has(next)) break;
      seen.add(next);
      const window = steps.slice(i, i + n);
      const names = window.map((s) => s.step);
      out.push({
        key: names.join("\n"),
        start: i,
        steps: names,
        matchSteps: window,
      });
    }
  }
  return out;
}

/**
 * A turn's tokens, shared out by calls: tokens are counted per turn, not
 * per call, so a call is priced at its turn's tokens over the turn's calls.
 */
export function callShare(
  turn: MinedTurn,
  calls: number,
): Pick<Cost, "input" | "output" | "cacheRead" | "cacheWrite"> {
  const share = Math.min(1, calls / Math.max(1, turn.calls.length));
  return {
    input: turn.cost.input * share,
    output: turn.cost.output * share,
    cacheRead: turn.cost.cacheRead * share,
    cacheWrite: turn.cost.cacheWrite * share,
  };
}

/**
 * What each match cost: its calls' share of the tokens of the turns they
 * ran in, its own calls, the time from its first call's start to its last
 * call's end, and whether any of its calls failed.
 */
export function priceMatches(
  matches: readonly SequenceMatch[],
): Cost[] {
  return matches.map((m) => {
    const calls = [...new Set(m.matchSteps.map((s) => s.call))];
    const byTurn = new Map<MinedTurn, number>();
    for (const s of m.matchSteps) {
      if (!byTurn.has(s.turn)) byTurn.set(s.turn, 0);
    }
    for (const c of calls) {
      const turn = m.matchSteps.find((s) => s.call === c)!.turn;
      byTurn.set(turn, byTurn.get(turn)! + 1);
    }
    let input = 0, output = 0, cacheRead = 0, cacheWrite = 0;
    for (const [turn, n] of byTurn) {
      const share = callShare(turn, n);
      input += share.input;
      output += share.output;
      cacheRead += share.cacheRead;
      cacheWrite += share.cacheWrite;
    }
    // Call times are all relative to the session's start.
    const start = Math.min(...calls.map((c) => c.start));
    const end = Math.max(...calls.map((c) => c.end));
    return {
      input: Math.round(input),
      output: Math.round(output),
      cacheRead: Math.round(cacheRead),
      cacheWrite: Math.round(cacheWrite),
      toolCalls: calls.length,
      activeMs: Math.max(0, end - start),
      failed: calls.some((c) => !c.ok),
    };
  });
}
