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

// Auto-generated shared helper for Vercel sandbox extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

import {
  asRecord,
  call,
  type Doc,
  GONE,
  inSession,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
  notFound,
  project,
  readSandbox,
  recordName,
  refuseOldInputs,
  running,
  sandboxName,
  sandboxPath,
  sessionOf,
  settled,
  sleep,
  target,
  timing,
} from "./sandbox_api.ts";
import { listSnapshots } from "./snapshot.ts";

/** Copies the named fields that are set. */
function pick(source: Doc, fields: string[]): Doc {
  return Object.fromEntries(
    fields.filter((field) => source[field] !== undefined)
      .map((field) => [field, source[field]]),
  );
}

/** Every value among the settings that must not reach an error message. */
export function secretValues(settings: Doc): string[] {
  const values = Object.values(asRecord(settings.env) ?? {}).map(String);
  const { password, username } = asRecord(settings.source) ?? {};
  for (const value of [password, username]) {
    if (value !== undefined) values.push(String(value));
  }
  // Headers can sit at several depths of a network policy.
  const collect = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(collect);
    for (const [key, item] of Object.entries(asRecord(value) ?? {})) {
      const headers = key === "headers" ? asRecord(item) : undefined;
      if (headers) values.push(...Object.values(headers).map(String));
      else if (key === "body" && typeof item === "string") values.push(item);
      else collect(item);
    }
  };
  collect(settings.networkPolicy);
  return values;
}

/** Drops header values, which Vercel describes as redacted, from a policy. */
function withoutHeaders(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutHeaders);
  const doc = asRecord(value);
  if (!doc) return value;
  return Object.fromEntries(
    Object.entries(doc).filter(([key, item]) =>
      key !== "headers" || Array.isArray(item)
    ).map(([key, item]) => [key, withoutHeaders(item)]),
  );
}

/** The stored state: the sandbox, with its routes and session if known. */
function stateOf(doc: Doc): Doc {
  const state = { ...asRecord(doc.sandbox) };
  if (Array.isArray(doc.routes)) state.routes = doc.routes;
  if (asRecord(doc.session)) state.session = doc.session;
  // Not returned today. Kept out should that change.
  delete state.env;
  return withoutHeaders(state) as Doc;
}

async function writeState(
  context: MethodContext,
  name: string,
  doc: Doc,
): Promise<MethodResult> {
  return {
    dataHandles: [await context.writeResource("state", name, stateOf(doc))],
  };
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
  const handle = await context.writeResource("state", name, {
    ...(live ? stateOf(live) : {}),
    name,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

/**
 * Creates a sandbox. The name must be free first: that is what lets a sandbox
 * found after a lost answer be recognised as the one just made.
 */
async function provision(
  context: MethodContext,
  name: string,
  path: string,
  settings: Doc,
  query?: Record<string, string>,
): Promise<MethodResult> {
  const g = context.globalArgs;
  if (await readSandbox(g, name)) {
    throw new Error(
      `Sandbox "${name}" already exists; run sync to track it, or pick ` +
        "another name",
    );
  }
  const doc = await settled(g, {
    method: "POST",
    path,
    query,
    body: settings,
    secrets: secretValues(settings),
  }, () => {
    context.logger.warning(
      "The answer to creating {name} was lost; looking for it",
      { name },
    );
    return readSandbox(g, name);
  });
  return await writeState(context, name, doc);
}

export async function createSandbox(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = sandboxName(g.name);
  return await provision(context, name, "/v4/sandboxes", {
    ...pick(g, fields),
    name,
    projectId: project(g),
  });
}

/** Copies a sandbox's settings and its latest snapshot to a new sandbox. */
export async function forkSandbox(
  context: MethodContext,
  args: { name?: string; newName: string; settings?: Doc },
  fields: string[],
): Promise<MethodResult> {
  refuseOldInputs(
    context,
    args,
    Object.fromEntries(fields.map((field) => [field, `settings.${field}`])),
  );
  const source = target(context, args);
  const copy = sandboxName(args.newName, "newName");
  return await provision(
    context,
    copy,
    `/v3/sandboxes/${source}/fork`,
    { ...pick(args.settings ?? {}, fields), name: copy },
    { projectId: project(context.globalArgs) },
  );
}

export async function getSandbox(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await readSandbox(context.globalArgs, name);
  if (!doc) throw notFound(name);
  return await writeState(context, name, doc);
}

/** Like get, but records a missing sandbox instead of failing. */
export async function syncSandbox(
  context: MethodContext,
): Promise<MethodResult> {
  const name = sandboxName(context.globalArgs.name);
  const doc = await readSandbox(context.globalArgs, name);
  return doc
    ? await writeState(context, name, doc)
    : await writeGone(context, name, null);
}

export async function listAndStoreSandboxes(
  context: MethodContext,
  args: { namePrefix?: string; tag?: string; status?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  // The API filters by name only when it sorts by name, and by status only
  // when it does not, so status is filtered here.
  const sandboxes = await listAll(g, "/v2/sandboxes", "sandboxes", {
    project: project(g),
    namePrefix: args.namePrefix,
    sortBy: args.namePrefix ? "name" : undefined,
    tags: args.tag,
  });
  const dataHandles: unknown[] = [];
  for (const sandbox of sandboxes) {
    if (args.status && sandbox.status !== args.status) continue;
    let name: string;
    try {
      name = sandboxName(sandbox.name);
    } catch {
      // Made elsewhere, with a name that is unsafe in a path or a record.
      context.logger.warning("Skipped a sandbox with an unusual name: {name}", {
        name: String(sandbox.name),
      });
      continue;
    }
    const { dataHandles: [handle] } = await writeState(context, name, {
      sandbox,
    });
    dataHandles.push(handle);
  }
  return { dataHandles };
}

/**
 * Applies the settings that can change. The network policy goes to the
 * running session first, so that a failure part-way never leaves it with
 * less protection than the stored settings claim.
 */
export async function updateSandbox(
  context: MethodContext,
  args: { currentSnapshotId?: string },
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = sandboxName(g.name);
  const settings = {
    ...pick(g, fields),
    ...pick(args, ["currentSnapshotId"]),
  };
  if (Object.keys(settings).length === 0) {
    throw new Error("No global argument is set that update could apply");
  }
  const secrets = secretValues(settings);
  const live = await readSandbox(g, name);
  if (!live) throw notFound(name);
  const session = sessionOf(live);
  if (settings.networkPolicy && session?.status === "running") {
    try {
      await call(g, {
        method: "POST",
        path: `/v2/sandboxes/sessions/${session.id}/network-policy`,
        body: settings.networkPolicy as Doc,
        secrets,
      });
    } catch (error) {
      // It may have stopped since; the next session gets the stored policy.
      const now = await readSandbox(g, name);
      if (now && sessionOf(now)?.status === "running") throw error;
    }
  }
  await call(g, {
    method: "PATCH",
    path: sandboxPath(name),
    query: { projectId: project(g) },
    body: settings,
    secrets,
  });
  return await getSandbox(context, { name });
}

export async function deleteSandbox(
  context: MethodContext,
  args: { name?: string; deleteSnapshots?: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await readSandbox(g, name);
  if (live) {
    try {
      await settled(g, {
        method: "DELETE",
        path: sandboxPath(name),
        query: {
          projectId: project(g),
          deleteOrphanSnapshots: args.deleteSnapshots ? "true" : undefined,
        },
      }, async () => (await readSandbox(g, name)) ? null : {});
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, name, live);
}

/** Statuses of a sandbox with nothing left to stop. */
const ENDED = ["stopped", "failed", "aborted"];

/** Reads a sandbox until it has ended, or the time is up. */
async function readStopped(
  context: MethodContext,
  name: string,
  waitMs: number,
): Promise<Doc> {
  const giveUpAt = Date.now() + waitMs;
  while (true) {
    const doc = await readSandbox(context.globalArgs, name);
    if (!doc) throw notFound(name);
    if (
      ENDED.includes(String(asRecord(doc.sandbox)?.status)) ||
      Date.now() + timing.pollMs > giveUpAt
    ) return doc;
    await sleep(timing.pollMs);
  }
}

/** Ends the session. A persistent sandbox saves its files as it stops. */
export async function stopSandbox(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  let asked: string | undefined;
  while (true) {
    const doc = await readSandbox(g, name);
    if (!doc) throw notFound(name);
    const status = String(asRecord(doc.sandbox)?.status);
    const session = sessionOf(doc);
    // One that is still starting is stopped as soon as it runs.
    if (status === "running" && session && session.id !== asked) {
      asked = session.id;
      // Stopping a session twice changes nothing, so an unclear outcome is
      // settled by looking at the sandbox.
      await settled(g, {
        method: "POST",
        path: `/v2/sandboxes/sessions/${session.id}/stop`,
      }, async () => {
        const now = await readSandbox(g, name);
        return asRecord(now?.sandbox)?.status === "running" ? null : now;
      });
      continue;
    }
    if (ENDED.includes(status)) return await writeState(context, name, doc);
    if (Date.now() + timing.pollMs > giveUpAt) {
      await writeState(context, name, doc);
      throw new Error(
        status === "pending"
          ? `Sandbox "${name}" is still starting after ${args.waitSeconds} ` +
            "seconds and was not stopped; run stop again"
          : `Sandbox "${name}" has not stopped after ${args.waitSeconds} ` +
            "seconds; run sync later to check on it",
      );
    }
    await sleep(timing.pollMs);
  }
}

/** Starts a session from the latest snapshot, unless one is running. */
export async function resumeSandbox(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  const name = target(context, args);
  const { doc } = await running(
    context.globalArgs,
    name,
    args.waitSeconds * 1000,
  );
  return await writeState(context, name, doc);
}

/** Adds time to the running session, and only to it. */
export async function extendTimeout(
  context: MethodContext,
  args: { name?: string; duration: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await readSandbox(g, name);
  if (!live) throw notFound(name);
  const session = sessionOf(live);
  if (session?.status !== "running") {
    throw new Error(`Sandbox "${name}" is not running; run resume first`);
  }
  await call(g, {
    method: "POST",
    path: `/v2/sandboxes/sessions/${session.id}/extend-timeout`,
    body: { duration: args.duration },
  });
  return await getSandbox(context, { name });
}

/** Saves the files of a sandbox. Vercel stops the sandbox to do so. */
export async function snapshotSandbox(
  context: MethodContext,
  args: { name?: string; expiration?: number; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const waitMs = args.waitSeconds * 1000;
  const doc = await inSession(g, name, waitMs, (session) =>
    settled(
      g,
      {
        method: "POST",
        path: `/v3/sandboxes/sessions/${session.id}/snapshot`,
        body: pick(args, ["expiration"]),
      },
      // The snapshot ends its session, so the session has no more than one.
      async () => {
        const snapshot = (await listSnapshots(g, name)).find((snapshot) =>
          snapshot.sourceSessionId === decodeURIComponent(session.id) &&
          snapshot.creationMethod === "manual"
        );
        return snapshot ? { snapshot } : null;
      },
    ));
  const snapshot = asRecord(doc.snapshot);
  if (!snapshot) throw new Error(`Vercel returned no snapshot of "${name}"`);
  const handle = await context.writeResource(
    "snapshot",
    recordName(name, "snapshot"),
    { sandbox: name, ...snapshot },
  );
  if (snapshot.status === "failed") {
    throw new Error(`The snapshot of "${name}" failed`);
  }
  const { dataHandles } = await writeState(
    context,
    name,
    await readStopped(context, name, waitMs),
  );
  return { dataHandles: [handle, ...dataHandles] };
}
