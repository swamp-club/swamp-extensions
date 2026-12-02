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
 * Dirty Frag vulnerability scanner — detects and mitigates CVE-2026-43284
 * (xfrm/ESP page-cache corruption) and CVE-2026-43500 (RxRPC/RXKAD variant)
 * on Linux hosts via local, SSH, or Docker transports.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

type FileWriter = {
  writeLine: (line: string) => Promise<void>;
  finalize: () => Promise<unknown>;
};

type MethodContext = {
  globalArgs: z.infer<typeof GlobalArgsSchema>;
  logger: { info: (msg: string) => void; debug: (msg: string) => void };
  createFileWriter: (fileSpec: string, label: string) => FileWriter;
  writeResource: (
    specName: string,
    instanceName: string,
    data: unknown,
  ) => Promise<unknown>;
};

const GlobalArgsSchema = z.object({
  targetHost: z
    .string()
    .default("localhost")
    .describe("SSH host to scan, or 'localhost' for local detection"),
  sshUser: z
    .string()
    .default("root")
    .describe("SSH user for remote hosts"),
  sshKey: z
    .string()
    .optional()
    .describe("Path to SSH private key for remote hosts"),
  dockerContainer: z
    .string()
    .optional()
    .describe("Docker container name or ID to scan (overrides targetHost/SSH)"),
  dockerImage: z
    .string()
    .optional()
    .describe(
      "Docker image to start and scan — container is created and removed automatically",
    ),
  suBinaryPath: z
    .string()
    .default("/usr/bin/su")
    .describe("Path to the su binary to check for page cache corruption"),
});

const InputsSchema = z.object({
  targetHost: z.string().optional().describe("SSH host to scan"),
  sshUser: z.string().optional().describe("SSH user for remote hosts"),
  sshKey: z.string().optional().describe("Path to SSH private key"),
  dockerContainer: z.string().optional().describe(
    "Docker container name or ID",
  ),
  dockerImage: z.string().optional().describe("Docker image to auto-start"),
  suBinaryPath: z.string().optional().describe("Path to su binary"),
});

const PatchStateSchema = z.enum(["patched", "unpatched", "unknown"]).describe(
  "Whether the running kernel's vendor package carries the fix: unknown when no tracker entry or package could be read",
);

const VulnStatusSchema = z.object({
  scanTimestamp: z.string(),
  hostname: z.string(),
  targetHost: z.string().optional().describe(
    "Address the scan connected to; absent for Docker scans",
  ),
  kernelVersion: z.string(),
  vulnerable: z.boolean(),
  riskLevel: z.enum(["critical", "high", "medium", "low", "none"]),
  summary: z.string(),
  cve202643284: z.object({
    name: z.string(),
    description: z.string(),
    affected: z.boolean(),
    patched: z.boolean(),
    // patched is patchState === "patched"; both absent before 2026.12.02.1
    patchState: PatchStateSchema.optional(),
    patchEvidence: z.string().optional(),
    modulesLoaded: z.array(z.string()),
    modulesAvailable: z.array(z.string()),
    userNamespacesEnabled: z.boolean(),
  }),
  cve202643500: z.object({
    name: z.string(),
    description: z.string(),
    affected: z.boolean(),
    patched: z.boolean(),
    // patched is patchState === "patched"; both absent before 2026.12.02.1
    patchState: PatchStateSchema.optional(),
    patchEvidence: z.string().optional(),
    modulesLoaded: z.array(z.string()),
    modulesAvailable: z.array(z.string()),
  }),
  mitigations: z.object({
    espModulesBlocklisted: z.boolean(),
    rxrpcModuleBlocklisted: z.boolean(),
    userNamespacesRestricted: z.boolean(),
    modprobeBlocklist: z.array(z.string()),
  }),
  indicators: z.object({
    suPageCacheCorrupted: z.boolean(),
    passwdPageCacheCorrupted: z.boolean(),
    suspiciousXfrmSAs: z.boolean(),
    // false when ip xfrm state could not be read; absent before 2026.10.24.1
    xfrmSAsChecked: z.boolean().optional(),
    rxrpcKeysFound: z.boolean(),
    details: z.array(z.string()),
  }),
  recommendations: z.array(z.string()),
  sshUser: z.string().optional().describe(
    "SSH user given with this host as user@host; absent when the model's sshUser was used",
  ),
});

type Transport =
  | { kind: "local" }
  | { kind: "ssh"; args: string[] }
  | { kind: "docker"; container: string };

function present(val: string | undefined): string | undefined {
  return val && val.length > 0 ? val : undefined;
}

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "::1"];

function buildTransport(g: {
  targetHost: string;
  sshUser: string;
  sshKey?: string;
  dockerContainer?: string;
}): Transport {
  const container = present(g.dockerContainer);
  if (container) {
    return { kind: "docker", container };
  }
  if (LOCAL_HOSTS.includes(g.targetHost)) {
    return { kind: "local" };
  }
  const args = ["-o", "StrictHostKeyChecking=no", "-o", "ConnectTimeout=10"];
  if (present(g.sshKey)) args.push("-i", g.sshKey!);
  args.push(`${g.sshUser}@${g.targetHost}`);
  return { kind: "ssh", args };
}

/** A hosts entry: the host, and the SSH user given with it as user@host. */
export type HostEntry = { host: string; sshUser?: string };

/**
 * Split a comma-separated hosts list. An entry may be user@host to log in to
 * that host as user instead of the model's sshUser; a local host is scanned
 * locally, so its user is dropped. Plain entries are kept as listed, repeats
 * included. One remote host listed with two different users is refused, since
 * both would write the same status.
 */
export function parseHosts(hosts: string, sshUser: string): HostEntry[] {
  const entries: HostEntry[] = [];
  const users = new Map<string, string>();
  for (const raw of hosts.split(",")) {
    const entry = raw.trim();
    if (entry.length === 0) continue;
    const at = entry.indexOf("@");
    const host = at < 0 ? entry : entry.slice(at + 1);
    const user = at < 0 ? undefined : entry.slice(0, at);
    if (user !== undefined) {
      if (!/^[A-Za-z0-9._][A-Za-z0-9._-]*$/.test(user)) {
        throw new Error(
          `hosts entry ${JSON.stringify(entry)} has an invalid SSH user`,
        );
      }
      if (host.length === 0 || host.includes("@")) {
        throw new Error(
          `hosts entry ${JSON.stringify(entry)} has an invalid host`,
        );
      }
    }
    if (LOCAL_HOSTS.includes(host)) {
      entries.push({ host });
      continue;
    }
    const effective = user ?? sshUser;
    const other = users.get(host);
    if (other !== undefined && other !== effective) {
      throw new Error(
        `hosts lists ${host} as both ${other}@${host} and ${effective}@${host}; list each host once`,
      );
    }
    users.set(host, effective);
    entries.push(user !== undefined ? { host, sshUser: user } : { host });
  }
  return entries;
}

// Windows device names, which no file may be called whatever its extension.
const RESERVED_STEM = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

/**
 * A target as a data name. Anything outside A-Za-z0-9._- (IPv6 colons, a
 * host:port, an image's name:tag) becomes "-", trailing dots and spaces are
 * dropped, and a Windows device name (CON, com1.txt) or a name starting with
 * "-" (::1 becomes _-1) gets a leading "_".
 * Ordinary hostnames and IPv4 addresses are unchanged.
 */
export function dataName(label: string): string {
  // Trailing dots and spaces go first: the allowlist would turn a space to -.
  const name = label.replace(/[. ]+$/, "").replace(/[^A-Za-z0-9._-]+/g, "-");
  // A name starting with - (::1 is -1) would read as an option on a command
  // line, so it gets a leading _ too.
  return RESERVED_STEM.test(name) || name.startsWith("-") ? `_${name}` : name;
}

/** dataName, refusing a target with nothing left to name its data by. */
export function requireDataName(label: string): string {
  const name = dataName(label);
  if (name.length === 0) {
    throw new Error(
      `target ${
        JSON.stringify(label)
      } has no data name: it is only dots and spaces`,
    );
  }
  return name;
}

/**
 * Refuse a hosts list where two different hosts would write over each other:
 * data names that match ignoring case (a:b and a-b, Web01 and web01), a host
 * whose log (<name>-log) is another host's status (a and a-log), and a host
 * named fleet or fleet-log, whose log or status would be scanFleet's summary
 * log fleet-log. The same
 * host listed twice is allowed, as it always was.
 */
export function assertDistinctDataNames(hosts: string[]): void {
  const statuses = new Map<string, string>();
  for (const host of hosts) {
    const name = requireDataName(host);
    if (name.toLowerCase() === "fleet") {
      throw new Error(
        `host ${
          JSON.stringify(host)
        } would write its log as fleet-log, the fleet summary log; scan it by another name`,
      );
    }
    if (name.toLowerCase() === "fleet-log") {
      throw new Error(
        `host ${
          JSON.stringify(host)
        } would write its status as fleet-log, the fleet summary log's name; scan it by another name`,
      );
    }
    const other = statuses.get(name.toLowerCase());
    if (other !== undefined && other !== host) {
      throw new Error(
        `hosts ${JSON.stringify(other)} and ${
          JSON.stringify(host)
        } would share the data name ${name}; list them in separate runs`,
      );
    }
    statuses.set(name.toLowerCase(), host);
  }
  for (const host of hosts) {
    const log = `${dataName(host)}-log`;
    const other = statuses.get(log.toLowerCase());
    if (other !== undefined && other !== host) {
      throw new Error(
        `the log of host ${
          JSON.stringify(host)
        } (${log}) would share the data name of host ${
          JSON.stringify(other)
        }'s status; list them in separate runs`,
      );
    }
  }
}

function targetLabel(g: {
  targetHost: string;
  dockerContainer?: string;
}): string {
  const container = present(g.dockerContainer);
  if (container) {
    return `docker-${requireDataName(container.slice(0, 12))}`;
  }
  return requireDataName(g.targetHost);
}

async function checkConnectivity(
  host: string,
  port: number,
  logger: { info: (msg: string) => void },
): Promise<void> {
  const proc = new Deno.Command("bash", {
    args: [
      "-c",
      `nc -z -w 5 ${host} ${port} 2>/dev/null || (echo >/dev/tcp/${host}/${port}) 2>/dev/null`,
    ],
    stdout: "piped",
    stderr: "piped",
  });
  const output = await proc.output();
  if (output.code !== 0) {
    throw new Error(
      `Cannot reach ${host}:${port} — host may be down, port closed, or blocked by a security group. Check your network/firewall settings.`,
    );
  }
  logger.info(`TCP connection to ${host}:${port} succeeded`);
}

async function runCmd(
  transport: Transport,
  command: string,
  logger: { debug: (msg: string) => void },
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  let cmd: string[];
  switch (transport.kind) {
    case "docker":
      cmd = ["docker", "exec", transport.container, "bash", "-c", command];
      break;
    case "ssh":
      cmd = ["ssh", ...transport.args, command];
      break;
    default:
      cmd = ["bash", "-c", command];
  }

  logger.debug(`Running: ${cmd.join(" ")}`);
  const proc = new Deno.Command(cmd[0], {
    args: cmd.slice(1),
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
  });

  const output = await proc.output();
  return {
    stdout: new TextDecoder().decode(output.stdout).trim(),
    stderr: new TextDecoder().decode(output.stderr).trim(),
    exitCode: output.code,
  };
}

const BLOCKLIST_LINES = [
  "install esp4 /bin/false",
  "install esp6 /bin/false",
  "install rxrpc /bin/false",
] as const;

/** What XFRM_SA_CHECK prints when ip xfrm state cannot be read. */
export const XFRM_UNREADABLE = "unreadable";

/**
 * Counts XFRM SAs whose SPI matches the dirtyfrag pattern (0xdeadbe1x). Only
 * ip xfrm state lists SAs, and it needs CAP_NET_ADMIN (or iproute2 may be
 * missing), so it prints XFRM_UNREADABLE rather than a count it cannot know.
 */
export const XFRM_SA_CHECK =
  `if out=$(ip xfrm state list 2>/dev/null); then printf '%s\\n' "$out" | grep -ci 'spi 0xdeadbe1[0-9a-f]' || true; else echo ${XFRM_UNREADABLE}; fi`;

/** Escalates tee, which writes nothing here, to check sudo -n will work. */
export const PRIVILEGE_CHECK = "LC_ALL=C sudo -n -- tee /dev/null </dev/null";

// What sudo -n prints when it would need a password or the rule denies it.
// Commands run sudo with LC_ALL=C so these messages are not translated.
const SUDO_REFUSED =
  /a password is required|is not allowed to execute|not in the sudoers file/;

/** One shell command mitigate runs on a host, and which step it belongs to. */
export type MitigationCommand = {
  step: "blocklist" | "unload" | "flush";
  command: string;
};

/**
 * Builds the commands mitigate runs. Unless the session is already root, only
 * the binaries that need privilege (tee, rmmod) run under `sudo -n --` (with
 * LC_ALL=C so refusals can be recognised), with no
 * `sh -c` wrapper, so sudo never prompts and sudoers rules scoped to those
 * binaries keep matching. A module is unloaded only if /proc/modules lists it:
 * /sys/module also lists built-in modules, which rmmod can never remove.
 */
export function buildMitigationCommands(asRoot: boolean): MitigationCommand[] {
  const sudo = asRoot ? "" : "LC_ALL=C sudo -n -- ";
  return [
    {
      step: "blocklist",
      command: `printf '${
        BLOCKLIST_LINES.join("\\n")
      }\\n' | ${sudo}tee /etc/modprobe.d/dirtyfrag.conf >/dev/null`,
    },
    ...["esp4", "esp6", "rxrpc"].map((mod) => ({
      step: "unload" as const,
      command: `! grep -q '^${mod} ' /proc/modules || ${sudo}rmmod ${mod}`,
    })),
    {
      step: "flush",
      command: `echo 3 | ${sudo}tee /proc/sys/vm/drop_caches >/dev/null`,
    },
  ];
}

/**
 * Finalizes a log and returns its handle, or nothing if it could not be saved,
 * so a log failure never turns a finished scan or mitigation into a failure.
 */
async function finalizeLog(
  log: FileWriter,
  logger: { info: (msg: string) => void },
): Promise<unknown[]> {
  try {
    return [await log.finalize()];
  } catch (err) {
    logger.info(
      `Could not save log: ${err instanceof Error ? err.message : String(err)}`,
    );
    return [];
  }
}

async function startDockerImage(
  image: string,
  logger: { info: (msg: string) => void },
): Promise<string> {
  const proc = new Deno.Command("docker", {
    args: ["run", "-d", "--rm", "--privileged", image, "sleep", "3600"],
    stdout: "piped",
    stderr: "piped",
  });
  const output = await proc.output();
  const containerId = new TextDecoder().decode(output.stdout).trim();
  if (output.code !== 0) {
    const stderr = new TextDecoder().decode(output.stderr).trim();
    throw new Error(`Failed to start container from ${image}: ${stderr}`);
  }
  logger.info(`Started container ${containerId.slice(0, 12)} from ${image}`);
  return containerId;
}

async function stopContainer(
  containerId: string,
  logger: { info: (msg: string) => void },
): Promise<void> {
  const proc = new Deno.Command("docker", {
    args: ["stop", containerId],
    stdout: "piped",
    stderr: "piped",
  });
  await proc.output();
  logger.info(`Stopped container ${containerId.slice(0, 12)}`);
}

// --- Kernel patch state: the running kernel's vendor package vs a tracker ---

// Ported from cve/http2shell's versions.ts: extensions are published on their
// own, so they cannot import from one another.

function debOrder(c: string): number {
  if (c === "" || /\d/.test(c)) return 0;
  if (/[A-Za-z]/.test(c)) return c.charCodeAt(0);
  if (c === "~") return -1;
  return c.charCodeAt(0) + 256;
}

function debCompareFragment(a: string, b: string): number {
  let i = 0;
  let j = 0;
  const at = (s: string, k: number) => (k < s.length ? s[k] : "");
  const isDigit = (c: string) => c !== "" && c >= "0" && c <= "9";
  while (i < a.length || j < b.length) {
    let firstDiff = 0;
    while (
      (at(a, i) !== "" && !isDigit(at(a, i))) ||
      (at(b, j) !== "" && !isDigit(at(b, j)))
    ) {
      const ac = debOrder(at(a, i));
      const bc = debOrder(at(b, j));
      if (ac !== bc) return ac - bc;
      i++;
      j++;
    }
    while (at(a, i) === "0") i++;
    while (at(b, j) === "0") j++;
    while (isDigit(at(a, i)) && isDigit(at(b, j))) {
      if (!firstDiff) firstDiff = a.charCodeAt(i) - b.charCodeAt(j);
      i++;
      j++;
    }
    if (isDigit(at(a, i))) return 1;
    if (isDigit(at(b, j))) return -1;
    if (firstDiff) return firstDiff;
  }
  return 0;
}

/** Debian package version comparison (dpkg --compare-versions semantics). */
export function compareDebVersions(a: string, b: string): number {
  const split = (v: string) => {
    const colon = v.indexOf(":");
    const epoch = colon >= 0 ? Number(v.slice(0, colon)) : 0;
    const rest = colon >= 0 ? v.slice(colon + 1) : v;
    const dash = rest.lastIndexOf("-");
    return {
      epoch,
      upstream: dash >= 0 ? rest.slice(0, dash) : rest,
      revision: dash >= 0 ? rest.slice(dash + 1) : "",
    };
  };
  const va = split(a);
  const vb = split(b);
  if (va.epoch !== vb.epoch) return va.epoch - vb.epoch;
  const u = debCompareFragment(va.upstream, vb.upstream);
  if (u !== 0) return u;
  return debCompareFragment(va.revision, vb.revision);
}

/** rpmvercmp: alternating digit and letter segments, with ~ and ^ rules. */
function rpmVerCmp(a: string, b: string): number {
  if (a === b) return 0;
  let i = 0;
  let j = 0;
  const sep = /[^A-Za-z0-9~^]/;
  while (i < a.length || j < b.length) {
    while (i < a.length && sep.test(a[i])) i++;
    while (j < b.length && sep.test(b[j])) j++;
    if (a[i] === "~" || b[j] === "~") {
      if (a[i] !== "~") return 1;
      if (b[j] !== "~") return -1;
      i++;
      j++;
      continue;
    }
    if (a[i] === "^" || b[j] === "^") {
      if (i >= a.length) return -1;
      if (j >= b.length) return 1;
      if (a[i] !== "^") return 1;
      if (b[j] !== "^") return -1;
      i++;
      j++;
      continue;
    }
    if (i >= a.length || j >= b.length) break;
    const numeric = /\d/.test(a[i]);
    const seg = numeric ? /\d/ : /[A-Za-z]/;
    let ei = i;
    while (ei < a.length && seg.test(a[ei])) ei++;
    let ej = j;
    while (ej < b.length && seg.test(b[ej])) ej++;
    const sa = a.slice(i, ei);
    const sb = b.slice(j, ej);
    // A numeric segment is newer than an alphabetic one.
    if (sb === "") return numeric ? 1 : -1;
    if (numeric) {
      const na = sa.replace(/^0+/, "");
      const nb = sb.replace(/^0+/, "");
      if (na.length !== nb.length) return na.length - nb.length;
      if (na !== nb) return na < nb ? -1 : 1;
    } else if (sa !== sb) {
      return sa < sb ? -1 : 1;
    }
    i = ei;
    j = ej;
  }
  if (i >= a.length && j >= b.length) return 0;
  return i >= a.length ? -1 : 1;
}

/** RPM [epoch:]version-release comparison. */
export function compareRpmVersions(a: string, b: string): number {
  const split = (v: string) => {
    const colon = v.indexOf(":");
    const epoch = colon >= 0 ? Number(v.slice(0, colon)) : 0;
    const rest = colon >= 0 ? v.slice(colon + 1) : v;
    const dash = rest.lastIndexOf("-");
    return {
      epoch,
      version: dash >= 0 ? rest.slice(0, dash) : rest,
      release: dash >= 0 ? rest.slice(dash + 1) : "",
    };
  };
  const va = split(a);
  const vb = split(b);
  if (va.epoch !== vb.epoch) return va.epoch - vb.epoch;
  const v = rpmVerCmp(va.version, vb.version);
  if (v !== 0) return v;
  return rpmVerCmp(va.release, vb.release);
}

/** The two CVEs dirtyfrag judges. */
export type DirtyFragCve = "CVE-2026-43284" | "CVE-2026-43500";

export type PatchState = "patched" | "unpatched" | "unknown";

/** A patch state and what it was decided from. */
export type PatchVerdict = { state: PatchState; evidence: string };

/** ID and VERSION_ID from /etc/os-release. */
export type OsRelease = { id: string; versionId: string };

/**
 * The package the running kernel came from: on dpkg systems its source
 * package and source version, on rpm systems its NAME and VERSION-RELEASE.
 */
export type KernelPackage = {
  manager: "dpkg" | "rpm";
  name: string;
  version: string;
};

/** What a vendor says about one CVE in one kernel package line. */
export type KernelFix =
  | { status: "fixed"; version: string; reference: string }
  | { status: "not-fixed"; reference: string }
  | { status: "not-affected"; reference: string };

/** One distribution release's kernel package and its fix per CVE. */
export type KernelFixEntry = {
  /** os-release ID */
  distro: string;
  /** os-release VERSION_ID */
  release: string;
  manager: "dpkg" | "rpm";
  /** dpkg source package, or rpm package NAME */
  package: string;
  /** when the references were last read */
  asOf: string;
  cves: Partial<Record<DirtyFragCve, KernelFix>>;
};

const AS_OF = "2026-12-02";

const UBUNTU_43284 = "https://ubuntu.com/security/CVE-2026-43284";
const UBUNTU_43500 = "https://ubuntu.com/security/CVE-2026-43500";

/**
 * [VERSION_ID, source package, CVE-2026-43284, CVE-2026-43500]: the version
 * Ubuntu released the fix in, or "-" where Ubuntu lists the package as not
 * affected. Every "released" and "not-affected" row of a numbered release in
 * https://ubuntu.com/security/cves/CVE-2026-43284.json and
 * https://ubuntu.com/security/cves/CVE-2026-43500.json (the data behind the
 * CVE pages); rows Ubuntu marks "ignored" (end of life, superseded) are left
 * out and read unknown.
 */
const UBUNTU_FIXES: [string, string, string, string][] = [
  ["26.04", "linux", "7.0.0-22.22", "7.0.0-22.22"],
  ["26.04", "linux-aws", "7.0.0-1006.6", "7.0.0-1006.6"],
  ["26.04", "linux-azure", "7.0.0-1007.7", "7.0.0-1007.7"],
  ["26.04", "linux-azure-fde", "7.0.0-1006.6", "7.0.0-1006.6"],
  ["26.04", "linux-gcp", "7.0.0-1005.5", "7.0.0-1005.5"],
  ["26.04", "linux-gke", "-", "-"],
  ["26.04", "linux-ibm", "7.0.0-1007.7", "7.0.0-1007.7"],
  ["26.04", "linux-nvidia", "7.0.0-1009.9", "7.0.0-1009.9"],
  ["26.04", "linux-nvidia-bos", "-", "-"],
  ["26.04", "linux-oem-7.0", "7.0.0-1008.8", "7.0.0-1008.8"],
  ["26.04", "linux-oracle", "7.0.0-1005.5", "7.0.0-1005.5"],
  ["26.04", "linux-raspi", "7.0.0-1011.11", "7.0.0-1011.11"],
  ["26.04", "linux-realtime", "7.0.0-22.22.1", "7.0.0-22.22.1"],
  ["26.04", "linux-riscv", "7.0.0-22.22.1", "7.0.0-22.22.1"],
  ["26.04", "linux-vmware", "-", "-"],
  ["25.10", "linux", "6.17.0-35.35", "6.17.0-35.35"],
  ["25.10", "linux-aws", "6.17.0-1017.17", "6.17.0-1017.17"],
  ["25.10", "linux-azure", "6.17.0-1017.17", "6.17.0-1017.17"],
  ["25.10", "linux-gcp", "6.17.0-1018.19", "6.17.0-1018.19"],
  ["25.10", "linux-oracle", "6.17.0-1016.16", "6.17.0-1016.16"],
  ["25.10", "linux-raspi", "6.17.0-1018.18", "6.17.0-1018.18"],
  ["25.10", "linux-realtime", "6.17.0-1014.16", "6.17.0-1014.16"],
  ["25.10", "linux-riscv", "6.17.0-35.35.1", "6.17.0-35.35.1"],
  ["24.04", "linux", "6.8.0-124.124", "6.8.0-124.124"],
  ["24.04", "linux-aws", "6.8.0-1057.60", "6.8.0-1057.60"],
  [
    "24.04",
    "linux-aws-6.17",
    "6.17.0-1017.17~24.04.1",
    "6.17.0-1017.17~24.04.1",
  ],
  ["24.04", "linux-aws-7.0", "-", "-"],
  ["24.04", "linux-aws-fips", "6.8.0-1057.60+fips1", "6.8.0-1057.60+fips1"],
  ["24.04", "linux-azure", "6.8.0-1058.64", "6.8.0-1058.64"],
  [
    "24.04",
    "linux-azure-6.17",
    "6.17.0-1017.17~24.04.1",
    "6.17.0-1017.17~24.04.1",
  ],
  ["24.04", "linux-azure-7.0", "-", "-"],
  ["24.04", "linux-azure-fde", "6.8.0-1058.65", "6.8.0-1058.65"],
  ["24.04", "linux-azure-fde-6.17", "-", "-"],
  ["24.04", "linux-azure-fde-7.0", "-", "-"],
  ["24.04", "linux-azure-fips", "6.8.0-1059.65+fips1", "6.8.0-1059.65+fips1"],
  ["24.04", "linux-azure-nvidia", "6.8.0-1039.42", "6.8.0-1039.42"],
  ["24.04", "linux-fips", "6.8.0-124.124+fips1", "6.8.0-124.124+fips1"],
  ["24.04", "linux-gcp", "6.8.0-1060.63", "6.8.0-1060.63"],
  [
    "24.04",
    "linux-gcp-6.17",
    "6.17.0-1018.19~24.04.1",
    "6.17.0-1018.19~24.04.1",
  ],
  ["24.04", "linux-gcp-7.0", "-", "-"],
  ["24.04", "linux-gcp-fips", "6.8.0-1060.63+fips1", "6.8.0-1060.63+fips1"],
  ["24.04", "linux-gke", "6.8.0-1055.61", "6.8.0-1055.61"],
  ["24.04", "linux-gkeop", "6.8.0-1042.45", "6.8.0-1042.45"],
  ["24.04", "linux-hwe-6.17", "6.17.0-35.35~24.04.1", "6.17.0-35.35~24.04.1"],
  ["24.04", "linux-hwe-7.0", "7.0.0-28.28~24.04.1", "7.0.0-28.28~24.04.1"],
  ["24.04", "linux-ibm", "6.8.0-1057.58", "6.8.0-1057.58"],
  ["24.04", "linux-lowlatency", "6.8.0-134.134.1", "6.8.0-134.134.1"],
  ["24.04", "linux-nvidia", "6.8.0-1055.58", "6.8.0-1055.58"],
  ["24.04", "linux-nvidia-6.17", "6.17.0-1021.21", "6.17.0-1021.21"],
  ["24.04", "linux-nvidia-7.0", "-", "-"],
  ["24.04", "linux-nvidia-lowlatency", "6.8.0-1055.58.1", "6.8.0-1055.58.1"],
  ["24.04", "linux-nvidia-tegra", "6.8.0-1026.26", "6.8.0-1026.26"],
  ["24.04", "linux-oem-6.17", "6.17.0-1024.24", "6.17.0-1024.24"],
  ["24.04", "linux-oracle", "6.8.0-1054.55", "6.8.0-1054.55"],
  [
    "24.04",
    "linux-oracle-6.17",
    "6.17.0-1016.16~24.04.1",
    "6.17.0-1016.16~24.04.1",
  ],
  ["24.04", "linux-oracle-7.0", "-", "-"],
  ["24.04", "linux-raspi", "6.8.0-1057.61", "6.8.0-1057.61"],
  ["24.04", "linux-raspi-realtime", "6.8.0-2046.47", "6.8.0-2046.47"],
  ["24.04", "linux-realtime", "6.8.1-1052.53", "6.8.1-1052.53"],
  [
    "24.04",
    "linux-realtime-6.17",
    "6.17.0-1014.16~24.04.1",
    "6.17.0-1014.16~24.04.1",
  ],
  [
    "24.04",
    "linux-riscv-6.17",
    "6.17.0-35.35.1~24.04.1",
    "6.17.0-35.35.1~24.04.1",
  ],
  ["24.04", "linux-riscv-7.0", "-", "-"],
  ["24.04", "linux-vmware", "-", "-"],
  ["24.04", "linux-xilinx", "6.8.0-1032.33", "6.8.0-1032.33"],
  ["22.04", "linux", "5.15.0-181.191", "5.15.0-181.191"],
  ["22.04", "linux-aws", "5.15.0-1109.116", "5.15.0-1109.116"],
  ["22.04", "linux-aws-6.8", "6.8.0-1057.60~22.04.1", "6.8.0-1057.60~22.04.1"],
  ["22.04", "linux-aws-fips", "5.15.0-1109.116+fips1", "5.15.0-1109.116+fips1"],
  ["22.04", "linux-azure", "5.15.0-1114.123", "5.15.0-1114.123"],
  [
    "22.04",
    "linux-azure-6.8",
    "6.8.0-1059.65~22.04.1",
    "6.8.0-1059.65~22.04.1",
  ],
  ["22.04", "linux-azure-fde", "5.15.0-1114.123", "5.15.0-1114.123"],
  [
    "22.04",
    "linux-azure-fde-6.8",
    "6.8.0-1058.65~22.04.1",
    "6.8.0-1058.65~22.04.1",
  ],
  [
    "22.04",
    "linux-azure-fips",
    "5.15.0-1114.123+fips1",
    "5.15.0-1114.123+fips1",
  ],
  ["22.04", "linux-fips", "5.15.0-181.191+fips1", "5.15.0-181.191+fips1"],
  ["22.04", "linux-gcp", "5.15.0-1109.118", "5.15.0-1109.118"],
  ["22.04", "linux-gcp-6.8", "6.8.0-1060.63~22.04.1", "6.8.0-1060.63~22.04.1"],
  ["22.04", "linux-gcp-fips", "5.15.0-1109.118+fips1", "5.15.0-1109.118+fips1"],
  ["22.04", "linux-gke", "5.15.0-1105.111", "5.15.0-1105.111"],
  ["22.04", "linux-gkeop", "5.15.0-1092.100", "5.15.0-1092.100"],
  ["22.04", "linux-hwe-6.8", "6.8.0-124.124~22.04.1", "6.8.0-124.124~22.04.1"],
  ["22.04", "linux-ibm", "5.15.0-1103.106", "5.15.0-1103.106"],
  ["22.04", "linux-ibm-6.8", "6.8.0-1057.58~22.04.1", "6.8.0-1057.58~22.04.1"],
  ["22.04", "linux-intel-iot-realtime", "5.15.0-1101.103", "5.15.0-1101.103"],
  ["22.04", "linux-intel-iotg", "5.15.0-1104.110", "5.15.0-1104.110"],
  ["22.04", "linux-kvm", "5.15.0-1101.106", "5.15.0-1101.106"],
  ["22.04", "linux-lowlatency", "5.15.0-181.191", "5.15.0-181.191"],
  [
    "22.04",
    "linux-lowlatency-hwe-6.8",
    "6.8.0-134.134.1~22.04.1",
    "6.8.0-134.134.1~22.04.1",
  ],
  ["22.04", "linux-nvidia", "5.15.0-1104.105", "5.15.0-1104.105"],
  [
    "22.04",
    "linux-nvidia-6.8",
    "6.8.0-1055.58~22.04.1",
    "6.8.0-1055.58~22.04.1",
  ],
  ["22.04", "linux-nvidia-tegra", "5.15.0-1061.61", "5.15.0-1061.61"],
  ["22.04", "linux-nvidia-tegra-igx", "5.15.0-1050.50", "5.15.0-1050.50"],
  ["22.04", "linux-oracle", "5.15.0-1106.112", "5.15.0-1106.112"],
  [
    "22.04",
    "linux-oracle-6.8",
    "6.8.0-1054.55~22.04.1",
    "6.8.0-1054.55~22.04.1",
  ],
  ["22.04", "linux-raspi", "5.15.0-1103.106", "5.15.0-1103.106"],
  ["22.04", "linux-realtime", "5.15.0-1108.117", "5.15.0-1108.117"],
  [
    "22.04",
    "linux-realtime-6.8",
    "6.8.1-1052.53~22.04.1",
    "6.8.1-1052.53~22.04.1",
  ],
  [
    "22.04",
    "linux-riscv-6.8",
    "6.8.0-124.124~22.04.1",
    "6.8.0-124.124~22.04.1",
  ],
  ["22.04", "linux-xilinx-zynqmp", "5.15.0-1074.78", "5.15.0-1074.78"],
  ["20.04", "linux", "5.4.0-231.251", "5.4.0-231.251"],
  ["20.04", "linux-aws", "5.4.0-1160.170", "5.4.0-1160.170"],
  [
    "20.04",
    "linux-aws-5.15",
    "5.15.0-1109.116~20.04.1",
    "5.15.0-1109.116~20.04.1",
  ],
  ["20.04", "linux-aws-fips", "5.4.0-1160.170+fips1", "5.4.0-1160.170+fips1"],
  ["20.04", "linux-azure", "5.4.0-1164.170", "5.4.0-1164.170"],
  [
    "20.04",
    "linux-azure-5.15",
    "5.15.0-1114.123~20.04.1",
    "5.15.0-1114.123~20.04.1",
  ],
  ["20.04", "linux-azure-fde-5.15", "-", "-"],
  ["20.04", "linux-azure-fips", "5.4.0-1164.170+fips1", "5.4.0-1164.170+fips1"],
  ["20.04", "linux-bluefield", "5.4.0-1119.126", "5.4.0-1119.126"],
  ["20.04", "linux-fips", "5.4.0-1134.144", "5.4.0-1134.144"],
  ["20.04", "linux-gcp", "5.4.0-1163.172", "5.4.0-1163.172"],
  [
    "20.04",
    "linux-gcp-5.15",
    "5.15.0-1109.118~20.04.1",
    "5.15.0-1109.118~20.04.1",
  ],
  ["20.04", "linux-gcp-fips", "5.4.0-1163.172+fips1", "5.4.0-1163.172+fips1"],
  [
    "20.04",
    "linux-hwe-5.15",
    "5.15.0-181.191~20.04.1",
    "5.15.0-181.191~20.04.1",
  ],
  ["20.04", "linux-ibm", "5.4.0-1107.112", "5.4.0-1107.112"],
  [
    "20.04",
    "linux-ibm-5.15",
    "5.15.0-1103.106~20.04.1",
    "5.15.0-1103.106~20.04.1",
  ],
  [
    "20.04",
    "linux-intel-iotg-5.15",
    "5.15.0-1104.110~20.04.1",
    "5.15.0-1104.110~20.04.1",
  ],
  ["20.04", "linux-iot", "5.4.0-1064.67", "5.4.0-1064.67"],
  ["20.04", "linux-kvm", "5.4.0-1147.156", "5.4.0-1147.156"],
  [
    "20.04",
    "linux-lowlatency-hwe-5.15",
    "5.15.0-181.191~20.04.1",
    "5.15.0-181.191~20.04.1",
  ],
  [
    "20.04",
    "linux-nvidia-tegra-5.15",
    "5.15.0-1061.61~20.04.1",
    "5.15.0-1061.61~20.04.1",
  ],
  ["20.04", "linux-oracle", "5.4.0-1158.168", "5.4.0-1158.168"],
  [
    "20.04",
    "linux-oracle-5.15",
    "5.15.0-1106.112~20.04.1",
    "5.15.0-1106.112~20.04.1",
  ],
  ["20.04", "linux-raspi", "5.4.0-1143.156", "5.4.0-1143.156"],
  [
    "20.04",
    "linux-riscv-5.15",
    "5.15.0-1103.107~20.04.1",
    "5.15.0-1103.107~20.04.1",
  ],
  ["20.04", "linux-xilinx-zynqmp", "5.4.0-1078.82", "5.4.0-1078.82"],
  ["18.04", "linux", "4.15.0-251.263", "-"],
  ["18.04", "linux-aws", "4.15.0-1194.207", "-"],
  [
    "18.04",
    "linux-aws-5.4",
    "5.4.0-1160.170~18.04.1",
    "5.4.0-1160.170~18.04.1",
  ],
  ["18.04", "linux-aws-fips", "4.15.0-2132.138", "-"],
  ["18.04", "linux-azure-4.15", "4.15.0-1202.217", "-"],
  [
    "18.04",
    "linux-azure-5.4",
    "5.4.0-1164.170~18.04.1",
    "5.4.0-1164.170~18.04.1",
  ],
  ["18.04", "linux-azure-fips", "4.15.0-2111.117", "-"],
  ["18.04", "linux-fips", "4.15.0-1148.160", "-"],
  ["18.04", "linux-gcp-4.15", "4.15.0-1186.203", "-"],
  [
    "18.04",
    "linux-gcp-5.4",
    "5.4.0-1163.172~18.04.1",
    "5.4.0-1163.172~18.04.1",
  ],
  ["18.04", "linux-gcp-fips", "4.15.0-2094.100", "-"],
  ["18.04", "linux-hwe-5.4", "5.4.0-231.251~18.04.1", "5.4.0-231.251~18.04.1"],
  [
    "18.04",
    "linux-ibm-5.4",
    "5.4.0-1107.112~18.04.1",
    "5.4.0-1107.112~18.04.1",
  ],
  ["18.04", "linux-kvm", "4.15.0-1175.180", "-"],
  ["18.04", "linux-oracle", "4.15.0-1155.166", "-"],
  [
    "18.04",
    "linux-oracle-5.4",
    "5.4.0-1158.168~18.04.1",
    "5.4.0-1158.168~18.04.1",
  ],
  [
    "18.04",
    "linux-raspi-5.4",
    "5.4.0-1143.156~18.04.1",
    "5.4.0-1143.156~18.04.1",
  ],
  ["16.04", "linux", "-", "-"],
  ["16.04", "linux-aws", "-", "-"],
  ["16.04", "linux-aws-hwe", "4.15.0-1194.207~16.04.1", "-"],
  ["16.04", "linux-azure", "4.15.0-1202.217~16.04.1", "-"],
  ["16.04", "linux-fips", "-", "-"],
  ["16.04", "linux-gcp", "4.15.0-1186.203~16.04.1", "-"],
  ["16.04", "linux-hwe", "4.15.0-251.263~16.04.1", "-"],
  ["16.04", "linux-kvm", "-", "-"],
  ["16.04", "linux-oracle", "4.15.0-1155.166~16.04.1", "-"],
  ["14.04", "linux", "-", "-"],
  ["14.04", "linux-aws", "-", "-"],
  ["14.04", "linux-azure", "4.15.0-1202.217~14.04.1", "-"],
  ["14.04", "linux-lts-xenial", "-", "-"],
];

const DEBIAN_43284 =
  "https://security-tracker.debian.org/tracker/CVE-2026-43284";
const DEBIAN_43500 =
  "https://security-tracker.debian.org/tracker/CVE-2026-43500";

/** [VERSION_ID, source package, fixed version for both CVEs]. */
const DEBIAN_FIXES: [string, string, string][] = [
  ["11", "linux", "5.10.251-4"], // DLA-4572-1
  ["11", "linux-6.1", "6.1.170-3~deb11u1"], // DLA-4574-1
  ["12", "linux", "6.1.170-3"], // DSA-6258-1
  ["13", "linux", "6.12.86-1"], // DSA-6253-1
];

const SUSE_ANNOUNCEMENT =
  "https://www.suse.com/support/update/announcement/2026/suse-su-";
const SUSE_43500 = "https://www.suse.com/security/cve/CVE-2026-43500.html";

const REDHAT_43284 = "https://access.redhat.com/security/cve/CVE-2026-43284";
const REDHAT_43500 = "https://access.redhat.com/security/cve/CVE-2026-43500";

/** [VERSION_ID, kernel-core fixed for CVE-2026-43284, RHSA]. */
const REDHAT_FIXES: [string, string, string][] = [
  ["10.2", "6.12.0-211.7.3.el10_2", "RHSA-2026:19074"],
  ["10.1", "6.12.0-124.56.1.el10_1", "RHSA-2026:16062"],
  ["10.0", "6.12.0-55.73.1.el10_0", "RHSA-2026:16314"],
  ["9.8", "5.14.0-687.5.3.el9_8", "RHSA-2026:19225"],
  ["9.7", "5.14.0-611.55.1.el9_7", "RHSA-2026:16206"],
  ["9.6", "5.14.0-570.113.1.el9_6", "RHSA-2026:16312"],
  ["9.4", "5.14.0-427.125.1.el9_4", "RHSA-2026:16100"],
  ["9.2", "5.14.0-284.170.1.el9_2", "RHSA-2026:16328"],
  ["9.0", "5.14.0-70.179.1.el9_0", "RHSA-2026:16202"],
  ["8.10", "4.18.0-553.124.1.el8_10", "RHSA-2026:16195"],
  ["8.8", "4.18.0-477.140.1.el8_8", "RHSA-2026:16061"],
  ["8.6", "4.18.0-372.192.1.el8_6", "RHSA-2026:16204"],
  ["8.4", "4.18.0-305.191.1.el8_4", "RHSA-2026:16201"],
];

const fixed = (version: string, reference: string): KernelFix => ({
  status: "fixed",
  version,
  reference,
});

/**
 * Vendor fix data for the running kernel's package, only as the vendor's own
 * pages state it (read on AS_OF). A distribution, release or kernel package
 * that is not listed reads unknown.
 */
export const KERNEL_FIX_TRACKER: KernelFixEntry[] = [
  ...UBUNTU_FIXES.map(([release, pkg, esp, rxrpc]): KernelFixEntry => ({
    distro: "ubuntu",
    release,
    manager: "dpkg",
    package: pkg,
    asOf: AS_OF,
    cves: {
      "CVE-2026-43284": esp === "-"
        ? { status: "not-affected", reference: UBUNTU_43284 }
        : fixed(esp, UBUNTU_43284),
      "CVE-2026-43500": rxrpc === "-"
        ? { status: "not-affected", reference: UBUNTU_43500 }
        : fixed(rxrpc, UBUNTU_43500),
    },
  })),
  ...DEBIAN_FIXES.map(([release, pkg, version]): KernelFixEntry => ({
    distro: "debian",
    release,
    manager: "dpkg",
    package: pkg,
    asOf: AS_OF,
    cves: {
      "CVE-2026-43284": fixed(version, DEBIAN_43284),
      "CVE-2026-43500": fixed(version, DEBIAN_43500),
    },
  })),
  // SUSE's CVE pages list the newest update naming a CVE; these are the first
  // updates that fixed it, from their announcements. SUSE Linux Micro 6.0 and
  // 6.1 report ID=sl-micro; 6.2 now reports ID=sles VERSION_ID=16.0, whose fix
  // (SUSE-SU-2026:21590-1) is the same version as SLES 16.0's.
  // SUSE Linux Micro installs kernel-default-base, which the same updates
  // ship at its own longer release; both are listed as each update names them.
  ...([
    ["sl-micro", "6.0", "6.4.0-43.1", "6.4.0-43.1.21.20", "202621625-1"],
    ["sl-micro", "6.1", "6.4.0-43.1", "6.4.0-43.1.21.20", "202621636-1"],
    [
      "sles",
      "16.0",
      "6.12.0-160000.30.1",
      "6.12.0-160000.30.1.160000.2.11",
      "202621610-1",
    ],
    [
      "sles",
      "15.6",
      "6.4.0-150600.23.103.1",
      "6.4.0-150600.23.103.1.150600.12.48.1",
      "20261840-1",
    ],
    [
      "opensuse-leap",
      "15.6",
      "6.4.0-150600.23.103.1",
      "6.4.0-150600.23.103.1.150600.12.48.1",
      "20261840-1",
    ],
  ] as const).flatMap(([distro, release, version, base, su]) =>
    ([["kernel-default", version], ["kernel-default-base", base]] as const)
      .map(([pkg, v]): KernelFixEntry => ({
        distro,
        release,
        manager: "rpm",
        package: pkg,
        asOf: AS_OF,
        cves: {
          "CVE-2026-43284": fixed(v, `${SUSE_ANNOUNCEMENT}${su}/`),
          "CVE-2026-43500": fixed(v, `${SUSE_ANNOUNCEMENT}${su}/`),
        },
      }))
  ),
  ...([
    ["kernel-default", "6.4.0-150700.53.45.1"],
    ["kernel-default-base", "6.4.0-150700.53.45.1.150700.17.29.2"],
  ] as const).map(([pkg, version]): KernelFixEntry => ({
    distro: "sles",
    release: "15.7",
    manager: "rpm",
    package: pkg,
    asOf: AS_OF,
    cves: {
      "CVE-2026-43284": fixed(version, `${SUSE_ANNOUNCEMENT}20261825-1/`),
      "CVE-2026-43500": { status: "not-affected", reference: SUSE_43500 },
    },
  })),
  // Red Hat fixes each minor release on its own stream (el9_6, el9_7, ...),
  // and lists CVE-2026-43500 as not affecting RHEL 8, 9 or 10.
  ...REDHAT_FIXES.map(([release, version]): KernelFixEntry => ({
    distro: "rhel",
    release,
    manager: "rpm",
    package: "kernel-core",
    asOf: AS_OF,
    cves: {
      "CVE-2026-43284": fixed(version, REDHAT_43284),
      "CVE-2026-43500": { status: "not-affected", reference: REDHAT_43500 },
    },
  })),
];

/**
 * Prints /etc/os-release, then a marker, then the running build
 * ("signature <" + "/proc/version_signature>" on Ubuntu, "uname-v <uname -v>")
 * and the running kernel's package: "dpkg <source package> <source version>"
 * from linux-modules-<uname -r> (linux-image-<uname -r> when there is none),
 * or else one "rpm <NAME> <VERSION>-<RELEASE>" line per package owning
 * /lib/modules/<uname -r>.
 */
export const KERNEL_PACKAGE_CHECK = "cat /etc/os-release 2>/dev/null || " +
  "cat /usr/lib/os-release 2>/dev/null; echo '@@kernel-package@@'; " +
  'echo "signature $(cat /proc/version_signature 2>/dev/null)"; ' +
  'echo "uname-v $(uname -v 2>/dev/null)"; ' +
  "r=$(uname -r); found=; if command -v dpkg-query >/dev/null 2>&1; then " +
  'for p in "linux-modules-$r" "linux-image-$r"; do ' +
  "v=$(dpkg-query -W -f='${source:Package} ${source:Version}' \"$p\" 2>/dev/null) && " +
  '[ -n "$v" ] && { echo "dpkg $v"; found=1; break; }; done; fi; ' +
  'if [ -z "$found" ] && command -v rpm >/dev/null 2>&1; then ' +
  "rpm -qf --qf 'rpm %{NAME} %{VERSION}-%{RELEASE}\\n' \"/lib/modules/$r\" 2>/dev/null; fi; true";

/** ID and VERSION_ID of an os-release file, or null without an ID. */
export function parseOsRelease(text: string): OsRelease | null {
  const fields = new Map<string, string>();
  for (const line of text.split("\n")) {
    const m = line.trim().match(/^([A-Z_]+)=(.*)$/);
    if (m) fields.set(m[1], m[2].trim().replace(/^(["'])(.*)\1$/, "$2"));
  }
  const id = fields.get("ID");
  return id ? { id, versionId: fields.get("VERSION_ID") ?? "" } : null;
}

/**
 * The kernel package lines KERNEL_PACKAGE_CHECK printed. Ubuntu's
 * linux-image comes from a linux-signed* source package with the same
 * version as the kernel it signs, so it is named after that kernel. Debian's
 * linux-signed-<arch> (linux-signed-6.1-<arch> for bullseye's linux-6.1)
 * versions X+N[~debNNuM] stand for linux (linux-6.1) X-N[~debNNuM].
 */
export function parseKernelPackages(text: string): KernelPackage[] {
  const packages: KernelPackage[] = [];
  for (const line of text.split("\n")) {
    const m = line.trim().match(/^(dpkg|rpm) (\S+) (\S+)$/);
    if (!m) continue;
    const manager = m[1] as "dpkg" | "rpm";
    let name = m[2];
    let version = m[3];
    if (manager === "dpkg") {
      const debianName = name.match(
        /^linux-signed(-\d+\.\d+)?-(?:amd64|arm64|i386)$/,
      );
      const debianVersion = version.match(/^([^+~-]+)\+(\d+)(~deb\d+u\d+)?$/);
      if (debianName && debianVersion) {
        name = `linux${debianName[1] ?? ""}`;
        version = `${debianVersion[1]}-${debianVersion[2]}${
          debianVersion[3] ?? ""
        }`;
      } else if (name === "linux-signed") {
        name = "linux";
      } else if (name.startsWith("linux-signed-")) {
        name = `linux-${name.slice("linux-signed-".length)}`;
      }
    }
    packages.push({ manager, name, version });
  }
  return packages;
}

/**
 * The package version of the running kernel build, from what
 * KERNEL_PACKAGE_CHECK printed: Ubuntu's /proc/version_signature
 * ("Ubuntu 6.8.0-124.124-generic 6.8.12" is 6.8.0-124.124) or Debian's
 * uname -v ("... Debian 6.1.170-1 (2026-05-20)" is 6.1.170-1). Null when
 * neither names one.
 */
export function parseRunningBuild(text: string): string | null {
  for (const line of text.split("\n")) {
    const sig = line.trim().match(
      // The version's own shape ends the match, so a flavour of several
      // words (intel-iotg, nvidia-tegra-igx) never stays in the version.
      /^signature Ubuntu\S* (\d+\.\d+\.\d+-\d+\.\d+(?:\.\d+)*(?:\+fips\d+)?(?:~[^-\s]+)?)-[a-z]/,
    );
    if (sig) return sig[1];
  }
  for (const line of text.split("\n")) {
    const deb = line.trim().match(/^uname-v .*\bDebian (\d[^\s()]*)/);
    if (deb) return deb[1];
  }
  return null;
}

// Ubuntu's ABI.upload and ~release, without the .N or +fipsN some packages
// add to the build their signature names (6.8.0-134.134.1 and
// 6.8.0-124.124+fips1 are the 6.8.0-134.134 and 6.8.0-124.124 builds).
function ubuntuBuild(version: string): string | null {
  const m = version.match(
    /^(\d+\.\d+\.\d+-\d+\.\d+)(?:\.\d+)*(?:\+fips\d+)?(~.*)?$/,
  );
  return m ? `${m[1]}${m[2] ?? ""}` : null;
}

/** "major.minor" of a package version, epoch dropped. */
function kernelLine(version: string): string {
  return version.replace(/^\d+:/, "").match(/^\d+\.\d+/)?.[0] ?? version;
}

/**
 * Whether the running kernel carries the vendor fix for a CVE. A Docker
 * target is unknown (the container's packages are not the host kernel's), as
 * is an unreadable os-release or package and a package the tracker has no
 * entry for; a release the vendor lists as not fixed is unpatched.
 *
 * On dpkg systems an upload with the same ABI replaces the installed package
 * in place while the old build keeps running until a reboot, so the package
 * only picks the tracker entry and the running build's version is what is
 * compared; when it cannot be read the state is unknown. RPM installs each
 * kernel as its own package, so the one owning /lib/modules/<uname -r> is the
 * running build.
 */
export function judgeKernelPatch(
  facts: {
    docker: boolean;
    os: OsRelease | null;
    packages: KernelPackage[];
    /** the running build's package version (dpkg systems), or null */
    running: string | null;
  },
  cve: DirtyFragCve,
  tracker: KernelFixEntry[] = KERNEL_FIX_TRACKER,
): PatchVerdict {
  if (facts.docker) {
    return {
      state: "unknown",
      evidence:
        "Docker target: the container's packages are not the host kernel's; scan the Docker host",
    };
  }
  if (!facts.os) {
    return {
      state: "unknown",
      evidence: "/etc/os-release could not be read",
    };
  }
  const os = `${facts.os.id} ${facts.os.versionId}`.trim();
  if (facts.packages.length === 0) {
    return {
      state: "unknown",
      evidence:
        `the running kernel's package could not be read on ${os} (dpkg-query or rpm)`,
    };
  }
  for (const pkg of facts.packages) {
    const entry = tracker.find((e) =>
      e.distro === facts.os!.id && e.release === facts.os!.versionId &&
      e.manager === pkg.manager && e.package === pkg.name
    );
    const fix = entry?.cves[cve];
    if (!entry || !fix) continue;
    const seen = `${os} ${pkg.name} ${pkg.version}`;
    const source = `${fix.reference}, as of ${entry.asOf}`;
    if (fix.status === "not-fixed") {
      return {
        state: "unpatched",
        evidence: `${seen}: the vendor lists ${cve} as not fixed (${source})`,
      };
    }
    if (fix.status === "not-affected") {
      return {
        state: "patched",
        evidence:
          `${seen}: the vendor lists ${cve} as not affecting it (${source})`,
      };
    }
    let version = pkg.version;
    let subject = seen;
    if (pkg.manager === "dpkg") {
      if (facts.running === null) {
        return {
          state: "unknown",
          evidence:
            `${seen} is installed, but the running build could not be confirmed (no /proc/version_signature or Debian version in uname -v); ${cve} is fixed in ${fix.version} (${source})`,
        };
      }
      const installedBuild = ubuntuBuild(pkg.version);
      const sameBuild = facts.running === pkg.version ||
        (installedBuild !== null &&
          installedBuild === ubuntuBuild(facts.running));
      if (!sameBuild) {
        version = facts.running;
        subject =
          `${os} ${pkg.name}: running build ${facts.running}, installed ${pkg.version}${
            compareDebVersions(pkg.version, facts.running) > 0
              ? " (a reboot is pending)"
              : ""
          },`;
      }
    }
    // A version on another kernel line (a backport, say) is not ordered
    // against this fix.
    if (kernelLine(version) !== kernelLine(fix.version)) {
      return {
        state: "unknown",
        evidence: `${subject} is not on the ${
          kernelLine(fix.version)
        } line the vendor fixed in ${fix.version} (${source})`,
      };
    }
    const compare = pkg.manager === "dpkg"
      ? compareDebVersions
      : compareRpmVersions;
    // A running Ubuntu build is named without the .N or +fipsN its package
    // carries, so a running 6.8.0-134.134 is the fixed 6.8.0-134.134.1 build.
    const runningBuild = pkg.manager === "dpkg" && version !== pkg.version
      ? ubuntuBuild(version)
      : null;
    if (
      runningBuild === null && pkg.manager === "dpkg" &&
      version !== pkg.version && facts.os?.id === "ubuntu"
    ) {
      return {
        state: "unknown",
        evidence:
          `${subject} the running build is not in Ubuntu's ABI.upload form, so it is not compared with the fix ${fix.version} (${source})`,
      };
    }
    const fixBuild = runningBuild === null ? null : ubuntuBuild(fix.version);
    const atOrAbove = runningBuild !== null && fixBuild !== null
      ? compareDebVersions(runningBuild, fixBuild) >= 0
      : compare(version, fix.version) >= 0;
    return atOrAbove
      ? {
        state: "patched",
        evidence:
          `${subject} is at or above the fix ${fix.version} (${source})`,
      }
      : {
        state: "unpatched",
        evidence: `${subject} is below the fix ${fix.version} (${source})`,
      };
  }
  return {
    state: "unknown",
    evidence: `no fix data for ${os} ${
      facts.packages.map((p) => `${p.name} ${p.version}`).join(", ")
    }; check the vendor advisory for ${cve}`,
  };
}

/** What scanHost gathered, for assessRisk to rate. */
export type RiskFacts = {
  hostname: string;
  espModulesLoaded: string[];
  espModulesAvailable: string[];
  rxrpcModulesLoaded: string[];
  rxrpcModulesAvailable: string[];
  userNamespacesEnabled: boolean;
  espBlocklisted: boolean;
  rxrpcBlocklisted: boolean;
  suCorrupted: boolean;
  passwdCorrupted: boolean;
  esp: PatchVerdict;
  rxrpc: PatchVerdict;
};

export type RiskLevel = "critical" | "high" | "medium" | "low" | "none";

/** The rating of a host: its risk level, summary and recommendations. */
export type RiskAssessment = {
  espAffected: boolean;
  rxrpcAffected: boolean;
  riskLevel: RiskLevel;
  vulnerable: boolean;
  summary: string;
  recommendations: string[];
};

/**
 * Rates a host from what scanHost gathered. A variant whose kernel is not
 * known to be fixed counts as unpatched, so an unknown patch state keeps the
 * risk it always had, but the summary says it is unknown and why. Signs of
 * exploitation are critical whatever the patch state.
 */
export function assessRisk(f: RiskFacts): RiskAssessment {
  const espPatched = f.esp.state === "patched";
  const rxrpcPatched = f.rxrpc.state === "patched";
  const espAffected = !espPatched &&
    (f.espModulesLoaded.length > 0 || f.espModulesAvailable.length > 0);
  const rxrpcAffected = !rxrpcPatched &&
    (f.rxrpcModulesLoaded.length > 0 || f.rxrpcModulesAvailable.length > 0);

  const activeCompromise = f.suCorrupted || f.passwdCorrupted;

  const espMitigated = !espAffected || f.espBlocklisted || espPatched;
  const rxrpcMitigated = !rxrpcAffected || f.rxrpcBlocklisted || rxrpcPatched;

  let riskLevel: RiskLevel;
  if (activeCompromise) {
    riskLevel = "critical";
  } else if (
    (espAffected && f.userNamespacesEnabled && !f.espBlocklisted) ||
    (rxrpcAffected && !f.rxrpcBlocklisted)
  ) {
    riskLevel = "critical";
  } else if (espAffected && !f.espBlocklisted) {
    riskLevel = "high";
  } else if ((espAffected || rxrpcAffected) && espMitigated && rxrpcMitigated) {
    riskLevel = "low";
  } else if (espAffected || rxrpcAffected) {
    riskLevel = "medium";
  } else {
    riskLevel = "none";
  }

  const vulnerable = riskLevel !== "none" && riskLevel !== "low";

  const recommendations: string[] = [];
  if (activeCompromise) {
    recommendations.push(
      "IMMEDIATE: System shows signs of active compromise. Isolate the host, preserve evidence, and begin incident response.",
    );
    recommendations.push(
      "Run 'echo 3 > /proc/sys/vm/drop_caches' to flush corrupted page cache (after forensic collection).",
    );
  }
  if (espAffected && !f.espBlocklisted) {
    const blocklist =
      "blocklist esp4/esp6 modules: printf 'install esp4 /bin/false\\ninstall esp6 /bin/false\\n' > /etc/modprobe.d/dirtyfrag-esp.conf";
    recommendations.push(
      f.esp.state === "unpatched"
        ? `Install your vendor's kernel update for CVE-2026-43284 and reboot into it (${f.esp.evidence}), or until then ${blocklist}`
        : `Check your vendor's advisory for CVE-2026-43284 against this kernel (patch state unknown: ${f.esp.evidence}); until it is confirmed fixed, ${blocklist}`,
    );
  }
  if (rxrpcAffected && !f.rxrpcBlocklisted) {
    const blocklist =
      "blocklist rxrpc if AFS is not needed: echo 'install rxrpc /bin/false' > /etc/modprobe.d/dirtyfrag-rxrpc.conf";
    recommendations.push(
      f.rxrpc.state === "unpatched"
        ? `Install your vendor's kernel update for CVE-2026-43500 and reboot into it (${f.rxrpc.evidence}), or until then ${blocklist}`
        : `Check your vendor's advisory for CVE-2026-43500 against this kernel (patch state unknown: ${f.rxrpc.evidence}); until it is confirmed fixed, ${blocklist}`,
    );
  }
  if (f.userNamespacesEnabled && espAffected) {
    recommendations.push(
      "Restrict unprivileged user namespaces to block the ESP variant: sysctl -w kernel.unprivileged_userns_clone=0",
    );
  }
  if (vulnerable) {
    recommendations.push(
      "Deploy auditd or eBPF rules to alert on: splice() from suid binaries to network sockets, rapid XFRM SA creation in user namespaces, AF_RXRPC socket creation from non-AFS processes.",
    );
  }
  if (!vulnerable && !activeCompromise) {
    recommendations.push(
      espPatched && rxrpcPatched
        ? "No action required — the running kernel carries the vendor fix for both CVEs."
        : "No action required — system appears patched or not affected.",
    );
  }

  const variant = (name: string, affected: boolean, v: PatchVerdict) =>
    !affected
      ? ""
      : v.state === "unknown"
      ? `${name} variant patch state unknown (${v.evidence}). `
      : `${name} variant exploitable (kernel not fixed). `;

  const summary = activeCompromise
    ? `ACTIVE COMPROMISE DETECTED on ${f.hostname}. Dirty Frag exploitation artifacts found.`
    : vulnerable
    ? `${f.hostname} is ${riskLevel}-risk for Dirty Frag (CVE-2026-43284/CVE-2026-43500). ${
      variant("ESP", espAffected, f.esp)
    }${variant("RxRPC", rxrpcAffected, f.rxrpc)}Mitigations needed.`
    : `${f.hostname} does not appear vulnerable to Dirty Frag.`;

  return {
    espAffected,
    rxrpcAffected,
    riskLevel,
    vulnerable,
    summary,
    recommendations,
  };
}

/** A scanned CVE's patch fields, for the status mitigate writes. */
function patchFieldsOf(
  cve: { patched: boolean; patchState: PatchState; patchEvidence: string },
): { patched: boolean; patchState: PatchState; patchEvidence: string } {
  return {
    patched: cve.patched,
    patchState: cve.patchState,
    patchEvidence: cve.patchEvidence,
  };
}

async function scanHost(
  transport: Transport,
  host: string,
  suBinaryPath: string,
  log: { writeLine: (msg: string) => Promise<void> },
  logger: { info: (msg: string) => void; debug: (msg: string) => void },
) {
  // Network connectivity check for remote hosts
  if (transport.kind === "ssh") {
    await log.writeLine(`Checking TCP connectivity to ${host}:22...\n`);
    await checkConnectivity(host, 22, logger);
    await log.writeLine(`TCP connection OK\n\n`);
  }

  const kernelResult = await runCmd(transport, "uname -r", logger);
  if (kernelResult.exitCode !== 0 || kernelResult.stdout.length === 0) {
    const errMsg = kernelResult.stderr || "No output from uname -r";
    throw new Error(`Cannot execute commands on ${host}: ${errMsg}`);
  }
  const kernelVersion = kernelResult.stdout;

  const hostnameResult = await runCmd(transport, "hostname", logger);
  const hostname = hostnameResult.stdout || host;

  await log.writeLine(`Host: ${hostname}\n`);
  await log.writeLine(`Kernel: ${kernelVersion}\n`);

  // Module analysis
  await log.writeLine("\n=== Module Analysis ===\n");
  const lsmodResult = await runCmd(
    transport,
    "cat /proc/modules 2>/dev/null || echo ''",
    logger,
  );
  const loadedModules = lsmodResult.stdout;

  const espModulesLoaded: string[] = [];
  const rxrpcModulesLoaded: string[] = [];
  for (const mod of ["esp4", "esp6"]) {
    if (new RegExp(`^${mod}\\s`, "m").test(loadedModules)) {
      espModulesLoaded.push(mod);
    }
  }
  if (/^rxrpc\s/m.test(loadedModules)) {
    rxrpcModulesLoaded.push("rxrpc");
  }

  for (const mod of ["esp4", "esp6"]) {
    if (!espModulesLoaded.includes(mod)) {
      const r = await runCmd(
        transport,
        `test -d /sys/module/${mod} && echo LOADED || echo NO`,
        logger,
      );
      if (r.stdout === "LOADED") espModulesLoaded.push(mod);
    }
  }
  if (rxrpcModulesLoaded.length === 0) {
    const r = await runCmd(
      transport,
      "test -d /sys/module/rxrpc && echo LOADED || echo NO",
      logger,
    );
    if (r.stdout === "LOADED") rxrpcModulesLoaded.push("rxrpc");
  }

  await log.writeLine(
    `ESP modules loaded: ${
      espModulesLoaded.length > 0 ? espModulesLoaded.join(", ") : "none"
    }\n`,
  );
  await log.writeLine(
    `RxRPC modules loaded: ${
      rxrpcModulesLoaded.length > 0 ? rxrpcModulesLoaded.join(", ") : "none"
    }\n`,
  );

  const espModulesAvailable: string[] = [];
  const rxrpcModulesAvailable: string[] = [];

  for (const mod of ["esp4", "esp6"]) {
    const r = await runCmd(
      transport,
      `find /lib/modules/$(uname -r) -name '${mod}.ko*' 2>/dev/null | head -1`,
      logger,
    );
    if (r.stdout.length > 0) espModulesAvailable.push(mod);
  }
  const rxrpcFind = await runCmd(
    transport,
    "find /lib/modules/$(uname -r) -name 'rxrpc.ko*' 2>/dev/null | head -1",
    logger,
  );
  if (rxrpcFind.stdout.length > 0) rxrpcModulesAvailable.push("rxrpc");

  const builtinResult = await runCmd(
    transport,
    "grep -c rxrpc /lib/modules/$(uname -r)/modules.builtin 2>/dev/null || echo 0",
    logger,
  );
  if (parseInt(builtinResult.stdout) > 0) {
    rxrpcModulesAvailable.push("rxrpc (built-in)");
    await log.writeLine("rxrpc is built-in to the kernel\n");
  }

  // Namespace check
  await log.writeLine("\n=== Namespace Check ===\n");
  const unshareSysctl = await runCmd(
    transport,
    "cat /proc/sys/kernel/unprivileged_userns_clone 2>/dev/null || echo 'not_found'",
    logger,
  );
  const appArmorNs = await runCmd(
    transport,
    "cat /proc/sys/kernel/apparmor_restrict_unprivileged_userns 2>/dev/null || echo 'not_found'",
    logger,
  );

  let userNamespacesEnabled = true;
  if (unshareSysctl.stdout === "0") {
    userNamespacesEnabled = false;
    await log.writeLine(
      "Unprivileged user namespaces are disabled via sysctl\n",
    );
  } else if (appArmorNs.stdout === "1") {
    userNamespacesEnabled = false;
    await log.writeLine("AppArmor restricts unprivileged user namespaces\n");
  } else {
    await log.writeLine("Unprivileged user namespaces appear to be enabled\n");
  }

  // Mitigation check
  await log.writeLine("\n=== Mitigation Check ===\n");
  const blocklistResult = await runCmd(
    transport,
    "grep -rh 'install.*esp4\\|install.*esp6\\|install.*rxrpc\\|blacklist.*esp4\\|blacklist.*esp6\\|blacklist.*rxrpc' /etc/modprobe.d/ 2>/dev/null || echo ''",
    logger,
  );
  const blocklistLines = blocklistResult.stdout
    .split("\n")
    .filter((l) => l.length > 0);

  const espBlocklisted = blocklistLines.some((l) => /esp4/.test(l)) &&
    blocklistLines.some((l) => /esp6/.test(l));
  const rxrpcBlocklisted = blocklistLines.some((l) => /rxrpc/.test(l));

  await log.writeLine(`ESP modules blocklisted: ${espBlocklisted}\n`);
  await log.writeLine(`RxRPC module blocklisted: ${rxrpcBlocklisted}\n`);

  // Patch detection: the running kernel's vendor package against the tracker
  await log.writeLine("\n=== Patch Detection ===\n");
  const docker = transport.kind === "docker";
  let os: OsRelease | null = null;
  let packages: KernelPackage[] = [];
  let running: string | null = null;
  if (!docker) {
    const pkgCheck = await runCmd(transport, KERNEL_PACKAGE_CHECK, logger);
    const [osText, pkgText = ""] = pkgCheck.stdout.split("@@kernel-package@@");
    os = parseOsRelease(osText);
    packages = parseKernelPackages(pkgText);
    running = parseRunningBuild(pkgText);
    await log.writeLine(
      `OS: ${os ? `${os.id} ${os.versionId}` : "unknown"}\n`,
    );
    await log.writeLine(`Running build: ${running ?? "unknown"}\n`);
    await log.writeLine(
      `Kernel package: ${
        packages.length > 0
          ? packages.map((p) => `${p.name} ${p.version}`).join(", ")
          : "unknown"
      }\n`,
    );
  }
  const espPatch = judgeKernelPatch(
    { docker, os, packages, running },
    "CVE-2026-43284",
  );
  const rxrpcPatch = judgeKernelPatch(
    { docker, os, packages, running },
    "CVE-2026-43500",
  );
  await log.writeLine(
    `CVE-2026-43284 (ESP): ${espPatch.state} — ${espPatch.evidence}\n`,
  );
  await log.writeLine(
    `CVE-2026-43500 (RxRPC): ${rxrpcPatch.state} — ${rxrpcPatch.evidence}\n`,
  );

  // Indicator of compromise check
  await log.writeLine("\n=== Indicator of Compromise Check ===\n");
  const indicators: string[] = [];

  const passwdCheck = await runCmd(transport, "head -1 /etc/passwd", logger);
  const passwdCorrupted = /^root::/.test(passwdCheck.stdout);
  if (passwdCorrupted) {
    indicators.push(
      "CRITICAL: /etc/passwd root entry has empty password field (root::) — likely RxRPC variant exploitation",
    );
    await log.writeLine("!!! /etc/passwd has empty root password field !!!\n");
  } else {
    await log.writeLine("/etc/passwd root entry appears normal\n");
  }

  const suCheck = await runCmd(
    transport,
    `od -A n -t x1 -N 192 ${suBinaryPath} 2>/dev/null | tr -d ' \\n'`,
    logger,
  );
  const suHex = suCheck.stdout;
  const shellcodeSignature = "31ff31f631c0b06a";
  const suCorrupted = suHex.includes(shellcodeSignature);
  if (suCorrupted) {
    indicators.push(
      `CRITICAL: ${suBinaryPath} page cache contains dirtyfrag shellcode signature at offset 0x78`,
    );
    await log.writeLine(
      `!!! ${suBinaryPath} contains exploit shellcode signature !!!\n`,
    );
  } else {
    await log.writeLine(`${suBinaryPath} page cache appears clean\n`);
  }

  const xfrmCheck = await runCmd(transport, XFRM_SA_CHECK, logger);
  // Only a count means ip xfrm state was read; XFRM_UNREADABLE, or nothing at
  // all when the transport failed, means the SAs were not checked.
  const xfrmChecked = /^\d+$/.test(xfrmCheck.stdout);
  const suspiciousXfrm = xfrmChecked && parseInt(xfrmCheck.stdout) > 2;
  if (!xfrmChecked) {
    await log.writeLine(
      "XFRM SA check skipped: ip xfrm state needs root (CAP_NET_ADMIN) and iproute2\n",
    );
  }
  if (suspiciousXfrm) {
    indicators.push(
      "WARNING: XFRM Security Associations with sequential SPIs matching dirtyfrag pattern (0xDEADBE1x) detected",
    );
    await log.writeLine(
      "!!! Suspicious XFRM SAs with dirtyfrag SPI pattern found !!!\n",
    );
  }

  const keyCheck = await runCmd(
    transport,
    "cat /proc/keys 2>/dev/null | grep -c 'rxrpc' || echo 0",
    logger,
  );
  const rxrpcKeysFound = parseInt(keyCheck.stdout) > 0;
  if (rxrpcKeysFound) {
    indicators.push(
      "WARNING: RxRPC keys found in process keyrings — may indicate exploitation or legitimate AFS usage",
    );
  }

  const {
    espAffected,
    rxrpcAffected,
    riskLevel,
    vulnerable,
    summary,
    recommendations,
  } = assessRisk({
    hostname,
    espModulesLoaded,
    espModulesAvailable,
    rxrpcModulesLoaded,
    rxrpcModulesAvailable,
    userNamespacesEnabled,
    espBlocklisted,
    rxrpcBlocklisted,
    suCorrupted,
    passwdCorrupted,
    esp: espPatch,
    rxrpc: rxrpcPatch,
  });

  await log.writeLine(`\n=== Result: ${riskLevel.toUpperCase()} ===\n`);
  await log.writeLine(`${summary}\n`);

  return {
    scanTimestamp: new Date().toISOString(),
    hostname,
    // A Docker scan is given the model's targetHost, not what it scanned.
    targetHost: transport.kind === "docker" ? undefined : host,
    kernelVersion,
    vulnerable,
    riskLevel,
    summary,
    cve202643284: {
      name: "CVE-2026-43284",
      description:
        "xfrm-ESP page-cache write via splice — 4-byte controlled write per SA using ESN seq_hi",
      affected: espAffected,
      patched: espPatch.state === "patched",
      patchState: espPatch.state,
      patchEvidence: espPatch.evidence,
      modulesLoaded: espModulesLoaded,
      modulesAvailable: espModulesAvailable,
      userNamespacesEnabled,
    },
    cve202643500: {
      name: "CVE-2026-43500",
      description:
        "RxRPC RXKAD page-cache write via splice — 8-byte write per trigger using pcbc(fcrypt) decrypt",
      affected: rxrpcAffected,
      patched: rxrpcPatch.state === "patched",
      patchState: rxrpcPatch.state,
      patchEvidence: rxrpcPatch.evidence,
      modulesLoaded: rxrpcModulesLoaded,
      modulesAvailable: rxrpcModulesAvailable,
    },
    mitigations: {
      espModulesBlocklisted: espBlocklisted,
      rxrpcModuleBlocklisted: rxrpcBlocklisted,
      userNamespacesRestricted: !userNamespacesEnabled,
      modprobeBlocklist: blocklistLines,
    },
    indicators: {
      suPageCacheCorrupted: suCorrupted,
      passwdPageCacheCorrupted: passwdCorrupted,
      suspiciousXfrmSAs: suspiciousXfrm,
      xfrmSAsChecked: xfrmChecked,
      rxrpcKeysFound,
      details: indicators,
    },
    recommendations,
  };
}

export const model = {
  type: "@swamp/cve/dirtyfrag",
  version: "2026.12.02.1",
  upgrades: [
    {
      toVersion: "2026.05.08.4",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.08.5",
      description: "Rename blacklist fields to blocklist",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const mitigations = old.mitigations as
          | Record<string, unknown>
          | undefined;
        if (mitigations) {
          if ("espModulesBlacklisted" in mitigations) {
            mitigations.espModulesBlocklisted =
              mitigations.espModulesBlacklisted;
            delete mitigations.espModulesBlacklisted;
          }
          if ("rxrpcModuleBlacklisted" in mitigations) {
            mitigations.rxrpcModuleBlocklisted =
              mitigations.rxrpcModuleBlacklisted;
            delete mitigations.rxrpcModuleBlacklisted;
          }
          if ("modprobeBlacklist" in mitigations) {
            mitigations.modprobeBlocklist = mitigations.modprobeBlacklist;
            delete mitigations.modprobeBlacklist;
          }
        }
        return old;
      },
    },
    {
      toVersion: "2026.06.04.1",
      description: "Copyright and branding update to Elder Swamp Club, Inc. " +
        "No code, schema, or behavior change.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.04.2",
      description: "Version bump to publish missing upgrade entries from " +
        "2026.06.04.1. No code, schema, or behavior change.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.22.1",
      description: "mitigate uses sudo -n and reports failed commands; " +
        "logs are saved as <host>-log. No schema change.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.22.2",
      description: "status records the scanned address as optional " +
        "targetHost; the report suggests commands for the running model.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.24.1",
      description: "scan matches only dirtyfrag SPIs in ip xfrm state and " +
        "records optional indicators.xfrmSAsChecked, false when SAs cannot " +
        "be read without root.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.24.2",
      description:
        "hosts entries may be user@host to log in to that host as user; plain entries still use sshUser. status records the optional sshUser for such hosts. Existing arguments are unchanged.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.02.1",
      description: "scan judges each CVE against the vendor's fixed kernel " +
        "package and records optional patchState and patchEvidence; status " +
        "and logs are named by a data-safe form of the host. No data change.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  reports: [
    "@swamp/cve/dirtyfrag-report",
  ],
  resources: {
    status: {
      description:
        "Vulnerability assessment for CVE-2026-43284 and CVE-2026-43500 (Dirty Frag)",
      schema: VulnStatusSchema,
      lifetime: "infinite",
      garbageCollection: 20,
    },
  },
  files: {
    log: {
      description: "Scan execution log",
      contentType: "text/plain",
      lifetime: "7d",
      garbageCollection: 5,
      streaming: true,
    },
  },
  methods: {
    scan: {
      description:
        "Scan a single host for Dirty Frag vulnerability exposure (CVE-2026-43284 + CVE-2026-43500)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: MethodContext) => {
        const g = context.globalArgs;
        const logger = context.logger;

        let autoContainer: string | undefined;
        if (present(g.dockerImage) && !present(g.dockerContainer)) {
          autoContainer = await startDockerImage(g.dockerImage!, logger);
          g.dockerContainer = autoContainer;
        }

        const transport = buildTransport(g);
        const label = targetLabel(g);
        const log = context.createFileWriter("log", `${label}-log`);
        const container = present(g.dockerContainer);

        await log.writeLine(
          `[${
            new Date().toISOString()
          }] Starting Dirty Frag vulnerability scan\n`,
        );
        await log.writeLine(
          `Target: ${
            container ? `docker-${container.slice(0, 12)}` : g.targetHost
          }\n\n`,
        );

        const result = await scanHost(
          transport,
          g.targetHost,
          g.suBinaryPath,
          log,
          logger,
        );

        if (autoContainer) {
          await log.writeLine(
            `\nStopping auto-created container ${autoContainer.slice(0, 12)}\n`,
          );
          await stopContainer(autoContainer, logger);
        }

        const logHandles = await finalizeLog(log, logger);

        const handle = await context.writeResource("status", label, result);
        return { dataHandles: [handle, ...logHandles] };
      },
    },

    scanFleet: {
      description:
        "Scan multiple hosts for Dirty Frag vulnerability. Pass a comma-separated list of IPs; each connects as the model's SSH user and key, or as user for a user@host entry.",
      arguments: z.object({
        hosts: z
          .string()
          .describe(
            "Comma-separated list of host IPs or hostnames to scan; user@host logs in to that host as user instead of sshUser",
          ),
      }),
      execute: async (
        args: { hosts: string },
        context: MethodContext,
      ) => {
        const g = context.globalArgs;
        const logger = context.logger;
        const entries = parseHosts(args.hosts, g.sshUser);
        const hosts = entries.map((e) => e.host);
        assertDistinctDataNames(hosts);
        const summaryLog = context.createFileWriter("log", "fleet-log");
        const logHandles: unknown[] = [];

        await summaryLog.writeLine(
          `[${new Date().toISOString()}] Dirty Frag fleet scan\n`,
        );
        await summaryLog.writeLine(
          `Hosts: ${hosts.join(", ")} (${hosts.length} total)\n`,
        );
        await summaryLog.writeLine(`Scanning all hosts in parallel...\n\n`);

        const settled = await Promise.allSettled(
          entries.map(async ({ host, sshUser }) => {
            const transport = buildTransport({
              targetHost: host,
              sshUser: sshUser ?? g.sshUser,
              sshKey: present(g.sshKey),
            });
            const hostLog = context.createFileWriter(
              "log",
              `${dataName(host)}-log`,
            );
            try {
              await hostLog.writeLine(
                `[${new Date().toISOString()}] Scanning ${host}\n\n`,
              );
              const result = await scanHost(
                transport,
                host,
                g.suBinaryPath,
                hostLog,
                logger,
              );
              return {
                host,
                result: sshUser !== undefined ? { ...result, sshUser } : result,
              };
            } finally {
              logHandles.push(...await finalizeLog(hostLog, logger));
            }
          }),
        );

        const handles = [];
        const results = [];

        for (const outcome of settled) {
          if (outcome.status === "fulfilled") {
            const { host, result } = outcome.value;
            results.push({ host, ...result });
            const handle = await context.writeResource(
              "status",
              dataName(host),
              result,
            );
            handles.push(handle);
            await summaryLog.writeLine(
              `${host}: ${result.riskLevel.toUpperCase()} — ${result.summary}\n`,
            );
          } else {
            const errMsg = outcome.reason instanceof Error
              ? outcome.reason.message
              : String(outcome.reason);
            const host = errMsg.match(/Cannot .+ on (.+?):/)?.[1] || "unknown";
            results.push({ host, error: errMsg });
            await summaryLog.writeLine(`${host}: ERROR — ${errMsg}\n`);
          }
        }

        const total = results.length;
        const vulnerable =
          results.filter((r) => "vulnerable" in r && r.vulnerable).length;
        const errors = results.filter((r) => "error" in r).length;
        const clean = total - vulnerable - errors;

        await summaryLog.writeLine(`\n${"=".repeat(60)}\n`);
        await summaryLog.writeLine(`FLEET SUMMARY: ${total} hosts scanned\n`);
        await summaryLog.writeLine(`  Vulnerable: ${vulnerable}\n`);
        await summaryLog.writeLine(`  Clean:      ${clean}\n`);
        await summaryLog.writeLine(`  Errors:     ${errors}\n`);
        await summaryLog.writeLine(`${"=".repeat(60)}\n`);

        logHandles.push(...await finalizeLog(summaryLog, logger));
        return { dataHandles: [...handles, ...logHandles] };
      },
    },

    mitigate: {
      description:
        "Apply mitigations for Dirty Frag: blocklist vulnerable modules and restrict user namespaces. Accepts a single host or comma-separated list.",
      arguments: z.object({
        dryRun: z
          .boolean()
          .default(true)
          .describe("If true, only print the commands without executing them"),
        hosts: z
          .string()
          .optional()
          .describe(
            "Comma-separated list of hosts to mitigate (overrides targetHost); user@host logs in to that host as user instead of sshUser",
          ),
      }),
      execute: async (
        args: { dryRun: boolean; hosts?: string },
        context: MethodContext,
      ) => {
        const g = context.globalArgs;
        const logger = context.logger;

        const entries: HostEntry[] = present(args.hosts)
          ? parseHosts(args.hosts!, g.sshUser)
          : [{ host: g.targetHost }];
        const hostList = entries.map((e) => e.host);
        if (present(args.hosts)) assertDistinctDataNames(hostList);
        else requireDataName(g.targetHost);

        const logHandles: unknown[] = [];

        const mitigateHost = async ({ host, sshUser }: HostEntry) => {
          const transport = buildTransport({
            targetHost: host,
            sshUser: sshUser ?? g.sshUser,
            sshKey: present(g.sshKey),
          });
          const log = context.createFileWriter("log", `${dataName(host)}-log`);

          try {
            await log.writeLine(`Scanning ${host} for vulnerability...\n`);
            const scanResult = await scanHost(
              transport,
              host,
              g.suBinaryPath,
              log,
              logger,
            );
            const patch = {
              esp: patchFieldsOf(scanResult.cve202643284),
              rxrpc: patchFieldsOf(scanResult.cve202643500),
            };

            if (!scanResult.vulnerable) {
              await log.writeLine(
                `\n${host} is not vulnerable — skipping mitigation.\n`,
              );
              return {
                host,
                patch,
                kernelVersion: scanResult.kernelVersion,
                skipped: true,
                results: ["Not vulnerable — no action taken"],
                failures: [] as string[],
                privilegeFailure: false,
                blocklisted: false,
              };
            }

            await log.writeLine(
              `\n${host} is ${scanResult.riskLevel} risk — proceeding with mitigation${
                args.dryRun ? " (DRY RUN)" : ""
              }.\n\n`,
            );

            const results: string[] = [];
            const whoami = await runCmd(transport, "whoami", logger);
            if (whoami.exitCode !== 0 || whoami.stdout.length === 0) {
              throw new Error(
                `Cannot run whoami on ${host}: ${whoami.stderr || "no output"}`,
              );
            }
            const asRoot = whoami.stdout === "root";

            // Non-interactive sudo never prompts, so it fails here instead of
            // hanging on a password prompt or failing command by command. The
            // check escalates tee itself, so a sudoers rule scoped to the
            // binaries mitigate uses passes it.
            if (!asRoot) {
              const check = await runCmd(transport, PRIVILEGE_CHECK, logger);
              await log.writeLine(
                `Privilege check: ${PRIVILEGE_CHECK} exit=${check.exitCode}\n`,
              );
              results.push(
                `Privilege check: ${PRIVILEGE_CHECK} (exit=${check.exitCode})`,
              );
              if (check.exitCode !== 0) {
                const reason = check.exitCode === 127
                  ? `sudo is not installed on ${host}`
                  : `sudo needs a password or is not permitted for tee (${PRIVILEGE_CHECK} exited ${check.exitCode}${
                    check.stderr ? `: ${check.stderr}` : ""
                  })`;
                await log.writeLine(`\n${reason}. No commands were run.\n`);
                return {
                  host,
                  patch,
                  kernelVersion: scanResult.kernelVersion,
                  skipped: false,
                  results,
                  failures: [reason],
                  privilegeFailure: true,
                  blocklisted: false,
                };
              }
            }

            const failures: string[] = [];
            let privilegeFailure = false;
            let blocklisted = false;
            for (const { step, command } of buildMitigationCommands(asRoot)) {
              if (args.dryRun) {
                await log.writeLine(`[DRY RUN] Would execute: ${command}\n`);
                results.push(`DRY RUN: ${command}`);
                continue;
              }
              await log.writeLine(`Executing: ${command}\n`);
              const r = await runCmd(transport, command, logger);
              await log.writeLine(
                `  exit=${r.exitCode} stdout=${r.stdout} stderr=${r.stderr}\n`,
              );
              results.push(`Executed: ${command} (exit=${r.exitCode})`);
              if (r.exitCode !== 0) {
                // e.g. sudoers allows tee but not rmmod
                if (!asRoot && SUDO_REFUSED.test(r.stderr)) {
                  privilegeFailure = true;
                }
                failures.push(
                  `${command} exited ${r.exitCode}${
                    r.stderr ? `: ${r.stderr}` : ""
                  }`,
                );
              } else if (step === "blocklist") {
                blocklisted = true;
              }
            }

            await log.writeLine(
              failures.length > 0
                ? `\nMitigation incomplete: ${failures.length} command(s) failed.\n`
                : "\nMitigation steps complete.\n",
            );

            return {
              host,
              patch,
              kernelVersion: scanResult.kernelVersion,
              skipped: false,
              results,
              failures,
              privilegeFailure,
              blocklisted,
            };
          } finally {
            logHandles.push(...await finalizeLog(log, logger));
          }
        };

        const settled = await Promise.allSettled(
          entries.map(async (entry) => {
            try {
              return await mitigateHost(entry);
            } catch (err) {
              throw Object.assign(
                err instanceof Error ? err : new Error(String(err)),
                { host: entry.host },
              );
            }
          }),
        );

        // Every dry-run summary starts with "Dry run" so the report can tell a
        // dry run from an applied one whichever host comes first.
        const dryRunPrefix = args.dryRun ? "Dry run: " : "";

        const handles = [];
        for (let i = 0; i < settled.length; i++) {
          const outcome = settled[i];
          const host = outcome.status === "fulfilled"
            ? outcome.value.host
            : (outcome.reason?.host || hostList[i]);
          const succeeded = outcome.status === "fulfilled";
          const skipped = succeeded && outcome.value.skipped;
          const failures = succeeded ? outcome.value.failures : [];
          const privilegeFailure = succeeded && outcome.value.privilegeFailure;
          const blocklisted = succeeded && outcome.value.blocklisted;
          const results = succeeded
            ? outcome.value.results
            : [String(outcome.reason)];

          let summary;
          let riskLevel: "critical" | "high" | "medium" | "low" | "none";
          let vulnerable;
          let recommendations: string[];

          if (!succeeded) {
            summary =
              `${dryRunPrefix}Mitigation failed on ${host}: ${outcome.reason}`;
            riskLevel = "high";
            vulnerable = true;
            recommendations = [
              "Fix the error above and re-run mitigate.",
            ];
          } else if (skipped) {
            summary = `${dryRunPrefix}${host} is not vulnerable — skipped.`;
            riskLevel = "none";
            vulnerable = false;
            recommendations = ["No action required — host is not vulnerable."];
          } else if (failures.length > 0) {
            summary = `${dryRunPrefix}Mitigation failed on ${host}: ${
              failures.join("; ")
            }`;
            riskLevel = "high";
            vulnerable = true;
            recommendations = privilegeFailure
              ? [
                "Allow the SSH user passwordless sudo for tee and rmmod with any arguments (or connect as root), then re-run mitigate.",
              ]
              : blocklisted
              ? [
                "The modprobe blocklist was written, but a later step failed. If rmmod failed because a module is in use, reboot or free the module to complete the mitigation.",
              ]
              : ["Fix the failing command and re-run mitigate."];
          } else if (args.dryRun) {
            summary =
              "Dry run complete. Review commands and re-run with dryRun=false to apply.";
            riskLevel = "high";
            vulnerable = true;
            recommendations = [
              "Review the dry-run output and re-run with dryRun=false to apply mitigations.",
            ];
          } else {
            summary =
              "Mitigations applied: vulnerable modules blocklisted, page cache flushed.";
            riskLevel = "medium";
            vulnerable = true;
            recommendations = [
              "Mitigations applied. Monitor for kernel updates that include the upstream fix.",
            ];
          }

          const handle = await context.writeResource("status", dataName(host), {
            scanTimestamp: new Date().toISOString(),
            hostname: host,
            targetHost: host,
            kernelVersion: succeeded ? outcome.value.kernelVersion : "unknown",
            vulnerable,
            riskLevel,
            summary,
            cve202643284: {
              name: "CVE-2026-43284",
              description: "xfrm-ESP page-cache write",
              affected: vulnerable,
              patched: false,
              ...(succeeded ? outcome.value.patch.esp : {}),
              modulesLoaded: [],
              modulesAvailable: [],
              userNamespacesEnabled: false,
            },
            cve202643500: {
              name: "CVE-2026-43500",
              description: "RxRPC RXKAD page-cache write",
              affected: vulnerable,
              patched: false,
              ...(succeeded ? outcome.value.patch.rxrpc : {}),
              modulesLoaded: [],
              modulesAvailable: [],
            },
            mitigations: {
              espModulesBlocklisted: blocklisted,
              rxrpcModuleBlocklisted: blocklisted,
              userNamespacesRestricted: false,
              modprobeBlocklist: blocklisted ? [...BLOCKLIST_LINES] : [],
            },
            indicators: {
              suPageCacheCorrupted: false,
              passwdPageCacheCorrupted: false,
              suspiciousXfrmSAs: false,
              rxrpcKeysFound: false,
              details: results,
            },
            recommendations,
            ...(entries[i].sshUser !== undefined
              ? { sshUser: entries[i].sshUser }
              : {}),
          });
          handles.push(handle);
        }

        return { dataHandles: [...handles, ...logHandles] };
      },
    },
  },
};
