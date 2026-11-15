/**
 * A built target's runs, from swamp's own run records: a behavior's method
 * outputs, or a workflow's run history, read through the swamp CLI, which
 * inside a method is `Deno.execPath()`, so the method needs no access to
 * swamp's internals. The model tokens a run used come from the results its
 * `@swamp/agent-runner` steps wrote, read with a data query; a nested
 * workflow's steps count toward the run that started it.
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
  /** a workflow run's id; a behavior's method runs have none here */
  readonly runId?: string;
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
  readonly runId?: string;
}

function settledRuns(rows: readonly RunRow[]): SwampRun[] {
  const out: SwampRun[] = [];
  for (const row of rows) {
    const outcome = settled(row.status);
    if (outcome === undefined) continue;
    out.push({
      startedAt: row.startedAt,
      wallMs: row.wallMs,
      outcome,
      ...(row.runId !== undefined ? { runId: row.runId } : {}),
    });
  }
  return out.sort((a, b) =>
    Date.parse(a.startedAt) - Date.parse(b.startedAt) ||
    (a.runId ?? "").localeCompare(b.runId ?? "")
  );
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

async function runSwamp(
  swamp: SwampCommand,
  args: readonly string[],
  what: string,
): Promise<Record<string, unknown>> {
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
  return parseJson(out.stdout, what);
}

function commonArgs(repoDir: string): string[] {
  return ["--json", "--no-telemetry", "--repo-dir", repoDir];
}

/**
 * The target's settled runs (a cancelled run counts as failed), oldest
 * first. Runs still going are skipped.
 */
export async function swampRuns(
  target: SwampifyTarget,
  repoDir: string,
  swamp: SwampCommand,
  /** runs that started before this (a reused name's old runs) are not it */
  since?: string,
): Promise<SwampRun[]> {
  const sinceMs = since === undefined
    ? Number.NEGATIVE_INFINITY
    : Date.parse(since);
  const args = target.kind === "behavior"
    ? ["model", "output", "search", target.name, ...commonArgs(repoDir)]
    : [
      "workflow",
      "history",
      "search",
      "--workflow",
      target.name,
      ...commonArgs(repoDir),
    ];
  const what = `swamp ${args.slice(0, 3).join(" ")}`;
  const rows = results(await runSwamp(swamp, args, what), what);
  const nameKey = target.kind === "behavior" ? "modelName" : "workflowName";
  const durationKey = target.kind === "behavior" ? "durationMs" : "duration";
  return settledRuns(
    rows
      .filter((r) => r[nameKey] === target.name)
      .flatMap((r) => {
        const startedAt = str(r.startedAt);
        if (startedAt === undefined || Date.parse(startedAt) < sinceMs) {
          return [];
        }
        const runId = typeof r.runId === "string" && r.runId !== ""
          ? r.runId
          : undefined;
        return [{
          startedAt,
          wallMs: wall(r, durationKey),
          status: r.status,
          ...(target.kind === "workflow" && runId ? { runId } : {}),
        }];
      }),
  );
}

/** The first settled run, and the latest successful one when it is another run. */
export interface ChosenRuns {
  readonly first: SwampRun;
  readonly latest?: SwampRun;
}

/** Picks the first and latest runs from settled runs, oldest first. */
export function chooseRuns(runs: readonly SwampRun[]): ChosenRuns | undefined {
  if (runs.length === 0) return undefined;
  const first = runs[0];
  const latest = [...runs].reverse().find((r) => r.outcome === "succeeded");
  return latest === undefined || latest === first
    ? { first }
    : { first, latest };
}

// ---------------------------------------------------------------------------
// Model tokens

/** The model tokens of one run, from its agent-runner steps. */
export interface RunTokens {
  readonly tokens: {
    readonly input: number;
    readonly output: number;
    readonly cacheRead: number;
    readonly cacheWrite: number;
  };
  /** agent-runner results the run wrote */
  readonly modelSteps: number;
  /** of those, the ones whose usage the agent CLI did not report */
  readonly unrecordedSteps: number;
}

/** Runs a data query: the method's own queryData. */
export type DataQuery = (
  predicate: string,
  select?: string,
) => Promise<unknown[]>;

/** The model type whose results carry token usage. */
export const AGENT_RUNNER_TYPE = "@swamp/agent-runner";

const RESULT_SPECS = ["runResult", "reviewResult"];

/** a select that stays an object when a result has no usage */
const USAGE_SELECT =
  `{"run": workflowRunId, "model": modelName, "at": createdAt, "usage": has(content.usage) ? content.usage : null}`;

function count(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

/**
 * One agent-runner result's tokens, or undefined when its usage was not
 * recorded: no usage object, or one with no token count at all.
 */
export function usageTokens(usage: unknown): RunTokens["tokens"] | undefined {
  if (typeof usage !== "object" || usage === null || Array.isArray(usage)) {
    return undefined;
  }
  const u = usage as Record<string, unknown>;
  const fields = [
    count(u.inputTokens),
    count(u.outputTokens),
    count(u.cacheReadTokens),
    count(u.cacheWriteTokens),
  ];
  if (fields.every((f) => f === undefined)) return undefined;
  const [input, output, cacheRead, cacheWrite] = fields.map((f) => f ?? 0);
  return { input, output, cacheRead, cacheWrite };
}

function sumUsages(usages: readonly unknown[]): RunTokens {
  let input = 0, output = 0, cacheRead = 0, cacheWrite = 0, unrecorded = 0;
  for (const usage of usages) {
    const t = usageTokens(usage);
    if (t === undefined) {
      unrecorded++;
      continue;
    }
    input += t.input;
    output += t.output;
    cacheRead += t.cacheRead;
    cacheWrite += t.cacheWrite;
  }
  return {
    tokens: { input, output, cacheRead, cacheWrite },
    modelSteps: usages.length,
    unrecordedSteps: unrecorded,
  };
}

function quoted(values: readonly string[]): string {
  return `[${values.map((v) => JSON.stringify(v)).join(", ")}]`;
}

function rowsOf(rows: readonly unknown[]): Record<string, unknown>[] {
  return rows.filter((r): r is Record<string, unknown> =>
    typeof r === "object" && r !== null && !Array.isArray(r)
  );
}

/**
 * A workflow run and every run nested under it: runs that started inside its
 * time whose parentRun chain leads back to it.
 */
async function runTree(
  run: SwampRun & { runId: string },
  repoDir: string,
  swamp: SwampCommand,
): Promise<string[]> {
  const startMs = Date.parse(run.startedAt);
  const endMs = startMs + run.wallMs;
  const searchArgs = ["workflow", "history", "search", ...commonArgs(repoDir)];
  const rows = results(
    await runSwamp(swamp, searchArgs, "swamp workflow history search"),
    "swamp workflow history search",
  );
  const inside = rows.flatMap((r) => {
    const id = typeof r.runId === "string" ? r.runId : undefined;
    const at = str(r.startedAt);
    if (id === undefined || id === run.runId || at === undefined) return [];
    const ms = Date.parse(at);
    return ms >= startMs && ms <= endMs ? [id] : [];
  });
  const parent = new Map<string, string | undefined>();
  for (const id of inside) {
    const what = "swamp workflow history get";
    const got = await runSwamp(
      swamp,
      ["workflow", "history", "get", id, ...commonArgs(repoDir)],
      what,
    );
    const p = got.parentRun;
    parent.set(
      id,
      typeof p === "object" && p !== null &&
        typeof (p as { runId?: unknown }).runId === "string"
        ? (p as { runId: string }).runId
        : undefined,
    );
  }
  const tree = new Set([run.runId]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const [id, p] of parent) {
      if (!tree.has(id) && p !== undefined && tree.has(p)) {
        tree.add(id);
        grew = true;
      }
    }
  }
  return [...tree].sort();
}

/**
 * The model tokens a run used: the agent-runner results it wrote, its nested
 * workflows' included. A behavior target counts only when it is itself an
 * agent-runner behavior; any other behavior has no model steps.
 */
export async function runTokens(
  target: SwampifyTarget,
  run: SwampRun,
  repoDir: string,
  swamp: SwampCommand,
  query: DataQuery,
): Promise<RunTokens> {
  const base = `modelType == ${
    JSON.stringify(AGENT_RUNNER_TYPE)
  } && specName in ${quoted(RESULT_SPECS)}`;
  if (target.kind === "workflow") {
    if (run.runId === undefined) return sumUsages([]);
    const ids = await runTree({ ...run, runId: run.runId }, repoDir, swamp);
    const rows = rowsOf(
      await query(`${base} && workflowRunId in ${quoted(ids)}`, USAGE_SELECT),
    );
    return sumUsages(rows.map((r) => r.usage));
  }
  // a method run's own results: written by this behavior inside the run's time
  const startMs = Date.parse(run.startedAt);
  // a result is written as the method finishes, so allow a second past the duration
  const endMs = startMs + run.wallMs + 1000;
  const rows = rowsOf(
    await query(
      `${base} && modelName == ${JSON.stringify(target.name)}`,
      USAGE_SELECT,
    ),
  ).filter((r) => {
    const at = typeof r.at === "string" ? Date.parse(r.at) : NaN;
    return at >= startMs && at <= endMs;
  });
  return sumUsages(rows.map((r) => r.usage));
}
