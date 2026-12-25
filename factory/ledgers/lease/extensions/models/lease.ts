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

import { z } from "npm:zod@4.6.7";
import {
  type Attribution,
  attributionFrom,
  AttributionSchema,
  type By,
  BySchema,
} from "./_lib/factory/by.ts";
import type {
  CelContext,
  LedgerContext,
  ResourceHandle,
} from "./_lib/factory/context.ts";
import { FactoryError, withoutErrorCode } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import { saveAndNote, writeNote } from "./_lib/factory/note.ts";
import { type RuleOutcome, RuleSet } from "./_lib/factory/rules.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import { parseSubject, sameSubject } from "./_lib/factory/subject.ts";

const PREFIX = "lease-";
const RESOURCE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MINUTE = 60_000;
const LEASE = "lease-main";
/** How many earlier turns `show` lists. */
const SHOWN = 10;

const WorkspaceSchema = z.object({
  /**
   * Where the work is done. It is never opened here, since it may be on another
   * machine.
   */
  path: z.string().min(1),
  /** The remote worker it is on, for a stage to pass on as its target. */
  worker: z.string().min(1).optional(),
}).strict();

/** Thirty days, in minutes. */
const Minutes = z.number().int().min(1).max(43_200);

const SettingsSchema = z.object({
  /** What the lease is for, when that is a place to work in. */
  workspace: WorkspaceSchema.optional(),
  /** How long a lease lasts from the last acquire or renew. */
  term: Minutes.default(10),
  /** How long one holder may keep it in all. */
  maxHold: Minutes.default(240),
  /** Who may take it from its holder. Nobody can without it. */
  breakWhen: z.string().optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

/** `failed` is an acquire that never finished, so nobody got its turn. */
const ENDS = ["released", "expired", "broken", "failed"] as const;
type End = typeof ENDS[number];

/** One holder's time with the lease. */
const TurnSchema = AttributionSchema.extend({
  /** Goes up with every holder; `renew` and `release` need the last one. */
  turn: z.number().int().min(1),
  item: z.string(),
  subject: z.string(),
  since: z.string(),
  until: z.string(),
  settingsVersion: z.number().int().min(1),
  /** As it was when this was written; once `until` has passed it is free. */
  state: z.enum(["held", "free"]),
  /**
   * Its acquire has not finished. Swamp holds this ledger's lock for a whole
   * method, so whoever reads this knows that the run was cut off.
   */
  acquiring: z.literal(true).optional(),
  /** Each time it had run out before its holder renewed it. */
  lapsed: z.array(z.string()).optional(),
  /** The one it was leased with, whatever a repin changed since. */
  workspace: WorkspaceSchema.optional(),
  ended: z.object({
    cause: z.enum(ENDS),
    at: z.string(),
    by: AttributionSchema.optional(),
    reason: z.string().optional(),
  }).optional(),
  /** Why the holder's item did not take the note that it ended. */
  noteRefused: z.string().optional(),
});
type Turn = z.infer<typeof TurnSchema>;

type LeaseErrorCode =
  | "lease_held"
  | "lease_lost"
  | "lease_too_long";

/** In the kit's one error shape, with the codes that only a lease has. */
class LeaseError extends Error {
  constructor(code: LeaseErrorCode, message: string) {
    super(`${message} [factory:${code}]`);
    this.name = "LeaseError";
  }
}

function resourceOf(context: LedgerContext): string {
  const { name } = context.definition;
  const resource = name.slice(PREFIX.length);
  if (!name.startsWith(PREFIX) || !RESOURCE.test(resource)) {
    throw new FactoryError(
      "note_name_invalid",
      `"${name}" cannot be a lease: name it lease-<resource>, in lowercase letters, digits and dashes`,
    );
  }
  return resource;
}

/** Refuses a path that another lease could name as well. */
function requireOwnPath(resource: string, workspace: Settings["workspace"]) {
  if (!workspace) return;
  const { path, worker } = workspace;
  const refuse = (why: string) =>
    new FactoryError(
      "settings_invalid",
      `The workspace path "${path}" is refused: ${why}`,
    );
  if (path.includes("\\")) throw refuse('separate its folders with "/"');
  const parts = path.replace(/^\//, "").split("/");
  if (parts.some((part) => ["", ".", ".."].includes(part))) {
    throw refuse('write it without "." or ".." and without an extra "/"');
  }
  if (worker && !path.startsWith("/")) {
    throw refuse("on a remote worker it must start with /");
  }
  if (parts.at(-1) !== resource) {
    throw refuse(
      `its last folder must be "${resource}", as this lease is named, so that no other lease can have it`,
    );
  }
}

/** What can be checked before the ledger has its name. */
function compileRules(context: CelContext, settings: Settings): RuleSet {
  if (settings.term > settings.maxHold) {
    throw new FactoryError(
      "settings_invalid",
      `term (${settings.term}) must not be longer than maxHold (${settings.maxHold})`,
    );
  }
  return RuleSet.compile(
    context,
    { breakWhen: { variables: ["actor", "holder"], failsAs: false } },
    { breakWhen: settings.breakWhen },
  );
}

const compileFor = (context: LedgerContext) => {
  const resource = resourceOf(context);
  return (cel: CelContext, settings: Settings) => {
    requireOwnPath(resource, settings.workspace);
    return compileRules(cel, settings);
  };
};

async function lastTurn(context: LedgerContext): Promise<Turn | undefined> {
  const stored = await context.readResource(LEASE);
  if (!stored) return undefined;
  const turn = TurnSchema.safeParse(stored);
  if (turn.success) return turn.data;
  throw new FactoryError(
    "data_invalid",
    `The record "${LEASE}" is damaged, so nobody can tell who holds the lease`,
  );
}

/** The settings in force, and the rules in them. */
async function inUse(context: LedgerContext) {
  const compile = compileFor(context);
  const current = await effectiveSettings(context, SettingsSchema);
  return { ...current, rules: compile(context, current.settings) };
}

/**
 * Pins the settings at the first acquire that saves something. Empty ones too:
 * an item's ledger must be opened first, but a lease also works by its
 * defaults.
 */
async function pin(
  context: LedgerContext,
  attribution: Attribution,
): Promise<void> {
  if (await context.readResource(SETTINGS_NAME)) return;
  await openSettings(
    context,
    SettingsSchema,
    compileFor(context),
    context.globalArgs,
    attribution,
    false,
  );
}

/** The turn, while it holds the lease. */
const inForce = (turn: Turn | undefined): Turn | undefined =>
  turn && !turn.ended && !turn.acquiring && Date.parse(turn.until) > Date.now()
    ? turn
    : undefined;

const iso = (time: number) => new Date(time).toISOString();

/** What a gate or an app reads on the holder's item. */
const judgementOf = ({ turn, until, since, ended }: Turn) => ({
  summary: { held: !ended, until, turn, ...(ended ? { ended } : {}) },
  judgedAt: since,
});

const save = (context: LedgerContext, turn: Turn): Promise<ResourceHandle> =>
  context.writeResource("lease", LEASE, turn);

/** The same turn, ended, and kept under its own number. */
async function end(
  context: LedgerContext,
  turn: Turn,
  cause: End,
  about: { by?: Attribution; reason?: string } = {},
): Promise<Turn> {
  const { acquiring: _, ...rest } = turn;
  const ended: Turn = {
    ...rest,
    state: "free",
    ended: { cause, at: iso(Date.now()), ...about },
  };
  await context.writeResource("turn", `turn-${turn.turn}`, ended);
  return ended;
}

/**
 * Tells the holder's item that its turn ended. The item may be final, gone or
 * busy with something newer, and that must not keep the lease: why it took no
 * note is kept instead.
 */
async function tell(context: LedgerContext, turn: Turn): Promise<Turn> {
  try {
    await writeNote(
      context,
      context.definition.name,
      parseSubject(turn.subject),
      judgementOf(turn),
    );
    return turn;
  } catch (error) {
    const noteRefused = withoutErrorCode((error as Error).message);
    const told = { ...turn, noteRefused };
    await context.writeResource("turn", `turn-${turn.turn}`, told);
    return told;
  }
}

/** Frees the lease first, then tells the item. */
async function free(
  context: LedgerContext,
  turn: Turn,
  cause: End,
  about?: { by?: Attribution; reason?: string },
): Promise<ResourceHandle> {
  return await settle(context, await end(context, turn, cause, about));
}

async function settle(
  context: LedgerContext,
  ended: Turn,
): Promise<ResourceHandle> {
  const handle = await save(context, ended);
  const told = await tell(context, ended);
  return told === ended ? handle : await save(context, told);
}

/** The last turn, when this is its holder. */
async function own(
  context: LedgerContext,
  args: { subject: string; turn: number },
): Promise<Turn> {
  const subject = parseSubject(args.subject);
  const last = await lastTurn(context);
  if (
    !last || last.acquiring || last.turn !== args.turn ||
    !sameSubject(parseSubject(last.subject), subject)
  ) {
    throw new LeaseError(
      "lease_lost",
      `Turn ${args.turn} of "${context.definition.name}" is not "${args.subject}"'s to use${
        last ? `: the last one is turn ${last.turn}, for "${last.subject}"` : ""
      }`,
    );
  }
  return last;
}

const done = (...dataHandles: ResourceHandle[]) => ({ dataHandles });

const Reason = z.string().trim().min(1);
const Settled = z.record(z.string(), z.unknown());
const HolderArguments = z.object({
  subject: z.string().describe("What it was acquired for"),
  turn: z.number().int().min(1).describe("The turn that acquire returned"),
});

/**
 * Exclusive use of something shared, such as a workspace. The kit's one ledger
 * per resource rather than per item, named `lease-<resource>`.
 *
 * It has no lifecycle on purpose. Swamp stops a behavior whose transition was
 * cut off until a person looks at it, and a lease must outlive a killed run.
 */
export const model = {
  type: "@swamp/factory/lease",
  version: "2026.12.24.4",
  upgrades: [{
    toVersion: "2026.12.24.1",
    description:
      "Only the README and the shared code change; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.2",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description: "Only the description and the README change",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "Nothing changes here; published again so that the registry shows the type of more arguments",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    lease: kept(
      "The last turn: who holds the lease, and until when",
      TurnSchema,
    ),
    turn: kept("A turn that ended, and why", TurnSchema),
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show returns",
      schema: Settled,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compileRules) },
  methods: {
    open: {
      description: "Give the lease its settings, before anybody acquires it",
      arguments: z.object({ settings: Settled, by: BySchema.optional() }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown>; by?: By },
        context: LedgerContext,
      ) => {
        await openSettings(
          context,
          SettingsSchema,
          compileFor(context),
          args.settings,
          attributionFrom(context, args.by),
          await lastTurn(context) !== undefined,
        );
        return done();
      }),
    },
    acquire: {
      description:
        "Take the lease for a subject that is current on its item. Refused while somebody holds it",
      arguments: z.object({ subject: z.string(), by: BySchema.optional() }),
      execute: async (
        args: { subject: string; by?: By },
        context: LedgerContext,
      ) => {
        resourceOf(context);
        const subject = parseSubject(args.subject);
        const last = await lastTurn(context);
        const holder = inForce(last);
        if (holder) {
          throw new LeaseError(
            "lease_held",
            `"${context.definition.name}" is held for "${holder.subject}" until ${holder.until}`,
          );
        }
        const attribution = attributionFrom(context, args.by);
        const { settings, settingsVersion } = await inUse(context);
        let turn: Turn | undefined;
        try {
          await saveAndNote(
            context,
            context.definition.name,
            subject,
            async () => {
              await pin(context, attribution);
              if (last && !last.ended) {
                const { id, kind } = parseSubject(last.subject);
                const before = await end(
                  context,
                  last,
                  last.acquiring ? "failed" : "expired",
                );
                // The same note is about to say who holds it now.
                if (id !== subject.id || kind !== subject.kind) {
                  await tell(context, before);
                }
              }
              // After the old turn: of what a step wrote, a workflow reads the
              // last, and that must be this one.
              const now = Date.now();
              turn = {
                ...attribution,
                turn: (last?.turn ?? 0) + 1,
                item: subject.id,
                subject: args.subject,
                since: iso(now),
                until: iso(now + settings.term * MINUTE),
                settingsVersion,
                state: "held",
                acquiring: true,
                ...(settings.workspace
                  ? { workspace: settings.workspace }
                  : {}),
              };
              await save(context, turn);
              return judgementOf(turn);
            },
          );
        } catch (error) {
          // Nobody gets this turn's number, so nobody could release it.
          if (turn) await save(context, await end(context, turn, "failed"));
          throw error;
        }
        const { acquiring: _, ...held } = turn!;
        return done(await save(context, held));
      },
    },
    renew: {
      description:
        "Keep the lease for another term. Refused once somebody else had it, or the item moved on",
      arguments: HolderArguments,
      execute: async (
        args: z.infer<typeof HolderArguments>,
        context: LedgerContext,
      ) => {
        const last = await own(context, args);
        const now = Date.now();
        if (last.ended) {
          throw new LeaseError(
            "lease_lost",
            `Turn ${last.turn} of "${context.definition.name}" has ended: ${last.ended.cause}`,
          );
        }
        const { settings } = await inUse(context);
        const longest = Date.parse(last.since) + settings.maxHold * MINUTE;
        if (now >= longest) {
          throw new LeaseError(
            "lease_too_long",
            `Turn ${last.turn} of "${context.definition.name}" has had the ${settings.maxHold} minutes that maxHold allows`,
          );
        }
        // One that only ran out is still its holder's to go on with.
        const turn: Turn = {
          ...last,
          ...(inForce(last)
            ? {}
            : { lapsed: [...(last.lapsed ?? []), last.until] }),
          until: iso(Math.min(now + settings.term * MINUTE, longest)),
        };
        let handle: ResourceHandle | undefined;
        await saveAndNote(
          context,
          context.definition.name,
          parseSubject(turn.subject),
          async () => {
            handle = await save(context, turn);
            return judgementOf(turn);
          },
        );
        return done(handle!);
      },
    },
    release: {
      description: "Give the lease back. Doing it twice is fine",
      arguments: HolderArguments,
      execute: async (
        args: z.infer<typeof HolderArguments>,
        context: LedgerContext,
      ) => {
        const last = await own(context, args);
        if (last.ended) {
          // Told again: a release that was cut off may not have got that far.
          const { noteRefused: _, ...ended } = last;
          return done(await settle(context, ended));
        }
        return done(
          await free(context, last, "released", {
            by: attributionFrom(context),
          }),
        );
      },
    },
    break: {
      description: "Take the lease from its holder, when breakWhen allows it",
      arguments: z.object({ reason: Reason, by: BySchema.optional() }),
      execute: async (
        args: { reason: string; by?: By },
        context: LedgerContext,
      ) => {
        const attribution = attributionFrom(context, args.by);
        // One that ran out is free already; the next acquire records why.
        const last = inForce(await lastTurn(context));
        if (!last) {
          throw new LeaseError(
            "lease_lost",
            `Nobody holds "${context.definition.name}"`,
          );
        }
        const { rules } = await inUse(context);
        const { by, ...rest } = attribution;
        const { item, subject, since, until } = last;
        const outcome: RuleOutcome | undefined = rules.evaluate("breakWhen", {
          actor: { ...by, ...rest },
          holder: { item, subject, since, until, by: last.by },
        });
        if (!outcome?.value) {
          throw new FactoryError(
            "not_allowed",
            `"${by.id}" may not break this lease: ${
              outcome === undefined
                ? "no breakWhen rule is set, so nobody can"
                : outcome.failure ?? "breakWhen does not allow it"
            }`,
          );
        }
        return done(
          await free(context, last, "broken", {
            by: attribution,
            reason: args.reason,
          }),
        );
      },
    },
    repin: {
      description:
        "Change the settings. Whoever holds the lease keeps the time they have",
      arguments: z.object({ settings: Settled, by: BySchema.optional() }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown>; by?: By },
        context: LedgerContext,
      ) => {
        await repinSettings(
          context,
          SettingsSchema,
          compileFor(context),
          args.settings,
          attributionFrom(context, args.by),
        );
        return done();
      }),
    },
    show: {
      description: "Who holds the lease, its settings and its last turns",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const last = await lastTurn(context);
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const newest = last?.turn ?? 0;
        const turns = [];
        for (let n = newest; n > Math.max(0, newest - SHOWN); n--) {
          const turn = n === newest
            ? last
            : await context.readResource(`turn-${n}`);
          if (turn) turns.push(turn);
        }
        return done(
          await context.writeResource("view", "view-main", {
            ledger: "lease",
            resource: resourceOf(context),
            state: inForce(last) ? "held" : "free",
            settings,
            settingsVersion,
            turns,
          }),
        );
      },
    },
  },
};
