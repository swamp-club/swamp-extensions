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
import { ownRecords } from "./_lib/factory/own_records.ts";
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
  reportsKept,
  requireSavableSettings,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseOwnSubject,
  parseSubject,
  sameSubject,
  type Subject,
  subjectKey,
} from "./_lib/factory/subject.ts";
import { TeamData, TeamSchemaSchema } from "./_lib/factory/team_data.ts";
import { findingIds } from "./_lib/finding_id.ts";

const LEDGER = "findings";

/** Safe in a data name and, as `verifiers.<name>`, in a gate. */
const VerifierName = z.string().regex(
  /^[a-z][a-z0-9_-]*$/,
  "lowercase letters, digits, underscores and hyphens",
);
const SubjectKind = z.string().regex(/^[a-z][a-z0-9_]*$/);
const BehaviorSuffix = z.string().regex(
  /^[a-z0-9][a-z0-9_-]*$/,
  "the behavior's name without the item's: lowercase letters, digits, hyphens and underscores",
);

/** Who must report: by name, or only as a run of one type or one behavior. */
const RequirementSchema = z.union([
  VerifierName.transform((name): Requirement => ({ name })),
  z.object({
    name: VerifierName,
    type: z.string().min(1).optional(),
    /** The behavior must be `<item>-<checker>`. */
    checker: BehaviorSuffix.optional(),
  }).strict().refine(
    ({ type, checker }) => checker === undefined || type !== undefined,
    { path: ["type"], message: "say which type the checker is" },
  ),
]);
interface Requirement {
  name: string;
  type?: string;
  checker?: string;
}

const SettingsSchema = z.object({
  /** Who must report on each kind of subject. An empty list is a choice. */
  requiredVerifiers: z.record(SubjectKind, z.array(RequirementSchema))
    .optional(),
  /** The scale, worst first. */
  severities: z.array(z.string().min(1)).min(1).default([
    "critical",
    "high",
    "medium",
    "low",
  ]),
  /** Which severities block. */
  blocking: z.array(z.string()).default(["critical", "high"]),
  /** Also block an open finding when this is true. */
  blockWhen: z.string().optional(),
  /** Who may dispose of a finding, and how. Nobody can without it. */
  acceptWhen: z.string().optional(),
  /** `stop` reports `repeated` when a round has the last one's blockers. */
  sameBlockersTwice: z.enum(["allow", "stop"]).default("allow"),
  /** The shape of a finding's `data`. */
  dataSchema: TeamSchemaSchema.optional(),
  /** The same for one verifier's findings, by verifier. */
  kindSchemas: z.record(VerifierName, TeamSchemaSchema).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const RULES: Record<"blockWhen" | "acceptWhen", RuleSpec> = {
  blockWhen: { variables: ["finding", "subject", "verifier"], failsAs: true },
  acceptWhen: {
    variables: ["finding", "subject", "verifier", "actor", "disposition"],
    failsAs: false,
  },
};

const DISPOSITIONS = [
  "open",
  "accepted",
  "wont_fix",
  "deferred",
  "rejected",
  "resolved",
] as const;
type Disposition = typeof DISPOSITIONS[number];

const LocationSchema = z.object({
  path: z.string().min(1),
  line: z.number().int().min(1).optional(),
}).strict();

/** A finding as a checker reports it. */
const ReportedSchema = z.object({
  rule: z.string().min(1).optional().describe(
    "The checker's own name for the problem, the same every time",
  ),
  severity: z.string(),
  title: z.string().min(1),
  detail: z.string().optional(),
  location: LocationSchema.optional(),
  tags: z.array(z.string()).default([]),
  evidenceRefs: z.array(z.string()).default([]),
  data: z.record(z.string(), z.unknown()).default({}),
}).strict();

const DisposedSchema = AttributionSchema.extend({
  disposition: z.enum(DISPOSITIONS),
  reason: z.string(),
  at: z.string(),
});

const FindingSchema = ReportedSchema.extend({
  id: z.string(),
  dataSchemaVersion: z.string().optional(),
  disposition: z.enum(DISPOSITIONS),
  /** Who disposed of it, and why. */
  disposed: DisposedSchema.optional(),
  /** What was decided about it on an earlier version. It no longer counts. */
  previousDisposition: DisposedSchema.extend({ subject: z.string() })
    .optional(),
});
type Finding = z.infer<typeof FindingSchema>;

const VERDICTS = ["pass", "fail", "error", "skipped"] as const;

/** One verifier's full answer about a subject. */
const AnswerSchema = AttributionSchema.extend({
  verifier: z.string(),
  verdict: z.enum(VERDICTS),
  reason: z.string().optional(),
  findings: z.array(FindingSchema),
  /** The run it was read from. */
  receipt: ProducedSchema.optional(),
  /** The id of the behavior whose run it is. Older answers have none. */
  producedBy: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Answer = z.infer<typeof AnswerSchema>;

const store = new SubjectStore(AnswerSchema);

/**
 * The checkers that outcome was asked about, for whoever repairs. Each stage
 * asks about its own, so one that passes must not hide another that failed.
 */
const AskedSchema = z.object({
  subject: z.string(),
  together: z.array(z.array(z.string())),
});
const askedName = async (subject: Subject) =>
  `asked-${await subjectKey(subject)}`;

async function askedAbout(
  context: LedgerContext,
  subject: Subject,
): Promise<string[][]> {
  const asked = await context.readResource(await askedName(subject));
  return asked ? AskedSchema.parse(asked).together : [];
}

interface Rules {
  readonly settings: Settings;
  readonly rules: RuleSet;
  readonly data: TeamData;
}

function compile(context: CelContext, settings: Settings): Rules {
  const unknown = settings.blocking.filter((s) =>
    !settings.severities.includes(s)
  );
  if (unknown.length > 0) {
    throw new FactoryError(
      "settings_invalid",
      `Settings are refused: blocking has ${
        unknown.join(", ")
      }, which severities does not`,
    );
  }
  return {
    settings,
    rules: RuleSet.compile(context, RULES, {
      blockWhen: settings.blockWhen,
      acceptWhen: settings.acceptWhen,
    }),
    data: TeamData.compile(settings),
  };
}

/** The same, for `open` and `repin`, which must say who has to report. */
function compileComplete(context: CelContext, settings: Settings): Rules {
  if (Object.keys(settings.requiredVerifiers ?? {}).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: requiredVerifiers must name each kind of subject to judge",
    );
  }
  return compile(context, settings);
}

/**
 * The verifiers a kind needs. A kind the settings leave out is refused, since
 * with nobody required it would look clean before anyone had checked it.
 */
function requiredFor(settings: Settings, kind: string): Requirement[] {
  const required = settings.requiredVerifiers;
  if (!required || !Object.hasOwn(required, kind)) {
    throw new FactoryError(
      "settings_invalid",
      `requiredVerifiers says nothing about "${kind}"; list who must check it, or an empty list for nobody`,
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

function blocks(
  { settings, rules }: Rules,
  subject: Subject,
  verifier: string,
  finding: Finding,
): boolean {
  if (finding.disposition !== "open") return false;
  return settings.blocking.includes(finding.severity) ||
    // Judged on a scale the team has since replaced.
    !settings.severities.includes(finding.severity) ||
    rules.evaluate("blockWhen", { finding, subject, verifier })?.value === true;
}

function blockers(
  rules: Rules,
  subject: Subject,
  answers: readonly Answer[],
): Set<string> {
  return new Set(
    answers.flatMap(({ verifier, findings }) =>
      findings.filter((f) => blocks(rules, subject, verifier, f))
        .map((f) => `${verifier}:${f.id}`)
    ),
  );
}

/** Whether an answer can count: only from what its verifier must be. */
function counts(
  required: readonly Requirement[],
  { verifier, receipt }: Answer,
  item: string,
): boolean {
  const { type, checker } = required.find(({ name }) => name === verifier) ??
    {};
  return (type === undefined || receipt?.type === type) &&
    (checker === undefined || receipt?.behavior === `${item}-${checker}`);
}

/**
 * The one answer that stands for each verifier: the last that can count, or
 * without any the last of all.
 */
function standing(
  { settings }: Rules,
  { kind, id }: Subject,
  answers: readonly Answer[],
): Answer[] {
  const required = settings.requiredVerifiers?.[kind] ?? [];
  return [...new Set(answers.map((a) => a.verifier))].map((verifier) => {
    const own = answers.filter((a) => a.verifier === verifier);
    return own.findLast((a) => counts(required, a, id)) ?? own.at(-1)!;
  });
}

/** The newest subject of the same kind judged in an earlier round. */
function lastRound(
  all: readonly Judged<Answer>[],
  subject: Subject,
): Judged<Answer> | undefined {
  let last: { round: number; judged: Judged<Answer> } | undefined;
  for (const judged of all) {
    const { kind, round } = parseSubject(judged.subject);
    if (kind !== subject.kind || round >= subject.round) continue;
    if (!last || round > last.round) last = { round, judged };
  }
  return last?.judged;
}

/** When it was judged: a run recorded again later is no newer for that. */
function judgedWhen(answer: Answer): string {
  return answer.receipt?.createdAt ?? answer.at;
}

/** What a checker said last. */
const lastOf = (answers: readonly Answer[], checker: string) =>
  answers.filter((a) => a.receipt?.behavior === checker)
    .toSorted((a, b) => judgedWhen(a) < judgedWhen(b) ? -1 : 1).at(-1);

/**
 * Whether a checker still has the settings that it gave this answer with. Not
 * when nobody can tell, as with a checker that does not say which it had.
 */
async function hasItsSettings(
  context: RecordsContext,
  { receipt, producedBy }: Answer,
): Promise<boolean> {
  if (!receipt || !producedBy) return false;
  const { id, records } = await ownRecords(context, receipt.behavior);
  // Another one had the name when it gave this answer.
  if (id !== producedBy) return false;
  const run = records.find(({ name, version }) =>
    name === receipt.name && version === receipt.version
  );
  const details = run?.attributes.details as
    | { settingsVersion?: unknown }
    | undefined;
  const now = records.find(({ name }) => name === SETTINGS_NAME)?.attributes
    .settingsVersion;
  return now !== undefined && now === details?.settingsVersion;
}

/**
 * Whether the item's evidence ledger has the run too. A checker tells it last,
 * so without it the run was cut off, and only a new one completes the record.
 */
async function isEvidence(
  context: RecordsContext,
  { id }: Subject,
  { receipt, producedBy }: Answer,
): Promise<boolean> {
  if (!receipt || !producedBy) return false;
  const saved = z.object({
    entries: z.array(z.object({
      receipt: ProducedSchema.optional(),
      producedBy: z.string().optional(),
    })),
  });
  const { id: ledger, records } = await ownRecords(
    context,
    ledgerInstanceName(id, "evidence"),
  );
  if (!ledger) return false;
  const index = records.find(({ name }) => name === "subjects-main")
    ?.attributes.keys;
  return records.some(({ name, attributes }) =>
    Array.isArray(index) && index.includes(name) &&
    saved.safeParse(attributes).data?.entries.some((one) =>
      one.producedBy === producedBy &&
      one.receipt?.behavior === receipt.behavior &&
      one.receipt.name === receipt.name &&
      one.receipt.version === receipt.version
    )
  );
}

/** What the answers about a subject come to, for a gate to read. */
function judge(
  rules: Rules,
  all: readonly Judged<Answer>[],
  subject: Subject,
): Judgement {
  const required = requiredFor(rules.settings, subject.kind);
  const text = formatSubject(subject);
  const answers = standing(
    rules,
    subject,
    all.find((j) => j.subject === text)?.entries ?? [],
  );
  const counted = required.map(({ name }) =>
    answers.find((a) =>
      a.verifier === name && a.verdict !== "skipped" &&
      counts(required, a, subject.id)
    )
  );
  const missing = counted.filter((answer) => !answer).length;
  const blocking = blockers(rules, subject, answers);

  let repeated = false;
  if (
    rules.settings.sameBlockersTwice === "stop" && missing === 0 &&
    blocking.size > 0
  ) {
    const last = lastRound(all, subject);
    const before = last &&
      blockers(
        rules,
        parseSubject(last.subject),
        standing(rules, subject, last.entries),
      );
    repeated = before?.size === blocking.size && before.isSupersetOf(blocking);
  }
  // A gate may read these by name, so one that cannot count must not show.
  const told = answers.filter((a) => counts(required, a, subject.id));
  return {
    summary: {
      blocking: blocking.size,
      open: answers.flatMap((a) => a.findings)
        .filter((f) => f.disposition === "open").length,
      missingVerifiers: missing,
      errored: counted.filter((a) => a?.verdict === "error").length,
      verifiers: Object.fromEntries(
        told.map((a) => [a.verifier, a.verdict]),
      ),
      verifiedAt: Object.fromEntries(
        told.filter((a) => a.verdict !== "skipped")
          .map((a) => [a.verifier, judgedWhen(a)]),
      ),
      ...(repeated ? { repeated: true } : {}),
    },
    judgedAt: oldestOf(
      (required.length > 0 ? counted : answers).map((a) => a && judgedWhen(a)),
    ),
  };
}

interface Outcome {
  /** `attention` when no checker can settle it, so a person should look. */
  readonly result: "pass" | "fail" | "attention";
  readonly why: string;
}

/**
 * What the named checkers came to, by the answers read from their own runs.
 * Verifiers that belong to another stage play no part.
 */
function outcomeOf(
  rules: Rules,
  subject: Subject,
  answers: readonly Answer[],
  checkers: readonly string[],
): Outcome {
  const required = requiredFor(rules.settings, subject.kind);
  const unsettled: string[] = [];
  const failed: string[] = [];
  let passed = 0;
  for (const checker of new Set(checkers)) {
    const answer = lastOf(answers, checker);
    if (!answer) {
      unsettled.push(`${checker} left no answer`);
      continue;
    }
    const { verifier, verdict, reason } = answer;
    const blocking = blockers(rules, subject, [answer]).size;
    if (!counts(required, answer, subject.id)) {
      unsettled.push(
        `${checker} is not the checker that "${verifier}" needs`,
      );
    } else if (verdict === "error") {
      unsettled.push(`${checker} could not run: ${reason}`);
    } else if (blocking > 0 || verdict === "fail") {
      failed.push(
        blocking > 0
          ? `${checker} found ${blocking} blocking`
          : `${checker} says fail`,
      );
    } else if (verdict === "pass") passed++;
    else if (required.some(({ name }) => name === verifier)) {
      unsettled.push(`${checker} is required and skipped: ${reason}`);
    }
  }
  if (unsettled.length > 0) {
    return { result: "attention", why: [...unsettled, ...failed].join("; ") };
  }
  if (failed.length > 0) return { result: "fail", why: failed.join("; ") };
  return passed > 0
    ? { result: "pass", why: `${passed} passed` }
    : { result: "attention", why: "nothing was checked" };
}

/** What to repair: what blocks, or all that a plain fail left open. */
function toRepair(
  rules: Rules,
  subject: Subject,
  answers: readonly Answer[],
) {
  return standing(rules, subject, answers).flatMap(
    ({ verifier, verdict, findings }) => {
      const open = findings.filter((f) => f.disposition === "open");
      const blocking = open.filter((f) => blocks(rules, subject, verifier, f));
      const wanted = blocking.length === 0 && verdict === "fail"
        ? open
        : blocking;
      return wanted.map(({ rule, severity, title, detail, location }) => ({
        verifier,
        ...(rule === undefined ? {} : { rule }),
        severity,
        title,
        ...(detail === undefined ? {} : { detail }),
        ...(location === undefined ? {} : { location }),
      }));
    },
  );
}

/** Saves, then writes what the subject comes to onto the item. */
function report(
  context: LedgerContext,
  rules: Rules,
  subject: Subject,
  save: () => Promise<void> = () => Promise.resolve(),
): Promise<void> {
  return saveAndNote(context, LEDGER, subject, async () => {
    await keepSettings(context, SettingsSchema, attributionFrom(context));
    await save();
    return judge(rules, await store.all(context), subject);
  });
}

function own(text: string, context: LedgerContext): Subject {
  return parseOwnSubject(text, context.definition.name, LEDGER);
}

interface Report {
  subject: string;
  verifier: string;
  verdict: typeof VERDICTS[number];
  reason?: string;
  findings: z.infer<typeof ReportedSchema>[];
  by?: By;
}

/** What a checker's own record says it found. */
const RecordedSchema = z.object({
  verdict: z.enum(VERDICTS),
  reason: z.string().min(1).optional(),
  findings: z.array(ReportedSchema).default([]),
  by: BySchema.optional(),
});

/** Refuses an answer that contradicts itself, rather than guessing. */
function requireSound(answer: Report, settings: Settings): void {
  const { verdict, findings } = answer;
  const refuse = (why: string) =>
    new FactoryError("answer_invalid", `"${answer.verifier}" ${why}`);
  if (verdict === "fail" && findings.length === 0) {
    throw refuse("failed without a finding, so nothing would block");
  }
  if (verdict === "error" || verdict === "skipped") {
    if (findings.length > 0) throw refuse(`has findings with "${verdict}"`);
    if (!answer.reason) throw refuse(`gives no reason for "${verdict}"`);
  }
  const scale = settings.severities;
  const unknown = findings.find((f) => !scale.includes(f.severity));
  if (unknown) {
    throw refuse(
      `uses the severity "${unknown.severity}"; the scale is ${
        scale.join(", ")
      }`,
    );
  }
}

/** The same text for the same content, whatever order its keys are in. */
function canonical(value: unknown): string {
  return JSON.stringify(
    value,
    (_, v) =>
      v && typeof v === "object" && !Array.isArray(v)
        ? Object.fromEntries(
          Object.entries(v).toSorted(([a], [b]) => a < b ? -1 : 1),
        )
        : v,
  );
}

/**
 * Whether a verifier that ran again on the same version means the same thing.
 * It compares everything a rule can read that says how bad it is.
 */
function unchanged(a: Finding, b: z.infer<typeof ReportedSchema>): boolean {
  return a.severity === b.severity && a.title === b.title &&
    a.location?.path === b.location?.path &&
    a.location?.line === b.location?.line &&
    canonical(a.data) === canonical(b.data) &&
    canonical(a.tags.toSorted()) === canonical(b.tags.toSorted());
}

/** The answer's findings with ids, and what was decided about each before. */
async function identified(
  answer: Report,
  rules: Rules,
  all: readonly Judged<Answer>[],
  subject: Subject,
): Promise<Finding[]> {
  const ids = await findingIds(answer.verifier, answer.findings);
  const last = lastRound(all, subject);
  const find = (judged: Judged<Answer> | undefined, id: string) =>
    standing(rules, subject, judged?.entries ?? [])
      .find((a) => a.verifier === answer.verifier)
      ?.findings.find((f) => f.id === id);
  const now = all.find((j) => j.subject === formatSubject(subject));
  return answer.findings.map((reported, i) => {
    const id = ids[i];
    const version = rules.data.validate(reported.data, answer.verifier);
    const same = find(now, id);
    const keep = same?.disposed && unchanged(same, reported);
    const before = find(last, id);
    const previous = before?.disposed
      ? { ...before.disposed, subject: last!.subject }
      : before?.previousDisposition;
    return {
      ...reported,
      id,
      ...(version ? { dataSchemaVersion: version } : {}),
      disposition: keep ? same.disposition : "open",
      ...(keep ? { disposed: same.disposed } : {}),
      ...(previous ? { previousDisposition: previous } : {}),
    };
  });
}

function requireAllowed(
  rules: Rules,
  subject: Subject,
  verifier: string,
  finding: Finding,
  disposition: Disposition,
  attribution: Attribution,
): void {
  if (disposition === "open") return;
  const { by, ...rest } = attribution;
  const outcome = rules.rules.evaluate("acceptWhen", {
    finding,
    subject,
    verifier,
    actor: { ...by, ...rest },
    disposition,
  });
  if (outcome?.value) return;
  throw new FactoryError(
    "not_allowed",
    `"${by.id}" may not mark a finding ${disposition}: ${
      outcome === undefined
        ? "no acceptWhen rule is set, so nobody can"
        : outcome.failure ?? "acceptWhen does not allow it"
    }`,
  );
}

/**
 * What a checker's own run recorded as this verifier. Everything in the answer
 * comes from the record, so a real run cannot vouch for another verdict.
 */
async function answerFrom(
  context: RecordsContext,
  receipt: Receipt,
  subject: string,
  verifier: string,
) {
  const record = await recordFrom(context, receipt, {
    subject,
    evidence: { kind: "check_run", name: verifier },
  });
  const answer = RecordedSchema.safeParse(record.attributes);
  if (!answer.success) {
    throw receiptRefused(receipt, "does not hold a verdict and findings");
  }
  const { receipt: from, producedBy } = record;
  return { answer: answer.data, receipt: from, producedBy };
}

const done = () => ({ dataHandles: [] });
const SettingsArgument = z.record(z.string(), z.unknown());

/** Problems found about a subject, by whom, and what was done about each. */
export const model = {
  type: "@swamp/factory/findings",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.22.2",
    description:
      "requiredVerifiers can name a behavior type; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.1",
    description:
      "Receipts can name a version, settings are saved at first use, and outcome says what some checkers came to; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.2",
    description:
      "requiredVerifiers can name one checker as well as its type; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "After a repin, open accepts only the settings in force; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.4",
    description: "Only the README changes; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description:
      "blockers says what a repair has to fix, and outcome can be told why a person should look; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.2",
    description:
      "Only the README and the shared code change; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "outcome takes because, which adds to why when the checkers come to fail; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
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
    toVersion: "2026.12.28.1",
    description:
      "answered says which checkers need not run again after a crash; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.2",
    description:
      "A receipt says which behavior saved the record, and answered counts only what the present checker said. An answer from before this version is checked once more; settings stay as they are",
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
    asked: kept("The checkers outcome was asked about", AskedSchema),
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
      description: "Give the ledger its settings, before anything is judged",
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
        "Record a verifier's full answer about a subject, in place of its last one from the same source",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
        verifier: VerifierName,
        verdict: z.enum(VERDICTS).optional(),
        reason: z.string().min(1).optional().describe(
          "Needed when the verdict is error or skipped",
        ),
        findings: z.array(ReportedSchema).optional(),
        by: BySchema.optional(),
        receipt: ReceiptSchema.optional().describe(
          "The checker's own record, instead of verdict, reason, findings and by",
        ),
      }).refine(
        ({ receipt, verdict, reason, findings, by }) =>
          receipt ? !(verdict || reason || findings || by) : verdict,
        {
          message:
            "Give a verdict, or a receipt alone: a receipt brings its own answer",
        },
      ),
      execute: reportsKept(async (
        given: Partial<Report> & {
          subject: string;
          verifier: string;
          receipt?: Receipt;
        },
        context: LedgerContext & RecordsContext,
      ) => {
        const { subject: about, verifier } = given;
        const subject = own(about, context);
        const rules = await current(context);
        requiredFor(rules.settings, subject.kind);
        const { answer, receipt, producedBy } = given.receipt
          ? await answerFrom(context, given.receipt, about, verifier)
          : { answer: RecordedSchema.parse(given) };
        const args: Report = { subject: about, verifier, ...answer };
        requireSound(args, rules.settings);
        const attribution = attributionFrom(context, args.by);
        const all = await store.all(context);
        const findings = await identified(args, rules, all, subject);
        const answers = await store.entries(context, subject);
        // A claim never takes the place of a run, nor one behavior's run
        // another's.
        const others = answers.filter((a) =>
          a.verifier !== verifier || a.receipt?.type !== receipt?.type ||
          a.receipt?.behavior !== receipt?.behavior
        );
        // An older run recorded late must not hide what a newer one found, so
        // runs of one type stay in the order they were made.
        const newer = (a: Answer) =>
          a.verifier === verifier && receipt !== undefined &&
          a.receipt?.type === receipt.type &&
          a.receipt.createdAt > receipt.createdAt;
        const outdated = answers.some((a) => newer(a) && !others.includes(a));
        const before = others.findIndex(newer);
        await report(
          context,
          rules,
          subject,
          () =>
            outdated ? Promise.resolve() : store.save(
              context,
              subject,
              others.toSpliced(before < 0 ? others.length : before, 0, {
                verifier: args.verifier,
                verdict: args.verdict,
                ...(args.reason ? { reason: args.reason } : {}),
                findings,
                ...attribution,
                ...(receipt ? { receipt, producedBy } : {}),
                settingsVersion: rules.settingsVersion,
                at: new Date().toISOString(),
              }),
            ),
        );
        return done();
      }),
    },
    dispose: {
      description:
        "Decide what happens to a finding, when acceptWhen allows it. It holds for this version only",
      arguments: z.object({
        subject: z.string(),
        verifier: VerifierName,
        finding: z.string().describe("The finding's id"),
        disposition: z.enum(DISPOSITIONS),
        reason: z.string().min(1),
        by: BySchema.optional(),
      }),
      execute: reportsKept(async (
        args: {
          subject: string;
          verifier: string;
          finding: string;
          disposition: Disposition;
          reason: string;
          by?: By;
        },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        const rules = await current(context);
        const answers = await store.entries(context, subject);
        const answer = standing(rules, subject, answers)
          .find((a) => a.verifier === args.verifier);
        const finding = answer?.findings.find((f) => f.id === args.finding);
        if (!finding) {
          throw new FactoryError(
            "finding_unknown",
            `"${args.verifier}" has no finding "${args.finding}" about "${args.subject}"`,
          );
        }
        const attribution = attributionFrom(context, args.by);
        requireAllowed(
          rules,
          subject,
          args.verifier,
          finding,
          args.disposition,
          attribution,
        );
        const next: Finding = {
          ...finding,
          disposition: args.disposition,
          disposed: {
            ...attribution,
            disposition: args.disposition,
            reason: args.reason,
            at: new Date().toISOString(),
          },
        };
        await report(context, rules, subject, () =>
          store.save(
            context,
            subject,
            answers.map((a) =>
              a === answer
                ? {
                  ...a,
                  findings: a.findings.map((f) => f === finding ? next : f),
                }
                : a
            ),
          ));
        return done();
      }),
    },
    summary: {
      description: "Write the subject's note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: LedgerContext) => {
          const subject = own(args.subject, context);
          const rules = await current(context);
          requiredFor(rules.settings, subject.kind);
          await report(context, rules, subject);
          return done();
        },
      ),
    },
    outcome: {
      description:
        "What the named checkers came to for a subject: pass, fail or attention, when a person should look",
      // Not a read, since swamp runs those without the ledger's lock. Two at
      // once would then lose one of the lists that blockers goes by.
      arguments: z.object({
        subject: z.string(),
        checkers: z.array(z.string()).describe("Behavior names"),
        attention: z.string().default("").describe(
          "Why a person should look, whatever the checkers say",
        ),
        because: z.string().default("").describe(
          "What else to say when they come to fail",
        ),
      }),
      execute: async (
        { attention, because, ...args }: {
          subject: string;
          checkers: string[];
          attention: string;
          because: string;
        },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        const rules = await current(context);
        const answers = await store.entries(context, subject);
        const found = outcomeOf(rules, subject, answers, args.checkers);
        const together = await askedAbout(context, subject);
        const checkers = [...new Set(args.checkers)].sort();
        // None at all says nothing about what there is to repair.
        if (
          checkers.length > 0 &&
          !together.some((one) => one.join("\n") === checkers.join("\n"))
        ) {
          await context.writeResource("asked", await askedName(subject), {
            subject: args.subject,
            together: [...together, checkers],
          });
        }
        const handle = await context.writeResource("view", "outcome-main", {
          ...args,
          ...(attention
            ? { result: "attention", why: `${attention}; ${found.why}` }
            : because && found.result === "fail"
            ? { ...found, why: `${found.why}; ${because}` }
            : found),
        });
        return { dataHandles: [handle] };
      },
    },
    answered: {
      description:
        "Which of the named checkers have said pass or fail about a subject since a moment, with the settings they have now",
      kind: "read" as const,
      arguments: z.object({
        subject: z.string(),
        checkers: z.array(z.string()).describe("Behavior names"),
        since: z.iso.datetime({ offset: true }),
      }),
      execute: async (
        args: { subject: string; checkers: string[]; since: string },
        context: LedgerContext & RecordsContext,
      ) => {
        const subject = own(args.subject, context);
        const rules = await current(context);
        // From the whole record: a run that was killed while it saved can have
        // left an answer that no note will ever show.
        const answers =
          (await store.all(context)).find((judged) =>
            sameSubject(parseSubject(judged.subject), subject)
          )?.entries ?? [];
        const required = requiredFor(rules.settings, subject.kind);
        const answered: string[] = [];
        for (const checker of new Set(args.checkers)) {
          const answer = lastOf(answers, checker);
          if (
            answer && ["pass", "fail"].includes(answer.verdict) &&
            counts(required, answer, subject.id) &&
            Date.parse(judgedWhen(answer)) >= Date.parse(args.since) &&
            await hasItsSettings(context, answer) &&
            await isEvidence(context, subject, answer)
          ) answered.push(checker);
        }
        const handle = await context.writeResource("view", "answered-main", {
          ...args,
          answered,
        });
        return { dataHandles: [handle] };
      },
    },
    blockers: {
      description:
        "What a repair of a subject has to fix, once all checkers that outcome was asked about together have answered and one failed",
      kind: "read" as const,
      arguments: z.object({ subject: z.string() }),
      execute: async (args: { subject: string }, context: LedgerContext) => {
        const subject = own(args.subject, context);
        const rules = await current(context);
        const answers = await store.entries(context, subject);
        const outcomes: Outcome[] = (await askedAbout(context, subject))
          .map((checkers) => outcomeOf(rules, subject, answers, checkers));
        const { result, why }: Outcome =
          outcomes.find(({ result }) => result === "fail") ??
            outcomes.find(({ result }) => result !== "pass") ??
            outcomes[0] ??
            { result: "attention", why: "outcome was never asked about it" };
        const handle = await context.writeResource("view", "blockers-main", {
          subject: args.subject,
          result,
          why,
          blockers: result === "fail" ? toRepair(rules, subject, answers) : [],
        });
        return { dataHandles: [handle] };
      },
    },
    repin: {
      description: "Change the settings, and judge everything by the new ones",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const rules = compileComplete(
          context,
          parseSettings(SettingsSchema, args.settings),
        );
        const all = await store.all(context);
        const subjects = all.map((j) => own(j.subject, context));
        for (const { kind } of subjects) requiredFor(rules.settings, kind);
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
          return (subject) => Promise.resolve(judge(rules, all, subject));
        });
        return done();
      }),
    },
    show: {
      description: "Every subject judged, with each answer and its findings",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const rules = await current(context);
        const all = await store.all(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion: rules.settingsVersion,
          subjects: all.map((judged) => ({
            ...judged,
            summary: judge(rules, all, parseSubject(judged.subject)).summary,
          })),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
