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
  GONE,
  maskUrls,
  type MethodContext,
  type MethodResult,
  quote,
  run,
  runSettled,
  timing,
  vmName,
} from "./exe_dev.ts";

type Job = Record<string, unknown>;

const vmOf = (context: MethodContext, args: { vm?: string } = {}) =>
  vmName(args.vm ?? context.globalArgs.vm, "vm");

const running = (job: Job) =>
  job.state === "started" || job.state === "running";

/** The bucket and integration flags, which `new` and `vacuum` both need. */
function location(context: MethodContext): string[] {
  return ["bucket", "integration"].map((arg) => {
    const value = context.globalArgs[arg];
    if (typeof value !== "string" || value === "") {
      throw new Error(`Set the ${arg} global argument`);
    }
    return `--${arg}=${quote(value)}`;
  });
}

async function listBackups(g: ExeDevArgs, all = false): Promise<Job[]> {
  const { backups } = await run(g, {
    path: "backup list",
    flags: all ? ["--all"] : [],
  });
  if (!Array.isArray(backups)) {
    throw new Error("exe.dev backup list returned no list of backups");
  }
  return backups as Job[];
}

const status = (g: ExeDevArgs, name: string) =>
  run(g, { path: "backup status", args: [name] });

const kindOf = (job: Job): "state" | "restore" | "vacuum" =>
  // A restore also names the backup it reads, so look for its own ID first.
  job.restore_id ? "restore" : job.vacuum_id ? "vacuum" : "state";

/** Stores a job. The records other than a backup's have a dot in the name. */
async function store(
  context: MethodContext,
  job: Job,
  gone?: typeof GONE,
): Promise<unknown> {
  const data: Job = { ...job };
  // Text from the bucket's own server, which may repeat an address.
  for (const key of ["error", "endpoint"]) {
    if (typeof data[key] === "string") data[key] = maskUrls(data[key]);
  }
  const kind = kindOf(job);
  if (kind === "restore") {
    return await context.writeResource(
      "restore",
      `${job.vm_name}.restore`,
      data,
    );
  }
  if (kind === "vacuum") {
    return await context.writeResource("vacuum", "last.vacuum", data);
  }
  return await context.writeResource("state", String(job.name), {
    ...data,
    status: gone ? "deleted" : "active",
    ...(gone ? { deletedAt: new Date().toISOString() } : {}),
  }, gone);
}

/**
 * Follows a job until it ends or the time is up, and stores where it got to.
 * Fails when the job did, or when it is still running after a wait.
 */
async function follow(
  context: MethodContext,
  name: string,
  started: Job,
  waitSeconds: number,
): Promise<{ job: Job; dataHandles: unknown[] }> {
  let job = started;
  let failures = 0;
  const until = Date.now() + waitSeconds * 1000;
  while (running(job) && Date.now() < until) {
    await new Promise((r) =>
      setTimeout(r, Math.min(timing.backupPollMs, until - Date.now()))
    );
    try {
      job = await status(context.globalArgs, name);
      failures = 0;
    } catch (error) {
      // The job runs on exe.dev, so a lost answer says nothing about it.
      const lost = error instanceof ExeDevError && error.outcomeUnknown;
      if (!lost || ++failures >= timing.settleAttempts) {
        await store(context, job);
        throw error;
      }
    }
  }
  const dataHandles = [await store(context, job)];
  const what = { state: "backup", restore: "restore", vacuum: "vacuum" }[
    kindOf(job)
  ];
  if (running(job) && waitSeconds > 0) {
    throw new Error(
      `The ${what} is still running after ${waitSeconds} seconds; it goes ` +
        `on without swamp. Follow it with get and name=${name}`,
    );
  }
  if (!running(job) && job.state !== "done") {
    const reason = typeof job.error === "string"
      ? maskUrls(job.error)
      : "no reason given";
    throw new Error(`The ${what} "${name}" ${job.state}: ${reason}`);
  }
  return { job, dataHandles };
}

/** Backs up the VM. */
export async function createBackup(
  context: MethodContext,
  args: { vm?: string; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context, args);
  const flags = location(context);
  if (g.freeze) flags.push("--freeze");
  // exe.dev picks the name, so a backup whose response is lost is known only
  // by not having been there before.
  const before = new Set((await listBackups(g)).map((b) => b.backup_id));
  const { response, found } = await runSettled(
    g,
    { path: "backup new", flags, args: [vm] },
    async () =>
      (await listBackups(g)).find((b) =>
        b.vm_name === vm && !before.has(b.backup_id)
      ) ?? null,
  );
  const started = (response ?? found) as Job;
  const { dataHandles } = await follow(
    context,
    String(started.name),
    started,
    args.waitSeconds,
  );
  return { dataHandles };
}

/** The newest backup of the VM, of those that are complete if asked. */
async function newest(
  context: MethodContext,
  complete: boolean,
): Promise<string> {
  const vm = vmOf(context);
  const [latest] = (await listBackups(context.globalArgs))
    .filter((b) => b.vm_name === vm && (!complete || b.state === "done"))
    .sort((a, b) =>
      String(b.started_at ?? "").localeCompare(String(a.started_at ?? ""))
    );
  if (!latest) {
    throw new Error(`VM "${vm}" has no ${complete ? "complete " : ""}backup`);
  }
  return String(latest.name);
}

/** Reads a backup, restore or vacuum, waiting for it to end if asked. */
export async function getJob(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  const name = args.name || await newest(context, false);
  const job = await status(context.globalArgs, name);
  if (args.waitSeconds > 0) {
    const { dataHandles } = await follow(context, name, job, args.waitSeconds);
    return { dataHandles };
  }
  return { dataHandles: [await store(context, job)] };
}

/** Marks the backups that this definition stored and a vacuum deleted. */
async function storeDeleted(
  context: MethodContext,
  live: Job[],
): Promise<unknown[]> {
  const names = new Set(live.map((b) => b.name));
  const dataHandles: unknown[] = [];
  for (const backup of await listBackups(context.globalArgs, true)) {
    if (names.has(backup.name)) continue;
    const stored = await context.readResource(String(backup.name));
    if (stored && stored.status !== "deleted") {
      dataHandles.push(await store(context, backup, GONE));
    }
  }
  return dataHandles;
}

/** Stores the VM's backups, or everyone's, and marks those deleted since. */
export async function listAndStoreBackups(
  context: MethodContext,
  scope: "vm" | "account",
): Promise<MethodResult> {
  const vm = scope === "vm" ? vmOf(context) : null;
  const live = await listBackups(context.globalArgs);
  const dataHandles: unknown[] = [];
  for (const backup of live) {
    if (vm === null || backup.vm_name === vm) {
      dataHandles.push(await store(context, backup));
    }
  }
  dataHandles.push(...await storeDeleted(context, live));
  return { dataHandles };
}

/** Creates a VM from a backup. exe.dev refuses a name that is taken. */
export async function restoreBackup(
  context: MethodContext,
  args: {
    name?: string;
    newName: string;
    readWith?: string;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmName(args.newName, "newName");
  const backup = args.name || await newest(context, true);
  // The restore already known by that VM name, from before it was deleted.
  const known = async () => {
    try {
      return await status(g, vm);
    } catch (error) {
      if (error instanceof ExeDevError && error.status === 422) return null;
      throw error;
    }
  };
  const before = (await known())?.restore_id;
  const { response, found } = await runSettled(
    g,
    {
      path: "backup restore",
      flags: args.readWith ? [`--integration=${quote(args.readWith)}`] : [],
      args: [backup, vm],
    },
    async () => {
      const job = await known();
      return job?.restore_id && job.restore_id !== before ? job : null;
    },
  );
  const { dataHandles } = await follow(
    context,
    vm,
    (response ?? found) as Job,
    args.waitSeconds,
  );
  return { dataHandles };
}

/** Deletes old backups at the location, of every VM that is backed up there. */
export async function vacuumBackups(
  context: MethodContext,
  args: { keepDays: number; dryRun: boolean; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const flags = [...location(context), `--keep-days=${args.keepDays}`];
  if (args.dryRun) flags.push("--dry-run");
  const started = await run(g, { path: "backup vacuum", flags });
  const id = started.vacuum_id;
  if (typeof id !== "string") {
    throw new Error("exe.dev backup vacuum returned no ID to follow");
  }
  const { job, dataHandles } = await follow(
    context,
    id,
    started,
    args.waitSeconds,
  );
  if (!args.dryRun && !running(job)) {
    dataHandles.push(...await storeDeleted(context, await listBackups(g)));
  }
  return { dataHandles };
}
