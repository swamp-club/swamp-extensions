// Copyright (C) 2026 Elder Swamp Club, Inc.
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

import { basename, dirname, join } from "jsr:@std/path@1.1.4";
import { resolveAuthKey } from "./agent_runner/auth.ts";
import { detectPlatform } from "./agent_runner/platform.ts";
import { getProvider } from "./agent_runner/providers/registry.ts";
import { type AgentOutput, runAgent } from "./agent_runner/runner.ts";
import { runSupervised } from "./agent_runner/supervise.ts";
import { type AttemptFolder, Attempts } from "./attempts.ts";
import { Checkout, requireNotTemporary } from "./checkout.ts";
import { parseSubject, subjectKey } from "./factory/subject.ts";
import {
  type Job,
  type Outcome,
  type Usage,
  UsageSchema,
  type WorkerContext,
} from "./factory_slot/worker.ts";
import type { Settings } from "./settings.ts";

const TRAILER = "Factory-Subject: ";
/** What setup gets of the environment: no secret that swamp was given. */
const ENVIRONMENT = [
  ...["PATH", "HOME", "USER", "SHELL", "TMPDIR", "LANG", "LC_ALL"],
  ...["XDG_CONFIG_HOME", "XDG_DATA_HOME", "XDG_CACHE_HOME"],
];
const TAIL = 500;

type AgentJob = Job<Settings>;

const signalOf = ({ signal }: WorkerContext) =>
  signal ?? new AbortController().signal;

const tailOf = (text: string) => text.trim().slice(-TAIL);

/** The checkout at the lease's path, which nobody else can mean as well. */
async function open(workspace: string): Promise<Checkout> {
  const real = await Deno.realPath(workspace).catch(() => undefined);
  if (!real) throw new Error(`There is no workspace at "${workspace}"`);
  const own = join(
    await Deno.realPath(dirname(workspace)),
    basename(workspace),
  );
  if (real !== own) {
    throw new Error(
      `The workspace "${workspace}" is a link, so another lease could be for the same folder`,
    );
  }
  await requireNotTemporary(real);
  return await Checkout.open(real);
}

/** Runs the team's setup command, which must leave nothing git would commit. */
async function runSetup(
  { setup }: Settings,
  files: string,
  timeLimitMs: number,
  signal: AbortSignal,
): Promise<void> {
  if (!setup) return;
  const [command, ...args] = setup;
  const { code, stdout, stderr, timedOut } = await runSupervised(command, {
    args,
    cwd: files,
    env: Object.fromEntries(ENVIRONMENT.flatMap((name) => {
      const value = Deno.env.get(name);
      return value === undefined ? [] : [[name, value]];
    })),
    platform: detectPlatform(),
    signal,
    timeLimitMs,
    endLeftovers: true,
  });
  signal.throwIfAborted();
  if (timedOut) throw new Error("Setup used up all of budget.minutes");
  if (code !== 0) {
    throw new Error(
      `Setup ended with exit code ${code}: ${tailOf(stderr) || tailOf(stdout)}`,
    );
  }
}

function promptFor({ settings: { prompt, scope }, plan }: AgentJob): string {
  return [
    "Carry out the plan below in the current directory, all of it and nothing else.",
    `Change only files that match: ${
      scope.join(", ")
    }. If you change any other file, all of your work is refused.`,
    "Do not commit. What you leave in the files is committed for you.",
    ...(prompt ? [prompt] : []),
    `The plan:\n\n${plan}`,
  ].join("\n\n");
}

/** Why the agent's work does not count, if it does not. */
function problemWith(output: AgentOutput): string | undefined {
  const { stoppedBy, capacityStop, exitCode, stderr, stdout } = output;
  if (stoppedBy === "cost") return "The agent was stopped at budget.usd";
  if (stoppedBy === "time") return "The agent was stopped at budget.minutes";
  if (capacityStop) {
    return `The agent stopped on a usage limit or an overloaded API. Try again later: ${
      tailOf(stdout) || tailOf(stderr)
    }`;
  }
  if (exitCode !== 0) {
    return `The agent ended with exit code ${exitCode}: ${
      tailOf(stderr) || tailOf(stdout)
    }`;
  }
}

/**
 * Where the CLI is kept. On a remote worker swamp gives each run a new
 * temporary folder, which is no place for it: it would be fetched every time,
 * and another agent's sandbox could write to it.
 */
async function cliFolder(
  checkout: Checkout,
  context: WorkerContext,
): Promise<string> {
  const repository = await Deno.realPath(context.repoDir ?? Deno.cwd());
  return checkout.dir.startsWith(`${repository}/`)
    ? repository
    : join(dirname(checkout.dir), ".agent-cli");
}

/**
 * Fetches the CLI unless it is there. A slow network must not use up the lease
 * while an agent is at work, so this comes before it, and counts as its time.
 */
async function fetchCli(
  { agent }: Settings,
  folder: string,
  timeLimitMs: number,
  signal: AbortSignal,
): Promise<void> {
  const limit = AbortSignal.timeout(timeLimitMs);
  try {
    await getProvider(agent.provider).ensureBinary(
      agent.version,
      `${folder}/.swamp/agent-runner/bin`,
      detectPlatform(),
      AbortSignal.any([signal, limit]),
    );
  } catch (error) {
    if (!limit.aborted) throw error;
    throw new Error(
      `Fetching the ${agent.provider} CLI ${agent.version} used up all of budget.minutes. No agent was started`,
    );
  }
}

async function runTheAgent(
  job: AgentJob,
  cli: string,
  files: string,
  timeLimitMs: number,
  context: WorkerContext,
): Promise<AgentOutput> {
  const { settings } = job;
  const { agent, budget, effort, model } = settings;
  const say =
    (level: "debug" | "info" | "warning" | "error") => (message: string) =>
      context.logger?.[level](message);
  // Codex writes its last message to a file, outside the clone.
  const outputs = await Deno.makeTempDir({ prefix: "factory-worker-" });
  try {
    return await runAgent({
      globalArgs: agent,
      prompt: promptFor(job),
      model,
      effort,
      repoDir: cli,
      workingDir: files,
      additionalDirs: [],
      outputPath: getProvider(agent.provider).writesFinalMessage
        ? join(outputs, "output.txt")
        : "",
      readOnly: false,
      persistSession: false,
      sandbox: "required",
      ...(budget.usd === undefined ? {} : { maxCostUsd: budget.usd }),
      timeLimitMinutes: timeLimitMs / 60_000,
      providerConfig: {},
      logger: {
        debug: say("debug"),
        info: say("info"),
        warn: say("warning"),
        error: say("error"),
      },
      signal: signalOf(context),
    });
  } finally {
    await Deno.remove(outputs, { recursive: true }).catch(() => {});
  }
}

function messageFor({ title, subject }: AgentJob): string {
  // deno-lint-ignore no-control-regex
  const line = (title ?? "").replaceAll(/[\x00-\x1f\x7f\s]+/g, " ").trim();
  return `${
    line.slice(0, 72) || "Carry out the plan"
  }\n\n${TRAILER}${subject}\n`;
}

/** What came of the work stands, also when its folder cannot be removed. */
async function endFolder(
  folder: AttemptFolder,
  keep: boolean,
  { logger }: WorkerContext,
): Promise<void> {
  await folder.end({ keep }).catch((error) =>
    logger?.warning(`An attempt was not cleaned up: ${error}`)
  );
}

/** Goes on with work whose commit was made before it was cut off. */
async function finish(
  job: AgentJob,
  checkout: Checkout,
  { commit, about }: { commit: string; about: Record<string, unknown> },
  folder: AttemptFolder,
): Promise<Outcome> {
  const { parent, message } = await checkout.describe(commit);
  if (message.trimEnd().split("\n").at(-1) !== `${TRAILER}${job.subject}`) {
    throw new Error(
      `${commit} is kept for "${job.subject}", and is not for it`,
    );
  }
  const changes = await checkout.requireAllowed(
    parent,
    commit,
    job.settings.scope,
  );
  await job.requireLease();
  await checkout.moveTo(parent, commit, folder.staging);
  const usage = UsageSchema.safeParse(about.usage);
  return {
    ran: false,
    ...(typeof about.model === "string" ? { model: about.model } : {}),
    done: { commit, parent, paths: changes.map(({ path }) => path) },
    earlier: {
      attempt: Number(about.attempt),
      ...(usage.success ? { usage: usage.data } : {}),
    },
  };
}

/** The number of the last attempt for a plan that this workspace knows. */
export async function started(
  workspace: string,
  subject: string,
): Promise<number> {
  const checkout = await open(workspace);
  return await checkout.started(await subjectKey(parseSubject(subject)));
}

/**
 * One attempt: an agent works in a clone made for it, and what it leaves there
 * becomes a commit. Only this worker ever writes to the checkout.
 */
export async function perform(
  job: AgentJob,
  context: WorkerContext,
): Promise<Outcome> {
  const { settings, item, subject } = job;
  const checkout = await open(job.workspace);
  const attempts = new Attempts(checkout.dir, context.definition.name);
  await attempts.tidy();
  const name = await subjectKey(parseSubject(subject));
  const kept = await checkout.kept(name);
  if (kept) {
    const folder = await attempts.start(job.attempt);
    try {
      return await finish(job, checkout, kept, folder);
    } finally {
      await endFolder(folder, false, context);
    }
  }

  await job.requireStart();
  // Before setup, so a missing key costs no time.
  resolveAuthKey(getProvider(settings.agent.provider), settings.agent);
  await checkout.requireClean();
  const head = await checkout.head();
  const base = await checkout.base(item);
  if (settings.setup) {
    await checkout.requireInputs(base, head, settings.setupInputs ?? []);
  }
  const end = Date.now() + settings.budget.minutes * 60_000;
  const left = () => {
    const ms = end - Date.now();
    if (ms <= 0) throw new Error("All of budget.minutes was used up");
    return ms;
  };

  const cli = await cliFolder(checkout, context);
  await fetchCli(settings, cli, left(), signalOf(context));

  let ran = false;
  let output: AgentOutput | undefined;
  const used = () => {
    const usage: Usage | undefined = output?.usage && { ...output.usage };
    const model = output?.usage?.model ?? settings.model;
    return { ran, ...(usage ? { usage } : {}), ...(model ? { model } : {}) };
  };
  const folder = await attempts.start(job.attempt);
  let keep = true;
  try {
    const { work, index, staging } = folder;
    await checkout.repository.clone(head, work);
    await runSetup(settings, work, left(), signalOf(context));
    const unchanged = await checkout.snapshot(work, index, head);
    const made = await checkout.changes(head, unchanged);
    if (made.length > 0) {
      throw new Error(
        `Setup changed files that git would commit, such as "${
          made[0].path
        }". Have git ignore them`,
      );
    }

    const limit = left();
    await checkout.start(name, job.attempt);
    ran = true;
    output = await runTheAgent(job, cli, work, limit, context);
    signalOf(context).throwIfAborted();
    const problem = problemWith(output);
    if (problem) throw new Error(problem);

    const tree = await checkout.snapshot(work, index, head);
    const changes = await checkout.requireAllowed(head, tree, settings.scope);
    const commit = await checkout.commit(
      tree,
      head,
      messageFor(job),
      context.definition.name,
    );
    await job.requireLease();
    const { ran: _, ...about } = used();
    await checkout.keep(name, commit, { ...about, attempt: job.attempt });
    // From here on the work is safe, and another attempt only finishes it.
    keep = false;
    await checkout.moveTo(head, commit, staging);
    return {
      ...used(),
      done: { commit, parent: head, paths: changes.map(({ path }) => path) },
    };
  } catch (error) {
    const why = (error as Error).message;
    return {
      ...used(),
      failed: keep ? `${why}. Its files are in "${folder.work}"` : why,
    };
  } finally {
    await endFolder(folder, keep, context);
  }
}

/** Removes what this worker's attempts left. */
export async function tidy(
  workspace: string,
  context: WorkerContext,
): Promise<void> {
  // The checkout itself may be gone by now.
  const parent = await Deno.realPath(dirname(workspace)).catch(() => undefined);
  if (parent === undefined) return;
  await new Attempts(
    join(parent, basename(workspace)),
    context.definition.name,
  ).tidy();
}
