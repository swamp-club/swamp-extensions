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
  CallerContext,
  CelContext,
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
  saveAndNoteAll,
  writeNote,
} from "./_lib/factory/note.ts";
import { ownRecords } from "./_lib/factory/own_records.ts";
import { RuleSet } from "./_lib/factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  requireSavableSettings,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseOwnSubject,
  parseSubject,
} from "./_lib/factory/subject.ts";

const LEDGER = "outputs";
/** What a purpose's subject kind starts with: `out_incident_message`. */
const KIND = "out_";
/** The tries one version gets before a person has to look. */
const TRIES = 10;
const LONGEST_WAIT_MINUTES = 60;
/** Time for a request to land after its output stopped waiting for it. */
const SLACK_SECONDS = 5;
const MOST_CONTENT = 100_000;
const REPLACED = 20;
const GIVEN_UP = 20;

const Purpose = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
);
const Cel = z.string().min(1);

const SettingsSchema = z.object({
  /** What to show outside, by purpose, such as `incident_message`. */
  purposes: z.record(
    Purpose,
    z.object({
      /** The one behavior that may deliver it. */
      output: z.object({
        type: z.string().regex(
          /^@?[a-z0-9_-]+(\/[a-z0-9_-]+)*$/,
          "a type as swamp shows it, in lowercase",
        ),
        name: z.string().min(1),
      }).strict(),
      /** What it says: CEL over `item` and `notes`, by name. */
      content: z.record(z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), Cel)
        .refine((all) => Object.keys(all).length > 0, "needs at least one"),
      /** CEL over the same: nothing is rendered until it is true. */
      when: Cel.optional(),
    }).strict(),
  ).default({}),
  /**
   * Goes into the markers of new objects, to tell a copy of a datastore from
   * the original. No default: a clone with an older version refuses it.
   */
  markerScope: z.string().regex(
    /^[A-Za-z0-9_-]{1,64}$/,
    "1 to 64 letters, digits, - or _",
  ).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const PurposeState = z.object({
  /** Counts changes, so a note that was never written can be told. */
  revision: z.number().int(),
  subject: z.string(),
  digest: z.string(),
  /** Absent when an expression failed, which `stuck` then says. */
  content: z.record(z.string(), z.unknown()).optional(),
  renderedAt: z.string(),
  ...AttributionSchema.shape,
  settingsVersion: z.number().int(),
  /** The object outside, once there is one. */
  id: z.string().nullable(),
  /** Those it took the place of, newest last. */
  replaced: z.array(z.string()),
  /** How many objects were made for it, which the marker is made from. */
  made: z.number().int(),
  /** The count that this object's own marker is made from. */
  idMade: z.number().int().optional(),
  /** The marker this object was made with; versions before 2026.12.28.1 kept none. */
  idMarker: z.string().optional(),
  /** What makes the markers of new objects this item's alone. */
  unique: z.object({ item: z.string(), scope: z.string().optional() })
    .optional(),
  /**
   * An attempt reported after it was given up, so a person must look: nobody
   * can tell what else was done since. Only `retry` ends this.
   */
  isLate: z.boolean().default(false),
  /** The objects that such reports named. */
  others: z.array(z.object({ id: z.string(), made: z.number().int() }))
    .default([]),
  /** Attempts that never said how they went, and still may. */
  givenUp: z.array(z.object({
    number: z.number().int(),
    /** The count its marker was made from. */
    made: z.number().int(),
    /** The object it was to edit, or null when it was to make one. */
    id: z.string().nullable(),
  })).default([]),
  /** The digest the object is known to show. Unknown once a send begins. */
  shown: z.string().nullable(),
  deliveredAt: z.string().nullable(),
  /** An object may have been made that nobody has the id of. */
  unsure: z.boolean(),
  attempt: z.object({
    number: z.number().int(),
    digest: z.string(),
    startedAt: z.string(),
    /** After this, nothing it sent is still under way. */
    until: z.string(),
  }).nullable(),
  attempts: z.number().int(),
  /** Tries since the content last changed. */
  tries: z.number().int(),
  nextAt: z.string().nullable(),
  behindSince: z.string().nullable(),
  reason: z.string().nullable(),
  /** It will not be tried again until somebody does something. */
  stuck: z.boolean(),
  /** What reconcile last put back, which it does once for each content. */
  restored: z.string().optional(),
});
type PurposeState = z.infer<typeof PurposeState>;

const StateSchema = z.object({
  purposes: z.record(z.string(), PurposeState),
});
type State = z.infer<typeof StateSchema>;
const ReportedSchema = z.object({
  revisions: z.record(z.string(), z.number().int()),
});

/** What `begin` answers. `output.ts` of the output slot reads it. */
const AttemptSchema = z.object({
  purpose: z.string(),
  go: z.boolean(),
  why: z.string().optional(),
  number: z.number().int().optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  id: z.string().nullable().optional(),
  marker: z.string().optional(),
  ownMarker: z.string().nullable().optional(),
  /** No other factory makes this marker, so what has it is this purpose's. */
  unique: z.boolean().optional(),
  unsure: z.boolean().optional(),
  /** How the attempt went that makes it unsure. */
  because: z.string().optional(),
});

/** What `inspect` answers. `output.ts` of the output slot reads it. */
const InspectionSchema = z.object({
  purpose: z.string(),
  go: z.boolean(),
  why: z.string().optional(),
  revision: z.number().int().optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  id: z.string().optional(),
  marker: z.string().optional(),
});

/** What reconcile found of a purpose, and what it did about it. */
const ReconciledSchema = z.object({
  item: z.string(),
  purpose: z.string(),
  found: z.enum(["same", "different", "gone", "unknown", "not_asked"]),
  did: z.enum(["nothing", "will_edit", "needs_person"]),
  reason: z.string().nullable(),
  /** The purpose's state afterwards, as its note says it. */
  state: z.enum(["delivered", "behind", "stuck"]),
  id: z.string().nullable(),
  at: z.string(),
});

/** The parts of the item's `show` the expressions may read. */
const ItemViewSchema = z.object({
  item: z.string(),
  state: z.string().nullable(),
  title: z.string().optional(),
  openedAt: z.string().optional(),
  fields: z.record(z.string(), z.unknown()).default({}),
  links: z.array(z.unknown()).default([]),
  /** The current version of each kind. */
  subjects: z.record(z.string(), z.string()).default({}),
  notes: z.record(
    z.string(),
    z.object({
      source: z.string(),
      kind: z.string(),
      current: z.boolean(),
      summary: z.record(z.string(), z.unknown()).optional(),
    }),
  ).default({}),
});

type OutputsContext =
  & LedgerContext
  & CallerContext
  & RecordsContext;

const STATE = "state-main";
const REPORTED = "reported-main";
/** The record that an item has from its `open` on. */
const ITEM_RECORD = "item-main";
const VARIABLES = ["item", "notes"];

/** Every expression of the settings, by `<purpose>.<name>`. */
function expressionsOf(settings: Settings): Record<string, string> {
  return Object.fromEntries(
    Object.entries(settings.purposes).flatMap(([purpose, { content, when }]) =>
      [
        ...Object.entries(content).map((
          [name, cel],
        ) => [`${purpose}.content.${name}`, cel]),
        ...(when ? [[`${purpose}.when`, when]] : []),
      ] as [string, string][]
    ),
  );
}

function compile(context: CelContext, settings: Settings): Settings {
  const all = expressionsOf(settings);
  RuleSet.compile(
    context,
    Object.fromEntries(
      Object.keys(all).map((name) => [name, {
        variables: VARIABLES,
        failsAs: false,
      }]),
    ),
    all,
  );
  return settings;
}

/** The same, for whatever goes by the settings, which must name a purpose. */
function compileComplete(context: CelContext, settings: Settings): Settings {
  if (Object.keys(settings.purposes).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: purposes must name what to show outside",
    );
  }
  return compile(context, settings);
}

async function current(context: OutputsContext) {
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { settings: compileComplete(context, settings), settingsVersion };
}

async function stateOf(context: OutputsContext): Promise<State> {
  const stored = await context.readResource(STATE);
  if (!stored) return { purposes: {} };
  const state = StateSchema.safeParse(stored);
  if (state.success) return state.data;
  throw new FactoryError(
    "data_invalid",
    `The ledger's record "${STATE}" is damaged`,
  );
}

function rendered(state: State, purpose: string): PurposeState {
  if (Object.hasOwn(state.purposes, purpose)) return state.purposes[purpose];
  throw new FactoryError(
    "data_invalid",
    `Nothing has been rendered for "${purpose}"`,
  );
}

/** The item this ledger belongs to, by the ledger's own name. */
function itemOf(context: OutputsContext): string {
  const { name } = context.definition;
  const item = name.slice(0, -`-${LEDGER}`.length);
  if (item && name === ledgerInstanceName(item, LEDGER)) return item;
  throw new FactoryError(
    "subject_other_item",
    `An outputs ledger is named after its item, "<item>-${LEDGER}", not "${name}"`,
  );
}

/** Refuses anyone but the output the settings name for a purpose. */
function requireOutput(
  context: OutputsContext,
  settings: Settings,
  purpose: string,
): void {
  const refuse = (why: string) =>
    new FactoryError("not_allowed", `"${purpose}" is refused: ${why}`);
  if (!Object.hasOwn(settings.purposes, purpose)) {
    throw refuse("the settings do not name it");
  }
  const { output } = settings.purposes[purpose];
  const caller = context.calledBy;
  if (caller?.modelType !== output.type || caller.modelName !== output.name) {
    throw refuse(
      `only "${output.name}" (${output.type}) delivers it, not ${
        caller ? `"${caller.modelName}" (${caller.modelType})` : "a direct call"
      }`,
    );
  }
}

async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return [...hash].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** What CEL gave as JSON holds it, with keys in order, so digests agree. */
function plain(value: unknown): unknown {
  if (typeof value === "bigint") {
    const number = Number(value);
    if (Number.isSafeInteger(number)) return number;
    throw new Error("a number is too large");
  }
  if (Array.isArray(value)) return value.map(plain);
  if (value === undefined) throw new Error("there is no value");
  if (value === null || typeof value !== "object") return value;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype) {
    throw new Error("not plain data");
  }
  return Object.fromEntries(
    Object.entries(value).toSorted(([a], [b]) => a < b ? -1 : 1)
      .map(([key, inner]) => [key, plain(inner)]),
  );
}

type Rendering =
  | { content: Record<string, unknown>; digest: string }
  | { failure: string; digest: string };

/** What a purpose should show now, or undefined while its `when` holds it. */
async function render(
  context: OutputsContext,
  { content, when }: Settings["purposes"][string],
  variables: Record<string, unknown>,
): Promise<Rendering | undefined> {
  const evaluate = (cel: string) =>
    plain(context.createCelEnvironment().parse(cel)(variables));
  const failed = async (name: string) => ({
    failure: `"${name}" gives no value for this item`,
    digest: `failed:${await sha256(name)}`,
  });
  if (when !== undefined) {
    try {
      const ready = evaluate(when);
      if (ready === false) return undefined;
      if (ready !== true) return failed("when");
    } catch {
      return failed("when");
    }
  }
  const values: Record<string, unknown> = {};
  for (const [name, cel] of Object.entries(content)) {
    try {
      values[name] = evaluate(cel);
    } catch {
      return failed(`content.${name}`);
    }
  }
  const text = JSON.stringify(plain(values));
  if (text.length > MOST_CONTENT) {
    return {
      failure: `the content is longer than ${MOST_CONTENT} characters`,
      digest: `failed:${await sha256("size")}`,
    };
  }
  return { content: values, digest: `sha256:${await sha256(text)}` };
}

const isDelivered = (it: PurposeState) => it.shown === it.digest;

/** Whether a person must first look, once nothing is under way. */
const needsLook = (it: PurposeState) => it.isLate && it.attempt === null;

/** The same purpose, with the attempt under way given up. */
const giveUp = (it: PurposeState): PurposeState => ({
  ...it,
  attempt: null,
  givenUp: it.attempt
    ? [...it.givenUp, {
      number: it.attempt.number,
      made: it.made,
      id: it.id,
    }].slice(-GIVEN_UP)
    : it.givenUp,
});

/**
 * What the report of an attempt changes that was given up before. Others may
 * have made or edited objects since, and people may have acted on what they
 * saw, so this takes over no object and sends nothing: a person looks. Two
 * reports are certain to change nothing. An attempt that was to make an object
 * is sure that it made none, or it made the one that is known already.
 */
function withLate(
  before: PurposeState,
  { number, id, unsure }: z.infer<typeof ResultSchema>,
): PurposeState {
  const late = before.givenUp.find((one) => one.number === number)!;
  const it: PurposeState = {
    ...before,
    revision: before.revision + 1,
    givenUp: before.givenUp.filter((one) => one !== late),
  };
  const isSettled = late.id === null &&
    (id === undefined ? !unsure : id === it.id);
  if (isSettled) return it;
  const isKnown = id === undefined || id === it.id ||
    it.others.some((other) => other.id === id);
  return {
    ...it,
    isLate: true,
    others: isKnown ? it.others : [...it.others, { id, made: late.made }],
  };
}

/** What a person has to look for. */
function lateReason(it: PurposeState): string {
  const ids = [
    ...(it.id === null ? [] : [it.id]),
    ...it.others.map((o) => o.id),
  ]
    .map((id) => `"${id}"`).join(", ");
  return `an attempt reported after it was given up, so there may be an old text or more than one object. ${
    ids ? `Known: ${ids}` : "None is known"
  }. Look, keep one at most, then use retry with its id, or with looked if there is none`;
}

/** What a purpose's note says, for the watcher and for people. */
function judge(settings: Settings, purpose: string, it: PurposeState) {
  const named = Object.hasOwn(settings.purposes, purpose);
  const state = !named || needsLook(it) || (it.stuck && !isDelivered(it))
    ? "stuck"
    : isDelivered(it)
    ? "delivered"
    : "behind";
  return {
    summary: {
      state,
      purpose,
      output: named ? settings.purposes[purpose].output.name : null,
      id: it.id,
      deliveredAt: it.deliveredAt,
      behindSince: it.behindSince,
      attempts: it.attempts,
      nextAt: state === "behind" ? it.nextAt : null,
      reason: !named
        ? "the settings no longer name it"
        : needsLook(it)
        ? lateReason(it)
        : it.reason,
      unsure: it.unsure,
    },
    judgedAt: it.renderedAt,
  } satisfies Judgement;
}

const save = (
  context: OutputsContext,
  state: State,
  purpose: string,
  it: PurposeState,
) =>
  context.writeResource("state", STATE, {
    purposes: { ...state.purposes, [purpose]: it },
  });

async function revisionsReported(context: OutputsContext) {
  const stored = await context.readResource(REPORTED);
  return stored ? ReportedSchema.parse(stored).revisions : {};
}

/**
 * What tells this item from one with the same name in another factory. It is
 * the item's, which every clone has before it sends anything, and not this
 * ledger's: what a killed clone wrote there may never reach the others.
 */
async function uniqueOf(
  context: OutputsContext,
  { markerScope: scope }: Settings,
  it: PurposeState,
): Promise<PurposeState["unique"]> {
  const kept = it.unique?.item;
  const records = kept
    ? []
    : (await ownRecords(context, itemOf(context))).records;
  // When nobody can tell whose they are, the last one is most likely this one.
  const [last] = records.filter(({ name }) => name === ITEM_RECORD)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const item = kept ?? last?.modelId;
  return item ? { item, ...(scope ? { scope } : {}) } : undefined;
}

/** The text a purpose's object at the target is known by. */
const markerOf = async (
  context: OutputsContext,
  purpose: string,
  { unique }: Pick<PurposeState, "unique">,
  made: number,
) =>
  (await sha256(
    JSON.stringify([
      ...(unique ? [unique.item, unique.scope ?? ""] : []),
      context.dataRepository?.namespace ?? "",
      context.definition.name,
      purpose,
      made,
    ]),
  )).slice(0, 20);
const ownMarkerOf = (
  context: OutputsContext,
  purpose: string,
  it: PurposeState,
) =>
  it.idMarker ??
    // As the version that made it did, from the names alone.
    markerOf(context, purpose, {}, it.idMade ?? it.made - 1);

/** Saves what reconcile found, as the report on this purpose. */
const saveReconciled = (
  context: OutputsContext,
  settings: Settings,
  purpose: string,
  it: PurposeState,
  { found, did, reason }: Pick<
    z.infer<typeof ReconciledSchema>,
    "found" | "did" | "reason"
  >,
) =>
  context.writeResource("reconciled", `reconciled-${purpose}`, {
    item: itemOf(context),
    purpose,
    found,
    did,
    reason,
    state: judge(settings, purpose, it).summary.state,
    id: it.id,
    at: new Date().toISOString(),
  });

/** Remembers that the item has the note about this revision. */
async function reported(
  context: OutputsContext,
  purpose: string,
  { revision }: PurposeState,
) {
  await context.writeResource("reported", REPORTED, {
    revisions: { ...await revisionsReported(context), [purpose]: revision },
  });
}

/** Writes a purpose's note, unless the item already has it. */
async function report(
  context: OutputsContext,
  settings: Settings,
  purpose: string,
  it: PurposeState,
): Promise<void> {
  if ((await revisionsReported(context))[purpose] === it.revision) return;
  await writeNote(
    context,
    LEDGER,
    parseSubject(it.subject),
    judge(settings, purpose, it),
  );
  await reported(context, purpose, it);
}

/**
 * The same, but false when the item is ahead of this version: a render that was
 * cut off, or is under way, left a newer one. The next render finishes it.
 */
async function reportIfCurrent(
  ...args: Parameters<typeof report>
): Promise<boolean> {
  try {
    await report(...args);
    return true;
  } catch (error) {
    if (error instanceof FactoryError && error.code === "subject_not_current") {
      return false;
    }
    throw error;
  }
}

async function show(context: OutputsContext) {
  const item = itemOf(context);
  const failed = (why: string, code?: string) =>
    new FactoryError(
      code === "process_missing" ? code : "item_call_failed",
      `Item "${item}" cannot be read: ${why}`,
    );
  if (!context.runModel) throw failed("runModel is not available here");
  const result = await context.runModel({
    definition: item,
    method: "show",
    arguments: {},
  });
  if (!result.ok) {
    const { message } = result.error;
    throw failed(withoutErrorCode(message), errorCodeOf(message));
  }
  const view = ItemViewSchema.safeParse(
    await valuesNamed(context, item, result.resources, "view-main"),
  );
  if (!view.success) throw failed("it does not show what an item does");
  if (view.data.openedAt === undefined) {
    throw new FactoryError("item_not_open", `Item "${item}" is not open`);
  }
  return view.data;
}

const minutesFromNow = (minutes: number) =>
  new Date(Date.now() + minutes * 60_000).toISOString();

const SettingsArgument = z.record(z.string(), z.unknown());
const PurposeArgument = z.object({ purpose: Purpose });
const done = (...dataHandles: ResourceHandle[]) => ({ dataHandles });

const ResultSchema = z.object({
  purpose: Purpose,
  number: z.number().int().min(1).describe("The attempt, as begin gave it"),
  outcome: z.enum(["delivered", "failed", "refused"]).describe(
    "Refused when trying again cannot help",
  ),
  id: z.string().min(1).max(500).optional().describe(
    "The object there is now, also when a later request failed",
  ),
  unsure: z.boolean().default(false).describe(
    "An object may have been made that nobody has the id of",
  ),
  reason: z.string().max(500).optional(),
  retryAt: z.iso.datetime().optional().describe("Not before this"),
});

/** What an item shows outside, and whether it does. */
export const model = {
  type: "@swamp/factory/outputs",
  version: "2026.12.31.1",
  upgrades: [{
    toVersion: "2026.12.24.2",
    description:
      "Nothing changes here; the README says which item takes its notes by itself",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "render, begin and record work on a remote worker; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "begin tells an output how an unsure attempt ended; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "record takes the late result of an attempt that was given up, and inspect and inspected serve reconcile; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.6",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.7",
    description: "Only the description and the README change",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.28.1",
    description:
      "A new object's marker is this factory's alone, and one that was made before keeps its own. After an attempt that was cut off just before this version there can be a second object. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "An item that had the name before is not in a new object's marker; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.1",
    description:
      "render leaves the item alone when nothing changed, so it also works while the item waits for an approval; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    state: kept("What each purpose should show, and does", StateSchema),
    reported: kept("Which of it the item has notes about", ReportedSchema),
    settings: kept("The settings in force", PinnedSettingsSchema),
    attempt: {
      description: "What begin answered last for a purpose",
      schema: AttemptSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    inspection: {
      description: "What inspect answered last for a purpose",
      schema: InspectionSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
    reconciled: {
      ...kept("What reconcile last found of a purpose", ReconciledSchema),
      garbageCollection: 10,
    },
    view: {
      description: "What show returns",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    prepare: {
      description: "Make the ledger known to swamp. Saves nothing",
      arguments: z.object({}),
      // Its first run ends sooner this way, and a kill during a first run can
      // strand the name until the data is pruned (swamp-club#6370).
      execute: () => Promise.resolve(done()),
    },
    open: {
      description: "Give the ledger its settings, before anything is rendered",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: OutputsContext,
      ) => {
        itemOf(context);
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          await context.readResource(STATE) !== null,
        );
        return done();
      }),
    },
    render: {
      description:
        "Work out what each purpose should show, from the item as it is now. What has not changed is left alone",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: OutputsContext) => {
        const { settings, settingsVersion } = await current(context);
        const view = await show(context);
        const { item: name, title, state, fields, links, notes } = view;
        const attribution = attributionFrom(context);
        const variables = {
          item: { name, title: title ?? "", state: state ?? "", fields, links },
          // Never its own, or every delivery would change what to deliver.
          notes: Object.fromEntries(
            Object.entries(notes).flatMap(([name, note]) =>
              note.current && note.summary && note.source !== LEDGER
                ? [[name.slice("note-".length).replaceAll("-", "_"), {
                  ...note.summary,
                }]]
                : []
            ),
          ),
        };
        for (const [purpose, wanted] of Object.entries(settings.purposes)) {
          const made = await render(context, wanted, variables);
          if (!made) continue;
          // Read again each time, since the last one saved it.
          const all = await stateOf(context);
          const before = Object.hasOwn(all.purposes, purpose)
            ? all.purposes[purpose]
            : undefined;
          // An item that waits for an approval refuses `advance`, and needs
          // none for what it has already. The view from before the loop will do:
          // if the item has moved on since, it refuses the note.
          if (
            before && before.digest === made.digest &&
            before.subject === view.subjects[`${KIND}${purpose}`]
          ) {
            await report(context, settings, purpose, before);
            continue;
          }
          // First, so what was said of the last version is void before this one
          // is saved.
          const subject = await advanceSubject(
            context,
            name,
            `${KIND}${purpose}`,
            made.digest,
          );
          if (before?.subject === formatSubject(subject)) {
            await report(context, settings, purpose, before);
            continue;
          }
          const now = new Date().toISOString();
          const isShown = before?.shown === made.digest;
          const it: PurposeState = {
            id: null,
            replaced: [],
            made: 0,
            others: [],
            isLate: false,
            givenUp: [],
            shown: null,
            deliveredAt: null,
            unsure: false,
            attempt: null,
            attempts: 0,
            ...before,
            ...attribution,
            settingsVersion,
            revision: (before?.revision ?? 0) + 1,
            subject: formatSubject(subject),
            digest: made.digest,
            content: "content" in made ? made.content : undefined,
            renderedAt: now,
            tries: 0,
            nextAt: null,
            behindSince: isShown ? null : before?.behindSince ?? now,
            stuck: "failure" in made,
            reason: "failure" in made ? made.failure : null,
          };
          await saveAndNote(context, LEDGER, subject, async () => {
            await keepSettings(context, SettingsSchema, attribution);
            await save(context, all, purpose, it);
            return judge(settings, purpose, it);
          });
          await reported(context, purpose, it);
        }
        return done();
      }),
    },
    begin: {
      description:
        "Start an attempt to deliver a purpose, if one is due. Only its output calls this",
      arguments: PurposeArgument.extend({
        budgetSeconds: z.number().positive().max(300).describe(
          "How long its requests can take in all",
        ),
      }),
      execute: async (
        { purpose, budgetSeconds }: { purpose: string; budgetSeconds: number },
        context: OutputsContext,
      ) => {
        const { settings } = await current(context);
        requireOutput(context, settings, purpose);
        const answer = async (attempt: z.input<typeof AttemptSchema>) =>
          done(
            await context.writeResource("attempt", `attempt-${purpose}`, {
              ...attempt,
            }),
          );
        const not = (why: string) => answer({ purpose, go: false, why });
        const state = await stateOf(context);
        if (!Object.hasOwn(state.purposes, purpose)) {
          return not("nothing was rendered yet");
        }
        const it = state.purposes[purpose];
        // A kill may have come between what was saved and its note.
        if (!await reportIfCurrent(context, settings, purpose, it)) {
          return not("a newer version is not rendered yet");
        }
        const now = new Date();
        const isBefore = (time: string) => now < new Date(time);
        if (needsLook(it)) return not("it is stuck");
        if (isDelivered(it)) return not("it is delivered");
        if (it.stuck || !it.content) return not("it is stuck");
        if (it.nextAt && isBefore(it.nextAt)) return not("it is not due yet");
        // Swamp runs one method of an output at a time, so one that never said
        // how it went was cut off. What it sent may still be on its way.
        if (it.attempt && isBefore(it.attempt.until)) {
          return not("the last attempt was cut off, and may still land");
        }
        if (it.isLate) {
          // This one was cut off as well.
          const over = {
            ...giveUp(it),
            revision: it.revision + 1,
            unsure: true,
          };
          await save(context, state, purpose, over);
          await reportIfCurrent(context, settings, purpose, over);
          return not("it is stuck");
        }
        const unsure = it.unsure || it.attempt !== null;
        const because = it.attempt !== null
          ? "the last run was killed before it could say how it went"
          : it.reason;
        if (it.tries >= TRIES) {
          const stuck = {
            ...giveUp(it),
            revision: it.revision + 1,
            unsure,
            stuck: true,
            reason: `${TRIES} tries were cut off`,
          };
          await save(context, state, purpose, stuck);
          await reportIfCurrent(context, settings, purpose, stuck);
          return not("it is stuck");
        }
        const number = it.attempts + 1;
        const unique = await uniqueOf(context, settings, it);
        await save(context, state, purpose, {
          ...giveUp(it),
          unique,
          // From here on, nobody can say what the object shows.
          shown: null,
          unsure,
          attempts: number,
          tries: it.tries + 1,
          attempt: {
            number,
            digest: it.digest,
            startedAt: now.toISOString(),
            until: new Date(
              now.getTime() + (budgetSeconds + SLACK_SECONDS) * 1000,
            ).toISOString(),
          },
        });
        return answer({
          purpose,
          go: true,
          number,
          content: it.content,
          id: it.id,
          marker: await markerOf(context, purpose, { unique }, it.made),
          ownMarker: it.id === null
            ? null
            : await ownMarkerOf(context, purpose, it),
          unique: unique !== undefined,
          unsure,
          ...(unsure && because ? { because } : {}),
        });
      },
    },
    record: {
      description: "Save how an attempt went. Only its output calls this",
      arguments: ResultSchema,
      execute: reportsKept(async (
        args: z.infer<typeof ResultSchema>,
        context: OutputsContext,
      ) => {
        const { purpose, number, outcome, id, unsure, reason, retryAt } = args;
        const { settings } = await current(context);
        requireOutput(context, settings, purpose);
        const state = await stateOf(context);
        const before = rendered(state, purpose);
        const { attempt } = before;
        if (before.givenUp.some((one) => one.number === number)) {
          const late = withLate(before, args);
          await save(context, state, purpose, late);
          await reportIfCurrent(context, settings, purpose, late);
          return done();
        }
        if (attempt?.number !== number) {
          throw new FactoryError(
            "receipt_invalid",
            `Attempt ${number} at "${purpose}" is not the one under way`,
          );
        }
        if (outcome === "delivered" && !(id ?? before.id)) {
          throw new FactoryError(
            "data_invalid",
            `"${purpose}" cannot be delivered without the object's id`,
          );
        }
        const now = new Date().toISOString();
        const isNew = id !== undefined && id !== before.id;
        const it: PurposeState = {
          ...before,
          revision: before.revision + 1,
          attempt: null,
          unsure,
          id: id ?? before.id,
          made: before.made + (isNew ? 1 : 0),
          ...(isNew
            ? {
              idMade: before.made,
              idMarker: await markerOf(context, purpose, before, before.made),
            }
            : {}),
          others: before.others.filter((other) =>
            other.id !== (id ?? before.id)
          ),
          replaced: isNew && before.id
            ? [...before.replaced, before.id].slice(-REPLACED)
            : before.replaced,
        };
        // The content may have changed while the last version was on its way.
        const isCurrent = attempt.digest === before.digest;
        if (outcome === "delivered") {
          it.shown = attempt.digest;
          it.deliveredAt = now;
          if (isCurrent) {
            Object.assign(it, {
              tries: 0,
              nextAt: null,
              behindSince: null,
              reason: null,
              stuck: false,
            });
          }
        } else if (isCurrent) {
          const isOver = outcome === "refused" || it.tries >= TRIES;
          const wait = Math.min(2 ** (it.tries - 1), LONGEST_WAIT_MINUTES);
          it.stuck = isOver;
          it.reason = reason ?? "it gave no reason";
          it.nextAt = isOver ? null : retryAt ?? minutesFromNow(wait);
        }
        // Before the note, unlike elsewhere: an id must never be lost, and the
        // note can only be too gloomy meanwhile.
        await save(context, state, purpose, it);
        await reportIfCurrent(context, settings, purpose, it);
        return done();
      }),
    },
    inspect: {
      description:
        "Say what a delivered object should show, for reconcile to compare. Only its output calls this",
      arguments: PurposeArgument,
      execute: async (
        { purpose }: { purpose: string },
        context: OutputsContext,
      ) => {
        const { settings } = await current(context);
        requireOutput(context, settings, purpose);
        const answer = async (
          inspection: Omit<z.infer<typeof InspectionSchema>, "purpose">,
        ) =>
          done(
            await context.writeResource("inspection", `inspection-${purpose}`, {
              purpose,
              ...inspection,
            }),
          );
        const { purposes } = await stateOf(context);
        if (!Object.hasOwn(purposes, purpose)) {
          return answer({ go: false, why: "nothing was rendered yet" });
        }
        const it = purposes[purpose];
        const { state, reason } = judge(settings, purpose, it).summary;
        if (state !== "delivered" || it.id === null || !it.content) {
          await saveReconciled(context, settings, purpose, it, {
            found: "not_asked",
            did: state === "stuck" ? "needs_person" : "nothing",
            reason,
          });
          return answer({ go: false, why: `it is ${state}` });
        }
        return answer({
          go: true,
          revision: it.revision,
          content: it.content,
          id: it.id,
          marker: await ownMarkerOf(context, purpose, it),
        });
      },
    },
    inspected: {
      description:
        "Save what reconcile found at the target. Only its output calls this",
      arguments: PurposeArgument.extend({
        revision: z.number().int().describe("As inspect gave it"),
        found: z.enum(["same", "different", "gone", "unknown"]),
        reason: z.string().max(500).optional(),
        restore: z.boolean().default(false).describe(
          "Put the content back once when the object shows something else",
        ),
      }),
      execute: reportsKept(async (
        { purpose, revision, found, reason, restore }: {
          purpose: string;
          revision: number;
          found: "same" | "different" | "gone" | "unknown";
          reason?: string;
          restore: boolean;
        },
        context: OutputsContext,
      ) => {
        const { settings } = await current(context);
        requireOutput(context, settings, purpose);
        const state = await stateOf(context);
        const before = rendered(state, purpose);
        const says = async (
          it: PurposeState,
          report: Parameters<typeof saveReconciled>[4],
        ) => {
          if (it !== before) {
            await save(context, state, purpose, it);
            await reportIfCurrent(context, settings, purpose, it);
          }
          await saveReconciled(context, settings, purpose, it, report);
          return done();
        };
        // What was seen is about something else by now.
        if (before.revision !== revision || before.attempt) {
          return says(before, {
            found: "unknown",
            did: "nothing",
            reason: "it changed while the target was asked",
          });
        }
        if (found === "same" || found === "unknown") {
          return says(before, {
            found,
            did: "nothing",
            reason: reason ?? null,
          });
        }
        const changed = {
          ...before,
          revision: revision + 1,
          shown: null,
          behindSince: new Date().toISOString(),
        };
        if (found === "gone") {
          const why =
            "the object is gone from the target. Use retry to make another";
          return says({ ...changed, stuck: true, reason: why }, {
            found,
            did: "needs_person",
            reason: why,
          });
        }
        if (!restore) {
          return says(before, {
            found,
            did: "nothing",
            reason:
              "the object shows something else, and the settings do not say to put it back",
          });
        }
        if (before.restored === before.digest) {
          const why =
            "the object shows something else again, after it was put back once. Use retry to put it back";
          return says({ ...changed, stuck: true, reason: why }, {
            found,
            did: "needs_person",
            reason: why,
          });
        }
        return says({
          ...changed,
          restored: before.digest,
          tries: 0,
          nextAt: null,
        }, {
          found,
          did: "will_edit",
          reason: "the next delivery puts the content back",
        });
      }),
    },
    retry: {
      description:
        "Deliver a purpose again now: one that is stuck, or a delivered one somebody changed outside",
      arguments: PurposeArgument.extend({
        id: z.string().min(1).max(500).optional().describe(
          "The object to use from now on, when you found it yourself",
        ),
        looked: z.boolean().default(false).describe(
          "You looked, and an attempt that was cut off left no object",
        ),
      }),
      execute: reportsKept(async (
        { purpose, id, looked }: {
          purpose: string;
          id?: string;
          looked: boolean;
        },
        context: OutputsContext,
      ) => {
        const { settings } = await current(context);
        const state = await stateOf(context);
        const before = rendered(state, purpose);
        if (!before.content) {
          throw new FactoryError(
            "data_invalid",
            `There is nothing to deliver for "${purpose}": ${before.reason}`,
          );
        }
        const { attempt } = before;
        if (attempt && Date.now() < +new Date(attempt.until)) {
          throw new FactoryError(
            "not_allowed",
            `An attempt at "${purpose}" may still be under way until ${attempt.until}`,
          );
        }
        const mayHaveAny = before.id !== null || before.others.length > 0;
        if (before.isLate && id === undefined && (mayHaveAny || !looked)) {
          throw new FactoryError(
            "not_allowed",
            `Look first: ${lateReason(before)}`,
          );
        }
        const isNew = id !== undefined && id !== before.id;
        const isUnsure = before.unsure || before.isLate ||
          attempt !== null;
        const isSettled = looked || id !== undefined;
        const known = [
          ...(before.id === null ? [] : [before.id]),
          ...before.others.map((other) => other.id),
        ];
        const idMade = before.others.find((other) => other.id === id)?.made ??
          before.made;
        const it: PurposeState = {
          ...giveUp(before),
          revision: before.revision + 1,
          shown: null,
          unsure: isUnsure && !isSettled,
          id: id ?? before.id,
          // A new marker, so a target does not answer with one that is gone.
          made: before.made + (isNew || (isUnsure && isSettled) ? 1 : 0),
          idMade: isNew
            ? idMade
            : before.id === null
            ? undefined
            : before.idMade ?? before.made - 1,
          idMarker: isNew
            ? await markerOf(context, purpose, before, idMade)
            : before.idMarker,
          others: [],
          isLate: false,
          replaced: id === undefined ? before.replaced : [
            ...before.replaced.filter((old) => old !== id),
            ...known.filter((old) => old !== id),
          ].slice(-REPLACED),
          tries: 0,
          nextAt: null,
          restored: undefined,
          behindSince: before.behindSince ?? new Date().toISOString(),
          stuck: false,
          reason: null,
        };
        await saveAndNote(
          context,
          LEDGER,
          parseSubject(it.subject),
          async () => {
            await save(context, state, purpose, it);
            return judge(settings, purpose, it);
          },
        );
        await reported(context, purpose, it);
        return done();
      }),
    },
    summary: {
      description: "Write a note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: OutputsContext) => {
          const subject = parseOwnSubject(
            args.subject,
            context.definition.name,
            LEDGER,
          );
          const { settings } = await current(context);
          const purpose = subject.kind.slice(KIND.length);
          const it = rendered(await stateOf(context), purpose);
          if (it.subject !== args.subject) {
            throw new FactoryError(
              "subject_not_current",
              `"${args.subject}" is not what "${purpose}" should show now`,
            );
          }
          await writeNote(
            context,
            LEDGER,
            subject,
            judge(settings, purpose, it),
          );
          await reported(context, purpose, it);
          return done();
        },
      ),
    },
    repin: {
      description:
        "Change the settings. What should be shown changes at the next render",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: OutputsContext,
      ) => {
        compileComplete(context, parseSettings(SettingsSchema, args.settings));
        const { purposes } = await stateOf(context);
        const attribution = attributionFrom(context);
        await requireSavableSettings(
          context,
          SettingsSchema,
          args.settings,
          attribution,
        );
        await saveAndNoteAll(
          context,
          LEDGER,
          Object.values(purposes).map(({ subject }) => parseSubject(subject)),
          async () => {
            const { settings } = await repinSettings(
              context,
              SettingsSchema,
              compileComplete,
              args.settings,
              attribution,
            );
            return ({ kind }) => {
              const purpose = kind.slice(KIND.length);
              return Promise.resolve(
                judge(settings, purpose, purposes[purpose]),
              );
            };
          },
        );
        return done();
      }),
    },
    show: {
      description: "What each purpose should show, and whether it does",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: OutputsContext) => {
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const { purposes } = await stateOf(context);
        return done(
          await context.writeResource("view", "view-main", {
            ledger: LEDGER,
            item: itemOf(context),
            settingsVersion,
            subjects: Object.entries(purposes).map(([purpose, it]) => ({
              subject: it.subject,
              entries: [it],
              summary: judge(settings, purpose, it).summary,
            })),
          }),
        );
      },
    },
  },
};
