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
import { attributionFrom } from "./_lib/factory/by.ts";
import type {
  CelContext,
  LedgerContext,
  RecordsContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  type Expression,
  Expressions,
} from "./_lib/factory_slot/expressions.ts";
import {
  DeliveryName,
  findUndelivered,
  ItemPrefix,
  LimitsSchema,
  type MappedEvent,
  resolveByHand,
  sha256,
  sourceResources,
  type Status,
  StatusSchema,
  takeIn,
} from "./_lib/factory_slot/source.ts";

const Cel = z.string().min(1);

const SettingsSchema = z.object({
  items: ItemPrefix.describe("What the names of its items start with"),
  events: Cel.default("[payload]").describe(
    "CEL over payload: the list of events in it",
  ),
  eventId: Cel.describe(
    "CEL over event and payload: the same for the same event, however often it is sent. Text, a number, or a list of parts",
  ),
  signalId: Cel.describe("The same: which alert the event is about"),
  status: Cel.describe("The same: the sender's word for its status"),
  statuses: z.record(z.string().min(1), StatusSchema).default({
    firing: "firing",
    resolved: "resolved",
  }).describe("What each of the sender's words means"),
  at: Cel.optional().describe(
    "The same: when it happened, as a date or in seconds or milliseconds since 1970",
  ),
  title: Cel.optional().describe("The same: a line for people"),
  url: Cel.optional().describe("The same: where to look at it"),
  fields: z.record(z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), Cel).default({})
    .describe(
      "The same: whatever deciders and people need. Saved in the clear",
    ),
  correlateBy: Cel.optional().describe(
    "The same: events with the same one share an item. The signal without it",
  ),
  windowMinutes: z.number().min(0).max(525_600).default(240).describe(
    "How long after everything on it resolved an item is still joined",
  ),
  limits: LimitsSchema.default({ events: 200, text: 1000, fields: 8000 }),
}).strict().meta({
  secrets:
    "To know the sender, have swamp serve verify the signature of its webhook",
});
type Settings = z.infer<typeof SettingsSchema>;

const EVENT = ["event", "payload"];

function compile(context: CelContext, settings: Settings): Expressions {
  const { events, eventId, signalId, status, at, title, url, correlateBy } =
    settings;
  const each: Record<string, Expression> = {
    events: { cel: events, variables: ["payload"] },
  };
  for (
    const [name, cel] of Object.entries({
      eventId,
      signalId,
      status,
      at,
      title,
      url,
      correlateBy,
      ...Object.fromEntries(
        Object.entries(settings.fields).map((
          [name, cel],
        ) => [`fields.${name}`, cel]),
      ),
    })
  ) if (cel !== undefined) each[name] = { cel, variables: EVENT };
  return Expressions.compile(context, each);
}

const isPart = (value: unknown): value is string | number =>
  typeof value === "string" || typeof value === "number";

/** The parts of an id, in lists of any depth. A missing one may be null. */
function partsOf(value: unknown): unknown[] | undefined {
  if (!Array.isArray(value)) {
    return isPart(value) || value === null ? [value] : undefined;
  }
  const all = value.map(partsOf);
  return all.every((parts) => parts !== undefined) ? all.flat() : undefined;
}

/** An id as text. Parts are hashed as JSON, so they can never run together. */
async function idFrom(value: unknown): Promise<string | undefined> {
  const parts = partsOf(value);
  if (!parts?.some((part) => part !== null && part !== "")) return undefined;
  const text = isPart(value) ? String(value) : undefined;
  return text !== undefined && text.length <= 200
    ? text
    : `sha256:${await sha256(text ?? JSON.stringify(value))}`;
}

/** A time as a date. Senders count from 1970 in seconds or milliseconds. */
function timeFrom(value: unknown): string | undefined {
  const date = typeof value === "number"
    ? new Date(value < 100_000_000_000 ? value * 1000 : value)
    : new Date(typeof value === "string" ? value : NaN);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

/** Every event in a payload, or a refusal that says which one is wrong. */
async function map(
  context: CelContext,
  settings: Settings,
  payload: unknown,
): Promise<MappedEvent[]> {
  const refuse = (why: string) =>
    new FactoryError("data_invalid", `The payload is refused: ${why}`);
  const expressions = compile(context, settings);
  const evaluate = (
    name: string,
    variables: Record<string, unknown>,
    where = "",
  ) => {
    try {
      return expressions.value(name, variables);
    } catch (error) {
      throw refuse(`${(error as Error).message}${where}`);
    }
  };
  const events = evaluate("events", { payload });
  if (!Array.isArray(events)) throw refuse('"events" gives no list');
  // Before the work, which a payload must not be able to make endless.
  if (events.length > settings.limits.events) {
    throw refuse(
      `it has ${events.length} events, and the limit is ${settings.limits.events}`,
    );
  }
  const mapped: MappedEvent[] = [];
  for (const [i, event] of events.entries()) {
    const where = ` in event ${i + 1}`;
    const value = (name: string) => evaluate(name, { event, payload }, where);
    const id = async (name: string) => {
      const found = await idFrom(value(name));
      if (found === undefined) throw refuse(`"${name}" gives no id${where}`);
      return found;
    };
    const text = (name: "title" | "url") => {
      if (settings[name] === undefined) return {};
      const found = value(name);
      if (typeof found === "string") return { [name]: found };
      throw refuse(`"${name}" gives no text${where}`);
    };
    const word = value("status");
    if (typeof word !== "string" || !Object.hasOwn(settings.statuses, word)) {
      throw refuse(`"status" gives none of the statuses${where}`);
    }
    const status: Status = settings.statuses[word];
    const at = settings.at === undefined ? undefined : timeFrom(value("at"));
    if (settings.at !== undefined && at === undefined) {
      throw refuse(`"at" gives no time${where}`);
    }
    mapped.push({
      id: await id("eventId"),
      signal: await id("signalId"),
      status,
      ...(at ? { at } : {}),
      ...text("title"),
      ...text("url"),
      fields: Object.fromEntries(
        Object.keys(settings.fields).map((
          name,
        ) => [name, value(`fields.${name}`)]),
      ),
      ...(settings.correlateBy === undefined
        ? {}
        : { correlation: await id("correlateBy") }),
    });
  }
  return mapped;
}

/**
 * The settings `open` saved. Without them it takes nothing: a source's first
 * use must not be two runs at once, which could lose what one of them saved.
 */
async function opened(context: LedgerContext): Promise<Settings> {
  if (!await context.readResource(SETTINGS_NAME)) {
    throw new FactoryError(
      "settings_invalid",
      `Open "${context.definition.name}" first: a source goes only by the settings "open" saved`,
    );
  }
  return (await effectiveSettings(context, SettingsSchema)).settings;
}

const Delivery = DeliveryName.describe(
  "A name for this call, such as the workflow's run id. What it took in is saved as delivery-<name>",
);

/** Turns any system's payloads into events on items, as its settings say. */
export const model = {
  type: "@swamp/factory/source-payload",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.24.1",
    description:
      "Nothing changes here; the shared code it comes with is newer. Settings stay as they are",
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
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "undelivered goes by the ledger that has the item's name now; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    ...sourceResources,
    settings: kept("The settings in force", PinnedSettingsSchema),
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description: "Create the source and save its settings, taking nothing in",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: LedgerContext) => {
        await openSettings(
          context,
          SettingsSchema,
          compile,
          context.globalArgs,
          attributionFrom(context),
          false,
        );
        return { dataHandles: [] };
      }),
    },
    receive: {
      description:
        "Turn a payload that was already verified into events, and save them for their items. All of it, or nothing",
      arguments: z.object({
        // Data: swamp never evaluates an expression somebody put in it.
        payload: z.unknown().meta({ data: true }),
        delivery: Delivery,
      }),
      execute: async (
        { payload, delivery }: { payload?: unknown; delivery: string },
        context: LedgerContext,
      ) => {
        const settings = await opened(context);
        return await takeIn(
          context,
          delivery,
          await map(context, settings, payload),
          {
            prefix: settings.items,
            windowMinutes: settings.windowMinutes,
            limits: settings.limits,
          },
        );
      },
    },
    resolve: {
      description:
        "Mark everything on an item as resolved, because your process closed it. Its window starts then",
      arguments: z.object({
        item: z.string().min(1),
        // Not "at": swamp would fill it in from the setting of that name.
        when: z.iso.datetime().optional().describe("Now without it"),
        delivery: Delivery,
      }),
      execute: async (
        { item, when, delivery }: {
          item: string;
          when?: string;
          delivery: string;
        },
        context: LedgerContext,
      ) => {
        await opened(context);
        return await resolveByHand(
          context,
          delivery,
          item,
          when && new Date(when).toISOString(),
        );
      },
    },
    undelivered: {
      description:
        "List the items whose signals ledger has not reported everything that came in",
      kind: "read" as const,
      arguments: z.object({
        delivery: Delivery,
        minutes: z.number().positive().default(1440).describe(
          "Look at items something came in for this recently",
        ),
        limit: z.number().int().min(1).max(200).default(50),
      }),
      execute: (
        { delivery, ...options }: {
          delivery: string;
          minutes: number;
          limit: number;
        },
        context: LedgerContext & RecordsContext,
      ) => findUndelivered(context, delivery, options),
    },
    repin: {
      description:
        "Change the settings. After a change of items, signalId or correlateBy, open items hear of nothing more",
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        await repinSettings(
          context,
          SettingsSchema,
          compile,
          args.settings,
          attributionFrom(context),
        );
        return { dataHandles: [] };
      }),
    },
  },
};
