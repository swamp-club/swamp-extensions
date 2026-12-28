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

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

import {
  call,
  cleanText,
  type DaytonaArgs,
  DaytonaError,
  type Doc,
  GONE,
  isMissing,
  type MethodContext,
  type MethodResult,
  read,
  searchAll,
  sleep,
  timing,
} from "./daytona.ts";

export interface Kind {
  /** What to call one in a message */
  what: string;
  /** Where they are in the API */
  path: string;
  /** The field of a page that holds them */
  items: string;
  /** The field that names one, unless it is `name` */
  key?: string;
  /** The names that are accepted, and how to say so */
  names: RegExp;
  rule: string;
  /** Where to list them, unless it is the search below `path` */
  list?: string;
}

/** Checks the name of one before it becomes part of a path or a record. */
export function checkFor(kind: Kind, value: unknown, arg = kind.key ?? "name") {
  if (typeof value !== "string" || value === "") {
    throw new Error(`Set ${arg} to the ${arg} of the ${kind.what}`);
  }
  if (!kind.names.test(value)) {
    throw new Error(`"${value}" is not a ${kind.what} name: use ${kind.rule}`);
  }
  return value;
}

/** The one a method is about: the input's, or else the definition's. */
export function targetOf(kind: Kind, context: MethodContext, args: Doc) {
  const key = kind.key ?? "name";
  return checkFor(kind, args[key] ?? context.globalArgs[key]);
}

export const pathFor = (kind: Kind, name: unknown) =>
  `${kind.path}/${encodeURIComponent(String(name))}`;

const labelOf = (kind: Kind, doc: Doc) =>
  String(doc[kind.key ?? "name"] ?? doc.id);

/** Reads one by its name or ID, or null when it does not exist. */
export async function findOne(
  kind: Kind,
  g: DaytonaArgs,
  name: string,
): Promise<Doc | null> {
  const doc = await read(g, pathFor(kind, name));
  // Daytona still shows some deleted things for a while.
  return doc && doc.status !== "deleting" && doc.status !== "deleted"
    ? doc
    : null;
}

export async function requireOne(
  kind: Kind,
  g: DaytonaArgs,
  name: string,
): Promise<Doc> {
  const doc = await findOne(kind, g, name);
  if (!doc) throw new Error(`${titled(kind)} "${name}" not found`);
  return doc;
}

export const titled = ({ what }: Kind) => what[0].toUpperCase() + what.slice(1);

/** The name of the record in swamp, where some characters will not do. */
function recordOf(kind: Kind, doc: Doc): string {
  const name = labelOf(kind, doc);
  if (/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/.test(name)) return name;
  return doc.id ? String(doc.id) : name.replace(/[^A-Za-z0-9._-]/g, "_");
}

export async function storeOne(
  kind: Kind,
  context: MethodContext,
  doc: Doc,
): Promise<MethodResult> {
  const handle = await context.writeResource("state", recordOf(kind, doc), doc);
  return { dataHandles: [handle] };
}

/** The record of one that is gone, with what was last known of it. */
async function storeGone(
  kind: Kind,
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  const known = live ?? { [kind.key ?? "name"]: name };
  const handle = await context.writeResource("state", recordOf(kind, known), {
    ...known,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

export async function getOne(
  kind: Kind,
  context: MethodContext,
  args: Doc,
): Promise<MethodResult> {
  const name = targetOf(kind, context, args);
  return await storeOne(
    kind,
    context,
    await requireOne(kind, context.globalArgs, name),
  );
}

/** Like get, but records a missing one instead of failing. */
export async function syncOne(
  kind: Kind,
  context: MethodContext,
): Promise<MethodResult> {
  const name = targetOf(kind, context, {});
  const live = await findOne(kind, context.globalArgs, name);
  return live
    ? await storeOne(kind, context, live)
    : await storeGone(kind, context, name, null);
}

export async function storeAll(
  kind: Kind,
  context: MethodContext,
  wanted: (doc: Doc) => boolean = () => true,
): Promise<MethodResult> {
  const path = kind.list ?? `${kind.path}/search`;
  const dataHandles: unknown[] = [];
  for (
    const live of await searchAll(context.globalArgs, path, kind.items, {})
  ) {
    if (live.status === "deleting" || live.status === "deleted") continue;
    if (!wanted(live)) continue;
    dataHandles.push(...(await storeOne(kind, context, live)).dataHandles);
  }
  return { dataHandles };
}

/**
 * Deletes one if it is there. Daytona refuses while a sandbox uses it, and a
 * sandbox that was deleted does so for a little longer. It says that with a
 * code of its own for some things, and for others not: `busy` has the codes
 * that are worth a wait.
 */
export async function deleteOne(
  kind: Kind,
  context: MethodContext,
  args: Doc,
  waitMs = timing.busyMs,
  busy = ["SANDBOX_TRANSITION_IN_PROGRESS"],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = targetOf(kind, context, args);
  const live = await findOne(kind, g, name);
  const path = live && pathFor(kind, live.id ?? labelOf(kind, live));
  const giveUpAt = Date.now() + waitMs;
  while (path) {
    try {
      await call(g, { method: "DELETE", path });
      break;
    } catch (error) {
      if (isMissing(error)) break;
      const wait = error instanceof DaytonaError &&
        busy.includes(String(error.code));
      if (!wait) throw error;
      if (Date.now() >= giveUpAt) {
        throw new Error(
          `${error.message}. If that sandbox is deleted already, Daytona has ` +
            "not let go of it yet: try again later",
        );
      }
      await sleep(timing.pollMs);
    }
  }
  return await storeGone(kind, context, name, live);
}

/** The end of a text, which is where the reason is in the log of a build. */
const lastOf = (text: string) => {
  const flat = cleanText(text.slice(-450));
  return text.length > 450 ? `...${flat}` : flat;
};

/** Waits until one that Daytona makes in the background can be used. */
export async function readyOne(
  kind: Kind,
  g: DaytonaArgs,
  id: string,
  giveUpAt: number,
): Promise<Doc> {
  while (true) {
    const doc = await requireOne(kind, g, id);
    if (doc.status === "ready") return doc;
    const label = `${titled(kind)} "${labelOf(kind, doc)}"`;
    if (doc.status === "failed") {
      throw new Error(
        `${label} failed: ${lastOf(String(doc.error ?? "no details"))}`,
      );
    }
    if (Date.now() > giveUpAt) {
      throw new Error(
        `${label} is still ${doc.status}; it can be used once it is ready. ` +
          "Run sync later to check on it",
      );
    }
    await sleep(timing.pollMs);
  }
}

/**
 * Makes something that must not be made twice, and that Daytona takes no key
 * for. The name was seen to be free, so when the answer was lost and the name
 * is taken now, it is this one.
 */
export async function makeOnce(
  make: () => Promise<Doc>,
  find: () => Promise<Doc | null>,
): Promise<Doc> {
  try {
    return await make();
  } catch (error) {
    if (!(error instanceof DaytonaError) || !error.outcomeUnknown) throw error;
    const found = await find().catch(() => null);
    if (!found) throw error;
    return found;
  }
}
