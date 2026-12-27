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

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type Command,
  type ExeDevArgs,
  ExeDevError,
  type FlagArg,
  flagWords,
  GONE,
  maskUrls,
  type MethodContext,
  type MethodResult,
  quote,
  run,
  runSettled,
  secretValues,
} from "./exe_dev.ts";

type Integration = Record<string, unknown>;

function integrationName(value: unknown, what = "name"): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(
      `No integration named: set the ${what} global argument, or pass ${what}`,
    );
  }
  if (!/^[a-z0-9](?:[a-z0-9_-]*[a-z0-9])?$/.test(value)) {
    throw new Error(
      `Invalid integration name "${value}": use lowercase letters, digits, ` +
        `dashes and underscores`,
    );
  }
  return value;
}

const target = (context: MethodContext, args: { name?: string }) =>
  integrationName(args.name ?? context.globalArgs.name);

/** The integration, or null when there is none. Secrets arrive masked. */
async function find(
  g: ExeDevArgs,
  name: string,
): Promise<Integration | null> {
  try {
    return await run(g, { path: "integrations show", args: [name] });
  } catch (error) {
    if (
      error instanceof ExeDevError && error.status === 422 &&
      /integration .* not found/i.test(error.message)
    ) return null;
    throw error;
  }
}

async function need(g: ExeDevArgs, name: string): Promise<Integration> {
  const live = await find(g, name);
  if (!live) {
    throw new Error(
      `Integration "${name}" not found, or not visible to the token`,
    );
  }
  return live;
}

/**
 * exe.dev masks keys and passwords, but not a user name or a query in the
 * target, and either can be a token.
 */
function masked(value: unknown, key?: string): unknown {
  if (key === "comment") return value;
  if (typeof value === "string") {
    return key === "basicAuthUsername" && value ? "***" : maskUrls(value);
  }
  if (Array.isArray(value)) return value.map((item) => masked(item));
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, masked(v, k)]),
    );
  }
  return value;
}

async function store(
  context: MethodContext,
  name: string,
  integration: Integration,
  options?: typeof GONE,
): Promise<MethodResult> {
  const handle = await context.writeResource("state", name, {
    status: "active",
    ...masked(integration) as Integration,
  }, options);
  return { dataHandles: [handle] };
}

async function refresh(
  context: MethodContext,
  name: string,
): Promise<MethodResult> {
  return await store(context, name, await need(context.globalArgs, name));
}

/** Flags of the types whose options exe.dev's SDK does not list. */
function optionWords(g: Record<string, unknown>, reserved: string[]): string[] {
  const words: string[] = [];
  const seen = new Set<string>();
  for (const source of [g.options, g.secretOptions]) {
    for (const [flag, value] of Object.entries(source ?? {})) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(flag)) {
        throw new Error(
          `Invalid option "${flag}": use the flag's name without dashes in front`,
        );
      }
      if (reserved.includes(flag) || seen.has(flag)) {
        throw new Error(
          seen.has(flag)
            ? `Option "${flag}" is in both options and secretOptions`
            : `Option "${flag}" has its own argument or method; use that`,
        );
      }
      seen.add(flag);
      for (const item of [value].flat()) {
        if (typeof item === "boolean") {
          words.push(item ? `--${flag}` : `--${flag}=false`);
        } else words.push(`--${flag}=${quote(String(item))}`);
      }
    }
  }
  return words;
}

/** Values that must not reach an error message, in every form they take. */
function secrets(g: Record<string, unknown>, table: FlagArg[]): string[] {
  const values = secretValues(g, table);
  for (const value of Object.values(g.secretOptions ?? {})) {
    values.push(...[value].flat().map(String));
  }
  // The server may quote only the value of a `Name:value` header.
  for (const header of Array.isArray(g.headers) ? g.headers.map(String) : []) {
    values.push(header.slice(header.indexOf(":") + 1).trim());
  }
  values.push(...targetSecrets(String(g.target ?? "")));
  return values;
}

/** Parts of the target that can hold a credential, as written and decoded. */
function targetSecrets(target: string): string[] {
  const login = target.match(/^[a-z]+:\/\/(.*)@/is)?.[1] ?? "";
  const [, user, password = ""] = login.match(/^([^:]*):?(.*)$/s)!;
  const query = target.match(/\?([^#]*)/)?.[1] ?? "";
  // Short ones are ordinary words, and hiding those would garble the message.
  const long = [user, ...query.split("&").map((p) => p.replace(/^[^=]*=/, ""))]
    .filter((part) => part.length >= 8);
  return [login, password, query, ...long].flatMap((part) => {
    try {
      return [part, decodeURIComponent(part)];
    } catch {
      return [part]; // not URL-encoded
    }
  });
}

/** Splits `tag:web@2026-01-01T00:00:00Z` into the target and when it lapses. */
export function parseAttachment(
  text: string,
): { spec: string; until?: string } {
  const [, spec, until] = text.match(/^(.*?)(?:@(\d{4}-\d\d-\d\dT[^@]*))?$/s)!;
  return until ? { spec, until } : { spec };
}

const liveAttachments = (integration: Integration) =>
  (Array.isArray(integration.attachments) ? integration.attachments : [])
    .map((a) => parseAttachment(String(a)));

const wantedAttachments = (g: Record<string, unknown>) =>
  Array.isArray(g.attachments)
    ? [...new Set(g.attachments.map(String))]
    : undefined;

/** Creates the integration. The name must be free first. */
export async function createIntegration(
  context: MethodContext,
  table: FlagArg[],
  reserved: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = integrationName(g.name);
  if (!g.type) throw new Error("Set the type global argument");
  const command: Command = {
    path: "integrations add",
    args: [String(g.type)],
    flags: [
      `--name=${name}`,
      ...flagWords(g, table),
      ...optionWords(g, reserved),
      ...(wantedAttachments(g) ?? []).map((a) => `--attach=${quote(a)}`),
    ],
    secrets: secrets(g, table),
  };
  if (await find(g, name)) {
    throw new Error(
      `Integration "${name}" already exists; run sync to track it, or pick ` +
        "another name",
    );
  }
  await runSettled(g, command, () => find(g, name));
  return await refresh(context, name);
}

export async function getIntegration(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  return await refresh(context, target(context, args));
}

const goneRecord = (name: string, live: Integration | null): Integration => ({
  ...live,
  name,
  status: live ? "deleted" : "not_found",
  deletedAt: new Date().toISOString(),
});

/** Like get, but records a missing integration instead of failing. */
export async function syncIntegration(
  context: MethodContext,
): Promise<MethodResult> {
  const name = integrationName(context.globalArgs.name);
  const live = await find(context.globalArgs, name);
  return live
    ? await store(context, name, live)
    : await store(context, name, goneRecord(name, null), GONE);
}

export async function listIntegrations(
  context: MethodContext,
): Promise<MethodResult> {
  const { items } = await run(context.globalArgs, {
    path: "integrations list",
    expects: "list",
  });
  const dataHandles: unknown[] = [];
  for (const item of items as Integration[]) {
    // A team integration can share its name with a personal one, and the
    // other methods act on personal ones.
    if (item.isTeam) continue;
    const stored = await store(context, String(item.name), item);
    dataHandles.push(...stored.dataHandles);
  }
  return { dataHandles };
}

/**
 * Applies the settings and attachments that are set. Stored secrets cannot be
 * read back to compare, so settings are sent every time.
 */
export async function updateIntegration(
  context: MethodContext,
  table: FlagArg[],
  reserved: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = integrationName(g.name);
  const flags = [...flagWords(g, table), ...optionWords(g, reserved)];
  const live = await need(g, name);
  if (g.type !== undefined && g.type !== live.type) {
    throw new Error(
      `Integration "${name}" is of type ${live.type}, which cannot be changed ` +
        `to ${g.type}; delete it and create it again`,
    );
  }

  const wanted = wantedAttachments(g);
  const current = liveAttachments(live);
  // Taking access away comes first, so a failure part-way leaves less of it.
  if (wanted) {
    for (const { spec } of current) {
      if (!wanted.includes(spec)) await detach(g, name, spec);
    }
  }
  if (flags.length) {
    await run(g, {
      path: "integrations edit",
      args: [name],
      flags,
      secrets: secrets(g, table),
      expects: "any",
    });
  }
  for (const spec of wanted ?? []) {
    // Attaching again makes a time-limited attachment permanent.
    if (!current.some((a) => a.spec === spec && !a.until)) {
      await attach(g, name, spec);
    }
  }
  return await refresh(context, name);
}

async function attach(
  g: ExeDevArgs,
  name: string,
  spec: string,
  flags: string[] = [],
): Promise<void> {
  await run(g, {
    path: "integrations attach",
    args: [name, spec],
    flags,
    expects: "any",
  });
}

async function detach(
  g: ExeDevArgs,
  name: string,
  spec: string,
): Promise<void> {
  await run(g, {
    path: "integrations detach",
    args: [name, spec],
    expects: "any",
  });
}

export async function attachIntegration(
  context: MethodContext,
  args: { name?: string; to: string; duration?: string; until?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  if (args.duration && args.until) {
    throw new Error("Pass duration or until, not both");
  }
  const limited = !!(args.duration || args.until);
  const live = await need(g, name);
  const attached = liveAttachments(live).find((a) => a.spec === args.to);
  if (attached && !attached.until && !limited) {
    return await store(context, name, live);
  }
  await attach(
    g,
    name,
    args.to,
    flagWords(args, [
      { arg: "duration", flag: "for", kind: "string" },
      { arg: "until", flag: "until", kind: "string" },
    ]),
  );
  return await refresh(context, name);
}

export async function detachIntegration(
  context: MethodContext,
  args: { name?: string; from: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await need(g, name);
  if (!liveAttachments(live).some((a) => a.spec === args.from)) {
    return await store(context, name, live);
  }
  await detach(g, name, args.from);
  return await refresh(context, name);
}

export async function renameIntegration(
  context: MethodContext,
  args: { name?: string; newName: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const newName = integrationName(args.newName, "newName");
  if (newName === name) return await refresh(context, name);
  await need(g, name);
  if (await find(g, newName)) {
    throw new Error(`Integration "${newName}" already exists`);
  }
  await runSettled(
    g,
    { path: "integrations rename", args: [name, newName], expects: "any" },
    () => find(g, newName),
  );
  const renamed = await refresh(context, newName);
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

export async function deleteIntegration(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const live = await find(g, name);
  if (live) {
    await runSettled(
      g,
      { path: "integrations remove", args: [name], expects: "any" },
      async () => await find(g, name) ? null : true,
    );
  }
  return await store(context, name, goneRecord(name, live), GONE);
}
