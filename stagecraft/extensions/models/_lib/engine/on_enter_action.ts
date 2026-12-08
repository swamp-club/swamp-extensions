// Copyright (C) 2026 System Initiative, Inc.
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

import type { Json } from "./canonical.ts";
import type { CelContext } from "./cel_context.ts";
import { evaluateLet, resolveCall, type ResolvedCall } from "./dispatch.ts";
import type { OnEnterSpec } from "./definition_schema.ts";
import type { OnEnterOutcome } from "./journal.ts";
import {
  failureReason,
  ON_A_WORKER,
  publishRoute,
  type RepoKind,
  repoKindOf,
  type RunModel,
} from "./publish_after_write.ts";

// ---------------------------------------------------------------------------
// A terminal stage's onEnter call (swamp-club #5095; DESIGN.md, decision log, 2026-12-08).
// It runs after the write that brought the work item into the stage commits,
// as the publish does, and by the same routes:
//
// - a behavior method in this process through runModel, where the method has
//   a repository (v2, v3, a serve);
// - otherwise, and for a workflow (runModel runs methods only), the swamp
//   binary running this method in a child process, on the repository when a
//   second process may write it, or through SWAMP_SERVE_URL (a v3 datastore,
//   an enrolled worker);
// - with neither, it does not run, and says what runs it: run_on_enter
//   through a serve, or the shipped run-on-enter workflow, which runs the
//   call at top level.
//
// It never throws: the finish is committed before it starts, and the caller
// journals the outcome.
// ---------------------------------------------------------------------------

/** How long a child swamp running the call may take, as a publish's child. */
export const ON_ENTER_TIMEOUT_MS = 90_000;

/** How long a call in this process may take, as an in-process publish: the
 * write holds its work item's lock, and on a v3 datastore without serve the
 * repository's one writer lease, while it runs. */
export const ON_ENTER_IN_PROCESS_LIMIT_MS = 30_000;

/** The workflow that runs a work item's onEnter call at top level. */
export const RUN_ON_ENTER_WORKFLOW = "@swamp/stagecraft/run-on-enter";

/** What stagecraft gives the call in its reserved _stagecraft input, when
 * the onEnter's inputsSchema declares it. */
export interface OnEnterStagecraftInput {
  workItem: string;
  factory: string;
  stage: string;
  cycle: number;
  /** The transition that entered the stage. */
  transition: string | null;
  /** The stage's tracker status key, or null when it sets none. */
  trackerStatus: string | null;
  /** The work item's ticket on the tracker it is bound to, or null. */
  ticket: { tracker: string; kind: string; ref: string } | null;
  /** The same on every retry for this stage entry. */
  idempotencyKey: string;
}

/** A call ready to run, or the problems that stop it. */
export type BuiltOnEnter =
  | { ok: true; call: ResolvedCall; target: string }
  | { ok: false; target: string; problems: string[] };

/** The onEnter call's target, in words: `workflow <name>` or `behavior <name>
 * <method>`, as written when its placeholders cannot be filled. */
function targetText(spec: OnEnterSpec, call?: ResolvedCall): string {
  if (spec.workflow !== undefined) {
    return `workflow ${call?.workflow ?? spec.workflow.name}`;
  }
  const behavior = spec.behavior!;
  return `behavior ${
    call?.behavior?.behaviorIdOrName ??
      behavior.behaviorIdOrName
  } ${behavior.methodName}`;
}

/** Resolve the onEnter call from run data: its let values, its inputs and
 * its target, checked against its inputsSchema. */
export function buildOnEnter(
  spec: OnEnterSpec,
  context: CelContext,
  stagecraft: OnEnterStagecraftInput,
): BuiltOnEnter {
  const problems: string[] = [];
  const { values, failed } = evaluateLet(spec.let, context, problems);
  const call = resolveCall(spec, values, failed, problems, () => stagecraft);
  const target = targetText(spec, call);
  if (
    problems.length > 0 ||
    (call.workflow === undefined && call.behavior === undefined)
  ) {
    return { ok: false, target, problems };
  }
  return { ok: true, call, target };
}

/** What a run of the call came to. */
export interface OnEnterRun {
  outcome: Exclude<OnEnterOutcome, "succeeded"> | "succeeded";
  reason?: string;
}

/** Everything a run needs from the method that runs it. */
export interface OnEnterCallContext {
  call: ResolvedCall;
  workItem: string;
  runModel?: RunModel;
  repoDir: string | undefined;
}

/** What the runner does outside itself, for tests. */
export interface OnEnterSeams {
  execPath(): string;
  env(): Record<string, string>;
  repoKind(dir: string): Promise<RepoKind>;
  spawn(
    binary: string,
    args: string[],
    env: Record<string, string>,
    stdin: string,
    signal: AbortSignal,
  ): Promise<{ code: number; stdout: string; stderr: string }>;
  timeoutMs: number;
  inProcessLimitMs: number;
}

const decoder = new TextDecoder();
const encoder = new TextEncoder();

export const realOnEnterSeams: OnEnterSeams = {
  execPath: () => Deno.execPath(),
  env: () => Deno.env.toObject(),
  repoKind: repoKindOf,
  spawn: async (binary, args, env, stdin, signal) => {
    const child = new Deno.Command(binary, {
      args,
      env,
      clearEnv: true,
      stdin: "piped",
      stdout: "piped",
      stderr: "piped",
      signal,
    }).spawn();
    // A child that exits before reading its inputs closes the pipe; its own
    // output says why, so a failed write is not the failure reported.
    const writer = child.stdin.getWriter();
    try {
      await writer.write(encoder.encode(stdin));
      await writer.close();
    } catch {
      // Reported through the child's exit and output below.
    }
    const out = await child.output();
    return {
      code: out.code,
      stdout: decoder.decode(out.stdout),
      stderr: decoder.decode(out.stderr),
    };
  },
  timeoutMs: ON_ENTER_TIMEOUT_MS,
  inProcessLimitMs: ON_ENTER_IN_PROCESS_LIMIT_MS,
};

/** Runs one call; the real one runs swamp, tests give their own. */
export type OnEnterRunner = (ctx: OnEnterCallContext) => Promise<OnEnterRun>;

function oneLine(text: string): string {
  const first = text.trim().split("\n")[0] ?? "";
  return first.length > 300 ? `${first.slice(0, 297)}...` : first;
}

/** What runs the call when this process cannot: the shipped workflow, at top
 * level, which works on every datastore. */
export function runOnEnterCommand(workItem: string): string {
  return `swamp workflow run ${RUN_ON_ENTER_WORKFLOW} --input ` +
    `workItem=${workItem}`;
}

/** The runner a write uses. */
export function swampOnEnterRunner(
  seams: OnEnterSeams = realOnEnterSeams,
): OnEnterRunner {
  return async ({ call, workItem, runModel, repoDir }) => {
    const kind = repoDir === undefined ? "none" : await seams.repoKind(repoDir);
    // runModel evaluates `${{ }}` in a method's arguments, and a let value
    // from run data may hold one, so such a call runs in a child swamp with
    // --literal-inputs, which takes every input as data.
    if (
      call.behavior !== undefined && runModel !== undefined &&
      kind !== "none" && !holdsExpression(call.inputs)
    ) {
      const inProcess = await runInProcess(seams, runModel, call);
      // swamp refuses runModel to a behavior pulled from another collective
      // than stagecraft's (swamp #4997); a child swamp has no such rule.
      if (!inProcess.refusedByCaller) return inProcess.run;
    }
    const binary = seams.execPath();
    const name = binary.split(/[\\/]/).at(-1) ?? "";
    if (/^deno(\.exe)?$/i.test(name)) {
      return {
        outcome: "not_run",
        reason: "this method is not running under swamp, so there is no " +
          `swamp to run the call with: run ${runOnEnterCommand(workItem)}`,
      };
    }
    const env = seams.env();
    const route = publishRoute(repoDir, kind, env);
    if ("notRun" in route) {
      return {
        outcome: "not_run",
        reason: kind === "v3"
          ? "this repository's datastore is v3, which one process writes " +
            "at a time, so a workflow cannot run from inside this write: run " +
            runOnEnterCommand(workItem)
          : "this write ran with no swamp repository (on an enrolled " +
            "worker) and no SWAMP_SERVE_URL to run the call through: run " +
            `${runOnEnterCommand(workItem)} in an unplaced step after it`,
      };
    }
    const childEnv = Object.fromEntries(
      Object.entries(env).filter(([k]) => !route.drop.includes(k)),
    );
    const args = call.workflow !== undefined
      ? ["workflow", "run", call.workflow]
      : [
        "model",
        "method",
        "run",
        call.behavior!.behaviorIdOrName,
        call.behavior!.methodName,
        "--literal-inputs",
      ];
    // The inputs go on stdin: `workflow run --stdin` takes them as data, with
    // no `${{ }}` evaluation and no @file reading (checked on swamp
    // 20261207), and `model method run` is given --literal-inputs.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), seams.timeoutMs);
    try {
      const out = await seams.spawn(
        binary,
        [...args, ...route.args, "--stdin", "--json"],
        childEnv,
        JSON.stringify(call.inputs),
        controller.signal,
      );
      if (controller.signal.aborted) {
        return {
          outcome: "timed_out",
          reason: `ran past ${Math.round(seams.timeoutMs / 1000)} s`,
        };
      }
      if (out.code === 0) return { outcome: "succeeded" };
      const reason = failureReason(out.stdout, out.stderr);
      return {
        outcome: "failed",
        reason: route.fromWorker ? `${reason}${ON_A_WORKER}` : reason,
      };
    } catch (error) {
      if (controller.signal.aborted) {
        return {
          outcome: "timed_out",
          reason: `ran past ${Math.round(seams.timeoutMs / 1000)} s`,
        };
      }
      return {
        outcome: "failed",
        reason: `swamp could not be started: ${
          error instanceof Error ? error.message : String(error)
        }`,
      };
    } finally {
      clearTimeout(timer);
    }
  };
}

/** Whether any string in a value holds swamp's `${{` expression opener. */
function holdsExpression(value: unknown): boolean {
  if (typeof value === "string") return value.includes("${{");
  if (Array.isArray(value)) return value.some(holdsExpression);
  if (value !== null && typeof value === "object") {
    return Object.values(value).some(holdsExpression);
  }
  return false;
}

/** swamp's words when runModel refuses a target the caller's manifest does
 * not list (swamp #4997). */
const CALLER_REFUSAL = /cannot invoke behavior type/i;

/**
 * Run a behavior call through runModel, raced against the in-process limit:
 * runModel cannot be stopped from here, so a call that runs past it is left
 * behind and reported as timed out (swamp-club #4983 measured that an
 * abandoned call writes nothing once swamp exits).
 */
async function runInProcess(
  seams: OnEnterSeams,
  runModel: RunModel,
  call: ResolvedCall,
): Promise<{ run: OnEnterRun; refusedByCaller: boolean }> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<"limit">((resolve) => {
    timer = setTimeout(() => resolve("limit"), seams.inProcessLimitMs);
  });
  try {
    const result = await Promise.race([
      runModel({
        definition: call.behavior!.behaviorIdOrName,
        method: call.behavior!.methodName,
        arguments: call.inputs as Record<string, Json>,
      }),
      limit,
    ]);
    if (result === "limit") {
      return {
        run: {
          outcome: "timed_out",
          reason: `ran past ${Math.round(seams.inProcessLimitMs / 1000)} s`,
        },
        refusedByCaller: false,
      };
    }
    if (result.ok) {
      return { run: { outcome: "succeeded" }, refusedByCaller: false };
    }
    const message = result.error?.message ?? "the method failed";
    return {
      run: { outcome: "failed", reason: oneLine(message) },
      refusedByCaller: CALLER_REFUSAL.test(message),
    };
  } catch (error) {
    return {
      run: {
        outcome: "failed",
        reason: oneLine(error instanceof Error ? error.message : String(error)),
      },
      refusedByCaller: false,
    };
  } finally {
    clearTimeout(timer);
  }
}

/** The line a write prints for its onEnter run. */
export function onEnterLine(
  target: string,
  run: OnEnterRun,
  workItem: string,
): string {
  switch (run.outcome) {
    case "succeeded":
      return `onEnter: ran ${target}`;
    case "failed":
      return `onEnter: ${target} failed: ${run.reason ?? "no reason given"}; ` +
        `run run_on_enter to try again`;
    case "timed_out":
      return `onEnter: ${target} did not finish (${
        run.reason ?? "timed out"
      }); run run_on_enter to try again`;
    case "not_run":
      return `onEnter: ${target} did not run: ${
        run.reason ?? `run ${runOnEnterCommand(workItem)}`
      }`;
  }
}
