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
  DecideArguments,
  type DeciderContext,
  type Decision,
  NEEDS_PERSON,
  runDecide,
  runResource,
} from "../slot_lib/decider.ts";
import { valuesOf } from "../lib/answer.ts";
import { attributionFrom } from "../lib/by.ts";
import type { LedgerContext } from "../lib/context.ts";
import { kept } from "../lib/ledger.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
} from "../lib/settings.ts";
import { parseSubject } from "../lib/subject.ts";
import { keeping } from "./kept.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** One way each for a decider to break `decider@1`. */
export type Flaw =
  | "accepts old settings after a repin"
  | "guesses on error"
  | "keeps no run record"
  | "names no version"
  | "decides when opened"
  | "has no open"
  | "follows the settings of each run"
  | "does not say by which settings"
  | "poses as a rule"
  | "names no model"
  | "hides its confidence"
  | "is always sure"
  | "decides without the item"
  | "drops a refused answer"
  | "hides what it saw"
  | "shows old notes"
  | "accepts any subject"
  | "hides that it did not answer"
  | "drops what it was told"
  | "takes a secret"
  | "needs its answers in full";

export const MODEL = "demo-model-1";

/** Stands in for an AI: it can be unsure, too slow or not there at all. */
const Settings = z.object({
  answer: z.enum(["yes", "no"]),
  confidence: z.number().default(0.95),
  fails: z.enum(["unavailable", "timeout"]).optional(),
});
type Settings = z.infer<typeof Settings>;

async function work(
  { answer, confidence, fails }: Settings,
): Promise<Decision> {
  if (fails === "unavailable") throw new Error("503 from the model");
  if (fails === "timeout") {
    const slow = Promise.withResolvers<never>();
    const timer = setTimeout(() => slow.reject(new Error("timed out")), 5);
    try {
      return await slow.promise;
    } finally {
      clearTimeout(timer);
    }
  }
  return { outcome: answer, confidence, scores: { confidence }, model: MODEL };
}

/** The contract written out by hand, so that one part can be broken. */
async function rough(
  context: DeciderContext,
  { question, subject, inputs = {} }: DecideArguments,
  settings: Settings,
  settingsVersion: number,
  flaw?: Flaw,
): Promise<void> {
  const { id } = parseSubject(subject);
  const call = async (
    definition: string,
    method: string,
    args: Record<string, unknown>,
  ) => {
    const result = await context.runModel!({
      definition,
      method,
      arguments: args,
    });
    if (!result.ok) throw new Error(result.error.message);
    return result.resources;
  };
  const by = {
    kind: flaw === "poses as a rule" ? "rule" : "agent",
    id: context.definition.name,
    ...(flaw === "names no model" ? {} : { model: MODEL }),
  };
  let basis: { note: string }[] = [];
  let decision: Omit<Decision, "model">;
  try {
    if (flaw !== "decides without the item") {
      const [shown] = await call(id, "show", {});
      const attributes = flaw === "needs its answers in full"
        ? shown.attributes
        : await valuesOf(context, id, shown);
      const { notes } = attributes as {
        notes: Record<string, { current: boolean }>;
      };
      basis = Object.entries(notes)
        .filter(([, { current }]) => current || flaw === "shows old notes")
        .map(([note]) => ({ note }));
    }
    const { model: _, ...answer } = await work(settings);
    decision = { answered: true, ...answer };
  } catch (error) {
    decision = flaw === "guesses on error"
      ? { answered: true, outcome: "yes", confidence: 1 }
      : {
        answered: flaw === "hides that it did not answer",
        outcome: NEEDS_PERSON,
        reason: (error as Error).message,
      };
  }
  if (flaw === "hides its confidence") delete decision.confidence;
  if (flaw === "is always sure") decision.confidence = 1;

  const publish = async (said: Omit<Decision, "model">) => {
    const { version } = flaw === "keeps no run record"
      ? { version: 1 }
      : await context.writeResource("run", "run-1", {
        subject,
        evidence: { kind: "decision", name: question },
        ...said,
        inputs: flaw === "drops what it was told" ? {} : inputs,
        by,
        ...(flaw === "hides what it saw" ? {} : { basis }),
        ...(flaw === "does not say by which settings"
          ? {}
          : { details: { settingsVersion } }),
      });
    await call(`${id}-decision`, "record", {
      subject,
      question,
      receipt: {
        behavior: context.definition.name,
        name: "run-1",
        ...(flaw === "names no version" ? {} : { version }),
      },
    });
  };
  try {
    await publish(decision);
  } catch (error) {
    if (flaw === "drops a refused answer") return;
    try {
      await publish({
        answered: false,
        outcome: NEEDS_PERSON,
        reason: (error as Error).message,
      });
    } catch (again) {
      if (flaw !== "accepts any subject") throw again;
    }
  }
}

const compile = () => {};

/** Its `open`, `repin` and pinned settings, as `decider@1` asks. */
const pinning = {
  open: {
    arguments: z.object({}),
    execute: (_args: unknown, context: LedgerContext) =>
      openSettings(
        context,
        Settings,
        compile,
        context.globalArgs,
        attributionFrom(context),
        false,
      ),
  },
  repin: {
    arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
    execute: (
      { settings }: { settings: Record<string, unknown> },
      context: LedgerContext,
    ) =>
      repinSettings(
        context,
        Settings,
        compile,
        settings,
        attributionFrom(context),
      ),
  },
};

/** A decider that does what its settings say, broken in one way if asked. */
export function testDecider(how: "shared" | "by hand" | Flaw): LedgerModel {
  const model: LedgerModel = {
    type: "@demo/decider",
    globalArguments: Settings,
    resources: {
      settings: kept("The settings in force", PinnedSettingsSchema),
      run: {
        ...runResource,
        // By hand, so that a flaw reaches the ledger.
        ...(how === "shared"
          ? {}
          : { schema: z.record(z.string(), z.unknown()) }),
      },
    },
    methods: {
      ...pinning,
      ...(how === "accepts old settings after a repin"
        ? {
          open: {
            arguments: z.object({}),
            execute: async (args: unknown, context: LedgerContext) => {
              const saved = await context.readResource("settings-main");
              if (Number(saved?.settingsVersion) > 1) return;
              await pinning.open.execute(args, context);
            },
          },
        }
        : {}),
      ...(how === "decides when opened"
        ? {
          open: {
            arguments: z.object({}),
            execute: (_args: unknown, context: DeciderContext) =>
              context.writeResource("run", "run-0", {}),
          },
        }
        : {}),
      decide: {
        arguments: how === "takes a secret"
          ? DecideArguments.extend({
            inputs: z.record(z.string(), z.unknown()).optional(),
          })
          : DecideArguments,
        execute: async (args: DecideArguments, context: DeciderContext) => {
          const saved = context as unknown as LedgerContext;
          await keepSettings(saved, Settings, attributionFrom(context));
          const { settings, settingsVersion } = await effectiveSettings(
            saved,
            Settings,
          );
          if (how !== "shared") {
            await rough(
              context,
              args,
              how === "follows the settings of each run"
                ? Settings.parse(context.globalArgs)
                : settings,
              settingsVersion,
              how === "by hand" ? undefined : how,
            );
            return;
          }
          await runDecide(context, {
            ...args,
            by: { kind: "agent" },
            work: async () => ({
              ...await work(settings),
              details: { settingsVersion },
            }),
          });
        },
      },
    },
  };
  if (how === "has no open") delete model.methods.open;
  return keeping(model);
}
