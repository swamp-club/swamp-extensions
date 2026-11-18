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
import { buildWindowsProbe } from "./probe_windows.ts";
import { cmdLine, runOverWindowsSsh, type SshSession } from "./windows_ssh.ts";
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
/** "powershell" runs the command as a script read from stdin (Windows). */
export type Shell = "sh" | "powershell" | "pwsh";
export type Runner = (
  command: string,
  timeoutMs?: number,
  shell?: Shell,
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

/** Ends a PowerShell script sent on stdin. */
export const POWERSHELL_END = "# swamp-probe-end";

/**
 * Windows command lines are too short for the probe, so a small launcher reads
 * it from stdin. The launcher stops at POWERSHELL_END rather than at EOF, which
 * Windows OpenSSH can lose, and is passed base64-encoded so cmd.exe and
 * PowerShell login shells leave it alone.
 */
const POWERSHELL_LAUNCHER = [
  "$b = New-Object Text.StringBuilder",
  `while ($true) { $l = [Console]::In.ReadLine(); if ($null -eq $l -or $l -eq '${POWERSHELL_END}') { break }; [void]$b.AppendLine($l) }`,
  "Invoke-Expression $b.ToString()",
].join("\n");

function encodePowerShell(script: string): string {
  let bin = "";
  for (let i = 0; i < script.length; i++) {
    const c = script.charCodeAt(i);
    bin += String.fromCharCode(c & 0xff, c >> 8);
  }
  return btoa(bin);
}

function psArgvFor(exe: string): string[] {
  return [
    exe,
    "-NoProfile",
    "-NonInteractive",
    "-EncodedCommand",
    encodePowerShell(POWERSHELL_LAUNCHER),
  ];
}

/** PowerShell 7 (pwsh): has the .NET AVX-512 intrinsic for the CPU gate. */
export const PWSH_ARGV = psArgvFor("pwsh");
/** Windows PowerShell 5.1 (powershell): the CPU gate falls back to unknown. */
export const POWERSHELL_ARGV = psArgvFor("powershell");

function psArgv(shell: Shell): string[] {
  return shell === "pwsh" ? PWSH_ARGV : POWERSHELL_ARGV;
}

/**
 * One ssh session on a Windows controller: ssh runs under cmd.exe with its
 * stdio in temporary files, which is the only way Windows OpenSSH exits
 * cleanly. A session that overruns has its whole process tree killed.
 */
function windowsSshSession(
  sshArgs: string[],
  logger: Logger,
  timeoutMs: number,
): SshSession {
  return async (remote, input) => {
    const dir = await Deno.makeTempDir({ prefix: "java4shell-ssh-" });
    try {
      const files = {
        input: input === undefined ? undefined : `${dir}\\in`,
        stdout: `${dir}\\out`,
        stderr: `${dir}\\err`,
      };
      if (files.input) await Deno.writeTextFile(files.input, input!);
      logger.debug(`ssh (via cmd.exe): ${remote.slice(0, 200)}`);
      // swamp-quality-ignore deno-command
      const child = new Deno.Command("cmd.exe", {
        args: ["/d", "/s", "/c", cmdLine(sshArgs, remote, files)],
        windowsRawArguments: true,
        stdin: "null",
        stdout: "null",
        stderr: "null",
      }).spawn();
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        // swamp-quality-ignore deno-command
        new Deno.Command("taskkill", {
          args: ["/T", "/F", "/PID", String(child.pid)],
          stdout: "null",
          stderr: "null",
        }).output().catch(() => {});
      }, timeoutMs);
      const status = await child.status;
      clearTimeout(timer);
      const stderr = await Deno.readTextFile(files.stderr).catch(() => "");
      if (timedOut) {
        return {
          stdout: new Uint8Array(),
          stderr: `timed out after ${timeoutMs / 1000}s${
            stderr.trim() ? `: ${stderr.trim()}` : ""
          }`,
          exitCode: TIMEOUT_EXIT,
        };
      }
      return {
        stdout: await Deno.readFile(files.stdout).catch(() => new Uint8Array()),
        stderr: stderr.trim(),
        exitCode: status.code,
      };
    } finally {
      await Deno.remove(dir, { recursive: true }).catch(() => {});
    }
  };
}

/**
 * The ssh command line. ssh runs its remote command through the user's login
 * shell, which may not be POSIX (fish, csh), so sh gets the script on stdin
 * (see wrapScript) instead of quoted in an argument. For a Windows target over
 * SSH, the remote command is the PowerShell launcher instead.
 */
export function sshArgv(args: string[], shell: Shell = "sh"): string[] {
  const remote = shell === "sh" ? "sh -s" : psArgv(shell).join(" ");
  return ["ssh", ...args, remote];
}

/**
 * A script for sh -s. Wrapping it in a function makes sh read all of it before
 * running anything, so no command it starts can consume the rest.
 */
export function wrapScript(script: string): string {
  return `j4s_main() {\n${script}\n}\nj4s_main </dev/null\n`;
}

export function makeRunner(transport: Transport, logger: Logger): Runner {
  return async (
    command: string,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    shell: Shell = "sh",
  ) => {
    const ps = shell === "powershell" || shell === "pwsh";
    const stdin = ps ? `${command}\n${POWERSHELL_END}\n` : undefined;
    const shArgv = ps ? psArgv(shell) : ["sh", "-c", command];
    logger.debug(
      `Running on ${transport.kind} (${shell}): ${command.slice(0, 200)}`,
    );
    switch (transport.kind) {
      case "image":
        return {
          stdout: "",
          stderr: `${transport.image} has no sh`,
          exitCode: NOT_FOUND_EXIT,
        };
      case "docker":
        return await runArgv(
          [
            "docker",
            "exec",
            ...(stdin !== undefined ? ["-i"] : []),
            transport.container,
            ...shArgv,
          ],
          timeoutMs,
          stdin,
        );
      case "ssh":
        if (Deno.build.os === "windows") {
          if (ps) {
            throw new Error(
              "Scanning a Windows host over SSH is not supported when swamp runs on Windows. Scan it with swamp running on that host (targetHost localhost), or over SSH from a Linux or macOS machine.",
            );
          }
          // Windows OpenSSH can't carry the probe over pipes; see windows_ssh.ts.
          return await runOverWindowsSsh(
            windowsSshSession(transport.args, logger, timeoutMs),
            command,
          );
        }
        return await runArgv(
          sshArgv(transport.args, shell),
          timeoutMs,
          ps ? stdin : wrapScript(command),
        );
      default:
        return await runArgv(shArgv, timeoutMs, stdin);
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
    // A Windows host: the sh probe cannot see its layout, or there is no sh at
    // all. Prefer PowerShell 7 (pwsh), which has the .NET AVX-512 intrinsic the
    // CPU gate needs; fall back to Windows PowerShell 5.1, where the gate is
    // left unknown. The probe prints the same facts either way.
    const winProbe = buildWindowsProbe(opts.searchPaths);
    r = await run(winProbe, DEFAULT_TIMEOUT_MS, "pwsh");
    if (!r.stdout.includes("HOSTNAME|")) {
      r = await run(winProbe, DEFAULT_TIMEOUT_MS, "powershell");
    }
    probe = "powershell";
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
