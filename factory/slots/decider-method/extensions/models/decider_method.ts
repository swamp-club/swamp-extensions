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
import { valuesOf } from "./_lib/factory/answer.ts";
import type {
  CelContext,
  LedgerContext,
  ResourceHandle,
} from "./_lib/factory/context.ts";
import { kept } from "./_lib/factory/ledger.ts";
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
  withoutSecrets,
} from "./_lib/factory_slot/decider.ts";
import { type Expression, Expressions } from "./_lib/expressions.ts";

const Cel = z.string().min(1);

const INSTEAD =
  ". Use a behavior you made, with a vault reference, or the variable it reads";

const QuestionSchema = z.object({
  ask: z.string().min(1).describe("The question in words"),
  outcomes: z.record(z.string().min(1), z.string().min(1)).refine(
    (outcomes) => Object.keys(outcomes).length > 0,
    "needs at least one",
  ).describe("What each outcome means"),
}).strict();

const SettingsSchema = z.object({
  questions: z.record(QuestionName, QuestionSchema),
  behavior: z.union([
    z.string().min(1),
    z.object({
      type: z.string().min(1),
      settings: withoutSecrets(z.record(z.string(), z.unknown()), INSTEAD)
        .default({}),
    }).strict(),
  ]).describe(
    "The name of a behavior you made, or the type and settings of one of the decider's own",
  ),
  method: z.string().min(1).describe("The method that answers"),
  args: withoutSecrets(z.record(z.string(), Cel), INSTEAD).default({}).describe(
    "Its arguments, each a CEL expression over question, outcomes, subject, item, notes and inputs",
  ),
  resource: z.string().min(1).optional().describe(
    "The kind of record to read, when the method saves several",
  ),
  outcome: Cel.describe(
    "CEL over output, question and outcomes: one of the outcomes, or needs_person",
  ),
  confidence: Cel.describe("The same: how likely the outcome is right, 0 to 1"),
  model: Cel.optional().describe("The same: the model that answered"),
  scores: z.record(z.string().min(1), Cel).default({}).describe(
    "The same: other numbers to keep",
  ),
  timeoutSeconds: z.number().positive().max(3600).default(60),
}).strict().meta({
  secrets:
    "Give the secret to a behavior you make, and put its name in behavior",
});
type Settings = z.infer<typeof SettingsSchema>;

const ASKING = ["question", "outcomes", "subject", "item", "notes", "inputs"];
const READING = ["output", "question", "outcomes"];

function compile(context: CelContext, settings: Settings): Expressions {
  const { args, outcome, confidence, model, scores } = settings;
  const each = (
    prefix: string,
    all: Readonly<Record<string, string>>,
    variables: readonly string[],
  ): [string, Expression][] =>
    Object.entries(all).map((
      [name, cel],
    ) => [`${prefix}${name}`, { cel, variables }]);
  return Expressions.compile(
    context,
    Object.fromEntries([
      ...each("args.", args, ASKING),
      ...each("scores.", scores, READING),
      ...each(
        "",
        { outcome, confidence, ...(model ? { model } : {}) },
        READING,
      ),
    ]),
  );
}

/** What a call left, with the kind of record swamp adds to each handle. */
interface Handle extends ResourceHandle {
  specName?: string;
}

type CallResult =
  | { ok: true; resources: Handle[] }
  | { ok: false; error: { message: string } };

type MethodContext = Omit<DeciderContext & LedgerContext, "runModel"> & {
  runModel?(options: {
    definition?: string;
    modelType?: string;
    name?: string;
    method: string;
    arguments?: Record<string, unknown>;
  }): Promise<CallResult>;
};

/**
 * Stops waiting after a time. Swamp cannot stop the call itself, so it goes on
 * and whatever it answers is dropped.
 */
async function within<T>(seconds: number, call: Promise<T>): Promise<T> {
  const late = Promise.withResolvers<never>();
  const timer = setTimeout(
    () => late.reject(new Error(`it gave no answer within ${seconds} seconds`)),
    seconds * 1000,
  );
  try {
    return await Promise.race([call, late.promise]);
  } finally {
    clearTimeout(timer);
  }
}

/** The one record that holds the answer. */
async function answerOf(
  context: MethodContext,
  called: string,
  resources: readonly Handle[],
  kind: string | undefined,
): Promise<Handle & { attributes: Record<string, unknown> }> {
  const found = resources.filter(({ specName }) =>
    kind === undefined || specName === kind
  );
  const [handle] = found;
  const attributes = found.length === 1
    ? await valuesOf(context, called, handle)
    : undefined;
  if (!attributes) {
    const saved = resources.map(({ specName, name }) => specName ?? name);
    throw new Error(
      `it must leave one record${kind ? ` of kind "${kind}"` : ""} to read; ` +
        `it left ${saved.join(", ") || "none"}` +
        (kind || saved.length < 2 ? "" : ". Name one kind in resource"),
    );
  }
  return { ...handle, attributes };
}

/** Asks the behavior the settings name, and reads what it left. */
async function ask(
  context: MethodContext,
  settings: Settings,
  settingsVersion: number,
  name: string,
  facts: Facts,
): Promise<Decision> {
  const { questions, behavior, method, args, timeoutSeconds } = settings;
  if (!Object.hasOwn(questions, name)) {
    throw new Error(`The settings have no question "${name}"`);
  }
  const { ask, outcomes } = questions[name];
  const question = { name, ask };
  const expressions = compile(context, settings);

  const asking = { question, outcomes, ...facts };
  const own = typeof behavior === "string" ? undefined : behavior;
  const called = typeof behavior === "string"
    ? behavior
    : `${context.definition.name}-called`;
  const options = {
    ...(own ? { modelType: own.type, name: called } : { definition: called }),
    method,
    arguments: {
      ...own?.settings,
      ...Object.fromEntries(
        Object.keys(args).map((
          arg,
        ) => [arg, expressions.value(`args.${arg}`, asking)]),
      ),
    },
  };
  const asked = async () => {
    const result = await context.runModel!(options);
    if (!result.ok) throw new Error(result.error.message);
    return await answerOf(context, called, result.resources, settings.resource);
  };
  let answer: Awaited<ReturnType<typeof asked>>;
  try {
    answer = await within(timeoutSeconds, asked());
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`"${called}" ${method}: ${message}`);
  }

  const reading = { output: answer.attributes, question, outcomes };
  const number = (expression: string): number => {
    const value = expressions.value(expression, reading);
    if (typeof value === "number") return value;
    throw new Error(`"${expression}" gives no number`);
  };
  const outcome = expressions.value("outcome", reading);
  if (
    typeof outcome !== "string" ||
    outcome !== NEEDS_PERSON && !Object.hasOwn(outcomes, outcome)
  ) {
    throw new Error(
      `"${called}" answered ${JSON.stringify(outcome)}, which is not one of ${
        Object.keys(outcomes).join(", ")
      }`,
    );
  }
  const details = {
    settingsVersion,
    called: {
      behavior: called,
      ...(own ? { type: own.type } : {}),
      method,
      record: answer.name,
      version: answer.version,
    },
  };
  // A person is asked however sure it is, so a confidence is not needed.
  if (outcome === NEEDS_PERSON) {
    return { outcome, reason: `"${called}" asks for a person`, details };
  }
  const confidence = number("confidence");
  if (!(confidence >= 0 && confidence <= 1)) {
    throw new Error(`"confidence" gives ${confidence}, not 0 to 1`);
  }
  const model = settings.model && expressions.value("model", reading);
  if (settings.model && (typeof model !== "string" || model === "")) {
    throw new Error('"model" gives no name');
  }
  return {
    outcome,
    confidence,
    scores: Object.fromEntries(
      Object.keys(settings.scores).map((
        score,
      ) => [score, number(`scores.${score}`)]),
    ),
    ...(model ? { model: String(model) } : {}),
    details,
  };
}

/** Answers questions by calling any behavior's method, as its settings say. */
export const model = {
  type: "@swamp/factory/decider-method",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description:
      "After a repin, open accepts only the settings in force; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "Run records say whether the decider answered; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description: "decide works on a remote worker; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.2",
    description: "Only the README changes; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description: "Only the description and the README change",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "Nothing changes here; published again so that the registry lists every argument, and the Start in the README opens its own item",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.6",
    description:
      "Nothing changes here; published again so that the registry shows optional arguments as optional",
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
    decide: {
      description:
        "Answer a question about a subject and record it on the item's decision ledger",
      arguments: DecideArguments,
      execute: (args: DecideArguments, context: MethodContext) =>
        runDecide(context as DeciderContext, {
          ...args,
          // Always an agent, so the ledger always asks how sure it is.
          by: { kind: "agent" },
          work: async (facts) => {
            const saved = context as LedgerContext;
            await keepSettings(saved, SettingsSchema, attributionFrom(context));
            const { settings, settingsVersion } = await effectiveSettings(
              saved,
              SettingsSchema,
            );
            return await ask(
              context,
              settings,
              settingsVersion,
              args.question,
              facts,
            );
          },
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
  },
};
