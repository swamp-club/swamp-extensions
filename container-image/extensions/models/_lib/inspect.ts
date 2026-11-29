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
 * Pure parsers for container presence and inspection output.
 *
 * Every reader is an allow-list: it picks named fields out of the runtime's
 * document and ignores everything else, so environment variables, process
 * arguments, and labels are never copied into a result.
 *
 * @module
 */

import type { InspectDetails, InspectMount } from "./schemas.ts";

/** Statuses after which a container's exit code means something. */
const EXITED_STATUSES = new Set(["exited", "stopped", "dead"]);

function field(value: unknown, key: string): unknown {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)[key]
    : undefined;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

function bool(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

/** A positive number, or undefined: runtimes report "no limit" as 0. */
function positive(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : undefined;
}

function positiveInt(value: unknown): number | undefined {
  const n = positive(value);
  return n !== undefined && Number.isInteger(n) ? n : undefined;
}

function int(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value)
    ? value
    : undefined;
}

/** Drop undefined keys so a result carries only what the runtime reported. */
function compact<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as T;
}

/**
 * Container names from `docker|podman ps --format {{.Names}}`. One line per
 * container; a line can hold several comma-separated names.
 */
export function parsePsNames(stdout: string): string[] {
  return stdout
    .split("\n")
    .flatMap((line) => line.split(","))
    .map((name) => name.trim())
    .filter((name) => name !== "");
}

/**
 * An Apple Containers entry's id (its name). 1.0.0 and later write it at the
 * top level; 0.x releases only under `configuration.id`.
 */
function appleContainerId(entry: unknown): string | undefined {
  return str(field(entry, "id")) ??
    str(field(field(entry, "configuration"), "id"));
}

/**
 * The entry named `name` from `container list --all --format json`.
 * Undefined when no entry has that id. Throws when the output is not a JSON
 * array, or when an entry carries no id at all: then presence cannot be
 * decided, and reporting the container absent could be wrong.
 */
export function findAppleContainer(
  stdout: string,
  name: string,
): unknown {
  let parsed: unknown;
  try {
    parsed = JSON.parse(stdout);
  } catch {
    throw new Error("container list returned output that is not JSON");
  }
  if (!Array.isArray(parsed)) {
    throw new Error("container list returned JSON that is not an array");
  }
  for (const entry of parsed) {
    const id = appleContainerId(entry);
    if (id === undefined) {
      throw new Error(
        "container list returned an entry with no container id; its " +
          "output format is not recognised",
      );
    }
    if (id === name) return entry;
  }
  return undefined;
}

/**
 * The first element of `docker|podman container inspect` output. Undefined
 * when the output is not a JSON array whose first element is an object.
 */
export function firstInspectEntry(stdout: string): unknown {
  try {
    const parsed: unknown = JSON.parse(stdout);
    if (!Array.isArray(parsed)) return undefined;
    const first: unknown = parsed[0];
    return typeof first === "object" && first !== null &&
        !Array.isArray(first)
      ? first
      : undefined;
  } catch {
    return undefined;
  }
}

function dockerMounts(value: unknown): InspectMount[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const mounts: InspectMount[] = [];
  for (const m of value) {
    const destination = str(field(m, "Destination"));
    if (!destination) continue;
    const rw = bool(field(m, "RW"));
    mounts.push(compact({
      type: str(field(m, "Type")),
      source: str(field(m, "Source")),
      destination,
      readOnly: rw === undefined ? undefined : !rw,
    }));
  }
  return mounts;
}

/** The kernel's CFS period when a container sets a quota but no period. */
const DEFAULT_CPU_PERIOD = 100_000;

/**
 * The CPU limit from `--cpus` (NanoCpus) or, failing that, from
 * `--cpu-quota` / `--cpu-period`. Undefined when neither sets a limit.
 */
function dockerCpus(host: unknown): number | undefined {
  const nanoCpus = positive(field(host, "NanoCpus"));
  if (nanoCpus !== undefined) return nanoCpus / 1e9;
  const quota = positive(field(host, "CpuQuota"));
  if (quota === undefined) return undefined;
  const period = positive(field(host, "CpuPeriod")) ?? DEFAULT_CPU_PERIOD;
  return quota / period;
}

/**
 * The container name in a Docker or Podman inspect document, without
 * Docker's leading `/`. Undefined when the document has no name.
 */
export function inspectEntryName(entry: unknown): string | undefined {
  return str(field(entry, "Name"))?.replace(/^\//, "");
}

/** Allow-listed fields from one Docker or Podman inspect document. */
export function parseDockerInspect(entry: unknown): InspectDetails {
  const state = field(entry, "State");
  const host = field(entry, "HostConfig");
  const status = str(field(state, "Status"));
  const running = bool(field(state, "Running"));
  const networks = field(field(entry, "NetworkSettings"), "Networks");
  return compact({
    id: str(field(entry, "Id")),
    image: str(field(field(entry, "Config"), "Image")),
    status,
    running,
    exitCode: running !== true && status && EXITED_STATUSES.has(status)
      ? int(field(state, "ExitCode"))
      : undefined,
    networkMode: str(field(host, "NetworkMode")),
    networks: typeof networks === "object" && networks !== null &&
        !Array.isArray(networks)
      ? Object.keys(networks)
      : undefined,
    readOnly: bool(field(host, "ReadonlyRootfs")),
    privileged: bool(field(host, "Privileged")),
    autoRemove: bool(field(host, "AutoRemove")),
    memoryBytes: positiveInt(field(host, "Memory")),
    cpus: dockerCpus(host),
    mounts: dockerMounts(field(entry, "Mounts")),
  });
}

function appleMountType(value: unknown): string | undefined {
  if (typeof value === "string") return str(value);
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return Object.keys(value)[0];
  }
  return undefined;
}

function appleMounts(value: unknown): InspectMount[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const mounts: InspectMount[] = [];
  for (const m of value) {
    const destination = str(field(m, "destination"));
    if (!destination) continue;
    const options = field(m, "options");
    mounts.push(compact({
      type: appleMountType(field(m, "type")),
      source: str(field(m, "source")),
      destination,
      readOnly: Array.isArray(options) ? options.includes("ro") : undefined,
    }));
  }
  return mounts;
}

/**
 * Attached network names. 0.4.0 and later list objects with a `network`
 * key; earlier releases list plain names. Undefined when any entry cannot
 * be read, so a format change never reads as "no networks".
 */
function appleNetworks(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const names: string[] = [];
  for (const n of value) {
    const name = typeof n === "string" ? str(n) : str(field(n, "network"));
    if (name === undefined) return undefined;
    names.push(name);
  }
  return names;
}

/**
 * Allow-listed fields from one Apple Containers entry (`container list
 * --format json` and `container inspect` share this shape). 1.0.0 and
 * later report `status` as an object with `state`; 0.x releases as a plain
 * string. Apple Containers reports no privileged mode, auto-remove flag,
 * network mode, or exit code, so those stay unset.
 */
export function parseAppleContainer(entry: unknown): InspectDetails {
  const config = field(entry, "configuration");
  const status = field(entry, "status");
  const state = typeof status === "string"
    ? str(status)
    : str(field(status, "state"));
  const resources = field(config, "resources");
  return compact({
    id: appleContainerId(entry),
    image: str(field(field(config, "image"), "reference")),
    status: state,
    running: state !== undefined ? state === "running" : undefined,
    networks: appleNetworks(field(config, "networks")),
    readOnly: bool(field(config, "readOnly")),
    memoryBytes: positiveInt(field(resources, "memoryInBytes")),
    cpus: positive(field(resources, "cpus")),
    mounts: appleMounts(field(config, "mounts")),
  });
}
