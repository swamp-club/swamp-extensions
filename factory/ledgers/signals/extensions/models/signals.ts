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
import { attributionFrom, AttributionSchema } from "./_lib/factory/by.ts";
import { valuesNamed } from "./_lib/factory/answer.ts";
import type {
  CelContext,
  DataRecord,
  LedgerContext,
  RecordsContext,
  ResourceHandle,
} from "./_lib/factory/context.ts";
import {
  errorCodeOf,
  FactoryError,
  withoutErrorCode,
} from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import {
  advanceSubject,
  type Judgement,
  saveAndNote,
  writeNote,
} from "./_lib/factory/note.ts";
import { onlyOwn, ownRecords } from "./_lib/factory/own_records.ts";
import {
  type Receipt,
  receiptRefused,
  ReceiptSchema,
} from "./_lib/factory/receipt.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseOwnSubject,
  type Subject,
} from "./_lib/factory/subject.ts";

/** The type below, which the registry only reads as a literal. */
const TYPE = "@swamp/factory/signals";
const ITEM_TYPE = "@swamp/factory/item";
const LEDGER = "signals";
/** The one kind of subject it makes: the item's newest event. */
const KIND = "event";
/** How many events it keeps in full, and how many signals a note lists. */
const EVENTS = 500;
const LISTED = 50;

const SettingsSchema = z.object({
  /** The source whose records it takes, and no other's. */
  source: z.object({
    type: z.string().regex(
      /^@?[a-z0-9_-]+(\/[a-z0-9_-]+)*$/,
      "a type as swamp shows it, in lowercase",
    ),
    name: z.string().min(1),
  }).strict().optional(),
  /** The settings it gives the item, should it be the one to create it. */
  item: z.record(z.string(), z.unknown()).default({}),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const Status = z.enum(["firing", "resolved"]);

const SignalSchema = z.object({
  status: Status,
  at: z.string(),
  firstSeen: z.string(),
  lastSeen: z.string(),
});

/** As `source@1` saves an event. */
const EventSchema = z.object({
  id: z.string().min(1),
  signal: z.string(),
  status: Status,
  at: z.string(),
  receivedAt: z.iso.datetime(),
  seq: z.number().int().min(1),
  isNewSignal: z.boolean(),
  reopened: z.boolean(),
  late: z.boolean(),
  byHand: z.literal(true).optional(),
  untrusted: z.object({
    title: z.string().optional(),
    url: z.string().optional(),
    fields: z.record(z.string(), z.unknown()),
    cut: z.boolean(),
  }),
});
type Event = z.infer<typeof EventSchema>;

/** What a source holds of one item: its signals, and its newest events. */
const IntakeSchema = z.object({
  item: z.string(),
  seq: z.number().int().min(1),
  signals: z.record(z.string(), SignalSchema),
  events: z.array(EventSchema).min(1),
});
type Intake = z.infer<typeof IntakeSchema>;

const EntrySchema = EventSchema.extend({
  ...AttributionSchema.shape,
  settingsVersion: z.number().int(),
});

const StateSchema = z.object({
  /** The newest event it has. */
  seq: z.number().int(),
  signals: z.record(z.string(), SignalSchema),
  firstSeen: z.string(),
  /** Events the source no longer held in full when this ledger asked. */
  missed: z.number().int(),
  events: z.array(EntrySchema),
});
type State = z.infer<typeof StateSchema>;

type SignalsContext = Omit<LedgerContext, "runModel"> & RecordsContext & {
  runModel?(options: {
    definition?: string;
    modelType?: string;
    name?: string;
    method: string;
    arguments?: Record<string, unknown>;
  }): Promise<
    | { ok: true; resources: ResourceHandle[] }
    | { ok: false; error: { message: string } }
  >;
};

const STATE = "state-main";

const compile = (_context: CelContext, settings: Settings) => settings;

/** The same, for whatever goes by the settings, which must name the source. */
function compileComplete(_context: CelContext, settings: Settings) {
  if (!settings.source) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: source must name the source whose events count, by type and name",
    );
  }
  return { ...settings, source: settings.source };
}

async function current(context: SignalsContext) {
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { settings: compileComplete(context, settings), settingsVersion };
}

async function stateOf(context: SignalsContext): Promise<State | undefined> {
  const stored = await context.readResource(STATE);
  if (!stored) return undefined;
  const state = StateSchema.safeParse(stored);
  if (state.success) return state.data;
  throw new FactoryError(
    "data_invalid",
    `The ledger's record "${STATE}" is damaged`,
  );
}

/** The item this ledger belongs to, by the ledger's own name. */
function itemOf(context: SignalsContext): string {
  const { name } = context.definition;
  const item = name.slice(0, -`-${LEDGER}`.length);
  if (item && name === ledgerInstanceName(item, LEDGER)) return item;
  throw new FactoryError(
    "subject_other_item",
    `A signals ledger is named after its item, "<item>-${LEDGER}", not "${name}"`,
  );
}

/**
 * The source's record a receipt names, or a later version of it, since swamp
 * keeps only so many. A later one is as good for the signals, but may no longer
 * hold every event.
 */
async function intakeFrom(
  context: SignalsContext,
  receipt: Receipt,
  source: { type: string; name: string },
): Promise<Intake> {
  const refuse = (why: string) => receiptRefused(receipt, why);
  const { behavior, name, version } = receipt;
  if (version === undefined) throw refuse("names no version");
  if (behavior !== source.name) {
    throw refuse(`is not from "${source.name}", the source in the settings`);
  }
  if (!context.queryData || !context.readModelData) {
    throw refuse("cannot be read here");
  }
  const namespace = context.dataRepository?.namespace ?? "";
  const same = (record: DataRecord) =>
    record.name === name && (record.modelName ?? behavior) === behavior &&
    (record.namespace ?? "") === namespace;
  const exact = (await context.queryData([
    `modelName == ${JSON.stringify(behavior)}`,
    `name == ${JSON.stringify(name)}`,
    `version == ${version}`,
    `ns == ${JSON.stringify(namespace)}`,
  ].join(" && ")) as DataRecord[]).filter((record) =>
    same(record) && record.version === version
  ).toSorted((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const own = await onlyOwn(context, behavior, exact);
  const record = own.records[0] ??
    (await ownRecords(context, behavior)).records.find((record) =>
      same(record) && record.version > version
    );
  if (!record) throw refuse("does not exist");
  if (!own.id) {
    throw refuse(`may be of another one that had this name: ${own.unknown}`);
  }
  if (record.modelType !== source.type) {
    throw refuse(
      `was saved by a "${record.modelType}", not a "${source.type}"`,
    );
  }
  const intake = IntakeSchema.safeParse(record.attributes);
  if (!intake.success) throw refuse("is not what a source saves");
  if (intake.data.item !== itemOf(context)) {
    throw refuse("is about another item");
  }
  return intake.data;
}

async function callItem(
  context: SignalsContext,
  settings: Settings,
  method: string,
  args: Record<string, unknown> = {},
): Promise<ResourceHandle[]> {
  const item = itemOf(context);
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      `Cannot call ${method} on item "${item}": runModel is not available here`,
    );
  }
  const own = settings.item.noteSources;
  const result = await context.runModel({
    modelType: ITEM_TYPE,
    name: item,
    method,
    arguments: {
      ...settings.item,
      // Or it would refuse the note this ledger is about to write.
      noteSources: [...new Set([...(Array.isArray(own) ? own : []), TYPE])],
      ...args,
    },
  });
  if (result.ok) return result.resources;
  throw new FactoryError(
    errorCodeOf(result.error.message) === "process_missing"
      ? "process_missing"
      : "item_call_failed",
    `Item "${item}" refused ${method}: ${
      withoutErrorCode(result.error.message)
    }`,
  );
}

/**
 * Opens the item unless it is open. Looking first also creates it, by a method
 * that moves no state: an item whose very first run is killed while it moves
 * one is refused until a person clears it up (swamp-club#6370).
 */
async function ensureOpen(
  context: SignalsContext,
  settings: Settings,
  source: string,
  event: Event,
): Promise<void> {
  const shown = await valuesNamed(
    context,
    itemOf(context),
    await callItem(context, settings, "show"),
    "view-main",
  );
  if (shown?.openedAt !== undefined) return;
  const { title, url } = event.untrusted;
  await callItem(context, settings, "open", {
    title: title?.trim() ? title : event.signal,
    source: { slot: source, ref: event.signal, ...(url ? { url } : {}) },
  });
}

/** What the signals come to, for a gate or a decider to read. */
function judge(state: State): Judgement {
  const signals = Object.entries(state.signals)
    .toSorted(([, a], [, b]) => a.lastSeen > b.lastSeen ? -1 : 1);
  const firing = signals.filter(([, { status }]) => status === "firing").length;
  const newest = state.events.at(-1)!;
  const { untrusted, id, signal, status, at, isNewSignal, late, byHand } =
    newest;
  return {
    summary: {
      firing,
      resolved: signals.length - firing,
      allResolved: firing === 0,
      count: state.seq,
      missed: state.missed,
      firstSeen: state.firstSeen,
      lastSeen: newest.receivedAt,
      reopened: newest.reopened,
      event: {
        id,
        signal,
        status,
        at,
        isNewSignal,
        late,
        byHand: byHand ?? false,
      },
      signals: signals.slice(0, LISTED).map(([id, { status, at }]) => ({
        id,
        status,
        at,
      })),
      more: Math.max(0, signals.length - LISTED),
      untrusted,
    },
    judgedAt: newest.receivedAt,
  };
}

/** The event's id as a digest, since a subject takes no spaces, "@" or "#". */
async function digestOf({ id }: Event): Promise<string> {
  const bytes = new TextEncoder().encode(id);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return `sha256:${
    [...hash].map((b) => b.toString(16).padStart(2, "0")).join("")
  }`;
}

const own = (text: string, context: SignalsContext) =>
  parseOwnSubject(text, context.definition.name, LEDGER);

/** Says that the item has heard of everything up to here. */
const reported = (context: SignalsContext, seq: number) =>
  context.writeResource("reported", "reported-main", { seq });

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** What came in for an item: its events, and the signals they are about. */
export const model = {
  type: "@swamp/factory/signals",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.24.1",
    description: "record works on a remote worker; settings stay as they are",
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
      "What a source saved that had the name before does not count; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    state: {
      ...kept("The item's signals and its newest events", StateSchema),
      garbageCollection: 20,
    },
    subject: kept(
      "The subject of the item's newest event",
      z.object({ subject: z.string() }),
    ),
    reported: kept(
      "The last event the item was told of",
      z.object({ seq: z.number().int() }),
    ),
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show returns",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description: "Give the ledger its settings, before anything is recorded",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: SignalsContext,
      ) => {
        itemOf(context);
        await openSettings(
          context as LedgerContext,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          await context.readResource(STATE) !== null,
        );
        return done();
      }),
    },
    record: {
      description:
        "Take in what a source saved for this item, opening the item if need be. What it already has changes nothing",
      arguments: z.object({ receipt: ReceiptSchema }),
      execute: reportsKept(async (
        { receipt }: { receipt: Receipt },
        context: SignalsContext,
      ) => {
        const { settings, settingsVersion } = await current(context);
        const intake = await intakeFrom(context, receipt, settings.source);
        const before = await stateOf(context);
        const seq = before?.seq ?? 0;
        const reportedSeq = Number(
          (await context.readResource("reported-main"))?.seq ?? 0,
        );
        // Nothing new, and the item knows: no note is touched, so whatever was
        // decided about the last event stands and nobody is asked again.
        if (before && intake.seq <= seq && reportedSeq >= seq) return done();

        const isNewer = intake.seq > seq;
        const attribution = attributionFrom(context);
        const added = intake.events.filter((event) => event.seq > seq);
        const state: State = !before || isNewer
          ? {
            seq: intake.seq,
            signals: intake.signals,
            // Its events may not go back that far. Its signals always do.
            firstSeen: before?.firstSeen ??
              Object.values(intake.signals).map(({ firstSeen }) => firstSeen)
                .sort()[0],
            missed: (before?.missed ?? 0) + intake.seq - seq - added.length,
            events: [
              ...before?.events ?? [],
              ...added.map((event) => ({
                ...event,
                ...attribution,
                settingsVersion,
              })),
            ].slice(-EVENTS),
          }
          : before;
        const newest = state.events.at(-1)!;
        await ensureOpen(context, settings, settings.source.name, newest);
        // First, so what was said of the last event is void before this one is
        // saved. A kill anywhere after leaves gates closed, not on old news.
        const calls = context as LedgerContext;
        const subject = await advanceSubject(
          calls,
          itemOf(context),
          KIND,
          await digestOf(newest),
        );
        await saveAndNote(calls, LEDGER, subject, async () => {
          await keepSettings(calls, SettingsSchema, attribution);
          if (isNewer) await context.writeResource("state", STATE, state);
          await saveSubject(context, subject);
          return judge(state);
        });
        await reported(context, state.seq);
        return done();
      }),
    },
    summary: {
      description: "Write the note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: SignalsContext) => {
          const subject = own(args.subject, context);
          await current(context);
          const state = await stateOf(context);
          if (!state) throw nothing(context);
          if (subject.digest !== await digestOf(state.events.at(-1)!)) {
            throw new FactoryError(
              "subject_not_current",
              `"${args.subject}" is not the newest event of "${subject.id}"`,
            );
          }
          // Refused by the item when it is not the current one.
          await writeNote(
            context as LedgerContext,
            LEDGER,
            subject,
            judge(state),
          );
          await reported(context, state.seq);
          return done();
        },
      ),
    },
    repin: {
      description:
        "Change the settings, such as the source. What was recorded stays",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: SignalsContext,
      ) => {
        compileComplete(context, parseSettings(SettingsSchema, args.settings));
        await repinSettings(
          context as LedgerContext,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
        );
        return done();
      }),
    },
    prepare: {
      description: "Make the ledger known to swamp. Saves nothing",
      arguments: z.object({}),
      // A kill before swamp saves a new behavior's definition strands its name
      // until the data is pruned (swamp-club#6370). Its first run ends sooner
      // this way, and what is pruned then is only swamp's report of it.
      execute: () => Promise.resolve({ dataHandles: [] }),
    },
    show: {
      description: "Every signal, and the newest events",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: SignalsContext) => {
        const { settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const state = await stateOf(context);
        const stored = await context.readResource("subject-main");
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: itemOf(context),
          settingsVersion,
          signals: state?.signals ?? {},
          subjects: state && stored
            ? [{
              subject: stored.subject,
              entries: state.events,
              summary: judge(state).summary,
            }]
            : [],
        });
        return { dataHandles: [handle] };
      },
    },
  },
};

async function saveSubject(context: SignalsContext, subject: Subject) {
  await context.writeResource("subject", "subject-main", {
    subject: formatSubject(subject),
  });
}

const nothing = (context: SignalsContext) =>
  new FactoryError(
    "data_invalid",
    `Nothing has been recorded on "${context.definition.name}"`,
  );
