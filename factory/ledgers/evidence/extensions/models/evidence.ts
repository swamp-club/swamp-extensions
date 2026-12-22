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
  CelContext,
  LedgerContext,
  RecordsContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { type Judged, kept, SubjectStore } from "./_lib/factory/ledger.ts";
import {
  type Judgement,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import {
  effectiveSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  parseOwnSubject,
  parseSubject,
  type Subject,
} from "./_lib/factory/subject.ts";
import { TeamData, TeamSchemaSchema } from "./_lib/factory/team_data.ts";

const LEDGER = "evidence";

const EvidenceKind = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
);
const EvidenceName = z.string().regex(
  /^[a-z0-9][a-z0-9_.-]*$/i,
  "letters, digits, dots, underscores and hyphens",
);
const SubjectKind = z.string().regex(/^[a-z][a-z0-9_]*$/);

/** Evidence a subject needs: `deploy`, or one named check that swamp ran. */
const RequirementSchema = z.union([
  EvidenceKind.transform((kind) => ({ kind })),
  z.object({
    kind: EvidenceKind,
    name: EvidenceName.optional(),
    /** Only evidence taken from a swamp run's own record counts. */
    ran: z.boolean().optional(),
    /** Only a run of this behavior type counts, so `ran` is implied. */
    type: z.string().min(1).optional(),
  }).strict().refine((r) => r.type === undefined || r.ran !== false, {
    message: "type asks for a run, so ran cannot be false",
  }),
]);
interface Requirement {
  kind: string;
  name?: string;
  ran?: boolean;
  type?: string;
}

const SettingsSchema = z.object({
  /** What each kind of subject needs. An empty list is a choice. */
  requiredEvidence: z.record(SubjectKind, z.array(RequirementSchema))
    .optional(),
  /** The shape of `data`, and of one kind of evidence's `data`. */
  dataSchema: TeamSchemaSchema.optional(),
  kindSchemas: z.record(EvidenceKind, TeamSchemaSchema).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const ReceiptSchema = z.object({
  behavior: z.string().min(1),
  name: z.string().min(1).describe("The name of the record it saved"),
}).strict();
type Receipt = z.infer<typeof ReceiptSchema>;

/** What a record must say about itself to be evidence of anything. */
const ProducedSchema = z.object({
  subject: z.string(),
  evidence: z.object({ kind: EvidenceKind, name: EvidenceName.optional() }),
});

const EntrySchema = AttributionSchema.extend({
  kind: z.string(),
  name: z.string().optional(),
  data: z.record(z.string(), z.unknown()),
  dataSchemaVersion: z.string().optional(),
  /** Whether a swamp run produced it, which only a receipt can show. */
  ran: z.boolean(),
  /** The record it was copied from. */
  receipt: ReceiptSchema.extend({
    type: z.string(),
    version: z.number(),
    workflowRunId: z.string().optional(),
    createdAt: z.string(),
  }).optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Entry = z.infer<typeof EntrySchema>;

const store = new SubjectStore(EntrySchema);

type EvidenceContext = LedgerContext & RecordsContext;

interface Rules {
  readonly settings: Settings;
  readonly data: TeamData;
}

function compile(_context: CelContext, settings: Settings): Rules {
  return { settings, data: TeamData.compile(settings) };
}

/** The same, for `open` and `repin`, which must say what is needed. */
function compileComplete(context: CelContext, settings: Settings): Rules {
  if (Object.keys(settings.requiredEvidence ?? {}).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: requiredEvidence must name each kind of subject",
    );
  }
  return compile(context, settings);
}

/**
 * What a kind of subject needs. A kind the settings leave out is refused, since
 * with nothing required it would look complete from the start.
 */
function requiredFor(settings: Settings, kind: string): Requirement[] {
  const required = settings.requiredEvidence;
  if (!required || !Object.hasOwn(required, kind)) {
    throw new FactoryError(
      "settings_invalid",
      `requiredEvidence says nothing about "${kind}"; list what it needs, or an empty list for nothing`,
    );
  }
  return required[kind];
}

async function current(context: LedgerContext) {
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { ...compile(context, settings), settingsVersion };
}

function label({ kind, name }: { kind: string; name?: string }): string {
  return name === undefined ? kind : `${kind}:${name}`;
}

/** When it happened: a run recorded again later is no newer for that. */
function happenedAt(entry: Entry): string {
  return entry.receipt?.createdAt ?? entry.at;
}

function byTime(a: Entry, b: Entry): number {
  const [x, y] = [happenedAt(a), happenedAt(b)];
  return x === y ? 0 : x < y ? -1 : 1;
}

/**
 * Whether two entries are about the same thing from the same kind of source. A
 * claim never takes the place of a run, nor one behavior type's run another's.
 */
function sameSource(next: Entry, entry: Entry): boolean {
  return label(entry) === label(next) &&
    entry.receipt?.type === next.receipt?.type;
}

/** The newest entry that meets a requirement. */
function met(
  entries: readonly Entry[],
  { kind, name, ran, type }: Requirement,
): Entry | undefined {
  return entries.filter((entry) =>
    entry.kind === kind && (name === undefined || entry.name === name) &&
    (!ran || entry.ran) &&
    (type === undefined || entry.receipt?.type === type)
  ).toSorted(byTime).at(-1);
}

/** What the evidence about a subject comes to, for a gate to read. */
function judge(
  settings: Settings,
  all: readonly Judged<Entry>[],
  subject: Subject,
): Judgement {
  const required = requiredFor(settings, subject.kind);
  const text = formatSubject(subject);
  const entries = all.find((j) => j.subject === text)?.entries ?? [];
  const found = required.map((requirement) => met(entries, requirement));
  return {
    summary: {
      missing: required.filter((_, i) => !found[i]).map(label),
      kinds: Object.fromEntries(
        // Of several by one name, the last here is shown: one that meets a
        // requirement, else a run, else the newest.
        entries.toSorted((a, b) =>
          Number(found.includes(a)) - Number(found.includes(b)) ||
          Number(a.ran) - Number(b.ran) || byTime(a, b)
        ).map((entry) => [label(entry), {
          at: happenedAt(entry),
          verified: entry.verified,
          ran: entry.ran,
        }]),
      ),
    },
    judgedAt: oldestOf(
      (required.length > 0 ? found : entries).map((e) => e && happenedAt(e)),
    ),
  };
}

function report(
  context: LedgerContext,
  settings: Settings,
  subject: Subject,
  save: () => Promise<void> = () => Promise.resolve(),
): Promise<void> {
  return saveAndNote(context, LEDGER, subject, async () => {
    await save();
    return judge(settings, await store.all(context), subject);
  });
}

function own(text: string, context: LedgerContext): Subject {
  return parseOwnSubject(text, context.definition.name, LEDGER);
}

interface Fact {
  kind: string;
  name?: string;
  data: Record<string, unknown>;
  ran: boolean;
  receipt?: Entry["receipt"];
}

/**
 * The fact a swamp run recorded, read from its own record. The record must say
 * which subject it is about and which evidence it is, or any record that
 * mentions the subject, such as a note, could stand in for a run.
 */
async function factFrom(
  context: EvidenceContext,
  subject: string,
  receipt: Receipt,
  claimed: { kind: string; name?: string },
): Promise<Fact> {
  const refuse = (why: string) =>
    new FactoryError(
      "receipt_invalid",
      `The record "${receipt.name}" of "${receipt.behavior}" ${why}`,
    );
  if (!context.readModelData) throw refuse("cannot be read here");
  const record = (await context.readModelData(receipt.behavior))
    .find((r) => r.name === receipt.name);
  if (!record) throw refuse("does not exist");
  const produced = ProducedSchema.safeParse(record.attributes);
  if (!produced.success) {
    throw refuse("does not say which subject and evidence it is");
  }
  const { evidence } = produced.data;
  if (produced.data.subject !== subject) {
    throw refuse("is about another subject");
  }
  if (label(evidence) !== label(claimed)) {
    throw refuse(`is evidence of ${label(evidence)}, not ${label(claimed)}`);
  }
  const createdAt = new Date(record.createdAt);
  if (Number.isNaN(createdAt.getTime())) throw refuse("has no valid time");
  const { subject: _, evidence: _kind, ...data } = record.attributes;
  return {
    ...evidence,
    data,
    ran: true,
    receipt: {
      ...receipt,
      type: record.modelType,
      version: record.version,
      ...(record.workflowRunId ? { workflowRunId: record.workflowRunId } : {}),
      createdAt: createdAt.toISOString(),
    },
  };
}

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** Facts about a subject, so "never ran" and "ran clean" never look alike. */
export const model = {
  type: "@swamp/factory/evidence",
  version: "2026.12.22.1",
  globalArguments: SettingsSchema,
  resources: {
    ...store.resources,
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show and has return",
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
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          !await store.isEmpty(context),
        );
        return done();
      },
    },
    record: {
      description:
        "Record a fact about a subject, in place of the last of its kind and name",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
        kind: EvidenceKind.describe("check_run, pr, deploy, or your own"),
        name: EvidenceName.optional().describe("Which check, deploy or PR"),
        data: SettingsArgument.optional(),
        receipt: ReceiptSchema.optional().describe(
          "The record of the swamp run that produced it, instead of data",
        ),
        by: BySchema.optional(),
      }).refine((args) => !(args.data && args.receipt), {
        message: "Give data or a receipt, not both: a receipt brings its own",
      }),
      execute: async (
        args: {
          subject: string;
          kind: string;
          name?: string;
          data?: Record<string, unknown>;
          receipt?: Receipt;
          by?: By;
        },
        context: EvidenceContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, settingsVersion, data } = await current(context);
        requiredFor(settings, subject.kind);
        const attribution = attributionFrom(context, args.by);
        const claimed = {
          kind: args.kind,
          ...(args.name === undefined ? {} : { name: args.name }),
        };
        const fact: Fact = args.receipt
          ? await factFrom(context, args.subject, args.receipt, claimed)
          : { ...claimed, data: args.data ?? {}, ran: false };
        const version = data.validate(fact.data, fact.kind);
        const entries = await store.entries(context, subject);
        const next: Entry = {
          ...fact,
          ...(version ? { dataSchemaVersion: version } : {}),
          ...attribution,
          settingsVersion,
          at: new Date().toISOString(),
        };
        // An older run recorded late must not hide what a newer one found.
        const outdated = entries.some((entry) =>
          sameSource(next, entry) && byTime(next, entry) < 0
        );
        await report(
          context,
          settings,
          subject,
          () =>
            outdated ? Promise.resolve() : store.save(context, subject, [
              ...entries.filter((entry) => !sameSource(next, entry)),
              next,
            ]),
        );
        return done();
      },
    },
    has: {
      description: "Whether there is evidence of a kind about a subject",
      kind: "read" as const,
      arguments: z.object({
        subject: z.string(),
        kind: EvidenceKind,
        name: EvidenceName.optional(),
        ran: z.boolean().optional(),
        type: z.string().optional().describe("Only a run of this type"),
      }),
      execute: async (
        { subject: text, ...wanted }: Requirement & { subject: string },
        context: LedgerContext,
      ) => {
        const subject = own(text, context);
        const entry = met(await store.entries(context, subject), wanted);
        const handle = await context.writeResource("view", "has-main", {
          subject: text,
          ...wanted,
          has: entry !== undefined,
          ...(entry ? { entry } : {}),
        });
        return { dataHandles: [handle] };
      },
    },
    summary: {
      description: "Write the subject's note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: async (args: { subject: string }, context: LedgerContext) => {
        const subject = own(args.subject, context);
        const { settings } = await current(context);
        requiredFor(settings, subject.kind);
        await report(context, settings, subject);
        return done();
      },
    },
    repin: {
      description: "Change the settings, and judge everything by the new ones",
      arguments: z.object({ settings: SettingsArgument }),
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const { settings } = compileComplete(
          context,
          parseSettings(SettingsSchema, args.settings),
        );
        const all = await store.all(context);
        const subjects = all.map((j) => own(j.subject, context));
        for (const { kind } of subjects) requiredFor(settings, kind);
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attributionFrom(context),
          );
          return (subject) => Promise.resolve(judge(settings, all, subject));
        });
        return done();
      },
    },
    show: {
      description: "Every subject with evidence, and what each still needs",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const { settings, settingsVersion } = await current(context);
        const all = await store.all(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion,
          subjects: all.map((judged) => ({
            ...judged,
            summary: judge(settings, all, parseSubject(judged.subject)).summary,
          })),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
