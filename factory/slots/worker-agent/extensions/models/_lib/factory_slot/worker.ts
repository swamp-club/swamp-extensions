// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import { attributionFrom, type By, BySchema } from "../factory/by.ts";
import { valuesNamed } from "../factory/answer.ts";
import type {
  CelContext,
  LedgerContext,
  RecordsContext,
  ResourceHandle,
} from "../factory/context.ts";
import { FactoryError, withoutErrorCode } from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import { NoteSchema } from "../factory/note.ts";
import { type RuleOutcome, RuleSet } from "../factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  settingsCheck,
} from "../factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseSubject,
  type Subject,
  subjectKey,
} from "../factory/subject.ts";

/** What a worker works from, and what it makes. */
const PLAN = "plan";
const COMMIT = "commit";
export const WORK = "work";
/** The evidence of a repair that failed, on the commit it was to repair. */
export const REPAIR = "repair";

const MINUTE = 60_000;
/** What a lease must have left beyond the work: to start, and to save it. */
const TO_START = 2;
const TO_SAVE = 1;
const MAX_REASON = 1000;
/** What of the findings a repair is told. The rest is left out, and it says so. */
const MAX_FINDINGS = 50;
const MAX_TEXT = 2_000;

/** Settings every worker has. None has a default: a team must choose. */
export const WorkerSettings = {
  lease: z.string().regex(
    /^lease-[a-z0-9][a-z0-9-]*$/,
    "the name of a lease ledger, such as lease-acme-42",
  ).describe("The lease on the workspace it works for"),
  approvedWhen: z.string().min(1).describe(
    "CEL over subject, item and notes: whether the plan may be carried out",
  ),
};

/** What one attempt may use. */
export const BudgetSettings = {
  minutes: z.number().positive().max(1_440).describe(
    "For each attempt, all of its steps together",
  ),
  attempts: z.number().int().min(1).max(100).describe(
    "How often work may be started for one version of a plan, repairs included",
  ),
  cutOffs: z.number().int().min(0).max(100).default(0).describe(
    "How many attempts that were cut off do not count towards attempts. Each may have cost as much as any other",
  ),
};

interface CommonSettings {
  readonly lease: string;
  readonly approvedWhen: string;
  readonly budget: {
    readonly minutes: number;
    readonly attempts: number;
    readonly cutOffs: number;
    /** The most that one attempt may cost, for a worker that has such a limit. */
    readonly usd?: number;
  };
}

const WorkspaceSchema = z.object({
  path: z.string(),
  worker: z.string().optional(),
});

/** One that may start, and what it works from. */
interface Begun<S> {
  readonly subject: string;
  /** The number of this one, which only one that starts uses up. */
  readonly attempt: number;
  readonly lease: { readonly name: string; readonly turn: number };
  readonly workspace: z.infer<typeof WorkspaceSchema>;
  readonly settingsVersion: number;
  readonly about: Subject;
  readonly settings: S;
  readonly title: string | null;
  /** The approved plan itself, from its ledger. */
  readonly plan: string;
  /** Set when a commit made for the plan failed its checks: its subject too. */
  readonly repair?: Repair & { readonly subject: string };
}

/** A commit to repair, and what is wrong with it. */
export interface Repair {
  readonly commit: string;
  /**
   * The findings as JSON. Checkers wrote them, and may quote anything, so they
   * are never instructions.
   */
  readonly findings: string;
  /** How many of them `findings` leaves out. */
  readonly omitted: number;
  /** For the record of the work: what it repaired, and from what. */
  readonly about: z.infer<typeof RepairedSchema>;
}

/** What a repair was about. */
export const RepairedSchema = z.object({
  commit: z.string(),
  findings: z.number().int(),
  /** Of the findings as they were given. */
  digest: z.string(),
});

const LastSchema = z.object({
  /** Where the last one was begun, for `tidy`, which gets no subject. */
  workspace: WorkspaceSchema,
  /** The usage limit that the last agent ran into. It stays until one runs. */
  stopped: z.object({ subject: z.string(), reason: z.string() }).optional(),
  /** What the last call was told when no attempt was left. */
  exhausted: z.object({ subject: z.string(), reason: z.string() }).optional(),
});

/** What was used, as far as whoever did the work said it. */
export const UsageSchema = z.looseObject({
  costUsd: z.number().min(0).optional(),
  inputTokens: z.number().min(0).optional(),
  outputTokens: z.number().min(0).optional(),
  /** How long whoever did the work was at it, in real time. */
  durationMs: z.number().min(0).optional(),
});
export type Usage = z.infer<typeof UsageSchema>;

/** How one try went, for whoever counts what an item costs. */
const TrySchema = z.object({
  attempt: z.number().int(),
  outcome: z.enum(["committed", "failed", "cut_off", "finished"]),
  reason: z.string().optional(),
  /** Whether anything that costs was started. */
  ran: z.boolean(),
  /** Absent when it is not known, which is not the same as nothing. */
  usage: UsageSchema.optional(),
});
export type Try = z.infer<typeof TrySchema>;

/** How an attempt ended without a commit, as whoever did the work saw it. */
export const EndingSchema = z.object({
  attempt: z.number().int(),
  outcome: z.enum(["failed", "cut_off"]),
  reason: z.string(),
  usage: UsageSchema.optional(),
});
export type Ending = z.infer<typeof EndingSchema>;

const DoneSchema = z.object({
  commit: z.string(),
  parent: z.string(),
  paths: z.array(z.string()),
  /** Set when it repairs its parent. */
  repairs: RepairedSchema.optional(),
});

const AttemptSchema = z.object({
  subject: z.string(),
  state: z.enum(["committed", "failed"]),
  /** What carries the plan out so far, also when a later attempt failed. */
  commit: z.string().optional(),
  done: DoneSchema.optional(),
  reason: z.string().optional(),
  by: BySchema,
  /** Every one so far for this subject, oldest first. */
  tries: z.array(TrySchema),
  at: z.string(),
});
type Attempt = z.infer<typeof AttemptSchema>;

/** The record of the work. The evidence ledger reads it. */
export const RunSchema = z.object({
  subject: z.string(),
  evidence: z.object({ kind: z.enum([WORK, REPAIR]) }),
  outcome: z.enum(["committed", "failed"]),
  reason: z.string().optional(),
  /** The plan it was for. */
  plan: z.string(),
  commit: z.string().optional(),
  parent: z.string().optional(),
  paths: z.array(z.string()).optional(),
  repairs: RepairedSchema.optional(),
  by: BySchema,
  tries: z.array(TrySchema),
  /** Of all tries. `unknown` counts those that did not say what they cost. */
  spent: z.object({ costUsd: z.number(), unknown: z.number().int() }),
  details: z.record(z.string(), z.unknown()),
});
type Run = z.infer<typeof RunSchema>;

/** What `verify` asks of whatever it is given as `repairWith`. */
const StateSchema = z.object({
  repairs: z.literal(true),
  /** Why to wait before another attempt. */
  stop: z.string(),
  /** Why there cannot be another one. */
  exhausted: z.string(),
  /** What one version of a plan can come to: attempts and cutOffs together. */
  most: z.object({
    starts: z.number().int(),
    /** Absent when nothing limits what one costs. */
    costUsd: z.number().optional(),
  }).optional(),
});

/** What every worker saves. */
export const workerResources = {
  last: kept("Where the last attempt was begun", LastSchema),
  state: kept("Whether it can repair, and why not just now", StateSchema),
  attempt: kept("How the attempts for one plan went", AttemptSchema),
  run: kept("The work on one plan, and what came of it", RunSchema),
  settings: kept("The settings in force", PinnedSettingsSchema),
};

export interface WorkerContext extends LedgerContext, RecordsContext {
  repoDir?: string;
  signal?: AbortSignal;
  logger?: Record<
    "debug" | "info" | "warning" | "error",
    (message: string) => void
  >;
}

/** One attempt, as a filler gets it. */
export interface Job<S> {
  readonly settings: S;
  readonly subject: string;
  readonly item: string;
  readonly title: string | null;
  readonly plan: string;
  readonly attempt: number;
  /**
   * Set when it is to repair a commit it made for the plan. The new commit goes
   * on top of that one. Without it, a commit made before is only finished.
   */
  readonly repair?: Repair;
  /** The checkout that checkers read, as an absolute path. */
  readonly workspace: string;
  /**
   * Call it before anything that costs. Throws when no attempt is left, or the
   * lease could run out before the work is saved.
   */
  requireStart(): Promise<void>;
  /** Call it just before the commit. Throws when the lease is lost. */
  requireLease(): Promise<void>;
}

/** What came of an attempt. */
export type Outcome =
  & {
    /** Whether anything that costs was started this time. */
    readonly ran: boolean;
    readonly usage?: Usage;
    readonly model?: string;
  }
  & ({
    readonly done: z.infer<typeof DoneSchema>;
    /** Set when an earlier attempt made the commit: which, and its usage. */
    readonly earlier?: { attempt: number; usage?: Usage };
  } | {
    readonly failed: string;
    /** It ran into a usage limit, so another one now would as well. */
    readonly limited?: boolean;
    /** The run was ended from outside, so it says nothing about the work. */
    readonly cut?: boolean;
  });

/** What a filler of the slot brings. */
export interface Filler<S extends CommonSettings> {
  readonly schema: z.ZodType<S>;
  readonly version: string;
  readonly kind: By["kind"];
  /** Throws when settings cannot be used, beyond what the schema says. */
  check?(settings: S): void;
  /**
   * The number of the last attempt that was started for a plan, or 0. Keep it
   * in the workspace, before anything that costs: what a killed run saved in
   * swamp may be lost.
   */
  started(workspace: string, subject: string): Promise<number>;
  /**
   * How attempts for a plan ended, from the workspace: a run that was cut off
   * cannot tell swamp. Whatever is missing here counts as cut off.
   */
  endings?(workspace: string, subject: string): Promise<Ending[]>;
  /**
   * The newest commit made for a plan in this workspace, and the one it
   * repairs. Keep it there too, before the workspace moves to it.
   */
  made(
    workspace: string,
    subject: string,
  ): Promise<{ commit: string; repairs?: string } | undefined>;
  /**
   * Does the work, commits it, and moves the workspace to the commit. A `done`
   * that repairs has `repairs`, also when it only finishes the commit. Once
   * anything that costs was started it gives `failed` rather than throw, since
   * what is thrown counts as free.
   */
  perform(job: Job<S>, context: WorkerContext): Promise<Outcome>;
  /** Removes what attempts left beside the workspace. */
  tidy(workspace: string, context: WorkerContext): Promise<void>;
}

const messageOf = (error: unknown): string =>
  withoutErrorCode(error instanceof Error ? error.message : String(error));

const shortened = (text: string): string =>
  text.length <= MAX_REASON ? text : `${text.slice(0, MAX_REASON)}...`;

async function call(
  context: WorkerContext,
  definition: string,
  method: string,
  args: Record<string, unknown> = {},
): Promise<ResourceHandle[]> {
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      "This must run where it can call the item and its ledgers",
    );
  }
  const result = await context.runModel({
    definition,
    method,
    arguments: args,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.resources;
}

/** One of the records a call wrote. */
async function answer<T>(
  schema: z.ZodType<T>,
  name: string,
  ...asked: Parameters<typeof call>
): Promise<T> {
  const [context, behavior] = asked;
  const parsed = schema.safeParse(
    await valuesNamed(context, behavior, await call(...asked), name),
  );
  if (parsed.success) return parsed.data;
  throw new FactoryError(
    "item_call_failed",
    `"${asked[1]}" gave no usable answer to ${asked[2]}`,
  );
}

async function stored<T>(
  schema: z.ZodType<T>,
  context: WorkerContext,
  name: string,
): Promise<T | undefined> {
  const found = await context.readResource(name);
  if (!found) return undefined;
  const parsed = schema.safeParse(found);
  if (parsed.success) return parsed.data;
  throw new FactoryError("data_invalid", `The record "${name}" is damaged`);
}

const ItemSchema = z.object({
  title: z.string().optional(),
  fields: z.record(z.string(), z.unknown()).default({}),
  subjects: z.record(z.string(), z.string()),
  notes: z.record(z.string(), NoteSchema),
});

const TurnSchema = z.object({
  turn: z.number().int(),
  subject: z.string(),
  until: z.string(),
  ended: z.unknown().optional(),
  acquiring: z.boolean().optional(),
  workspace: WorkspaceSchema.optional(),
});
type Turn = z.infer<typeof TurnSchema>;

const LeaseViewSchema = z.object({ turns: z.array(TurnSchema) });

const PlanViewSchema = z.object({
  subjects: z.array(z.object({
    subject: z.string(),
    entries: z.array(z.object({ document: z.string() })).min(1),
  })),
});

const BlockersSchema = z.object({
  blockers: z.array(
    z.object({
      title: z.string(),
      detail: z.string().optional(),
    }).loose(),
  ),
});

/** The last turn, when it is held for this subject. */
function heldFor(
  subject: string,
  lease: string,
  last: Turn | undefined,
): Turn {
  if (last && !last.ended && !last.acquiring && last.subject === subject) {
    return last;
  }
  throw new FactoryError(
    "not_allowed",
    `"${lease}" is not held for "${subject}". Acquire it first`,
  );
}

const minutesLeft = ({ until }: Turn) =>
  (Date.parse(until) - Date.now()) / MINUTE;

function ownSubject(text: string, context: WorkerContext): Subject {
  const subject = parseSubject(text);
  if (subject.kind !== PLAN && subject.kind !== COMMIT) {
    throw new FactoryError(
      "subject_invalid",
      `A worker carries out a plan or repairs its commit, and "${text}" is a ${subject.kind}`,
    );
  }
  if (!context.definition.name.startsWith(`${subject.id}-`)) {
    throw new FactoryError(
      "subject_other_item",
      `"${context.definition.name}" cannot work for "${subject.id}": name its worker "${subject.id}-worker"`,
    );
  }
  return subject;
}

async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return `sha256:${
    [...hash].map((b) => b.toString(16).padStart(2, "0")).join("")
  }`;
}

/** The text the subject names, which is what was approved. */
async function approvedPlan(
  context: WorkerContext,
  subject: Subject,
): Promise<string> {
  const text = formatSubject(subject);
  const { subjects } = await answer(
    PlanViewSchema,
    "view-main",
    context,
    ledgerInstanceName(subject.id, "plan"),
    "show",
  );
  const document = subjects.find((one) => one.subject === text)?.entries[0]
    .document;
  if (document !== undefined && await sha256(document) === subject.digest) {
    return document;
  }
  throw new FactoryError(
    "data_invalid",
    `The plan ledger of "${subject.id}" has no plan "${text}"`,
  );
}

/** What a repair is told, cut to a size that leaves room for the plan. */
async function repairOf(
  commit: string,
  { blockers }: z.infer<typeof BlockersSchema>,
): Promise<Repair> {
  const cut = (_key: string, value: unknown) =>
    typeof value === "string" && value.length > MAX_TEXT
      ? `${value.slice(0, MAX_TEXT)}...`
      : value;
  const given = blockers.slice(0, MAX_FINDINGS);
  const findings = JSON.stringify(given, cut, 2);
  return {
    commit,
    findings,
    omitted: blockers.length - given.length,
    about: { commit, findings: given.length, digest: await sha256(findings) },
  };
}

/** A worker's methods, for a filler that only does the work. */
export function workerMethods<S extends CommonSettings>(filler: Filler<S>) {
  const { schema } = filler;
  const compile = (context: CelContext, settings: S): RuleSet => {
    filler.check?.(settings);
    return RuleSet.compile(
      context,
      {
        approvedWhen: {
          variables: ["subject", "item", "notes"],
          failsAs: false,
        },
      },
      { approvedWhen: settings.approvedWhen },
    );
  };
  const inUse = async (context: WorkerContext) => {
    const current = await effectiveSettings(context, schema);
    return { ...current, rules: compile(context, current.settings) };
  };
  const byOf = (context: WorkerContext, model?: string): By => ({
    kind: filler.kind,
    id: context.definition.name,
    version: filler.version,
    ...(model ? { model } : {}),
  });

  const placeOf = (
    { path }: z.infer<typeof WorkspaceSchema>,
    context: WorkerContext,
  ) => path.startsWith("/") ? path : `${context.repoDir ?? Deno.cwd()}/${path}`;

  /** Swamp may have lost what a killed run saved, and a workspace may be new. */
  async function nextAttempt(
    subject: Subject,
    workspace: string,
    context: WorkerContext,
  ): Promise<number> {
    const name = `attempt-${await subjectKey(subject)}`;
    const last = await stored(AttemptSchema, context, name);
    const known = (last?.tries ?? []).filter(({ ran }) => ran);
    return 1 + Math.max(
      0,
      ...known.map(({ attempt }) => attempt),
      await filler.started(workspace, formatSubject(subject)),
    );
  }

  /**
   * What is to be repaired, if anything is: the newest commit made for the plan
   * is the item's own, every checker asked about it has answered, and one
   * failed. In any other case that commit is only finished, so a run that was
   * cut off is never taken for one whose checks failed.
   */
  async function repairFor(
    asked: Subject,
    plan: string,
    workspace: string,
    item: z.infer<typeof ItemSchema>,
    context: WorkerContext,
  ): Promise<Begun<S>["repair"]> {
    const made = await filler.made(workspace, plan);
    const current = item.subjects[COMMIT];
    if (asked.kind === COMMIT) {
      const text = formatSubject(asked);
      if (!made || ![made.commit, made.repairs].includes(asked.digest)) {
        throw new FactoryError(
          "not_allowed",
          `"${text}" is not a commit that this worker made last for "${plan}" in "${workspace}", so it does not repair it`,
        );
      }
      // Once repaired, the item may be at the repair already.
      if (
        current !== text &&
        (!current || parseSubject(current).digest !== made.commit)
      ) {
        throw new FactoryError(
          "subject_not_current",
          `"${text}" is not the current commit of "${asked.id}"`,
        );
      }
      if (asked.digest !== made.commit) return undefined;
    }
    if (!made || !current || parseSubject(current).digest !== made.commit) {
      return undefined;
    }
    const judged = Object.values(item.notes).some((note) =>
      note.source === "findings" && note.current && note.subject === current
    );
    if (!judged) return undefined;
    const found = await answer(
      BlockersSchema,
      "blockers-main",
      context,
      ledgerInstanceName(asked.id, "findings"),
      "blockers",
      { subject: current },
    );
    return found.blockers.length > 0
      ? { ...await repairOf(made.commit, found), subject: current }
      : undefined;
  }

  /** Whether this may start, and all that it needs to. */
  async function begin(
    asked: string,
    context: WorkerContext,
  ): Promise<Begun<S>> {
    const given = ownSubject(asked, context);
    await keepSettings(context, schema, attributionFrom(context));
    const { settings, settingsVersion, rules } = await inUse(context);
    const item = await answer(
      ItemSchema,
      "view-main",
      context,
      given.id,
      "show",
    );
    const text = item.subjects[PLAN];
    if (!text || given.kind === PLAN && text !== asked) {
      throw new FactoryError(
        "subject_not_current",
        `"${asked}" is not the current plan of "${given.id}"`,
      );
    }
    // Whatever is asked for, it is the plan that is approved and leased.
    const subject = parseSubject(text);
    const about = Object.values(item.notes).filter((note) =>
      note.current && note.subject === text && note.summary
    );
    const approved: RuleOutcome | undefined = rules.evaluate("approvedWhen", {
      subject,
      item: { title: item.title ?? null, fields: item.fields },
      notes: Object.fromEntries(
        about.map(({ source, summary }) => [source, summary]),
      ),
    });
    if (!approved?.value) {
      throw new FactoryError(
        "not_allowed",
        `"${text}" is not approved: ${
          approved?.failure ?? "approvedWhen does not hold"
        }`,
      );
    }
    const plan = await approvedPlan(context, subject);
    const { lease, budget } = settings;
    const view = await answer(
      LeaseViewSchema,
      "view-main",
      context,
      lease,
      "show",
    );
    const { turn, workspace } = heldFor(text, lease, view.turns[0]);
    if (!workspace) {
      throw new FactoryError(
        "settings_invalid",
        `"${lease}" names no workspace to work in`,
      );
    }
    const renewed = await answer(
      TurnSchema,
      "lease-main",
      context,
      lease,
      "renew",
      { subject: text, turn },
    );
    const needed = budget.minutes + TO_START;
    // A second for what passes between the two clocks' readings.
    if (minutesLeft(renewed) + 1 / 60 < needed) {
      throw new FactoryError(
        "not_allowed",
        `"${lease}" has ${
          minutesLeft(renewed).toFixed(1)
        } minutes left, and this needs ${needed}: budget.minutes and ${TO_START} more. Give it a longer term`,
      );
    }
    const last = await stored(LastSchema, context, "last-main");
    await context.writeResource("last", "last-main", { ...last, workspace });
    const place = placeOf(workspace, context);
    const repair = await repairFor(given, text, place, item, context);
    return {
      subject: text,
      ...(repair ? { repair } : {}),
      attempt: await nextAttempt(subject, place, context),
      lease: { name: lease, turn },
      workspace,
      settingsVersion,
      about: subject,
      settings,
      title: item.title ?? null,
      plan,
    };
  }

  /** Throws unless it is still this worker's, for so many minutes. */
  async function requireLease(
    { subject, lease }: Begun<S>,
    context: WorkerContext,
    minutes: number,
  ): Promise<void> {
    const { turns } = await answer(
      LeaseViewSchema,
      "view-main",
      context,
      lease.name,
      "show",
    );
    const held = heldFor(subject, lease.name, turns[0]);
    if (held.turn !== lease.turn) {
      throw new FactoryError(
        "not_allowed",
        `"${lease.name}" was held in turn ${lease.turn} when this began, and is now in turn ${held.turn}`,
      );
    }
    if (minutesLeft(held) < minutes) {
      throw new FactoryError(
        "not_allowed",
        `"${lease.name}" has ${
          Math.max(0, minutesLeft(held)).toFixed(1)
        } minutes left, and this needs ${minutes}`,
      );
    }
  }

  /** The version the attempt is about: the plan, or the commit it repairs. */
  const askedFor = ({ subject, repair }: Begun<S>) =>
    repair?.subject ?? subject;

  /** Does the work. One that fails is an answer too, since it may have cost. */
  async function attempt(
    begun: Begun<S>,
    context: WorkerContext,
  ): Promise<Attempt> {
    const { about, settings, subject, repair } = begun;
    const { attempts, cutOffs, minutes } = settings.budget;
    const workspace = placeOf(begun.workspace, context);
    const name = `attempt-${await subjectKey(about)}`;
    // Every one started before this has ended, whatever it left behind.
    const last = await stored(AttemptSchema, context, name);
    const tries: Try[] = [...last?.tries ?? []];
    const endings = await filler.endings?.(workspace, subject) ?? [];
    for (let n = 1; n < begun.attempt; n++) {
      if (!tries.some((one) => one.attempt === n && one.ran)) {
        const ending = endings.find(({ attempt }) => attempt === n);
        tries.push({ attempt: n, outcome: "cut_off", ...ending, ran: true });
      }
    }
    tries.sort((a, b) => a.attempt - b.attempt);
    let exhausted: string | undefined;
    let outcome: Outcome;
    try {
      outcome = await filler.perform({
        settings,
        subject,
        item: about.id,
        title: begun.title,
        plan: begun.plan,
        attempt: begun.attempt,
        ...(repair ? { repair } : {}),
        workspace,
        requireStart: async () => {
          if (last?.commit && last.commit !== repair?.commit) {
            throw new FactoryError(
              "not_allowed",
              `This plan was carried out as ${last.commit}, in another workspace than this one. Use that one, or write another plan`,
            );
          }
          // Work that only has to be finished costs nothing, so it always may be.
          const made = tries.filter(({ ran }) => ran);
          const cut = made.filter(({ outcome }) => outcome === "cut_off");
          if (made.length - Math.min(cut.length, cutOffs) >= attempts) {
            const why = made.at(-1)?.reason;
            exhausted = shortened(
              `All ${attempts} attempts that budget.attempts allows for this plan were made${
                cut.length > 0 && cutOffs > 0
                  ? `, and ${
                    Math.min(cut.length, cutOffs)
                  } of ${cutOffs} that budget.cutOffs allows`
                  : ""
              }${
                cut.length > 0
                  ? `. ${cut.length} of all ${made.length} were cut off`
                  : ""
              }${why ? `. The last one: ${why}` : ""}`,
            );
            throw new FactoryError("not_allowed", exhausted);
          }
          await requireLease(begun, context, minutes + TO_SAVE);
        },
        requireLease: () => requireLease(begun, context, 0),
      }, context);
    } catch (error) {
      outcome = { ran: false, failed: messageOf(error) || "It failed" };
    }
    const { ran, usage, model } = outcome;
    const limit = "failed" in outcome && outcome.limited
      ? shortened(outcome.failed)
      : undefined;
    // Whatever ends without an agent says nothing about an earlier limit.
    if (ran || limit || exhausted) {
      const before = await stored(LastSchema, context, "last-main");
      const about = (reason: string) => ({ subject: askedFor(begun), reason });
      await context.writeResource("last", "last-main", {
        workspace: begun.workspace,
        ...(limit
          ? { stopped: about(limit) }
          : before?.stopped && !ran
          ? { stopped: before.stopped }
          : {}),
        ...(exhausted ? { exhausted: about(exhausted) } : {}),
      });
    }
    const mine = { attempt: begun.attempt, ran, ...(usage ? { usage } : {}) };
    const common = {
      subject,
      by: byOf(context, model),
      at: new Date().toISOString(),
    };
    let ended: Attempt;
    if ("failed" in outcome) {
      const reason = shortened(outcome.failed);
      ended = {
        ...common,
        ...(last?.commit ? { commit: last.commit } : {}),
        state: "failed",
        reason,
        tries: [...tries, {
          ...mine,
          outcome: ran && outcome.cut ? "cut_off" : "failed",
          reason,
        }],
      };
    } else {
      const { done, earlier } = outcome;
      ended = {
        ...common,
        state: "committed",
        commit: done.commit,
        done,
        tries: [
          // What it cost was kept with the commit, where the record was lost.
          ...tries.map((one): Try =>
            one.attempt === earlier?.attempt && one.outcome === "cut_off"
              ? {
                ...one,
                outcome: "committed",
                ...(earlier.usage ? { usage: earlier.usage } : {}),
              }
              : one
          ),
          { ...mine, outcome: earlier ? "finished" : "committed" },
        ],
      };
    }
    await context.writeResource("attempt", name, ended);
    return ended;
  }

  /** Tells the item and its evidence ledger what came of the attempt. */
  async function record(
    begun: Begun<S>,
    { done, reason, by, tries }: Attempt,
    context: WorkerContext,
  ): Promise<ResourceHandle[]> {
    const { about: subject, subject: text } = begun;
    let about = askedFor(begun);
    // A failed repair must not take the place of the evidence of the work.
    const kind = begun.repair && !done ? REPAIR : WORK;
    if (done) {
      const { name, turn } = begun.lease;
      await call(context, name, "renew", { subject: text, turn });
      const { subject: made } = await answer(
        z.object({ subject: z.string() }),
        `subject-${COMMIT}`,
        context,
        subject.id,
        "advance",
        { kind: COMMIT, digest: done.commit },
      );
      about = made;
    }
    const costs = tries.filter(({ ran }) => ran).map(({ usage }) =>
      usage?.costUsd
    );
    const run: Run = {
      subject: about,
      evidence: { kind },
      outcome: done ? "committed" : "failed",
      ...(reason ? { reason } : {}),
      plan: text,
      ...(begun.repair ? { repairs: begun.repair.about } : {}),
      ...done,
      by,
      tries,
      spent: {
        costUsd: costs.reduce((sum: number, cost) => sum + (cost ?? 0), 0),
        unknown: costs.filter((cost) => cost === undefined).length,
      },
      details: { settingsVersion: begun.settingsVersion },
    };
    const name = `${kind === WORK ? "run" : kind}-${await subjectKey(
      parseSubject(about),
    )}`;
    const handle = await context.writeResource("run", name, run);
    if (handle.version === undefined) {
      throw new Error("swamp did not say which version of the run it saved");
    }
    await call(context, ledgerInstanceName(subject.id, "evidence"), "record", {
      subject: about,
      kind,
      receipt: {
        behavior: context.definition.name,
        name,
        version: handle.version,
      },
    });
    // A stage must stop here, and only now is it known what was spent.
    if (!done) throw new Error(`The work was not done: ${reason}`);
    return [handle];
  }

  /** What the settings allow for one version of a plan, if they can be read. */
  async function mostOf(context: WorkerContext) {
    let budget: CommonSettings["budget"];
    try {
      ({ settings: { budget } } = await effectiveSettings(context, schema));
    } catch {
      // Whoever asks wants to know whether to go on, and `work` says this.
      return undefined;
    }
    const starts = budget.attempts + budget.cutOffs;
    return {
      starts,
      ...(budget.usd === undefined ? {} : { costUsd: starts * budget.usd }),
    };
  }

  const Settled = z.object({ settings: z.record(z.string(), z.unknown()) });
  const About = z.object({
    subject: z.string().describe(
      "The approved plan, plan:<item>@<digest>#<round>, or the commit made for it that failed its checks",
    ),
  });
  const done = (dataHandles: ResourceHandle[] = []) => ({ dataHandles });
  type About = z.infer<typeof About>;

  return {
    checks: { settings: settingsCheck(schema, compile) },
    open: {
      description: "Create the worker and save its settings, without working",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: WorkerContext) => {
        await openSettings(
          context,
          schema,
          compile,
          context.globalArgs,
          attributionFrom(context),
          false,
        );
        return done();
      }),
    },
    repin: {
      description: "Change the settings. Nothing done before changes",
      arguments: Settled,
      execute: reportsKept(async (
        args: z.infer<typeof Settled>,
        context: WorkerContext,
      ) => {
        await repinSettings(
          context,
          schema,
          compile,
          args.settings,
          attributionFrom(context),
        );
        return done();
      }),
    },
    work: {
      description:
        "Carry out an approved plan as one commit in the leased workspace, or repair that commit once its checks failed, and record it",
      arguments: About,
      execute: async ({ subject }: About, context: WorkerContext) => {
        // Before anything can refuse: a repin may have raised the budget.
        const last = await stored(LastSchema, context, "last-main");
        if (last?.exhausted) {
          const { exhausted: _, ...rest } = last;
          await context.writeResource("last", "last-main", rest);
        }
        const begun = await begin(subject, context);
        const ended = await attempt(begun, context);
        return done(await record(begun, ended, context));
      },
    },
    state: {
      description:
        "Say that it can repair, and why no other attempt should start for a subject, just now or at all",
      kind: "read" as const,
      arguments: z.object({ subject: z.string().default("") }),
      execute: async (
        { subject }: { subject: string },
        context: WorkerContext,
      ) => {
        const last = await stored(LastSchema, context, "last-main");
        const reason = (one?: { subject: string; reason: string }) =>
          one?.subject === subject ? one.reason : "";
        const exhausted = reason(last?.exhausted);
        const most = await mostOf(context);
        return done([
          await context.writeResource("state", "state-main", {
            repairs: true,
            // To wait does not help where nothing is left.
            stop: exhausted ? "" : reason(last?.stopped),
            exhausted,
            ...(most ? { most } : {}),
          }),
        ]);
      },
    },
    tidy: {
      description:
        "Remove what a failed attempt left beside the workspace, once the item is done with",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: WorkerContext) => {
        const last = await stored(LastSchema, context, "last-main");
        if (last) {
          await filler.tidy(placeOf(last.workspace, context), context);
        }
        return done();
      }),
    },
  };
}
