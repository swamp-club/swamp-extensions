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

import { z } from "zod";
import { attributionFrom, AttributionSchema } from "../lib/by.ts";
import type { CelContext, LedgerContext } from "../lib/context.ts";
import { errorCodeOf } from "../lib/errors.ts";
import { saveAndNote, saveAndNoteAll, writeNote } from "../lib/note.ts";
import { RuleSet } from "../lib/rules.ts";
import {
  effectiveSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  settingsCheck,
} from "../lib/settings.ts";
import {
  formatSubject,
  parseOwnSubject,
  parseSubject,
  type Subject,
  subjectKey,
} from "../lib/subject.ts";
import { TeamData, TeamSchemaSchema } from "../lib/team_data.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** A way to break the test ledger, one for each rule of `ledger@1`. */
export type Flaw =
  | "accepts any item"
  | "calls another ledger"
  | "counts stale entries"
  | "has no show"
  | "hides a failed note"
  | "ignores the author"
  | "keeps the note on repin"
  | "keeps the old note while saving"
  | "opens on a throwing rule"
  | "repins one kind only"
  | "skips rules in methods"
  | "writes no note";

const LEDGER = "marks";

const SettingsSchema = z.object({
  blockWhen: z.string().optional(),
  dataSchema: TeamSchemaSchema.optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const EntrySchema = AttributionSchema.extend({
  title: z.string(),
  blocks: z.boolean(),
  data: z.record(z.string(), z.unknown()),
  dataSchemaVersion: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
const JudgedSchema = z.object({
  subject: z.string(),
  entries: z.array(EntrySchema),
});
type Judged = z.infer<typeof JudgedSchema>;

/**
 * A small ledger built only from `lib/`, to test `ledger@1` itself and to
 * show how the parts fit. It is not published.
 */
export function testLedger(flaw?: Flaw): LedgerModel {
  const specs = {
    blockWhen: {
      variables: ["mark", "subject"],
      failsAs: flaw !== "opens on a throwing rule",
    },
  };
  const compile = (context: CelContext, settings: Settings) => ({
    rules: RuleSet.compile(context, specs, { blockWhen: settings.blockWhen }),
    data: TeamData.compile(settings),
  });

  async function open(context: LedgerContext) {
    const effective = await effectiveSettings(context, SettingsSchema);
    const settings = flaw === "skips rules in methods"
      ? { ...effective.settings, blockWhen: undefined }
      : effective.settings;
    return { ...effective, ...compile(context, settings) };
  }

  async function judged(context: LedgerContext): Promise<Judged[]> {
    const index = await context.readResource("subjects-main");
    const all: Judged[] = [];
    for (const key of (index?.keys ?? []) as string[]) {
      all.push(JudgedSchema.parse(await context.readResource(key)));
    }
    return all;
  }

  function summarise(rules: RuleSet, all: Judged[], subject: string) {
    const counted = all.filter((j) =>
      j.subject === subject || flaw === "counts stale entries"
    ).flatMap((j) => j.entries);
    const blocking = counted.filter((mark) =>
      mark.blocks || rules.evaluate("blockWhen", { mark, subject })?.value
    );
    return { blocking: blocking.length, total: counted.length };
  }

  /** Saves, then reports what the subject comes to. */
  async function report(
    context: LedgerContext,
    subject: Subject,
    save: () => Promise<RuleSet>,
  ): Promise<void> {
    const text = formatSubject(subject);
    const saveAndSummarise = async () => {
      const rules = await save();
      return summarise(rules, await judged(context), text);
    };
    if (flaw === "writes no note") {
      await saveAndSummarise();
      return;
    }
    try {
      if (flaw === "keeps the old note while saving") {
        const { rules } = await open(context);
        const old = summarise(rules, await judged(context), text);
        await writeNote(context, LEDGER, subject, old);
        const summary = await saveAndSummarise();
        await writeNote(context, LEDGER, subject, summary);
      } else {
        await saveAndNote(context, LEDGER, subject, saveAndSummarise);
      }
    } catch (error) {
      const code = errorCodeOf((error as Error).message);
      if (flaw !== "hides a failed note" || code === "subject_not_current") {
        throw error;
      }
    }
  }

  function own(text: string, context: LedgerContext): Subject {
    if (flaw === "accepts any item") return parseSubject(text);
    return parseOwnSubject(text, context.definition.name, LEDGER);
  }

  const methods: LedgerModel["methods"] = {
    record: {
      arguments: z.object({
        subject: z.string(),
        title: z.string(),
        blocks: z.boolean(),
        data: z.record(z.string(), z.unknown()).optional(),
      }),
      execute: async (
        args: {
          subject: string;
          title: string;
          blocks: boolean;
          data?: Record<string, unknown>;
        },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        const { rules, data, settingsVersion } = await open(context);
        const dataSchemaVersion = data.validate(args.data);
        const key = `judged-${await subjectKey(subject)}`;
        const index = await context.readResource("subjects-main");
        const keys = (index?.keys ?? []) as string[];
        const before = await context.readResource(key);
        const { subject: _, ...mark } = args;
        const attribution = flaw === "ignores the author"
          ? { by: { kind: "person", id: "someone" }, verified: true }
          : attributionFrom(context);
        const save = async () => {
          await context.writeResource("judged", key, {
            subject: args.subject,
            entries: [...((before?.entries ?? []) as unknown[]), {
              ...mark,
              ...attribution,
              data: args.data ?? {},
              ...(dataSchemaVersion ? { dataSchemaVersion } : {}),
              settingsVersion,
              at: new Date().toISOString(),
            }],
          });
          if (!keys.includes(key)) {
            await context.writeResource("subjects", "subjects-main", {
              keys: [...keys, key],
            });
          }
          return rules;
        };
        if (flaw === "calls another ledger") {
          await context.runModel?.({ definition: "wi-1-plan", method: "show" });
        }
        await report(context, subject, save);
      },
    },
    summary: {
      arguments: z.object({ subject: z.string() }),
      execute: async (args: { subject: string }, context: LedgerContext) => {
        const subject = own(args.subject, context);
        const { rules } = await open(context);
        await report(context, subject, () => Promise.resolve(rules));
      },
    },
    repin: {
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const settings = parseSettings(SettingsSchema, args.settings);
        const { rules } = compile(context, settings);
        const all = await judged(context);
        let subjects = all.map((j) => own(j.subject, context));
        if (flaw === "keeps the note on repin") subjects = [];
        if (flaw === "repins one kind only") subjects = subjects.slice(-1);
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          await repinSettings(
            context,
            SettingsSchema,
            compile,
            args.settings,
            attributionFrom(context),
          );
          return (subject) =>
            Promise.resolve(summarise(rules, all, formatSubject(subject)));
        });
      },
    },
    show: {
      kind: "read",
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const { rules, settingsVersion } = await open(context);
        const all = await judged(context);
        await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion,
          subjects: all.map((j) => ({
            ...j,
            summary: summarise(rules, all, j.subject),
          })),
        });
      },
    },
  };
  if (flaw === "has no show") delete methods.show;

  return {
    type: "@test/factory/marks",
    globalArguments: SettingsSchema,
    resources: {
      judged: { schema: JudgedSchema },
      subjects: { schema: z.object({ keys: z.array(z.string()) }) },
      settings: { schema: PinnedSettingsSchema },
      view: { schema: z.record(z.string(), z.unknown()) },
    },
    checks: { settings: settingsCheck(SettingsSchema, compile) },
    methods,
  };
}
