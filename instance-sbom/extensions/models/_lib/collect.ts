// Reads what an instance holds: the swamp binary's package inventory and the
// machine's facts. A failed swamp read throws a reason from a fixed set, so the
// run fails and serve keeps the share's last document; machine facts are
// best-effort.

import type {
  InstanceRuntime,
  Inventory,
  InventoryApp,
  InventoryExtension,
  InventoryPackage,
  MachineFacts,
  PackageInventory,
} from "./cyclonedx.ts";

export interface CommandResult {
  readonly code: number;
  readonly stdout: string;
  readonly stderr: string;
  /** the signal that ended the process; SIGTERM when the timeout aborted it */
  readonly signal: string | null;
}

/** the process, file and env reads collection makes; tests replace them */
export interface Host {
  run(cmd: string, args: string[], cwd: string): Promise<CommandResult>;
  readTextFile(path: string): Promise<string | null>;
  exists(path: string): Promise<boolean>;
  env(name: string): string | undefined;
  execPath(): string;
  os: string;
  arch: string;
  osRelease(): string | null;
  cpuCount(): number | null;
  memoryBytes(): number | null;
}

const COMMAND_TIMEOUT_MS = 120_000;

export const denoHost: Host = {
  async run(cmd, args, cwd) {
    // only the swamp binary running this method, and sw_vers on macOS, with fixed arguments
    // swamp-quality-ignore deno-command
    const out = await new Deno.Command(cmd, {
      args,
      cwd,
      stdout: "piped",
      stderr: "piped",
      stdin: "null",
      signal: AbortSignal.timeout(COMMAND_TIMEOUT_MS),
    }).output();
    const decode = (b: Uint8Array) => new TextDecoder().decode(b);
    return {
      code: out.code,
      stdout: decode(out.stdout),
      stderr: decode(out.stderr),
      signal: out.signal,
    };
  },
  async readTextFile(path) {
    try {
      return await Deno.readTextFile(path);
    } catch {
      return null;
    }
  },
  async exists(path) {
    try {
      await Deno.lstat(path);
      return true;
    } catch {
      return false;
    }
  },
  env: (name) => {
    try {
      return Deno.env.get(name);
    } catch {
      return undefined;
    }
  },
  execPath: () => Deno.execPath(),
  os: Deno.build.os,
  arch: Deno.build.arch,
  osRelease: () => {
    try {
      return Deno.osRelease();
    } catch {
      return null;
    }
  },
  cpuCount: () => navigator.hardwareConcurrency ?? null,
  memoryBytes: () => {
    try {
      return Deno.systemMemoryInfo().total;
    } catch {
      return null;
    }
  },
};

/** under `deno run` the exec path is deno itself, so swamp comes from PATH */
export function swampCommand(host: Host): string {
  const exec = host.execPath();
  const base = exec.split(/[\\/]/).pop() ?? "";
  return /^deno(\.exe)?$/i.test(base) ? "swamp" : exec;
}

/**
 * Why a swamp read failed, and nothing else: stderr, error text and paths can
 * name a repository or a server, and the message reaches the run's record.
 */
export class SwampReadError extends Error {
  constructor(command: string, reason: string) {
    super(`${command} ${reason}`);
    this.name = "SwampReadError";
  }
}

/** runs a swamp command; any outcome but exit 0 is a SwampReadError */
async function runSwamp(
  host: Host,
  swamp: string,
  args: string[],
  repoDir: string,
): Promise<string> {
  const command = `swamp ${args[0]}${args[1] ? ` ${args[1]}` : ""}`;
  let out: CommandResult;
  try {
    out = await host.run(swamp, args, repoDir);
  } catch {
    throw new SwampReadError(command, "could not start");
  }
  if (out.signal === "SIGTERM") throw new SwampReadError(command, "timed out");
  if (out.code !== 0) {
    throw new SwampReadError(command, `exited with code ${out.code}`);
  }
  return out.stdout;
}

const UNREADABLE = "printed output that could not be read";

/** a swamp command's JSON may follow log lines; it starts at the first '{' */
export function parseJsonOutput(stdout: string): unknown {
  // a log line before the JSON may itself hold a brace, so the JSON starts a line
  const start = stdout.search(/^[ \t]*\{/m);
  if (start === -1) throw new Error("the command printed no JSON");
  return JSON.parse(stdout.slice(start));
}

/** `swamp 20261218.014708.0-sha.c66f0828` gives `20261218.014708.0-sha.c66f0828` */
export function parseSwampVersion(stdout: string): string | null {
  const match = /swamp\s+(\S+)/.exec(stdout);
  if (!match) return null;
  return match[1].replace(/-sha\.?$/, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

function readPackage(value: unknown): InventoryPackage | null {
  if (!isRecord(value)) return null;
  const registry = str(value.registry);
  const name = str(value.name);
  const version = str(value.version);
  if (registry === null || name === null || version === null) return null;
  return {
    registry,
    name,
    version,
    ...(typeof value.direct === "boolean" ? { direct: value.direct } : {}),
    ...(typeof value.locked === "boolean" ? { locked: value.locked } : {}),
  };
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string")
    : [];
}

function readApp(value: unknown): InventoryApp | null {
  if (!isRecord(value)) return null;
  const name = str(value.name);
  if (name === null) return null;
  return {
    name,
    packages: (Array.isArray(value.packages) ? value.packages : [])
      .map(readPackage)
      .filter((p): p is InventoryPackage => p !== null),
    problems: strings(value.problems),
  };
}

export function readPackageInventory(value: unknown): PackageInventory {
  const v = isRecord(value) ? value : {};
  return {
    packages: (Array.isArray(v.packages) ? v.packages : [])
      .map(readPackage)
      .filter((p): p is InventoryPackage => p !== null),
    otherCode: strings(v.otherCode),
    apps: (Array.isArray(v.apps) ? v.apps : [])
      .map(readApp)
      .filter((a): a is InventoryApp => a !== null),
    completeness: str(v.completeness) ?? "unknown",
    unrecognised: typeof v.unrecognised === "number" ? v.unrecognised : 0,
    unversioned: strings(v.unversioned),
  };
}

export interface ListedExtension {
  readonly extension: Omit<InventoryExtension, "license">;
  /** the installed manifest's path, relative to the repo, when listed */
  readonly manifestPath: string | null;
}

/** the output of `swamp extension list --packages --json` */
export function readExtensionList(value: unknown): {
  extensions: ListedExtension[];
  local: PackageInventory | null;
} {
  if (!isRecord(value) || !Array.isArray(value.extensions)) {
    throw new Error("the extension list has no extensions array");
  }
  const extensions: ListedExtension[] = [];
  for (const e of value.extensions) {
    if (!isRecord(e)) continue;
    const name = str(e.name);
    const version = str(e.version);
    if (name === null || version === null) continue;
    const manifestPath = strings(e.files).find((f) =>
      /(^|[\\/])manifest\.ya?ml$/.test(f)
    ) ?? null;
    extensions.push({
      extension: { name, version, packages: readPackageInventory(e.packages) },
      manifestPath,
    });
  }
  return {
    extensions,
    local: isRecord(value.local) ? readPackageInventory(value.local) : null,
  };
}

/** the manifest's top-level `license:`; a full YAML parser is not needed for one key */
export function manifestLicense(text: string): string | null {
  const match = /^license:\s*["']?([^"'\n#]+?)["']?\s*(?:#.*)?$/m.exec(text);
  return match ? match[1].trim() : null;
}

function joinPath(dir: string, rel: string): string {
  if (rel.startsWith("/") || /^[A-Za-z]:[\\/]/.test(rel)) return rel;
  return `${dir.replace(/[\\/]+$/, "")}/${rel}`;
}

export async function readInventory(
  host: Host,
  swamp: string,
  repoDir: string,
): Promise<Inventory> {
  const stdout = await runSwamp(
    host,
    swamp,
    ["extension", "list", "--packages", "--no-check-updates", "--json"],
    repoDir,
  );
  let listed: ReturnType<typeof readExtensionList>;
  try {
    listed = readExtensionList(parseJsonOutput(stdout));
  } catch {
    throw new SwampReadError("swamp extension list", UNREADABLE);
  }
  const extensions: InventoryExtension[] = [];
  for (const { extension, manifestPath } of listed.extensions) {
    const text = manifestPath === null
      ? null
      : await host.readTextFile(joinPath(repoDir, manifestPath));
    const license = text === null ? null : manifestLicense(text);
    extensions.push(license ? { ...extension, license } : extension);
  }
  return { extensions, local: listed.local };
}

export async function readSwampVersion(
  host: Host,
  swamp: string,
  repoDir: string,
): Promise<string> {
  const stdout = await runSwamp(host, swamp, ["--version"], repoDir);
  const version = parseSwampVersion(stdout);
  if (version === null) throw new SwampReadError("swamp --version", UNREADABLE);
  return version;
}

/** KEY=value lines, values optionally quoted */
export function parseOsRelease(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
    if (!match) continue;
    out[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

async function detectRuntime(host: Host): Promise<InstanceRuntime> {
  if (host.env("KUBERNETES_SERVICE_HOST")) return "kubernetes";
  if (
    await host.exists("/.dockerenv") || await host.exists("/run/.containerenv")
  ) return "container";
  return "host";
}

export async function readMachine(
  host: Host,
  instanceId: string | null,
  repoDir: string,
): Promise<MachineFacts> {
  let osName: string | null = null;
  let osVersion: string | null = null;
  let osPrettyName: string | null = null;
  if (host.os === "linux") {
    const text = await host.readTextFile("/etc/os-release") ??
      await host.readTextFile("/usr/lib/os-release");
    if (text !== null) {
      const fields = parseOsRelease(text);
      osName = fields.ID ?? null;
      osVersion = fields.VERSION_ID ?? null;
      osPrettyName = fields.PRETTY_NAME ?? null;
    }
  } else if (host.os === "darwin") {
    osName = "macos";
    try {
      const out = await host.run("sw_vers", ["-productVersion"], repoDir);
      if (out.code === 0) osVersion = out.stdout.trim() || null;
    } catch {
      // the version stays unknown
    }
    if (osVersion) osPrettyName = `macOS ${osVersion}`;
  }
  return {
    instanceId,
    os: host.os,
    arch: host.arch,
    kernel: host.osRelease(),
    osName,
    osVersion,
    osPrettyName,
    cpuCount: host.cpuCount(),
    memoryBytes: host.memoryBytes(),
    runtime: await detectRuntime(host),
  };
}
