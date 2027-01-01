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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

import {
  asRecord,
  call,
  type Doc,
  E2bError,
  find,
  FORK_KEY,
  GONE,
  isMissing,
  listAll,
  lookUp,
  type MethodContext,
  type MethodResult,
  NAME_KEY,
  nameOf,
  notFound,
  ownSettings,
  readById,
  recordName,
  refuseOldInputs,
  running,
  sandboxName,
  sandboxPath,
  sleep,
  target,
  timing,
} from "./e2b.ts";
import { findSnapshot, listSnapshots, removeSnapshot } from "./snapshot.ts";

/** Copies the named fields that are set. */
function pick(source: Doc, fields: string[]): Doc {
  return Object.fromEntries(
    fields.filter((field) => source[field] !== undefined)
      .map((field) => [field, source[field]]),
  );
}

/** Every text inside a value. */
function texts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(texts);
  return Object.values(asRecord(value) ?? {}).flatMap(texts);
}

/** Every value among the settings that must not reach an error message. */
export function secretValues(settings: Doc): string[] {
  const network = asRecord(settings.network) ?? settings;
  const { username, password } = asRecord(network.egressProxy) ?? {};
  return [
    ...texts(settings.envVars),
    ...texts(settings.mcp),
    ...texts([username, password]),
    ...texts(
      Object.values(asRecord(network.rules) ?? {}).flat()
        .map((rule) => asRecord(asRecord(rule)?.transform)?.headers),
    ),
  ];
}

/** The first two let their reader into a sandbox; the last means nothing. */
const NOT_STORED = ["envdAccessToken", "trafficAccessToken", "clientID"];

/** Drops the secrets that E2B returns with a sandbox's network settings. */
function safeNetwork(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(safeNetwork);
  const doc = asRecord(value);
  if (!doc) return value;
  return Object.fromEntries(
    Object.entries(doc)
      .filter(([key]) =>
        !["headers", "username", "password"].includes(key.toLowerCase())
      )
      .map(([key, item]) => [key, safeNetwork(item)]),
  );
}

/** What is stored of a sandbox. */
function stateOf(doc: Doc): Doc {
  const state: Doc = { ...doc, name: nameOf(doc) };
  for (const field of [...NOT_STORED, "envVars", "mcp"]) delete state[field];
  if (state.network) state.network = safeNetwork(state.network);
  return state;
}

async function writeState(
  context: MethodContext,
  doc: Doc,
  record = nameOf(doc),
): Promise<MethodResult> {
  return {
    dataHandles: [await context.writeResource("state", record, stateOf(doc))],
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
  const record = live ? nameOf(live) : name;
  const handle = await context.writeResource("state", record, {
    ...(live ? stateOf(live) : {}),
    name: record,
    existed: live !== null,
    state: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

async function refreshed(
  context: MethodContext,
  name: string,
  doc: Doc,
): Promise<MethodResult> {
  const now = await readById(context.globalArgs, String(doc.sandboxID));
  if (!now) throw notFound(name);
  return await writeState(context, now);
}

/** Creates a sandbox under a name that no other has. */
async function provision(
  context: MethodContext,
  name: string,
  settings: Doc,
  metadata: Doc = {},
): Promise<MethodResult> {
  const g = context.globalArgs;
  const own = asRecord(settings.metadata) ?? {};
  for (const key of [NAME_KEY, FORK_KEY]) {
    if (key in own) {
      throw new Error(`The metadata key "${key}" is set by this model`);
    }
  }
  let doc: Doc;
  try {
    doc = await call(g, {
      method: "POST",
      path: "/v2/sandboxes",
      body: {
        ...settings,
        metadata: { ...own, ...metadata, [NAME_KEY]: name },
      },
      once: true,
      secrets: secretValues(settings),
    });
  } catch (error) {
    if (!(error instanceof E2bError) || !error.outcomeUnknown) throw error;
    // The name was free before, so a sandbox that has it now is this one.
    const found = await lookUp(g, name).catch(() => null);
    if (!found) throw error;
    context.logger.warning(
      "The answer to creating {name} was lost, but the sandbox is there",
      { name },
    );
    doc = found;
  }
  // The answer to a create is short; the sandbox itself says more.
  const full = await readById(g, String(doc.sandboxID)).catch(() => null);
  return await writeState(context, full ?? doc, name);
}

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

export async function createSandbox(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const name = sandboxName(context.globalArgs.name);
  await refuseTaken(context, name);
  return await provision(context, name, pick(context.globalArgs, fields));
}

/** Settings that say how long a sandbox lives, whatever it is for. */
const LIFETIME = [
  "timeout",
  "autoPause",
  "autoPauseMemory",
  "autoResume",
  "pausedRetentionSeconds",
];

const isHidden = (value: unknown) =>
  String(value).includes("${e2b.secrets.v2.");

/** The headers of a rule that E2B returns, in a form to compare. */
const shownIn = (headers: Doc) =>
  JSON.stringify(
    Object.entries(headers).filter(([, value]) => !isHidden(value))
      .map(([name, value]) => [name.toLowerCase(), String(value).trim()])
      .sort(),
  );

/**
 * E2B leaves out a header that has a randomized placeholder. This puts those
 * of the definition back into the rules that are in force. A rule that is not
 * in the definition could have had such a header too, so it is `unsure`.
 */
function withHidden(
  live: unknown,
  own: unknown,
): { rules: Doc; unsure: boolean } {
  let unsure = false;
  const rules = Object.fromEntries(
    Object.entries(asRecord(live) ?? {}).map(([domain, list]) => {
      const known = asRecord(own)?.[domain];
      const candidates = (Array.isArray(known) ? known : []).map((rule) =>
        asRecord(asRecord(asRecord(rule)?.transform)?.headers) ?? {}
      );
      const filled = (Array.isArray(list) ? list : []).map((rule) => {
        const transform = asRecord(asRecord(rule)?.transform);
        if (!transform) return rule;
        const shown = shownIn(asRecord(transform.headers) ?? {});
        const at = candidates.findIndex((one) => shownIn(one) === shown);
        if (at < 0) {
          unsure = true;
          return rule;
        }
        // Each rule of the definition stands for one that is in force.
        const [headers] = candidates.splice(at, 1);
        return { ...rule, transform: { ...transform, headers } };
      });
      return [domain, filled];
    }),
  );
  return { rules, unsure };
}

/**
 * Starts a copy of a sandbox under a name of its own. E2B's own fork call
 * cannot be used: it gives the copy the name of the original, and deletes it
 * when its time is up.
 */
export async function forkSandbox(
  context: MethodContext,
  args: {
    name?: string;
    newName: string;
    memory: boolean;
    waitSeconds: number;
  },
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const copy = sandboxName(args.newName, "newName");
  await refuseTaken(context, copy);
  const { doc } = await running(context, name, args.waitSeconds * 1000);
  const own = ownSettings(context, name);
  // The rest of the definition describes its own sandbox and no other.
  const settings = own === g ? pick(g, fields) : pick(g, LIFETIME);
  // Fixed by the snapshot.
  for (const field of ["cpuCount", "memoryMB"]) delete settings[field];
  // A snapshot does not hold volumes: programs in the copy would fail to read
  // them. They are set for good when a sandbox is created.
  const mounts = Array.isArray(doc.volumeMounts) ? doc.volumeMounts : [];
  settings.volumeMounts = mounts.length ? mounts : undefined;
  // Nor does it hold the network rules. Without them the copy could
  // reach what the original cannot.
  const network = { ...asRecord(doc.network) };
  const proxy = asRecord(network.egressProxy);
  if (proxy) {
    network.egressProxy = asRecord(own.network)?.egressProxy ?? proxy;
    const { username, password } = asRecord(network.egressProxy)!;
    if (username && !password) {
      throw new Error(
        `Sandbox "${name}" uses a proxy whose password E2B does not return; ` +
          "fork it with the definition that created it",
      );
    }
  }
  if (network.rules) {
    const { rules, unsure } = withHidden(
      network.rules,
      asRecord(own.network)?.rules,
    );
    network.rules = rules;
    if (unsure) {
      context.logger.warning(
        "The copy {name} may lack a network header: E2B does not return one " +
          "with a randomized placeholder. If the sandbox has any, fork it " +
          "with a definition that holds its current rules",
        { name: copy },
      );
    }
  }
  settings.network = network;
  settings.allow_internet_access = doc.allowInternetAccess ?? undefined;

  const snapshot = await call(g, {
    method: "POST",
    path: sandboxPath(doc, "/snapshots"),
    body: { memory: args.memory },
    once: true,
  });
  const id = String(snapshot.snapshotID);
  try {
    return await provision(
      context,
      copy,
      { ...settings, templateID: id },
      { [FORK_KEY]: id },
    );
  } catch (error) {
    await removeSnapshot(g, id).catch(() =>
      context.logger.warning("Could not delete the snapshot {id} of the fork", {
        id,
      })
    );
    throw error;
  }
}

export async function getSandbox(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await find(context, name);
  if (!doc) throw notFound(name);
  return await writeState(context, doc);
}

/** Like get, but records a missing sandbox instead of failing. */
export async function syncSandbox(
  context: MethodContext,
): Promise<MethodResult> {
  const name = sandboxName(context.globalArgs.name);
  const doc = await find(context, name);
  return doc
    ? await writeState(context, doc)
    : await writeGone(context, name, null);
}

export async function listAndStoreSandboxes(
  context: MethodContext,
  args: { state?: string; withMetadata?: Record<string, string> },
): Promise<MethodResult> {
  refuseOldInputs(context, args, { metadata: "withMetadata" });
  const sandboxes = await listAll(context.globalArgs, "/v2/sandboxes", {
    state: args.state ?? "running,paused",
    metadata: args.withMetadata &&
      new URLSearchParams(args.withMetadata).toString(),
  });
  const seen = new Set<string>();
  const dataHandles: unknown[] = [];
  for (const doc of sandboxes) {
    let record = nameOf(doc);
    if (seen.has(record)) {
      context.logger.warning(
        "Another sandbox is also named {name}; stored it under its ID {id}",
        { name: record, id: String(doc.sandboxID) },
      );
      record = String(doc.sandboxID);
    }
    seen.add(record);
    dataHandles.push(
      ...(await writeState(context, doc, record)).dataHandles,
    );
  }
  return { dataHandles };
}

export async function deleteSandbox(
  context: MethodContext,
  args: { name?: string; deleteSnapshots?: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await find(context, name);
  if (!live) return await writeGone(context, name, null);

  const id = String(live.sandboxID);
  const snapshots = args.deleteSnapshots
    ? (await listSnapshots(g, { sandboxID: id }))
      .map(({ snapshotID }) => String(snapshotID))
    : [];
  const forkedFrom = asRecord(live.metadata)?.[FORK_KEY];
  // Anybody can write metadata, and the call that deletes a snapshot deletes
  // templates as well. So E2B must also say that this sandbox was made from it.
  if (
    typeof forkedFrom === "string" && !snapshots.includes(forkedFrom) &&
    forkedFrom.split(":")[0] === live.templateID &&
    await findSnapshot(g, forkedFrom)
  ) {
    snapshots.push(forkedFrom);
  }
  try {
    await call(g, { method: "DELETE", path: sandboxPath(live) });
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  const result = await writeGone(context, name, live);
  const failed: string[] = [];
  for (const snapshot of snapshots) {
    try {
      await removeSnapshot(g, snapshot);
    } catch (error) {
      if (snapshot === forkedFrom && !args.deleteSnapshots) {
        // It may have become the start of other sandboxes since.
        context.logger.warning("Kept the snapshot of the fork: {reason}", {
          reason: error instanceof Error ? error.message : String(error),
        });
      } else failed.push(error instanceof Error ? error.message : `${error}`);
    }
  }
  if (failed.length) {
    throw new Error(
      `Deleted sandbox "${name}", but not all its snapshots: ` +
        failed.join("; "),
    );
  }
  return result;
}

/** Saves a sandbox and stops it, until the wait is over or it is paused. */
export async function pauseSandbox(
  context: MethodContext,
  args: { name?: string; memory: boolean; waitSeconds: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  let doc = await find(context, name);
  while (true) {
    if (!doc) throw notFound(name);
    // The mode is there once the pause has finished.
    if (doc.state === "paused" && doc.pauseMode) {
      return await writeState(context, doc);
    }
    if (doc.state === "running") {
      try {
        await call(g, {
          method: "POST",
          path: sandboxPath(doc, "/pause"),
          body: { memory: args.memory },
        });
      } catch (error) {
        // 409: it is being paused already, or busy with something else.
        if (!(error instanceof E2bError) || error.status !== 409) throw error;
        if (Date.now() + timing.pollMs > giveUpAt) throw error;
        await sleep(timing.pollMs);
      }
    } else if (Date.now() + timing.pollMs > giveUpAt) {
      await writeState(context, doc);
      throw new Error(
        `Sandbox "${name}" is still pausing after ${args.waitSeconds} ` +
          "seconds; run sync later to check on it",
      );
    } else await sleep(timing.pollMs);
    doc = await readById(g, String(doc.sandboxID));
  }
}

export async function resumeSandbox(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  const { doc } = await running(
    context,
    target(context, args),
    args.waitSeconds * 1000,
  );
  return await writeState(context, doc);
}

async function findRunning(
  context: MethodContext,
  name: string,
): Promise<Doc> {
  const doc = await find(context, name);
  if (!doc) throw notFound(name);
  // E2B answers for a paused one as if it did not exist.
  if (doc.state !== "running") {
    throw new Error(`Sandbox "${name}" is not running; run resume first`);
  }
  return doc;
}

/** Sets how long a sandbox runs for, counted from now. */
export async function setTimeoutOf(
  context: MethodContext,
  args: { name?: string; timeout: number },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const doc = await findRunning(context, name);
  await call(g, {
    method: "POST",
    path: sandboxPath(doc, "/timeout"),
    body: { timeout: args.timeout },
  });
  const now = await readById(g, String(doc.sandboxID));
  if (!now) throw notFound(name);
  const missing = Date.now() + args.timeout * 1000 -
    Date.parse(String(now.endAt));
  if (missing > 30_000) {
    context.logger.warning(
      "E2B gives {name} less time than asked: it runs until {endAt}, the " +
        "longest that the plan allows",
      { name, endAt: String(now.endAt) },
    );
  }
  return await writeState(context, now);
}

/** Sets how long E2B keeps a sandbox that is paused and not used. */
export async function setRetention(
  context: MethodContext,
  args: { name?: string; pausedRetentionSeconds: number | null },
): Promise<MethodResult> {
  const name = target(context, args);
  const doc = await find(context, name);
  if (!doc) throw notFound(name);
  await call(context.globalArgs, {
    method: "PUT",
    path: sandboxPath(doc, "/paused-retention"),
    body: { pausedRetentionSeconds: args.pausedRetentionSeconds },
  });
  return await refreshed(context, name, doc);
}

/** Replaces the network rules of a running sandbox with the definition's. */
export async function updateNetwork(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = sandboxName(g.name);
  if (g.network === undefined && g.allow_internet_access === undefined) {
    throw new Error(
      "Set network or allow_internet_access in the global arguments. To " +
        "remove every rule, set network to {}",
    );
  }
  const settings = pick({
    ...asRecord(g.network),
    allow_internet_access: g.allow_internet_access,
  }, fields);
  const doc = await findRunning(context, name);
  await call(g, {
    method: "PUT",
    path: sandboxPath(doc, "/network"),
    body: settings,
    secrets: secretValues(settings),
  });
  return await refreshed(context, name, doc);
}

/** Saves a sandbox as a snapshot. The sandbox goes on running. */
export async function snapshotSandbox(
  context: MethodContext,
  args: {
    name?: string;
    snapshotName?: string;
    memory: boolean;
    waitSeconds: number;
  },
): Promise<MethodResult> {
  const name = target(context, args);
  const { doc } = await running(context, name, args.waitSeconds * 1000);
  const snapshot = await call(context.globalArgs, {
    method: "POST",
    path: sandboxPath(doc, "/snapshots"),
    body: {
      ...pick({ name: args.snapshotName }, ["name"]),
      memory: args.memory,
    },
    once: true,
  });
  const handle = await context.writeResource(
    "snapshot",
    recordName(name, "snapshot"),
    { ...snapshot, sandbox: name, sandboxID: doc.sandboxID },
  );
  return { dataHandles: [handle] };
}
