// Snapshots of sandboxes. Source for the generated `_lib/snapshot.ts`.

import {
  call,
  checkName,
  type DaytonaArgs,
  DaytonaError,
  type Doc,
  find,
  GONE,
  isMissing,
  type MethodContext,
  type MethodResult,
  read,
  searchAll,
  sleep,
  timing,
} from "./daytona.ts";

const snapshotPath = (id: string) => `/snapshots/${encodeURIComponent(id)}`;

const target = (context: MethodContext, args: { name?: string }) =>
  checkName(args.name ?? context.globalArgs.name, "name", "snapshot");

/** Reads a snapshot by its name or ID, or null when it does not exist. */
export const findSnapshot = (
  g: DaytonaArgs,
  name: string,
): Promise<Doc | null> => read(g, snapshotPath(name));

/** Waits until a snapshot can be used. */
export async function readySnapshot(
  g: DaytonaArgs,
  id: string,
  giveUpAt: number,
): Promise<Doc> {
  while (true) {
    const doc = await findSnapshot(g, id);
    if (!doc) throw new Error(`Snapshot "${id}" not found`);
    if (doc.status === "ready") return doc;
    if (doc.status === "failed") {
      throw new Error(
        `Snapshot "${doc.name}" failed: ${doc.error ?? "no details"}`,
      );
    }
    if (Date.now() > giveUpAt) {
      throw new Error(
        `Snapshot "${doc.name}" is still ${doc.status}; it can be used once ` +
          "it is ready",
      );
    }
    await sleep(timing.pollMs);
  }
}

/** The name of a snapshot in swamp, or its ID when the name will not do. */
const recordOf = (doc: Doc) =>
  /^[A-Za-z0-9_-]{1,128}$/.test(String(doc.name))
    ? String(doc.name)
    : String(doc.id);

async function store(context: MethodContext, doc: Doc): Promise<MethodResult> {
  return {
    dataHandles: [await context.writeResource("state", recordOf(doc), doc)],
  };
}

async function writeGone(
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  const record = live ? recordOf(live) : name;
  const handle = await context.writeResource("state", record, {
    ...live,
    name: live?.name ?? name,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

export async function getSnapshot(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = target(context, args);
  const live = await findSnapshot(context.globalArgs, name);
  if (!live) throw new Error(`Snapshot "${name}" not found`);
  return await store(context, live);
}

/** Like get, but records a missing snapshot instead of failing. */
export async function syncSnapshot(
  context: MethodContext,
): Promise<MethodResult> {
  const name = target(context, {});
  const live = await findSnapshot(context.globalArgs, name);
  return live
    ? await store(context, live)
    : await writeGone(context, name, null);
}

export async function listAndStoreSnapshots(
  context: MethodContext,
  args: { sandbox?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  let sandboxId: string | undefined;
  if (args.sandbox !== undefined) {
    const name = checkName(args.sandbox, "sandbox");
    const doc = await find(
      { ...context, globalArgs: g, readResource: undefined },
      name,
    );
    if (!doc) throw new Error(`Sandbox "${name}" not found`);
    sandboxId = String(doc.id);
  }
  const dataHandles: unknown[] = [];
  for (const live of await searchAll(g, "/snapshots/search", "snapshots", {})) {
    if (sandboxId !== undefined && live.sandbox_id !== sandboxId) continue;
    dataHandles.push(...(await store(context, live)).dataHandles);
  }
  return { dataHandles };
}

export async function deleteSnapshot(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await findSnapshot(g, name);
  if (live) {
    const giveUpAt = Date.now() + timing.busyMs;
    while (true) {
      try {
        await call(g, {
          method: "DELETE",
          path: snapshotPath(String(live.id)),
        });
        break;
      } catch (error) {
        if (isMissing(error)) break;
        // Sandboxes that were made from it are still being deleted.
        const busy = error instanceof DaytonaError &&
          error.code === "SANDBOX_TRANSITION_IN_PROGRESS";
        if (!busy || Date.now() >= giveUpAt) throw error;
        await sleep(timing.pollMs);
      }
    }
  }
  return await writeGone(context, name, live);
}
