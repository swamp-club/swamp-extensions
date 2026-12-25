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
import { errorCodeOf, FactoryError } from "../lib/errors.ts";
import {
  type Judgement,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
  writeNote,
} from "../lib/note.ts";
import { RuleSet } from "../lib/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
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
import { keeping } from "./kept.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** A way to break the test ledger, one for each rule of `ledger@1`. */
export type Flaw =
  | "accepts old settings after a repin"
  | "accepts any item"
  | "accepts incomplete settings"
  | "calls another ledger"
  | "counts stale entries"
  | "dates a note by its newest entry"
  | "drops a judged kind on repin"
  | "drops a judged kind too late"
  | "follows another run's settings"
  | "has no open"
  | "has no show"
  | "hides a failed note"
  | "ignores the author"
  | "judges again on dispose"
  | "judges again on summary"
  | "keeps the note on repin"
  | "keeps the old note while saving"
  | "open undoes a repin"
  | "opens on a throwing rule"
  | "opens over other settings"
  | "refuses open after a repin"
  | "repins one kind only"
  | "skips rules in methods"
  | "writes no note";

const LEDGER = "marks";

const SettingsSchema = z.object({
  blockWhen: z.string().optional(),
  allowWhen: z.string().optional(),
  /** Titles there must be a mark for; the ledger must be told, even if none. */
  required: z.array(z.string()).optional(),
  /** The kinds of subject it judges; all of them when left out. */
  kinds: z.array(z.string()).optional(),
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
    allowWhen: {
      variables: ["mark", "subject"],
      failsAs: flaw === "opens on a throwing rule",
    },
  };
  const compile = (context: CelContext, settings: Settings) => ({
    rules: RuleSet.compile(context, specs, {
      blockWhen: settings.blockWhen,
      allowWhen: settings.allowWhen,
    }),
    data: TeamData.compile(settings),
  });

  /** What `open`, `repin` and `record` also ask of settings. */
  function requireComplete(settings: Settings): void {
    if (settings.required || flaw === "accepts incomplete settings") return;
    throw new FactoryError("settings_invalid", "Settings need required");
  }
  const compileComplete = (context: CelContext, settings: Settings) => {
    requireComplete(settings);
    return compile(context, settings);
  };

  async function open(context: LedgerContext) {
    const effective = await effectiveSettings(context, SettingsSchema);
    const settings = flaw === "skips rules in methods"
      ? {
        ...effective.settings,
        blockWhen: undefined,
        allowWhen: undefined,
      }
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

  /** What the marks about a subject come to. A title's latest mark counts. */
  function judge(
    { rules, settings }: { rules: RuleSet; settings: Settings },
    all: Judged[],
    subject: string,
  ): Judgement {
    const latest = new Map<string, Judged["entries"][number]>();
    for (const { subject: of, entries } of all) {
      if (of !== subject && flaw !== "counts stale entries") continue;
      for (const mark of entries) latest.set(mark.title, mark);
    }
    const marks = [...latest.values()];
    const blocking = marks.filter((mark) =>
      mark.blocks || rules.evaluate("blockWhen", { mark, subject })?.value ||
      rules.evaluate("allowWhen", { mark, subject })?.value === false
    );
    const required = settings.required ?? [];
    const missing = required.filter((title) => !latest.has(title));
    const counted = required.length > 0
      ? required.map((title) => latest.get(title))
      : marks;
    const times = counted.map((mark) => mark?.at);
    return {
      summary: { blocking: blocking.length, total: marks.length, missing },
      judgedAt: flaw === "dates a note by its newest entry"
        ? times.toSorted().at(-1) ?? null
        : oldestOf(times),
    };
  }

  /** Saves, then reports what the subject comes to. */
  async function report(
    context: LedgerContext,
    subject: Subject,
    save: () => Promise<void> = () => Promise.resolve(),
  ): Promise<void> {
    const text = formatSubject(subject);
    const opened = await open(context);
    const saveAndJudge = async () => {
      if (flaw !== "follows another run's settings") {
        await keepSettings(context, SettingsSchema, attributionFrom(context));
      }
      await save();
      return judge(opened, await judged(context), text);
    };
    if (flaw === "writes no note") {
      await saveAndJudge();
      return;
    }
    try {
      if (flaw === "keeps the old note while saving") {
        const old = judge(opened, await judged(context), text);
        await writeNote(context, LEDGER, subject, old);
        await writeNote(context, LEDGER, subject, await saveAndJudge());
      } else {
        await saveAndNote(context, LEDGER, subject, saveAndJudge);
      }
    } catch (error) {
      const code = errorCodeOf((error as Error).message);
      if (flaw !== "hides a failed note" || code === "subject_not_current") {
        throw error;
      }
    }
  }

  /** Changes the marks about a subject without judging it again. */
  async function touch(
    context: LedgerContext,
    subject: Subject,
    change: (mark: Judged["entries"][number]) => Partial<typeof mark>,
  ): Promise<void> {
    const key = `judged-${await subjectKey(subject)}`;
    const stored = await context.readResource(key);
    if (!stored) return;
    const before = JudgedSchema.parse(stored);
    await context.writeResource("judged", key, {
      ...before,
      entries: before.entries.map((mark) => ({ ...mark, ...change(mark) })),
    });
  }

  function own(text: string, context: LedgerContext): Subject {
    if (flaw === "accepts any item") return parseSubject(text);
    return parseOwnSubject(text, context.definition.name, LEDGER);
  }

  const methods: LedgerModel["methods"] = {
    open: {
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const attribution = attributionFrom(context);
        if (flaw === "opens over other settings") {
          compileComplete(
            context,
            parseSettings(SettingsSchema, args.settings),
          );
          await context.writeResource("settings", "settings-main", {
            ...attribution,
            settingsVersion: 1,
            settings: args.settings,
            at: new Date().toISOString(),
          });
          return;
        }
        const stored = await context.readResource("settings-main");
        if (Number(stored?.settingsVersion) > 1) {
          if (flaw === "accepts old settings after a repin") return;
          if (flaw === "refuses open after a repin") {
            throw new FactoryError("already_open", "Repinned");
          }
          if (flaw === "open undoes a repin") {
            await context.writeResource("settings", "settings-main", {
              ...stored,
              settings: args.settings,
            });
            return;
          }
        }
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attribution,
          await context.readResource("subjects-main") !== null,
        );
      },
    },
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
        const { data, settings, settingsVersion } = await open(context);
        requireComplete(settings);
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
        await report(context, subject, async () => {
          if (flaw !== "judges again on summary") return;
          await touch(
            context,
            subject,
            () => ({ at: new Date().toISOString() }),
          );
        });
      },
    },
    dispose: {
      arguments: z.object({ subject: z.string(), title: z.string() }),
      execute: async (
        args: { subject: string; title: string },
        context: LedgerContext,
      ) => {
        const subject = own(args.subject, context);
        await report(
          context,
          subject,
          () =>
            touch(context, subject, (mark) => ({
              ...(mark.title === args.title ? { blocks: false } : {}),
              ...(flaw === "judges again on dispose"
                ? { at: new Date().toISOString() }
                : {}),
            })),
        );
      },
    },
    repin: {
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const settings = parseSettings(SettingsSchema, args.settings);
        const { rules } = compileComplete(context, settings);
        const all = await judged(context);
        let subjects = all.map((j) => own(j.subject, context));
        const requireKinds = () => {
          const dropped = subjects.find(({ kind }) =>
            settings.kinds && !settings.kinds.includes(kind)
          );
          if (!dropped || flaw === "drops a judged kind on repin") return;
          throw new FactoryError(
            "settings_invalid",
            `Settings leave out ${dropped.kind}`,
          );
        };
        if (flaw !== "drops a judged kind too late") requireKinds();
        if (flaw === "keeps the note on repin") subjects = [];
        if (flaw === "repins one kind only") subjects = subjects.slice(-1);
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          requireKinds();
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attributionFrom(context),
          );
          return (subject) =>
            Promise.resolve(
              judge({ rules, settings }, all, formatSubject(subject)),
            );
        });
      },
    },
    show: {
      kind: "read",
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const opened = await open(context);
        const all = await judged(context);
        await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion: opened.settingsVersion,
          subjects: all.map((j) => ({
            ...j,
            summary: judge(opened, all, j.subject).summary,
          })),
        });
      },
    },
  };
  if (flaw === "has no open") delete methods.open;
  if (flaw === "has no show") delete methods.show;

  return keeping({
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
  });
}
