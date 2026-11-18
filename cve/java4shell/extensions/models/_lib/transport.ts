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
 * Running the probe on a target: locally, over SSH, in a Docker container, or
 * in a container started from an image. Images and containers without sh
 * (distroless and slim runtime images) are checked by running their own java
 * directly. This version scans Linux and macOS targets; Windows is reported as
 * not checked.
 *
 * @module
 */

import { analyze, parseProbe, type ProbeFacts } from "./analysis.ts";
import { buildShProbe } from "./probe_sh.ts";
import type { Status } from "./schemas.ts";

export type Logger = {
  info: (msg: string) => void;
  debug: (msg: string) => void;
};

export type Transport =
  | { kind: "local" }
  | { kind: "ssh"; args: string[] }
  | { kind: "docker"; container: string }
  /** An image with no sh: nothing runs but its own java. */
  | { kind: "image"; image: string };

export type RunResult = { stdout: string; stderr: string; exitCode: number };
export type Runner = (
  command: string,
  timeoutMs?: number,
) => Promise<RunResult>;
/** Runs one program with arguments inside a container, with no shell. */
export type Exec = (argv: string[], timeoutMs?: number) => Promise<RunResult>;

export function present(val: string | undefined): string | undefined {
  return val && val.length > 0 ? val : undefined;
}

export function isLocalHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

/** Rejects a Docker container or image reference docker could read as an option. */
export function assertSafeDockerRef(label: string, value: string): void {
  if (!/^[A-Za-z0-9][A-Za-z0-9._/:@-]*$/.test(value)) {
    throw new Error(`Refusing unsafe ${label} ${JSON.stringify(value)}`);
  }
}

export function buildTransport(g: {
  targetHost: string;
  sshUser: string;
  sshKey?: string;
  dockerContainer?: string;
}): Transport {
  const container = present(g.dockerContainer);
  if (container) {
    assertSafeDockerRef("dockerContainer", container);
    return { kind: "docker", container };
  }
  if (isLocalHost(g.targetHost)) return { kind: "local" };
  const args = [
    "-o",
    "BatchMode=yes",
    "-o",
    "StrictHostKeyChecking=accept-new",
    "-o",
    "ConnectTimeout=10",
  ];
  if (present(g.sshKey)) args.push("-i", g.sshKey!);
  args.push("--", `${g.sshUser}@${g.targetHost}`);
  return { kind: "ssh", args };
}

export function targetLabel(
  g: { targetHost: string; dockerContainer?: string },
): string {
  const container = present(g.dockerContainer);
  if (container) return `docker-${container.slice(0, 12)}`;
  return g.targetHost;
}

export const DEFAULT_TIMEOUT_MS = 180_000;
export const UPGRADE_TIMEOUT_MS = 1_800_000;
export const DIRECT_TIMEOUT_MS = 30_000;
export const TIMEOUT_EXIT = 124;
export const NOT_FOUND_EXIT = 127;

const PIPE_GRACE_MS = 2_000;

function collect(
  stream: ReadableStream<Uint8Array>,
): (graceMs: number) => Promise<string> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  const finished = (async () => {
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) return;
        chunks.push(value);
      }
    } catch {
      // Cancelled below.
    }
  })();
  return async (graceMs: number) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      finished,
      new Promise((resolve) => (timer = setTimeout(resolve, graceMs))),
    ]);
    clearTimeout(timer);
    await reader.cancel().catch(() => {});
    const bytes = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
    let offset = 0;
    for (const c of chunks) {
      bytes.set(c, offset);
      offset += c.length;
    }
    return new TextDecoder().decode(bytes).trim();
  };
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
  const stdoutText = collect(child.stdout);
  const stderrText = collect(child.stderr);
  if (stdin !== undefined) {
    const writer = child.stdin.getWriter();
    await writer.write(new TextEncoder().encode(stdin)).catch(() => {});
    await writer.close().catch(() => {});
  }
  const status = await child.status;
  const [stdout, stderr] = await Promise.all([
    stdoutText(PIPE_GRACE_MS),
    stderrText(PIPE_GRACE_MS),
  ]);
  if (signal.aborted) {
    return {
      stdout,
      stderr: `timed out after ${timeoutMs / 1000}s${
        stderr ? `: ${stderr}` : ""
      }`,
      exitCode: TIMEOUT_EXIT,
    };
  }
  return { stdout, stderr, exitCode: status.code };
}

/** The ssh command line: sh reads the script on stdin, not as an argument. */
export function sshArgv(args: string[]): string[] {
  return ["ssh", ...args, "sh -s"];
}

/**
 * A script for sh -s. Wrapping it in a function makes sh read all of it before
 * running anything, so no command it starts can consume the rest.
 */
export function wrapScript(script: string): string {
  return `j4s_main() {\n${script}\n}\nj4s_main </dev/null\n`;
}

export function makeRunner(transport: Transport, logger: Logger): Runner {
  return async (command: string, timeoutMs = DEFAULT_TIMEOUT_MS) => {
    logger.debug(`Running on ${transport.kind}: ${command.slice(0, 200)}`);
    switch (transport.kind) {
      case "image":
        return {
          stdout: "",
          stderr: `${transport.image} has no sh`,
          exitCode: NOT_FOUND_EXIT,
        };
      case "docker":
        return await runArgv(
          ["docker", "exec", transport.container, "sh", "-c", command],
          timeoutMs,
        );
      case "ssh":
        if (Deno.build.os === "windows") {
          throw new Error(
            "Scanning over SSH is not supported when swamp runs on Windows in this version. Scan from a Linux or macOS machine.",
          );
        }
        return await runArgv(
          sshArgv(transport.args),
          timeoutMs,
          wrapScript(command),
        );
      default:
        return await runArgv(["sh", "-c", command], timeoutMs);
    }
  };
}

/** Environment that must not reach a runtime asked for its version. */
const CLEAN_ENV = [
  "JAVA_TOOL_OPTIONS=",
  "_JAVA_OPTIONS=",
  "JDK_JAVA_OPTIONS=",
  "JAVA_OPTS=",
];

export function makeExec(transport: Transport, logger: Logger): Exec | null {
  if (transport.kind !== "docker" && transport.kind !== "image") return null;
  return async (argv: string[], timeoutMs = DIRECT_TIMEOUT_MS) => {
    logger.debug(`Running directly in ${transport.kind}: ${argv.join(" ")}`);
    const env = CLEAN_ENV.flatMap((e) => ["-e", e]);
    const cmd = transport.kind === "docker"
      ? ["docker", "exec", ...env, transport.container, ...argv]
      : [
        "docker",
        "run",
        "--rm",
        "--network",
        "none",
        `--pids-limit=${SCAN_CONTAINER_PIDS_LIMIT}`,
        ...env,
        "--entrypoint",
        argv[0],
        transport.image,
        ...argv.slice(1),
      ];
    return await runArgv(cmd, timeoutMs);
  };
}

export const SCAN_CONTAINER_PIDS_LIMIT = 256;

export const DOCKER_NO_SH =
  /exec: "?sh"?: (executable file not found|stat sh|no such file)|"sh": executable file not found|\bsh: (no such file|not found)/i;

export async function startDockerImage(
  image: string,
  logger: Logger,
): Promise<Transport & { started: boolean }> {
  assertSafeDockerRef("dockerImage", image);
  const out = await runArgv([
    "docker",
    "run",
    "-d",
    "--network",
    "none",
    `--pids-limit=${SCAN_CONTAINER_PIDS_LIMIT}`,
    "--entrypoint",
    "sh",
    image,
    "-c",
    "sleep 3600",
  ], UPGRADE_TIMEOUT_MS);
  const containerId = out.stdout.split("\n").pop()?.trim() ?? "";
  if (out.exitCode !== 0) {
    if (/^[0-9a-f]{12,}$/.test(containerId)) {
      await stopContainer(containerId, logger);
    }
    if (DOCKER_NO_SH.test(out.stderr)) {
      logger.info(`${image} has no sh; checking its java directly`);
      return { kind: "image", image, started: false };
    }
    throw new Error(`Failed to start container from ${image}: ${out.stderr}`);
  }
  logger.info(`Started container ${containerId.slice(0, 12)} from ${image}`);
  const exited = await containerExit(containerId, image);
  if (exited) {
    await stopContainer(containerId, logger);
    if (DOCKER_NO_SH.test(exited)) {
      return { kind: "image", image, started: false };
    }
    throw new Error(exited);
  }
  return { kind: "docker", container: containerId, started: true };
}

export function containerExitMessage(
  image: string,
  state: string,
  logs: string,
): string | null {
  const [running, exitCode] = state.trim().split(/\s+/);
  if (running === "true") return null;
  const tail = logs.trim().split("\n").slice(-5).join("; ");
  let msg = `The container started from ${image} exited${
    exitCode ? ` with code ${exitCode}` : ""
  }${tail ? `: ${tail}` : ""}`;
  if (
    /cannot fork|fork: (retry|resource temporarily unavailable)/i.test(tail)
  ) {
    msg +=
      ". It ran out of processes: check the container engine's pids limit (rootless podman with the docker CLI)";
  }
  return msg;
}

async function containerExit(
  containerId: string,
  image: string,
): Promise<string | null> {
  const state = await runArgv([
    "docker",
    "inspect",
    "--format",
    "{{.State.Running}} {{.State.ExitCode}}",
    containerId,
  ], DEFAULT_TIMEOUT_MS);
  if (state.exitCode !== 0) {
    return `The container started from ${image} is gone: ${state.stderr}`;
  }
  const logs = await runArgv(
    ["docker", "logs", "--tail", "20", containerId],
    DEFAULT_TIMEOUT_MS,
  );
  return containerExitMessage(image, state.stdout, logs.stdout + logs.stderr);
}

export async function withContainerExit(
  err: unknown,
  containerId: string,
  image: string,
): Promise<unknown> {
  const exited = await containerExit(containerId, image);
  if (!exited) return err;
  const message = err instanceof Error ? err.message : String(err);
  return new Error(`${message}. ${exited}`);
}

export async function stopContainer(containerId: string, logger: Logger) {
  await runArgv(["docker", "rm", "-f", containerId], DEFAULT_TIMEOUT_MS);
  logger.info(`Removed container ${containerId.slice(0, 12)}`);
}

export async function entrypointOf(target: string): Promise<string[]> {
  const r = await runArgv([
    "docker",
    "inspect",
    "--format",
    "{{json .Config.Entrypoint}}",
    target,
  ], DEFAULT_TIMEOUT_MS);
  try {
    const v: unknown = JSON.parse(r.stdout);
    return Array.isArray(v) ? v.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

/**
 * The probe for a container without sh: run its java with -version and
 * -XshowSettings:properties, which name the vendor, version and os.arch. The
 * AVX-512 flags cannot be read without sh, so the CPU gate is left unknown.
 */
export async function directProbe(
  exec: Exec,
  label: string,
  entrypoint: string[],
): Promise<string> {
  const ep = entrypoint[0] ?? "";
  const named = /\/?java$/.test(ep) ? [ep] : [];
  const candidates = [
    ...named,
    "java",
    "/opt/java/openjdk/bin/java",
    "/usr/local/openjdk/bin/java",
    "/usr/lib/jvm/default-jvm/bin/java",
  ];
  const seen = new Set<string>();
  let arch = "";
  let jdkLine = "";
  for (const bin of candidates) {
    if (seen.has(bin)) continue;
    seen.add(bin);
    const ver = await exec([bin, "-version"]);
    if (ver.exitCode !== 0 || !/version/i.test(ver.stderr + ver.stdout)) {
      continue;
    }
    const settings = await exec([bin, "-XshowSettings:properties", "-version"]);
    const text = `${settings.stderr}\n${settings.stdout}`;
    // Sanitize every field from the container's own output: a "|", CR or LF in
    // a vendor string must not shift the "|"-separated JDK line's fields.
    const san = (s: string) => s.replace(/[\r\n|]/g, " ").trim();
    const prop = (k: string) =>
      san(
        text.match(new RegExp(`${k.replace(/\./g, "\\.")}\\s*=\\s*(.+)`))
          ?.[1] ??
          "",
      );
    arch ||= prop("os.arch");
    const vout = san(
      `${(ver.stderr + " " + ver.stdout)} ${prop("java.vendor")} ${
        prop("java.vm.name")
      } ${prop("java.vendor.version")}`,
    );
    const jv = prop("java.version") ||
      san((ver.stderr + ver.stdout).match(/version "([^"]+)"/)?.[1] || "");
    jdkLine = `JDK|${san(bin)}|container||${prop("java.vendor")}|${
      prop("java.vendor.version")
    }|${jv}|${vout}`;
    break;
  }
  // Identity tags (ARCH, CPUKNOWN) come before the JDK line, since parseProbe
  // ignores an identity tag printed after the first non-identity line.
  const lines = [
    `HOSTNAME|${label}`,
    "KERNEL|Linux",
    "INCONTAINER|1",
    `ARCH|${arch || "unknown"}`,
    "CPUKNOWN|0",
  ];
  if (jdkLine) lines.push(jdkLine);
  lines.push("PROCSCOPE|none", "END|1");
  return lines.join("\n");
}

/** How a Windows host reports a missing "sh". */
const NO_SH =
  /is not recognized as (an internal or external command|(the|a) name of a cmdlet)/;
const WINDOWS_SH = /^KERNEL\|(MINGW|MSYS|CYGWIN)/m;

/** Runs the probe through a runner and analyzes the result. */
export async function scanTarget(
  run: Runner,
  exec: Exec | null,
  target: string,
  opts: {
    inContainer: boolean;
    searchPaths: string[];
    container?: string;
    entrypoint?: (target: string) => Promise<string[]>;
  },
): Promise<{ status: Status; facts: ProbeFacts }> {
  const posix = opts.searchPaths.filter((p) => p.startsWith("/"));
  let probe: Status["probe"] = "sh";
  let r = await run(buildShProbe(posix));
  if (
    exec && !r.stdout.includes("HOSTNAME|") &&
    (r.exitCode === NOT_FOUND_EXIT || r.exitCode === 126 ||
      DOCKER_NO_SH.test(r.stderr))
  ) {
    const ep = await (opts.entrypoint ?? entrypointOf)(
      opts.container ?? target,
    );
    r = {
      stdout: await directProbe(exec, target, ep),
      stderr: "",
      exitCode: 0,
    };
    probe = "direct";
  } else if (/\bssh: (command not found|No such file)/i.test(r.stderr)) {
    // The local ssh binary is missing, not a Windows remote host.
    throw new Error(
      `Cannot reach ${target}: the local ssh client is not installed (${
        r.stderr.trim().slice(0, 120)
      }). Install OpenSSH and scan again.`,
    );
  } else if (
    WINDOWS_SH.test(r.stdout) ||
    (!r.stdout.includes("HOSTNAME|") &&
      (NO_SH.test(r.stderr + r.stdout) || r.exitCode === NOT_FOUND_EXIT))
  ) {
    throw new Error(
      `${target} looks like a Windows host. This version of @swamp/cve/java4shell scans Linux and macOS; scan Windows JVMs by running swamp on the host itself or check them by hand.`,
    );
  }
  if (!r.stdout.includes("HOSTNAME|")) {
    throw new Error(
      `Cannot execute commands on ${target}: ${
        r.stderr || `probe produced no output (exit ${r.exitCode})`
      }`,
    );
  }
  const facts = parseProbe(r.stdout);
  if (!facts.complete) {
    throw new Error(
      `Incomplete scan of ${target}: the probe stopped before finishing (exit ${r.exitCode}${
        r.stderr ? `, ${r.stderr}` : ""
      })`,
    );
  }
  return {
    status: analyze(facts, target, { inContainer: opts.inContainer, probe }),
    facts,
  };
}
