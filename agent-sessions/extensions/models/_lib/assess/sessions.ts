/**
 * One parsed session as the assessment sees it (swamp-club#4621): its turns
 * with what each cost, and the prompt units that answer each prompt. A unit
 * starts at a prompt that can start a chore and runs over the turns that
 * answer it, go-aheads included. Subagents add their cost to the call that
 * started them and never start a unit of their own.
 *
 * @module
 */

import type {
  AgentSessionToolCall,
  AgentSessionTurn,
} from "../contract/session_record.ts";
import type { TurnPrompt } from "../claude_code/parse.ts";
import { classifyPrompt } from "./prompts.ts";
import { SWAMPIFY_LIMITS } from "../contract/swampify.ts";

/**
 * How much of an excerpt's source text is kept while sessions are read:
 * enough for redaction to see a secret whole before the excerpt is cut.
 */
export const EXCERPT_SOURCE_LENGTH = SWAMPIFY_LIMITS.excerptLength * 4;

/** What some work cost: tokens, calls, active time, and whether a call failed. */
export interface Cost {
  readonly input: number;
  readonly output: number;
  readonly cacheRead: number;
  readonly cacheWrite: number;
  readonly toolCalls: number;
  readonly activeMs: number;
  readonly failed: boolean;
}

export const ZERO_COST: Cost = {
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
  toolCalls: 0,
  activeMs: 0,
  failed: false,
};

/** Adds two costs, keeping every count a safe integer. */
export function addCost(a: Cost, b: Cost): Cost {
  const sum = (x: number, y: number) =>
    Math.min(Number.MAX_SAFE_INTEGER, x + y);
  return {
    input: sum(a.input, b.input),
    output: sum(a.output, b.output),
    cacheRead: sum(a.cacheRead, b.cacheRead),
    cacheWrite: sum(a.cacheWrite, b.cacheWrite),
    toolCalls: sum(a.toolCalls, b.toolCalls),
    activeMs: sum(a.activeMs, b.activeMs),
    failed: a.failed || b.failed,
  };
}

/** The cost of a whole parsed session or subagent: every turn, every call. */
export function costOfTurns(turns: readonly AgentSessionTurn[]): Cost {
  let cost = ZERO_COST;
  for (const t of turns) cost = addCost(cost, turnOwnCost(t));
  return cost;
}

/** A turn's own cost, without any subagent it started. */
function turnOwnCost(turn: AgentSessionTurn): Cost {
  return {
    input: turn.tokens.input,
    output: turn.tokens.output,
    cacheRead: turn.tokens.cacheRead,
    cacheWrite: turn.tokens.cacheWrite,
    toolCalls: turn.calls.length,
    activeMs: Math.max(0, turn.end - turn.start),
    failed: turn.calls.some((c) => !c.ok),
  };
}

/** A session, harness-neutral, ready to mine. */
export interface SessionInput {
  readonly harness: string;
  readonly sessionId: string;
  readonly invocation: "interactive" | "headless";
  /** Epoch ms that turn and call times are relative to. */
  readonly startedAtMs: number;
  /** The session's working directory, where a turn names none. */
  readonly cwd: string;
  readonly turns: readonly AgentSessionTurn[];
  /** Each turn's opening prompt, by turn index. */
  readonly prompts: ReadonlyArray<TurnPrompt | undefined>;
  /** What subagents cost, by the id of the top-level call that started them. */
  readonly delegated: ReadonlyMap<string, Cost>;
}

/** A turn as the miners read it. */
export interface MinedTurn {
  readonly index: number;
  /** The turn's own cost plus its subagents'. */
  readonly cost: Cost;
  readonly cwd: string;
  readonly atMs: number;
  /** Epoch ms the turn ended. */
  readonly endMs: number;
  readonly calls: readonly AgentSessionToolCall[];
}

/** A prompt and the turns that answer it. */
export interface PromptUnit {
  readonly key: string;
  readonly line: string;
  readonly excerptable: boolean;
  readonly atMs: number;
  readonly cwd: string;
  readonly cost: Cost;
  /** The turns the unit covers, in order. */
  readonly turns: readonly MinedTurn[];
}

/** The turns of a session, each with its cost and working directory. */
export function minedTurns(session: SessionInput): MinedTurn[] {
  let cwd = session.cwd;
  return session.turns.map((turn, index) => {
    cwd = session.prompts[index]?.cwd ?? cwd;
    let cost = turnOwnCost(turn);
    for (const call of turn.calls) {
      const sub = session.delegated.get(call.id);
      if (sub) {
        // A subagent runs inside its parent's time: its calls, tokens and
        // failures count, its time does not.
        cost = addCost(cost, { ...sub, activeMs: 0 });
      }
    }
    return {
      index,
      cost,
      cwd,
      atMs: session.startedAtMs + turn.start,
      endMs: session.startedAtMs + Math.max(turn.start, turn.end),
      calls: turn.calls,
    };
  });
}

/**
 * The prompt units of a session. An injected prompt ends the unit before
 * it and starts none, so its turns are not costed to any chore; a go-ahead
 * joins the unit before it, and one with no unit before it is left out.
 */
export function promptUnits(
  session: SessionInput,
  turns: readonly MinedTurn[],
): PromptUnit[] {
  const units: PromptUnit[] = [];
  let open:
    | {
      key: string;
      line: string;
      excerptable: boolean;
      atMs: number;
      cwd: string;
      cost: Cost;
      turns: MinedTurn[];
    }
    | undefined;
  const close = () => {
    if (open) units.push(open);
    open = undefined;
  };
  for (const turn of turns) {
    const prompt = session.prompts[turn.index];
    if (prompt === undefined) {
      // A turn with no prompt of its own (a reply before any prompt, or
      // turns folded past the record's limit) goes with the open unit.
      if (open) {
        open.cost = addCost(open.cost, turn.cost);
        open.turns.push(turn);
      }
      continue;
    }
    // A numbered answer needs something to answer: an open unit.
    const c = classifyPrompt(prompt.text, open !== undefined);
    if (c.kind === "go-ahead") {
      if (open) {
        open.cost = addCost(open.cost, turn.cost);
        open.turns.push(turn);
      }
      continue;
    }
    close();
    if (c.kind === "injected") continue;
    open = {
      key: c.key,
      // Only an excerpt's worth is kept while sessions are read.
      line: c.line.slice(0, EXCERPT_SOURCE_LENGTH),
      excerptable: c.excerptable,
      atMs: turn.atMs,
      cwd: turn.cwd,
      cost: turn.cost,
      turns: [turn],
    };
  }
  close();
  return units;
}
