// Copyright (C) 2026 System Initiative, Inc.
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

import { z } from "npm:zod@4.6.7";
import {
  keyIsFree,
  type MethodOutput,
  recordObject,
  safePart,
} from "../_lib/engine/tracker.ts";
import {
  BUILTIN,
  type BuiltinAdapter,
  builtinAdapter,
  BuiltinCommentSchema,
  BuiltinCounterSchema,
  BuiltinEntrySchema,
  COMMENT_SPEC,
  COUNTER_SPEC,
  DEFAULT_STATUSES,
  DEFAULT_TYPES,
  ENTRY_SPEC,
} from "../_lib/tracker/backends/builtin.ts";
import {
  type Peer,
  type PeerReader,
  peerReader,
  PeersSchema,
  RELATIONS_SPEC,
  relationsName,
  RelationsRecordSchema,
  relationStatuses,
} from "../_lib/tracker/backends/builtin_peers.ts";
import { TrackerError } from "../_lib/tracker/core/adapter.ts";
import {
  type CredentialSources,
  defaultSources,
} from "../_lib/tracker/core/stored_login.ts";
import {
  createArguments,
  deliveries,
  DeliveryInputs,
  deliveryKeyOf,
  ISSUE_SPEC,
  issueName,
  prefixArgument,
  prefixOf,
  type TrackerContext,
  type TrackerModelOptions,
} from "../_lib/tracker/core/tracker_methods.ts";
import {
  trackerModelMethods,
  trackerModelResources,
} from "../_lib/tracker/core/tracker_model.ts";

// ---------------------------------------------------------------------------
// The built-in tracker: one instance per project, keeping its tickets in
// swamp data. It has every tracker method, set_type too, and makes no network
// call unless a peer is a swamp serve; see DESIGN.md, "The built-in tracker".
// prefix, statuses and
// types are the instance's own arguments: a factory definition names only
// the tracker's kind, and a factory names this instance.
// ---------------------------------------------------------------------------

/** The built-in tracker's global arguments: its ticket prefix, statuses and types. */
export const BuiltinArgumentsSchema = z.object({
  prefix: prefixArgument(
    "Leads every ticket id and work-item key: lowercase letters, digits and " +
      "'-', at most 12 characters, e.g. blog for blog-12 (a trailing '-' is " +
      "dropped). Defaults to the tracker instance's name, cut to 12",
  ),
  statuses: z.union([z.array(z.string().min(1)), z.string()]).optional()
    .describe(
      "The status keys, which are also the status names: a list, or a JSON " +
        "list as a string. A new ticket starts in the first, and a ticket " +
        `may move between any two. Defaults to ${DEFAULT_STATUSES.join(", ")}`,
    ),
  types: z.union([z.array(z.string().min(1)), z.string()]).optional()
    .describe(
      "The ticket types: a list, or a JSON list as a string. Defaults to " +
        DEFAULT_TYPES.join(", "),
    ),
  peers: PeersSchema.optional().describe(
    "Other trackers to read tickets from, by the name a <tracker>:<id> " +
      "reference uses: { repo } for another repository on this machine, or " +
      "{ server, token } for a swamp serve, with its token from a vault. The " +
      "name is that tracker's instance name there, unless instance says " +
      "otherwise. A name not listed is looked for in this repository",
  ),
});

function argumentsOf(globalArgs: Record<string, unknown>) {
  // swamp validates globalArguments with .partial(), so check here too.
  return BuiltinArgumentsSchema.partial().parse(globalArgs);
}

function invalid(detail: string): never {
  throw new TrackerError("invalid", BUILTIN, detail);
}

/** A list argument: given as a list or JSON text, else the default. */
export function listFrom(
  name: string,
  input: string[] | string | undefined,
  fallback: readonly string[],
): string[] {
  if (input === undefined) return [...fallback];
  let list: unknown = input;
  if (typeof input === "string") {
    try {
      list = JSON.parse(input);
    } catch {
      invalid(`${name} is not a JSON list`);
    }
  }
  if (
    !Array.isArray(list) || list.length === 0 ||
    list.some((v) => typeof v !== "string" || v === "")
  ) {
    invalid(`${name} must be a non-empty list of names`);
  }
  if (new Set(list).size !== list.length) {
    invalid(`${name} names one more than once`);
  }
  return list as string[];
}

/**
 * One ticket's comment or entry records on this tracker instance, the latest
 * version of each, through swamp's data query.
 */
export async function ticketRecords(
  ctx: TrackerContext,
  instance: string,
  spec: string,
  issueId: string,
): Promise<Record<string, unknown>[]> {
  const latest = new Map<string, { version: number; data: unknown }>();
  const found = await ctx.queryData!(
    `modelName == "${safePart("tracker", instance)}" && ` +
      `specName == "${spec}"`,
  );
  for (const record of found) {
    const r = record as { name?: unknown; version?: unknown };
    const name = typeof r.name === "string" ? r.name : "";
    const version = typeof r.version === "number" ? r.version : 0;
    if (!name.startsWith(`${spec}-${issueId}-`)) continue;
    const seen = latest.get(name);
    if (seen === undefined || seen.version < version) {
      latest.set(name, { version, data: record });
    }
  }
  // The name only narrows: an id may lead another's name (cue-1, cue-1-2),
  // so the record's own issue decides.
  return [...latest.values()].flatMap(({ data }) => {
    const object = recordObject(data);
    return object?.issue === issueId ? [object] : [];
  });
}

/** Whether any tracker's ticket in the repository has this stable id. */
export async function ticketIdTaken(
  ctx: TrackerContext,
  id: string,
): Promise<boolean> {
  if (ctx.queryData === undefined) return false;
  return (await ctx.queryData(`specName == "${ISSUE_SPEC}"`)).some((record) =>
    recordObject(record)?.id === id
  );
}

/**
 * The highest n of any `<prefix>-<n>` built-in ticket id or model definition
 * name (`<prefix>-<n>-...` too) in the repository, 0 for none.
 */
export async function highestNumber(
  ctx: TrackerContext,
  prefix: string,
): Promise<number> {
  // The prefix has passed the prefix rules, so it is safe in a pattern.
  // At most 9 digits: a longer run is no counted id, and stays a safe integer.
  const ticket = new RegExp(`^${prefix}-([0-9]{1,9})$`);
  const definition = new RegExp(`^${prefix}-([0-9]{1,9})(?:-|$)`);
  let highest = 0;
  const note = (pattern: RegExp, name: unknown) => {
    const match = typeof name === "string" ? pattern.exec(name) : null;
    if (match !== null) highest = Math.max(highest, Number(match[1]));
  };
  // Every tracker's tickets: another instance may share the prefix.
  if (ctx.queryData !== undefined) {
    for (const record of await ctx.queryData(`specName == "${ISSUE_SPEC}"`)) {
      note(ticket, recordObject(record)?.id);
    }
  }
  // Work items and anything else named like one.
  const lister = ctx.definitionRepository as
    | Partial<{ findAllGlobal(): Promise<{ definition: unknown }[]> }>
    | undefined;
  if (typeof lister?.findAllGlobal === "function") {
    for (const found of await lister.findAllGlobal()) {
      note(definition, (found.definition as { name?: unknown }).name);
    }
  }
  return highest;
}

const builtinCreateArguments = createArguments.extend({
  id: z.string().min(1).optional().describe(
    "An id of your choosing, such as one that matches a ticket elsewhere " +
      "(SREMON-2131): shown as written, and lowercased for the ticket's " +
      "work item key (sremon-2131). It is a label: the built-in tracker " +
      "never reads or updates that other ticket. Refused when a ticket or " +
      "work item already has it, or it is this tracker's own <prefix>-<n> " +
      "form. Absent, the tracker numbers the ticket",
  ),
});

const setTypeArguments = z.object({
  issue: z.string().min(1).describe("The ticket's id"),
  type: z.string().min(1).describe("One of the tracker's types"),
  ...DeliveryInputs,
});

/** Overrides for the built-in tracker's methods, for tests. */
export interface BuiltinMethodOptions {
  /** Where swamp's stored login, whom publish assigns, is read from. */
  sources?: Pick<CredentialSources, "readAuthFile">;
  now?: () => Date;
  /** How another tracker is read. */
  reader?(ctx: TrackerContext, peers: Record<string, Peer>): PeerReader;
}

/** The shared tracker methods over the built-in tracker, plus set_type. */
export function builtinMethods(options: BuiltinMethodOptions = {}) {
  const now = options.now ?? (() => new Date());
  const sources = options.sources ?? defaultSources(BUILTIN);
  const argsOf = (ctx: TrackerContext) => ctx.globalArgs ?? {};
  const readerOf = (ctx: TrackerContext): PeerReader => {
    const peers = argumentsOf(argsOf(ctx)).peers ?? {};
    if (options.reader !== undefined) return options.reader(ctx, peers);
    const { queryData } = ctx;
    return peerReader({
      peers,
      ...(queryData === undefined
        ? {}
        : { query: (predicate) => queryData.call(ctx, predicate) }),
    });
  };
  const adapterOf = (ctx: TrackerContext): BuiltinAdapter => {
    if (ctx.readResource === undefined || ctx.writeResource === undefined) {
      throw new Error(
        "this method context has no writeResource/readResource",
      );
    }
    const args = argumentsOf(argsOf(ctx));
    return builtinAdapter({
      prefix: prefixOf(ctx),
      // A peer with this instance's name is that peer: two repositories may
      // both call their tracker board. Then only a bare id is a local ticket.
      ...(ctx.definition?.name === undefined ||
          Object.hasOwn(args.peers ?? {}, ctx.definition.name)
        ? {}
        : { instance: ctx.definition.name }),
      external: {
        read: (ref) => readerOf(ctx).read(ref),
        warn: (warning) => ctx.logger.info("{warning}", { warning }),
      },
      statuses: listFrom("statuses", args.statuses, DEFAULT_STATUSES),
      types: listFrom("types", args.types, DEFAULT_TYPES),
      store: {
        read: (name) => ctx.readResource!(name),
        write: (spec, name, data) => ctx.writeResource!(spec, name, data),
        nameTaken: async (name) => !await keyIsFree(ctx, name),
        ticketIdTaken: (id) => ticketIdTaken(ctx, id),
        highestNumber: (prefix) => highestNumber(ctx, prefix),
        ...(ctx.queryData === undefined || ctx.definition === undefined ? {} : {
          records: (spec, issueId) =>
            ticketRecords(ctx, ctx.definition!.name, spec, issueId),
        }),
      },
      now,
    });
  };
  const trackerOptions: TrackerModelOptions = {
    tracker: BUILTIN,
    adapter: adapterOf,
    // A status key is its own name.
    statuses: (globalArgs) =>
      Object.fromEntries(
        listFrom("statuses", argumentsOf(globalArgs).statuses, DEFAULT_STATUSES)
          .map((s) => [s, s]),
      ),
    // A ticket's work items take the ticket's id: blog-12, then blog-12-2.
    claimBase: (issue) => issue.id,
    // Beside the ticket, never in it: what its relations are known to be now,
    // for a factory's stage to read. A ticket with none, and none before,
    // has nothing to say.
    afterFetch: async (ctx, issue) => {
      const name = relationsName(issue.id);
      if (ctx.readResource === undefined || ctx.writeResource === undefined) {
        return [];
      }
      if (
        issue.relations.length === 0 && await ctx.readResource(name) === null
      ) {
        return [];
      }
      const relations = await relationStatuses(
        issue.relations,
        BUILTIN,
        readerOf(ctx),
        (id) => ctx.readResource!(issueName(id)),
      );
      for (const r of relations.filter((r) => r.external)) {
        ctx.logger.info("{summary}", {
          summary:
            `${issue.display} ${r.direction === "outgoing" ? "" : "<- "}` +
            `${r.type} ${r.display}: ${
              r.status ?? `unresolved (${r.reason}: ${r.detail})`
            }`,
        });
      }
      return [
        await ctx.writeResource(RELATIONS_SPEC, name, {
          issue: issue.id,
          checkedAt: now().toISOString(),
          relations,
        }),
      ];
    },
    // A built-in ticket's assignees are swamp users: the stored login's,
    // whichever server it is for.
    assignee: async () => {
      const username = (await sources.readAuthFile())?.username;
      if (username === undefined) {
        invalid(
          "no username: run `swamp auth login` so the stored login names you",
        );
      }
      return username;
    },
    now,
  };
  const deliver = deliveries(trackerOptions, now);

  return {
    ...trackerModelMethods(trackerOptions),
    // The shared create, plus a supplied id. A built-in ticket's record is the
    // ticket, so there is no snapshot to write.
    create: {
      description:
        "File a new ticket, numbered by the tracker or under an id you choose",
      arguments: builtinCreateArguments,
      execute: async (
        args: z.infer<typeof builtinCreateArguments>,
        ctx: TrackerContext,
      ): Promise<MethodOutput> => {
        const issue = await adapterOf(ctx).create({
          title: args.title,
          body: args.body,
          type: args.type,
          ...(args.id === undefined ? {} : { id: args.id }),
        });
        ctx.logger.info("{summary}", {
          summary: `created ${issue.display} (${issue.id}): ${issue.title} ` +
            `[${issue.status.name}]`,
          externalRefs: JSON.stringify({
            [BUILTIN]: issue.id,
            [`${BUILTIN}.display`]: issue.display,
          }),
        });
        return { dataHandles: [] };
      },
    },
    set_type: {
      description:
        "Set a ticket's type (publish is the single writer of a work item's type); already that type writes nothing",
      arguments: setTypeArguments,
      execute: async (
        args: z.infer<typeof setTypeArguments>,
        ctx: TrackerContext,
      ): Promise<MethodOutput> => {
        const { handles } = await deliver.setType(ctx, {
          issue: args.issue,
          type: args.type,
          key: deliveryKeyOf(args),
          replay: false,
        });
        return { dataHandles: handles };
      },
    },
  };
}

/**
 * The `@swamp/stagecraft/tracker` model: a tracker kept in the repository's
 * own swamp data, with no external service.
 */
export const model = {
  // A string literal: swamp reads the type from the source without running
  // it. builtin_test checks it equals BUILTIN_TYPE.
  type: "@swamp/stagecraft/tracker",
  version: "2026.11.12.1",
  upgrades: [
    {
      toVersion: "2026.10.12.1",
      description:
        "create takes an optional supplied id (#3216) (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.12.2",
      description: "Add describe, operate and round, the methods the " +
        "shipped tracker workflows call (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.1",
      description: "Relate to a ticket in another tracker: an optional peers " +
        "argument, and fetch_issue records a relations record (#4376)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.12.1",
      description: "Rebind (#3292): an adopt round, the rebind resource " +
        "and claim after a rebind (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: BuiltinArgumentsSchema,
  resources: {
    ...trackerModelResources,
    [COMMENT_SPEC]: {
      description: "A comment on a ticket, one record per comment",
      schema: BuiltinCommentSchema,
      lifetime: "infinite" as const,
      // Written once and never by age: a ticket's history must outlive it.
      garbageCollection: 1,
    },
    [ENTRY_SPEC]: {
      description: "A lifecycle entry on a ticket, one record per entry",
      schema: BuiltinEntrySchema,
      lifetime: "infinite" as const,
      garbageCollection: 1,
    },
    [COUNTER_SPEC]: {
      description: "The next ticket number create tries, one record per prefix",
      schema: BuiltinCounterSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    [RELATIONS_SPEC]: {
      description:
        "What a ticket's relations were known to be at the last fetch_issue, " +
        "one record per ticket",
      schema: RelationsRecordSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: builtinMethods(),
};
