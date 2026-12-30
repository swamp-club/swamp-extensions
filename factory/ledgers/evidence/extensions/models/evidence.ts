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
  type EvidenceLabel,
  evidenceLabel,
  ProducedSchema,
  type Receipt,
  ReceiptSchema,
  recordFrom,
} from "./_lib/factory/receipt.ts";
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

const BehaviorSuffix = z.string().regex(
  /^[a-z0-9][a-z0-9_-]*$/,
  "the behavior's name without the item's: lowercase letters, digits, hyphens and underscores",
);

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
    /** Only the behavior `<item>-<checker>` counts, of that type. */
    checker: BehaviorSuffix.optional(),
  }).strict().refine((r) => r.type === undefined || r.ran !== false, {
    message: "type asks for a run, so ran cannot be false",
  }).refine((r) => r.checker === undefined || r.type !== undefined, {
    path: ["type"],
    message: "say which type the checker is",
  }),
]);
interface Requirement {
  kind: string;
  name?: string;
  ran?: boolean;
  type?: string;
  checker?: string;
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

const EntrySchema = AttributionSchema.extend({
  kind: z.string(),
  name: z.string().optional(),
  data: z.record(z.string(), z.unknown()),
  dataSchemaVersion: z.string().optional(),
  /** Whether a swamp run produced it, which only a receipt can show. */
  ran: z.boolean(),
  /** The record it was copied from. */
  receipt: ProducedSchema.optional(),
  /** The id of the behavior that saved it. Older entries have none. */
  producedBy: z.string().optional(),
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

/** What is missing, with what it must come from, if any. */
function wanted(requirement: Requirement): string {
  const { type, checker } = requirement;
  const from = type
    ? ` (type ${type}${checker ? `, checker ${checker}` : ""})`
    : "";
  return evidenceLabel(requirement) + from;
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
 * Whether two entries are about the same thing from the same source. A claim
 * never takes the place of a run, nor one behavior's run another's.
 */
function sameSource(next: Entry, entry: Entry): boolean {
  return evidenceLabel(entry) === evidenceLabel(next) &&
    entry.receipt?.type === next.receipt?.type &&
    entry.receipt?.behavior === next.receipt?.behavior;
}

/** Whether a requirement asks for this kind and name of evidence. */
function asksFor({ kind, name }: Requirement, entry: Entry): boolean {
  return entry.kind === kind && (name === undefined || entry.name === name);
}

/** Whether it also comes from what the requirement says it must come from. */
function meets(requirement: Requirement, entry: Entry, item: string): boolean {
  const { ran, type, checker } = requirement;
  return asksFor(requirement, entry) && (!ran || entry.ran) &&
    (type === undefined || entry.receipt?.type === type) &&
    (checker === undefined || entry.receipt?.behavior === `${item}-${checker}`);
}

/** The newest entry that meets a requirement. */
function met(
  entries: readonly Entry[],
  requirement: Requirement,
  item: string,
): Entry | undefined {
  return entries.filter((entry) => meets(requirement, entry, item))
    .toSorted(byTime).at(-1);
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
  const found = required.map((requirement) =>
    met(entries, requirement, subject.id)
  );
  // A gate may read these by name, so one that cannot count must not show.
  const told = entries.filter((entry) => {
    const asked = required.filter((r) => asksFor(r, entry));
    return asked.length === 0 ||
      asked.some((r) => meets(r, entry, subject.id));
  });
  return {
    summary: {
      missing: required.filter((_, i) => !found[i]).map(wanted),
      kinds: Object.fromEntries(
        // Of several by one name, the last here is shown: one that meets a
        // requirement, else a run, else the newest.
        told.toSorted((a, b) =>
          Number(found.includes(a)) - Number(found.includes(b)) ||
          Number(a.ran) - Number(b.ran) || byTime(a, b)
        ).map((entry) => [evidenceLabel(entry), {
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
    await keepSettings(context, SettingsSchema, attributionFrom(context));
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
  producedBy?: string;
}

/** The fact a swamp run recorded, read from its own record. */
async function factFrom(
  context: EvidenceContext,
  subject: string,
  receipt: Receipt,
  claimed: EvidenceLabel,
): Promise<Fact> {
  const record = await recordFrom(context, receipt, {
    subject,
    evidence: claimed,
  });
  const { subject: _, evidence: _kind, ...data } = record.attributes;
  const { receipt: from, producedBy } = record;
  return { ...claimed, data, ran: true, receipt: from, producedBy };
}

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** Facts about a subject, so "never ran" and "ran clean" never look alike. */
export const model = {
  type: "@swamp/factory/evidence",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description:
      "Receipts can name a version, and settings are saved at first use; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "requiredEvidence can name one checker as well as its type; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.4",
    description:
      "After a repin, open accepts only the settings in force, and the note leaves out evidence that cannot count; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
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
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "A receipt says which behavior saved the record, and one that had the name before does not count; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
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
      execute: reportsKept(async (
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
      }),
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
      execute: reportsKept(async (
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
      }),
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
        checker: BehaviorSuffix.optional().describe(
          "Only a run of <item>-<checker>",
        ),
      }),
      execute: async (
        { subject: text, ...wanted }: Requirement & { subject: string },
        context: LedgerContext,
      ) => {
        const subject = own(text, context);
        const entry = met(
          await store.entries(context, subject),
          wanted,
          subject.id,
        );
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
      execute: reportsKept(
        async (args: { subject: string }, context: LedgerContext) => {
          const subject = own(args.subject, context);
          const { settings } = await current(context);
          requiredFor(settings, subject.kind);
          await report(context, settings, subject);
          return done();
        },
      ),
    },
    repin: {
      description: "Change the settings, and judge everything by the new ones",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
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
        const attribution = attributionFrom(context);
        await requireSavableSettings(
          context,
          SettingsSchema,
          args.settings,
          attribution,
        );
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attribution,
          );
          return (subject) => Promise.resolve(judge(settings, all, subject));
        });
        return done();
      }),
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
