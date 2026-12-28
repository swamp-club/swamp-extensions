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
  call,
  type Doc,
  type MethodContext,
  type MethodResult,
} from "./daytona.ts";
import {
  deleteOne,
  findOne,
  getOne,
  type Kind,
  makeOnce,
  pathFor,
  requireOne,
  storeAll,
  storeOne,
  syncOne,
  targetOf,
} from "./records.ts";

const SECRET: Kind = {
  what: "secret",
  path: "/secrets",
  items: "secrets",
  names: /^[A-Za-z_][A-Za-z0-9_-]{0,127}$/,
  rule: "at most 128 letters, digits, hyphens and underscores, with a letter " +
    "or underscore first",
};

/** The definition's settings, and the values in them that nobody may see. */
function contentOf(g: Doc, fields: string[]): { body: Doc; secrets: string[] } {
  if (g.value !== undefined && g.aws !== undefined) {
    throw new Error("Set either value or aws, and not both");
  }
  const { access_key_id: _, ...pair } = asRecord(g.aws) ?? {};
  return {
    body: Object.fromEntries(
      fields.filter((field) => g[field] !== undefined)
        .map((field) => [field, g[field]]),
    ),
    secrets: [g.value, ...Object.values(pair)]
      .filter((one) => typeof one === "string"),
  };
}

export async function createSecret(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = targetOf(SECRET, context, {});
  const content = contentOf(g, fields);
  if (g.value === undefined && g.aws === undefined) {
    throw new Error("Set value to the secret's value, or aws to a key pair");
  }
  if (!Array.isArray(g.allowed_domains) || !g.allowed_domains.length) {
    throw new Error(
      "Set allowed_domains to the hosts that the secret may be sent to",
    );
  }
  if (await findOne(SECRET, g, name)) {
    throw new Error(
      `Secret "${name}" already exists. Run update to change it`,
    );
  }
  const live = await makeOnce(
    () =>
      call(g, {
        method: "PUT",
        path: pathFor(SECRET, name),
        ...content,
        // Without this, it would replace a secret made in the meantime.
        createOnly: true,
        noRepeat: true,
      }),
    () => findOne(SECRET, g, name),
  );
  return await storeOne(SECRET, context, live);
}

/** Changes what the definition sets, and leaves the rest as it is. */
export async function updateSecret(
  context: MethodContext,
  fields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = targetOf(SECRET, context, {});
  const content = contentOf(g, fields);
  if (!Object.keys(content.body).length) {
    throw new Error(`Set at least one of ${fields.join(", ")}`);
  }
  await requireOne(SECRET, g, name);
  const live = await call(g, {
    method: "PATCH",
    path: pathFor(SECRET, name),
    ...content,
  });
  return await storeOne(SECRET, context, live);
}

export const getSecret = (context: MethodContext, args: { name?: string }) =>
  getOne(SECRET, context, args);

export const syncSecret = (context: MethodContext) => syncOne(SECRET, context);

export const listAndStoreSecrets = (context: MethodContext) =>
  storeAll(SECRET, context);

export const deleteSecret = (
  context: MethodContext,
  args: { name?: string; waitSeconds: number },
) => deleteOne(SECRET, context, args, args.waitSeconds * 1000, ["CONFLICT"]);
