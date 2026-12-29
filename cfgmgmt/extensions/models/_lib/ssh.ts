// Copyright (C) 2026 Adam Jacob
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

import {
  HOST_KEY_POLICY_ENV,
  hostKeyLineIssue,
  type HostKeyPolicy,
  hostKeyPolicyIssue,
  knownHostsContent,
} from "./host_keys.ts";
import { startKeyAgent } from "./key_agent.ts";

// ControlMaster sockets live in a per-user directory under TMPDIR, or /tmp
// when TMPDIR is unset or too long (unix socket paths are capped near 104
// bytes). Whoever holds a socket
// can run commands on the remote host, so the directory must be ours and
// closed to everyone else before we put a socket in it.
let socketDirPromise: Promise<string> | undefined;

function socketDir(): Promise<string> {
  socketDirPromise ??= prepareSocketDir().catch((err) => {
    socketDirPromise = undefined;
    throw err;
  });
  return socketDirPromise;
}

async function currentUid(): Promise<number | null> {
  const probe = await Deno.makeTempFile({ prefix: "cfgmgmt-uid-" });
  try {
    return (await Deno.stat(probe)).uid;
  } finally {
    await Deno.remove(probe).catch(() => {});
  }
}

/** sun_path holds 104 bytes on macOS and the BSDs (108 on Linux), with its NUL. */
const SUN_PATH_MAX = 103;
/** ssh first binds the master at ControlPath plus `.` and 16 random characters. */
const SSH_TEMP_SUFFIX = 17;
/** Socket names are this many bytes of a SHA-256, in hex. */
const SOCKET_NAME_BYTES = 10;

/**
 * Where this user's socket directory goes: `tmpdir` (TMPDIR) when it is an
 * absolute path short enough for the longest socket path ssh makes in it,
 * else /tmp. The path is passed to ssh in `-o ControlPath=...` and other
 * options, which ssh splits on whitespace and expands `%` and `~` in, so a
 * TMPDIR with any character beyond letters, digits and `._/-` is not used.
 */
export function socketBase(
  tmpdir: string | undefined,
  uid: number | null,
): string {
  const base = tmpdir?.replace(/\/+$/, "");
  if (!base || !base.startsWith("/")) return "/tmp";
  if (!/^[A-Za-z0-9._\/-]+$/.test(base)) return "/tmp";
  const longest = new TextEncoder().encode(
    `${base}/cfgmgmt-ssh-${uid ?? "user"}/`,
  ).length + SOCKET_NAME_BYTES * 2 + SSH_TEMP_SUFFIX;
  return longest <= SUN_PATH_MAX ? base : "/tmp";
}

/**
 * Whether `dir` can hold the socket directory safely: owned by this user or
 * root, and either writable by nobody else or sticky, as /tmp is, so no other
 * user can rename the socket directory away and put their own in its place.
 * Only `dir` itself is checked, not the directories above it.
 */
export async function socketParentIsSafe(
  dir: string,
  uid: number | null,
): Promise<boolean> {
  try {
    const info = await Deno.stat(dir);
    if (!info.isDirectory) return false;
    if (uid !== null && info.uid !== uid && info.uid !== 0) return false;
    const mode = info.mode ?? 0;
    return (mode & 0o022) === 0 || (mode & 0o1000) !== 0;
  } catch {
    return false;
  }
}

/**
 * Creates (or checks) this user's private control-socket directory under
 * `base` and returns its path. By default the base is TMPDIR (see
 * {@link socketBase}) when it is a safe parent, else /tmp.
 */
export async function prepareSocketDir(base?: string): Promise<string> {
  const uid = await currentUid();
  let root = base;
  if (root === undefined) {
    root = socketBase(Deno.env.get("TMPDIR"), uid);
    if (root !== "/tmp" && !(await socketParentIsSafe(root, uid))) {
      root = "/tmp";
    }
  }
  const dir = `${root}/cfgmgmt-ssh-${uid ?? "user"}`;
  try {
    await Deno.mkdir(dir, { mode: 0o700 });
  } catch (err) {
    if (!(err instanceof Deno.errors.AlreadyExists)) throw err;
  }
  const info = await Deno.lstat(dir);
  if (!info.isDirectory || info.isSymlink) {
    throw new Error(`SSH socket directory ${dir} is not a directory`);
  }
  if (uid !== null && info.uid !== uid) {
    throw new Error(`SSH socket directory ${dir} is owned by another user`);
  }
  if (info.mode !== null && (info.mode & 0o077) !== 0) {
    throw new Error(
      `SSH socket directory ${dir} is accessible to other users (mode ${
        (info.mode & 0o777).toString(8)
      })`,
    );
  }
  return dir;
}

/** A multiplexed connection to one host: where its control socket lives and how to address it. */
export interface SshConn {
  host: string;
  port: number;
  username: string;
  identityFile?: string;
  /**
   * The private key itself, when it was given as content. Held in memory
   * only: {@link withIdentityArgs} gives it to a private ssh-agent for an
   * ssh or scp process that needs it. Never log or serialize a connection.
   */
  identityContent?: string;
  socketPath: string;
  strictHostKeyChecking: string;
  /**
   * With pinned host keys: the per-connection known_hosts file holding them,
   * and the alias they are filed under. It outlives the connection, because a
   * command whose master has gone connects on its own, and other runs pinning
   * the same host use the same file.
   */
  knownHostsFile?: string;
  hostKeyAlias?: string;
}

/**
 * The ssh/scp options that verify the host's key. With pinned keys only the
 * connection's own known_hosts file is consulted, under its alias, so the
 * runner's known_hosts is neither read nor written and its ssh_config
 * HostName mappings cannot change which entry is used.
 */
export function hostKeyArgs(conn: SshConn): string[] {
  const args = ["-o", `StrictHostKeyChecking=${conn.strictHostKeyChecking}`];
  if (conn.knownHostsFile && conn.hostKeyAlias) {
    args.push(
      "-o",
      `UserKnownHostsFile=${conn.knownHostsFile}`,
      "-o",
      "GlobalKnownHostsFile=/dev/null",
      "-o",
      `HostKeyAlias=${conn.hostKeyAlias}`,
    );
  }
  return args;
}

const POOL_KEY = "__cfgmgmt_ssh_pool";
(globalThis as Record<string, unknown>)[POOL_KEY] =
  (globalThis as Record<string, unknown>)[POOL_KEY] ||
  new Map<string, SshConn>();

const INFLIGHT_KEY = "__cfgmgmt_ssh_inflight";
(globalThis as Record<string, unknown>)[INFLIGHT_KEY] =
  (globalThis as Record<string, unknown>)[INFLIGHT_KEY] ||
  new Map<string, Promise<SshConn>>();

function pool(): Map<string, SshConn> {
  return (globalThis as Record<string, unknown>)[POOL_KEY] as Map<
    string,
    SshConn
  >;
}

function inflight(): Map<string, Promise<SshConn>> {
  return (globalThis as Record<string, unknown>)[INFLIGHT_KEY] as Map<
    string,
    Promise<SshConn>
  >;
}

/** Where and how to connect: host, port, user, identity file and host-key policy. */
export interface ConnectOpts {
  host: string;
  port?: number;
  username: string;
  privateKeyPath?: string;
  /** The private key itself (e.g. from a vault); exclusive with privateKeyPath. */
  privateKeyContent?: string;
  strictHostKeyChecking?: string;
  /**
   * Expected host public keys (OpenSSH lines). When set the key is checked
   * strictly against these alone, and `strictHostKeyChecking` is ignored.
   */
  hostKeys?: string[];
  /**
   * The definition's host-key policy. 'pinned' refuses a connection without
   * `hostKeys`; the {@link HOST_KEY_POLICY_ENV} environment variable can
   * require it for every connection.
   */
  hostKeyPolicy?: HostKeyPolicy;
}

/** The host-key policy a connection uses: pinned keys are always strict. */
function hostKeyPolicy(opts: ConnectOpts): string {
  return opts.hostKeys?.length
    ? "yes"
    : opts.strictHostKeyChecking ?? "accept-new";
}

async function checkMaster(
  socketPath: string,
  target: string,
): Promise<boolean> {
  try {
    // swamp-quality-ignore deno-command
    const cmd = new Deno.Command("ssh", {
      args: ["-o", `ControlPath=${socketPath}`, "-O", "check", target],
      stdout: "null",
      stderr: "null",
    });
    return (await cmd.output()).code === 0;
  } catch {
    return false;
  }
}

// FNV-1a: a short, stable tag that keeps connections with different identity
// files or keys, host-key policies or pinned keys on separate control
// sockets, so a master opened with accept-new never serves a pinned
// connection. A key given as content enters only as its SHA-256 digest.
function connectionTag(
  identityFile: string | undefined,
  policy: string,
  hostKeys: string[] = [],
  contentDigest?: string,
) {
  let h = 0x811c9dc5;
  const content = contentDigest === undefined ? "" : `\0${contentDigest}`;
  for (
    const ch of `${identityFile ?? ""}\0${policy}\0${
      hostKeys.join("\n")
    }${content}`
  ) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

const HOST_PATTERN = /^[A-Za-z0-9_.:[\]][A-Za-z0-9_.:[\]-]*$/;
const USER_PATTERN = /^[A-Za-z0-9_][A-Za-z0-9_.-]*$/;

/**
 * Rejects connection settings ssh could read as something else. The target
 * goes to ssh as one `user@host` argument, so a host or user starting with
 * `-` would be parsed as an option (`-oProxyCommand=...` runs a local
 * command); host and user also name the control socket file.
 */
export function validateConnectOpts(opts: ConnectOpts): void {
  if (!HOST_PATTERN.test(opts.host)) {
    throw new Error(
      `Invalid SSH host ${
        JSON.stringify(opts.host)
      }: use a hostname or IP address (letters, digits, '.', '-', ':', '_')`,
    );
  }
  if (!USER_PATTERN.test(opts.username)) {
    throw new Error(
      `Invalid SSH user ${
        JSON.stringify(opts.username)
      }: use letters, digits, '_', '.', '-', not starting with '-' or '.'`,
    );
  }
  const port = opts.port ?? 22;
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid SSH port ${port}: use an integer from 1 to 65535`);
  }
  if (
    opts.privateKeyPath !== undefined && opts.privateKeyContent !== undefined
  ) {
    throw new Error(
      "nodeIdentityFile and nodeIdentityContent (sshIdentityFile and " +
        "sshIdentityContent on @swamp/cfgmgmt/node) are mutually exclusive: " +
        "set one or neither",
    );
  }
  if (opts.privateKeyContent !== undefined && !opts.privateKeyContent.trim()) {
    throw new Error(
      "nodeIdentityContent (sshIdentityContent on @swamp/cfgmgmt/node) is empty",
    );
  }
  for (const line of opts.hostKeys ?? []) {
    const issue = hostKeyLineIssue(line);
    if (issue) {
      throw new Error(
        `Invalid host key ${JSON.stringify(line.slice(0, 40))}: ${issue}`,
      );
    }
  }
  const policyIssue = hostKeyPolicyIssue(
    opts.hostKeyPolicy,
    opts.hostKeys,
    Deno.env.get(HOST_KEY_POLICY_ENV),
  );
  if (policyIssue) throw new Error(policyIssue);
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Returns a multiplexed connection to `user@host:port`, reusing a live
 * ControlMaster socket when there is one and starting one when there is not.
 */
export async function getConnection(opts: ConnectOpts): Promise<SshConn> {
  validateConnectOpts(opts);
  const port = opts.port ?? 22;
  const contentDigest = opts.privateKeyContent === undefined
    ? undefined
    : await sha256Hex(opts.privateKeyContent);
  const tag = connectionTag(
    opts.privateKeyPath,
    hostKeyPolicy(opts),
    opts.hostKeys,
    contentDigest,
  );
  const key = `${opts.host}:${port}:${opts.username}:${tag}`;

  // If another in-process caller is already establishing this connection,
  // wait for it. The lookup and the set below run with no await between
  // them, so two callers can never both start a master.
  const pending = inflight().get(key);
  if (pending) return pending;

  const promise = _establishConnection(opts, key, port);
  inflight().set(key, promise);
  // Clean up on either outcome without forking a second promise: a bare
  // `.finally()` copy would reject unhandled when the connection fails, and
  // an unhandled rejection takes the whole process down.
  const forget = () => {
    inflight().delete(key);
  };
  promise.then(forget, forget);
  return await promise;
}

/**
 * Runs `fn` with the ssh/scp options that select the connection's key, for a
 * process that opens a connection of its own. A key given as content is held by a private ssh-agent for the duration of
 * `fn`, whatever `fn` does, and never written to disk; ssh is told to offer
 * that key alone. A key file path is passed as given.
 */
export async function withIdentityArgs<T>(
  conn: SshConn,
  fn: (args: string[]) => Promise<T>,
): Promise<T> {
  if (conn.identityContent === undefined) {
    return await fn(conn.identityFile ? ["-i", conn.identityFile] : []);
  }
  const agent = await startKeyAgent(await socketDir(), conn.identityContent);
  try {
    return await fn(agent.args);
  } finally {
    await agent.release();
  }
}

/**
 * For a process served by a live master. The master has authenticated, so no
 * key is loaded. Should it close before the process gets to it, ssh would
 * connect by itself with whatever key it finds: the command here, which ssh
 * runs in place of connecting, makes that an error instead.
 */
const MASTER_ONLY_ARGS = [
  "-o",
  "ForwardAgent=no",
  "-o",
  "ProxyCommand=echo 'the shared SSH connection to this host has closed; run again to reconnect' >&2",
];

/**
 * {@link withIdentityArgs} for a process that uses the connection's control
 * socket. While the master is up, a key given as content is not needed, and
 * starting an agent for it would cost time and could fail.
 */
async function withSharedConnectionArgs<T>(
  conn: SshConn,
  fn: (args: string[]) => Promise<T>,
): Promise<T> {
  if (
    conn.identityContent !== undefined &&
    await checkMaster(conn.socketPath, `${conn.username}@${conn.host}`)
  ) return await fn(MASTER_ONLY_ARGS);
  return await withIdentityArgs(conn, fn);
}

/** A short, stable, fixed-length socket file name for a connection key. */
async function socketName(key: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(key),
  );
  return Array.from(new Uint8Array(digest).slice(0, SOCKET_NAME_BYTES))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Bounds how long a connection that stops answering can hold a run. Without
 * them a master whose packets stop arriving (a firewall change that drops this
 * session, a host gone mid-run) waits forever, and every command through it
 * with it. With them the master exits after about a minute of silence. A
 * command whose master has gone falls back to connecting on its own, so it
 * carries the same bounds: its connect and handshake time out instead of
 * hanging.
 */
const DEAD_LINK_OPTS = [
  "-o",
  "ConnectTimeout=10",
  "-o",
  "ServerAliveInterval=15",
  "-o",
  "ServerAliveCountMax=4",
];

// ssh failures that waiting will not fix: retrying them only delays the
// error by minutes. Anything else (refused, timed out, reset) is retried.
const PERMANENT_SSH_ERROR =
  /Permission denied|Host key verification failed|REMOTE HOST IDENTIFICATION HAS CHANGED|Could not resolve hostname|Too many authentication failures|no such identity|Bad configuration option|Bad port|too long for Unix domain socket/i;

async function _establishConnection(
  opts: ConnectOpts,
  key: string,
  port: number,
): Promise<SshConn> {
  const target = `${opts.username}@${opts.host}`;
  const hostKeyCheck = hostKeyPolicy(opts);
  const existing = pool().get(key);
  if (existing && await checkMaster(existing.socketPath, target)) {
    return existing;
  }
  pool().delete(key);

  // A fixed-length name: unix socket paths are capped near 104 bytes, and a
  // long hostname plus ssh's temporary suffix would otherwise exceed it.
  const name = await socketName(key);
  const socketPath = `${await socketDir()}/${name}`;
  const conn: SshConn = {
    host: opts.host,
    port,
    username: opts.username,
    identityFile: opts.privateKeyPath,
    identityContent: opts.privateKeyContent,
    socketPath,
    strictHostKeyChecking: hostKeyCheck,
  };
  if (opts.hostKeys?.length) {
    // In the private socket directory, so nobody else can swap the keys.
    conn.knownHostsFile = `${socketPath}.known_hosts`;
    conn.hostKeyAlias = `swamp-cfgmgmt-${name}`;
    // Written beside and renamed over, so a concurrent run pinning the same
    // host never reads it half-written. It is left in place afterwards: the
    // path is shared by every run pinning that host, and it holds only
    // public keys.
    const tmp = `${conn.knownHostsFile}.${crypto.randomUUID()}`;
    await Deno.writeTextFile(
      tmp,
      knownHostsContent(conn.hostKeyAlias, opts.hostKeys),
      { mode: 0o600 },
    );
    await Deno.rename(tmp, conn.knownHostsFile);
  }

  if (await checkMaster(socketPath, target)) {
    pool().set(key, conn);
    return conn;
  }

  const sshArgs: string[] = [
    "-M",
    "-N",
    "-f",
    "-o",
    `ControlPath=${socketPath}`,
    "-o",
    "ControlPersist=600",
    "-p",
    String(port),
    ...hostKeyArgs(conn),
    "-o",
    "BatchMode=yes",
    ...DEAD_LINK_OPTS,
  ];

  const maxRetries = 9;
  const baseDelay = 15000;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    // Clean up stale socket (checkMaster already failed above)
    try {
      await Deno.remove(socketPath);
    } catch { /* ok if missing */ }
    const output = await withIdentityArgs(conn, (identity) => {
      // swamp-quality-ignore deno-command
      const cmd = new Deno.Command("ssh", {
        args: [...sshArgs, ...identity, target],
        stdout: "piped",
        stderr: "piped",
      });
      return cmd.output();
    });
    if (output.code === 0) break;
    // Another process may have won the race and created the master
    if (await checkMaster(socketPath, target)) break;
    const stderr = new TextDecoder().decode(output.stderr);
    if (PERMANENT_SSH_ERROR.test(stderr)) {
      throw new Error(`SSH connection to ${target} failed: ${stderr.trim()}`);
    }
    if (attempt === maxRetries) {
      throw new Error(
        `SSH ControlMaster failed for ${key} after ${
          maxRetries + 1
        } attempts: ${stderr}`,
      );
    }
    await new Promise((r) =>
      setTimeout(r, baseDelay + Math.floor(Math.random() * 5000))
    );
  }

  pool().set(key, conn);
  return conn;
}

/** A remote command's captured output and exit code. */
export interface ExecResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

/** Runs `command` on the host through its control socket, optionally writing `stdinData` to the remote command's stdin. */
export function exec(
  conn: SshConn,
  command: string,
  opts?: { stdinData?: string },
): Promise<ExecResult> {
  return withSharedConnectionArgs(
    conn,
    (identity) => execWith(conn, identity, command, opts),
  );
}

async function execWith(
  conn: SshConn,
  identity: string[],
  command: string,
  opts?: { stdinData?: string },
): Promise<ExecResult> {
  const args = [
    "-o",
    `ControlPath=${conn.socketPath}`,
    "-p",
    String(conn.port),
    ...hostKeyArgs(conn),
    "-o",
    "BatchMode=yes",
    ...DEAD_LINK_OPTS,
  ];
  args.push(...identity, `${conn.username}@${conn.host}`, command);

  if (opts?.stdinData) {
    // swamp-quality-ignore deno-command
    const proc = new Deno.Command("ssh", {
      args,
      stdin: "piped",
      stdout: "piped",
      stderr: "piped",
    }).spawn();
    const writer = proc.stdin.getWriter();
    try {
      await writer.write(new TextEncoder().encode(opts.stdinData));
      await writer.close();
    } catch {
      // ssh exited before reading stdin; its own status and stderr, read
      // below, say why (and reading them drains the pipes).
    }
    const output = await proc.output();
    return sshResult(conn, output);
  }

  // swamp-quality-ignore deno-command
  const cmd = new Deno.Command("ssh", {
    args,
    // Never hand the remote command swamp's own stdin.
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
  });
  const output = await cmd.output();
  return sshResult(conn, output);
}

/**
 * ssh exits 255 for its own failures (connection lost, master gone, host
 * unreachable) and passes the remote command's status through otherwise.
 * A 255 is therefore never a probe answer: reading its empty output as
 * "absent" would make a dropped connection look like a compliant host.
 */
function sshResult(conn: SshConn, output: Deno.CommandOutput): ExecResult {
  const stderr = new TextDecoder().decode(output.stderr);
  if (output.code === 255) {
    throw new Error(
      `ssh to ${conn.username}@${conn.host} failed: ${
        stderr.trim() || "connection error"
      }`,
    );
  }
  return {
    stdout: new TextDecoder().decode(output.stdout),
    stderr,
    exitCode: output.code,
  };
}

/** Uploads `content` to `remotePath` with scp, as the SSH user. */
export async function writeFile(
  conn: SshConn,
  remotePath: string,
  content: string,
): Promise<void> {
  const tmpFile = await Deno.makeTempFile();
  try {
    await Deno.writeTextFile(tmpFile, content);
    const args = [
      "-o",
      `ControlPath=${conn.socketPath}`,
      "-P",
      String(conn.port),
      ...hostKeyArgs(conn),
      "-o",
      "BatchMode=yes",
      ...DEAD_LINK_OPTS,
    ];
    const output = await withSharedConnectionArgs(conn, (identity) => {
      // swamp-quality-ignore deno-command
      const cmd = new Deno.Command("scp", {
        args: [
          ...args,
          ...identity,
          tmpFile,
          `${conn.username}@${conn.host}:${remotePath}`,
        ],
        stdout: "piped",
        stderr: "piped",
      });
      return cmd.output();
    });
    if (output.code !== 0) {
      const stderr = new TextDecoder().decode(output.stderr);
      throw new Error(`scp to ${remotePath} failed: ${stderr}`);
    }
  } finally {
    await Deno.remove(tmpFile).catch(() => {});
  }
}

/** Privilege escalation for a command: whether to use sudo, as whom, and the sudo password (sent on stdin). */
export interface BecomeOpts {
  become?: boolean;
  becomeUser?: string;
  becomePassword?: string;
}

/** Single-quotes `s` for a POSIX shell, so it reaches the remote command as one literal word. */
export function shellEscape(s: string): string {
  return "'" + s.replace(/'/g, "'\\''") + "'";
}

/**
 * Printed by the shell sudo starts, before the command runs. Its absence
 * means sudo itself failed (wrong password, no sudo rights), which must not
 * pass for the command's own empty output or non-zero status.
 */
export const SUDO_OK = "__swamp_sudo_ok__";

/** Runs `command` on the host, through `sudo -u <becomeUser> -- sh -c` when `become` is set. */
export async function execSudo(
  conn: SshConn,
  command: string,
  opts?: BecomeOpts,
): Promise<ExecResult> {
  if (!opts?.become) return exec(conn, command);
  const user = opts.becomeUser || "root";
  // stdin goes to /dev/null before the command: when sudo does not prompt
  // (NOPASSWD, a cached timestamp) the password line is still unread on it,
  // and a command reading stdin must never see it.
  const escaped = shellEscape(
    `printf '%s\\n' ${SUDO_OK}; exec </dev/null; ${command}`,
  );
  const result = opts.becomePassword
    ? await exec(
      conn,
      `sudo -S -p '' -u ${shellEscape(user)} -- sh -c ${escaped}`,
      { stdinData: opts.becomePassword + "\n" },
    )
    : await exec(
      conn,
      `sudo -n -u ${shellEscape(user)} -- sh -c ${escaped}`,
    );
  const marker = `${SUDO_OK}\n`;
  if (!result.stdout.startsWith(marker)) {
    throw new Error(
      `sudo as ${user} failed (exit ${result.exitCode}): ${
        result.stderr.trim() || "no output"
      }`,
    );
  }
  return { ...result, stdout: result.stdout.slice(marker.length) };
}

/**
 * Moves a file staged in /tmp into place as `owner` (the become user, or the
 * SSH user without become).
 *
 * The content is copied next to the destination and renamed over it, so
 * readers never see a partial file. An existing destination keeps its owner
 * and mode; when its owner cannot be kept (the SSH user writing a file it
 * does not own) or the rename is refused (a bind-mounted file such as a
 * container's /etc/hosts), the content is written in place instead. A new
 * file is owned by `owner`.
 *
 * With `final`, the new file gets that owner, group and mode before it is
 * renamed into place, so it is never visible with looser permissions than
 * asked for. When the rename is refused, the destination gets them before the
 * content is written into it (with owner write held until the content is in,
 * so a read-only mode does not lock out a non-root writer). Until the final
 * mode is applied, the copy keeps mktemp's 0600, never a looser mode. When the existing owner cannot be kept, the
 * content goes in place under the file's existing mode, and a later chmod
 * reports its own failure; private content is refused there instead, since
 * the existing mode may let others read it.
 */
export function installStagedScript(
  staged: string,
  remotePath: string,
  owner: string,
  final?: FinalAttrs,
): string {
  const apply = (target: string) => [
    ...(final?.owner ? [`chown ${shellEscape(final.owner)} ${target}`] : []),
    ...(final?.group ? [`chgrp ${shellEscape(final.group)} ${target}`] : []),
    ...(final?.mode ? [`chmod ${shellEscape(final.mode)} ${target}`] : []),
  ];
  return [
    "set -e",
    `tmp=${shellEscape(staged)}`,
    `dest=${shellEscape(remotePath)}`,
    // A symlink is written through: the file it points at gets the content
    // and keeps its owner and mode, and the link stays (a distro's
    // /etc/resolv.conf). Reading the link's own mode instead would give 0777.
    // Only a link root or the installing user owns is followed: anyone else's
    // link could point a root write at a file of their choosing.
    'if [ -L "$dest" ]; then',
    '  lu=$(stat -c %u "$dest" 2>/dev/null || stat -f %u "$dest")',
    '  if [ "$lu" != 0 ] && [ "$lu" != "$(id -u)" ]; then',
    '    echo "refusing to write through $dest: a symlink owned by uid $lu" >&2',
    "    exit 1",
    "  fi",
    // macOS readlink -f exits 1 on a dangling link and may print only part of
    // the target, so its output is no place to write.
    '  if ! target=$(readlink -f -- "$dest"); then',
    '    echo "cannot resolve the symlink $dest: its target may be missing" >&2',
    "    exit 1",
    "  fi",
    "  dest=$target",
    "fi",
    'new=""',
    // The staged file may sit in the SSH user's private staging dir, which
    // the become user can read from but not delete in; the caller removes it.
    'trap \'rm -f "$tmp" 2>/dev/null || true; if [ -n "$new" ]; then rm -f "$new" 2>/dev/null || true; fi\' EXIT',
    // An unpredictable name: a planted symlink at a guessable one would make
    // the copy below write wherever it points.
    'new=$(mktemp "$dest.swamp-new.XXXXXX")',
    'cp "$tmp" "$new"',
    'if [ -e "$dest" ]; then',
    '  own=$(stat -L -c %u:%g "$dest" 2>/dev/null || stat -L -f %u:%g "$dest")',
    '  mode=$(stat -L -c %a "$dest" 2>/dev/null || stat -L -f %Mp%03Lp "$dest")',
    '  if ! chown "$own" "$new" 2>/dev/null; then',
    // Writing in place keeps the file's existing mode, which may let others
    // read it: never do that with private content.
    ...(isPrivate(final)
      ? [
        '    echo "refusing to write private content into $dest: its owner cannot be kept, so it would be written in place under its existing mode" >&2',
        "    exit 1",
      ]
      : ['    cat "$tmp" > "$dest"', "    exit 0"]),
    "  fi",
    // With a final mode the copy keeps mktemp's 0600 until that mode is
    // applied: never the old, possibly looser, mode in between.
    ...(final?.mode ? [] : ['  chmod "$mode" "$new"']),
    "else",
    `  chown ${shellEscape(owner)} "$new"`,
    `  chgrp "$(id -gn ${shellEscape(owner)})" "$new"`,
    ...(final?.mode ? [] : ['  chmod 0644 "$new"']),
    "fi",
    ...apply('"$new"'),
    'if ! mv -f "$new" "$dest" 2>/dev/null; then',
    ...apply('"$dest"').map((line) => `  ${line}`),
    // A read-only final mode must not stop the owner writing the content;
    // adding owner write exposes nothing to anyone else.
    ...(final?.mode ? ['  chmod u+w "$dest"'] : []),
    '  cat "$new" > "$dest"',
    ...(final?.mode ? [`  chmod ${shellEscape(final.mode)} "$dest"`] : []),
    "fi",
  ].join("\n");
}

/** Owner, group and mode a written file must have before anyone can see it. */
export interface FinalAttrs {
  owner?: string;
  group?: string;
  mode?: string;
  /**
   * The content must not be readable by other users while staged. Implied by
   * a mode that gives others no read access.
   */
  private?: boolean;
}

function isPrivate(final: FinalAttrs | undefined): boolean {
  if (final?.private) return true;
  return final?.mode !== undefined && (parseInt(final.mode, 8) & 0o004) === 0;
}

async function installStaged(
  conn: SshConn,
  staged: string,
  remotePath: string,
  opts: BecomeOpts | undefined,
  label: string,
  final?: FinalAttrs,
): Promise<void> {
  const owner = opts?.become ? opts.becomeUser || "root" : conn.username;
  const result = await execSudo(
    conn,
    installStagedScript(staged, remotePath, owner, final),
    opts,
  );
  // The staged file is removed by withStagedUpload, on success or failure.
  if (result.exitCode !== 0) {
    throw new Error(
      `${label} to ${remotePath} failed (exit ${result.exitCode})${
        result.stderr.trim() ? `: ${result.stderr.trim()}` : ""
      }`,
    );
  }
}

/**
 * Uploads into a fresh 0700 directory in /tmp (a plain name scp never has to
 * quote), runs `install` with the staged path, and removes the directory
 * afterwards. scp gives the upload its local source's mode, so the directory
 * is what keeps a 0644 source from being read by other users while staged.
 *
 * Root and the SSH user can read the upload where it is. A non-root become
 * user is granted read access alone, with setfacl; the staged path is in the
 * install command line, which every local user can see, so it is no secret.
 * Without setfacl a private write is refused, and anything else falls back to
 * a 0711 directory and a 0644 file.
 */
async function withStagedUpload(
  conn: SshConn,
  opts: BecomeOpts | undefined,
  upload: (staged: string) => Promise<void>,
  install: (staged: string) => Promise<void>,
  final?: FinalAttrs,
): Promise<void> {
  const becomeUser = opts?.become ? opts.becomeUser || "root" : null;
  const dir = `/tmp/.swamp-stage-${crypto.randomUUID()}`;
  const staged = `${dir}/upload`;
  const made = await exec(conn, `mkdir -m 0700 ${shellEscape(dir)}`);
  if (made.exitCode !== 0) {
    throw new Error(`creating staging dir ${dir} failed: ${made.stderr}`);
  }
  try {
    const other = becomeUser !== null && becomeUser !== "root"
      ? becomeUser
      : null;
    let acl = true;
    if (other !== null) {
      const granted = await exec(
        conn,
        `setfacl -m ${shellEscape(`u:${other}:x`)} ${shellEscape(dir)}`,
      );
      acl = granted.exitCode === 0;
      if (!acl && isPrivate(final)) {
        throw new Error(
          `refusing to stage a private file for become user ${other}: ` +
            `setfacl could not grant that user alone access (${
              granted.stderr.trim() || `exit ${granted.exitCode}`
            }), and making the staged copy readable to every local user ` +
            `would expose it. Install the acl package on the host, or ` +
            `become root instead`,
        );
      }
    }
    await upload(staged);
    if (other !== null) {
      const own = await exec(
        conn,
        acl
          ? `chmod 0600 ${shellEscape(staged)} && setfacl -m ${
            shellEscape(`u:${other}:r`)
          } ${shellEscape(staged)}`
          : `chmod 0711 ${shellEscape(dir)} && chmod 0644 ${
            shellEscape(staged)
          }`,
      );
      if (own.exitCode !== 0) {
        throw new Error(
          `sharing the staged upload with ${other} failed: ${own.stderr}`,
        );
      }
    }
    await install(staged);
  } finally {
    await exec(conn, `rm -rf ${shellEscape(dir)}`).catch(() => {});
  }
}

/**
 * Stages `content` in a file the become user (or the SSH user) can read, runs
 * `use` with its path, and removes it afterwards, whether `use` succeeds or
 * throws. For commands that take a file argument, such as `crontab`.
 */
export function withStagedContent(
  conn: SshConn,
  content: string,
  opts: BecomeOpts | undefined,
  use: (staged: string) => Promise<void>,
): Promise<void> {
  return withStagedUpload(
    conn,
    opts,
    (staged) => writeFile(conn, staged, content),
    use,
  );
}

/**
 * Writes `content` to `remotePath`: staged in /tmp, then renamed into place as
 * the become user when `become` is set, or as the SSH user otherwise.
 */
export async function writeFileAs(
  conn: SshConn,
  remotePath: string,
  content: string,
  opts?: BecomeOpts,
  final?: FinalAttrs,
): Promise<void> {
  await withStagedUpload(
    conn,
    opts,
    (staged) => writeFile(conn, staged, content),
    (staged) =>
      installStaged(conn, staged, remotePath, opts, "writeFileAs", final),
    final,
  );
}

/** Copies a local file to `remotePath` with scp, as the SSH user. */
export async function scpFile(
  conn: SshConn,
  localPath: string,
  remotePath: string,
): Promise<void> {
  const args = [
    "-o",
    `ControlPath=${conn.socketPath}`,
    "-P",
    String(conn.port),
    ...hostKeyArgs(conn),
    "-o",
    "BatchMode=yes",
    ...DEAD_LINK_OPTS,
  ];
  const output = await withSharedConnectionArgs(conn, (identity) => {
    // swamp-quality-ignore deno-command
    const cmd = new Deno.Command("scp", {
      args: [
        ...args,
        ...identity,
        localPath,
        `${conn.username}@${conn.host}:${remotePath}`,
      ],
      stdout: "piped",
      stderr: "piped",
    });
    return cmd.output();
  });
  if (output.code !== 0) {
    const stderr = new TextDecoder().decode(output.stderr);
    throw new Error(`scp ${localPath} to ${remotePath} failed: ${stderr}`);
  }
}

/**
 * Copies a local file to `remotePath`: staged in /tmp, then renamed into place
 * as the become user when `become` is set, or as the SSH user otherwise.
 */
export async function scpFileAs(
  conn: SshConn,
  localPath: string,
  remotePath: string,
  opts?: BecomeOpts,
  final?: FinalAttrs,
): Promise<void> {
  await withStagedUpload(
    conn,
    opts,
    (staged) => scpFile(conn, localPath, staged),
    (staged) =>
      installStaged(conn, staged, remotePath, opts, "scpFileAs", final),
    final,
  );
}

/** Closes every control-master connection this process opened. */
export function closeAll(): void {
  for (const conn of pool().values()) {
    try {
      // swamp-quality-ignore deno-command
      new Deno.Command("ssh", {
        args: [
          "-o",
          `ControlPath=${conn.socketPath}`,
          "-O",
          "exit",
          `${conn.username}@${conn.host}`,
        ],
        stdout: "null",
        stderr: "null",
      }).outputSync();
    } catch {
      // ignore close errors
    }
  }
  pool().clear();
}
