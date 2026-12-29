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
 * Argv assembly + process orchestration for fleet operations.
 *
 * Transport / auth matrix (kept here so future readers don't have to
 * reverse-engineer it):
 *
 *   kind=ssh,  auth=key      → ssh/scp/rsync with -i / agent, multiplexed
 *                              over ControlMaster.
 *   kind=ssh,  auth=password → same, wrapped in `sshpass -e`; the password
 *                              is fed via the SSHPASS env var (never argv,
 *                              never SendEnv — it must not reach the remote).
 *   kind=tailscale           → `tailscale ssh -- user@host <ssh args>`;
 *                              ControlMaster is bypassed entirely. The
 *                              tailscale CLI defines no flags and rejects
 *                              any before the destination, but hands every
 *                              argument after it to the system ssh, which
 *                              parses options after the host. So all ssh
 *                              options (SendEnv, -N/-L, sshExtraArgs) go
 *                              after the destination (#2561, #2604).
 *                              Copies use scp with
 *                              `ProxyCommand=tailscale nc %h %p`.
 *
 * Every spawn goes through `Deno.Command(bin, { args })`. The only local
 * `sh -c` are the constant scripts that hold the per-call ssh-agent or key
 * directory (see identities.ts); values reach them as arguments, never as
 * script text.
 * Option values are guarded against newlines/NUL at schema time (see
 * schemas.ts) so a host record can't smuggle extra `-o` flags.
 *
 * @module
 */

import type { EffectiveHost, EffectiveTransport } from "./hosts.ts";
import type { OkExitCodes } from "./schemas.ts";
import {
  effectiveHostKeyPolicy,
  type HostKeyArgv,
  usesPerCallKnownHosts,
} from "./host_keys.ts";

const SSHPASS_ENV_VAR = "SSHPASS";

/**
 * Is `code` an acceptable exit status under `okExitCodes`?
 *
 * The single source of truth for "did this host succeed", shared by the
 * fail-fast decision here and by `throwOnHostFailures` in operations.ts —
 * the two must never disagree about which exits count as failures.
 *
 * `okExitCodes` undefined reproduces the historical rule exactly: only 0
 * succeeds. A null `code` means the process never exited normally (killed by
 * a signal, or failed to spawn); that is a failure regardless of
 * `okExitCodes`, and callers detect it via `signal`/`error` before consulting
 * this predicate.
 */
export function isExitAllowed(
  code: number | null,
  okExitCodes: OkExitCodes | undefined,
): boolean {
  if (code === null) return false;
  if (okExitCodes === undefined) return code === 0;
  if (okExitCodes === "any") return true;
  return okExitCodes.includes(code);
}

/** Narrow an EffectiveTransport to its ssh variant. */
type SshEffective = Extract<EffectiveTransport, { kind: "ssh" }>;

/** Binaries the runner shells out to. Comes from globalArgs. */
export interface RunnerBinaries {
  ssh: string;
  scp: string;
  rsync: string;
  tailscale: string;
  sshpass: string;
}

/** Everything argv assembly needs that isn't on the host itself. */
export interface ArgvContext {
  binaries: RunnerBinaries;
  /** ControlPath for this host (ssh only). Absent → no multiplexing. */
  controlPath?: string;
  /** Extra env keys (method + host merged) to forward via SendEnv. */
  sendEnvKeys: string[];
  /**
   * Per-call known_hosts for a pinned/tofu host. Required for those
   * policies — argv assembly refuses to build without it rather than fall
   * back to the runner's defaults.
   */
  hostKey?: HostKeyArgv;
  /**
   * Force a fresh connection (ControlMaster=no, ControlPath=none) even if
   * the runner's ssh_config multiplexes — used by `repin`, where an existing
   * master must not answer for the key being re-pinned.
   */
  noMultiplex?: boolean;
}

// ---------------------------------------------------------------------------
// SSH option assembly
// ---------------------------------------------------------------------------

/**
 * Host-key options for an ssh-transport host.
 *
 * pinned/tofu verify only against the per-call file under a fixed alias:
 * GlobalKnownHostsFile=/dev/null keeps /etc/ssh/ssh_known_hosts from widening
 * the pin (`/dev/null` works on every OpenSSH, `none` does not),
 * UpdateHostKeys=no stops ssh rewriting the file, and CheckHostIP=no stops
 * IP entries being added or warned about; VerifyHostKeyDNS=no stops SSHFP
 * records counting as a key source, and KnownHostsCommand=none does the same
 * for a KnownHostsCommand in the runner's ssh_config (when the client knows
 * the keyword — see `probeKnownHostsCommand`). Emitted before `extraOptions`
 * and taking precedence over the config files, so ssh's first-value-wins
 * rule means neither extraOptions nor the runner's ssh_config can loosen the
 * policy.
 *
 * With no policy, the historical strictHostKeyChecking/knownHostsFile
 * emission is unchanged.
 */
export function hostKeyOpts(
  t: SshEffective,
  hostKey: HostKeyArgv | undefined,
): string[] {
  const policy = effectiveHostKeyPolicy(t);
  if (usesPerCallKnownHosts(policy)) {
    if (hostKey === undefined) {
      throw new Error(
        `hostKeyPolicy '${policy}' needs a per-call known_hosts file; none was prepared`,
      );
    }
    const o = [
      "-o",
      `StrictHostKeyChecking=${hostKey.strict ? "yes" : "accept-new"}`,
      "-o",
      `UserKnownHostsFile=${hostKey.knownHostsFile}`,
      "-o",
      "GlobalKnownHostsFile=/dev/null",
      "-o",
      "UpdateHostKeys=no",
      "-o",
      "CheckHostIP=no",
      "-o",
      `HostKeyAlias=${hostKey.alias}`,
      // SSHFP records are another key source.
      "-o",
      "VerifyHostKeyDNS=no",
    ];
    // KnownHostsCommand (OpenSSH 8.5+) is another. `none` is a fatal unknown
    // option on older clients such as RHEL 8's OpenSSH 8.0, so it is emitted
    // only when the probe found the keyword; an older client cannot read
    // KnownHostsCommand from the runner's ssh_config either.
    if (hostKey.neutraliseKnownHostsCommand) {
      o.push("-o", "KnownHostsCommand=none");
    }
    return o;
  }
  const o: string[] = [];
  if (policy === "accept-new") {
    o.push("-o", "StrictHostKeyChecking=accept-new");
    if (t.knownHostsFile !== undefined) {
      o.push("-o", `UserKnownHostsFile=${t.knownHostsFile}`);
    }
    return o;
  }
  if (policy === "insecure") {
    return [
      "-o",
      "StrictHostKeyChecking=no",
      "-o",
      "UserKnownHostsFile=/dev/null",
    ];
  }
  if (t.strictHostKeyChecking !== undefined) {
    o.push("-o", `StrictHostKeyChecking=${t.strictHostKeyChecking}`);
  }
  if (t.knownHostsFile !== undefined) {
    o.push("-o", `UserKnownHostsFile=${t.knownHostsFile}`);
  }
  return o;
}

/**
 * Build the `-o Key=Value` (and `-i`, `-J`, `-p`) option list shared by
 * ssh/scp for an ssh-transport host. `portFlag` differs: ssh uses `-p`,
 * scp uses `-P`.
 */
function sshCommonOpts(
  t: SshEffective,
  ctx: ArgvContext,
  portFlag: "-p" | "-P",
): string[] {
  const o: string[] = [];

  if (ctx.noMultiplex) {
    o.push("-o", "ControlMaster=no");
    o.push("-o", "ControlPath=none");
  } else if (ctx.controlPath && t.controlMaster.enabled) {
    o.push("-o", "ControlMaster=auto");
    o.push("-o", `ControlPath=${ctx.controlPath}`);
    o.push("-o", `ControlPersist=${t.controlMaster.persistSec}`);
  }

  o.push("-o", `ConnectTimeout=${t.connectTimeoutSec}`);
  if (t.serverAliveIntervalSec !== undefined) {
    o.push("-o", `ServerAliveInterval=${t.serverAliveIntervalSec}`);
  }
  o.push(...hostKeyOpts(t, ctx.hostKey));
  if (t.identityAgent !== undefined) {
    o.push("-o", `IdentityAgent=${t.identityAgent}`);
  }
  if (t.identitiesOnly !== undefined) {
    o.push("-o", `IdentitiesOnly=${t.identitiesOnly ? "yes" : "no"}`);
  }
  if (t.proxyCommand !== undefined) {
    o.push("-o", `ProxyCommand=${t.proxyCommand}`);
  }
  for (const key of ctx.sendEnvKeys) {
    o.push("-o", `SendEnv=${key}`);
  }
  for (const extra of t.extraOptions) {
    o.push("-o", extra);
  }
  if (t.proxyJump !== undefined) o.push("-J", t.proxyJump);
  if (t.identityFile !== undefined) o.push("-i", t.identityFile);
  o.push(portFlag, String(t.port));

  return o;
}

/** `user@address` or bare `address` when no user is set. */
function destination(host: EffectiveHost): string {
  const user = host.transport.user;
  return user ? `${user}@${host.address}` : host.address;
}

/**
 * `tailscale ssh -- <dest> [sshExtraArgs...] [sshArgs...]` for a
 * tailscale-transport host. `tailscale ssh` consumes the leading `--`
 * and passes everything after the destination to the system ssh, which
 * still parses options that follow the host. Nothing but the binary,
 * `ssh` and `--` may precede the destination: the tailscale CLI rejects
 * any flag there (`flag provided but not defined`).
 */
export function tailscaleSshArgv(
  host: EffectiveHost,
  tailscaleBinary: string,
  sshArgs: readonly string[],
): string[] {
  if (host.transport.kind !== "tailscale") {
    throw new Error("tailscaleSshArgv called for non-tailscale host");
  }
  return [
    tailscaleBinary,
    "ssh",
    "--",
    destination(host),
    ...host.transport.sshExtraArgs,
    ...sshArgs,
  ];
}

/**
 * Wrap an argv in `sshpass -e` when the host uses password auth. The
 * password itself is delivered out-of-band via the SSHPASS env var (see
 * spawnEnv), so it never appears in the returned argv.
 */
export function maybeWrapSshpass(
  host: EffectiveHost,
  argv: string[],
  ctx: ArgvContext,
): string[] {
  if (
    host.transport.kind === "ssh" &&
    host.transport.auth.kind === "password"
  ) {
    return [ctx.binaries.sshpass, "-e", ...argv];
  }
  return argv;
}

// ---------------------------------------------------------------------------
// Remote command shaping
// ---------------------------------------------------------------------------

/** Single-quote a string for a POSIX shell, escaping embedded quotes. */
export function posixQuote(s: string): string {
  return "'" + s.replaceAll("'", "'\\''") + "'";
}

/**
 * Space-separated words the remote login shell passes through verbatim:
 * no operators, redirects, quoting, expansion, or globbing. `=` may appear
 * inside a word but not start one (zsh expands `=cmd` to a command path).
 */
const PLAIN_WORDS_RE =
  /^[\w./:@%+,-][\w./:@%+,=-]*( [\w./:@%+,-][\w./:@%+,=-]*)*$/;

/** A name the shell can expand as `$NAME`. */
const SHELL_IDENTIFIER_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

/**
 * The main variables sudo deliberately resets or strips (`secure_path`,
 * `env_reset`, `env_delete`). Re-exporting the unprivileged user's value into
 * the root shell would undo that, so these are never carried across. Not
 * sudo's full `env_delete` list: the caller already controls the root
 * `sh -c`, so this guards against accidental overrides, not escalation.
 */
const SUDO_RESET_KEYS = new Set([
  "PATH",
  "HOME",
  "SHELL",
  "IFS",
  "ENV",
  "BASH_ENV",
]);
const SUDO_RESET_PREFIX_RE = /^(LD_|DYLD_)/;

/**
 * Run `command` under `sudo -n` when sudo is requested.
 *
 * The remote side hands the command string to the login shell, so a bare
 * `sudo -n -- <command>` only escalates the first simple command — anything
 * after `;`, `&&`, `|`, a redirect, or an expansion is handled by the
 * unprivileged shell (#2336). Commands containing shell syntax are therefore
 * wrapped as `sudo -n -- sh -c '<command>'` so the escalated shell parses the
 * whole line. Plain word lists keep the bare prefix: sudo already receives
 * the full command, and sudoers rules scoped to a specific binary keep
 * matching.
 *
 * Wrapping moves expansion into the escalated shell, where sudo's
 * `env_reset` has already dropped the variables forwarded via SendEnv. Each
 * `envKeys` entry the command references (`$K`, `${K...}`) is re-exported
 * through `env "K=$K"`, which the unprivileged login shell expands before
 * sudo runs — the same expansion it performed before wrapping, and a form
 * sh, bash, zsh, fish and csh all parse. Unreferenced keys are left out:
 * the re-exported values become part of sudo's command line (its log and
 * the remote process list), and a host-level secret the command never uses
 * must not land there. Keys that are not shell identifiers cannot be referenced as `$K`
 * and are skipped, so no key reaches the command line unquoted; the main
 * keys sudo resets on purpose (PATH, LD_*, ...) are skipped too. The login
 * shell is assumed POSIX-compatible, as for posixQuote.
 */
export function applySudo(
  command: string,
  sudo: boolean | undefined,
  envKeys: readonly string[] = [],
): string {
  if (!sudo) return command;
  if (PLAIN_WORDS_RE.test(command)) return `sudo -n -- ${command}`;
  const passthrough = envKeys
    .filter((k) =>
      SHELL_IDENTIFIER_RE.test(k) && !SUDO_RESET_KEYS.has(k) &&
      !SUDO_RESET_PREFIX_RE.test(k) && referencesVariable(command, k)
    )
    .map((k) => `"${k}=$${k}" `)
    .join("");
  const env = passthrough === "" ? "" : `env ${passthrough}`;
  return `sudo -n -- ${env}sh -c ${posixQuote(command)}`;
}

/**
 * Whether `command` expands `$name` / `${name...}`. `name` is already a shell
 * identifier, so it is safe to embed in the pattern.
 */
function referencesVariable(command: string, name: string): boolean {
  return new RegExp(`\\$\\{?#?${name}(?![A-Za-z0-9_])`).test(command);
}

/**
 * The interpreter invocation for `script`, optionally sudo-wrapped. The
 * script body is streamed over stdin; we never embed it in argv.
 */
export function scriptRemoteCommand(
  interpreter: "sh" | "bash" | "python3",
  sudo: boolean | undefined,
): string {
  // `-s` makes sh/bash read the program from stdin; python3 reads stdin
  // when given `-`. The trailing `--` (sh/bash) ends option parsing.
  const base = interpreter === "python3" ? "python3 -" : `${interpreter} -s --`;
  return applySudo(base, sudo);
}

/**
 * The remote command for exec's `argv` form: every element POSIX-quoted, so
 * the remote shell passes each through literally. Under sudo the quoted
 * vector follows `sudo -n --` directly — it carries no shell syntax for an
 * unprivileged shell to act on, so the `sh -c` wrapping applySudo needs for
 * free-form commands is unnecessary, and sudoers rules scoped to the binary
 * keep matching.
 */
export function argvRemoteCommand(
  argv: readonly string[],
  sudo: boolean | undefined,
): string {
  const joined = argv.map(posixQuote).join(" ");
  return sudo ? `sudo -n -- ${joined}` : joined;
}

// ---------------------------------------------------------------------------
// atomic copy
// ---------------------------------------------------------------------------

/**
 * Hidden staging path next to `dst`, so the final `mv` is a same-directory
 * rename (atomic). `token` must be unpredictable — the name lands in a
 * directory other users may be able to list.
 */
export function stagingPath(dst: string, token: string): string {
  const slash = dst.lastIndexOf("/");
  const dir = slash >= 0 ? dst.slice(0, slash + 1) : "";
  const base = slash >= 0 ? dst.slice(slash + 1) : dst;
  return `${dir}.${base}.swamp-${token}`;
}

export interface AtomicFinalize {
  staging: string;
  dst: string;
  mode?: string;
  owner?: string;
  sha256?: string;
  /**
   * The local source's mode, for a dst that does not exist yet. Finalize
   * keeps only its permission bits and applies the remote umask, as scp does.
   */
  defaultMode?: string;
}

// Positional args keep every caller-supplied value out of the script text.
// The EXIT trap removes the staging file on any failure; after a successful
// mv it is already gone and `rm -f` is a no-op.
//
// The rename replaces dst's inode, so unlike a plain scp (which writes into
// the existing file) nothing carries over by itself. Finalize therefore:
// refuses a symlink or directory at dst (mv would replace the link, or move
// the file into the directory); keeps an existing dst's owner unless `owner`
// is given — warning on stderr, not failing, when the ssh user may not chown;
// and keeps an existing dst's mode unless `mode` is given. A new file gets
// what scp would give it: the local source's permission bits (no
// setuid/setgid/sticky) less the remote umask. That is worked out one octal
// digit at a time: a single digit reads the same in any base, so it does not
// rely on the shell parsing a leading 0 as octal (mksh does not). chown runs
// before chmod because chown clears setuid/setgid. `stat` is tried GNU-style,
// then BSD-style.
const ATOMIC_FINALIZE_SCRIPT = [
  "set -e",
  "s=$1; d=$2; m=$3; o=$4; h=$5; dm=$6",
  `trap 'rm -f -- "$s"' EXIT`,
  'if [ -L "$d" ]; then echo "swamp-copy: destination is a symlink: $d" >&2; exit 5; fi',
  'if [ -d "$d" ]; then echo "swamp-copy: destination is a directory: $d" >&2; exit 4; fi',
  'if [ -n "$h" ]; then',
  '  if command -v sha256sum >/dev/null 2>&1; then a=$(sha256sum < "$s");' +
  ' else a=$(shasum -a 256 < "$s"); fi',
  "  a=${a%% *}",
  '  if [ "$a" != "$h" ]; then echo "swamp-copy: sha256 mismatch: expected $h, got $a" >&2; exit 3; fi',
  "fi",
  'if [ -n "$o" ]; then chown -- "$o" "$s"',
  'elif [ -e "$d" ]; then',
  '  eo=$(stat -c %u:%g -- "$d" 2>/dev/null || stat -f %u:%g -- "$d")',
  '  chown -- "$eo" "$s" 2>/dev/null ||' +
  ' echo "swamp-copy: warning: could not keep owner $eo of $d; pass owner to set it" >&2',
  "fi",
  'if [ -z "$m" ] && [ -e "$d" ]; then',
  '  m=$(stat -c %a -- "$d" 2>/dev/null || stat -f %Mp%Lp -- "$d")',
  "fi",
  'if [ -z "$m" ] && [ -n "$dm" ]; then',
  '  x=000$dm; x=${x#"${x%???}"}; k=000$(umask); k=${k#"${k%???}"}; m=',
  '  while [ -n "$x" ]; do',
  '    m=$m$(( ${x%"${x#?}"} & ~${k%"${k#?}"} & 7 ))',
  "    x=${x#?}; k=${k#?}",
  "  done",
  "fi",
  'if [ -n "$m" ]; then chmod -- "$m" "$s"; fi',
  'mv -f -- "$s" "$d"',
].join("\n");

/**
 * Remote command that creates the empty staging file as 0600 before the
 * upload, so its content is never readable by others while in flight (scp
 * writes into the existing file and keeps its mode). `set -C` refuses to
 * reuse anything already at the path.
 */
export function atomicPrepareCommand(staging: string): string {
  return `sh -c ${posixQuote('umask 077; set -C; : > "$1"')} swamp-copy ${
    posixQuote(staging)
  }`;
}

/** Remote command that chowns/chmods/verifies the staging file and renames it. */
export function atomicFinalizeCommand(f: AtomicFinalize): string {
  return [
    "sh",
    "-c",
    ATOMIC_FINALIZE_SCRIPT,
    "swamp-copy",
    f.staging,
    f.dst,
    f.mode ?? "",
    f.owner ?? "",
    f.sha256 ?? "",
    f.defaultMode ?? "",
  ].map((w, i) => (i < 2 ? w : posixQuote(w))).join(" ");
}

/** Best-effort removal of a staging file whose upload failed. */
export function atomicCleanupCommand(staging: string): string {
  return `rm -f -- ${posixQuote(staging)}`;
}

// ---------------------------------------------------------------------------
// exec / script argv
// ---------------------------------------------------------------------------

/**
 * Build argv for running `remoteCommand` on `host`. Used by exec and
 * script (script passes its interpreter invocation as remoteCommand and
 * streams the body via stdin).
 */
export function buildExecArgv(
  host: EffectiveHost,
  remoteCommand: string,
  ctx: ArgvContext,
): string[] {
  if (host.transport.kind === "tailscale") {
    const bin = host.transport.tailscaleBinary ?? ctx.binaries.tailscale;
    const sendEnv = ctx.sendEnvKeys.flatMap((k) => ["-o", `SendEnv=${k}`]);
    // The trailing `--` stops ssh parsing a `-`-leading command as options.
    return tailscaleSshArgv(host, bin, [...sendEnv, "--", remoteCommand]);
  }

  const t = host.transport;
  const argv = [
    ctx.binaries.ssh,
    ...sshCommonOpts(t, ctx, "-p"),
    "--",
    destination(host),
    remoteCommand,
  ];
  return maybeWrapSshpass(host, argv, ctx);
}

// ---------------------------------------------------------------------------
// copy argv (scp / rsync)
// ---------------------------------------------------------------------------

export interface CopySpec {
  src: string;
  dst: string;
  direction: "to" | "from";
  recursive?: boolean;
  useRsync?: boolean;
  /**
   * Keep the uploaded file private to its owner (atomic staging). scp keeps
   * the mode of the pre-created staging file; rsync replaces the file, so
   * it gets `--chmod=go=`.
   */
  privateUpload?: boolean;
}

/** Build the remote-qualified and local endpoints for a copy. */
function copyEndpoints(
  host: EffectiveHost,
  spec: CopySpec,
): { from: string; to: string } {
  const dest = destination(host);
  if (spec.direction === "to") {
    return { from: spec.src, to: `${dest}:${spec.dst}` };
  }
  return { from: `${dest}:${spec.src}`, to: spec.dst };
}

/** scp argv for an ssh-transport host. */
function buildScpArgv(
  host: EffectiveHost & { transport: SshEffective },
  spec: CopySpec,
  ctx: ArgvContext,
): string[] {
  const { from, to } = copyEndpoints(host, spec);
  // `-S` makes scp run sshBinary, as rsync's `-e` does, rather than the ssh
  // on PATH: the host-key options (KnownHostsCommand=none in particular)
  // were chosen for the client `probeKnownHostsCommand` checked.
  const argv = [
    ctx.binaries.scp,
    "-S",
    ctx.binaries.ssh,
    ...sshCommonOpts(host.transport, ctx, "-P"),
  ];
  if (spec.recursive) argv.push("-r");
  argv.push("--", from, to);
  return maybeWrapSshpass(host, argv, ctx);
}

/**
 * Quote a single argument for rsync's `-e` string parser. rsync splits on
 * spaces and supports single/double quotes (escaped by doubling, NOT by
 * backslash). See rsync `do_cmd()` in `main.c`.
 */
export function rsyncQuoteArg(s: string): string {
  if (s === "") return "''";
  if (!/[ '"]/.test(s)) return s;
  return "'" + s.replaceAll("'", "''") + "'";
}

/** rsync argv (over ssh) for an ssh-transport host. */
function buildRsyncArgv(
  host: EffectiveHost & { transport: SshEffective },
  spec: CopySpec,
  ctx: ArgvContext,
): string[] {
  const { from, to } = copyEndpoints(host, spec);
  const sshParts: string[] = [
    ctx.binaries.ssh,
    ...sshCommonOpts(host.transport, ctx, "-p"),
  ];

  const argv = [ctx.binaries.rsync];
  argv.push(spec.recursive ? "-az" : "-a");
  if (spec.privateUpload) argv.push("--chmod=go=");
  argv.push("-e", sshParts.map(rsyncQuoteArg).join(" "));
  argv.push("--", from, to);
  return maybeWrapSshpass(host, argv, ctx);
}

/** scp via tailscale netcat ProxyCommand. */
function buildTailscaleScpArgv(
  host: EffectiveHost,
  spec: CopySpec,
  ctx: ArgvContext,
): string[] {
  if (host.transport.kind !== "tailscale") {
    throw new Error("buildTailscaleScpArgv called for non-tailscale host");
  }
  const bin = host.transport.tailscaleBinary ?? ctx.binaries.tailscale;
  const { from, to } = copyEndpoints(host, spec);
  const argv = [
    ctx.binaries.scp,
    "-o",
    `ProxyCommand=${bin} nc %h %p`,
  ];
  if (spec.recursive) argv.push("-r");
  argv.push("--", from, to);
  return argv;
}

/** Dispatch copy argv by transport + rsync flag. */
export function buildCopyArgv(
  host: EffectiveHost,
  spec: CopySpec,
  ctx: ArgvContext,
): string[] {
  if (host.transport.kind === "tailscale") {
    return buildTailscaleScpArgv(host, spec, ctx);
  }
  const sshHost = host as EffectiveHost & { transport: SshEffective };
  return spec.useRsync
    ? buildRsyncArgv(sshHost, spec, ctx)
    : buildScpArgv(sshHost, spec, ctx);
}

// ---------------------------------------------------------------------------
// Spawn environment
// ---------------------------------------------------------------------------

/**
 * Compute the env map for a spawned process. Merges the method-supplied
 * env (forwarded to the remote via SendEnv) with the SSHPASS variable
 * (local-only) for password-auth hosts.
 *
 * The returned object is what `Deno.Command`'s `env` should be set to.
 * Note SSHPASS is intentionally NOT added to SendEnv keys — it must stay
 * local to sshpass and never travel to the remote.
 */
export function spawnEnv(
  host: EffectiveHost,
  forwardedEnv: Record<string, string>,
): Record<string, string> {
  const env: Record<string, string> = { ...forwardedEnv };
  if (
    host.transport.kind === "ssh" &&
    host.transport.auth.kind === "password"
  ) {
    env[SSHPASS_ENV_VAR] = host.transport.auth.password;
  }
  return env;
}

/**
 * The SendEnv key set for a host given a method-supplied env override.
 * Combines the host's own `env` map keys with the per-call override keys.
 * SSHPASS is never included.
 *
 * Keys that are not shell identifiers are dropped: ssh treats `*` and `?`
 * in a SendEnv pattern as wildcards, so a key such as `AWS_*` would send
 * every matching variable from the runner's own environment, not the
 * value in `env`.
 */
export function sendEnvKeys(
  host: EffectiveHost,
  methodEnv: Record<string, string> | undefined,
): string[] {
  const keys = new Set<string>(Object.keys(host.env));
  for (const k of Object.keys(methodEnv ?? {})) keys.add(k);
  return [...keys].filter((k) => SHELL_IDENTIFIER_RE.test(k)).sort();
}

/**
 * Build the forwarded env (host.env merged with method env). The method
 * env wins on key collision.
 */
export function forwardedEnv(
  host: EffectiveHost,
  methodEnv: Record<string, string> | undefined,
): Record<string, string> {
  return { ...host.env, ...(methodEnv ?? {}) };
}

// ---------------------------------------------------------------------------
// Process execution
// ---------------------------------------------------------------------------

/** A single process invocation request. */
export interface ExecRequest {
  command: string;
  args: string[];
  env: Record<string, string>;
  /** When set, piped to the child's stdin. */
  stdin?: string;
  /** When false, stdout/stderr inherit the runner's streams. */
  capture: boolean;
  /** Cancellation/timeout signal. */
  signal: AbortSignal;
  /**
   * When set and capture=true, stderr is streamed incrementally and
   * checked against this pattern after each chunk. On match the child
   * is killed immediately (SIGTERM). The matched substring is returned
   * in ExecOutcome.stderrSentinelMatch.
   */
  stderrSentinel?: RegExp;
}

/** Raw process outcome. stdout/stderr are empty strings when not captured. */
export interface ExecOutcome {
  code: number | null;
  signal: string | null;
  stdout: string;
  stderr: string;
  /** The matched substring when stderrSentinel fired. */
  stderrSentinelMatch?: string;
  /**
   * True when reading stopped before EOF: after an abort or sentinel kill,
   * another process still held the output pipes past the grace period.
   */
  outputTruncated?: boolean;
}

/**
 * How long to keep reading after an abort or sentinel kill. Pipes nobody
 * else holds reach EOF at once, so this only delays a return when another
 * process (an ssh ControlMaster) holds them.
 */
export const POST_KILL_DRAIN_MS = 250;

/** Injectable process executor. The default shells out via Deno.Command. */
export type CommandExecutor = (req: ExecRequest) => Promise<ExecOutcome>;

/**
 * Production executor. Always uses `.spawn()` (so stdin can be piped) and
 * honors the abort signal by killing the child. Capture controls whether
 * stdout/stderr are collected into the result or inherited by the runner.
 *
 * Stdin is written while the output is read, and reading continues until
 * EOF. Two events cut that short: the abort signal (timeout or fail-fast)
 * and, when `stderrSentinel` is set with capture on, a sentinel match on
 * stderr (e.g. a tailscale SSH auth URL). Either kills the child; once it
 * has exited, reading continues for at most `POST_KILL_DRAIN_MS` and then
 * stops with `outputTruncated: true`, and a pending stdin write is
 * abandoned rather than awaited. That bound matters because an ssh
 * ControlMaster client passes its stdin/stdout/stderr to the master, which
 * keeps them open until the remote command ends on its own (swamp-club
 * #4747), and a stream abort waits for an in-flight write. Without a cut
 * the executor reads to EOF, so a finished process's output is complete,
 * and a failed stdin write reaches the caller.
 */
export const denoExecutor: CommandExecutor = async (req) => {
  const command = new Deno.Command(req.command, {
    args: req.args,
    env: req.env,
    clearEnv: false,
    stdin: req.stdin !== undefined ? "piped" : "null",
    stdout: req.capture ? "piped" : "inherit",
    stderr: req.capture ? "piped" : "inherit",
  });

  const child = command.spawn();

  let cutShort = false;
  let markCut!: () => void;
  const cut = new Promise<void>((resolve) => {
    markCut = resolve;
  });
  const killAndCut = () => {
    cutShort = true;
    markCut();
    try {
      child.kill("SIGTERM");
    } catch {
      // Already exited — ignore.
    }
  };
  if (req.signal.aborted) killAndCut();
  req.signal.addEventListener("abort", killAndCut, { once: true });

  const stdinWriter = req.stdin !== undefined
    ? child.stdin.getWriter()
    : undefined;
  // Never rejects: resolves to the write error, or undefined on success.
  const stdinResult: Promise<unknown> = stdinWriter
    ? (async () => {
      await stdinWriter.write(new TextEncoder().encode(req.stdin));
      await stdinWriter.close();
    })().then(() => undefined, (err) => err ?? new Error("stdin write failed"))
    : Promise.resolve(undefined);

  const stdoutReader = req.capture ? child.stdout.getReader() : undefined;
  const stderrReader = req.capture ? child.stderr.getReader() : undefined;
  const stdoutChunks: Uint8Array[] = [];
  const stderrChunks: Uint8Array[] = [];
  let sentinelMatch: string | undefined;

  const drain = async (
    reader: ReadableStreamDefaultReader<Uint8Array> | undefined,
    chunks: Uint8Array[],
    onChunk?: () => void,
  ): Promise<void> => {
    if (!reader) return;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        onChunk?.();
      }
    } catch {
      // Cancelled after a cut — keep what was read.
    }
  };
  const sentinel = req.capture ? req.stderrSentinel : undefined;
  const checkSentinel = sentinel
    ? () => {
      if (sentinelMatch !== undefined) return;
      const text = new TextDecoder().decode(concatBytes(stderrChunks));
      const match = sentinel.exec(text);
      if (match) {
        sentinelMatch = match[0];
        killAndCut();
      }
    }
    : undefined;
  const drained = Promise.all([
    drain(stdoutReader, stdoutChunks),
    drain(stderrReader, stderrChunks, checkSentinel),
  ]);

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const status = await child.status;
    let outputTruncated = false;
    const reachedEof = await Promise.race([
      drained.then(() => true),
      cut.then(() => false),
    ]);
    if (!reachedEof) {
      const drainedInGrace = await Promise.race([
        drained.then(() => true),
        new Promise<boolean>((resolve) => {
          timer = setTimeout(() => resolve(false), POST_KILL_DRAIN_MS);
        }),
      ]);
      if (!drainedInGrace) {
        outputTruncated = true;
        await Promise.allSettled([
          stdoutReader?.cancel(),
          stderrReader?.cancel(),
        ]);
      }
    }
    await drained;
    if (cutShort) {
      // Not awaited: a stream abort waits for the in-flight write, which
      // stays blocked while another process holds stdin unread. It settles
      // (and is discarded) once the holder closes the pipe.
      stdinWriter?.abort().catch(() => {});
    } else {
      const stdinErr = await Promise.race([
        stdinResult,
        cut.then(() => undefined),
      ]);
      // A cut that lands while waiting means the child was killed: a write
      // failing because of that kill is not the caller's error.
      if (cutShort) stdinWriter?.abort().catch(() => {});
      else if (stdinErr !== undefined) throw stdinErr;
    }

    const decoder = new TextDecoder();
    return {
      code: status.code,
      signal: status.signal ?? null,
      stdout: req.capture ? decoder.decode(concatBytes(stdoutChunks)) : "",
      stderr: req.capture ? decoder.decode(concatBytes(stderrChunks)) : "",
      ...(sentinelMatch !== undefined
        ? { stderrSentinelMatch: sentinelMatch }
        : {}),
      ...(outputTruncated ? { outputTruncated } : {}),
    };
  } finally {
    clearTimeout(timer);
    req.signal.removeEventListener("abort", killAndCut);
  }
};

function concatBytes(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const result = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    result.set(c, offset);
    offset += c.length;
  }
  return result;
}

// Module-level executor seam. Tests swap this to intercept every spawn the
// runner performs — including stdin and env, which the standard
// withMockedCommand mock cannot observe. Mirrors how the binary paths are
// themselves injectable via globalArgs.
let activeExecutor: CommandExecutor = denoExecutor;

/** Replace the active command executor (test seam). */
export function setCommandExecutor(executor: CommandExecutor): void {
  activeExecutor = executor;
}

/** Restore the production executor and process holder. */
export function resetCommandExecutor(): void {
  activeExecutor = denoExecutor;
  activeHolder = undefined;
}

/** What to start and hold; see {@link HeldProcess}. */
export interface HoldRequest {
  command: string;
  args: string[];
  /** How long the process may take to print its first line. */
  startTimeoutMs: number;
  signal: AbortSignal;
}

/**
 * A process that lives until its stdin closes. Only this process holds the
 * other end, so the kernel closes it however this process ends, SIGKILL
 * included.
 */
export interface HeldProcess {
  pid: number;
  /** The first line it printed, which also says it is ready. */
  firstLine: string;
  /** Close stdin and wait up to `waitMs` for the exit; false if it did not. */
  release(waitMs: number): Promise<boolean>;
  /** SIGKILL it. For a process that `release` could not end. */
  kill(): void;
}

/** Injectable process holder. The default shells out via Deno.Command. */
export type ProcessHolder = (req: HoldRequest) => Promise<HeldProcess>;

/** How long a process that failed to start gets to exit by itself. */
const FAILED_START_WAIT_MS = 1_000;

/**
 * Production holder. The process is detached (its own session), so a terminal
 * Ctrl-C or a signal to swamp's process group does not reach it: cleanup that
 * runs after a cancel may still need it.
 */
export const denoHolder: ProcessHolder = async (req) => {
  const child = new Deno.Command(req.command, {
    args: req.args,
    stdin: "piped",
    stdout: "piped",
    stderr: "piped",
    detached: true,
  }).spawn();

  const kill = () => {
    try {
      child.kill("SIGKILL");
    } catch {
      // Already exited — ignore.
    }
  };
  const release = async (waitMs: number): Promise<boolean> => {
    await child.stdin.close().catch(() => {});
    return await settlesWithin(child.status, waitMs);
  };

  const stdout = child.stdout.getReader();
  const stderr = child.stderr.getReader();
  let errText = "";
  const errRead = (async () => {
    const decoder = new TextDecoder();
    try {
      while (true) {
        const { done, value } = await stderr.read();
        if (done) return;
        errText += decoder.decode(value, { stream: true });
      }
    } catch {
      // Cancelled — keep what was read.
    }
  })();
  const readLine = async (): Promise<string | undefined> => {
    const decoder = new TextDecoder();
    let text = "";
    try {
      while (!text.includes("\n")) {
        const { done, value } = await stdout.read();
        if (done) return undefined;
        text += decoder.decode(value, { stream: true });
      }
    } catch {
      return undefined;
    }
    return text.slice(0, text.indexOf("\n")).trim();
  };

  let timer: ReturnType<typeof setTimeout> | undefined;
  let onAbort: (() => void) | undefined;
  const gaveUp = new Promise<undefined>((resolve) => {
    timer = setTimeout(() => resolve(undefined), req.startTimeoutMs);
    onAbort = () => resolve(undefined);
    if (req.signal.aborted) onAbort();
    else req.signal.addEventListener("abort", onAbort, { once: true });
  });
  try {
    const firstLine = await Promise.race([readLine(), gaveUp]);
    if (firstLine === undefined) {
      const exited = await release(FAILED_START_WAIT_MS);
      if (!exited) kill();
      const { code } = await child.status;
      await settlesWithin(errRead, POST_KILL_DRAIN_MS);
      throw new Error(
        `${req.command} did not start (${
          req.signal.aborted ? "cancelled" : `exit ${code}`
        }): ${errText.trim()}`,
      );
    }
    child.unref();
    return { pid: child.pid, firstLine, release, kill };
  } finally {
    clearTimeout(timer);
    if (onAbort) req.signal.removeEventListener("abort", onAbort);
    // Nothing more is read from it, and an open pipe would outlive the call.
    await Promise.allSettled([stdout.cancel(), stderr.cancel()]);
  }
};

/** Does `promise` settle within `ms`? */
async function settlesWithin(
  promise: Promise<unknown>,
  ms: number,
): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise.then(() => true, () => true),
      new Promise<boolean>((resolve) => {
        timer = setTimeout(() => resolve(false), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

let activeHolder: ProcessHolder | undefined;

/** Replace the process holder (test seam). `resetCommandExecutor` undoes it. */
export function setProcessHolder(holder: ProcessHolder): void {
  activeHolder = holder;
}

/**
 * Start a held process through the active holder. With a replaced command
 * executor and no replaced holder this refuses, so a test that fakes
 * ssh-agent's helpers cannot start a real agent by accident.
 */
export async function holdProcess(req: HoldRequest): Promise<HeldProcess> {
  if (activeHolder !== undefined) return await activeHolder(req);
  if (activeExecutor !== denoExecutor) {
    throw new Error(
      `the command executor is replaced but the process holder is not; not starting ${req.command}`,
    );
  }
  return await denoHolder(req);
}

/**
 * Run one local helper process (ssh-add, a probe) through the
 * active executor, so tests intercept it like every other spawn.
 */
export function executeCommand(req: ExecRequest): Promise<ExecOutcome> {
  return activeExecutor(req);
}

/** How long the KnownHostsCommand probe may run before it counts as failed. */
export const KNOWN_HOSTS_COMMAND_PROBE_TIMEOUT_MS = 10_000;

/**
 * Does the ssh client know the `KnownHostsCommand` keyword (OpenSSH 8.5+)?
 *
 * `ssh -G` only prints the resolved configuration — it never connects — and
 * `-F /dev/null` keeps the runner's ssh_config out of it, so the answer is
 * about keyword support alone. An older client rejects the keyword as a
 * "Bad configuration option"; it cannot read KnownHostsCommand from the
 * runner's ssh_config either, so there is nothing to neutralise. Exit 0 counts
 * only when the output is `ssh -G`'s (it has the `hostname swamp-probe` line). The probe is bounded
 * by the call's own timeout, capped at 10s. Any other outcome throws: guessing "unsupported" would leave a pinned host's key
 * sources open.
 */
export async function probeKnownHostsCommand(
  ssh: string,
  timeoutMs: number = KNOWN_HOSTS_COMMAND_PROBE_TIMEOUT_MS,
  cancel?: AbortSignal,
): Promise<boolean> {
  const args = [
    "-F",
    "/dev/null",
    "-G",
    "-o",
    "KnownHostsCommand=none",
    "swamp-probe",
  ];
  const shown = [ssh, ...args].join(" ");
  let out: ExecOutcome;
  try {
    out = await executeCommand({
      command: ssh,
      args,
      env: {},
      capture: true,
      signal: anySignal([
        AbortSignal.timeout(
          Math.min(timeoutMs, KNOWN_HOSTS_COMMAND_PROBE_TIMEOUT_MS),
        ),
        ...(cancel ? [cancel] : []),
      ]),
    });
  } catch (err) {
    throw new Error(
      `could not check whether ${ssh} supports KnownHostsCommand (\`${shown}\`): ${
        err instanceof Error ? err.message : String(err)
      }; refusing to connect to pinned/tofu hosts`,
    );
  }
  // `-G` prints the resolved configuration, always including the hostname
  // (KnownHostsCommand=none itself is not printed). A wrapper that exits 0
  // without honouring -G would otherwise pass for a modern client.
  if (out.code === 0 && /^hostname swamp-probe$/im.test(out.stdout)) {
    return true;
  }
  if (
    out.code !== 0 &&
    /bad configuration option:\s*knownhostscommand/i.test(out.stderr)
  ) {
    return false;
  }
  const detail = out.code === 0
    ? "exit 0 without `ssh -G` output (no `hostname swamp-probe` line)"
    : out.stderr.trim().split("\n")[0] ||
      (out.signal !== null ? `killed by ${out.signal}` : `exit ${out.code}`);
  throw new Error(
    `could not check whether ${ssh} supports KnownHostsCommand (\`${shown}\`): ${detail}; ` +
      "refusing to connect to pinned/tofu hosts",
  );
}

export const TAILSCALE_AUTH_RE = /To authenticate, visit:\s*(https?:\/\/\S+)/i;

/** A unit of work: one host, its argv, env, and optional stdin. */
export interface HostPlan {
  host: EffectiveHost;
  argv: string[];
  env: Record<string, string>;
  stdin?: string;
}

/** Options governing a batch run. */
export interface RunOptions {
  method: string;
  parallel: number;
  timeoutSec: number;
  failFast: boolean;
  capture: boolean;
  /** The args object recorded into each RunResult (post-redaction). */
  recordedArgs: Record<string, unknown>;
  /** Stops the batch: the run was cancelled (or its cleanup ran out of time). */
  signal: AbortSignal;
  /**
   * Exit codes that count as success for the fail-fast decision. Omitted →
   * only 0. Methods that never widen their success criteria (open, check,
   * close, forward, copy) simply leave this unset.
   */
  okExitCodes?: OkExitCodes;
}

/** Per-host result mirroring RunResultSchema (minus serialization). */
export interface HostRunResult {
  method: string;
  host: string;
  transport: "ssh" | "tailscale";
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  exitCode: number | null;
  signal: string | null;
  stdout?: string;
  stderr?: string;
  args: Record<string, unknown>;
  argv: string[];
  error?: string;
  /** Output capture stopped before EOF (see `ExecOutcome.outputTruncated`). */
  outputTruncated?: boolean;
}

/**
 * Run a batch of host plans with bounded concurrency.
 *
 * - `parallel` caps the number of in-flight processes.
 * - `failFast` aborts not-yet-started hosts on the first failed host — an
 *   exit code disallowed by `okExitCodes` (by default anything but 0), a
 *   signal kill, or a spawn error. An exit code the caller declared
 *   acceptable is not a failure and does not abort the batch. In-flight
 *   processes are allowed to finish (killing mid-flight ssh tends to orphan
 *   remote work).
 * - Each host gets its own timeout via `AbortSignal.timeout`. A timed-out
 *   process is killed and surfaces `signal: "SIGTERM"`.
 * - `signal` stops the whole batch: in-flight processes are killed and
 *   surface `signal: "SIGTERM"` with a `cancelled` error, which tells them
 *   from a timeout; hosts not yet started are recorded as skipped.
 *
 * Results are returned in input order regardless of completion order.
 */
export async function runHosts(
  plans: HostPlan[],
  opts: RunOptions,
): Promise<HostRunResult[]> {
  const results = new Array<HostRunResult>(plans.length);
  const failFastController = new AbortController();
  // One listener per batch on the run's signal, removed below: that signal
  // outlives the batch.
  const cancelController = new AbortController();
  const onCancel = () => cancelController.abort();
  if (opts.signal.aborted) onCancel();
  else opts.signal.addEventListener("abort", onCancel, { once: true });
  const cancelled = cancelController.signal;
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (true) {
      if (cancelled.aborted) return;
      if (opts.failFast && failFastController.signal.aborted) return;
      const i = nextIndex++;
      if (i >= plans.length) return;

      const plan = plans[i];
      const result = await runSingle(
        plan,
        opts,
        failFastController.signal,
        cancelled,
      );
      results[i] = result;

      const failed = result.error !== undefined ||
        (result.exitCode !== null &&
          !isExitAllowed(result.exitCode, opts.okExitCodes)) ||
        result.signal !== null;
      if (opts.failFast && failed && !cancelled.aborted) {
        failFastController.abort();
      }
    }
  }

  const workerCount = Math.max(1, Math.min(opts.parallel, plans.length));
  const workers: Promise<void>[] = [];
  for (let i = 0; i < workerCount; i++) workers.push(worker());
  try {
    await Promise.all(workers);
  } finally {
    opts.signal.removeEventListener("abort", onCancel);
  }

  // Hosts skipped by fail-fast or a cancel never ran — record them as such.
  for (let i = 0; i < plans.length; i++) {
    if (results[i] === undefined) {
      const plan = plans[i];
      const now = new Date().toISOString();
      results[i] = {
        method: opts.method,
        host: plan.host.name,
        transport: plan.host.transport.kind,
        startedAt: now,
        finishedAt: now,
        durationMs: 0,
        exitCode: null,
        signal: null,
        args: opts.recordedArgs,
        argv: plan.argv,
        error: failFastController.signal.aborted
          ? "skipped: fail-fast triggered by an earlier host"
          : "skipped: the run was cancelled",
      };
    }
  }

  return results;
}

/** `error` of a host whose process was stopped by a cancel. */
const CANCELLED_ERROR = "cancelled: the run was stopped before it finished";

async function runSingle(
  plan: HostPlan,
  opts: RunOptions,
  failFastSignal: AbortSignal,
  cancelled: AbortSignal,
): Promise<HostRunResult> {
  const startedAt = new Date();
  const timeout = AbortSignal.timeout(opts.timeoutSec * 1000);
  const combined = anySignal([timeout, failFastSignal, cancelled]);

  const base = {
    method: opts.method,
    host: plan.host.name,
    transport: plan.host.transport.kind,
    startedAt: startedAt.toISOString(),
    args: opts.recordedArgs,
    argv: plan.argv,
  };

  const stderrSentinel =
    plan.host.transport.kind === "tailscale" && opts.capture
      ? TAILSCALE_AUTH_RE
      : undefined;

  try {
    const outcome = await activeExecutor({
      command: plan.argv[0],
      args: plan.argv.slice(1),
      env: plan.env,
      stdin: plan.stdin,
      capture: opts.capture,
      signal: combined,
      stderrSentinel,
    });
    const finishedAt = new Date();

    if (outcome.stderrSentinelMatch) {
      const urlMatch = outcome.stderrSentinelMatch.match(
        /https?:\/\/\S+/,
      );
      const url = urlMatch ? urlMatch[0] : outcome.stderrSentinelMatch;
      return {
        ...base,
        finishedAt: finishedAt.toISOString(),
        durationMs: finishedAt.getTime() - startedAt.getTime(),
        exitCode: null,
        signal: null,
        stdout: opts.capture ? outcome.stdout : undefined,
        stderr: opts.capture ? outcome.stderr : undefined,
        ...(outcome.outputTruncated ? { outputTruncated: true } : {}),
        error: `tailscale SSH requires re-authentication: visit ${url}`,
      };
    }

    // A process killed by a signal (our timeout/fail-fast SIGTERM, or any
    // other signal) reports a non-null `signal`. Normalize the exit code to
    // null in that case so the RunResult reads "killed by <signal>" rather
    // than the synthesized 128+n shell convention.
    // ssh catches SIGTERM and exits 255, so a cancelled process is told by the
    // cancel, not by its exit; one that still finished cleanly keeps its 0.
    const wasCancelled = !timeout.aborted && cancelled.aborted &&
      outcome.code !== 0;
    const killedSignal = timeout.aborted || wasCancelled
      ? "SIGTERM"
      : outcome.signal;
    return {
      ...base,
      finishedAt: finishedAt.toISOString(),
      durationMs: finishedAt.getTime() - startedAt.getTime(),
      exitCode: killedSignal !== null ? null : outcome.code,
      signal: killedSignal,
      stdout: opts.capture ? outcome.stdout : undefined,
      stderr: opts.capture ? outcome.stderr : undefined,
      ...(outcome.outputTruncated ? { outputTruncated: true } : {}),
      ...(wasCancelled ? { error: CANCELLED_ERROR } : {}),
    };
  } catch (err) {
    const finishedAt = new Date();
    // A timeout surfaces as an abort; report it as a SIGTERM kill so the
    // RunResult reads naturally ("killed by timeout").
    const timedOut = timeout.aborted;
    return {
      ...base,
      finishedAt: finishedAt.toISOString(),
      durationMs: finishedAt.getTime() - startedAt.getTime(),
      exitCode: null,
      signal: timedOut ? "SIGTERM" : null,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Compose multiple AbortSignals into one that fires when any source does.
 * `AbortSignal.any` exists in modern runtimes; we implement it directly to
 * avoid depending on its presence.
 */
export function anySignal(signals: AbortSignal[]): AbortSignal {
  const controller = new AbortController();
  for (const sig of signals) {
    if (sig.aborted) {
      controller.abort();
      break;
    }
    sig.addEventListener("abort", () => controller.abort(), { once: true });
  }
  return controller.signal;
}
