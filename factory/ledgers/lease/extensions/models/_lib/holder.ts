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

import { z } from "npm:zod@4.6.7";

/** Which process took a turn, and on which computer, since it last started. */
export const HolderSchema = z.object({
  /** Differs between computers, restarts, containers and users. */
  computer: z.string().min(1),
  pid: z.number().int().min(1),
  /** As the system tells it, so a process id that is used again is noticed. */
  started: z.string().min(1),
});
export type Holder = z.infer<typeof HolderSchema>;

const quietly = async <T>(read: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await read();
  } catch {
    return undefined;
  }
};

async function printed(
  command: string,
  ...args: string[]
): Promise<{ ok: boolean; text: string }> {
  const { success, stdout } = await new Deno.Command(command, {
    args,
    clearEnv: true,
    // The locale and zone so that two processes read the same start alike.
    env: { LC_ALL: "C", TZ: "UTC", PATH: Deno.env.get("PATH") ?? "" },
    stdin: "null",
    stderr: "null",
  }).output();
  return { ok: success, text: new TextDecoder().decode(stdout).trim() };
}

/**
 * What Linux says of a process; no `stat` when there is none with this id. Read
 * with `cat`, since Deno lets nobody read /proc without all permissions, and
 * swamp does not have them. The first file shows that `cat` itself worked.
 */
async function linux(pid: number): Promise<{ boot: string; stat?: string }> {
  const { text } = await printed(
    "cat",
    "/proc/sys/kernel/random/boot_id",
    `/proc/${pid}/stat`,
  );
  const [boot, ...rest] = text.split("\n");
  if (!/^[0-9a-f-]{36}$/.test(boot)) throw new Error("/proc is not readable");
  return { boot, stat: rest.join("\n") || undefined };
}

/** Undefined where that cannot be told, and then only time ends a turn. */
async function computer(): Promise<string | undefined> {
  const user = Deno.uid();
  if (Deno.build.os === "linux") {
    const { boot } = await linux(Deno.pid);
    // Containers share a kernel, and each may have a process 1.
    const space = await printed("readlink", `/proc/${Deno.pid}/ns/pid`);
    return space.ok && space.text ? `${boot} ${space.text} ${user}` : undefined;
  }
  if (Deno.build.os === "darwin") {
    const { ok, text } = await printed(
      "/usr/sbin/sysctl",
      "-n",
      "kern.bootsessionuuid",
    );
    return ok && text ? `${text} ${user}` : undefined;
  }
}

/** When a process started; null when there is none with this id. */
export async function startOf(pid: number): Promise<string | null> {
  if (Deno.build.os === "linux") {
    const { stat } = await linux(pid);
    if (!stat) return null;
    // The name, in brackets, may have spaces and brackets of its own.
    const [state, ...fields] = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
    // Ended, and its parent has not noticed, as in a container without an init.
    return state === "Z" || state === "X" ? null : fields[18];
  }
  // This process is in it as well, which shows that `ps` itself worked.
  const { text } = await printed(
    "/bin/ps",
    ...["-o", "pid=,lstart=", "-p", `${Deno.pid},${pid}`],
  );
  const started = new Map(
    text.split("\n").map((line) => {
      const [, id, time] = line.match(/^\s*(\d+)\s+(\S.*?)\s*$/) ?? [];
      return [Number(id), time] as const;
    }),
  );
  if (!started.get(Deno.pid)) throw new Error("ps does not work");
  return started.get(pid) ?? null;
}

/** This process, or undefined where the system does not say enough. */
export async function thisProcess(): Promise<Holder | undefined> {
  return await quietly(async () => {
    const [where, started] = await Promise.all([
      computer(),
      startOf(Deno.pid),
    ]);
    return where && started
      ? { computer: where, pid: Deno.pid, started }
      : undefined;
  });
}

/** The same process, and not a later one that got its id. */
export const isSame = (a: Holder, b: Holder): boolean =>
  a.computer === b.computer && a.pid === b.pid && a.started === b.started;

/**
 * Whether a holder still runs. `gone` only when this is surely its computer: a
 * wrong one would start a second agent beside the first.
 */
export async function standing(
  holder: Holder | undefined,
  me: Holder | undefined,
): Promise<"alive" | "gone" | "unknown"> {
  if (!holder || !me || holder.computer !== me.computer) return "unknown";
  const started = await quietly(() => startOf(holder.pid));
  if (started === undefined) return "unknown";
  return started === holder.started ? "alive" : "gone";
}
