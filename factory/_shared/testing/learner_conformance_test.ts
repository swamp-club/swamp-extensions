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

import { assertRejects } from "@std/assert";
import { z } from "zod";
import { attributionFrom } from "../lib/by.ts";
import type { LedgerContext } from "../lib/context.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
} from "../lib/settings.ts";
import {
  type Candidate,
  type LearnerContext,
  learnerResources,
  NamePrefix,
  propose,
  proposedBefore,
  readOutcomes,
} from "../slot_lib/learner.ts";
import { keeping } from "./kept.ts";
import { assertLearnerConformance } from "./learner_conformance.ts";
import { MARKER } from "./learner_host.ts";
import type { LedgerModel } from "./ledger_host.ts";

type Flaw =
  | "learns before it is opened"
  | "opens the items itself"
  | "repeats what a stranger wrote"
  | "says it about good work too"
  | "counts work that is still watched"
  | "learns from everybody's items"
  | "forgets what it said"
  | "never says it twice"
  | "keeps quiet about what waits"
  | "says so before it saved"
  | "makes more after a kill"
  | "remembers before it saves"
  | "has an argument with a setting's name";

const SettingsSchema = z.object({
  items: NamePrefix,
  most: z.number().default(3),
}).strict();

/** A learner in code that proposes one thing per checker, with one flaw. */
function learner(flaw?: Flaw): LedgerModel {
  const compile = (_: unknown, settings: unknown) => settings;
  const learn = async (
    { run }: { run: string },
    context: LedgerContext & LearnerContext,
  ) => {
    if (
      flaw !== "learns before it is opened" &&
      !await context.readResource("settings-main")
    ) throw new Error("Open it first");
    const { settings, settingsVersion } = await effectiveSettings(
      context,
      SettingsSchema,
    );
    const since = new Date(Date.now() - 90 * 86_400_000).toISOString();
    let read: LearnerContext = context;
    if (flaw === "learns from everybody's items") {
      read = {
        ...context,
        queryData: (query) =>
          context.queryData!(
            query.replace(/modelName\.startsWith\("acme-"\)/, "true"),
          ),
      };
    }
    if (flaw === "counts work that is still watched") {
      read = {
        ...context,
        queryData: async (query) =>
          (await context.queryData!(query) as {
            attributes: { entries?: unknown[] };
          }[]).map((row) => {
            row.attributes.entries?.push({
              kind: "settled",
              at: new Date().toISOString(),
            });
            return row;
          }),
      };
    }
    const outcomes = await readOutcomes(read, settings.items, since);
    const all = await proposedBefore(context);
    const before = flaw === "forgets what it said" ? [] : all;
    const verifiers = new Map<string, { ids: string[]; bad: number }>();
    for (
      const { id, releases: [{ reports, verdicts = [] }] } of outcomes.settled
    ) {
      for (const { verifier } of verdicts) {
        const past = before.filter(({ about }) => about === verifier);
        if (past.some(({ counted }) => counted.includes(id))) continue;
        if (flaw === "never says it twice" && past.length > 0) continue;
        const one = verifiers.get(verifier) ?? { ids: [], bad: 0 };
        one.ids.push(id);
        if (reports.length > 0) one.bad++;
        verifiers.set(verifier, one);
      }
    }
    const candidates = [...verifiers].filter(([, { bad }]) =>
      bad >= 3 || flaw === "says it about good work too"
    ).map(([about, { ids, bad }]) => ({
      about,
      title: `${about}: ${bad} of ${ids.length}`,
      details: flaw === "repeats what a stranger wrote" ? { why: MARKER } : {},
      counted: ids,
    }));
    if (flaw === "opens the items itself") {
      await context.runModel?.({ definition: "tuning-1", method: "open" });
    }
    let named = candidates;
    if (flaw === "remembers before it saves") {
      const seen = (await context.readResource("learned-seen"))?.leftOver as
        | string[]
        | undefined ?? [];
      const keyOf = ({ about, counted }: Candidate) => `${about} ${counted[0]}`;
      named = candidates.filter((one) => !seen.includes(keyOf(one)));
      const titles = named.map(keyOf);
      if (titles.length > 0) {
        await context.writeResource("learned", "learned-seen", {
          ...{ run: "seen", proposals: [], leftOver: titles, since },
          ...{ settled: 0, at: since },
          ...{ waiting: { count: 0, items: [] } },
          ...{ unread: { count: 0, items: [] } },
        });
      }
    }
    let saving: LearnerContext = context;
    if (flaw === "says so before it saved") {
      // The run's record first, and what it names after it.
      saving = {
        ...context,
        writeResource: (spec, name, data) =>
          spec === "proposal"
            ? Promise.resolve({ name })
            : context.writeResource(spec, name, data),
      };
    }
    if (flaw === "keeps quiet about what waits") {
      saving = {
        ...context,
        writeResource: (spec, name, data) =>
          context.writeResource(
            spec,
            name,
            spec === "learned" && before.length > 0
              ? { ...data, proposals: [] }
              : data,
          ),
      };
    }
    if (flaw === "makes more after a kill") {
      named = candidates.map((one) => ({
        ...one,
        about: `${one.about} in ${run}`,
      }));
    }
    return await propose(saving, named, {
      ...{ run, prefix: "tuning", most: settings.most },
      ...{ settingsVersion, since, before, outcomes },
    });
  };
  return keeping({
    type: "@test/learner",
    globalArguments: SettingsSchema,
    resources: {
      ...learnerResources,
      settings: { schema: PinnedSettingsSchema },
    },
    methods: {
      open: {
        arguments: z.object({}),
        execute: (_: never, context: LedgerContext) =>
          openSettings(
            context,
            SettingsSchema,
            compile,
            context.globalArgs,
            attributionFrom(context),
            false,
          ),
      },
      learn: {
        arguments: z.object({
          run: z.string(),
          ...(flaw === "has an argument with a setting's name"
            ? { items: z.string().optional() }
            : {}),
        }),
        execute: learn,
      },
      show: {
        kind: "read",
        arguments: z.object({}),
        execute: () => Promise.resolve({ dataHandles: [] }),
      },
      repin: {
        arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
        execute: (
          { settings }: { settings: Record<string, unknown> },
          context: LedgerContext,
        ) =>
          repinSettings(
            context,
            SettingsSchema,
            compile,
            settings,
            attributionFrom(context),
          ),
      },
    },
  } as unknown as LedgerModel);
}

const check = (flaw?: Flaw) =>
  assertLearnerConformance({
    model: learner(flaw),
    settings: { items: "acme" },
    otherSettings: { items: "acme", most: 5 },
    badSettings: [{}, { items: "Acme" }],
  });

Deno.test("learner@1: a learner written in code passes", () => check());

const FLAWS: Record<Flaw, string> = {
  "learns before it is opened": "open: it learned before",
  "opens the items itself": "reads: it called something",
  "repeats what a stranger wrote": "words: it repeats",
  "says it about good work too":
    "quiet: it proposes something about work that went well",
  "counts work that is still watched":
    "quiet: it proposes something about work that is still watched",
  "learns from everybody's items":
    "proposes: it does not say what it looked at|quiet: it learned from items that are not its own",
  "forgets what it said": "repeat:",
  "never says it twice": "repeat: it never proposes the same thing again",
  "keeps quiet about what waits": "repeat: a proposal without an item",
  "says so before it saved": "proposes: the proposal was not saved",
  "makes more after a kill": "repeat:",
  "remembers before it saves": "killed: before write 2",
  "has an argument with a setting's name": "names:",
};
for (const [flaw, message] of Object.entries(FLAWS)) {
  Deno.test(`learner@1: refuses one that ${flaw}`, async () => {
    const { message: said } = await assertRejects(
      () => check(flaw as Flaw),
      Error,
    );
    if (!message.split("|").some((one) => said.includes(one))) {
      throw new Error(`Expected "${message}", and it said: ${said}`);
    }
  });
}
