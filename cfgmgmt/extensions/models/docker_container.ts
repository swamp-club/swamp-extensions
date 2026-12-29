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

import { z } from "zod";
import {
  nodeHostKeyPolicy,
  nodeHostKeyPolicyInput,
  nodeHostKeys,
  nodeHostKeysInput,
} from "./_lib/host_keys.ts";
import {
  nodeIdentityContent,
  nodeIdentityContentInput,
} from "./_lib/identity.ts";
import { errorMessage, type ModelContext } from "./_lib/context.ts";
import { execSudo, getConnection, shellEscape } from "./_lib/ssh.ts";
import { execChecked, RecordedFailure } from "./_lib/checks.ts";
import type { SshConn } from "./_lib/ssh.ts";

// deno-lint-ignore no-control-regex
const CONTROL_CHARS = /[\x00\r\n]/;

/** A string that cannot break the one-line command sent over SSH. */
function oneLine(label: string) {
  return z.string().refine((s) => !CONTROL_CHARS.test(s), {
    message: `${label} must not contain newlines or NUL bytes`,
  });
}

/**
 * `docker create` flags the model sets from its own fields. Passing one in
 * `extraArgs` would fight that field, or leave the container in a state the
 * field cannot read back, so these are refused there.
 */
const MANAGED_FLAGS: ReadonlyArray<
  { long: readonly string[]; short?: string; use: string }
> = [
  { long: ["--name"], use: "the container name is set by name" },
  { long: ["--publish"], short: "-p", use: "use ports" },
  { long: ["--env"], short: "-e", use: "use environment" },
  { long: ["--volume"], short: "-v", use: "use volumes" },
  { long: ["--restart"], use: "use restart" },
  { long: ["--network", "--net"], use: "use network" },
  { long: ["--init"], use: "use init" },
  {
    long: ["--rm"],
    use: "a container removed when it stops cannot be kept stopped",
  },
];

/**
 * Mount flags that add bind or named-volume mounts. `gather` reads every such
 * mount, so with `volumes` set they would read as drift on every run.
 */
const MOUNT_FLAGS = ["--mount", "--volumes-from"] as const;

/**
 * Short flags of `docker create` that take a value. In a run of combined
 * short flags (`-itp 8080:80`) one of these takes the rest of the argument as
 * its value, so the letters after it are not flags.
 */
const VALUE_SHORT_FLAGS = new Set([
  "a",
  "c",
  "e",
  "h",
  "l",
  "m",
  "p",
  "u",
  "v",
  "w",
]);

/**
 * Whether `arg` is `flag`: the long form alone or as `--flag=value`, or the
 * short letter anywhere in a run of combined short flags before the first one
 * that takes a value (`-p8080:80`, `-itp 8080:80`, `-tv /a:/b`). Short flags
 * are case-sensitive, so `-P` is not `-p`.
 */
function isFlag(
  arg: string,
  long: readonly string[],
  short?: string,
): boolean {
  if (long.some((l) => arg === l || arg.startsWith(`${l}=`))) return true;
  if (short === undefined || arg.startsWith("--") || !arg.startsWith("-")) {
    return false;
  }
  const letter = short.slice(1);
  for (const c of arg.slice(1)) {
    if (c === letter) return true;
    if (VALUE_SHORT_FLAGS.has(c)) return false;
  }
  return false;
}

/** The label that records a digest of the `extraArgs` a container was created with. */
const EXTRA_ARGS_LABEL = "swamp.cfgmgmt.extra-args";

const GlobalArgsSchema = z.object({
  name: z.string().describe("Container name"),
  image: z.string().describe("Docker image (e.g. nginx:1.25)"),
  ensure: z.enum(["running", "stopped", "absent"]).describe(
    "Desired container state",
  ),
  ports: z.array(z.string()).optional().describe(
    'Port mappings (e.g. ["8080:80", "443:443"])',
  ),
  environment: z.array(z.string()).optional().meta({ sensitive: true })
    .describe(
      'Environment variables (e.g. ["FOO=bar"])',
    ),
  volumes: z.array(z.string()).optional().describe(
    'Volume mounts (e.g. ["/host:/container"])',
  ),
  restart: z.enum(["no", "always", "unless-stopped", "on-failure"]).optional()
    .describe("Restart policy"),
  command: z.union([z.string(), z.array(z.string())]).superRefine(
    (command, ctx) => {
      const words = typeof command === "string" ? [command] : command;
      if (words.some((w) => CONTROL_CHARS.test(w))) {
        ctx.addIssue({
          code: "custom",
          message: "command must not contain newlines or NUL bytes",
        });
      }
      if (typeof command === "string") {
        if (/['"\\]/.test(command)) {
          ctx.addIssue({
            code: "custom",
            message:
              "a command string is split on spaces and cannot contain quotes or backslashes; give command as a list of arguments instead",
          });
        }
        if (command.trim() === "") {
          ctx.addIssue({ code: "custom", message: "command cannot be empty" });
        }
      } else if (command.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "command cannot be an empty list",
        });
      }
    },
  ).optional().describe(
    'Override container command: a string split on spaces (e.g. "tini -- myapp"), or a list of arguments (e.g. ["sh", "-c", "echo hi"])',
  ),
  network: z.string().optional().describe(
    "Docker network to connect to (a container:<name> network is not checked for drift)",
  ),
  init: z.boolean().optional().describe(
    "Run an init process as PID 1 (--init), or turn it off (--init=false)",
  ),
  extraArgs: z.array(oneLine("extraArgs[]")).superRefine((args, ctx) => {
    args.forEach((arg, i) => {
      const managed = MANAGED_FLAGS.find((f) => isFlag(arg, f.long, f.short));
      if (managed) {
        ctx.addIssue({
          code: "custom",
          message: `extraArgs cannot contain ${arg}: ${managed.use}`,
          path: [i],
        });
      }
    });
  }).optional().describe(
    'Extra docker create flags, passed before the image, one argument per element (e.g. ["--cap-add", "NET_ADMIN"]). Put secrets in environment, not here',
  ),
  nodeHost: z.string().describe("Hostname or IP of the remote node"),
  nodeUser: z.string().default("root").describe("SSH username"),
  nodePort: z.number().default(22).describe("SSH port"),
  nodeIdentityFile: z.string().optional().describe("Path to SSH private key"),
  nodeIdentityContent,
  nodeHostKeys,
  nodeHostKeyPolicy,
  become: z.boolean().default(false).describe(
    "Enable sudo privilege escalation",
  ),
  becomeUser: z.string().default("root").describe("User to become via sudo"),
  becomePassword: z.string().optional().meta({ sensitive: true }).describe(
    "Password for sudo -S",
  ),
}).superRefine((g, ctx) => {
  if (g.volumes === undefined) return;
  (g.extraArgs ?? []).forEach((arg, i) => {
    if (isFlag(arg, MOUNT_FLAGS)) {
      ctx.addIssue({
        code: "custom",
        message:
          `extraArgs cannot contain ${arg} while volumes is set: those mounts would read as volume drift on every run`,
        path: ["extraArgs", i],
      });
    }
  });
});

type GlobalArgs = z.infer<typeof GlobalArgsSchema>;
type Context = ModelContext<GlobalArgs>;

function sudoOpts(g: GlobalArgs) {
  return {
    become: g.become,
    becomeUser: g.becomeUser,
    becomePassword: g.becomePassword,
  };
}

const StateSchema = z.object({
  name: z.string().describe("Container name"),
  ensure: z.string().describe("Desired state"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    containerExists: z.boolean().describe("Whether the container exists"),
    containerStatus: z.string().nullable().describe(
      "Container status (running, exited, etc.)",
    ),
    imageId: z.string().nullable().describe("Current image ID"),
    currentImage: z.string().nullable().describe("Current image name"),
    ports: z.array(z.string()).describe("Current port mappings"),
    env: z.array(z.string()).meta({ sensitive: true }).describe(
      "Current environment variables",
    ),
    volumes: z.array(z.string()).describe("Current volume mounts"),
    restartPolicy: z.string().nullable().describe("Current restart policy"),
    init: z.boolean().describe("Whether the container runs an init process"),
    extraArgsDigest: z.string().nullable().describe(
      "Digest of the extraArgs the container was created with (null if none)",
    ),
    command: z.array(z.string()).nullable().describe(
      "Current container command (Config.Cmd)",
    ),
    network: z.string().nullable().describe(
      "Current network mode (HostConfig.NetworkMode)",
    ),
    networks: z.array(z.string()).describe("Networks the container is on"),
  }).describe("Current container state"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

type Current = z.infer<typeof StateSchema>["current"];

const LogsSchema = z.object({
  name: z.string().describe("Container name"),
  output: z.string().nullable().describe(
    "Container log output (null if fetching failed)",
  ),
  error: z.string().nullable().describe("Error message if fetching failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

function connect(g: GlobalArgs) {
  return getConnection({
    host: g.nodeHost,
    port: g.nodePort,
    username: g.nodeUser,
    privateKeyPath: g.nodeIdentityFile,
    privateKeyContent: g.nodeIdentityContent,
    hostKeys: g.nodeHostKeys,
    hostKeyPolicy: g.nodeHostKeyPolicy,
  });
}

/** The parts of `docker inspect` output the model reads. */
interface DockerInspect {
  State?: { Status?: string };
  Image?: string;
  Config?: {
    Image?: string;
    Env?: string[] | null;
    Cmd?: string[] | null;
    Labels?: Record<string, string> | null;
  };
  NetworkSettings?: { Networks?: Record<string, unknown> | null };
  HostConfig?: {
    Init?: boolean | null;
    NetworkMode?: string;
    PortBindings?:
      | Record<
        string,
        Array<{ HostIp?: string; HostPort?: string }> | null
      >
      | null;
    RestartPolicy?: { Name?: string };
  };
  Mounts?:
    | Array<{
      Type?: string;
      Name?: string;
      Source?: string;
      Destination?: string;
      RW?: boolean;
    }>
    | null;
}

/**
 * Canonical port mapping, `[hostIp:]hostPort:containerPort[/udp]`, so a
 * desired `127.0.0.1:8080:80/tcp` compares equal to what inspect reports.
 */
function normalizePort(spec: string): string {
  const slash = spec.lastIndexOf("/");
  const proto = slash >= 0 ? spec.slice(slash + 1) : "tcp";
  const parts = (slash >= 0 ? spec.slice(0, slash) : spec).split(":");
  const containerPort = parts.pop() ?? "";
  const hostPort = parts.pop() ?? "";
  const hostIp = parts.join(":");
  return `${hostIp ? `${hostIp}:` : ""}${hostPort}:${containerPort}${
    proto === "tcp" ? "" : `/${proto}`
  }`;
}

/**
 * Canonical mount, `source:destination[:ro]`: bind mounts by host path,
 * named volumes by name; options other than `ro` are dropped.
 */
function normalizeVolume(spec: string): string {
  const [source, destination, options] = spec.split(":");
  const ro = (options ?? "").split(",").includes("ro");
  return `${source}:${destination}${ro ? ":ro" : ""}`;
}

async function gather(client: SshConn, g: GlobalArgs): Promise<Current> {
  const so = sudoOpts(g);

  const result = await execSudo(
    client,
    `docker inspect ${shellEscape(g.name)} 2>/dev/null`,
    so,
  );

  if (result.exitCode !== 0) return emptyCurrent();

  let info: DockerInspect;
  try {
    const parsed: unknown = JSON.parse(result.stdout);
    if (
      !Array.isArray(parsed) || typeof parsed[0] !== "object" ||
      parsed[0] === null
    ) {
      return emptyCurrent();
    }
    info = parsed[0] as DockerInspect;
  } catch {
    return emptyCurrent();
  }

  const containerStatus = info.State?.Status || null;
  const imageId = info.Image || null;
  const currentImage = info.Config?.Image || null;

  const ports: string[] = [];
  const portBindings = info.HostConfig?.PortBindings || {};
  for (const [containerPort, bindings] of Object.entries(portBindings)) {
    for (const binding of bindings ?? []) {
      const hostIp = binding.HostIp ? `${binding.HostIp}:` : "";
      ports.push(
        normalizePort(`${hostIp}${binding.HostPort ?? ""}:${containerPort}`),
      );
    }
  }

  const allEnv: string[] = info.Config?.Env || [];
  const requestedKeys = new Set(
    (g.environment || []).map((e: string) => e.split("=")[0]),
  );
  const env = requestedKeys.size > 0
    ? allEnv.filter((e: string) => requestedKeys.has(e.split("=")[0]))
    : [];
  const volumes: string[] = [];
  for (const mount of info.Mounts || []) {
    // An anonymous volume (an image's VOLUME, named by a 64-hex id) is not
    // something `volumes` can ask for. Counting it as drift would recreate
    // the container on every apply, and the recreated container gets a new,
    // empty anonymous volume: a database image's data would vanish each run.
    if (mount.Type === "volume" && /^[0-9a-f]{64}$/.test(mount.Name ?? "")) {
      continue;
    }
    const source = mount.Type === "bind"
      ? mount.Source
      : mount.Type === "volume"
      ? mount.Name
      : undefined;
    if (source !== undefined) {
      volumes.push(
        `${source}:${mount.Destination ?? ""}${
          mount.RW === false ? ":ro" : ""
        }`,
      );
    }
  }

  const restartPolicy = info.HostConfig?.RestartPolicy?.Name || null;
  const cmd = info.Config?.Cmd;

  return {
    containerExists: true,
    containerStatus,
    imageId,
    currentImage,
    ports: ports.sort(),
    env,
    volumes: volumes.sort(),
    restartPolicy,
    init: info.HostConfig?.Init === true,
    extraArgsDigest: info.Config?.Labels?.[EXTRA_ARGS_LABEL] ?? null,
    command: Array.isArray(cmd) ? cmd : null,
    network: info.HostConfig?.NetworkMode || null,
    networks: Object.keys(info.NetworkSettings?.Networks ?? {}).sort(),
  };
}

/** Network values the runtime reports under another name. */
const UNCOMPARED_NETWORKS = new Set(["private", "default"]);

/** A network name as docker and podman accept one. */
const NETWORK_NAME = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;

/** A network id, which inspect reports by name instead. */
const NETWORK_ID = /^[0-9a-f]{12,64}$/;

/**
 * The network names `docker inspect` reports for a `network` value, or
 * undefined when the value cannot be compared. Only values that reduce to
 * plain network names are compared; anything else is left unmanaged rather
 * than read as drift on every run:
 *
 * - empty: no `--network` is passed;
 * - `container:<name>`, podman's `ns:<path>`, `private` and `default`:
 *   reported as an id, a path or the mode the runtime picked;
 * - docker's `name=<net>,alias=...` form: the `name=` value;
 * - podman's `<net>:<options>` form (and `pasta:...`): the part before the
 *   colon;
 * - podman's `net1,net2` list: each name;
 * - a network id, or anything else that is not a plain name: not compared.
 */
function networkNames(network: string | undefined): string[] | undefined {
  if (
    !network || network.startsWith("container:") ||
    network.startsWith("ns:") || UNCOMPARED_NETWORKS.has(network)
  ) {
    return undefined;
  }
  let names: string[];
  if (network.split(/[,:]/)[0].includes("=")) {
    // Docker's form starts with key=value; podman's starts with the name.
    const name = network.split(",").find((p) => p.startsWith("name="));
    if (name === undefined) return undefined;
    names = [name.slice("name=".length)];
  } else if (network.includes(":")) {
    names = [network.slice(0, network.indexOf(":"))];
  } else {
    names = network.split(",");
  }
  const plain = names.every((n) => NETWORK_NAME.test(n) && !NETWORK_ID.test(n));
  return plain ? names : undefined;
}

/**
 * Warns when the only reason a command reads as changed is that a string
 * command is now split into words: the container was created with the whole
 * string as one argument, which is how this model passed it before
 * 2026.11.29.1. The command itself is not logged.
 */
function warnIfCommandNowSplits(
  g: GlobalArgs,
  current: Current,
  logger: Context["logger"],
) {
  if (
    g.ensure !== "absent" && typeof g.command === "string" &&
    /\s/.test(g.command.trim()) &&
    JSON.stringify(current.command) === JSON.stringify([g.command])
  ) {
    logger.warn(
      "Container {name} on {host} was created with its command as one argument; command is now split into words, so the container will be recreated with a different command. Give command as a one-element list to keep the old behaviour",
      { name: g.name, host: g.nodeHost },
    );
  }
}

/** The command as separate arguments: a string is split on spaces. */
function commandArgv(g: GlobalArgs): string[] | undefined {
  if (g.command === undefined) return undefined;
  return typeof g.command === "string"
    ? g.command.trim().split(/\s+/)
    : g.command;
}

/**
 * SHA-256 of the `extraArgs` list, recorded on the container as a label so a
 * later run can tell whether the flags changed; null when there are none.
 */
async function extraArgsDigest(
  args: string[] | undefined,
): Promise<string | null> {
  if (args === undefined || args.length === 0) return null;
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(args)),
  );
  return Array.from(
    new Uint8Array(hash),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
}

function detectChanges(
  g: GlobalArgs,
  current: Current,
  desiredExtraArgsDigest: string | null,
) {
  const changes: string[] = [];

  if (g.ensure === "absent") {
    if (current.containerExists) changes.push("remove container");
    return changes;
  }

  if (!current.containerExists) {
    changes.push("create container");
    if (g.ensure === "running") changes.push("start container");
    return changes;
  }

  let needRecreate = false;
  if (current.currentImage !== g.image) {
    changes.push(`image: ${current.currentImage} -> ${g.image}`);
    needRecreate = true;
  }

  if (g.ports !== undefined) {
    const desired = g.ports.map(normalizePort).sort();
    const have = [...current.ports].sort();
    if (JSON.stringify(desired) !== JSON.stringify(have)) {
      changes.push(`ports changed`);
      needRecreate = true;
    }
  }

  if (g.environment !== undefined) {
    for (const env of g.environment) {
      if (!current.env.includes(env)) {
        changes.push(`environment changed`);
        needRecreate = true;
        break;
      }
    }
  }

  if (g.volumes !== undefined) {
    const desired = g.volumes.map(normalizeVolume).sort();
    const have = [...current.volumes].sort();
    if (JSON.stringify(desired) !== JSON.stringify(have)) {
      changes.push(`volumes changed`);
      needRecreate = true;
    }
  }

  if (
    g.restart !== undefined && current.restartPolicy !== g.restart
  ) {
    changes.push(
      `restart: ${current.restartPolicy} -> ${g.restart}`,
    );
    needRecreate = true;
  }

  if (g.init !== undefined && current.init !== g.init) {
    changes.push(`init: ${current.init} -> ${g.init}`);
    needRecreate = true;
  }

  if (
    g.extraArgs !== undefined &&
    current.extraArgsDigest !== desiredExtraArgsDigest
  ) {
    changes.push("extraArgs changed");
    needRecreate = true;
  }

  const argv = commandArgv(g);
  if (
    argv !== undefined &&
    JSON.stringify(argv) !== JSON.stringify(current.command ?? [])
  ) {
    changes.push("command changed");
    needRecreate = true;
  }

  // Podman reports a named network under Networks with NetworkMode "bridge".
  const networks = networkNames(g.network);
  const onNetworks = networks === undefined ||
    (networks.length === 1 && current.network === networks[0]) ||
    networks.every((n) => current.networks.includes(n));
  if (!onNetworks) {
    changes.push(`network: ${current.network} -> ${g.network}`);
    needRecreate = true;
  }

  if (needRecreate) {
    if (!changes.includes("create container")) {
      changes.push("recreate container");
    }
  }

  if (g.ensure === "running" && current.containerStatus !== "running") {
    if (!needRecreate) changes.push("start container");
  }
  if (g.ensure === "stopped" && current.containerStatus === "running") {
    changes.push("stop container");
  }

  return changes;
}

function emptyCurrent(): Current {
  return {
    containerExists: false,
    containerStatus: null,
    imageId: null,
    currentImage: null,
    ports: [] as string[],
    env: [] as string[],
    volumes: [] as string[],
    restartPolicy: null,
    init: false,
    extraArgsDigest: null,
    command: null,
    network: null,
    networks: [] as string[],
  };
}

function buildCreateCmd(g: GlobalArgs, extraDigest: string | null) {
  const args = ["docker", "create", "--name", shellEscape(g.name)];
  if (g.ports) {
    for (const p of g.ports) args.push("-p", shellEscape(p));
  }
  if (g.environment) {
    for (const e of g.environment) args.push("-e", shellEscape(e));
  }
  if (g.volumes) {
    for (const v of g.volumes) args.push("-v", shellEscape(v));
  }
  if (g.restart) args.push("--restart", shellEscape(g.restart));
  if (g.network) args.push("--network", shellEscape(g.network));
  if (g.init !== undefined) args.push(g.init ? "--init" : "--init=false");
  for (const a of g.extraArgs ?? []) args.push(shellEscape(a));
  // After extraArgs, so a label of the same name passed there cannot win.
  if (extraDigest !== null) {
    args.push("--label", shellEscape(`${EXTRA_ARGS_LABEL}=${extraDigest}`));
  }
  args.push(shellEscape(g.image));
  for (const word of commandArgv(g) ?? []) args.push(shellEscape(word));
  return args.join(" ");
}

/**
 * Before 2026.11.29.1 a string command reached docker as one argument, and an
 * empty one was skipped. A string the new rules refuse (quotes, backslashes,
 * or blank) keeps exactly what it did: a one-element list, or no command. Any
 * other string is left to be split into words.
 */
function upgradeCommand(
  old: Record<string, unknown>,
): Record<string, unknown> {
  const command = old.command;
  if (typeof command !== "string") return old;
  if (command.trim() === "") {
    const { command: _dropped, ...rest } = old;
    return rest;
  }
  if (/['"\\]/.test(command)) return { ...old, command: [command] };
  return old;
}

/**
 * Manages a Docker container on a remote node over SSH: `check` compares it
 * to the desired image, ports, environment, volumes, restart policy, command,
 * network, init, extraArgs and running state; `apply` creates, recreates, starts, stops or removes it;
 * `logs` captures recent log output; `restart` restarts it.
 */
export const model = {
  type: "@swamp/cfgmgmt/docker_container",
  version: "2026.12.28.3",
  upgrades: [
    {
      toVersion: "2026.11.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.4",
      description:
        "Add optional nodeHostKeys (pinned SSH host keys); existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description:
        "Add optional nodeIdentityContent (SSH key from a vault) and nodeHostKeyPolicy; existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.29.1",
      description:
        "Add optional init and extraArgs (extra docker create flags); command also accepts a list, and a string command is split into words; command and network changes are now detected and recreate the container. A command string the new rules refuse keeps its old single argument as a one-element list, and an empty one is dropped",
      upgradeAttributes: upgradeCommand,
    },
    {
      toVersion: "2026.12.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.3",
      description:
        "No attribute changes. A key given as nodeIdentityContent is held by an ssh-agent and never written to disk; without ssh-agent and ssh-add (OpenSSH 8 or newer) the call fails. Agent forwarding is off for these connections, even if ssh_config turns it on",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: z.object({
    nodeHost: z.string().optional().describe(
      "Hostname or IP of the remote node",
    ),
    nodeUser: z.string().optional().describe("SSH username"),
    nodePort: z.number().optional().describe("SSH port"),
    nodeIdentityFile: z.string().optional().describe("Path to SSH private key"),
    nodeIdentityContent: nodeIdentityContentInput,
    nodeHostKeys: nodeHostKeysInput,
    nodeHostKeyPolicy: nodeHostKeyPolicyInput,
    become: z.boolean().optional().describe("Enable sudo privilege escalation"),
    becomeUser: z.string().optional().describe("User to become via sudo"),
    becomePassword: z.string().optional().meta({ sensitive: true }).describe(
      "Password for sudo -S",
    ),
  }),
  resources: {
    state: {
      description: "Result of check or apply operation",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    logs: {
      description: "Container log output",
      schema: LogsSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    check: {
      description: "Check if Docker container matches desired state (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Checking container {name} on {host}", {
          name: g.name,
          host: g.nodeHost,
        });
        let current: Current | null = null;
        try {
          const client = await connect(g);
          current = await gather(client, g);
          const changes = detectChanges(
            g,
            current,
            await extraArgsDigest(g.extraArgs),
          );
          warnIfCommandNowSplits(g, current, context.logger);
          const status = changes.length === 0 ? "compliant" : "non_compliant";
          const handle = await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status,
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Container {name} on {host} is {status}", {
            name: g.name,
            host: g.nodeHost,
            status,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "docker_container check failed on {host}: {error}",
            { host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status: "failed",
            current: current ?? emptyCurrent(),
            changes: [],
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
    apply: {
      description: "Create, start, stop, or remove a Docker container",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Applying container {name} ({ensure}) on {host}",
          { name: g.name, ensure: g.ensure, host: g.nodeHost },
        );
        let current: Current | null = null;
        let changes: string[] = [];
        try {
          const client = await connect(g);
          current = await gather(client, g);
          const extraDigest = await extraArgsDigest(g.extraArgs);
          changes = detectChanges(g, current, extraDigest);
          warnIfCommandNowSplits(g, current, context.logger);

          if (changes.length === 0) {
            const handle = await context.writeResource("state", g.nodeHost, {
              name: g.name,
              ensure: g.ensure,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info("Container {name} on {host} is compliant", {
              name: g.name,
              host: g.nodeHost,
            });
            return { dataHandles: [handle] };
          }

          const so = sudoOpts(g);

          if (g.ensure === "absent") {
            if (current.containerExists) {
              await execChecked(
                client,
                `docker rm -f ${shellEscape(g.name)}`,
                so,
                "docker rm",
              );
            }
          } else if (changes.includes("recreate container")) {
            if (current.containerStatus === "running") {
              await execSudo(
                client,
                `docker stop ${shellEscape(g.name)}`,
                so,
              );
            }
            if (current.containerExists) {
              await execChecked(
                client,
                `docker rm ${shellEscape(g.name)}`,
                so,
                "docker rm",
              );
            }
            const createResult = await execSudo(
              client,
              buildCreateCmd(g, extraDigest),
              so,
            );
            if (createResult.exitCode !== 0) {
              throw new Error(`docker create failed: ${createResult.stderr}`);
            }
            if (g.ensure === "running") {
              const startResult = await execSudo(
                client,
                `docker start ${shellEscape(g.name)}`,
                so,
              );
              if (startResult.exitCode !== 0) {
                throw new Error(
                  `docker start failed: ${startResult.stderr}`,
                );
              }
            }
          } else if (changes.includes("create container")) {
            const createResult = await execSudo(
              client,
              buildCreateCmd(g, extraDigest),
              so,
            );
            if (createResult.exitCode !== 0) {
              throw new Error(`docker create failed: ${createResult.stderr}`);
            }
            if (changes.includes("start container")) {
              const startResult = await execSudo(
                client,
                `docker start ${shellEscape(g.name)}`,
                so,
              );
              if (startResult.exitCode !== 0) {
                throw new Error(
                  `docker start failed: ${startResult.stderr}`,
                );
              }
            }
          } else if (changes.includes("start container")) {
            const result = await execSudo(
              client,
              `docker start ${shellEscape(g.name)}`,
              so,
            );
            if (result.exitCode !== 0) {
              throw new Error(`docker start failed: ${result.stderr}`);
            }
          } else if (changes.includes("stop container")) {
            const result = await execSudo(
              client,
              `docker stop ${shellEscape(g.name)}`,
              so,
            );
            if (result.exitCode !== 0) {
              throw new Error(`docker stop failed: ${result.stderr}`);
            }
          }

          const updated = await gather(client, g);
          const handle = await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status: "applied",
            current: updated,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Applied {changes} for {name} on {host}", {
            changes,
            name: g.name,
            host: g.nodeHost,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "docker_container apply failed on {host}: {error}",
            { host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status: "failed",
            current: current ?? emptyCurrent(),
            changes,
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
    logs: {
      description: "Fetch recent container logs",
      arguments: z.object({
        lines: z.number().int().positive().default(100).describe(
          "Number of log lines to fetch",
        ),
      }),
      execute: async (args: { lines: number }, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Fetching {lines} log lines of {name} on {host}", {
          lines: args.lines,
          name: g.name,
          host: g.nodeHost,
        });
        try {
          const client = await connect(g);
          const result = await execChecked(
            client,
            `docker logs --tail ${args.lines} ${shellEscape(g.name)} 2>&1`,
            sudoOpts(g),
            "docker logs",
          );
          const handle = await context.writeResource("logs", g.nodeHost, {
            name: g.name,
            output: result.stdout,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Fetched logs of {name} on {host}", {
            name: g.name,
            host: g.nodeHost,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "docker_container logs failed on {host}: {error}",
            { host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("logs", g.nodeHost, {
            name: g.name,
            output: null,
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
    restart: {
      description: "Restart the container (imperative, always runs)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Restarting container {name} on {host}", {
          name: g.name,
          host: g.nodeHost,
        });
        try {
          const client = await connect(g);
          const result = await execSudo(
            client,
            `docker restart ${shellEscape(g.name)}`,
            sudoOpts(g),
          );
          const current = await gather(client, g);
          const detail = result.stderr.trim() || result.stdout.trim();
          const error = result.exitCode === 0
            ? null
            : `docker restart failed ` +
              `with exit code ${result.exitCode}${detail ? `: ${detail}` : ""}`;
          const handle = await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status: error === null ? "applied" : "failed",
            current,
            changes: ["restart container"],
            error,
            timestamp: new Date().toISOString(),
          });
          if (error !== null) throw new RecordedFailure(error);
          context.logger.info("Restarted container {name} on {host}", {
            name: g.name,
            host: g.nodeHost,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "docker_container restart failed on {host}: {error}",
            { host: g.nodeHost, error: errorMessage(err) },
          );
          if (err instanceof RecordedFailure) throw err;
          await context.writeResource("state", g.nodeHost, {
            name: g.name,
            ensure: g.ensure,
            status: "failed",
            current: emptyCurrent(),
            changes: [],
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
  },
  reports: [],
};
