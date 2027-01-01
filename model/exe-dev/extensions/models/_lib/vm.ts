// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type ExeDevArgs,
  ExeDevError,
  type FlagArg,
  flagWords,
  GONE,
  type MethodContext,
  type MethodResult,
  run,
  runSettled,
  secretValues,
  ssh,
  vmName,
} from "./exe_dev.ts";

type Vm = Record<string, unknown>;

/**
 * Data instance names for records other than a VM's state. A VM name cannot
 * hold a dot, so these never meet the state of another VM.
 */
export const recordName = (vm: string, record: string) => `${vm}.${record}`;

/**
 * Drops `share_links` at any depth. `ls -l` returns the links' tokens, which
 * admit whoever holds them; the published types do not mention the field.
 */
function withoutShareLinks(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutShareLinks);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => key !== "share_links")
      .map(([key, item]) => [key, withoutShareLinks(item)]),
  );
}

/** VMs matching a name or pattern, with their sizes (`-l`). */
export async function listVms(g: ExeDevArgs, pattern?: string): Promise<Vm[]> {
  const result = await run(g, { path: "ls", flags: ["-l"], args: [pattern] });
  if (!Array.isArray(result.vms)) {
    throw new Error("exe.dev ls returned no list of VMs");
  }
  return result.vms.map((vm) => withoutShareLinks(vm) as Vm);
}

/** One VM by exact name, or null when this token sees none. */
export async function findVm(g: ExeDevArgs, name: string): Promise<Vm | null> {
  let vms: Vm[];
  try {
    vms = await listVms(g, name);
  } catch (error) {
    if (
      error instanceof ExeDevError && error.status === 422 &&
      /not found|no (?:such |matching )?vm/i.test(error.message)
    ) return null;
    throw error;
  }
  return vms.find((vm) => vm.vm_name === name) ?? null;
}

async function requireVm(g: ExeDevArgs, name: string): Promise<Vm> {
  const vm = await findVm(g, name);
  if (!vm) {
    throw new Error(`VM "${name}" not found, or not visible to the token`);
  }
  return vm;
}

export const target = (context: MethodContext, args: { name?: string }) =>
  vmName(args.name ?? context.globalArgs.name);

async function writeState(
  context: MethodContext,
  name: string,
  vm: Vm,
): Promise<MethodResult> {
  return { dataHandles: [await context.writeResource("state", name, vm)] };
}

/**
 * Marks only the VM's state. Records of what it did, such as the output of
 * exec, are still read once the VM is gone.
 */
async function writeGone(
  context: MethodContext,
  name: string,
  live: Vm | null,
): Promise<MethodResult> {
  const handle = await context.writeResource(
    "state",
    name,
    goneRecord(name, live),
    GONE,
  );
  return { dataHandles: [handle] };
}

/** Reads a VM and stores it. */
async function refresh(
  context: MethodContext,
  name: string,
): Promise<MethodResult> {
  return await writeState(
    context,
    name,
    await requireVm(context.globalArgs, name),
  );
}

/**
 * The record of a VM that is gone. It keeps what was last known, so a
 * workflow that runs again can still resolve the VM's attributes.
 */
function goneRecord(name: string, live: Vm | null): Vm {
  const existed = live !== null;
  return {
    ...live,
    vm_name: name,
    existed,
    status: existed ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  };
}

/**
 * Creates a VM with `new` or `cp`. The name must be free first: that is what
 * lets a VM found after a lost response be recognised as the one just made.
 */
async function provision(
  context: MethodContext,
  name: string,
  command: Parameters<typeof run>[1],
): Promise<MethodResult> {
  const g = context.globalArgs;
  if (await findVm(g, name)) {
    throw new Error(
      `VM "${name}" already exists; run sync or list to track it, or pick another name`,
    );
  }
  let response: Vm | null;
  let looking = false;
  try {
    ({ response } = await runSettled(g, command, () => {
      if (!looking) {
        looking = true;
        context.logger.warning(
          "The response to creating {name} was lost; looking for it, which " +
            "can take several minutes",
          { name },
        );
      }
      return findVm(g, name);
    }));
  } catch (error) {
    if (error instanceof ExeDevError && error.outcomeUnknown) {
      throw new Error(
        `${error.message}. No VM named "${name}" has appeared yet; run list ` +
          `to check for it before creating it again`,
        { cause: error },
      );
    }
    throw error;
  }
  // The VM exists from here on, so nothing below may fail without storing it.
  let vm: Vm | null = null;
  try {
    vm = await findVm(g, name);
  } catch { /* use what the create response said */ }
  const state: Vm = vm ?? { ...response, vm_name: name };
  delete state.error;
  if (typeof response?.error === "string") {
    state.create_error = response.error;
    context.logger.warning(
      "{name} was created, but a setup step failed: {error}",
      { name, error: response.error },
    );
  }
  return await writeState(context, name, state);
}

export async function createVm(
  context: MethodContext,
  table: FlagArg[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  return await provision(context, vmName(g.name), {
    path: "new",
    flags: flagWords(g, table),
    secrets: secretValues(g, table),
  });
}

export async function copyVm(
  context: MethodContext,
  args: Record<string, unknown> & { name?: string; newName: string },
  table: FlagArg[],
): Promise<MethodResult> {
  const source = target(context, args);
  const copy = vmName(args.newName, "newName");
  await requireVm(context.globalArgs, source);
  return await provision(context, copy, {
    path: "cp",
    args: [source, copy],
    flags: flagWords(args, table),
  });
}

export async function getVm(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  return await refresh(context, target(context, args));
}

/** Like get, but records a missing VM instead of failing. */
export async function syncVm(context: MethodContext): Promise<MethodResult> {
  const name = vmName(context.globalArgs.name);
  const vm = await findVm(context.globalArgs, name);
  return vm
    ? await writeState(context, name, vm)
    : await writeGone(context, name, null);
}

export async function listAndStore(
  context: MethodContext,
  args: { pattern?: string },
): Promise<MethodResult> {
  const dataHandles: unknown[] = [];
  for (const vm of await listVms(context.globalArgs, args.pattern)) {
    dataHandles.push(
      await context.writeResource("state", vmName(vm.vm_name), vm),
    );
  }
  return { dataHandles };
}

/**
 * Bytes in a size such as "8", "8GB", "8G" or "512MB", as exe.dev reads them:
 * a bare number is gigabytes, and units are powers of 1024. Null when it is
 * in some other form, which is left for the server to judge.
 */
export function parseSize(size: string): number | null {
  const match = size.trim().match(/^(\d+(?:\.\d+)?)\s*([KMGT])?(?:i?B)?$/i);
  if (!match) return null;
  const power = { K: 1, M: 2, G: 3, T: 4 }[
    (match[2] ?? "G").toUpperCase() as "K" | "M" | "G" | "T"
  ];
  return Number(match[1]) * 1024 ** power;
}

/**
 * Resize flags for the sizes that differ from the live VM. A size is sent
 * whenever the live one is unknown.
 */
export function resizeFlags(g: Record<string, unknown>, live: Vm): FlagArg[] {
  const changed: FlagArg[] = [];
  if (g.cpu !== undefined && g.cpu !== live.allocated_cpus) {
    changed.push({ arg: "cpu", flag: "cpu", kind: "number" });
  }
  for (
    const [arg, field] of [
      ["memory", "memory_capacity_bytes"],
      ["disk", "disk_capacity_bytes"],
    ]
  ) {
    if (g[arg] === undefined) continue;
    const wanted = parseSize(String(g[arg]));
    const current = live[field];
    if (wanted !== null && wanted === current) continue;
    if (
      arg === "disk" && wanted !== null && typeof current === "number" &&
      wanted < current
    ) {
      throw new Error(
        `The disk of "${live.vm_name}" is larger than ${g.disk}, and a disk ` +
          `can only grow`,
      );
    }
    changed.push({ arg, flag: arg, kind: "string" });
  }
  return changed;
}

/** Brings a VM's size, egress policy, comment and tags to the global args. */
export async function updateVm(
  context: MethodContext,
  args: { restart?: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = vmName(g.name);
  const live = await requireVm(g, name);
  const dataHandles: unknown[] = [];

  const sizes = resizeFlags(g, live);

  // Restricting what the VM can reach comes first and opening it up last, so
  // a failure part-way leaves the tighter policy.
  const egress = g.egress !== undefined && g.egress !== live.egress_policy
    ? () => run(g, { path: "egress", args: [name, String(g.egress)] })
    : undefined;
  if (g.egress !== "all") await egress?.();

  if (sizes.length > 0) {
    const result = await run(g, {
      path: "resize",
      flags: flagWords(g, sizes),
      args: [name],
    });
    dataHandles.push(
      await context.writeResource("resize", recordName(name, "resize"), result),
    );
    if (result.disk_resize_pending_approval) {
      context.logger.warning(
        "The new disk size of {name} needs approval from exe.dev support",
        { name },
      );
    }
    if (result.restart_required) {
      if (args.restart) await run(g, { path: "restart", args: [name] });
      else {
        context.logger.warning(
          "{name} must restart to take on its new size; run restart",
          { name },
        );
      }
    }
  }

  if (g.comment !== undefined && g.comment !== (live.comment ?? "")) {
    await run(g, { path: "comment", args: [name, String(g.comment)] });
  }

  if (Array.isArray(g.tags)) {
    const wanted = g.tags.map(String);
    const current = Array.isArray(live.tags) ? live.tags.map(String) : [];
    const added = wanted.filter((t) => !current.includes(t));
    const removed = current.filter((t) => !wanted.includes(t));
    // Add first: a tag-scoped token could otherwise lose sight of the VM.
    if (added.length) await run(g, { path: "tag", args: [name, ...added] });
    if (removed.length) {
      await run(g, { path: "tag", flags: ["-d"], args: [name, ...removed] });
    }
  }

  if (g.egress === "all") await egress?.();

  const state = await refresh(context, name);
  return { dataHandles: [...state.dataHandles, ...dataHandles] };
}

export async function deleteVm(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await findVm(g, name);
  if (!live) return await writeGone(context, name, null);
  const gone = async () => await findVm(g, name) ? null : true;
  const { response } = await runSettled(g, { path: "rm", args: [name] }, gone);
  const deleted = response?.deleted;
  if (response && !(Array.isArray(deleted) && deleted.includes(name))) {
    // Someone else may have deleted it first; anything else is a failure.
    if (!await gone()) {
      const reason = (response.errors as Record<string, string> | undefined)
        ?.[name];
      throw new Error(
        `exe.dev did not delete "${name}": ${reason ?? "no reason given"}`,
      );
    }
  }
  return await writeGone(context, name, live);
}

/** Runs pause, resume or restart and stores the VM afterwards. */
export async function powerVm(
  context: MethodContext,
  args: { name?: string },
  action: "pause" | "resume" | "restart",
): Promise<MethodResult> {
  const name = target(context, args);
  const result = await run(context.globalArgs, { path: action, args: [name] });
  if (String(result.cold_booted) === "true") {
    context.logger.warning(
      "{name} booted from disk instead of resuming, so what it had in " +
        "memory is gone",
      { name },
    );
  }
  return await refresh(context, name);
}

export async function renameVm(
  context: MethodContext,
  args: { name?: string; newName: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const newName = vmName(args.newName, "newName");
  if (newName === name) return await refresh(context, name);
  await requireVm(g, name);
  if (await findVm(g, newName)) {
    throw new Error(`VM "${newName}" already exists`);
  }
  await runSettled(
    g,
    { path: "rename", args: [name, newName] },
    () => findVm(g, newName),
  );
  const renamed = await refresh(context, newName);
  const old = await writeState(context, name, {
    vm_name: name,
    status: "renamed",
    renamedTo: newName,
  });
  if (g.name === name) {
    context.logger.warning(
      "Set the name global argument to {newName}: it still says {name}",
      { name, newName },
    );
  }
  return { dataHandles: [...renamed.dataHandles, ...old.dataHandles] };
}

export async function statVm(
  context: MethodContext,
  args: Record<string, unknown> & { name?: string },
  table: FlagArg[],
): Promise<MethodResult> {
  const name = target(context, args);
  const result = await run(context.globalArgs, {
    path: "stat",
    flags: flagWords(args, table),
    args: [name],
  });
  return {
    dataHandles: [
      await context.writeResource("stat", recordName(name, "stat"), result),
    ],
  };
}

export async function execOnVm(
  context: MethodContext,
  args: {
    name?: string;
    command: string;
    okExitCodes: number[] | "any";
    timeoutSeconds: number;
    waitSeconds: number;
    maxOutputBytes: number;
  },
): Promise<MethodResult> {
  const name = target(context, args);
  const startedAt = new Date();
  const result = await ssh(context.globalArgs, name, args.command, {
    timeoutMs: args.timeoutSeconds * 1000,
    waitMs: args.waitSeconds * 1000,
    maxOutputBytes: args.maxOutputBytes,
  });
  const handle = await context.writeResource(
    "exec",
    recordName(name, "exec"),
    {
      vm_name: name,
      ...result,
      startedAt: startedAt.toISOString(),
      durationMs: Date.now() - startedAt.getTime(),
    },
  );
  if (
    args.okExitCodes !== "any" && !args.okExitCodes.includes(result.exitCode)
  ) {
    throw new Error(
      `The command on "${name}" exited ${result.exitCode}; its output is in ` +
        `the "${recordName(name, "exec")}" record`,
    );
  }
  return { dataHandles: [handle] };
}

/** Installs or upgrades Shelley, exe.dev's coding agent, on a VM. */
export async function installShelley(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = target(context, args);
  const result = await run(context.globalArgs, {
    path: "shelley install",
    args: [name],
  });
  const handle = await context.writeResource(
    "shelley",
    recordName(name, "shelley"),
    { vm_name: name, ...result },
  );
  if (typeof result.error === "string" && result.error !== "") {
    throw new Error(`Installing Shelley on "${name}" failed: ${result.error}`);
  }
  return { dataHandles: [handle] };
}
