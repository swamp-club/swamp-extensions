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
  call,
  type Doc,
  type E2bArgs,
  GONE,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
} from "./e2b.ts";

const NAME = /^[A-Za-z0-9_-]{1,128}$/;

function secretName(context: MethodContext, args: { name?: string }): string {
  const name = args.name ?? context.globalArgs.name;
  if (typeof name !== "string" || !NAME.test(name)) {
    throw new Error(
      "Set name to the name of a secret: at most 128 letters, digits, " +
        "hyphens and underscores",
    );
  }
  return name;
}

const pathOf = (name: string) => `/secrets/${encodeURIComponent(name)}`;

async function findSecret(g: E2bArgs, name: string): Promise<Doc | null> {
  try {
    return await call(g, { method: "GET", path: pathOf(name) });
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

/** A randomized placeholder is a credential, so it is kept as one. */
function stateOf({ placeholder, ...doc }: Doc): Doc {
  if (typeof placeholder !== "string") return doc;
  return doc.randomizedPlaceholder === false
    ? { ...doc, placeholder }
    : { ...doc, randomPlaceholder: placeholder };
}

async function store(context: MethodContext, live: Doc): Promise<MethodResult> {
  return {
    dataHandles: [
      await context.writeResource("state", String(live.name), stateOf(live)),
    ],
  };
}

async function writeGone(
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  // E2B keeps names in lower case.
  const record = String(live?.name ?? name.toLowerCase());
  const { randomPlaceholder: _, ...known } = live ? stateOf(live) : {} as Doc;
  const handle = await context.writeResource("state", record, {
    ...known,
    name: record,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

function contentOf(g: Doc): { value: string; metadata: unknown } {
  if (typeof g.value !== "string" || g.value === "") {
    throw new Error("Set value to the secret's value");
  }
  return { value: g.value, metadata: g.metadata };
}

export async function createSecret(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = secretName(context, {});
  const content = contentOf(g);
  // E2B's own refusal does not say that the name is the reason.
  if (await findSecret(g, name)) {
    throw new Error(
      `Secret "${name}" already exists. Run update to give it a new value`,
    );
  }
  const live = await call(g, {
    method: "POST",
    path: "/secrets",
    body: { name, ...content, randomizedPlaceholder: g.randomizedPlaceholder },
    secrets: [content.value],
    once: true,
  });
  return await store(context, live);
}

/** Gives the secret the value, and the metadata if set, of the definition. */
export async function updateSecret(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = secretName(context, {});
  const content = contentOf(g);
  try {
    await call(g, {
      method: "POST",
      path: pathOf(name),
      body: content,
      secrets: [content.value],
    });
  } catch (error) {
    if (isMissing(error)) throw new Error(`Secret "${name}" not found`);
    throw error;
  }
  // The answer to an update leaves the placeholder out.
  return await getSecret(context, {});
}

export async function getSecret(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = secretName(context, args);
  const live = await findSecret(context.globalArgs, name);
  if (!live) throw new Error(`Secret "${name}" not found`);
  return await store(context, live);
}

/** Like get, but records a missing secret instead of failing. */
export async function syncSecret(
  context: MethodContext,
): Promise<MethodResult> {
  const name = secretName(context, {});
  const live = await findSecret(context.globalArgs, name);
  return live
    ? await store(context, live)
    : await writeGone(context, name, null);
}

export async function listAndStoreSecrets(
  context: MethodContext,
): Promise<MethodResult> {
  const dataHandles: unknown[] = [];
  for (const live of await listAll(context.globalArgs, "/secrets", {})) {
    dataHandles.push(...(await store(context, live)).dataHandles);
  }
  return { dataHandles };
}

export async function deleteSecret(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = secretName(context, args);
  const live = await findSecret(g, name);
  if (live) {
    try {
      await call(g, { method: "DELETE", path: pathOf(String(live.secretID)) });
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, name, live);
}
