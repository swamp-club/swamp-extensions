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
import { attributionFrom, AttributionSchema, BySchema } from "../factory/by.ts";
import type {
  InitiatorContext,
  ReadContext,
  RecordsContext,
  ResourceHandle,
  WriteContext,
} from "../factory/context.ts";
import { FactoryError } from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import { ownRecords } from "../factory/own_records.ts";
import { parseSubject, type Subject } from "../factory/subject.ts";

const OUTCOME = "@swamp/factory/outcome";
const ITEM = "@swamp/factory/item";
const SETTLED = "settled";
/** Stands for every person. */
export const BY_HAND = "by hand";
/** How many items a list for people names; its count says how many there are. */
const NAMED = 100;

export const NamePrefix = z.string().regex(
  /^(?!lease(-|$))[a-z][a-z0-9]*(-[a-z0-9]+)*$/,
  "lowercase letters, digits and hyphens, and not lease",
);

export const RunName = z.string().regex(
  /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/,
  "letters, digits, hyphens and underscores, such as the workflow's run id",
);

/**
 * What may be repeated of a checker's or decider's words. Whatever else is
 * there could be a stranger's text, and a proposal goes to people and agents.
 */
const Word = z.string().regex(/^[\p{L}\p{N}_@][\p{L}\p{N} _.:/@+-]{0,119}$/u);
/** The same for what a caller says of itself, where no sentence belongs. */
const Id = z.string().regex(/^[\p{L}\p{N}_@][\p{L}\p{N}_.:/@+[\]-]{0,119}$/u);

/** Who answered: the same for the same checker, whichever item it was on. */
const AnsweredSchema = z.object({
  by: z.union([
    // Never repeated, so it may be anything.
    z.object({ kind: z.literal("person") }),
    BySchema.extend({
      kind: z.enum(["agent", "rule", "swamp"]),
      id: Id,
      model: Id.optional(),
      version: Id.optional(),
    }),
  ]),
  receipt: z.object({ type: Id }).optional(),
});
export interface Who {
  /** Its name, without that of the item it was made for. */
  readonly name: string;
  readonly type?: string;
  readonly version?: string;
  readonly model?: string;
}

const LetThroughSchema = z.object({
  subject: z.string(),
  findings: z.array(z.object({
    answers: z.array(
      AnsweredSchema.extend({ verifier: Word, verdict: z.string() }),
    ),
  })),
  decisions: z.array(z.object({
    outcomes: z.record(z.string(), z.string()),
    overridden: z.array(z.string()),
    answers: z.array(AnsweredSchema.extend({
      kind: z.string(),
      question: Word,
      outcome: Word,
      answered: z.boolean().optional(),
    })),
  })),
  unread: z.array(z.object({ source: z.string() })),
});
const JudgedSchema = z.object({
  subject: z.string(),
  entries: z.array(z.object({ kind: z.string(), at: z.string() })),
});

export interface Verdict {
  readonly verifier: string;
  readonly passed: boolean;
  readonly who: Who;
}
export interface Answer {
  readonly question: string;
  readonly outcome: string;
  /** What stood in the end. */
  readonly stood: string | undefined;
  readonly overridden: boolean;
  readonly who: Who;
}
/** One version of an item that went out. */
export interface Release {
  /** The kinds of report about it. */
  readonly reports: readonly string[];
  /** Missing when it could not all be read, so nobody takes it for a pass. */
  readonly verdicts?: readonly Verdict[];
  readonly answers?: readonly Answer[];
}
export interface Settled {
  /** Of its ledger, since a new item can have the name of an earlier one. */
  readonly id: string;
  readonly item: string;
  readonly releases: readonly Release[];
}
export interface Outcomes {
  /** Items whose watch ended in the time asked about. */
  readonly settled: readonly Settled[];
  /** Ones with a report whose watch has not ended, so they do not count yet. */
  readonly waiting: readonly string[];
  /** Ones of which something could not be read. */
  readonly unread: readonly string[];
}

const RowSchema = z.object({
  name: z.string(),
  modelId: z.string(),
  modelName: z.string(),
  namespace: z.string().nullish(),
  attributes: z.unknown(),
});
type Row = z.infer<typeof RowSchema>;

export interface LearnerContext
  extends ReadContext, WriteContext, RecordsContext, InitiatorContext {
  definition: { id?: string; name: string };
}

/** Records of behaviors whose names begin so, in this repository's own part. */
async function recordsOf(
  context: LearnerContext,
  type: string,
  prefix: string,
  which: string,
): Promise<Row[]> {
  if (!context.queryData) {
    throw new Error("Other behaviors' records cannot be read here");
  }
  const own = context.dataRepository?.namespace ?? "";
  const rows = await context.queryData(
    `ns == ${
      JSON.stringify(own)
    } && modelType == "${type}" && modelName.startsWith("${prefix}-") && ${which}`,
  );
  return z.array(RowSchema).parse(rows)
    .filter(({ namespace }) => (namespace ?? "") === own);
}

function whoOf(
  item: string,
  { by, receipt }: z.infer<typeof AnsweredSchema>,
): Who {
  // A person's name is nobody's business here: this is about checkers.
  if (by.kind === "person") return { name: BY_HAND };
  return {
    name: by.id.startsWith(`${item}-`)
      ? `<item>${by.id.slice(item.length)}`
      : by.id,
    ...(receipt ? { type: receipt.type } : {}),
    ...(by.version ? { version: by.version } : {}),
    ...(by.model ? { model: by.model } : {}),
  };
}

function releaseOf(item: string, reports: string[], copy: unknown): Release {
  const parsed = LetThroughSchema.safeParse(copy);
  if (!parsed.success) return { reports };
  const { findings, decisions, unread } = parsed.data;
  const isMissing = (ledger: string) =>
    unread.some(({ source }) =>
      source === "item" || source === ledger ||
      source.startsWith(`note-${ledger}-`)
    );
  const verdicts = findings.flatMap(({ answers }) =>
    answers.map((answer) => ({
      verifier: answer.verifier,
      passed: answer.verdict === "pass",
      who: whoOf(item, answer),
    }))
  );
  const answers = decisions.flatMap((about) =>
    about.answers.flatMap((answer) =>
      answer.kind === "answer" && answer.answered !== false
        ? [{
          question: answer.question,
          outcome: answer.outcome,
          stood: Object.hasOwn(about.outcomes, answer.question)
            ? about.outcomes[answer.question]
            : undefined,
          overridden: about.overridden.includes(answer.question),
          who: whoOf(item, answer),
        }]
        : []
    )
  );
  return {
    reports,
    ...(isMissing("findings") ? {} : { verdicts }),
    ...(isMissing("decision") ? {} : { answers }),
  };
}

/**
 * What became of the items whose names begin with the prefix. Work that was
 * reverted, repaired and sent out again has two releases, and both count once
 * the last one's watch has ended.
 */
export async function readOutcomes(
  context: LearnerContext,
  prefix: string,
  since: string,
): Promise<Outcomes> {
  const [judged, copies] = await Promise.all(
    ["judged-", "let-through-"].map((start) =>
      recordsOf(context, OUTCOME, prefix, `name.startsWith("${start}")`)
    ),
  );
  const copyOf = new Map(copies.map((row) => [
    `${row.modelId}/${row.name.slice("let-through-".length)}`,
    row.attributes,
  ]));
  const ledgers = Map.groupBy(judged, ({ modelId }) => modelId);
  const settled: Settled[] = [];
  const waiting: string[] = [];
  const unread: string[] = [];
  for (const [id, rows] of ledgers) {
    const all = rows.flatMap((row) => {
      const parsed = JudgedSchema.safeParse(row.attributes);
      const about = parsed.data && subjectOf(parsed.data.subject);
      if (!parsed.success || !about) return [];
      const { entries } = parsed.data;
      const ended = entries.filter(({ kind }) => kind === SETTLED)
        .map(({ at }) => at).toSorted().at(-1);
      return [{ key: row.name.slice("judged-".length), about, entries, ended }];
    });
    // The name that its checkers knew it by, should it have another now.
    const item = all[0]?.about.id ?? rows[0].modelName.replace(/-outcome$/, "");
    if (all.length < rows.length) {
      unread.push(item);
      continue;
    }
    // Of each kind, such as a commit, the last version has to be through.
    const isWatched = all.some(({ about: { kind, round }, ended }) =>
      ended === undefined &&
      !all.some(({ about }) => about.kind === kind && about.round > round)
    );
    if (isWatched) {
      waiting.push(item);
      continue;
    }
    if (all.every(({ ended = "" }) => ended < since)) continue;
    const releases = all.map(({ key, entries }) =>
      releaseOf(
        item,
        entries.map(({ kind }) => kind).filter((kind) => kind !== SETTLED),
        copyOf.get(`${id}/${key}`),
      )
    );
    // What is missing of one release may be what went wrong with the item.
    const lacksVerdicts = releases.some(({ verdicts }) => !verdicts);
    const lacksAnswers = releases.some(({ answers }) => !answers);
    if (lacksVerdicts || lacksAnswers) unread.push(item);
    settled.push({
      id,
      item,
      releases: releases.map(({ reports, verdicts, answers }) => ({
        reports,
        ...(lacksVerdicts ? {} : { verdicts }),
        ...(lacksAnswers ? {} : { answers }),
      })),
    });
  }
  return { settled, waiting: waiting.toSorted(), unread: unread.toSorted() };
}

function subjectOf(subject: string): Subject | undefined {
  try {
    return parseSubject(subject);
  } catch {
    return undefined;
  }
}

/** Something a learner would like a person to look at. */
export interface Candidate {
  /** What it is about, the same each time, so it is counted afresh after one. */
  readonly about: string;
  readonly title: string;
  /** The numbers and names behind it. Nobody's own words. */
  readonly details: Record<string, unknown>;
  /** The ids of all items it was worked out from, good ones too. */
  readonly counted: readonly string[];
}

export const ProposalSchema = AttributionSchema.extend({
  /** The item to open for it. */
  item: z.string(),
  about: z.string(),
  title: z.string(),
  details: z.record(z.string(), z.unknown()),
  counted: z.array(z.string()),
  settingsVersion: z.number().int(),
  at: z.string(),
});
export type Proposal = z.infer<typeof ProposalSchema>;

const ListSchema = z.object({
  count: z.number().int(),
  items: z.array(z.string()),
});

/** What one run came to, for the workflow that opens the items. */
export const LearnedSchema = z.object({
  run: z.string(),
  /** Those that no item was opened for, also ones from an earlier run. */
  proposals: z.array(z.object({
    item: z.string(),
    title: z.string(),
    record: z.string(),
  })),
  /** The titles of those beyond the most a run may make. The next has them. */
  leftOver: z.array(z.string()),
  since: z.string(),
  settled: z.number().int(),
  waiting: ListSchema,
  unread: ListSchema,
  at: z.string(),
});

/** The resources every learner has. */
export const learnerResources = {
  proposal: kept("Something for a person to look at", ProposalSchema),
  learned: {
    description: "What one run came to",
    schema: LearnedSchema,
    lifetime: "90d" as const,
    garbageCollection: 5,
  },
};

/** What this learner has proposed before, oldest first. */
export async function proposedBefore(
  context: LearnerContext,
): Promise<Proposal[]> {
  const { id, records } = await ownRecords(context, context.definition.name);
  if (id === undefined && records.length > 0) {
    throw new FactoryError(
      "not_allowed",
      "The learner cannot tell its own records here. Run it in the repository, without the rights of a caller",
    );
  }
  return records.filter(({ name }) => name.startsWith("proposal-")).map(
    ({ name, attributes }) => {
      const parsed = ProposalSchema.safeParse(attributes);
      if (parsed.success) return parsed.data;
      // Without it, what it had counted would count again.
      throw new FactoryError("data_invalid", `The record "${name}" is damaged`);
    },
  ).toSorted((a, b) => a.at < b.at ? -1 : a.at > b.at ? 1 : 0);
}

async function hashOf(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return [...hash].map((b) => b.toString(16).padStart(2, "0")).join("")
    .slice(0, 12);
}

/**
 * The items that were opened to the end. One that was killed on the way has its
 * content and no state, or a state that a person set and no content.
 */
async function openedItems(
  context: LearnerContext,
  proposals: readonly Proposal[],
): Promise<Set<string>> {
  // Their own prefixes: a repin may have changed the one for new proposals.
  const prefixes = new Set(
    proposals.map(({ item }) => item.replace(/-[0-9a-f]+-\d+$/, "")),
  );
  const [content, states] = await Promise.all(
    ["item-main", "_lifecycle"].map(async (name) => {
      const rows = await Promise.all(
        [...prefixes].map((prefix) =>
          recordsOf(context, ITEM, prefix, `name == "${name}"`)
        ),
      );
      return new Set(rows.flat().map(({ modelName }) => modelName));
    }),
  );
  return content.intersection(states);
}

const listed = (items: readonly string[]) => ({
  count: items.length,
  items: items.slice(0, NAMED),
});

/**
 * Saves proposals, and hands on those that no item was opened for. It opens
 * none itself. Each is saved before the run says so: killed anywhere, the next
 * run hands on what is there and makes only as many more as there was room for.
 */
export async function propose(
  context: LearnerContext,
  candidates: readonly Candidate[],
  { run, prefix, most, settingsVersion, since, before, outcomes }: {
    run: string;
    /** What the names of the items to open start with. */
    prefix: string;
    most: number;
    settingsVersion: number;
    since: string;
    before: readonly Proposal[];
    outcomes: Outcomes;
  },
): Promise<{ dataHandles: ResourceHandle[] }> {
  const opened = await openedItems(context, before);
  const at = new Date().toISOString();
  const pending = before.filter(({ item }) => !opened.has(item));
  const room = Math.max(0, most - pending.length);
  for (const { about, title, details, counted } of candidates.slice(0, room)) {
    const nth = before.filter((past) => past.about === about).length + 1;
    // By the learner's id, or one made anew would find its items opened.
    const { id, name } = context.definition;
    const item = `${prefix}-${await hashOf(
      JSON.stringify([id ?? name, about]),
    )}-${nth}`;
    const proposal: Proposal = {
      ...{ item, about, title, details, counted: [...counted] },
      ...{ settingsVersion, at },
      ...attributionFrom(context),
    };
    await context.writeResource("proposal", `proposal-${item}`, proposal);
    pending.push(proposal);
  }
  const { settled, waiting, unread } = outcomes;
  return {
    dataHandles: [
      await context.writeResource("learned", `learned-${run}`, {
        run,
        proposals: pending.slice(0, most).map(({ item, title }) => ({
          ...{ item, title, record: `proposal-${item}` },
        })),
        leftOver: [...pending.slice(most), ...candidates.slice(room)]
          .map(({ title }) => title),
        since,
        settled: settled.length,
        waiting: listed(waiting),
        unread: listed(unread),
        at,
      }),
    ],
  };
}
