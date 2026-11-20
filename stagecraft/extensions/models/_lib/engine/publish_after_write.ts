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
// A work-item write that committed journal events runs the shipped
// publish-work-item workflow on each tracker instance with events waiting,
// in a separate swamp process: the swamp binary running the method, on the
// same repository. The engine still calls no tracker and imports no tracker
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
        "time, so nothing can publish while the write runs: run publish " +
        "after it, or run writes through a serve with SWAMP_SERVE_URL set " +
        "in its environment",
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
    if (record.status === "failed" && typeof record.error === "string") {
      found.push(record.error);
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
  // "Remote <url>" first).
  const brace = text.indexOf("{");
  if (brace !== -1) {
    try {
      const parsed = JSON.parse(text.slice(brace)) as { error?: unknown };
      if (typeof parsed.error === "string") return oneLine(parsed.error);
    } catch {
      // Text, not the error envelope.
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
 * it is quicker everywhere. A tracker written as a separate extension
 * (runModel refuses another extension's model) and a write on an enrolled
 * worker (runModel is not available there) run publish-work-item with the
 * swamp binary running this method instead. */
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
    const binary = seams.execPath();
    const name = binary.split(/[\\/]/).at(-1) ?? "";
    if (/^deno(\.exe)?$/i.test(name)) {
      return {
        outcome: "not_run",
        reason: "this method is not running under swamp, so there is no " +
          "swamp to publish with: run publish",
      };
    }
    const env = seams.env();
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
 * process. It cannot be stopped part-way, so a slow tracker holds the write
 * as long as its adapter waits (Linear and the Lab bound each request at
 * 30 s); a failure comes back as a value, and the write is committed already.
 */
async function publishInProcess(
  runModel: RunModel,
  call: PublishCall,
): Promise<Omit<PublishOutcome, "instance">> {
  try {
    const result = await runModel({
      definition: call.instance,
      method: PUBLISH_METHOD,
      arguments: { workItem: call.workItem, quiet: true },
    });
    return result.ok ? { outcome: "published" } : {
      outcome: "failed",
      reason: oneLine(result.error?.message ?? "publish failed"),
    };
  } catch (error) {
    return {
      outcome: "failed",
      reason: oneLine(error instanceof Error ? error.message : String(error)),
    };
  }
}

/** A write's line for each publish it ran. */
export function publishLines(outcomes: PublishOutcome[]): string[] {
  const seconds = Math.round(PUBLISH_TIMEOUT_MS / 1000);
  return outcomes.map((o) => {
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
