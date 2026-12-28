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

import { packContext } from "./archive.ts";
import {
  call,
  DaytonaError,
  type MethodContext,
  type MethodResult,
  timing,
} from "./daytona.ts";
import {
  deleteOne,
  findOne,
  getOne,
  type Kind,
  pathFor,
  readyOne,
  requireOne,
  storeAll,
  storeOne,
  syncOne,
  targetOf,
} from "./records.ts";

export const IMAGE: Kind = {
  what: "image",
  path: "/images",
  items: "images",
  names: /^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/,
  rule: "at most 128 letters, digits, dots, hyphens and underscores, without " +
    "a tag, and not a dot first",
};

/** Imports or builds the image, and waits until sandboxes can use it. */
export async function createImage(
  context: MethodContext,
  args: { waitSeconds: number },
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = targetOf(IMAGE, context, {});
  const given = [g.source, g.context ?? g.dockerfile]
    .filter((one) => one !== undefined);
  if (given.length !== 1) {
    throw new Error("Set either source, or dockerfile or context or both");
  }
  const giveUpAt = Date.now() + args.waitSeconds * 1000;
  const settings = Object.fromEntries(
    fields.filter((field) => g[field] !== undefined)
      .map((field) => [field, g[field]]),
  );
  const packed = typeof g.context === "string"
    ? await packContext(g.context, (g.exclude ?? []) as string[])
    : undefined;
  // Daytona recognises the same image under the same name, so that a repeat
  // changes nothing, and tries again when it had failed.
  const ask = () =>
    call(g, {
      method: "POST",
      path: IMAGE.path,
      ...(packed
        ? {
          file: packed,
          form: { ...settings, name },
          timeoutMs: timing.copyTimeoutMs,
        }
        : { body: { ...settings, name } }),
    });
  const made = await ask().catch(async (error) => {
    if (
      !(error instanceof DaytonaError) || error.code !== "IMAGE_NAME_TAKEN"
    ) throw error;
    const taken = await findOne(IMAGE, g, name);
    if (taken && taken.status !== "failed") {
      throw new Error(
        `Image "${name}" already exists and was made from something else. An ` +
          "image cannot be changed: delete it first, or pick another name",
      );
    }
    // A build that failed keeps the name, though nothing can use it.
    if (taken) {
      await call(g, { method: "DELETE", path: pathFor(IMAGE, taken.id) });
    }
    return await ask();
  });
  const id = String(made.id);
  // Now, because Daytona goes on if swamp is stopped.
  await storeOne(IMAGE, context, await requireOne(IMAGE, g, id));
  try {
    return await storeOne(
      IMAGE,
      context,
      await readyOne(IMAGE, g, id, giveUpAt),
    );
  } catch (error) {
    // The whole log of the build is in the record.
    const doc = await findOne(IMAGE, g, id).catch(() => null);
    if (doc) await storeOne(IMAGE, context, doc);
    throw error;
  }
}

export const getImage = (context: MethodContext, args: { name?: string }) =>
  getOne(IMAGE, context, args);

export const syncImage = (context: MethodContext) => syncOne(IMAGE, context);

export const listAndStoreImages = (context: MethodContext) =>
  storeAll(IMAGE, context);

export async function deleteImage(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = targetOf(IMAGE, context, args);
  // It could be read, but a delete would only find nothing.
  if ((await findOne(IMAGE, context.globalArgs, name))?.platform) {
    throw new Error(`"${name}" is an image of Daytona's, not of your project`);
  }
  return await deleteOne(IMAGE, context, args);
}
