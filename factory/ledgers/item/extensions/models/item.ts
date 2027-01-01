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
  attributionFrom,
  AttributionSchema,
  type By,
  BySchema,
} from "./_lib/factory/by.ts";
import type {
  CallerContext,
  InitiatorContext,
  ProcessContext,
  ReadContext,
  ResourceHandle,
  WriteContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import { requireProcess } from "./_lib/factory/lifecycle.ts";
import {
  removeOldTrials,
  requireSavable,
  SETTINGS_NAME,
} from "./_lib/factory/settings.ts";
import {
  currentSubjectName,
  type Note,
  noteAbout,
  noteName,
  NoteSchema,
  voidNote,
} from "./_lib/factory/note.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseSubject,
} from "./_lib/factory/subject.ts";
import { TeamData, TeamSchemaSchema } from "./_lib/factory/team_data.ts";

/** The kit's own ledgers, whose notes every item takes. */
const KIT_LEDGERS = [
  "@swamp/factory/findings",
  "@swamp/factory/evidence",
  "@swamp/factory/decision",
  "@swamp/factory/plan",
  "@swamp/factory/signals",
  "@swamp/factory/outputs",
  "@swamp/factory/outcome",
  "@swamp/factory/approval",
  "@swamp/factory/attestation",
];

/** Its note says which subjects it covers, also of other kinds than its own. */
const ATTESTATION = "attestation";
const SubjectsSchema = z.record(z.string(), z.string());
/**
 * `voidsCovered` tells the attestation ledger that this item voids the note
 * when anything it covers moves on. One from before that does not say so.
 */
const StoredNoteSchema = NoteSchema.extend({
  voidsCovered: z.literal(true).optional(),
});
const subjectsOf = (summary: Record<string, unknown> | undefined) =>
  summary?.subjects === undefined ? {} : SubjectsSchema.parse(summary.subjects);

/** The kit's one ledger per resource, not per item: named `lease-<resource>`. */
const LEASE = "@swamp/factory/lease";
const isLeaseName = (source: string) => /^lease(-|$)/.test(source);

/** As swamp writes a type, so an entry in another form cannot go unnoticed. */
const TypeName = z.string().regex(
  /^@?[a-z0-9_-]+(\/[a-z0-9_-]+)*$/,
  "a type as swamp shows it, in lowercase, such as @local/review",
);

const SettingsSchema = z.object({
  /** The team's own fields; the ones it requires must be given to `open`. */
  fieldsSchema: TeamSchemaSchema.optional(),
  /** The team's own ledger types, whose notes it takes besides the kit's. */
  noteSources: z.array(TypeName).optional(),
  /** The leases it may hold, such as `lease-acme-42`. It hears from no other. */
  leases: z.array(
    z.string().regex(
      /^lease(-[a-z0-9]+)+$/,
      "a lease's full name, such as lease-acme-42",
    ),
  ).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const Fields = z.record(z.string(), z.unknown());

const SourceSchema = z.object({
  /** Which system it came from, such as `github`. */
  slot: z.string().min(1),
  /** What it is called there. */
  ref: z.string().min(1),
  url: z.string().optional(),
}).strict();

const ItemSchema = z.object({
  title: z.string(),
  source: SourceSchema.optional(),
  createdBy: AttributionSchema,
  fields: Fields,
  fieldsSchemaVersion: z.string().optional(),
  openedAt: z.string(),
});
type Item = z.infer<typeof ItemSchema>;

const LinkSchema = AttributionSchema.extend({
  /** What the other thing is to this item: `duplicate_of`, `child`. */
  rel: z.string(),
  to: z.string(),
  url: z.string().optional(),
  at: z.string(),
});
const LinksSchema = z.object({ links: z.array(LinkSchema) });

const CurrentSchema = z.object({
  kind: z.string(),
  digest: z.string(),
  round: z.number().int().min(1),
  subject: z.string(),
  /** When its round started. One from before 2026.12.23.5 has none. */
  at: z.string().optional(),
});

/** Which ledgers have written a note about each kind of subject. */
const IndexSchema = z.object({
  kinds: z.record(z.string(), z.array(z.string())),
  /** The type that wrote each note, by the note's name. */
  writers: z.record(z.string(), z.string()).default({}),
});
type Index = z.infer<typeof IndexSchema>;

/** The parts of swamp's repositories that say who wrote an older note. */
interface Repositories {
  readonly modelType?: unknown;
  readonly modelId?: string;
  readonly definitionRepository?: {
    findByNameGlobal(
      name: string,
    ): Promise<
      { definition: { id: string }; type: { normalized: string } } | null
    >;
  };
  readonly dataRepository?: {
    getContent(
      type: unknown,
      modelId: string,
      name: string,
    ): Promise<Uint8Array | null>;
    listVersions(
      type: unknown,
      modelId: string,
      name: string,
    ): Promise<number[]>;
    findByName(
      type: unknown,
      modelId: string,
      name: string,
      version?: number,
    ): Promise<{ createdAt: Date } | null>;
  };
}

/** The team's ledger types and leases in force. */
const SourcesSchema = AttributionSchema.extend({
  noteSources: z.array(z.string()),
  /** One from before 2026.12.23.6 has none. */
  leases: z.array(z.string()).default([]),
  at: z.string(),
});

interface ItemContext
  extends
    CallerContext,
    InitiatorContext,
    ProcessContext,
    ReadContext,
    WriteContext,
    Repositories {
  globalArgs: Settings;
  definition: { name: string };
}

/** Pre-flight checks get no way to read or write records but this. */
interface CheckContext extends Repositories {
  methodName: string;
  definition: { name: string };
}

const ITEM = "item-main";
const LINKS = "links-main";
const INDEX = "index-main";
const SOURCES = "settings-main";

async function indexOf(context: ReadContext): Promise<Index> {
  const stored = await context.readResource(INDEX);
  return stored ? IndexSchema.parse(stored) : { kinds: {}, writers: {} };
}

interface Sources {
  readonly noteSources: string[];
  readonly leases: string[];
}

/** Every ledger type, and every lease, whose notes the item takes. */
async function sourcesOf(context: ReadContext): Promise<Sources> {
  const stored = await context.readResource(SOURCES);
  // Not the creation settings: a run by type can bring its own.
  const team = stored ? SourcesSchema.parse(stored) : undefined;
  return {
    // Once each: an item may have saved a type before it was the kit's.
    noteSources: [...new Set([...KIT_LEDGERS, ...(team?.noteSources ?? [])])],
    leases: team?.leases ?? [],
  };
}

async function saveSources(context: ItemContext): Promise<ResourceHandle> {
  const record = {
    ...attributionFrom(context),
    noteSources: context.globalArgs.noteSources ?? [],
    leases: context.globalArgs.leases ?? [],
    at: new Date().toISOString(),
  };
  await removeOldTrials(context);
  await requireSavable(
    context,
    record,
    ["noteSources", "leases"],
    "They are names, and hold no secret",
  );
  return context.writeResource("settings", SOURCES, record);
}

/** Saves the team's ledger types and leases, unless the item already has some. */
async function keepSources(context: ItemContext): Promise<void> {
  if (!await context.readResource(SOURCES)) await saveSources(context);
}

/** Why a note from this source, written by this behavior, does not count. */
function refusalOf(
  { noteSources, leases }: Sources,
  item: string,
  source: string,
  writer: { modelType: string; modelName: string },
): string | undefined {
  const { modelType, modelName } = writer;
  if (isLeaseName(source) || modelType === LEASE) {
    if (modelType !== LEASE || modelName !== source) {
      return `a note from "${source}" must come from the "${LEASE}" of that name, not "${modelName}" of "${modelType}"`;
    }
    return leases.includes(source)
      ? undefined
      : `"${source}" is not in the item's leases`;
  }
  if (!noteSources.includes(modelType)) {
    return `this item takes none from "${modelType}". A team's own ledger type must be in the item's noteSources`;
  }
  const kit = `@swamp/factory/${source}`;
  if (KIT_LEDGERS.includes(kit) && modelType !== kit) {
    return `"${source}" is the name of the kit's own ledger, "${kit}". Give yours another`;
  }
  const name = ledgerInstanceName(item, source);
  return modelName === name
    ? undefined
    : `a note from "${source}" must come from "${name}", not "${modelName}"`;
}

/**
 * Lets only a ledger write a note, and only its own: gates believe what notes
 * say. Swamp says who calls, and no argument can change that.
 */
async function requireLedger(
  context: ItemContext,
  source: string,
): Promise<string> {
  const caller = context.calledBy;
  const why = caller
    ? refusalOf(
      await sourcesOf(context),
      context.definition.name,
      source,
      caller,
    )
    : "only a ledger may write one, by calling the item from its own method. Record it on the ledger instead";
  if (why !== undefined) {
    throw new FactoryError(
      "note_source_refused",
      `The note is refused: ${why}`,
    );
  }
  return caller!.modelType;
}

/**
 * The type that must have written a note from before the item kept that: the
 * one its ledger has now, unless that ledger came after the note. Undefined
 * when nobody can say, and then the note does not count.
 */
async function writerOf(
  { definitionRepository, dataRepository }: Repositories,
  ledger: string,
  note: Note,
): Promise<string | undefined> {
  const found = await definitionRepository?.findByNameGlobal(ledger);
  if (!found || !dataRepository) return undefined;
  const { type, definition: { id } } = found;
  const versions = await dataRepository.listVersions(type, id, SETTINGS_NAME);
  if (versions.length > 0) {
    const oldest = Math.min(...versions);
    const opened = await dataRepository
      .findByName(type, id, SETTINGS_NAME, oldest);
    if (opened && +opened.createdAt > +new Date(note.createdAt)) {
      return undefined;
    }
  }
  return type.normalized;
}

interface Judged {
  readonly name: string;
  readonly note: Note;
  /** The type that wrote it, when that is known. */
  readonly writer?: string;
  /** Set when it must not count: its source is no longer one of the item's. */
  readonly refusal?: string;
}

/** Every note, and whether it may still count. */
async function judgedNotes(
  context: ReadContext & Repositories,
  item: string,
): Promise<Judged[]> {
  const { kinds, writers } = await indexOf(context);
  const sources = await sourcesOf(context);
  const judged: Judged[] = [];
  for (const [kind, names] of Object.entries(kinds)) {
    for (const source of names) {
      const name = noteName(source, kind);
      const stored = await context.readResource(name);
      if (!stored) continue;
      const note = NoteSchema.parse(stored);
      // One that is void already says nothing.
      if (!note.current) {
        judged.push({ name, note });
        continue;
      }
      const ledger = isLeaseName(source)
        ? source
        : ledgerInstanceName(item, source);
      const writer = writers[name] ?? await writerOf(context, ledger, note);
      const refusal = writer === undefined
        ? `nobody can say that the "${ledger}" there is now wrote it`
        : refusalOf(sources, item, source, {
          modelType: writer,
          modelName: ledger,
        });
      judged.push({ name, note, writer, refusal });
    }
  }
  return judged;
}

/**
 * Voids every note that must not count any more. Each method that writes to
 * the item does it, so a source that is taken away, or that a new version of
 * the item refuses, soon says nothing. The check `noteSources` keeps the gates
 * shut until then.
 */
async function voidRefused(context: ItemContext): Promise<ResourceHandle[]> {
  const handles: ResourceHandle[] = [];
  const known: Index["writers"] = {};
  const { kinds, writers } = await indexOf(context);
  for (
    const { name, note, writer, refusal } of await judgedNotes(
      context,
      context.definition.name,
    )
  ) {
    if (refusal !== undefined) {
      handles.push(await context.writeResource("note", name, voidNote(note)));
    } else if (writer !== undefined && writers[name] === undefined) {
      known[name] = writer;
    }
  }
  if (Object.keys(known).length > 0) {
    await context.writeResource("index", INDEX, {
      kinds,
      writers: { ...writers, ...known },
    });
  }
  return handles;
}

/**
 * The methods that every process lists for its ledgers. They neither move the
 * item nor have a condition, which `process@1` checks, so they may run while a
 * refused note is there, and void it. So may `repin`, which can allow it again.
 */
const HOUSEKEEPING = ["note", "link", "set_field", "advance", "repin"];

/** Reads records where swamp gives a check no `readResource`. */
function reading(context: CheckContext): ReadContext & Repositories {
  const { dataRepository, modelType, modelId } = context;
  return {
    ...context,
    readResource: async (name) => {
      const bytes = await dataRepository!.getContent(modelType, modelId!, name);
      return bytes ? JSON.parse(new TextDecoder().decode(bytes)) : null;
    },
  };
}

async function opened(context: ItemContext): Promise<Item> {
  const stored = await context.readResource(ITEM);
  if (!stored) {
    throw new FactoryError(
      "item_not_open",
      `"${context.definition.name}" has not been opened`,
    );
  }
  return ItemSchema.parse(stored);
}

/** The item with these fields, once they pass the team's schema. */
function withFields(
  item: Omit<Item, "fields" | "fieldsSchemaVersion">,
  fields: Record<string, unknown>,
  settings: Settings,
): Item {
  const version = TeamData.compile({ dataSchema: settings.fieldsSchema })
    .validate(fields);
  return {
    ...item,
    fields,
    ...(version ? { fieldsSchemaVersion: version } : {}),
  };
}

/** Everything a person or an app wants to know about the item. */
async function view(context: ItemContext) {
  const item = await context.readResource(ITEM);
  const links = await context.readResource(LINKS);
  const subjects: Record<string, string> = {};
  const notes: Record<string, Note> = {};
  for (const kind of Object.keys((await indexOf(context)).kinds)) {
    const current = await context.readResource(currentSubjectName(kind));
    if (current) subjects[kind] = CurrentSchema.parse(current).subject;
  }
  const { name: itself } = context.definition;
  for (const { name, note, refusal } of await judgedNotes(context, itself)) {
    notes[name] = refusal === undefined ? note : voidNote(note);
  }
  return {
    item: context.definition.name,
    state: context.lifecycle?.state ?? null,
    ...(item ? ItemSchema.parse(item) : {}),
    links: links ? LinksSchema.parse(links).links : [],
    subjects,
    notes,
    ...await sourcesOf(context),
  };
}

const done = (...dataHandles: ResourceHandle[]) => ({ dataHandles });

/**
 * The thing moving through a factory. It has no states of its own: a process
 * attaches a lifecycle to it, whose gates read the notes ledgers write here.
 * It calls no ledger, so two locks are never taken in opposite orders.
 */
export const model = {
  type: "@swamp/factory/item",
  version: "2027.01.01.1",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description: "noteSources lists a team's own ledger types; none by default",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "Takes notes from @swamp/factory/decision, which reserves the name decision; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.4",
    description: "Nothing changes here; the shared code it comes with is newer",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.5",
    description:
      "Takes notes from @swamp/factory/plan, which reserves the name plan, and says since when a version is current; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.6",
    description:
      "leases lists the leases it takes notes from, none by default, which reserves names that start with lease-",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description:
      "Takes notes from @swamp/factory/signals and @swamp/factory/outputs, which reserves the names signals and outputs: a ledger of your own with either name must get another. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.2",
    description:
      "Nothing changes here; the shared code it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "A note stops counting once the item no longer takes notes from its ledger; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "Note sources and leases that swamp would save with *** in place of a secret are refused. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description: "Only the description and the README change",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.6",
    description:
      "Nothing changes here; published again so that the registry shows the type of more arguments",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.5",
    description:
      "Takes notes from @swamp/factory/outcome, which reserves the name outcome: a ledger of your own with that name is refused until you rename it. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.6",
    description:
      "Takes notes from @swamp/factory/approval, which reserves the name approval: a ledger of your own with that name must get another. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.1",
    description:
      "Takes notes from @swamp/factory/attestation, which reserves the name attestation: a ledger of your own with that name is refused until you rename it. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.1",
    description: "Only the README changes; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    item: kept("The item: its title, source and fields", ItemSchema),
    links: kept("What the item is linked to", LinksSchema),
    subject: kept("The current version of one kind of subject", CurrentSchema),
    note: kept(
      "One ledger's summary about one kind of subject",
      StoredNoteSchema,
    ),
    index: kept("The kinds of subject and who wrote about each", IndexSchema),
    settings: kept(
      "The team's ledger types and leases in force",
      SourcesSchema,
    ),
    view: {
      description: "What show and summary return",
      schema: Fields,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: {
    noteSources: {
      description:
        "No note counts whose ledger the item no longer takes notes from",
      execute: async (context: CheckContext) => {
        if (HOUSEKEEPING.includes(context.methodName)) return { pass: true };
        const item = context.definition.name;
        const errors = (await judgedNotes(reading(context), item)).flatMap(
          ({ name, refusal }) =>
            refusal === undefined
              ? []
              : [`"${name}" does not count any more: ${refusal}`],
        );
        return errors.length === 0 ? { pass: true } : {
          pass: false,
          errors: [
            ...errors,
            `Run summary on one of the ledgers of "${item}", such as "${item}-findings". That voids it, and gates then judge without it`,
          ],
        };
      },
    },
    settings: {
      description: "The team's schema for the item's fields is valid",
      execute: (context: { globalArgs: Settings }) => {
        try {
          TeamData.compile({ dataSchema: context.globalArgs.fieldsSchema });
          return Promise.resolve({ pass: true });
        } catch (error) {
          return Promise.resolve({
            pass: false,
            errors: [(error as Error).message],
          });
        }
      },
    },
  },
  methods: {
    open: {
      description: "Start the item: the first transition of its process",
      arguments: z.object({
        title: z.string().min(1),
        source: SourceSchema.optional(),
        createdBy: BySchema.optional().describe(
          "Who asked for it, when that is not who runs this",
        ),
        fields: Fields.optional(),
      }),
      execute: async (
        args: {
          title: string;
          source?: z.infer<typeof SourceSchema>;
          createdBy?: By;
          fields?: Record<string, unknown>;
        },
        context: ItemContext,
      ) => {
        requireProcess(context);
        // It may write over an open item: a try that saved and then failed must
        // be able to run again. The process says when open may run.
        const item = withFields(
          {
            title: args.title,
            ...(args.source ? { source: args.source } : {}),
            createdBy: attributionFrom(context, args.createdBy),
            openedAt: new Date().toISOString(),
          },
          args.fields ?? {},
          context.globalArgs,
        );
        await keepSources(context);
        return done(await context.writeResource("item", ITEM, item));
      },
    },
    advance: {
      description:
        "Make a version of something the current one, which voids the notes about the last",
      arguments: z.object({
        kind: z.string(),
        digest: z.string(),
        newRound: z.boolean().optional().describe(
          "Start a new round even when the digest is the current one",
        ),
      }),
      execute: async (
        args: { kind: string; digest: string; newRound?: boolean },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const { kind, digest } = args;
        const name = currentSubjectName(kind);
        const stored = await context.readResource(name);
        const current = stored ? CurrentSchema.parse(stored) : undefined;
        if (current?.digest === digest && !args.newRound) {
          await keepSources(context);
          const voided = await voidRefused(context);
          // Written again only so the caller gets the subject back.
          return done(
            await context.writeResource("subject", name, current),
            ...voided,
          );
        }
        const round = (current?.round ?? 0) + 1;
        const subject = formatSubject({
          kind,
          id: context.definition.name,
          digest,
          round,
        });
        await keepSources(context);
        // The notes go first: if this stops half way, gates are closed rather
        // than open on what was said about the last version.
        const handles = await voidRefused(context);
        const { kinds, writers } = await indexOf(context);
        const about = (kinds[kind] ?? []).map((source) =>
          noteName(source, kind)
        );
        for (const [other, sources] of Object.entries(kinds)) {
          if (other === kind || !sources.includes(ATTESTATION)) continue;
          const name = noteName(ATTESTATION, other);
          const note = await context.readResource(name);
          const { summary } = note ? NoteSchema.parse(note) : {};
          if (Object.hasOwn(subjectsOf(summary), kind)) about.push(name);
        }
        for (const name of about) {
          const note = await context.readResource(name);
          if (!note) continue;
          handles.push(
            await context.writeResource(
              "note",
              name,
              voidNote(NoteSchema.parse(note)),
            ),
          );
        }
        if (!Object.hasOwn(kinds, kind)) {
          await context.writeResource("index", INDEX, {
            kinds: { ...kinds, [kind]: [] },
            writers,
          });
        }
        const at = new Date().toISOString();
        const next = { kind, digest, round, subject, at };
        return done(
          await context.writeResource("subject", name, next),
          ...handles,
        );
      },
    },
    note: {
      description:
        "Store a ledger's summary for gates to read. Ledgers call this, people do not",
      arguments: z.object({
        source: z.string().describe("The ledger's name"),
        subject: z.string(),
        summary: Fields.optional().describe(
          "Left out while the ledger is still writing",
        ),
        judgedAt: z.iso.datetime().nullable().optional(),
      }),
      execute: async (
        args: {
          source: string;
          subject: string;
          summary?: Record<string, unknown>;
          judgedAt?: string | null;
        },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const subject = parseSubject(args.subject);
        const name = noteName(args.source, subject.kind);
        const writer = await requireLedger(context, args.source);
        const current = await context.readResource(
          currentSubjectName(subject.kind),
        );
        if (current?.subject !== args.subject) {
          throw new FactoryError(
            "subject_not_current",
            `"${args.subject}" is not the current ${subject.kind} of "${context.definition.name}"`,
          );
        }
        if (args.source === ATTESTATION) {
          for (
            const [kind, covered] of Object.entries(subjectsOf(args.summary))
          ) {
            const now = await context.readResource(currentSubjectName(kind));
            if (now?.subject === covered) continue;
            throw new FactoryError(
              "subject_not_current",
              `The attestation covers "${covered}", which is not the current ${kind} of "${context.definition.name}"`,
            );
          }
        }
        const voided = await voidRefused(context);
        // The index goes first, so no note exists that advance would miss.
        const { kinds, writers } = await indexOf(context);
        const sources = kinds[subject.kind] ?? [];
        if (!sources.includes(args.source) || writers[name] !== writer) {
          await context.writeResource("index", INDEX, {
            kinds: {
              ...kinds,
              [subject.kind]: [...new Set([...sources, args.source])],
            },
            writers: { ...writers, [name]: writer },
          });
        }
        return done(
          await context.writeResource(
            "note",
            name,
            {
              ...noteAbout(
                args.source,
                subject,
                args.summary &&
                  { summary: args.summary, judgedAt: args.judgedAt ?? null },
              ),
              ...(args.source === ATTESTATION ? { voidsCovered: true } : {}),
            },
          ),
          ...voided,
        );
      },
    },
    link: {
      description: "Link the item to something else, once",
      arguments: z.object({
        rel: z.string().regex(/^[a-z][a-z0-9_]*$/),
        to: z.string().min(1),
        url: z.string().optional(),
        by: BySchema.optional(),
      }),
      execute: async (
        args: { rel: string; to: string; url?: string; by?: By },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const stored = await context.readResource(LINKS);
        const others = (stored ? LinksSchema.parse(stored).links : [])
          .filter((link) => link.rel !== args.rel || link.to !== args.to);
        const link = {
          rel: args.rel,
          to: args.to,
          ...(args.url ? { url: args.url } : {}),
          ...attributionFrom(context, args.by),
          at: new Date().toISOString(),
        };
        return done(
          await context.writeResource("links", LINKS, {
            links: [...others, link],
          }),
          ...await voidRefused(context),
        );
      },
    },
    set_field: {
      description: "Set one of the team's fields, or remove it",
      arguments: z.object({
        name: z.string().min(1),
        value: z.unknown().optional().describe("Leave it out to remove it"),
      }),
      execute: async (
        args: { name: string; value?: unknown },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const { fields, fieldsSchemaVersion: _, ...item } = await opened(
          context,
        );
        const { [args.name]: _old, ...others } = fields;
        const next = args.value === undefined
          ? others
          : { ...others, [args.name]: args.value };
        return done(
          await context.writeResource(
            "item",
            ITEM,
            withFields(item, next, context.globalArgs),
          ),
          ...await voidRefused(context),
        );
      },
    },
    repin: {
      description:
        "Take the team's ledger types and leases from the item's settings as they are now. It runs only where your process lists it",
      arguments: z.object({}),
      execute: async (_args: unknown, context: ItemContext) => {
        requireProcess(context);
        return done(
          await saveSources(context),
          ...await voidRefused(context),
        );
      },
    },
    show: {
      description: "Everything about the item: state, fields, links and notes",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: ItemContext) =>
        done(
          await context.writeResource("view", "view-main", await view(context)),
        ),
    },
    summary: {
      description: "The item in short: its title, state and what gates read",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: ItemContext) => {
        const { item, state, subjects, notes, ...rest } = await view(context);
        return done(
          await context.writeResource("view", "summary-main", {
            item,
            title: "title" in rest ? rest.title : null,
            state,
            subjects,
            notes: Object.fromEntries(
              Object.entries(notes).map((
                [name, note],
              ) => [name, note.summary ?? null]),
            ),
          }),
        );
      },
    },
  },
};
