/**
 * Covered CLIs (swamp-club#4621): a program run directly, in a shell call,
 * that an extension covers by name (`coveredProgram`): one installed in the
 * session's repo, or one on the registry, since a new user has none
 * installed. An occurrence is one turn's runs of the program, priced by
 * their share of that turn's calls; read-only programs and git's read-only subcommands never
 * count, as in the labeller.
 *
 * @module
 */

import { coveredProgram } from "../classify/coverage.ts";
import type { Cost, MinedTurn } from "./sessions.ts";
import { actingSegments, callShare } from "./sequences.ts";
import type { AgentSessionToolCall } from "../contract/session_record.ts";

/** The programs extensions cover, from a list of extension names. */
export function coveredPrograms(extensions: Iterable<string>): Set<string> {
  const programs = new Set<string>();
  for (const name of extensions) {
    const p = coveredProgram(name);
    if (p !== undefined) programs.add(p);
  }
  return programs;
}

function rounded<T extends Record<string, number>>(o: T): T {
  return Object.fromEntries(
    Object.entries(o).map(([k, v]) => [k, Math.round(v)]),
  ) as T;
}

/** One turn's direct runs of one covered program. */
export interface CoveredRun {
  readonly program: string;
  readonly turn: MinedTurn;
  readonly calls: readonly AgentSessionToolCall[];
  readonly cost: Cost;
}

/** Every turn's runs of covered programs, one per turn and program. */
export function coveredRuns(
  turns: readonly MinedTurn[],
  covered: (program: string) => boolean,
): CoveredRun[] {
  const out: CoveredRun[] = [];
  for (const turn of turns) {
    const byProgram = new Map<string, AgentSessionToolCall[]>();
    for (const call of turn.calls) {
      if (call.toolKind !== "shell") continue;
      for (const { program } of actingSegments(call.text)) {
        if (!covered(program)) continue;
        const list = byProgram.get(program) ?? [];
        if (!list.includes(call)) list.push(call);
        byProgram.set(program, list);
      }
    }
    for (
      const [program, calls] of [...byProgram].sort(([a], [b]) =>
        a < b ? -1 : a > b ? 1 : 0
      )
    ) {
      out.push({
        program,
        turn,
        calls,
        cost: {
          ...rounded(callShare(turn, calls.length)),
          toolCalls: calls.length,
          activeMs: calls.reduce((n, c) => n + Math.max(0, c.end - c.start), 0),
          failed: calls.some((c) => !c.ok),
        },
      });
    }
  }
  return out;
}
