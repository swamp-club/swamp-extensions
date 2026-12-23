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
import { kept } from "./_lib/factory/ledger.ts";
import { RuleSet, type RuleSpec } from "./_lib/factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  DecideArguments,
  type DeciderContext,
  type Decision,
  type Facts,
  NEEDS_PERSON,
  QuestionName,
  runDecide,
  runResource,
} from "./_lib/factory_slot/decider.ts";

const VERSION = "2026.12.23.4";

/** The longest value kept with a blocker, as JSON. */
const MAX_VALUE = 200;

const Name = z.string().regex(
  /^[a-z][a-z0-9_-]*$/,
  "lowercase letters, digits, underscores and hyphens",
);

const ConditionSchema = z.object({
  check: z.string().min(1).describe(
    "A CEL expression that must be true. It reads subject, item, notes and inputs",
  ),
  value: z.string().regex(
    /^(subject|item|notes|inputs)(\.[A-Za-z0-9_-]+)+$/,
    "a path such as inputs.lines_changed",
  ).optional().describe("Where to find the value that shows why it was false"),
}).strict();

const RuleSchema = z.object({
  name: Name,
  outcome: z.string().min(1),
  when: z.record(Name, ConditionSchema).optional().describe(
    "What must all hold. Without it the rule always holds",
  ),
}).strict();
type Rule = z.infer<typeof RuleSchema>;

const SettingsSchema = z.object({
  questions: z.record(
    QuestionName,
    z.array(RuleSchema).min(1).refine(
      (rules) => new Set(rules.map(({ name }) => name)).size === rules.length,
      "gives two rules the same name",
    ),
  ).describe("The rules for each question, tried in order"),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

/** A condition that is false or cannot be evaluated never holds. */
const CONDITION: RuleSpec = {
  variables: ["subject", "item", "notes", "inputs"],
  failsAs: false,
};

const conditionKey = (question: string, rule: string, condition: string) =>
  `${question}.${rule}.${condition}`;

function compile(context: CelContext, { questions }: Settings): RuleSet {
  const checks = Object.fromEntries(
    Object.entries(questions).flatMap(([question, rules]) =>
      rules.flatMap(({ name, when = {} }) =>
        Object.entries(when).map(([condition, { check }]) => [
          conditionKey(question, name, condition),
          check,
        ])
      )
    ),
  );
  return RuleSet.compile(
    context,
    Object.fromEntries(Object.keys(checks).map((key) => [key, CONDITION])),
    checks,
  );
}

/** The value at a path, or null; a long one is cut short. */
function valueAt(facts: Facts, path: string): unknown {
  let value: unknown = facts;
  for (const key of path.split(".")) {
    if (
      typeof value !== "object" || value === null || !Object.hasOwn(value, key)
    ) return null;
    value = (value as Record<string, unknown>)[key];
  }
  const text = JSON.stringify(value) ?? "null";
  return text.length > MAX_VALUE ? `${text.slice(0, MAX_VALUE)}...` : value;
}

/** The first rule that holds decides; what stopped earlier ones is kept. */
function decide(
  rules: readonly Rule[] | undefined,
  question: string,
  compiled: RuleSet,
  facts: Facts,
): Decision {
  if (!rules) {
    return {
      answered: false,
      outcome: NEEDS_PERSON,
      reason: `There are no rules for "${question}"`,
    };
  }
  const blockers: { rule: string; name: string; value: unknown }[] = [];
  for (const { name: rule, outcome, when = {} } of rules) {
    const failed: typeof blockers = [];
    for (const [name, { value }] of Object.entries(when)) {
      const held = compiled.evaluate(
        conditionKey(question, rule, name),
        { ...facts },
      );
      // A later rule must not answer for one that might have held.
      if (!held || held.failure) {
        return {
          answered: false,
          outcome: NEEDS_PERSON,
          reason: held?.failure ?? `"${name}" was not compiled`,
          blockers: [...blockers, { rule, name, value: null }],
        };
      }
      if (!held.value) {
        failed.push({
          rule,
          name,
          value: value ? valueAt(facts, value) : null,
        });
      }
    }
    if (failed.length === 0) {
      const reason = outcome === NEEDS_PERSON
        ? { reason: `the rule "${rule}" asks for a person` }
        : {};
      return { outcome, rule, blockers, ...reason };
    }
    blockers.push(...failed);
  }
  return { outcome: NEEDS_PERSON, reason: "no rule holds", blockers };
}

/** Answers questions with a team's own rules: the same facts, the same answer. */
export const model = {
  type: "@swamp/factory/decider-rules",
  // A literal, for the registry to read. The test keeps it equal to VERSION.
  version: "2026.12.23.4",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description:
      "Settings are saved at first use and only repin changes them; they stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "After a repin, open accepts only the settings in force; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.4",
    description:
      "Run records say whether the decider answered; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    run: runResource,
    settings: kept("The settings in force", PinnedSettingsSchema),
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description:
        "Create the decider and save its settings, without deciding anything",
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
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
      },
    },
    repin: {
      description: "Change the settings. Nothing decided before changes",
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: async (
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
      },
    },
    decide: {
      description:
        "Answer a question about a subject and record it on the item's decision ledger",
      arguments: DecideArguments,
      execute: (
        args: DecideArguments,
        context: DeciderContext & LedgerContext,
      ) =>
        runDecide(context, {
          ...args,
          by: { kind: "rule", version: VERSION },
          work: async (facts) => {
            await keepSettings(
              context,
              SettingsSchema,
              attributionFrom(context),
            );
            const { settings, settingsVersion } = await effectiveSettings(
              context,
              SettingsSchema,
            );
            const { questions } = settings;
            const decision = decide(
              Object.hasOwn(questions, args.question)
                ? questions[args.question]
                : undefined,
              args.question,
              compile(context, settings),
              facts,
            );
            return { ...decision, details: { settingsVersion } };
          },
        }),
    },
  },
};
