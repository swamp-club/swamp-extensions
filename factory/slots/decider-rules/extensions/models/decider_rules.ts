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
  reportsKept,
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

const VERSION = "2026.12.30.4";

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

const When = z.record(Name, ConditionSchema).optional().describe(
  "What must all hold. Without it the rule always holds",
);

const RuleSchema = z.object({
  name: Name,
  outcome: z.string().min(1),
  when: When,
}).strict();
type Rule = z.infer<typeof RuleSchema>;

const CapSchema = z.object({
  name: Name,
  atMost: z.string().min(1).describe(
    "The highest outcome a decider below this one may give",
  ),
  when: When,
}).strict();
type Cap = z.infer<typeof CapSchema>;

/** Rules in order, with no name twice. */
function listOf<T extends z.ZodType<{ name: string }>>(rule: T) {
  return z.array(rule).min(1).refine(
    (rules) => new Set(rules.map(({ name }) => name)).size === rules.length,
    "gives two rules the same name",
  );
}

const SettingsSchema = z.object({
  questions: z.record(QuestionName, listOf(RuleSchema)).describe(
    "The rules for each question, tried in order",
  ),
  caps: z.record(QuestionName, listOf(CapSchema)).optional().describe(
    "What limits the deciders below this one, when no rule decides",
  ),
}).strict().meta({
  secrets:
    "A rule cannot use a secret, since what it is compared with is saved in the clear",
});
type Settings = z.infer<typeof SettingsSchema>;

/** A condition that is false or cannot be evaluated never holds. */
const CONDITION: RuleSpec = {
  variables: ["subject", "item", "notes", "inputs"],
  failsAs: false,
};

type List = "questions" | "caps";

const conditionKey = (
  list: List,
  question: string,
  rule: string,
  condition: string,
) => `${list}.${question}.${rule}.${condition}`;

function compile(context: CelContext, settings: Settings): RuleSet {
  const checks = Object.fromEntries(
    (["questions", "caps"] as const).flatMap((list) =>
      Object.entries(settings[list] ?? {}).flatMap((
        [question, rules]: [string, readonly (Rule | Cap)[]],
      ) =>
        rules.flatMap(({ name, when = {} }) =>
          Object.entries(when).map(([condition, { check }]) => [
            conditionKey(list, question, name, condition),
            check,
          ])
        )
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

type Blocker = { rule: string; name: string; value: unknown };

/** A condition that could not be evaluated, so nothing after it counts. */
class Unknown extends Error {
  constructor(message: string, readonly blocker: Blocker) {
    super(message);
  }
}

/** The conditions of a rule that are false. It holds when there are none. */
function failing(
  list: List,
  question: string,
  { name: rule, when = {} }: Rule | Cap,
  compiled: RuleSet,
  facts: Facts,
): Blocker[] {
  return Object.entries(when).flatMap(([name, { value }]) => {
    const held = compiled.evaluate(
      conditionKey(list, question, rule, name),
      { ...facts },
    );
    if (!held || held.failure) {
      throw new Unknown(
        held?.failure ?? `"${name}" was not compiled`,
        { rule, name, value: null },
      );
    }
    return held.value
      ? []
      : [{ rule, name, value: value ? valueAt(facts, value) : null }];
  });
}

function own<T>(record: Record<string, T[]> | undefined, key: string): T[] {
  return record && Object.hasOwn(record, key) ? record[key] : [];
}

/**
 * The first rule that holds decides; what stopped earlier ones is kept. When
 * none does the run says so, and which caps hold for the deciders below.
 */
function decide(
  settings: Settings,
  question: string,
  compiled: RuleSet,
  facts: Facts,
): Decision {
  const rules = own(settings.questions, question);
  const caps = own(settings.caps, question);
  if (rules.length === 0 && caps.length === 0) {
    return {
      answered: false,
      outcome: NEEDS_PERSON,
      reason: `There are no rules for "${question}"`,
    };
  }
  const blockers: Blocker[] = [];
  try {
    for (const rule of rules) {
      const failed = failing("questions", question, rule, compiled, facts);
      if (failed.length === 0) {
        const { name, outcome } = rule;
        const reason = outcome === NEEDS_PERSON
          ? { reason: `the rule "${name}" asks for a person` }
          : {};
        return { outcome, rule: name, blockers, ...reason };
      }
      blockers.push(...failed);
    }
    const atMost = caps
      .filter((cap) =>
        failing("caps", question, cap, compiled, facts).length === 0
      )
      .map(({ name, atMost }) => ({ rule: name, outcome: atMost }));
    return {
      outcome: NEEDS_PERSON,
      reason: "no rule holds",
      blockers,
      details: { noRule: true, ...(atMost.length > 0 ? { atMost } : {}) },
    };
  } catch (error) {
    // A later rule must not answer for one that might have held.
    if (!(error instanceof Unknown)) throw error;
    return {
      answered: false,
      outcome: NEEDS_PERSON,
      reason: error.message,
      blockers: [...blockers, error.blocker],
    };
  }
}

/** Answers questions with a team's own rules: the same facts, the same answer. */
export const model = {
  type: "@swamp/factory/decider-rules",
  // A literal, for the registry to read. The test keeps it equal to VERSION.
  version: "2026.12.30.4",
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
  }, {
    toVersion: "2026.12.23.5",
    description:
      "Settings can have caps, and run records say when no rule holds; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description: "decide works on a remote worker; settings stay as they are",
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
      "Nothing changes here; published again so that the registry lists every argument",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "Nothing changes here; published again so that the registry shows optional arguments as optional",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.1",
    description:
      "Only the README changes: its example rule also asks that every required check reported and could run. Rules copied from it before keep their text",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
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
    repin: {
      description: "Change the settings. Nothing decided before changes",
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
            const decision = decide(
              settings,
              args.question,
              compile(context, settings),
              facts,
            );
            return {
              ...decision,
              details: { ...decision.details, settingsVersion },
            };
          },
        }),
    },
  },
};
