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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type ExeDevArgs,
  flagWords,
  type MethodContext,
  type MethodResult,
  run,
  vmName,
} from "./exe_dev.ts";
import { findVm } from "./vm.ts";

type Share = Record<string, unknown>;
type Level = "web" | "root";
interface User {
  email: string;
  level: Level;
}

const list = (value: unknown) =>
  Array.isArray(value) ? value as Record<string, unknown>[] : [];

const vmOf = (context: MethodContext) => vmName(context.globalArgs.vm, "vm");

async function show(g: ExeDevArgs, vm: string): Promise<Share> {
  return await run(g, { path: "share show", args: [vm] });
}

/**
 * A link's token admits whoever holds it, and swamp does not vault values
 * inside lists, so stored state leaves it out.
 */
export function withoutLinkTokens(share: Share): Share {
  return {
    ...share,
    links: list(share.links).map(({ token: _token, ...link }) => link),
  };
}

async function store(
  context: MethodContext,
  vm: string,
): Promise<MethodResult> {
  const share = withoutLinkTokens(await show(context.globalArgs, vm));
  return { dataHandles: [await context.writeResource("state", vm, share)] };
}

function liveUsers(share: Share): User[] {
  return list(share.users).map((user) => ({
    email: String(user.email),
    level: user.share_level === "root" ? "root" : "web",
  }));
}

/** The `share add` and `share remove` calls that turn `live` into `wanted`. */
export function userChanges(
  live: User[],
  wanted: User[],
): { path: "share add" | "share remove"; email: string; root: boolean }[] {
  const key = (email: string) => email.toLowerCase();
  const target = new Map(wanted.map((u) => [key(u.email), u]));
  const current = new Map(live.map((u) => [key(u.email), u]));
  if (target.size < wanted.length) {
    throw new Error("users lists the same email address twice");
  }
  const changes: ReturnType<typeof userChanges> = [];
  // Taking access away comes first.
  for (const [email, user] of current) {
    const level = target.get(email)?.level;
    if (!level) {
      changes.push({ path: "share remove", email: user.email, root: false });
    } else if (user.level === "root" && level === "web") {
      changes.push({ path: "share remove", email: user.email, root: true });
    }
  }
  for (const [email, user] of target) {
    const level = current.get(email)?.level;
    if (!level || (level === "web" && user.level === "root")) {
      changes.push({
        path: "share add",
        email: user.email,
        root: user.level === "root",
      });
    }
  }
  return changes;
}

const rootFlag = (root: boolean) => root ? ["--root"] : [];

async function setTeam(
  g: ExeDevArgs,
  vm: string,
  live: Share,
  wanted: "none" | Level,
): Promise<void> {
  const args = [vm, "team"];
  // The team can hold half of root access. Either half counts when taking it
  // away; `team_access` (both halves) decides whether to grant it.
  const root = !!(live.team_ssh || live.team_shelley);
  let web = list(live.teams).length > 0;
  if (root && wanted !== "root") {
    await run(g, { path: "share remove", flags: ["--root"], args });
    // Whether a Web share is left depends on how the Root one was granted.
    web = list((await show(g, vm)).teams).length > 0;
  }
  if (wanted === "none" && web) await run(g, { path: "share remove", args });
  if (wanted === "web" && !web) await run(g, { path: "share add", args });
  if (wanted === "root" && !live.team_access) {
    await run(g, { path: "share add", flags: ["--root"], args });
  }
}

/** Applies the global arguments that are set, tightening before loosening. */
export async function applyShare(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  const live = await show(g, vm);

  if (g.visibility === "private" && live.status !== "private") {
    await run(g, { path: "share set-private", args: [vm] });
  }
  if (g.port !== undefined && g.port !== live.port) {
    await run(g, { path: "share port", args: [vm, String(g.port)] });
  }
  if (Array.isArray(g.users)) {
    for (const change of userChanges(liveUsers(live), g.users as User[])) {
      const message = change.path === "share add"
        ? flagWords(g, [{ arg: "message", flag: "message", kind: "string" }])
        : [];
      await run(g, {
        path: change.path,
        flags: [...rootFlag(change.root), ...message],
        args: [vm, change.email],
      });
    }
  }
  if (g.team !== undefined) {
    await setTeam(g, vm, live, g.team as "none" | Level);
  }
  if (g.visibility === "public" && live.status !== "public") {
    await run(g, { path: "share set-public", args: [vm] });
  }
  return await store(context, vm);
}

export async function getShare(context: MethodContext): Promise<MethodResult> {
  return await store(context, vmOf(context));
}

function goneRecord(vm: string, status: "deleted" | "not_found"): Share {
  return { vm_name: vm, status, deletedAt: new Date().toISOString() };
}

/** Like get, but records a missing VM instead of failing. */
export async function syncShare(context: MethodContext): Promise<MethodResult> {
  const vm = vmOf(context);
  if (await findVm(context.globalArgs, vm)) return await store(context, vm);
  const handle = await context.writeResource(
    "state",
    vm,
    goneRecord(vm, "not_found"),
  );
  return { dataHandles: [handle] };
}

/** Takes back every way in that sharing granted. The port is left alone. */
export async function deleteShare(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  const exists = await findVm(g, vm);
  if (exists) {
    const live = await show(g, vm);
    if (live.status !== "private") {
      await run(g, { path: "share set-private", args: [vm] });
    }
    await removeLinks(g, vm, live);
    for (const user of liveUsers(live)) {
      await run(g, { path: "share remove", args: [vm, user.email] });
    }
    await setTeam(g, vm, live, "none");
  }
  const handle = await context.writeResource(
    "state",
    vm,
    goneRecord(vm, exists ? "deleted" : "not_found"),
  );
  return { dataHandles: [handle] };
}

async function removeLink(
  g: ExeDevArgs,
  vm: string,
  token: string,
): Promise<void> {
  await run(g, {
    path: "share remove-link",
    args: [vm, token],
    secrets: [token],
  });
}

async function removeLinks(
  g: ExeDevArgs,
  vm: string,
  share: Share,
): Promise<void> {
  for (const link of list(share.links)) {
    await removeLink(g, vm, String(link.token));
  }
}

/** Creates a link. Its token goes to the `link` record, kept in a vault. */
export async function addShareLink(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  const { token, url } = await run(g, { path: "share add-link", args: [vm] });
  const link = await context.writeResource("link", `${vm}.link`, {
    vm_name: vm,
    token,
    url,
  });
  const state = await store(context, vm);
  return { dataHandles: [link, ...state.dataHandles] };
}

/** Revokes one link by token, or every link of the VM. */
export async function removeShareLinks(
  context: MethodContext,
  args: { linkToken?: string; all?: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  if (!args.linkToken === !args.all) {
    throw new Error("Pass either linkToken, to revoke one link, or all");
  }
  if (args.linkToken) await removeLink(g, vm, args.linkToken);
  else await removeLinks(g, vm, await show(g, vm));
  return await store(context, vm);
}

/** Turns inbound email on or off, or only changes who the VM may write to. */
export async function setReceiveEmail(
  context: MethodContext,
  args: { enabled?: boolean; replyPolicy?: string },
): Promise<MethodResult> {
  const vm = vmOf(context);
  const state = args.enabled === undefined
    ? undefined
    : args.enabled
    ? "on"
    : "off";
  const result = await run(context.globalArgs, {
    path: "share receive-email",
    flags: flagWords(args, [
      { arg: "replyPolicy", flag: "reply-policy", kind: "string" },
    ]),
    args: [vm, state],
  });
  return {
    dataHandles: [
      await context.writeResource("email", `${vm}.email`, result),
    ],
  };
}
