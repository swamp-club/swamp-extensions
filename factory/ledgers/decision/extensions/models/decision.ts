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
  ProducedSchema,
  type Receipt,
  receiptRefused,
  ReceiptSchema,
  recordFrom,
} from "./_lib/factory/receipt.ts";
import { RuleSet, type RuleSpec } from "./_lib/factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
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

const LEDGER = "decision";

/** The outcome of whatever could not be decided. No question may offer it. */
const NEEDS_PERSON = "needs_person";

const Name = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
);

const TypeName = z.string().regex(
  /^@?[a-z0-9_-]+(\/[a-z0-9_-]+)*$/,
  "a type as swamp shows it, in lowercase",
);

/** Whose answers count: any behavior of a type, or one of the item's own. */
const AllowedSchema = z.union([
  TypeName,
  z.object({
    type: TypeName,
    /** The behavior is `<item>-<name>`. */
    name: z.string().regex(
      /^[a-z0-9][a-z0-9_-]*$/,
      "the behavior's name without the item's: lowercase letters, digits, hyphens and underscores",
    ),
  }).strict(),
]);

const QuestionSchema = z.object({
  /** What the answer can be, besides needs_person. */
  outcomes: z.array(Name).min(1)
    .refine((all) => new Set(all).size === all.length, "lists one twice")
    .refine(
      (all) => !all.includes(NEEDS_PERSON),
      `${NEEDS_PERSON} is always possible, so it cannot be listed`,
    ),
  /** Whose answers count. */
  deciders: z.array(AllowedSchema).min(1),
  /** How sure an AI must be. Without it no AI's answer is enough. */
  minConfidence: z.number().min(0).max(1).optional(),
}).strict();
type Question = z.infer<typeof QuestionSchema>;

const SettingsSchema = z.object({
  /** The questions each kind of subject needs answered. None is a choice. */
  questions: z.record(Name, z.record(Name, QuestionSchema)).optional(),
  /** Who may decide instead of the deciders. Nobody can without it. */
  overrideWhen: z.string().optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const RULES: Record<"overrideWhen", RuleSpec> = {
  overrideWhen: {
    variables: ["actor", "question", "outcome", "current", "subject"],
    failsAs: false,
  },
};

/** What a decider's run record says, besides which subject and question. */
const AnswerSchema = z.object({
  outcome: z.string(),
  reason: z.string().optional(),
  /** How likely the outcome is to be right, from 0 to 1. */
  confidence: z.number().min(0).max(1).optional(),
  scores: z.record(z.string(), z.number()).optional(),
  /** What stood in the way of another outcome, and its value. */
  blockers: z.array(
    z.looseObject({ name: z.string(), value: z.unknown() }),
  ).default([]),
  /** What the decider looked at. */
  basis: z.array(z.looseObject({ note: z.string() })).default([]),
  /** The rule that decided. */
  rule: z.string().optional(),
  by: BySchema.refine(({ kind }) => kind === "agent" || kind === "rule", {
    message: "a decider is an agent or a rule; a person uses override",
  }),
});

const OverriddenSchema = z.object({
  outcome: z.string(),
  by: BySchema,
  confidence: z.number().optional(),
  receipt: ProducedSchema.optional(),
  at: z.string(),
});

const EntrySchema = AttributionSchema.extend({
  kind: z.enum(["answer", "override"]),
  question: z.string(),
  ...AnswerSchema.omit({ by: true }).partial().shape,
  outcome: z.string(),
  /** The run an answer was read from. */
  receipt: ProducedSchema.optional(),
  /** What an override took the place of. */
  replaced: z.array(OverriddenSchema).optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Entry = z.infer<typeof EntrySchema>;

const store = new SubjectStore(EntrySchema);

interface Rules {
  readonly settings: Settings;
  readonly rules: RuleSet;
}

function compile(context: CelContext, settings: Settings): Rules {
  return {
    settings,
    rules: RuleSet.compile(context, RULES, {
      overrideWhen: settings.overrideWhen,
    }),
  };
}

/** The same, for `open` and `repin`, which must say what is asked. */
function compileComplete(context: CelContext, settings: Settings): Rules {
  if (Object.keys(settings.questions ?? {}).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: questions must name each kind of subject",
    );
  }
  return compile(context, settings);
}

/**
 * The questions about a kind of subject. A kind the settings leave out is
 * refused, since with nothing asked it would look decided from the start.
 */
function questionsAbout(
  { questions }: Settings,
  kind: string,
): Record<string, Question> {
  if (!questions || !Object.hasOwn(questions, kind)) {
    throw new FactoryError(
      "settings_invalid",
      `questions says nothing about "${kind}"; list what is asked, or {} for nothing`,
    );
  }
  return questions[kind];
}

function questionNamed(
  settings: Settings,
  kind: string,
  name: string,
): Question {
  const questions = questionsAbout(settings, kind);
  if (!Object.hasOwn(questions, name)) {
    throw new FactoryError(
      "settings_invalid",
      `questions has no "${name}" for "${kind}"`,
    );
  }
  return questions[name];
}

async function current(context: LedgerContext) {
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { ...compile(context, settings), settingsVersion };
}

/** When it was decided: a run recorded again later is no newer for that. */
function decidedWhen(entry: Entry): string {
  return entry.receipt?.createdAt ?? entry.at;
}

interface Outcome {
  readonly outcome: string;
  readonly why: string;
  readonly source: "decider" | "override";
  readonly at: string;
  /** The entries it rests on. */
  readonly from: readonly Entry[];
  readonly blockers: readonly { name: string; value?: unknown }[];
}

/** What an answer comes to once the team's threshold is applied to it. */
function weighed(
  { outcomes, minConfidence }: Question,
  answer: Entry,
): Pick<Outcome, "outcome" | "why" | "blockers"> {
  const { by, outcome, confidence, reason, rule, blockers = [] } = answer;
  if (outcome === NEEDS_PERSON || !outcomes.includes(outcome)) {
    return {
      outcome: NEEDS_PERSON,
      why: outcome === NEEDS_PERSON
        ? `${by.id} could not decide: ${reason ?? "it gave no reason"}`
        : `"${outcome}" is no longer an outcome`,
      blockers,
    };
  }
  const sure = minConfidence !== undefined && confidence !== undefined &&
    confidence >= minConfidence;
  if (by.kind === "agent" && !sure) {
    return {
      outcome: NEEDS_PERSON,
      why: minConfidence === undefined
        ? `minConfidence is not set, so ${by.id} cannot decide alone`
        : `${by.id} says ${outcome} with confidence ${
          confidence ?? "unknown"
        }, below ${minConfidence}`,
      blockers: [...blockers, {
        name: "confidence",
        value: confidence ?? null,
        needed: minConfidence ?? null,
      }],
    };
  }
  return {
    outcome,
    why: `${by.id} says ${outcome}${rule ? ` by its rule "${rule}"` : ""}`,
    blockers,
  };
}

/** Whether the team lets the behavior that ran decide this question. */
function counts(
  { deciders }: Question,
  { type, behavior }: Receipt & { type: string },
  item: string,
): boolean {
  return deciders.some((allowed) =>
    typeof allowed === "string"
      ? allowed === type
      : allowed.type === type && `${item}-${allowed.name}` === behavior
  );
}

/** Where a question stands; undefined when nobody whose word counts spoke. */
function standing(
  name: string,
  question: Question,
  entries: readonly Entry[],
  item: string,
): Outcome | undefined {
  const about = entries.filter((entry) => entry.question === name);
  const override = about.findLast(({ kind }) => kind === "override");
  if (override) {
    const { outcome, reason, by } = override;
    const known = [NEEDS_PERSON, ...question.outcomes].includes(outcome);
    return {
      outcome: known ? outcome : NEEDS_PERSON,
      why: known
        ? `${by.id} says ${outcome}: ${reason}`
        : `"${outcome}" is no longer an outcome`,
      source: "override",
      at: override.at,
      from: [override],
      blockers: [],
    };
  }
  const answers = about.filter(({ receipt }) =>
    receipt && counts(question, receipt, item)
  );
  if (answers.length === 0) return undefined;
  const all = answers.map((answer) => weighed(question, answer));
  const agreed = new Set(all.map(({ outcome }) => outcome)).size === 1;
  return {
    outcome: agreed ? all[0].outcome : NEEDS_PERSON,
    why: (agreed ? "" : "The deciders do not agree: ") +
      all.map(({ why }) => why).join("; "),
    source: "decider",
    at: oldestOf(answers.map(decidedWhen))!,
    from: answers,
    blockers: all.flatMap(({ blockers }) => blockers),
  };
}

/** What has been decided about a subject, for a gate to read. */
function judge(
  settings: Settings,
  all: readonly Judged<Entry>[],
  subject: Subject,
): Judgement {
  const text = formatSubject(subject);
  const entries = all.find((j) => j.subject === text)?.entries ?? [];
  const stands = Object.entries(questionsAbout(settings, subject.kind))
    .map(([name, question]) =>
      [name, standing(name, question, entries, subject.id)] as const
    );
  const decided = stands.flatMap(([name, stand]) =>
    stand ? [[name, stand] as const] : []
  );
  return {
    summary: {
      outcomes: Object.fromEntries(
        decided.map(([name, { outcome }]) => [name, outcome]),
      ),
      missing: stands.filter(([, stand]) => !stand).map(([name]) => name),
      decidedAt: Object.fromEntries(
        decided.map(([name, { at }]) => [name, at]),
      ),
      overridden: decided.filter(([, { source }]) => source === "override")
        .map(([name]) => name),
    },
    judgedAt: oldestOf(stands.map(([, stand]) => stand?.at)),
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

/** What a decider's own run recorded as its answer to this question. */
async function answerFrom(
  context: RecordsContext,
  receipt: Receipt,
  subject: string,
  name: string,
  { outcomes }: Question,
) {
  const record = await recordFrom(context, receipt, {
    subject,
    evidence: { kind: "decision", name },
  });
  const answer = AnswerSchema.safeParse(record.attributes);
  if (!answer.success) {
    const [{ path, message }] = answer.error.issues;
    throw receiptRefused(
      receipt,
      `is not a decision: ${path.join(".")}: ${message}`,
    );
  }
  const { outcome } = answer.data;
  if (outcome !== NEEDS_PERSON && !outcomes.includes(outcome)) {
    throw receiptRefused(
      receipt,
      `answers "${outcome}"; the outcomes are ${outcomes.join(", ")}`,
    );
  }
  return { ...answer.data, receipt: record.receipt };
}

function requireAllowed(
  { rules }: Rules,
  actor: Attribution,
  variables: {
    question: string;
    outcome: string;
    current: string | null;
    subject: Subject;
  },
): void {
  const { by, ...rest } = actor;
  const allowed = rules.evaluate("overrideWhen", {
    ...variables,
    actor: { ...by, ...rest },
  });
  if (allowed?.value) return;
  throw new FactoryError(
    "not_allowed",
    `"${by.id}" may not decide "${variables.question}": ${
      allowed === undefined
        ? "no overrideWhen rule is set, so nobody can"
        : allowed.failure ?? "overrideWhen does not allow it"
    }`,
  );
}

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** What was decided about a subject, by which rule, AI or person, and why. */
export const model = {
  type: "@swamp/factory/decision",
  version: "2026.12.23.3",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description:
      "deciders can name one behavior as well as its type; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "After a repin, open accepts only the settings in force; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    ...store.resources,
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show and outcome return",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description: "Give the ledger its settings, before anything is decided",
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
        "Record a decider's answer to a question, read from the decider's own run",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
        question: Name,
        receipt: ReceiptSchema.describe("The record of the decider's run"),
      }),
      execute: async (
        args: { subject: string; question: string; receipt: Receipt },
        context: LedgerContext & RecordsContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, settingsVersion } = await current(context);
        const { by, ...answer } = await answerFrom(
          context,
          args.receipt,
          args.subject,
          args.question,
          questionNamed(settings, subject.kind, args.question),
        );
        const next: Entry = {
          kind: "answer",
          question: args.question,
          ...answer,
          ...attributionFrom(context, by),
          settingsVersion,
          at: new Date().toISOString(),
        };
        const entries = await store.entries(context, subject);
        const last = entries.find(({ kind, question, receipt }) =>
          kind === "answer" && question === args.question &&
          receipt?.behavior === answer.receipt.behavior &&
          receipt.type === answer.receipt.type
        );
        // An older run recorded late must not hide what a newer one said.
        const outdated = last && decidedWhen(next) < decidedWhen(last);
        await report(
          context,
          settings,
          subject,
          () =>
            outdated ? Promise.resolve() : store.save(context, subject, [
              ...entries.filter((entry) => entry !== last),
              next,
            ]),
        );
        return done();
      },
    },
    override: {
      description:
        "Decide a question instead of the deciders, when overrideWhen allows it. It holds for this version only",
      arguments: z.object({
        subject: z.string(),
        question: Name,
        outcome: Name.describe("One of the question's, or needs_person"),
        reason: z.string().min(1),
        by: BySchema.optional(),
      }),
      execute: async (
        args: {
          subject: string;
          question: string;
          outcome: string;
          reason: string;
          by?: By;
        },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        const rules = await current(context);
        const { settings, settingsVersion } = rules;
        const question = questionNamed(settings, subject.kind, args.question);
        const { outcome, reason } = args;
        if (![NEEDS_PERSON, ...question.outcomes].includes(outcome)) {
          throw new FactoryError(
            "data_invalid",
            `"${outcome}" is not an outcome of "${args.question}": ${
              question.outcomes.join(", ")
            }`,
          );
        }
        const entries = await store.entries(context, subject);
        const stands = standing(
          args.question,
          question,
          entries,
          subject.id,
        );
        const attribution = attributionFrom(context, args.by);
        requireAllowed(rules, attribution, {
          question: args.question,
          outcome,
          current: stands?.outcome ?? null,
          subject,
        });
        const next: Entry = {
          kind: "override",
          question: args.question,
          outcome,
          reason,
          ...attribution,
          // Its own copy: a decider asked again replaces its answer.
          replaced: (stands?.from ?? []).map((entry) => ({
            outcome: entry.outcome,
            by: entry.by,
            ...(entry.confidence === undefined
              ? {}
              : { confidence: entry.confidence }),
            ...(entry.receipt ? { receipt: entry.receipt } : {}),
            at: decidedWhen(entry),
          })),
          settingsVersion,
          at: new Date().toISOString(),
        };
        await report(
          context,
          settings,
          subject,
          () => store.save(context, subject, [...entries, next]),
        );
        return done();
      },
    },
    outcome: {
      description:
        "Where one question stands, for a workflow to choose what to do next",
      kind: "read" as const,
      arguments: z.object({ subject: z.string(), question: Name }),
      execute: async (
        args: { subject: string; question: string },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings } = await current(context);
        const stands = standing(
          args.question,
          questionNamed(settings, subject.kind, args.question),
          await store.entries(context, subject),
          subject.id,
        );
        const handle = await context.writeResource("view", "outcome-main", {
          ...args,
          outcome: stands?.outcome ?? NEEDS_PERSON,
          why: stands?.why ?? "nobody whose answer counts was asked",
          source: stands?.source ?? "none",
          by: stands?.from.map(({ by }) => by) ?? [],
          blockers: stands?.blockers ?? [],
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
        questionsAbout(settings, subject.kind);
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
        for (const { kind } of subjects) questionsAbout(settings, kind);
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
      description: "Every subject asked about, with each answer and override",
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
