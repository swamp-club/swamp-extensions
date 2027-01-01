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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type ExeDevArgs,
  type FlagArg,
  flagWords,
  GONE,
  type MethodContext,
  type MethodResult,
  run,
  runSettled,
} from "./exe_dev.ts";

type Key = Record<string, unknown>;
export type KeyKind = "ssh" | "api";

const KIND_TEXT = { ssh: "SSH key", api: "API key" };

function keyName(value: unknown, what = "name"): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(
      `No key named: set the ${what} global argument, or pass ${what}`,
    );
  }
  // The server turns other characters into dashes, and the key would then not
  // be found under the name that was asked for.
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9_-]*[A-Za-z0-9])?$/.test(value)) {
    throw new Error(
      `Invalid key name "${value}": use letters, digits, dashes and underscores`,
    );
  }
  return value;
}

const target = (context: MethodContext, args: { name?: string }) =>
  keyName(args.name ?? context.globalArgs.name);

async function listAll(g: ExeDevArgs): Promise<Key[]> {
  const { ssh_keys } = await run(g, { path: "ssh-key list" });
  if (!Array.isArray(ssh_keys)) {
    throw new Error("exe.dev ssh-key list returned no list of keys");
  }
  return ssh_keys as Key[];
}

const kindOf = (key: Key): KeyKind => key.api_key_source ? "api" : "ssh";

/**
 * The key of that kind and name, or null. exe.dev lets two keys share a name,
 * so more than one is an error rather than a guess.
 */
async function find(
  g: ExeDevArgs,
  kind: KeyKind,
  name: string,
): Promise<Key | null> {
  const found = (await listAll(g))
    .filter((key) => key.name === name && kindOf(key) === kind);
  if (found.length > 1) {
    throw new Error(
      `${found.length} keys are named "${name}"; rename or remove one at ` +
        "https://exe.dev first",
    );
  }
  return found[0] ?? null;
}

async function need(g: ExeDevArgs, kind: KeyKind, name: string): Promise<Key> {
  const key = await find(g, kind, name);
  if (!key) throw new Error(`${KIND_TEXT[kind]} "${name}" not found`);
  return key;
}

async function store(
  context: MethodContext,
  name: string,
  key: Key,
  options?: typeof GONE,
): Promise<MethodResult> {
  const handle = await context.writeResource("state", name, {
    status: "active",
    ...key,
  }, options);
  return { dataHandles: [handle] };
}

/** Refuses a name that any key has, of either kind. */
async function requireFree(g: ExeDevArgs, name: string): Promise<void> {
  if ((await listAll(g)).some((key) => key.name === name)) {
    throw new Error(
      `A key named "${name}" already exists; run sync to track it, or pick ` +
        "another name",
    );
  }
}

/** Checks a public key and drops its comment, which exe.dev uses as the name. */
export function publicKeyBody(value: unknown): string {
  const text = String(value ?? "").trim();
  // Never quote the text: it may be a private key pasted by mistake.
  if (/PRIVATE KEY/.test(text)) {
    throw new Error("publicKey holds a private key; use the .pub file");
  }
  const match = text.match(
    /^((?:sk-)?(?:ssh|ecdsa)-[a-z0-9@.-]+) ([A-Za-z0-9+/]+=*)(?: [^\r\n]*)?$/,
  );
  if (!match) {
    throw new Error(
      "publicKey must be one line such as: ssh-ed25519 AAAA... comment",
    );
  }
  return `${match[1]} ${match[2]}`;
}

export async function addSshKey(
  context: MethodContext,
  table: FlagArg[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = keyName(g.name);
  const body = publicKeyBody(g.publicKey);
  await requireFree(g, name);
  const { response } = await runSettled(
    g,
    {
      path: "ssh-key add",
      flags: flagWords(g, table),
      args: [`${body} ${name}`],
    },
    () => find(g, "ssh", name),
  );
  // Only this response tells what the key may do; the list leaves it out.
  const permissions = response?.permissions;
  return await store(context, name, {
    ...await need(g, "ssh", name),
    ...(permissions ? { permissions } : {}),
  });
}

/** Creates an API key. Its token goes to the `key` record, kept in a vault. */
export async function generateApiKey(
  context: MethodContext,
  table: FlagArg[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = keyName(g.name);
  await requireFree(g, name);
  const { response } = await runSettled(
    g,
    {
      path: "ssh-key generate-api-key",
      flags: [`--label=${name}`, ...flagWords(g, table)],
    },
    () => find(g, "api", name),
  );
  if (typeof response?.token !== "string") {
    throw new Error(
      `API key "${name}" was created, but its token did not arrive and ` +
        "exe.dev shows it only once. Run delete, then create again",
    );
  }
  // Stored before anything else can fail: the token cannot be read again.
  const secret = await context.writeResource("key", `${name}.key`, {
    name,
    ...response,
  });
  const state = await store(context, name, await need(g, "api", name));
  return { dataHandles: [secret, ...state.dataHandles] };
}

export async function getKey(
  context: MethodContext,
  args: { name?: string },
  kind: KeyKind,
): Promise<MethodResult> {
  const name = target(context, args);
  return await store(
    context,
    name,
    await need(context.globalArgs, kind, name),
  );
}

const goneRecord = (name: string, live: Key | null): Key => ({
  ...live,
  name,
  status: live ? "deleted" : "not_found",
  deletedAt: new Date().toISOString(),
});

/** The record `list` uses for a second key of the same name. */
const twinRecord = (name: string, key: Key) =>
  `${name}.${String(key.fingerprint).replace(/[^A-Za-z0-9]/g, "")}`;

/** Marks every record of a key that is gone. */
async function storeGone(
  context: MethodContext,
  kind: KeyKind,
  name: string,
  live: Key | null,
): Promise<MethodResult> {
  const { dataHandles } = await store(
    context,
    name,
    goneRecord(name, live),
    GONE,
  );
  try {
    const twin = live && twinRecord(name, live);
    if (twin && await context.readResource(twin)) {
      const stored = await store(context, twin, goneRecord(name, live), GONE);
      dataHandles.push(...stored.dataHandles);
    }
    if (kind === "api" && await tokenIsDead(context, name)) {
      dataHandles.push(
        await context.writeResource("key", `${name}.key`, {
          name,
          status: "deleted",
        }, GONE),
      );
    }
  } catch (error) {
    // The key is gone already, so this must not report a failed delete.
    context.logger.warning(
      "{name} is gone, but not all of its records could be marked as " +
        "deleted; run delete again to finish: {error}",
      { name, error: error instanceof Error ? error.message : String(error) },
    );
  }
  return { dataHandles };
}

/**
 * Whether a token is stored under the name and no key has it any more. After
 * a rename it still works, for a key of another name. exe.dev shows a token
 * once, so one that cannot be matched to a key counts as alive.
 */
async function tokenIsDead(
  context: MethodContext,
  name: string,
): Promise<boolean> {
  const stored = await context.readResource(`${name}.key`);
  if (typeof stored?.fingerprint !== "string") return false;
  return !(await listAll(context.globalArgs))
    .some((key) => key.fingerprint === stored.fingerprint);
}

/** Like get, but records a missing key instead of failing. */
export async function syncKey(
  context: MethodContext,
  kind: KeyKind,
): Promise<MethodResult> {
  const name = keyName(context.globalArgs.name);
  const live = await find(context.globalArgs, kind, name);
  return live
    ? await store(context, name, live)
    : await storeGone(context, kind, name, null);
}

/** Stores every key of the kind. */
export async function listKeys(
  context: MethodContext,
  kind: KeyKind,
): Promise<MethodResult> {
  const keys = (await listAll(context.globalArgs))
    .filter((key) => kindOf(key) === kind);
  const dataHandles: unknown[] = [];
  const seen = new Set<string>();
  for (const key of keys) {
    const name = String(key.name);
    // Two keys can share a name; the fingerprint tells the second one apart.
    const record = seen.has(name) ? twinRecord(name, key) : name;
    seen.add(name);
    dataHandles.push(...(await store(context, record, key)).dataHandles);
  }
  return { dataHandles };
}

export async function renameKey(
  context: MethodContext,
  args: { name?: string; newName: string },
  kind: KeyKind,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const newName = keyName(args.newName, "newName");
  const key = await need(g, kind, name);
  if (newName === name) return await store(context, name, key);
  await requireFree(g, newName);
  await runSettled(
    g,
    // By fingerprint, as in deleteKey.
    { path: "ssh-key rename", args: [String(key.fingerprint), newName] },
    () => find(g, kind, newName),
  );
  const renamed = await store(context, newName, await need(g, kind, newName));
  const old = await store(context, name, {
    name,
    status: "renamed",
    renamedTo: newName,
  });
  if (g.name === name) {
    context.logger.warning(
      "Set the name global argument to {newName}: it still says {name}",
      { name, newName },
    );
  }
  return { dataHandles: [...renamed.dataHandles, ...old.dataHandles] };
}

export async function deleteKey(
  context: MethodContext,
  args: { name?: string },
  kind: KeyKind,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await find(g, kind, name);
  if (live?.current) {
    throw new Error(
      `"${name}" is the key this model signs in with; delete it using another`,
    );
  }
  if (live) {
    // By fingerprint, which names one key even when a name does not.
    const fingerprint = String(live.fingerprint);
    await runSettled(
      g,
      { path: "ssh-key remove", args: [fingerprint] },
      async () =>
        (await listAll(g)).some((key) => key.fingerprint === fingerprint)
          ? null
          : true,
    );
  }
  return await storeGone(context, kind, name, live);
}
