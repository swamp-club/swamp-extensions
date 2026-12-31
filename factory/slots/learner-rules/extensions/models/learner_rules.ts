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
import { attributionFrom } from "./_lib/factory/by.ts";
import type { CelContext, LedgerContext } from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  BY_HAND,
  type Candidate,
  type LearnerContext,
  learnerResources,
  NamePrefix,
  type Outcomes,
  type Proposal,
  propose,
  proposedBefore,
  readOutcomes,
  RunName,
  type Settled,
  type Who,
} from "./_lib/factory_slot/learner.ts";

const NEEDS_PERSON = "needs_person";
const DAY = 86_400_000;

const SettingsSchema = z.object({
  items: NamePrefix.describe(
    "What the names of the items to learn from start with, such as acme",
  ),
  proposals: NamePrefix.default("tuning").describe(
    "What the names of the items for its proposals start with",
  ),
  bad: z.array(z.string().regex(/^[a-z][a-z0-9_]*$/)).min(1).default([
    "reverted",
    "reopened",
    "recurred",
  ]).describe("The kinds of report that say that work went bad"),
  minItems: z.number().int().min(1).default(20).describe(
    "From how many items on it may propose something",
  ),
  minBad: z.number().int().min(1).default(3).describe(
    "The same for how many of them went bad",
  ),
  minShare: z.number().min(0).max(1).default(0.1).describe(
    "The same for their share, such as 0.1 for one in ten",
  ),
  most: z.number().int().min(1).max(20).default(3).describe(
    "The most proposals that may wait for their items after one run",
  ),
}).strict().meta({ secrets: "It needs none" });
type Settings = z.infer<typeof SettingsSchema>;

function compile(_context: CelContext, settings: Settings): Settings {
  const { items, proposals } = settings;
  // Either would take the other's items for its own.
  if (
    `${items}-`.startsWith(`${proposals}-`) ||
    `${proposals}-`.startsWith(`${items}-`)
  ) {
    throw new FactoryError(
      "settings_invalid",
      `Settings are refused: the names of its proposals ("${proposals}-") must not start like those of the items it learns from ("${items}-")`,
    );
  }
  return settings;
}

type Count = "passed" | "answered" | "overridden";

/** One checker or decider, and one thing it did. */
interface Subject {
  readonly count: Count;
  /** The verifier or question, and for `answered` the outcome. */
  readonly name: string;
  readonly outcome?: string;
  readonly who: Who;
}

interface Tally extends Subject {
  /** Each item it did that on, and the reports when it went bad. */
  readonly items: Map<string, { item: string; bad: Set<string> }>;
}

/** The kinds of report that say an item went bad. */
const badOf = (reports: readonly string[], { bad }: Settings) =>
  reports.filter((kind) => bad.includes(kind));

/**
 * Counts each item once for each checker and decider, however many of its
 * releases they let through: bad when one that they let through went bad.
 */
function tally(
  settled: readonly Settled[],
  settings: Settings,
): Map<string, Tally> {
  const all = new Map<string, Tally>();
  const add = (
    { id, item }: Settled,
    { count, name, outcome, who }: Subject,
    bad: readonly string[],
  ) => {
    const about = JSON.stringify([
      ...[count, name, outcome ?? null],
      ...[who.name, who.type ?? null, who.version ?? null, who.model ?? null],
    ]);
    let one = all.get(about);
    if (!one) {
      one = { count, name, outcome, who, items: new Map() };
      all.set(about, one);
    }
    const seen = one.items.get(id) ?? { item, bad: new Set<string>() };
    for (const kind of bad) seen.bad.add(kind);
    one.items.set(id, seen);
  };
  for (const it of settled) {
    for (const { reports, verdicts = [], answers = [] } of it.releases) {
      const bad = badOf(reports, settings);
      for (const { verifier, passed, who } of verdicts) {
        if (passed) add(it, { count: "passed", name: verifier, who }, bad);
      }
      for (const { question, outcome, stood, overridden, who } of answers) {
        // To ask for a person is what it should do when it cannot tell.
        if (outcome === NEEDS_PERSON) continue;
        const decided = { name: question, who };
        const changed = overridden && stood !== outcome;
        add(
          it,
          { count: "overridden", ...decided },
          changed ? ["overridden"] : [],
        );
        if (!overridden && stood === outcome) {
          add(it, { count: "answered", ...decided, outcome }, bad);
        }
      }
    }
  }
  return all;
}

const itemsText = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

function titleOf(
  { items }: Settings,
  { count, name, outcome, who }: Subject,
  total: number,
  bad: number,
): string {
  // Without what stands for the item, when each has its own.
  const shown = who.name.replace("<item>-", "");
  const [did, then] = {
    passed: [
      who.name === BY_HAND
        ? `"${name}", checked by hand, passed`
        : `the checker "${name}" passed`,
      "went bad",
    ],
    answered: [
      `the decider "${shown}" answered "${name}" with "${outcome}" for`,
      "went bad",
    ],
    overridden: [
      `the decider "${shown}" answered "${name}" for`,
      "were overridden",
    ],
  }[count];
  return `${items}: ${did} ${itemsText(total)}, and ${bad} of them ${then}`;
}

/** What is worth a person's look, the highest share of bad ones first. */
function candidates(
  { settled }: Outcomes,
  before: readonly Proposal[],
  settings: Settings,
): Candidate[] {
  const { minItems, minBad, minShare } = settings;
  const wentBad =
    settled.filter(({ releases }) =>
      releases.some(({ reports }) => badOf(reports, settings).length > 0)
    ).length;
  const found = [...tally(settled, settings)].flatMap(([about, one]) => {
    const used = new Set(
      before.filter((past) => past.about === about)
        .flatMap(({ counted }) => counted),
    );
    const fresh = [...one.items].filter(([id]) => !used.has(id));
    const bad = fresh.filter(([, { bad }]) => bad.size > 0);
    const share = bad.length / fresh.length;
    if (
      fresh.length < minItems || bad.length < minBad || share < minShare
    ) return [];
    const kinds = [...new Set(bad.flatMap(([, { bad }]) => [...bad]))];
    const { count, name, outcome, who } = one;
    return [{
      share,
      about,
      title: titleOf(settings, one, fresh.length, bad.length),
      details: {
        ...{ count, name, ...(outcome === undefined ? {} : { outcome }), who },
        ...{ items: fresh.length, bad: bad.length },
        share: Math.round(share * 1000) / 1000,
        badItems: Object.fromEntries(
          kinds.toSorted().map((kind) => [
            kind,
            bad.filter(([, it]) => it.bad.has(kind)).map(([, { item }]) => item)
              .toSorted(),
          ]),
        ),
        ofAll: { items: settled.length, bad: wentBad },
      },
      counted: fresh.map(([id]) => id),
    }];
  });
  const titles = found.map(({ title }) => title);
  return found.map((one) => {
    const { name, type, version, model } = one.details.who;
    const which = [name, type, version, model].filter(Boolean).join(", ");
    // Two versions of a checker can have the same numbers.
    return titles.filter((title) => title === one.title).length > 1
      ? { ...one, title: `${one.title} (${which})` }
      : one;
  }).toSorted((a, b) =>
    b.share - a.share || b.details.bad - a.details.bad ||
    (a.about < b.about ? -1 : 1)
  );
}

/** Counts what became of finished work, and proposes what to look at. */
export const model = {
  type: "@swamp/factory/learner-rules",
  version: "2026.12.31.1",
  globalArguments: SettingsSchema,
  resources: {
    ...learnerResources,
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
      description: "Create the learner and save its settings",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: LedgerContext) => {
        // These settings can't be left out, so it always finds and keeps them.
        await openSettings(
          context,
          SettingsSchema,
          compile,
          context.globalArgs,
          attributionFrom(context),
          false,
        );
        return { dataHandles: [] };
      }),
    },
    learn: {
      description:
        "Count what became of finished items, and save what a person should look at. It opens and changes nothing",
      arguments: z.object({
        run: RunName.describe(
          "A name for this call, such as the workflow's run id. The result is saved as learned-<name>",
        ),
        days: z.number().positive().max(3650).default(90).describe(
          "Look at items whose watch ended in the last so many days",
        ),
      }),
      execute: async (
        { run, days }: { run: string; days: number },
        context: LedgerContext & LearnerContext,
      ) => {
        if (!await context.readResource(SETTINGS_NAME)) {
          throw new FactoryError(
            "settings_invalid",
            `Open "${context.definition.name}" first: a learner goes only by the settings "open" saved`,
          );
        }
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const since = new Date(Date.now() - days * DAY).toISOString();
        const [outcomes, before] = await Promise.all([
          readOutcomes(context, settings.items, since),
          proposedBefore(context),
        ]);
        return await propose(
          context,
          candidates(outcomes, before, settings),
          {
            ...{ run, settingsVersion, since, before, outcomes },
            ...{ prefix: settings.proposals, most: settings.most },
          },
        );
      },
    },
    repin: {
      description: "Change the settings. What was proposed stays as it is",
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        await repinSettings(
          context,
          SettingsSchema,
          compile,
          args.settings,
          attributionFrom(context),
        );
        return { dataHandles: [] };
      }),
    },
    show: {
      description: "Every proposal so far, with the numbers behind it",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (
        _args: unknown,
        context: LedgerContext & LearnerContext,
      ) => {
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const proposals = await proposedBefore(context);
        const handle = await context.writeResource("view", "view-main", {
          ...{ settings, settingsVersion },
          proposals: proposals.map(({ counted: _, ...proposal }) => proposal),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
