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
  asRecord,
  BROKEN,
  call,
  type DaytonaArgs,
  DaytonaError,
  type Doc,
  find,
  GONE,
  isMissing,
  lookUp,
  type MethodContext,
  type MethodResult,
  nameOf,
  newName,
  notFound,
  read,
  readById,
  reasonOf,
  recordName,
  running,
  sandboxPath,
  searchAll,
  settle,
  sleep,
  target,
  timing,
  versionOf,
} from "./daytona.ts";
import { IMAGE } from "./image.ts";
import { checkFor, findOne, type Kind, makeOnce, readyOne } from "./records.ts";
import { SNAPSHOT } from "./snapshot.ts";

/** Copies the named fields that are set. */
function pick(source: Doc, fields: string[]): Doc {
  return Object.fromEntries(
    fields.filter((field) => source[field] !== undefined)
      .map((field) => [field, source[field]]),
  );
}

async function writeState(
  context: MethodContext,
  doc: Doc,
  record = nameOf(doc),
): Promise<MethodResult> {
  return { dataHandles: [await context.writeResource("state", record, doc)] };
}

/**
 * The record of a sandbox that is gone. It keeps what was last known, so a
 * workflow that runs again can still resolve the sandbox's attributes. What
 * was done in it, such as the output of exec, stays as it is.
 */
async function writeGone(
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  const record = live ? nameOf(live) : name;
  const handle = await context.writeResource("state", record, {
    ...live,
    name: live?.name ?? name,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

async function required(context: MethodContext, name: string): Promise<Doc> {
  const doc = await find(context, name);
  if (!doc) throw notFound(name);
  return doc;
}

async function refreshed(
  context: MethodContext,
  name: string,
  doc: Doc,
): Promise<MethodResult> {
  const now = await readById(context.globalArgs, String(doc.id));
  if (!now) throw notFound(name);
  return await writeState(context, now);
}

/** Daytona itself lets any number of sandboxes have the same name. */
async function refuseTaken(
  context: MethodContext,
  name: string,
): Promise<void> {
  if (await find(context, name)) {
    throw new Error(
      `Sandbox "${name}" already exists; run sync to track it, or pick ` +
        "another name",
    );
  }
}

/** Seconds to wait for a new sandbox when the definition does not say. */
const CREATE_TIMEOUT = 300;

/** Makes a sandbox, and waits until it is there to be used. */
async function provision(
  context: MethodContext,
  name: string,
  path: string,
  settings: Doc,
  wanted: string[],
): Promise<Doc> {
  const g = context.globalArgs;
  const seconds = Number(settings.create_timeout_seconds ?? CREATE_TIMEOUT);
  let doc: Doc;
  try {
    doc = await call(g, {
      method: "POST",
      path,
      body: {
        ...settings,
        name,
        create_timeout_seconds: seconds,
        // By this Daytona recognises a repeat, and makes no second sandbox.
        idempotency_key: crypto.randomUUID(),
      },
      secrets: Object.values(asRecord(settings.env) ?? {}).map(String),
    });
  } catch (error) {
    if (!(error instanceof DaytonaError) || !error.outcomeUnknown) throw error;
    // The name was free before, so a sandbox that has it now is this one.
    const found = await lookUp(g, name).catch(() => null);
    if (!found) throw error;
    context.logger.warning(
      "The answer to creating {name} was lost, but the sandbox is there",
      { name },
    );
    doc = found;
  }
  // Recorded before it is ready, so that it can be found and deleted.
  const made = await readById(g, String(doc.id));
  if (!made) throw notFound(name);
  await writeState(context, made, name);
  // Daytona gives up by itself when the time is over; a little later here.
  const up = await settle(
    g,
    name,
    made,
    // -1 stands for the longest time that Daytona allows, a day.
    Date.now() + (seconds > 0 ? seconds : 86_400) * 1000 + 30_000,
    [...wanted, ...BROKEN],
  );
  if (!up) throw notFound(name);
  const status = String(up.status);
  if (wanted.includes(status)) return up;
  // It will never run, and would only be in the way of the next attempt.
  const left = await call(g, { method: "DELETE", path: sandboxPath(up) })
    .then(() => false, (error) => !isMissing(error));
  if (!left) await writeGone(context, name, up);
  throw new Error(
    `Sandbox "${name}" did not start, it ${status}${reasonOf(up)}. ` +
      (left ? "Delete it to use the name again" : "It was deleted again"),
  );
}

export async function createSandbox(
  context: MethodContext,
  fields: string[],
  snapshotFields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = newName(g.name);
  const settings = pick(g, fields);
  if (typeof g.snapshot === "string") {
    const extra = Object.keys(settings).filter((field) =>
      !snapshotFields.includes(field) && field !== "persistent"
    );
    if (extra.length) {
      throw new Error(
        `A sandbox from a snapshot takes ${extra.join(", ")} from the ` +
          "snapshot; leave that out, or leave out snapshot",
      );
    }
  }
  await refuseTaken(context, name);
  const doc = typeof g.snapshot === "string"
    ? await provision(context, name, "/sandboxes/from-snapshot", {
      ...pick(g, snapshotFields),
      snapshot: g.snapshot,
    }, ["running"])
    : await provision(context, name, "/sandboxes", settings, ["running"]);
  return await writeState(context, doc, name);
}

/** Copies a sandbox with its files, programs, timeouts and network rules. */
export async function forkSandbox(
  context: MethodContext,
  args: {
    name?: string;
    newName: string;
    memory: boolean;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const copy = newName(args.newName, "newName");
  await refuseTaken(context, copy);
  const doc = await settle(
    g,
    name,
    await required(context, name),
    Date.now() + args.waitSeconds * 1000,
  );
  if (!doc) throw notFound(name);
  if (!doc.persistent) throw notPersistent(name, "forked");
  const made = await provision(context, copy, sandboxPath(doc, "/fork"), {
    memory: args.memory,
    create_timeout_seconds: Math.max(1, Math.ceil(args.waitSeconds)),
    // The copy of a sandbox at rest is at rest as well.
  }, [String(doc.status)]);
  const labels = asRecord(doc.labels) ?? {};
  if (!Object.keys(labels).length) return await writeState(context, made, copy);
  // Daytona leaves the labels out.
  await call(g, {
    method: "PUT",
    path: sandboxPath(made, "/labels"),
    body: { labels },
  });
  // Another read can show the status of a moment ago.
  return await writeState(context, { ...made, labels }, copy);
}

export async function getSandbox(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  return await writeState(
    context,
    await required(context, target(context, args)),
  );
}

/** Like get, but records a missing sandbox instead of failing. */
export async function syncSandbox(
  context: MethodContext,
): Promise<MethodResult> {
  const name = target(context, {});
  const doc = await find(context, name);
  return doc
    ? await writeState(context, doc)
    : await writeGone(context, name, null);
}

export async function listAndStoreSandboxes(
  context: MethodContext,
  args: { status?: string; withLabels?: Record<string, string> },
): Promise<MethodResult> {
  const sandboxes = await searchAll(
    context.globalArgs,
    "/sandboxes/search",
    "sandboxes",
    {
      status: args.status,
      labels: args.withLabels && JSON.stringify(args.withLabels),
    },
  );
  const seen = new Set<string>();
  const dataHandles: unknown[] = [];
  for (const doc of sandboxes) {
    // Still listed for a moment.
    if (doc.status === "deleting" || doc.status === "deleted") continue;
    let record = nameOf(doc);
    if (seen.has(record)) {
      context.logger.warning(
        "Another sandbox is also named {name}; stored it under its ID {id}",
        { name: record, id: String(doc.id) },
      );
      record = String(doc.id);
    }
    seen.add(record);
    dataHandles.push(...(await writeState(context, doc, record)).dataHandles);
  }
  return { dataHandles };
}

export async function deleteSandbox(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await find(context, name);
  if (live) {
    try {
      await call(g, { method: "DELETE", path: sandboxPath(live) });
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, name, live);
}

const notPersistent = (name: string, done: string) =>
  new Error(
    `Sandbox "${name}" is not persistent, so it cannot be ${done}. That is ` +
      "decided when a sandbox is created, by the persistent setting",
  );

/** Pauses or stops a sandbox, and waits until it is. */
export async function restSandbox(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
  how: "pause" | "stop",
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  const wanted = how === "pause" ? "paused" : "stopped";
  const doc = await settle(g, name, await required(context, name), giveUpAt);
  if (!doc) throw notFound(name);
  if (!doc.persistent) throw notPersistent(name, wanted);
  if (doc.status === wanted) return await writeState(context, doc);
  if (doc.status !== "running") {
    throw new Error(`Sandbox "${name}" is ${doc.status}; run start first`);
  }
  try {
    await call(g, { method: "POST", path: sandboxPath(doc, `/${how}`) });
  } catch (error) {
    // Somebody else has done it, or its first answer was lost.
    if (!(error instanceof DaytonaError) || error.status !== 409) throw error;
    const now = await readById(g, String(doc.id));
    const onItsWay = how === "pause" ? "pausing" : "stopping";
    if (![wanted, onItsWay].includes(String(now?.status))) throw error;
  }
  const now = await readById(g, String(doc.id));
  const done = now && await settle(g, name, now, giveUpAt, [wanted]);
  if (!done) throw notFound(name);
  return await writeState(context, done);
}

/** Starts a stopped sandbox, and resumes a paused one with its programs. */
export async function startSandbox(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  return await writeState(
    context,
    await running(context, target(context, args), args.waitSeconds * 1000),
  );
}

/** Changes the timeouts that are given, and leaves the others as they are. */
export async function setLifecycle(
  context: MethodContext,
  args: Doc & { name?: string },
  fields: string[],
): Promise<MethodResult> {
  const name = target(context, args);
  const body = pick(args, fields);
  if (!Object.keys(body).length) {
    throw new Error(`Give at least one of ${fields.join(", ")}`);
  }
  const doc = await required(context, name);
  await call(context.globalArgs, {
    method: "PATCH",
    path: sandboxPath(doc, "/lifecycle-policy"),
    body,
  });
  return await refreshed(context, name, doc);
}

/** Replaces all labels of a sandbox. */
export async function setLabels(
  context: MethodContext,
  args: { name?: string; labels: Record<string, string> },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await required(context, name);
  await call(context.globalArgs, {
    method: "PUT",
    path: sandboxPath(doc, "/labels"),
    body: { labels: args.labels },
  });
  return await refreshed(context, name, doc);
}

/** Replaces something of a sandbox that has a version. */
async function replace(
  g: DaytonaArgs,
  path: string,
  body: Doc | null,
): Promise<Doc> {
  for (let attempt = 0;; attempt++) {
    try {
      const ifMatch = await versionOf(g, path);
      return await call(g, { method: "PUT", path, ifMatch, body });
    } catch (error) {
      // Somebody else changed it in between, or it was this request and only
      // its answer was lost. Setting it again is right for both.
      const stale = error instanceof DaytonaError && error.status === 412;
      if (!stale || attempt === 2) throw error;
    }
  }
}

/** Replaces the network rules of a sandbox with the definition's. */
export async function updateNetwork(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, {});
  if (g.network_policy === undefined) {
    throw new Error(
      "Set network_policy in the global arguments. To remove every rule, " +
        "set it to {}",
    );
  }
  const policy = asRecord(g.network_policy) ?? {};
  const doc = await required(context, name);
  await replace(
    g,
    sandboxPath(doc, "/network-policy"),
    Object.keys(policy).length ? policy : null,
  );
  return await refreshed(context, name, doc);
}

/** Opens a port of a sandbox to the web. */
export async function exposePort(
  context: MethodContext,
  args: { name?: string; port: number; public: boolean },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await required(context, name);
  const port = await call(context.globalArgs, {
    method: "PUT",
    path: sandboxPath(doc, `/ports/${args.port}`),
    body: { public: args.public },
  });
  const handle = await context.writeResource(
    "port",
    recordName(name, `port-${args.port}`),
    { ...port, sandbox: name, sandboxId: doc.id },
  );
  return { dataHandles: [handle] };
}

export async function closePort(
  context: MethodContext,
  args: { name?: string; port: number },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await required(context, name);
  try {
    await call(context.globalArgs, {
      method: "DELETE",
      path: sandboxPath(doc, `/ports/${args.port}`),
    });
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  const handle = await context.writeResource(
    "port",
    recordName(name, `port-${args.port}`),
    {
      port: args.port,
      sandbox: name,
      sandboxId: doc.id,
      deletedAt: new Date().toISOString(),
    },
    GONE,
  );
  return { dataHandles: [handle] };
}

/**
 * Replaces the secrets that are attached to a sandbox, and waits until a
 * running one has them. Any other gets them when it starts.
 */
export async function setSecrets(
  context: MethodContext,
  args: { name?: string; secrets: unknown[]; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  const doc = await required(context, name);
  const path = sandboxPath(doc, "/secrets");
  let now: Doc | null = await replace(g, path, { secrets: args.secrets });
  while (now?.status === "pending") {
    const live = await readById(g, String(doc.id));
    if (!live) throw notFound(name);
    if (live.status !== "running") break;
    if (Date.now() > giveUpAt) {
      throw new Error(
        `Sandbox "${name}" has not taken the change of its secrets yet. ` +
          "Daytona goes on with it",
      );
    }
    await sleep(timing.pollMs);
    now = await read(g, path);
  }
  if (!now) throw notFound(name);
  const handle = await context.writeResource(
    "secrets",
    recordName(name, "secrets"),
    { ...now, sandbox: name, sandboxId: doc.id },
  );
  if (now.status === "failed") {
    throw new Error(
      `Sandbox "${name}" could not take the secrets${reasonOf(now)}`,
    );
  }
  return { dataHandles: [handle] };
}

/** Saves a running sandbox as something that others can start from. */
async function save(
  context: MethodContext,
  kind: Kind,
  newOne: string,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  // The name is taken by the first of two requests, so a repeat would fail.
  if (await findOne(kind, g, newOne)) {
    throw new Error(`The ${kind.what} "${newOne}" already exists`);
  }
  const doc = await running(context, name, args.waitSeconds * 1000);
  const { id } = await makeOnce(
    () =>
      call(g, {
        method: "POST",
        path: sandboxPath(doc, kind.path),
        body: { name: newOne },
        noRepeat: true,
      }),
    async () => {
      const found = await findOne(kind, g, newOne);
      // A snapshot says what it was taken of; an image does not.
      return (found?.sandbox_id ?? doc.id) === doc.id ? found : null;
    },
  );
  const made = await readyOne(kind, g, String(id), giveUpAt);
  const handle = await context.writeResource(
    kind.what,
    recordName(name, kind.what),
    { ...made, sandbox: name },
  );
  return { dataHandles: [handle] };
}

/** Saves a sandbox with its memory. The sandbox goes on running. */
export const snapshotSandbox = (
  context: MethodContext,
  args: { name?: string; snapshotName: string; waitSeconds: number },
) =>
  save(
    context,
    SNAPSHOT,
    newName(args.snapshotName, "snapshotName", "snapshot"),
    args,
  );

/** Saves the files of a sandbox. The sandbox goes on running. */
export const captureImage = (
  context: MethodContext,
  args: { name?: string; imageName: string; waitSeconds: number },
) => save(context, IMAGE, checkFor(IMAGE, args.imageName, "imageName"), args);
