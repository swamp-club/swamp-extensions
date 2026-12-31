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
import { kept, SubjectStore } from "./_lib/factory/ledger.ts";
import {
  type Judgement,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import { onlyOwn, type OwnRecords } from "./_lib/factory/own_records.ts";
import {
  type Produced,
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
  /** `deciders` is listed highest first, and the first with an answer decides. */
  precedence: z.boolean().optional(),
  /** `outcomes` is listed highest first, so a rule can cap those below it. */
  ranked: z.boolean().optional(),
}).strict().superRefine(({ precedence, deciders }, context) => {
  if (!precedence) return;
  const refuse = (message: string) =>
    context.addIssue({ code: "custom", path: ["deciders"], message });
  const names = deciders.flatMap((allowed) =>
    typeof allowed === "string" ? [] : [allowed.name]
  );
  // Whether a bare type was asked has no answer: anybody can make another one.
  if (names.length < deciders.length) {
    refuse("with precedence each needs a type and a name");
  }
  if (new Set(names).size < names.length) refuse("lists one name twice");
});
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
  /** Whether it came to an answer. Asking for a person is one. */
  answered: z.boolean({
    error:
      "it must be true or false. A decider from before 2026.12.23.4 does " +
      "not say, so upgrade it",
  }),
  /** What its caller told it. */
  inputs: z.record(z.string(), z.unknown()),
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

/** A rule that limits the deciders below its own. */
const CapSchema = z.object({ rule: z.string(), outcome: z.string() }).strict();

/** What a rule decider adds under `details` when it leaves a question open. */
const PassedSchema = z.object({
  /** Every rule was evaluated, and none holds. */
  noRule: z.boolean().optional(),
  /** The highest outcomes that those below may give. */
  atMost: z.array(CapSchema).optional(),
});

/** What a cap did to an answer. */
const CappedSchema = z.object({
  from: z.string(),
  to: z.string(),
  rule: z.string(),
  by: z.string(),
});
type Capped = z.infer<typeof CappedSchema>;

/** The run an answer was read from, and what the caller gave it. */
const RunReceiptSchema = ProducedSchema.extend({
  inputs: AnswerSchema.shape.inputs.optional(),
});

const OverriddenSchema = z.object({
  outcome: z.string(),
  by: BySchema,
  confidence: z.number().optional(),
  receipt: RunReceiptSchema.optional(),
  /** What a rule had made of it. */
  capped: CappedSchema.optional(),
  at: z.string(),
});

const EntrySchema = AttributionSchema.extend({
  kind: z.enum(["answer", "override"]),
  question: z.string(),
  ...AnswerSchema.omit({ by: true, inputs: true }).partial().shape,
  outcome: z.string(),
  ...PassedSchema.shape,
  receipt: RunReceiptSchema.optional(),
  /** The id of the decider that ran, which a new one of its name has not. */
  producedBy: z.string().optional(),
  /** How many runs it stands for: see `supersedes`. One without it. */
  times: z.number().int().min(1).optional(),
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
  readonly capped?: Capped;
  /** What deciders below the one that decided said instead. */
  readonly overruled?: readonly { by: string; outcome: string }[];
}

type Weighed = Pick<Outcome, "outcome" | "why" | "blockers">;

/** Where a question stands. */
interface Standing {
  /** Missing until everybody who was asked has answered, or somebody overrides. */
  readonly decided?: Outcome;
  /**
   * What those who answered so far come to, whoever has their names now. An
   * override must see it.
   */
  readonly soFar?: Outcome;
  /** Who answered, or who overrode them. */
  readonly by: readonly By[];
  /** How often the deciders that count were asked. */
  readonly attempts: number;
  /** The last run of each decider that did not answer then. */
  readonly unanswered: readonly Entry[];
  /** With precedence, the deciders it waits for that nobody asked. */
  readonly unasked: readonly string[];
  /** Why the answer of a decider that is not there to ask holds it back. */
  readonly held: readonly string[];
}

/** An entry, and whether the decider that ran is the one with its name now. */
interface Placed {
  readonly entry: Entry;
  readonly whose: "present" | "replaced" | "unknown";
  /** Why nobody can tell who has the name it ran under. */
  readonly unknown?: string;
}

/**
 * Tells whose name a decider's name is now. It asks swamp once for each name,
 * however many answers there are.
 */
class Names {
  readonly #context: RecordsContext;
  readonly #known = new Map<string, Promise<OwnRecords>>();

  constructor(context: RecordsContext) {
    const { definitionRepository } = context;
    type Found = ReturnType<
      NonNullable<typeof definitionRepository>["findByNameGlobal"]
    >;
    const found = new Map<string, Found>();
    this.#context = {
      queryData: context.queryData?.bind(context),
      dataRepository: context.dataRepository,
      ...(definitionRepository && {
        definitionRepository: {
          findByNameGlobal: async (name) => {
            if (!found.has(name)) {
              found.set(name, definitionRepository.findByNameGlobal(name));
            }
            return await found.get(name)!;
          },
        },
      }),
    };
  }

  #holder(name: string): Promise<OwnRecords> {
    const known = this.#known.get(name) ?? onlyOwn(this.#context, name, []);
    this.#known.set(name, known);
    return known;
  }

  /**
   * The entries about one subject, and whose they are. One from before they
   * said so is the present decider's only when that very run is among its own:
   * every behavior counts its versions from 1, so time tells two apart.
   */
  async place(subject: string, entries: readonly Entry[]): Promise<Placed[]> {
    const placed = await Promise.all(entries.map(async (entry) => {
      const { receipt, producedBy } = entry;
      if (!receipt) return { entry, whose: "present" as const };
      const { id, unknown } = await this.#holder(receipt.behavior);
      if (id === undefined) {
        return { entry, whose: "unknown" as const, unknown };
      }
      if (producedBy !== undefined) {
        const whose = producedBy === id ? "present" : "replaced";
        return { entry, whose } as const;
      }
      try {
        return await this.#saved(subject, entry, receipt)
          ? { entry: { ...entry, producedBy: id }, whose: "present" as const }
          : { entry, whose: "replaced" as const };
      } catch (error) {
        const why = error instanceof Error ? error.message : String(error);
        return { entry, whose: "unknown" as const, unknown: why };
      }
    }));
    // One that was renamed is there under its new name, but has no say any more
    // under an old name that somebody else has now.
    const present = new Set(
      placed.filter(({ whose }) => whose === "present")
        .flatMap(({ entry }) => entry.producedBy ?? []),
    );
    return placed.map((one) =>
      one.whose === "unknown" && present.has(one.entry.producedBy ?? "")
        ? { ...one, whose: "present" }
        : one
    );
  }

  /** Whether the decider that has the name now saved the run of this entry. */
  async #saved(
    subject: string,
    { question }: Entry,
    { behavior, name, version, createdAt }: Produced,
  ): Promise<boolean> {
    if (!this.#context.queryData) throw new Error("records cannot be read");
    try {
      const { receipt } = await recordFrom(
        this.#context,
        { behavior, name, version },
        { subject, evidence: { kind: "decision", name: question } },
      );
      return receipt.createdAt === createdAt;
    } catch (error) {
      if (error instanceof FactoryError) return false;
      throw error;
    }
  }
}

/** One decider's runs about a version, oldest first. */
interface Runs {
  readonly type: string;
  /** The name it has now, or had last. */
  readonly behavior: string;
  /** Why nobody can tell who has that name. */
  readonly unknown?: string;
  readonly last: Entry;
  readonly answers: readonly Entry[];
}

/** What an answer comes to once the team's threshold is applied to it. */
function weighed(
  { outcomes, minConfidence }: Question,
  answer: Entry,
): Weighed {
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

/** The same text for the same values, whatever the order of their keys. */
function canonical(value: unknown): string {
  return JSON.stringify(
    value,
    (_key, inner) =>
      typeof inner === "object" && inner !== null && !Array.isArray(inner)
        // As pairs, since an object puts keys that look like numbers first.
        ? { pairs: Object.entries(inner).sort(([a], [b]) => a < b ? -1 : 1) }
        : inner,
  );
}

/**
 * Whether only the newer of two runs needs keeping, so that asking over and
 * over does not fill the ledger: when a decider twice did not answer, or a rule
 * was told the same. What an AI answered is always kept.
 */
function supersedes(a: Entry, b: Entry): boolean {
  const [one, other] = [a.receipt, b.receipt];
  return one !== undefined && other !== undefined &&
    a.question === b.question && one.type === other.type &&
    one.behavior === other.behavior && a.producedBy === b.producedBy &&
    a.answered !== undefined && a.answered === b.answered &&
    (!a.answered || a.by.kind === "rule" && b.by.kind === "rule" &&
        canonical(one.inputs) === canonical(other.inputs));
}

/** The entries with one more run, unless that very run is there already. */
function withRun(entries: readonly Entry[], next: Entry): Entry[] {
  const { behavior, type, name, version, createdAt } = next.receipt!;
  const recorded = entries.some(({ question, receipt, producedBy }) =>
    question === next.question && receipt?.behavior === behavior &&
    producedBy === next.producedBy &&
    receipt.type === type && receipt.name === name &&
    receipt.version === version && receipt.createdAt === createdAt
  );
  if (recorded) return [...entries];
  const last = entries.find((entry) => supersedes(next, entry));
  if (!last) return [...entries, next];
  // An older run recorded late must not hide what a newer one said.
  const newer = decidedWhen(next) < decidedWhen(last) ? last : next;
  return [
    ...entries.filter((entry) => entry !== last),
    { ...newer, times: (last.times ?? 1) + 1 },
  ];
}

/** The lowest of some caps; undefined when the settings do not rank them. */
function strictest<T extends z.infer<typeof CapSchema>>(
  { outcomes, ranked }: Question,
  caps: readonly T[],
): T | undefined {
  if (!ranked || caps.some(({ outcome }) => !outcomes.includes(outcome))) {
    return undefined;
  }
  return caps.toSorted((a, b) =>
    outcomes.indexOf(b.outcome) - outcomes.indexOf(a.outcome)
  )[0];
}

/** What an answer comes down to, to compare it with another and to show it. */
function said(question: Question, { outcome, noRule, atMost }: Entry): string {
  if (!question.precedence || !noRule) return outcome;
  if (!atMost?.length) return "no rule holds";
  const cap = strictest(question, atMost);
  return `no rule holds, at most ${cap?.outcome ?? "what no longer fits"}`;
}

function differs(question: Question, answers: readonly Entry[]): boolean {
  return new Set(answers.map((answer) => said(question, answer))).size > 1;
}

/**
 * What one decider's answers about a version come to, in the order it gave
 * them. An AI can answer the same question differently, so all its answers
 * count and the least sure one stands: asking again never makes it surer. A
 * rule gives the same answer to the same facts, so its latest one stands,
 * unless what callers told it made the difference.
 *
 * What an AI said that had its name `before` counts like its own, or replacing
 * an AI would be a way to ask until it agrees.
 */
function combined(
  question: Question,
  own: readonly Entry[],
  before: readonly Entry[] = [],
): Weighed & {
  readonly from: readonly Entry[];
  /** It leaves the question to those below, with these caps. */
  readonly passed?: readonly z.infer<typeof CapSchema>[];
} {
  const answers = [...before, ...own];
  const latest = answers.at(-1)!;
  const { id } = latest.by;
  const disagreeing = (from: readonly Entry[], when: string) => ({
    outcome: NEEDS_PERSON,
    why: `${id} gave different answers ${when}: ${
      [...new Set(from.map((answer) => said(question, answer)))].join(", ")
    }`,
    blockers: latest.blockers ?? [],
    from,
  });
  if (answers.some(({ by }) => by.kind === "agent")) {
    if (differs(question, own)) return disagreeing(own, "when asked again");
    if (differs(question, answers)) {
      return disagreeing(answers, "than were given before");
    }
    const leastSure = answers.reduce((least, answer) =>
      (answer.confidence ?? -1) <= (least.confidence ?? -1) ? answer : least
    );
    const { why, ...rest } = weighed(question, leastSure);
    return {
      ...rest,
      why: before.includes(leastSure) ? `${why} (an earlier answer)` : why,
      from: [leastSure],
    };
  }
  const byInputs = new Map(
    answers.map((answer) => [canonical(answer.receipt?.inputs), answer]),
  );
  const each = [...byInputs.values()];
  if (differs(question, each)) return disagreeing(each, "for different inputs");
  return {
    ...weighed(question, latest),
    from: [latest],
    ...(question.precedence && latest.noRule
      ? { passed: latest.atMost ?? [] }
      : {}),
  };
}

/** An outcome that stands, held to the strictest cap. */
function limited(
  question: Question,
  result: Weighed,
  caps: readonly (z.infer<typeof CapSchema> & { by: string })[],
): Weighed & Pick<Outcome, "capped"> {
  // Nothing makes an outcome of a doubtful answer.
  if (caps.length === 0 || result.outcome === NEEDS_PERSON) return result;
  const cap = strictest(question, caps);
  if (!cap) {
    return {
      ...result,
      outcome: NEEDS_PERSON,
      why: `${result.why}, but a cap no longer fits the question's outcomes`,
    };
  }
  const rank = (outcome: string) => question.outcomes.indexOf(outcome);
  if (rank(result.outcome) >= rank(cap.outcome)) return result;
  const { outcome: to, rule, by } = cap;
  return {
    ...result,
    outcome: to,
    why: `${result.why}, capped to ${to} by ${by}'s rule "${rule}"`,
    capped: { from: result.outcome, to, rule, by },
  };
}

/** When the last answer came of the decider that has been silent longest. */
function answeredAt(deciders: readonly Runs[]): string {
  return oldestOf(deciders.map(({ answers }) => decidedWhen(answers.at(-1)!)))!;
}

/** The runs of each decider, given in the order they were made. */
function byDecider(
  placed: readonly Placed[],
  key: (entry: Entry) => string,
): Runs[] {
  return [...Map.groupBy(placed, ({ entry }) => key(entry)).values()]
    .map((all) => {
      const { entry: { receipt }, unknown } = all.findLast((run) =>
        run.unknown === undefined
      ) ?? all.at(-1)!;
      return {
        type: receipt!.type,
        behavior: receipt!.behavior,
        unknown,
        last: all.at(-1)!.entry,
        answers: all.map(({ entry }) => entry)
          .filter(({ answered }) => answered),
      };
    });
}

const agents = (answers: readonly Entry[]) =>
  answers.filter(({ by }) => by.kind === "agent");

/** Those who were asked, by whether they are there to ask again. */
interface Deciders {
  readonly present: readonly Runs[];
  /** Somebody else has their name now. */
  readonly replaced: readonly Runs[];
  /** Nobody can tell which of the two it is. */
  readonly unknown: readonly Runs[];
}

const replacedBy = ({ behavior, last }: Runs) =>
  (last.producedBy === undefined
    ? `the run that ${behavior} answered in before 2026.12.30.3 is not ` +
      "among its records, so it does not count. Ask it again"
    : `another behavior has the name ${behavior} now, and has not answered. ` +
      "Ask it") +
  " or, if it is no decider here, start a new round or override";
const cannotTell = ({ behavior, unknown }: Runs) =>
  `it cannot be told here whether ${behavior} is still the decider that ` +
  `answered: ${unknown}. If it was deleted or renamed, ask the one there is ` +
  "now, start a new round or override; if not, run this where it can be seen";

type Verdict = Pick<Standing, "decided" | "unasked" | "held">;

/**
 * The first decider with an answer decides. One that nobody asked, or that did
 * not answer, keeps the question open, since its word would come first. So does
 * one that was replaced, until the one with its name has answered. Only a rule
 * decider that found no rule to hold leaves it to the next one.
 */
function byPrecedence(
  question: Question,
  { present, replaced, unknown }: Deciders,
  item: string,
): Verdict & Pick<Standing, "soFar"> {
  const order = question.deciders.flatMap((allowed) =>
    typeof allowed === "string" ? [] : [`${item}-${allowed.name}`]
  );
  const unasked: string[] = [];
  const held: string[] = [];
  const heard: Runs[] = [];
  const caps: (z.infer<typeof CapSchema> & { by: string })[] = [];
  const passes: string[] = [];
  let silent = false;
  for (const [index, behavior] of order.entries()) {
    const named = (decider: Runs) => decider.behavior === behavior;
    const runs = present.find(named);
    const earlier = replaced.find(named);
    const unsure = unknown.find(named);
    const answered = runs && runs.answers.length > 0;
    if (unsure) held.push(cannotTell(unsure));
    else if (earlier && !answered) held.push(replacedBy(earlier));
    else if (!runs) unasked.push(behavior);
    if (unsure || !answered) silent = true;
    if (!answered) continue;
    heard.push(runs);
    const { passed, from, ...result } = combined(
      question,
      runs.answers,
      agents(earlier?.answers ?? []),
    );
    if (passed) {
      // It had nothing to say, but might have when it was asked again.
      if (!runs.last.answered) silent = true;
      caps.push(...passed.map((cap) => ({ ...cap, by: behavior })));
      passes.push(result.why);
      continue;
    }
    const stands = limited(question, result, caps);
    const below = [...present, ...unknown].filter((decider) =>
      order.indexOf(decider.behavior) > index &&
      !decider.answers.at(-1)?.noRule
    );
    const soFar: Outcome = {
      ...stands,
      source: "decider",
      at: answeredAt(heard),
      from,
      overruled: below.flatMap(({ behavior: by, answers }) =>
        [...new Set(answers.map(({ outcome }) => outcome))]
          .filter((outcome) => outcome !== stands.outcome)
          .map((outcome) => ({ by, outcome }))
      ),
    };
    return { soFar, unasked, held, ...(silent ? {} : { decided: soFar }) };
  }
  // Everybody left it to the next one, and there is none.
  if (silent) return { unasked, held };
  const decided: Outcome = {
    outcome: NEEDS_PERSON,
    why: passes.join("; "),
    source: "decider",
    at: answeredAt(heard),
    from: heard.map(({ answers }) => answers.at(-1)!),
    blockers: heard.flatMap(({ answers }) => answers.at(-1)!.blockers ?? []),
  };
  return { soFar: decided, decided, unasked, held };
}

const isNamed = (
  { deciders }: Question,
  { type, behavior }: Runs,
  item: string,
) =>
  deciders.some((allowed) =>
    typeof allowed !== "string" && allowed.type === type &&
    `${item}-${allowed.name}` === behavior
  );

/**
 * All who were asked must agree. The answer of one that was replaced only holds
 * the question back: until the one with its name has answered or, for an AI
 * whose type alone is allowed, any other of that type.
 */
function byAgreement(
  question: Question,
  { present, replaced, unknown }: Deciders,
  item: string,
): Verdict & Pick<Standing, "soFar"> {
  const answered = present.filter(({ answers }) => answers.length > 0);
  const follows = (earlier: Runs, one: Runs) =>
    one.type === earlier.type &&
    (one.behavior === earlier.behavior ||
      !isNamed(question, earlier, item) &&
        agents(earlier.answers).length === earlier.answers.length);
  const waiting = replaced.filter((earlier) =>
    (earlier.answers.length > 0 || isNamed(question, earlier, item)) &&
    !answered.some((one) => follows(earlier, one))
  );
  const held = [
    ...waiting.map(replacedBy),
    ...unknown.map(cannotTell),
  ];
  if (answered.length === 0) return { unasked: [], held };
  const all = answered.map((one) =>
    combined(
      question,
      one.answers,
      replaced.filter((earlier) => follows(earlier, one))
        .flatMap(({ answers }) => agents(answers)),
    )
  );
  const agreed = new Set(all.map(({ outcome }) => outcome)).size === 1;
  const soFar: Outcome = {
    outcome: agreed ? all[0].outcome : NEEDS_PERSON,
    why: (agreed ? "" : "The deciders do not agree: ") +
      all.map(({ why }) => why).join("; "),
    source: "decider",
    at: answeredAt(answered),
    from: all.flatMap(({ from }) => from),
    blockers: all.flatMap(({ blockers }) => blockers),
  };
  // One that was asked and never answered might have disagreed.
  const complete = answered.length === present.length && held.length === 0;
  return { soFar, unasked: [], held, ...(complete ? { decided: soFar } : {}) };
}

/** Where a question stands, by what everybody whose word counts said. */
function standing(
  name: string,
  question: Question,
  entries: readonly Placed[],
  item: string,
): Standing {
  const about = entries.filter(({ entry }) => entry.question === name);
  // An entry from before 2026.12.23.4 does not say whether it is an answer.
  const runs = about.filter(({ entry: { receipt, answered } }) =>
    receipt && answered !== undefined && counts(question, receipt, item)
  ).toSorted((a, b) => {
    const [first, second] = [decidedWhen(a.entry), decidedWhen(b.entry)];
    return first < second ? -1 : first > second ? 1 : 0;
  });
  const ofThose = (whose: Placed["whose"], key: (entry: Entry) => string) =>
    byDecider(runs.filter((run) => run.whose === whose), key);
  const byName = ({ receipt }: Entry) =>
    `${receipt!.type} ${receipt!.behavior}`;
  const there = ofThose("present", ({ producedBy }) => producedBy!);
  // One that is listed by a name it no longer has does not answer for it.
  const nameless = there.filter((runs) =>
    runs.unknown !== undefined && isNamed(question, runs, item)
  );
  const deciders: Deciders = {
    present: there.filter((runs) => !nameless.includes(runs)),
    replaced: ofThose("replaced", byName),
    unknown: [...ofThose("unknown", byName), ...nameless],
  };
  const asked = [...deciders.present, ...deciders.unknown];
  const answered = asked.filter(({ answers }) => answers.length > 0);
  const counted = {
    attempts: runs.reduce(
      (sum, { entry: { times = 1 }, whose }) =>
        whose === "replaced" ? sum : sum + times,
      0,
    ),
    unanswered: asked.filter(({ last }) => !last.answered)
      .map(({ last }) => last),
    unasked: [],
    held: [],
  };

  const override = about.findLast(({ entry }) => entry.kind === "override")
    ?.entry;
  if (override) {
    const { outcome, reason, by } = override;
    const known = [NEEDS_PERSON, ...question.outcomes].includes(outcome);
    const decided: Outcome = {
      outcome: known ? outcome : NEEDS_PERSON,
      why: known
        ? `${by.id} says ${outcome}: ${reason}`
        : `"${outcome}" is no longer an outcome`,
      source: "override",
      at: override.at,
      from: [override],
      blockers: [],
    };
    return { ...counted, by: [by], decided, soFar: decided };
  }
  const by = answered.map(({ answers }) => answers.at(-1)!.by);
  const judge = question.precedence ? byPrecedence : byAgreement;
  const { decided, unasked, held } = judge(question, deciders, item);
  // By name alone, so that replacing a decider unlocks no overrideWhen.
  const { soFar } = judge(
    question,
    { present: byDecider(runs, byName), replaced: [], unknown: [] },
    item,
  );
  return { ...counted, by, decided, soFar, unasked, held };
}

/** Why a question is still open. */
function openBecause({ unanswered, unasked, held }: Standing): string {
  const waiting = [
    ...unanswered.map(({ by, reason }) =>
      `${by.id} did not answer: ${reason ?? "it gave no reason"}`
    ),
    ...unasked.map((behavior) => `${behavior} has not been asked`),
    ...held,
  ];
  return waiting.join("; ") || "nobody whose answer counts was asked";
}

/** What has been decided about a subject, for a gate to read. */
function judge(
  settings: Settings,
  entries: readonly Placed[],
  subject: Subject,
): Judgement & { open: Record<string, string> } {
  const stands = Object.entries(questionsAbout(settings, subject.kind))
    .map(([name, question]) =>
      [name, standing(name, question, entries, subject.id)] as const
    );
  const decided = stands.flatMap(([name, { decided }]) =>
    decided ? [[name, decided] as const] : []
  );
  return {
    open: Object.fromEntries(
      stands.flatMap(([name, stands]) =>
        stands.decided ? [] : [[name, openBecause(stands)]]
      ),
    ),
    summary: {
      outcomes: Object.fromEntries(
        decided.map(([name, { outcome }]) => [name, outcome]),
      ),
      missing: stands.filter(([, { decided }]) => !decided)
        .map(([name]) => name),
      decidedAt: Object.fromEntries(
        decided.map(([name, { at }]) => [name, at]),
      ),
      overridden: decided.filter(([, { source }]) => source === "override")
        .map(([name]) => name),
      attempts: Object.fromEntries(
        stands.map(([name, { attempts }]) => [name, attempts]),
      ),
      capped: Object.fromEntries(
        decided.flatMap(([name, { capped }]) => capped ? [[name, capped]] : []),
      ),
      overruled: Object.fromEntries(
        decided.flatMap(([name, { overruled = [] }]) =>
          overruled.length > 0 ? [[name, overruled]] : []
        ),
      ),
      // For a ledger that copies the answers, to tell which of them count.
      restsOn: Object.fromEntries(
        decided.map(([name, { from }]) => [
          name,
          from.map(({ at, receipt }) => ({
            at,
            ...(receipt
              ? {
                receipt: {
                  behavior: receipt.behavior,
                  name: receipt.name,
                  version: receipt.version,
                },
              }
              : {}),
          })),
        ]),
      ),
    },
    judgedAt: oldestOf(stands.map(([, { decided }]) => decided?.at)),
  };
}

function report(
  context: LedgerContext,
  settings: Settings,
  subject: Subject,
  names: Names,
  change?: (entries: Entry[]) => Entry[],
): Promise<void> {
  return saveAndNote(context, LEDGER, subject, async () => {
    await keepSettings(context, SettingsSchema, attributionFrom(context));
    const before = await names.place(
      formatSubject(subject),
      await store.entries(context, subject),
    );
    const entries = before.map(({ entry }) => entry);
    if (!change) return judged(settings, before, subject);
    const next = change(entries);
    await store.save(context, subject, next);
    return judged(
      settings,
      await names.place(formatSubject(subject), next),
      subject,
    );
  });
}

/** What a gate reads of it. */
function judged(...of: Parameters<typeof judge>): Judgement {
  const { summary, judgedAt } = judge(...of);
  return { summary, judgedAt };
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
  question: Question,
) {
  const { outcomes } = question;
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
  if (!answer.data.answered && outcome !== NEEDS_PERSON) {
    throw receiptRefused(receipt, `did not answer, yet says "${outcome}"`);
  }
  if (outcome !== NEEDS_PERSON && !outcomes.includes(outcome)) {
    throw receiptRefused(
      receipt,
      `answers "${outcome}"; the outcomes are ${outcomes.join(", ")}`,
    );
  }
  const { inputs, ...rest } = answer.data;
  return {
    ...rest,
    ...passedFrom(receipt, answer.data, record.attributes.details, question),
    producedBy: record.producedBy,
    receipt: { ...record.receipt, inputs },
  };
}

/**
 * Whether a rule decider left the question to those below, and its caps. A cap
 * that cannot be applied is refused, since dropping it would let more through.
 */
function passedFrom(
  receipt: Receipt,
  { answered, outcome, by }: z.infer<typeof AnswerSchema>,
  details: unknown,
  { outcomes, precedence, ranked }: Question,
): z.infer<typeof PassedSchema> {
  // Only rules pass and cap. Others may use these names for something else.
  if (by.kind !== "rule") return {};
  const passed = PassedSchema.safeParse(details ?? {});
  if (!passed.success) {
    const [{ path, message }] = passed.error.issues;
    throw receiptRefused(receipt, `details.${path.join(".")}: ${message}`);
  }
  const { noRule = false, atMost = [] } = passed.data;
  if (noRule && !(answered && outcome === NEEDS_PERSON)) {
    throw receiptRefused(receipt, `says that no rule holds, yet "${outcome}"`);
  }
  if (atMost.length === 0) return noRule ? { noRule } : {};
  if (!noRule) {
    throw receiptRefused(receipt, "has caps, but not that no rule holds");
  }
  if (!precedence || !ranked) {
    throw receiptRefused(
      receipt,
      "has caps, which need precedence and ranked in the question's settings",
    );
  }
  const unknown = atMost.find((cap) => !outcomes.includes(cap.outcome));
  if (unknown) {
    throw receiptRefused(
      receipt,
      `caps at "${unknown.outcome}"; the outcomes are ${outcomes.join(", ")}`,
    );
  }
  return { noRule, atMost };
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
  version: "2026.12.31.1",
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
  }, {
    toVersion: "2026.12.23.4",
    description:
      "Answers recorded before no longer count, so ask open questions again, with upgraded deciders; settings and overrides stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.5",
    description:
      "A question can give its deciders an order and let rules cap the others; settings stay as they are",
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
    toVersion: "2026.12.30.3",
    description:
      "The answer of a decider that was replaced or cannot be looked up holds its question back and does not decide it; a renamed one counts once. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.1",
    description:
      "The note says which answers each outcome rests on. Settings stay as they are",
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
        "Record a decider's answer to a question, read from the decider's own run",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
        question: Name,
        receipt: ReceiptSchema.describe("The record of the decider's run"),
      }),
      execute: reportsKept(async (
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
        await report(
          context,
          settings,
          subject,
          new Names(context),
          (entries) => withRun(entries, next),
        );
        return done();
      }),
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
      execute: reportsKept(async (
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
        const names = new Names(context);
        const entries = await names.place(
          args.subject,
          await store.entries(context, subject),
        );
        const { decided, soFar } = standing(
          args.question,
          question,
          entries,
          subject.id,
        );
        const attribution = attributionFrom(context, args.by);
        requireAllowed(rules, attribution, {
          question: args.question,
          outcome,
          current: soFar?.outcome ?? null,
          subject,
        });
        // What a gate read, or else what those who answered had said.
        const stood = decided ?? soFar;
        const next: Entry = {
          kind: "override",
          question: args.question,
          outcome,
          reason,
          ...attribution,
          // Its own copy: a decider asked again may change what stands.
          replaced: (stood?.from ?? []).map((entry) => ({
            outcome: entry.outcome,
            by: entry.by,
            ...(entry.confidence === undefined
              ? {}
              : { confidence: entry.confidence }),
            ...(entry.receipt ? { receipt: entry.receipt } : {}),
            ...(stood?.capped ? { capped: stood.capped } : {}),
            at: decidedWhen(entry),
          })),
          settingsVersion,
          at: new Date().toISOString(),
        };
        await report(
          context,
          settings,
          subject,
          names,
          (entries) => [...entries, next],
        );
        return done();
      }),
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
          await new Names(context).place(
            args.subject,
            await store.entries(context, subject),
          ),
          subject.id,
        );
        const { decided, by, attempts, unanswered } = stands;
        const handle = await context.writeResource("view", "outcome-main", {
          ...args,
          outcome: decided?.outcome ?? NEEDS_PERSON,
          why: decided?.why ?? openBecause(stands),
          source: decided?.source ?? "none",
          by,
          blockers: decided?.blockers ?? [],
          capped: decided?.capped ?? null,
          overruled: decided?.overruled ?? [],
          attempts,
          unanswered: unanswered.map((entry) => ({
            by: entry.by,
            reason: entry.reason ?? null,
            at: decidedWhen(entry),
          })),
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
          questionsAbout(settings, subject.kind);
          await report(context, settings, subject, new Names(context));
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
        for (const { kind } of subjects) questionsAbout(settings, kind);
        const names = new Names(context);
        const placed = new Map(
          await Promise.all(
            all.map(async ({ subject, entries }) =>
              [subject, await names.place(subject, entries)] as const
            ),
          ),
        );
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
          return (subject) =>
            Promise.resolve(
              judged(
                settings,
                placed.get(formatSubject(subject)) ?? [],
                subject,
              ),
            );
        });
        return done();
      }),
    },
    show: {
      description: "Every subject asked about, with each answer and override",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const { settings, settingsVersion } = await current(context);
        const all = await store.all(context);
        const names = new Names(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion,
          subjects: await Promise.all(all.map(async (one) => {
            const { summary, open } = judge(
              settings,
              await names.place(one.subject, one.entries),
              parseSubject(one.subject),
            );
            return { ...one, summary, open };
          })),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
