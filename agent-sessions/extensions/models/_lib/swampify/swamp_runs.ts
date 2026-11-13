/**
 * A built target's first run, from swamp's own run records: a behavior's
 * method outputs, or a workflow's run history. Read through the swamp CLI,
 * which inside a method is `Deno.execPath()`, so the method needs no access
 * to swamp's internals.
 *
 * @module
 */

/** What a pick became, as the offer and the comparison name it. */
export interface SwampifyTarget {
  readonly kind: "behavior" | "workflow";
  readonly name: string;
}

/** One settled run of the target. */
export interface SwampRun {
  readonly startedAt: string;
  readonly wallMs: number;
  readonly outcome: "succeeded" | "failed";
}

/** What a command printed and how it ended. */
export interface CommandResult {
  readonly success: boolean;
  readonly stdout: string;
}

/** Runs swamp with these arguments. */
export type SwampCommand = (args: readonly string[]) => Promise<CommandResult>;

/** The running swamp, with a timeout; the method's own binary. */
export function swampCommand(timeoutMs = 60_000): SwampCommand {
  return async (args) => {
    // swamp-quality-ignore deno-command
    const out = await new Deno.Command(Deno.execPath(), {
      args: [...args],
      stdout: "piped",
      stderr: "null",
      signal: AbortSignal.timeout(timeoutMs),
    }).output();
    return {
      success: out.success,
      stdout: new TextDecoder().decode(out.stdout),
    };
  };
}

/** Thrown when swamp's run records cannot be read; the message says what to do. */
export class SwampRunsError extends Error {}

function parseJson(stdout: string, what: string): Record<string, unknown> {
  const start = stdout.indexOf("{");
  if (start < 0) throw new SwampRunsError(`${what} printed no JSON`);
  try {
    const value: unknown = JSON.parse(stdout.slice(start));
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new SwampRunsError(`${what} printed JSON that is not an object`);
    }
    return value as Record<string, unknown>;
  } catch (error) {
    if (error instanceof SwampRunsError) throw error;
    throw new SwampRunsError(`${what} printed malformed JSON`);
  }
}

function settled(status: unknown): SwampRun["outcome"] | undefined {
  if (status === "succeeded") return "succeeded";
  if (status === "failed" || status === "cancelled") return "failed";
  return undefined;
}

interface RunRow {
  readonly startedAt: string;
  readonly wallMs: number;
  readonly status: unknown;
}

function earliest(rows: readonly RunRow[]): SwampRun | undefined {
  let first: SwampRun | undefined;
  for (const row of rows) {
    const outcome = settled(row.status);
    if (outcome === undefined) continue;
    if (
      first === undefined ||
      Date.parse(row.startedAt) < Date.parse(first.startedAt)
    ) {
      first = { startedAt: row.startedAt, wallMs: row.wallMs, outcome };
    }
  }
  return first;
}

function num(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && !Number.isNaN(Date.parse(value))
    ? value
    : undefined;
}

function wall(row: Record<string, unknown>, durationKey: string): number {
  const d = num(row[durationKey]);
  if (d !== undefined) return d;
  const start = str(row.startedAt), end = str(row.completedAt);
  return start && end ? Math.max(0, Date.parse(end) - Date.parse(start)) : 0;
}

/** Rows of a `{query, results}` reply, or a refusal naming the command. */
function results(
  reply: Record<string, unknown>,
  what: string,
): Record<string, unknown>[] {
  const rows = reply.results;
  if (!Array.isArray(rows)) {
    throw new SwampRunsError(`${what} has no results list`);
  }
  return rows.filter((r): r is Record<string, unknown> =>
    typeof r === "object" && r !== null && !Array.isArray(r)
  );
}

/**
 * The target's first settled run (a cancelled run counts as failed), or
 * undefined when it has none. Runs still going are skipped.
 */
export async function firstSwampRun(
  target: SwampifyTarget,
  repoDir: string,
  swamp: SwampCommand,
  /** runs that started before this (a reused name's old runs) are not it */
  since?: string,
): Promise<SwampRun | undefined> {
  const sinceMs = since === undefined
    ? Number.NEGATIVE_INFINITY
    : Date.parse(since);
  const common = ["--json", "--no-telemetry", "--repo-dir", repoDir];
  const args = target.kind === "behavior"
    ? ["model", "output", "search", target.name, ...common]
    : ["workflow", "history", "search", "--workflow", target.name, ...common];
  const what = `swamp ${args.slice(0, 3).join(" ")}`;
  let out: CommandResult;
  try {
    out = await swamp(args);
  } catch (error) {
    throw new SwampRunsError(
      `Cannot run ${what}: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
  if (!out.success) throw new SwampRunsError(`${what} failed`);
  const rows = results(parseJson(out.stdout, what), what);
  const nameKey = target.kind === "behavior" ? "modelName" : "workflowName";
  const durationKey = target.kind === "behavior" ? "durationMs" : "duration";
  return earliest(
    rows
      .filter((r) => r[nameKey] === target.name)
      .flatMap((r) => {
        const startedAt = str(r.startedAt);
        return startedAt === undefined || Date.parse(startedAt) < sinceMs
          ? []
          : [{ startedAt, wallMs: wall(r, durationKey), status: r.status }];
      }),
  );
}
