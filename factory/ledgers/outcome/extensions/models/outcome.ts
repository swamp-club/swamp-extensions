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
  NoteSchema,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import { ownRecords } from "./_lib/factory/own_records.ts";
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
  type Subject,
  subjectKey,
} from "./_lib/factory/subject.ts";
import { TeamData, TeamSchemaSchema } from "./_lib/factory/team_data.ts";

const LEDGER = "outcome";
/** The entry `settle` makes: the watch is over. */
const SETTLED = "settled";
const RATING = "rating";
/** Worked out from the entries, so a later report turns it off by itself. */
const NOTHING_REPORTED = "nothing_reported";

const OutcomeKind = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
).refine((kind) => kind !== NOTHING_REPORTED, {
  message:
    `${NOTHING_REPORTED} is worked out and never recorded; use ${SETTLED}, and read nothingReported`,
});
const ReportKind = OutcomeKind.refine((kind) => kind !== SETTLED, {
  message: `only the method settle records ${SETTLED}`,
});
const SubjectKind = z.string().regex(/^[a-z][a-z0-9_]*$/);

const SettingsSchema = z.object({
  /** What each kind of subject needs. An empty list is a choice. */
  requiredOutcomes: z.record(SubjectKind, z.array(OutcomeKind)).optional(),
  /** The shape of `data`, and of one kind of report's `data`. */
  dataSchema: TeamSchemaSchema.optional(),
  kindSchemas: z.record(ReportKind, TeamSchemaSchema).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const EntrySchema = AttributionSchema.extend({
  kind: z.string(),
  /** What the report is about, which tells two of them apart. */
  ref: z.string().optional(),
  /** The refs of the ratings it took the place of, should one come again. */
  replaced: z.array(z.string()).optional(),
  /** What the sender wrote. */
  untrusted: z.object({
    reason: z.string().optional(),
    data: z.record(z.string(), z.unknown()),
  }).optional(),
  dataSchemaVersion: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Entry = z.infer<typeof EntrySchema>;

const store = new SubjectStore(EntrySchema);

/**
 * What is copied of other ledgers' entries: facts, and none of their text, as
 * some of it is a stranger's. Zod drops every field that is not named here.
 */
const FromSchema = z.object({
  type: z.string(),
  behavior: z.string(),
  name: z.string(),
  version: z.number(),
});
const FactSchema = z.object({
  by: BySchema,
  /** The record it came from. */
  receipt: FromSchema.optional(),
  /** The id of the behavior that saved that record. */
  producedBy: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
const VerdictSchema = FactSchema.extend({
  verifier: z.string(),
  verdict: z.string(),
  /** How many findings it had, by what became of them. */
  findings: z.record(z.string(), z.number()),
});
const AnswerSchema = FactSchema.extend({
  kind: z.string(),
  question: z.string(),
  outcome: z.string(),
  /** False when it came to no answer. */
  answered: z.boolean().optional(),
  confidence: z.number().optional(),
  /** What a person's override took the place of. */
  replaced: z.array(z.object({
    outcome: z.string(),
    by: BySchema,
    confidence: z.number().optional(),
    receipt: FromSchema.optional(),
    at: z.string(),
  })).optional(),
});
const EvidenceSchema = FactSchema.extend({
  kind: z.string(),
  name: z.string().optional(),
  ran: z.boolean(),
});

const AboutSchema = z.object({ subject: z.string() });
const LetThroughSchema = z.object({
  subject: z.string(),
  at: z.string(),
  findings: z.array(AboutSchema.extend({ answers: z.array(VerdictSchema) })),
  decisions: z.array(AboutSchema.extend({
    /** What stood, by question, and which of those a person had overridden. */
    outcomes: z.record(z.string(), z.string()),
    overridden: z.array(z.string()),
    answers: z.array(AnswerSchema),
  })),
  evidence: z.array(AboutSchema.extend({ entries: z.array(EvidenceSchema) })),
  /** The notes of all other ledgers. */
  others: z.array(AboutSchema.extend({
    source: z.string(),
    judgedAt: z.string().nullable(),
  })),
  /** What could not be copied, and why. */
  unread: z.array(z.object({
    source: z.string(),
    subject: z.string().optional(),
    why: z.enum(["missing", "pending", "damaged", "failed", "unknown_owner"]),
  })),
});
type LetThrough = z.infer<typeof LetThroughSchema>;
type Unread = LetThrough["unread"][number]["why"];

const letThroughName = async (subject: Subject) =>
  `let-through-${await subjectKey(subject)}`;

type OutcomeContext = LedgerContext & RecordsContext;

/** The records of a behavior, or why they cannot be taken for its own. */
async function recordsOf(
  context: OutcomeContext,
  behavior: string,
): Promise<{ name: string; attributes: unknown }[] | Unread> {
  try {
    const { id, records } = await ownRecords(context, behavior);
    if (id === undefined) return "unknown_owner";
    return records.length > 0 ? records : "missing";
  } catch {
    return "failed";
  }
}

const FoundSchema = z.object({
  verifier: z.string(),
  findings: z.array(z.object({ disposition: z.string() })),
});

/** The same answer with its findings counted, without a word of them. */
function counted(entry: unknown): unknown {
  const { findings } = FoundSchema.parse(entry);
  const by: Record<string, number> = {};
  for (const { disposition } of findings) {
    by[disposition] = (by[disposition] ?? 0) + 1;
  }
  return { ...entry as object, findings: by };
}

const OutcomesSchema = z.object({
  outcomes: z.record(z.string(), z.string()),
  overridden: z.array(z.string()),
});

/**
 * What the item's current notes stood on when the first report came. No fault
 * in another ledger may cost the report, so whatever cannot be read is named.
 */
async function letThrough(
  context: OutcomeContext,
  subject: Subject,
): Promise<LetThrough> {
  const copy: LetThrough = {
    subject: formatSubject(subject),
    at: new Date().toISOString(),
    ...{ findings: [], decisions: [], evidence: [], others: [], unread: [] },
  };
  const ofItem = await recordsOf(context, subject.id);
  if (typeof ofItem === "string") {
    copy.unread.push({ source: "item", why: ofItem });
    return copy;
  }
  for (const { name, attributes } of ofItem) {
    if (!name.startsWith("note-")) continue;
    const parsed = NoteSchema.safeParse(attributes);
    if (
      !parsed.success ||
      name !== `note-${parsed.data.source}-${parsed.data.kind}`
    ) {
      copy.unread.push({ source: name, why: "damaged" });
      continue;
    }
    const { source, subject: about, judgedAt, current, summary } = parsed.data;
    // What was said of a version the item has moved on from let nothing through.
    if (!current || source === LEDGER) continue;
    const fail = (why: Unread) =>
      copy.unread.push({ source, subject: about, why });
    // It was cut off while writing, so what it holds may not be what stands.
    if (!summary) {
      fail("pending");
      continue;
    }
    if (!["findings", "decision", "evidence"].includes(source)) {
      copy.others.push({ source, subject: about, judgedAt });
      continue;
    }
    const records = await recordsOf(
      context,
      ledgerInstanceName(subject.id, source),
    );
    if (typeof records === "string") {
      fail(records);
      continue;
    }
    const judged = records.find((record) =>
      record.name.startsWith("judged-") &&
      AboutSchema.safeParse(record.attributes).data?.subject === about
    );
    if (!judged) {
      const isDamaged = records.some(({ name, attributes }) =>
        name.startsWith("judged-") && !AboutSchema.safeParse(attributes).success
      );
      fail(isDamaged ? "damaged" : "missing");
      continue;
    }
    try {
      const { entries } = z.object({ entries: z.array(z.unknown()) })
        .parse(judged.attributes);
      if (source === "findings") {
        const answers = z.array(VerdictSchema).parse(entries.map(counted));
        copy.findings.push({ subject: about, answers });
      } else if (source === "evidence") {
        copy.evidence.push({
          subject: about,
          entries: z.array(EvidenceSchema).parse(entries),
        });
      } else {
        copy.decisions.push({
          subject: about,
          ...OutcomesSchema.parse(summary),
          answers: z.array(AnswerSchema).parse(entries),
        });
      }
    } catch {
      fail("damaged");
    }
  }
  return copy;
}

interface Rules {
  readonly settings: Settings;
  readonly data: TeamData;
}

function compile(_context: CelContext, settings: Settings): Rules {
  return { settings, data: TeamData.compile(settings) };
}

/** The same, for `open` and `repin`, which must say what is needed. */
function compileComplete(context: CelContext, settings: Settings): Rules {
  if (Object.keys(settings.requiredOutcomes ?? {}).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: requiredOutcomes must name each kind of subject",
    );
  }
  return compile(context, settings);
}

/**
 * What a kind of subject needs. A kind the settings leave out is refused, since
 * with nothing required it would look complete from the start.
 */
function requiredFor(settings: Settings, kind: string): string[] {
  const required = settings.requiredOutcomes;
  if (!required || !Object.hasOwn(required, kind)) {
    throw new FactoryError(
      "settings_invalid",
      `requiredOutcomes says nothing about "${kind}"; list what it needs, such as ${SETTLED}, or an empty list for nothing`,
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

/** What is known of a subject since it went out, for a gate to read. */
function judge(
  settings: Settings,
  all: readonly Judged<Entry>[],
  subject: Subject,
): Judgement {
  const required = requiredFor(settings, subject.kind);
  const text = formatSubject(subject);
  const entries = all.find((j) => j.subject === text)?.entries ?? [];
  const last = (kind: string) =>
    entries.filter((entry) => entry.kind === kind)
      .map(({ at }) => at).toSorted().at(-1);
  const reports = entries.filter(({ kind }) => kind !== SETTLED);
  const settled = reports.length < entries.length;
  return {
    summary: {
      missing: required.filter((kind) => last(kind) === undefined),
      settled,
      nothingReported: settled && reports.length === 0,
      kinds: Object.fromEntries(
        [...new Set(reports.map(({ kind }) => kind))].map((kind) => [kind, {
          count: reports.filter((entry) => entry.kind === kind).length,
          at: last(kind),
        }]),
      ),
    },
    judgedAt: oldestOf(
      required.length > 0 ? required.map(last) : entries.map(({ at }) => at),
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

/** Saves entries, and before the first of them what let the subject through. */
async function save(
  context: OutcomeContext,
  subject: Subject,
  entries: Entry[],
): Promise<void> {
  const name = await letThroughName(subject);
  if (!await context.readResource(name)) {
    await context.writeResource(
      "letThrough",
      name,
      await letThrough(context, subject),
    );
  }
  await store.save(context, subject, entries);
}

function own(text: string, context: LedgerContext): Subject {
  return parseOwnSubject(text, context.definition.name, LEDGER);
}

/** Whether a report is one that an entry holds, or that it has replaced. */
function isKnown({ kind, ref = "", by }: Entry, entry: Entry): boolean {
  if (entry.kind !== kind) return false;
  if (kind !== RATING) return entry.ref === ref;
  return sameRater(by, entry) &&
    [entry.ref, ...entry.replaced ?? []].includes(ref);
}

function sameRater(by: By, entry: Entry): boolean {
  return entry.kind === RATING && entry.by.kind === by.kind &&
    entry.by.id === by.id;
}

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** What became of finished work, beside what had let it through. */
export const model = {
  type: "@swamp/factory/outcome",
  version: "2026.12.30.5",
  globalArguments: SettingsSchema,
  resources: {
    ...store.resources,
    letThrough: kept(
      "What had let a subject through when its first report came",
      LetThroughSchema,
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
        "Record what became of a subject. The same report again changes nothing",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
        kind: ReportKind.describe(
          "reverted, reopened, recurred, rating, or your own",
        ),
        ref: z.string().trim().min(1).describe(
          "What it is about, such as the reverting commit or a ticket",
        ),
        reason: z.string().optional(),
        data: SettingsArgument.optional(),
        by: BySchema.optional(),
      }),
      execute: reportsKept(async (
        args: {
          subject: string;
          kind: string;
          ref: string;
          reason?: string;
          data?: Record<string, unknown>;
          by?: By;
        },
        context: OutcomeContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, settingsVersion, data } = await current(context);
        requiredFor(settings, subject.kind);
        const attribution = attributionFrom(context, args.by);
        const { by } = attribution;
        if (
          args.kind === RATING &&
          (by.kind === "swamp" || !args.by && by.id === "unknown")
        ) {
          throw new FactoryError(
            "by_invalid",
            "Say who gave the rating with by: a new one replaces that person's last",
          );
        }
        const given = args.data ?? {};
        const version = data.validate(given, args.kind);
        const next: Entry = {
          kind: args.kind,
          ref: args.ref,
          untrusted: {
            ...(args.reason === undefined ? {} : { reason: args.reason }),
            data: given,
          },
          ...(version ? { dataSchemaVersion: version } : {}),
          ...attribution,
          settingsVersion,
          at: new Date().toISOString(),
        };
        const entries = await store.entries(context, subject);
        const last = args.kind === RATING
          ? entries.find((entry) => sameRater(by, entry))
          : undefined;
        if (last) next.replaced = [...last.replaced ?? [], last.ref ?? ""];
        await report(
          context,
          settings,
          subject,
          () =>
            entries.some((entry) => isKnown(next, entry))
              ? Promise.resolve()
              : save(context, subject, [
                ...entries.filter((entry) => entry !== last),
                next,
              ]),
        );
        return done();
      }),
    },
    settle: {
      description: "Say that the watch over a subject has ended",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
      }),
      execute: reportsKept(
        async (args: { subject: string }, context: OutcomeContext) => {
          const subject = own(args.subject, context);
          const { settings, settingsVersion } = await current(context);
          requiredFor(settings, subject.kind);
          const entries = await store.entries(context, subject);
          await report(
            context,
            settings,
            subject,
            () =>
              entries.some(({ kind }) => kind === SETTLED)
                ? Promise.resolve()
                : save(context, subject, [...entries, {
                  kind: SETTLED,
                  ...attributionFrom(context),
                  settingsVersion,
                  at: new Date().toISOString(),
                }]),
          );
          return done();
        },
      ),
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
      description:
        "Every subject, what became of it, and what had let it through",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const { settings, settingsVersion } = await current(context);
        const all = await store.all(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion,
          subjects: await Promise.all(all.map(async (judged) => {
            const subject = parseSubject(judged.subject);
            return {
              ...judged,
              summary: judge(settings, all, subject).summary,
              letThrough: await context.readResource(
                await letThroughName(subject),
              ),
            };
          })),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
