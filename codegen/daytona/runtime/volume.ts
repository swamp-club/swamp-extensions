// Volumes, which outlive the sandboxes that mount them. Source for the
// generated `_lib/volume.ts`.

import {
  call,
  DaytonaError,
  type MethodContext,
  type MethodResult,
  newName,
} from "./daytona.ts";
import {
  deleteOne,
  findOne,
  getOne,
  type Kind,
  makeOnce,
  storeAll,
  storeOne,
  syncOne,
  targetOf,
} from "./records.ts";

const VOLUME: Kind = {
  what: "volume",
  path: "/volumes",
  items: "volumes",
  names: /^[A-Za-z0-9_-]{1,128}$/,
  rule: "at most 128 letters, digits, hyphens and underscores",
};

export async function createVolume(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = newName(targetOf(VOLUME, context, {}), "name", "volume");
  if (await findOne(VOLUME, g, name)) {
    throw new Error(`Volume "${name}" already exists`);
  }
  const settings = Object.fromEntries(
    fields.filter((field) => g[field] !== undefined)
      .map((field) => [field, g[field]]),
  );
  const live = await makeOnce(
    () =>
      call(g, {
        method: "POST",
        path: VOLUME.path,
        body: { ...settings, name },
        noRepeat: true,
      }).catch((error) => {
        if (
          error instanceof DaytonaError &&
          error.code === "FEATURE_NOT_ENABLED" && g.type !== "bucket"
        ) {
          throw new Error(
            `${error.message}. Set type to bucket for a volume that every ` +
              "organization can have",
          );
        }
        throw error;
      }),
    () => findOne(VOLUME, g, name),
  );
  return await storeOne(VOLUME, context, live);
}

export const getVolume = (context: MethodContext, args: { name?: string }) =>
  getOne(VOLUME, context, args);

export const syncVolume = (context: MethodContext) => syncOne(VOLUME, context);

export const listAndStoreVolumes = (context: MethodContext) =>
  storeAll(VOLUME, context);

export async function deleteVolume(
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
): Promise<MethodResult> {
  try {
    return await deleteOne(VOLUME, context, args, args.waitSeconds * 1000, [
      "CONFLICT",
    ]);
  } catch (error) {
    if (error instanceof DaytonaError && error.code === "BUCKET_NOT_EMPTY") {
      throw new Error(
        `${error.message}. Delete its files first, in a sandbox that mounts it`,
      );
    }
    throw error;
  }
}
