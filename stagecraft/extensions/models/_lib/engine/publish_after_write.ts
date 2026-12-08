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
  isShippedKind,
  PUBLISH_METHOD,
  PUBLISH_WORK_ITEM_WORKFLOW,
} from "./tracker_binding.ts";

// ---------------------------------------------------------------------------
// Publishing after a write (swamp-club #4916; DESIGN.md, "The publisher").
// A work-item write that committed journal events publishes to each tracker
// instance with events waiting: in its own process through runModel (the
// trackers stagecraft ships; a publisher on a v3 datastore with no serve,
// #4996), or with the shipped publish-work-item workflow in a separate swamp
// process: the swamp binary running the method, on the same repository. The engine still calls no tracker and imports no tracker
// code; it names one workflow. swamp locks per instance, and publish only
// reads the work item, so the write's own lock does not stand in its way.
//
// A publish that fails, runs past its bound or cannot start never fails the
// write: the write is committed before it starts, and its output says what
// happened, beside status's line for the lag that remains.
// ---------------------------------------------------------------------------

/** How long a write waits for its publish: above swamp's 60 s lock timeout,
 * so a publish waiting on a busy tracker instance reports that, not this. */
export const PUBLISH_TIMEOUT_MS = 90_000;

/** The in-process publish's bound, the whole publish (swamp-club #4983): a
 * write holds its work item's lock (and, on a v3 datastore without serve,
 * the repository's one writer lease) while it runs, so a tracker that
 * answers slowly cannot hold them for longer than this. */
export const PUBLISH_IN_PROCESS_LIMIT_MS = 30_000;

/** Each request's timeout in an in-process publish (swamp-club #4983): a
 * tracker that does not answer costs a write this, not the 30 s a sweep or
 * a person's own call waits. */
export const PUBLISH_REQUEST_TIMEOUT_MS = 10_000;

/** The words that start a tracker's publish failure when it ran past its
 * time limit, so the write says it did not finish rather than that it
 * failed. The tracker side throws them (tracker_methods.ts, publish). */
export const PUBLISH_LIMIT_REACHED = "publish ran past its time limit";

/** The words that start a publisher's publish failure when it cannot run in
 * this process at all (swamp's runModel will not run the tracker from
 * stagecraft: a tracker installed from another collective), so the write
 * says it did not publish rather than that the publish failed. The tracker
 * side throws them (publish_in_process.ts). */
export const PUBLISH_NOT_RUN = "publish cannot run in this process:";

/** swamp's runModel, as a method context gives it: it runs another model's
 * method in this process, and reports a failure as a value. */
export type RunModel = (options: {
  definition: string;
  method: string;
  arguments?: Record<string, unknown>;
}) => Promise<{ ok: boolean; error?: { message: string } }>;

/** One publish a write asks for. */
export interface PublishCall {
  /** The tracker instance: the one the work item is bound to, or one a
   * rebind left that it still owes events. */
  instance: string;
  /** Its tracker kind: one stagecraft ships publishes in this process. */
  kind: string;
  /** The method context's runModel, when it has one (not on a worker). */
  runModel?: RunModel;
  workItem: string;
  /** The method context's repository directory, when it has one. */
  repoDir: string | undefined;
}

/** What a publish came to, for the write's output and its logged status. */
export interface PublishOutcome {
  instance: string;
  outcome: "published" | "failed" | "timed_out" | "not_run";
  /** Why it failed or did not run. */
  reason?: string;
  /** timed_out: the bound it ran past, in seconds (90 for the child swamp
   * when left out). */
  seconds?: number;
}

/** Runs one publish; the real one runs swamp, tests give their own. */
export type PublishRunner = (
  call: PublishCall,
) => Promise<Omit<PublishOutcome, "instance">>;

/** What the real runner does outside itself, for tests. */
export interface PublishSeams {
  execPath(): string;
  env(): Record<string, string>;
  /** What a directory is: no swamp repository, or one whose datastore a
   * second process may write while the method runs, or a v3 one. */
  repoKind(dir: string): Promise<RepoKind>;
  spawn(
    binary: string,
    args: string[],
    env: Record<string, string>,
    signal: AbortSignal,
  ): Promise<{ code: number; stdout: string; stderr: string }>;
  timeoutMs: number;
}

/** What the method's repository directory is. A v3 datastore takes one
 * writing process at a time, so a child cannot write it while the method
 * runs, except through the serve that holds it. */
export type RepoKind = "none" | "repo" | "v3";

/** Where the child swamp publishes, or why it cannot. */
export type Route =
  | { args: string[]; drop: string[]; fromWorker: boolean }
  | { notRun: string };

/**
 * Where the child swamp publishes:
 *
 * - the method's own repository, when it has one a second process may write;
 * - the serve SWAMP_SERVE_URL names, for a v3 datastore (one writing process
 *   at a time: only the serve running the method can take the publish too)
 *   and for a method on an enrolled worker, whose repository directory is an
 *   empty dispatch directory. A step on a worker sees the worker process's
 *   own environment, so it is set on the worker host: the serve does not pass
 *   its SWAMP_ variables to a dispatch, and swamp gives a step none of the
 *   worker's credentials, so a serve that needs a token refuses the call and
 *   the write reports that.
 *
 * With neither, the write cannot publish and says so.
 */
export function publishRoute(
  repoDir: string | undefined,
  kind: RepoKind,
  env: Record<string, string>,
): Route {
  if (repoDir !== undefined && kind === "repo") {
    // The repository, and only it: settings that name another repository or
    // a server would send the publish elsewhere (cue worktrees export
    // SWAMP_REPO_DIR, for one).
    return {
      args: ["--repo-dir", repoDir],
      drop: [
        "SWAMP_REPO_DIR",
        "SWAMP_WORKFLOWS_DIR",
        "SWAMP_SERVE_URL",
        "SWAMP_SERVER_URL",
      ],
      fromWorker: false,
    };
  }
  const fromWorker = repoDir === undefined || kind === "none";
  const server = env.SWAMP_SERVE_URL;
  if (server !== undefined && server !== "") {
    return {
      args: ["--server", server],
      drop: ["SWAMP_REPO_DIR", "SWAMP_WORKFLOWS_DIR"],
      fromWorker,
    };
  }
  return {
    notRun: fromWorker
      ? "this write ran with no swamp repository (on an enrolled " +
        "worker) and no SWAMP_SERVE_URL to publish through: set it on the " +
        "worker host, or run @swamp/stagecraft/publish in an unplaced step " +
        "after the write"
      : "this repository's datastore is v3, which one process writes at a " +
        "time, and this method has no runModel to publish in its own " +
        "process: run publish after it, or run writes through a serve with " +
        "SWAMP_SERVE_URL set in its environment",
  };
}

/** What a failed publish from a worker adds: the step that still publishes. */
export const ON_A_WORKER = " (from a worker: run @swamp/stagecraft/publish " +
  "in an unplaced step after the write)";

/** The first failure a workflow run's JSON names, else its last words. */
export function failureReason(stdout: string, stderr: string): string {
  const found: string[] = [];
  const walk = (value: unknown): void => {
    if (found.length > 0 || value === null || typeof value !== "object") {
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    const record = value as Record<string, unknown>;
    // A workflow run's JSON names a failed step's error as errorMessage.
    const error = record.error ?? record.errorMessage;
    if (record.status === "failed" && typeof error === "string") {
      found.push(error);
      return;
    }
    Object.values(record).forEach(walk);
  };
  try {
    walk(JSON.parse(stdout));
  } catch {
    // Not one JSON document: fall back to the text.
  }
  if (found.length > 0) return oneLine(found[0]);
  const text = stderr.trim() !== "" ? stderr : stdout;
  const lines = text.trim().split("\n").filter((l) => l.trim() !== "");
  // swamp's error envelope, perhaps after a banner line (--server prints
  // "Remote <url>" first) or a workflow's step events, one JSON line each:
  // the last line-leading brace that starts a document holding an error.
  const starts = [...text.matchAll(/(^|\n)\{/g)].map((m) =>
    m.index + m[1].length
  );
  for (const start of starts.reverse()) {
    try {
      const parsed = JSON.parse(text.slice(start)) as { error?: unknown };
      if (typeof parsed.error === "string") return oneLine(parsed.error);
    } catch {
      // Not a whole document from here.
    }
  }
  return oneLine(lines.at(-1) ?? "publish failed with no output");
}

function oneLine(text: string): string {
  const first = text.trim().split("\n")[0] ?? "";
  return first.length > 300 ? `${first.slice(0, 297)}...` : first;
}

/** Whether a repository's .swamp.yaml configures a v3 datastore: a
 * `format: 3` inside its top-level `datastore:` block. */
export function datastoreIsV3(swampYaml: string): boolean {
  const lines = swampYaml.split("\n");
  const start = lines.findIndex((l) => /^datastore:\s*$/.test(l));
  if (start === -1) return false;
  for (const line of lines.slice(start + 1)) {
    if (/^\S/.test(line)) break;
    if (/^\s+format:\s*["']?3["']?\s*$/.test(line)) return true;
  }
  return false;
}

const decoder = new TextDecoder();

/** What a directory is, read from its .swamp.yaml: no swamp repository (an
 * enrolled worker's empty dispatch directory, for one), or a repository. */
export async function repoKindOf(dir: string): Promise<RepoKind> {
  let text: string;
  try {
    text = await Deno.readTextFile(`${dir}/.swamp.yaml`);
  } catch {
    return "none";
  }
  return datastoreIsV3(text) ? "v3" : "repo";
}

export const realSeams: PublishSeams = {
  execPath: () => Deno.execPath(),
  env: () => Deno.env.toObject(),
  repoKind: repoKindOf,
  spawn: async (binary, args, env, signal) => {
    const out = await new Deno.Command(binary, {
      args,
      env,
      clearEnv: true,
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
      signal,
    }).output();
    return {
      code: out.code,
      stdout: decoder.decode(out.stdout),
      stderr: decoder.decode(out.stderr),
    };
  },
  timeoutMs: PUBLISH_TIMEOUT_MS,
};

/** The runner a write publishes with. A tracker stagecraft ships, where the
 * method has its repository, publishes in the write's own process through
 * runModel: on a v3 datastore that is the one process that may write, and
 * it is quicker everywhere. A tracker written as a separate extension runs
 * publish-work-item with the swamp binary running this method, on the
 * repository or through SWAMP_SERVE_URL, and so does a write on an enrolled
 * worker (runModel is not available there). On a v3 datastore with no
 * SWAMP_SERVE_URL a child has nowhere to go, so the publisher's own publish
 * runs in this process through runModel instead (swamp-club #4996); swamp
 * refuses that for a tracker installed from another collective, and the
 * write says it did not publish. */
export function swampPublishRunner(
  seams: PublishSeams = realSeams,
): PublishRunner {
  return async (call) => {
    const kind = call.repoDir === undefined
      ? "none"
      : await seams.repoKind(call.repoDir);
    if (
      isShippedKind(call.kind) && call.runModel !== undefined &&
      kind !== "none"
    ) {
      return await publishInProcess(call.runModel, call);
    }
    const env = seams.env();
    if (
      call.runModel !== undefined && kind === "v3" &&
      (env.SWAMP_SERVE_URL ?? "") === ""
    ) {
      // A tracker written as a separate extension, on a v3 datastore with no
      // serve to take a child's publish: the publisher's own publish, in
      // this process (swamp-club #4996).
      return await publishInProcess(call.runModel, call);
    }
    const binary = seams.execPath();
    const name = binary.split(/[\\/]/).at(-1) ?? "";
    if (/^deno(\.exe)?$/i.test(name)) {
      return {
        outcome: "not_run",
        reason: "this method is not running under swamp, so there is no " +
          "swamp to publish with: run publish",
      };
    }
    const route = publishRoute(call.repoDir, kind, env);
    if ("notRun" in route) return { outcome: "not_run", reason: route.notRun };
    const childEnv = Object.fromEntries(
      Object.entries(env).filter(([k]) => !route.drop.includes(k)),
    );
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), seams.timeoutMs);
    try {
      const out = await seams.spawn(
        binary,
        [
          "workflow",
          "run",
          PUBLISH_WORK_ITEM_WORKFLOW,
          ...route.args,
          "--input",
          `tracker=${call.instance}`,
          "--input",
          `workItem=${call.workItem}`,
          "--json",
        ],
        childEnv,
        controller.signal,
      );
      if (controller.signal.aborted) return { outcome: "timed_out" };
      if (out.code === 0) return { outcome: "published" };
      const reason = failureReason(out.stdout, out.stderr);
      // Through a serve from a worker: a serve that needs a token refuses a
      // step, which swamp gives no credential, so say what publishes then.
      return {
        outcome: "failed",
        reason: route.fromWorker ? `${reason}${ON_A_WORKER}` : reason,
      };
    } catch (error) {
      if (controller.signal.aborted) return { outcome: "timed_out" };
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

/**
 * Publish through runModel: the tracker's own publish method, in this
 * process. runModel cannot be stopped from here, so the publish bounds
 * itself (swamp-club #4983): each request at PUBLISH_REQUEST_TIMEOUT_MS and
 * the whole publish at PUBLISH_IN_PROCESS_LIMIT_MS, past which it cuts off
 * the request in flight and fails with PUBLISH_LIMIT_REACHED. A failure
 * comes back as a value, and the write is committed already.
 */
async function publishInProcess(
  runModel: RunModel,
  call: PublishCall,
): Promise<Omit<PublishOutcome, "instance">> {
  const failed = (message: string): Omit<PublishOutcome, "instance"> => {
    if (message.includes(PUBLISH_LIMIT_REACHED)) {
      return {
        outcome: "timed_out",
        seconds: Math.round(PUBLISH_IN_PROCESS_LIMIT_MS / 1000),
      };
    }
    // runModel gives the publisher's own message: the marker leads it, so a
    // tracker failure that quotes the words stays a failure.
    if (message.startsWith(PUBLISH_NOT_RUN)) {
      return {
        outcome: "not_run",
        reason:
          `${
            oneLine(message.slice(PUBLISH_NOT_RUN.length))
          }: run publish after the write, or run writes through a serve ` +
          "with SWAMP_SERVE_URL set in its environment",
      };
    }
    return { outcome: "failed", reason: oneLine(message) };
  };
  try {
    const result = await runModel({
      definition: call.instance,
      method: PUBLISH_METHOD,
      arguments: {
        workItem: call.workItem,
        quiet: true,
        timeLimit: PUBLISH_IN_PROCESS_LIMIT_MS / 1000,
        requestTimeout: PUBLISH_REQUEST_TIMEOUT_MS / 1000,
      },
    });
    return result.ok
      ? { outcome: "published" }
      : failed(result.error?.message ?? "publish failed");
  } catch (error) {
    return failed(error instanceof Error ? error.message : String(error));
  }
}

/** A write's line for each publish it ran. */
export function publishLines(outcomes: PublishOutcome[]): string[] {
  const child = Math.round(PUBLISH_TIMEOUT_MS / 1000);
  return outcomes.map((o) => {
    const seconds = o.seconds ?? child;
    switch (o.outcome) {
      case "published":
        return `published to tracker '${o.instance}'`;
      case "failed":
        return `publish to tracker '${o.instance}' failed: ${o.reason}`;
      case "timed_out":
        return `publish to tracker '${o.instance}' did not finish in ` +
          `${seconds}s; the next publish carries on from what it delivered`;
      case "not_run":
        return `not published to tracker '${o.instance}': ${o.reason}`;
    }
  });
}
