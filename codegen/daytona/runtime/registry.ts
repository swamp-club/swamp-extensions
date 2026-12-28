// Logins for private image registries. Source for the generated
// `_lib/registry.ts`.

import { call, type MethodContext, type MethodResult } from "./daytona.ts";
import {
  deleteOne,
  getOne,
  type Kind,
  pathFor,
  storeAll,
  storeOne,
  syncOne,
  targetOf,
} from "./records.ts";

const REGISTRY: Kind = {
  what: "registry",
  path: "/registries",
  list: "/registries",
  items: "registries",
  key: "host",
  names: /^[A-Za-z0-9][A-Za-z0-9.-]{0,252}(:\d{1,5})?$/,
  rule: "its host only, such as ghcr.io",
};

/** Stores the login of the definition, in place of one that is there. */
export async function setRegistry(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const host = targetOf(REGISTRY, context, {});
  if (g.username === undefined) throw new Error("Set username");
  if (g.password === undefined && g.kind !== "ecr_role") {
    throw new Error("Set password");
  }
  const live = await call(g, {
    method: "PUT",
    path: pathFor(REGISTRY, host),
    body: Object.fromEntries(
      fields.filter((field) => g[field] !== undefined)
        .map((field) => [field, g[field]]),
    ),
    secrets: typeof g.password === "string" ? [g.password] : [],
  });
  return await storeOne(REGISTRY, context, live);
}

export const getRegistry = (context: MethodContext, args: { host?: string }) =>
  getOne(REGISTRY, context, args);

export const syncRegistry = (context: MethodContext) =>
  syncOne(REGISTRY, context);

export const listAndStoreRegistries = (context: MethodContext) =>
  storeAll(REGISTRY, context);

export const deleteRegistry = (
  context: MethodContext,
  args: { host?: string },
) => deleteOne(REGISTRY, context, args);
