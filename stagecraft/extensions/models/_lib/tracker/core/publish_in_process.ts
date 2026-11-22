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

import {
  type MethodOutput,
  PUBLISH_LIMIT_REACHED,
  PUBLISH_NOT_RUN,
} from "../../engine/tracker.ts";
import {
  readRecord,
  type RoundArguments,
  roundName,
  RoundRecordSchema,
  type RoundTarget,
  runRound,
  writeStopped,
} from "./round_method.ts";
import { lastPerName, type TrackerContext } from "./tracker_methods.ts";

// ---------------------------------------------------------------------------
// A publisher's publish in its own process (swamp-club #4996). It makes the
// run publish-work-item makes as jobs (DESIGN.md, "Planned rounds"): a
// round, then the tracker's operate for each write the round planned, in
// order, each only after the one before succeeded, then the read, then the
// next round, to the same bound, and the check. The operate calls go through
// swamp's runModel, so a work-item write on a v3 datastore with no serve,
// whose process holds the one writer lease, can publish to a tracker written
// as a separate extension. The tracker's code is still never imported.
//
// runModel cannot be stopped, and the tracker's operate is not stagecraft's
// to give a signal to, so each call is raced against the time it may take:
// a call that loses stops the run, as a failed round does, and the method
// returns; swamp does not wait for the abandoned call when it exits.
// ---------------------------------------------------------------------------

/** The rounds a run plans at most: the publish-work-item workflow's bound
 * (scripts/build_workflows.ts). */
export const IN_PROCESS_ROUNDS = 12;

/** swamp's runModel, as a method context gives it. */
export type RunModelFn = (options: {
  definition: string;
  method: string;
  arguments?: Record<string, unknown>;
}) => Promise<{ ok: boolean; error?: { message: string } }>;

/** What swamp's runModel says, word for word, when it will not run another
 * extension's model from this one (it reads only the caller's manifest), or
 * cannot read the caller's manifest to decide: swamp core's
 * ModelInvocationService authorization check (swamp #4997). Anchored, so a
 * tracker's own failure that happens to use the words is still a failure.
 * Should swamp reword it, a refusal shows as a failed publish, not as one
 * that did not run. */
const REFUSED =
  /^(Extension "[^"]+" cannot invoke .* from extension "[^"]+"|Cannot verify dependencies for extension "[^"]+")/;

/** The longest wait setTimeout keeps (about 24.8 days): it fires at once
 * for a longer one, so a longer limit is no limit. */
const LONGEST_WAIT_MS = 2 ** 31 - 1;

export interface InProcessPublish {
  workItem: string;
  /** Seconds the whole publish may take. */
  timeLimit?: number;
  /** Seconds each operate call may take. */
  requestTimeout?: number;
  /** The run's id; a new one each publish. */
  run?: string;
}

/** A wait of `ms` that `cancel` stops. */
function after(ms: number): { done: Promise<void>; cancel(): void } {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const done = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, ms);
  });
  return { done, cancel: () => clearTimeout(timer) };
}

/** Why a run stops early: the message the round check reports. */
class Stop extends Error {}

/** A run swamp will not make in this process: it stops, and the write says
 * it did not publish. */
class Refused extends Error {}

/**
 * Publish one work item to the publisher's tracker in this process. Fails
 * as the workflow's check does when the run stopped or did not finish; with
 * PUBLISH_LIMIT_REACHED in front when it ran past its time limit, and with
 * PUBLISH_NOT_RUN in front when runModel refuses the tracker.
 */
export async function publishInProcess(
  ctx: TrackerContext,
  runModel: RunModelFn | undefined,
  options: InProcessPublish,
  targetOf: () => RoundTarget | Promise<RoundTarget>,
): Promise<MethodOutput> {
  if (runModel === undefined) {
    throw new Error(
      `${PUBLISH_NOT_RUN} this method context has no runModel (on an ` +
        "enrolled worker): run @swamp/stagecraft/publish-work-item",
    );
  }
  const args: RoundArguments = {
    kind: "publish",
    run: options.run ?? `write-${crypto.randomUUID()}`,
    workItem: options.workItem,
  };
  const started = Date.now();
  const deadline = options.timeLimit === undefined
    ? undefined
    : started + options.timeLimit * 1000;
  const limitReached = () => `${PUBLISH_LIMIT_REACHED} (${options.timeLimit}s)`;
  const handles: unknown[] = [];

  try {
    // The limits bound the tracker's calls only: a round, and the read of an
    // answer, are this process's own records, so a round still runs past the
    // limit to record what the last calls delivered, and the run stops only
    // if it plans more.
    for (let n = 0; n < IN_PROCESS_ROUNDS; n++) {
      const out = await runRound(args, ctx, targetOf);
      handles.push(...out.dataHandles);
      const raw = await ctx.readResource?.(roundName(args)) ?? null;
      const record = raw === null ? null : RoundRecordSchema.parse(raw);
      if (record === null || record.done || record.error !== undefined) break;
      if (deadline !== undefined && Date.now() >= deadline) {
        throw new Stop(`${limitReached()}: before round ${n + 2}'s calls`);
      }
      for (const id of [...record.opIds, ...record.readIds]) {
        const call = record.byId[id];
        if (call === undefined) continue;
        // The workflow's guard: a call runs only after the one before it
        // succeeded.
        if (call.prev !== "") {
          const prev = await readRecord(ctx, call.tracker, "answer", call.prev);
          if (prev?.ok !== true) continue;
        }
        await operate(runModel, call, args.run, options, deadline);
      }
    }
  } catch (error) {
    if (!(error instanceof Stop) && !(error instanceof Refused)) throw error;
    await writeStopped(ctx, args, error);
    throw new Error(error.message);
  }
  // The workflow's last job: fails naming why the run stopped, or that it
  // did not finish in its rounds.
  await runRound({ ...args, check: true }, ctx, targetOf);
  // One handle per record: every round rewrites the run's round record.
  return { dataHandles: lastPerName(handles) };

  async function operate(
    run: RunModelFn,
    call: {
      tracker: string;
      operation: string;
      request: unknown;
      answer: string;
    },
    runId: string,
    limits: InProcessPublish,
    until: number | undefined,
  ): Promise<void> {
    const left = until === undefined ? Infinity : until - Date.now();
    const each = limits.requestTimeout === undefined
      ? Infinity
      : limits.requestTimeout * 1000;
    const wait = Math.min(left, each);
    if (wait <= 0) {
      throw new Stop(`${limitReached()}: before its ${call.operation}`);
    }
    const timer = wait > LONGEST_WAIT_MS ? undefined : after(wait);
    try {
      const result = await Promise.race([
        run({
          definition: call.tracker,
          method: "operate",
          arguments: {
            operation: call.operation,
            request: call.request,
            answer: call.answer,
            run: runId,
          },
        }).catch((error: unknown) => ({
          // runModel reports a failure as a value; one that throws is the
          // same failure.
          ok: false,
          error: {
            message: error instanceof Error ? error.message : String(error),
          },
        })),
        ...(timer === undefined
          ? []
          : [timer.done.then(() => "late" as const)]),
      ]);
      if (result === "late") {
        throw new Stop(
          wait === left
            ? `${limitReached()}: its ${call.operation} was still running`
            : `the tracker did not answer its ${call.operation} in ` +
              `${limits.requestTimeout}s`,
        );
      }
      if (!result.ok) {
        const message = result.error?.message ?? "operate failed";
        if (REFUSED.test(message)) {
          ctx.logger.info("{warning}", { warning: `swamp said: ${message}` });
          throw new Refused(
            `${PUBLISH_NOT_RUN} swamp will not run tracker '${call.tracker}' ` +
              "from stagecraft in this process, since it is installed from " +
              "another collective (swamp #4997)",
          );
        }
        // operate answers a failure as data; one that throws stops the run.
        throw new Stop(
          `tracker '${call.tracker}' failed its ${call.operation}: ${message}`,
        );
      }
    } finally {
      timer?.cancel();
    }
  }
}
