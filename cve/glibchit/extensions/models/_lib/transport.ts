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

/**
 * Running the read-only probe on a target: locally, or in a Docker container
 * (a running one, or one started from an image for the scan). The probe is a
 * POSIX shell script fed on stdin to `sh -s`, so the same script works on
 * every transport.
 *
 * @module
 */

import { analyze, parseProbe, type TargetKind } from "./analysis.ts";
import { PROBE_SCRIPT } from "./probe.ts";
import type { Status } from "./schemas.ts";

export type Logger = {
  info: (msg: string) => void;
  debug: (msg: string) => void;
};

export type Transport =
  | { kind: "local" }
  | { kind: "docker"; container: string };

export type RunResult = { stdout: string; stderr: string; exitCode: number };

export const DEFAULT_TIMEOUT_MS = 120_000;
export const TIMEOUT_EXIT = 124;
export const NOT_FOUND_EXIT = 127;

export function present(val: string | undefined): string | undefined {
  return val && val.length > 0 ? val : undefined;
}

/** Rejects a Docker reference docker could read as an option. */
export function assertSafeDockerRef(label: string, value: string): void {
  if (!/^[A-Za-z0-9][A-Za-z0-9._/:@-]*$/.test(value)) {
    throw new Error(`Refusing unsafe ${label} ${JSON.stringify(value)}`);
  }
}

/** A running container when one is named, else the local machine. */
export function buildTransport(g: { dockerContainer?: string }): Transport {
  const container = present(g.dockerContainer);
  if (container) {
    assertSafeDockerRef("dockerContainer", container);
    return { kind: "docker", container };
  }
  return { kind: "local" };
}

export function targetLabel(g: { dockerContainer?: string }): string {
  const container = present(g.dockerContainer);
  // The full name: a prefix could collide (app-production-1 / -2).
  if (container) return `docker-${container}`;
  return "localhost";
}

/** Runs argv with optional stdin, killing it after timeoutMs. */
export async function runArgv(
  cmd: string[],
  timeoutMs: number,
  stdin?: string,
): Promise<RunResult> {
  const signal = AbortSignal.timeout(timeoutMs);
  let child: Deno.ChildProcess;
  try {
    // swamp-quality-ignore deno-command
    child = new Deno.Command(cmd[0], {
      args: cmd.slice(1),
      stdin: stdin !== undefined ? "piped" : "null",
      stdout: "piped",
      stderr: "piped",
      signal,
    }).spawn();
  } catch (err) {
    if (err instanceof Deno.errors.NotFound) {
      return {
        stdout: "",
        stderr: `${cmd[0]}: command not found`,
        exitCode: NOT_FOUND_EXIT,
      };
    }
    throw err;
  }
  if (stdin !== undefined) {
    const writer = child.stdin.getWriter();
    await writer.write(new TextEncoder().encode(stdin)).catch(() => {});
    await writer.close().catch(() => {});
  }
  const { code, stdout, stderr } = await child.output();
  const out = new TextDecoder().decode(stdout).trim();
  const err = new TextDecoder().decode(stderr).trim();
  if (signal.aborted) {
    return {
      stdout: out,
      stderr: `timed out after ${timeoutMs / 1000}s${err ? `: ${err}` : ""}`,
      exitCode: TIMEOUT_EXIT,
    };
  }
  return { stdout: out, stderr: err, exitCode: code };
}

/** A target the probe cannot run on at all: no shell, or nothing to keep a
 * scan container alive. The scan records it as unknown instead of failing. */
export class TargetUnscannable extends Error {}

/**
 * Whether docker's error says the `sh` or `sleep` it was asked to run does
 * not exist in the target. Only those two: any other missing file (the
 * daemon socket, a container's working directory) is a real failure and
 * must not be recorded as an unscannable target.
 */
export function missingExecutable(text: string): boolean {
  return /exec: "?(sh|sleep)"?: (executable file not found|no such file or directory)|"(sh|sleep)": executable file not found/i
    .test(text);
}

/**
 * The shell that reads the probe on stdin, under the target's own `timeout`
 * when it has one. Killing the local `sh` or the `docker exec` client stops
 * neither the probe's `find` children (which hold the output open) nor the
 * probe inside a container; `timeout` stops them on the target itself, a
 * little before the caller gives up. GNU `timeout` kills the probe's whole
 * process group; BusyBox's kills the probe's shell, which ends the scan, and
 * a `find` it started finishes on its own. Without a working `timeout` the
 * probe runs as before.
 */
export function guardedShell(timeoutMs: number): string[] {
  const secs = Math.max(5, Math.floor(timeoutMs / 1000) - 10);
  return [
    "sh",
    "-c",
    `if timeout 5 true >/dev/null 2>&1; then exec timeout -s KILL ${secs} sh -s; fi; exec sh -s`,
  ];
}

/** Wraps a shell script so it runs on the chosen transport, via `sh -s`. */
export function probeCommand(
  t: Transport,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): string[] {
  switch (t.kind) {
    case "local":
      return guardedShell(timeoutMs);
    case "docker":
      return ["docker", "exec", "-i", t.container, ...guardedShell(timeoutMs)];
  }
}

export type Runner = (
  script: string,
  timeoutMs?: number,
) => Promise<RunResult>;

export function makeRunner(t: Transport, logger: Logger): Runner {
  return (script: string, timeoutMs = DEFAULT_TIMEOUT_MS) => {
    const cmd = probeCommand(t, timeoutMs);
    logger.debug(`run: ${cmd.join(" ")}`);
    return runArgv(cmd, timeoutMs, script);
  };
}

/** How startDockerImage and stopContainer run docker; tests stub it. */
export type DockerOptions = {
  /** The argv prefix that runs docker (default `["docker"]`). */
  docker?: string[];
  /** Limit for `docker pull` when the image is not present yet. */
  pullTimeoutMs?: number;
  /** Limit for `docker run` itself, which is quick once the image is local. */
  runTimeoutMs?: number;
  /** Pause before removing a failed container a second time. */
  retryDelayMs?: number;
};

export const PULL_TIMEOUT_MS = 600_000;
export const RETRY_DELAY_MS = 3_000;

/**
 * Starts a container from an image so its glibc can be probed, and returns its
 * name. The image is pulled first, under its own limit, so `docker run` does
 * not time out on a slow pull. The name is chosen up front, so a run that
 * fails or times out can still be removed; after a timeout the removal is
 * repeated after a pause in case the daemon finished creating it late.
 */
export async function startDockerImage(
  image: string,
  logger: Logger,
  opts: DockerOptions = {},
): Promise<string> {
  assertSafeDockerRef("dockerImage", image);
  const docker = opts.docker ?? ["docker"];
  const present = await runArgv(
    [...docker, "image", "inspect", image],
    DEFAULT_TIMEOUT_MS,
  );
  if (present.exitCode !== 0) {
    logger.info(`Pulling image ${image}`);
    const pull = await runArgv(
      [...docker, "pull", image],
      opts.pullTimeoutMs ?? PULL_TIMEOUT_MS,
    );
    if (pull.exitCode !== 0) {
      throw new Error(`docker pull failed: ${pull.stderr || pull.stdout}`);
    }
  }
  const name = `glibchit-scan-${crypto.randomUUID().slice(0, 12)}`;
  logger.info(`Starting container ${name} from image ${image}`);
  const res = await runArgv(
    [
      ...docker,
      "run",
      "-d",
      "--rm",
      "--name",
      name,
      "--entrypoint",
      "sleep",
      image,
      "3600",
    ],
    opts.runTimeoutMs ?? DEFAULT_TIMEOUT_MS,
  );
  if (res.exitCode !== 0) {
    await stopContainer(name, logger, opts);
    // A timed-out run may still be finishing in the daemon: remove it again.
    if (res.exitCode === TIMEOUT_EXIT) {
      await new Promise((r) =>
        setTimeout(r, opts.retryDelayMs ?? RETRY_DELAY_MS)
      );
      await stopContainer(name, logger, opts);
    }
    if (missingExecutable(res.stderr)) {
      throw new TargetUnscannable(
        "the image has no sleep to keep a scan container running (a distroless image?)",
      );
    }
    throw new Error(`docker run failed: ${res.stderr || res.stdout}`);
  }
  return name;
}

export async function stopContainer(
  container: string,
  logger: Logger,
  opts: DockerOptions = {},
): Promise<void> {
  const docker = opts.docker ?? ["docker"];
  logger.info(`Stopping container ${container}`);
  await runArgv([...docker, "rm", "-f", container], DEFAULT_TIMEOUT_MS)
    .catch(() => {});
}

/** Runs the probe and grades the result. */
export async function scanTarget(
  run: Runner,
  target: string,
  targetKind: TargetKind,
): Promise<Status> {
  const res = await run(PROBE_SCRIPT);
  if (!res.stdout.includes("GLIBCHIT_DONE=1")) {
    // docker exec prints the OCI runtime's error on stdout, not stderr.
    if (missingExecutable(`${res.stdout}\n${res.stderr}`)) {
      throw new TargetUnscannable(
        "the target has no sh to run the probe (a distroless image?)",
      );
    }
    throw new Error(
      `probe did not complete on ${target} (exit ${res.exitCode})${
        res.stderr ? `: ${res.stderr}` : ""
      }`,
    );
  }
  const facts = parseProbe(res.stdout);
  return analyze(facts, { target, targetKind });
}
