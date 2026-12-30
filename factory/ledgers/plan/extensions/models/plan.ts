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

import {
  basename,
  dirname,
  isAbsolute,
  join,
  normalize,
  relative,
  SEPARATOR,
} from "jsr:@std/path@1.1.4";
import { z } from "npm:zod@4.6.7";
import {
  attributionFrom,
  AttributionSchema,
  type By,
  BySchema,
} from "./_lib/factory/by.ts";
import type {
  CelContext,
  LedgerContext,
  RecordsContext,
} from "./_lib/factory/context.ts";
import { FactoryError, withoutErrorCode } from "./_lib/factory/errors.ts";
import { kept, SubjectStore } from "./_lib/factory/ledger.ts";
import {
  advanceSubject,
  type Judgement,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import { isRepository } from "./_lib/factory/place.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  requireSavableSettings,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseOwnSubject,
  parseSubject,
  type Subject,
} from "./_lib/factory/subject.ts";

const LEDGER = "plan";
/** The one kind of subject it holds. */
const KIND = "plan";

const StepId = z.string().regex(
  /^[a-z][a-z0-9_-]*$/,
  "lowercase letters, digits, underscores and hyphens",
);
/** Text with something in it, the same whatever system it was written on. */
const Text = z.string().transform((text) =>
  text.replaceAll(/\r\n?/g, "\n").trim()
).pipe(z.string().min(1));

const StepSchema = z.object({ id: StepId, text: Text }).strict();
type Step = z.infer<typeof StepSchema>;

/** Whether a path goes through what belongs to swamp or git, at any depth. */
const isInternal = (segments: readonly string[]) =>
  segments.some((segment) => /^\.(swamp|git)$/i.test(segment));

/** A file in the swamp repository, wherever the settings were written. */
const RepositoryFile = z.string().min(1).refine(
  (file) =>
    !/^[/~]|^[a-z]:|[\\\0]/i.test(file) &&
    // Whoever writes a plan writes this file, so it is never one swamp loads.
    /[^/]\.md$/i.test(file) &&
    !file.split("/").includes("..") && normalize(file) !== "." &&
    !isInternal(file.split("/")),
  'a relative path to a .md file inside the swamp repository, with "/" and no "..", ".swamp" or ".git"',
);

const SettingsSchema = z.object({
  /** The steps every plan must have, by id. An empty list is a choice. */
  requiredSteps: z.array(StepId).optional(),
  /** Whether a person must approve the plan. The process enforces it. */
  approval: z.enum(["person", "none"]).default("person"),
  /** Where in the repository to write the plan, for checkers to read. */
  file: RepositoryFile.optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const EntrySchema = AttributionSchema.extend({
  version: z.number().int().min(1),
  body: z.string(),
  steps: z.array(StepSchema),
  settingsVersion: z.number().int(),
  /** Whether its document names its ledger. Those of 2026.12.23.1 do not. */
  marked: z.literal(true).optional(),
  /** When it was first written. Trying again does not move it. */
  at: z.string(),
});
type Entry = z.infer<typeof EntrySchema>;

const MovedSchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
  /** Whether a plan is at the new place. Only the item's current one is. */
  written: z.boolean(),
  /** The old file, when it is still there. The message says why. */
  left: z.string().optional(),
  message: z.string().optional(),
  at: z.string(),
});

const store = new SubjectStore(EntrySchema);

type PlanContext = LedgerContext & RecordsContext & { repoDir?: string };

const compile = (_context: CelContext, settings: Settings) => settings;

/** The same, for whatever goes by the settings, which must say what is needed. */
function compileComplete(_context: CelContext, settings: Settings): Settings {
  if (!settings.requiredSteps) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: requiredSteps must list the steps every plan needs, or be an empty list for none",
    );
  }
  return settings;
}

async function current(context: LedgerContext) {
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { settings: compileComplete(context, settings), settingsVersion };
}

/** The required steps a plan does not have. */
function missingFrom(steps: readonly Step[], settings: Settings): string[] {
  return (settings.requiredSteps ?? []).filter((id) =>
    !steps.some((step) => step.id === id)
  );
}

/**
 * The plan as one document. Two plans never share one: only a step's own lines
 * follow the last heading, and the further lines of its text are indented, so
 * no text can pass for a heading or for another step.
 */
function render(body: string, steps: readonly Step[]): string {
  const lines = steps.map(({ id, text }, i) =>
    `${i + 1}. **${id}**: ${text.replaceAll(/\n(?=[^\n])/g, "\n   ")}\n`
  );
  return `${body}\n\n## Steps\n\n${lines.join("")}`;
}

const NOTICE =
  "# Written by swamp, which refuses this file once anybody changes it.";

/**
 * A plan under front matter that says whose it is, so the ledger knows its own
 * file even when a crash lost the record of it (swamp-club#6339). The checksum
 * is of all that follows: naming the ledger makes nobody's file the ledger's,
 * and a plan somebody changed is no longer it either.
 */
async function mark(ledger: string, plan: string): Promise<string> {
  const checksum = await digestOf(plan);
  return `---\n${NOTICE}\nledger: ${ledger}\nchecksum: ${checksum}\n---\n${plan}`;
}

const MARKED = /^---\n#[^\n]*\nledger: ([^\n]+)\nchecksum: [^\n]+\n---\n/;

/** Which ledger a file says it is of, and whether it is as it was written. */
async function markOn(
  bytes: Uint8Array<ArrayBuffer>,
): Promise<{ ledger: string; intact: boolean } | undefined> {
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
      .decode(bytes);
  } catch {
    return undefined;
  }
  const [head, ledger] = MARKED.exec(text) ?? [];
  if (head === undefined) return undefined;
  const intact = text === await mark(ledger, text.slice(head.length));
  return { ledger, intact };
}

/** The document of a plan the ledger holds, in the form it was saved in. */
const documentOf = (
  context: LedgerContext,
  { body, steps, marked }: Pick<Entry, "body" | "steps" | "marked">,
): Promise<string> => {
  const plan = render(body, steps);
  return marked
    ? mark(context.definition.name, `\n${plan}`)
    : Promise.resolve(plan);
};

async function digestOf(document: string | BufferSource): Promise<string> {
  const bytes = typeof document === "string"
    ? new TextEncoder().encode(document)
    : document;
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return `sha256:${
    [...hash].map((b) => b.toString(16).padStart(2, "0")).join("")
  }`;
}

/**
 * Refuses a file where there is no repository to keep it in. A remote worker
 * has an empty folder in its place, which is gone after the step.
 */
async function requireRepository(
  { repoDir }: PlanContext,
  file: string | undefined,
): Promise<void> {
  if (!file || !repoDir || await isRepository(repoDir)) return;
  throw new FactoryError(
    "settings_invalid",
    `The plan's file "${file}" is in the swamp repository, which is not here, as on a remote worker. Run this where the repository is`,
  );
}

/**
 * Where the plan goes. The folder is resolved, so a link among its parents that
 * leads out of the repository is refused, and one planted later is not used.
 */
async function pathOf(context: PlanContext, file: string): Promise<string> {
  if (!context.repoDir) {
    throw new FactoryError(
      "settings_invalid",
      `"${file}" starts at the swamp repository, and it is not known here where that is`,
    );
  }
  const root = await Deno.realPath(context.repoDir);
  const path = join(root, normalize(file));
  const folder = await Deno.realPath(dirname(path));
  const inside = relative(root, folder);
  const segments = inside.split(SEPARATOR);
  if (isAbsolute(inside) || segments.includes("..") || isInternal(segments)) {
    throw new FactoryError(
      "settings_invalid",
      `"${file}" is refused: a link leads out of the swamp repository, or into .swamp or .git`,
    );
  }
  return join(folder, basename(path));
}

/** The same for settings about to be saved. Its folder may still be missing. */
const placeOf = (context: PlanContext, file: string) =>
  pathOf(context, file).catch(ifMissing);

function ifMissing(error: unknown): undefined {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
}

/**
 * The settings, for a method that writes the file. Those a ledger is first used
 * with are good enough for its own data. A file is an effect on the server, so
 * where it goes is never up to whoever runs `write` first.
 */
async function currentWithFile(context: LedgerContext) {
  const found = await current(context);
  if (found.settings.file && !await context.readResource(SETTINGS_NAME)) {
    throw new FactoryError(
      "settings_invalid",
      `Open the ledger first: only the settings "open" saved may say where a file is written`,
    );
  }
  return found;
}

/** The digests of every plan this ledger holds. */
async function ownDigests(context: LedgerContext): Promise<Set<string>> {
  const all = await store.all(context);
  return new Set(all.map(({ subject }) => parseSubject(subject).digest));
}

const foreign = (
  file: string,
  what = "holds a file this ledger didn't write",
) =>
  new FactoryError(
    "settings_invalid",
    `"${file}" ${what}; move it or choose another path`,
  );

/**
 * The digest of what is at a path, which must be nothing or a plan of this
 * ledger: one it holds, or one with its mark that nobody changed. Anything else
 * is somebody's, also a link, and the ledger never replaces or removes it.
 */
async function claim(
  context: PlanContext,
  file: string,
  path: string,
  written?: string,
): Promise<string | undefined> {
  const found = await Deno.lstat(path).catch(ifMissing);
  if (!found) return undefined;
  if (!found.isFile) throw foreign(file);
  const bytes = await Deno.readFile(path);
  const digest = await digestOf(bytes);
  if (digest === written || (await ownDigests(context)).has(digest)) {
    return digest;
  }
  const marked = await markOn(bytes);
  if (!marked) throw foreign(file);
  if (marked.ledger !== context.definition.name) {
    throw foreign(file, `holds a plan of "${marked.ledger}"`);
  }
  if (!marked.intact) {
    throw foreign(file, "holds a plan of this ledger that somebody changed");
  }
  return digest;
}

const UUID = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}";

/** What the names of this ledger's unfinished files start with. */
const unfinished = (context: LedgerContext) =>
  `.${encodeURIComponent(context.definition.name)}.`;

/**
 * Removes what a killed write left beside the file. Swamp runs one method of a
 * ledger at a time, so none is in use. It must not stop the method.
 */
async function sweep(context: PlanContext, path: string): Promise<void> {
  const folder = dirname(path);
  const ours = unfinished(context);
  // As 2026.12.23.1 named them, which said nothing of whose they are.
  const older = `${basename(path)}.`;
  const rest = (name: string, start: string, end = "") =>
    name.startsWith(start) &&
    new RegExp(`^${UUID}${end}$`).test(name.slice(start.length));
  const own = await ownDigests(context);
  const found: string[] = [];
  try {
    for await (const { name, isFile } of Deno.readDir(folder)) {
      if (isFile && (rest(name, ours, "\\.tmp") || rest(name, older))) {
        found.push(name);
      }
    }
  } catch {
    // The folder may be missing or closed to us; writing says so if it matters.
  }
  for (const name of found) {
    const left = join(folder, name);
    try {
      if (
        name.startsWith(ours) ||
        own.has(await digestOf(await Deno.readFile(left)))
      ) await Deno.remove(left);
    } catch {
      // One that cannot be removed keeps none of the others.
    }
  }
}

/**
 * Whether the plan the ledger holds as current is at a path, which must be that
 * or nothing. No crash leaves another there while this one is current, so a
 * mark alone does not count: whoever edits a plan can make the mark fit again.
 */
async function isThere(
  context: PlanContext,
  file: string,
  path: string,
  current: string,
): Promise<boolean> {
  const digest = await claim(context, file, path, current);
  if (digest === undefined || digest === current) return digest !== undefined;
  throw foreign(file, "holds another plan than the ledger's current one");
}

/** Removes a plan of this ledger, asked again at the last moment. */
async function takeAway(context: PlanContext, file: string, path: string) {
  if (await claim(context, file, path) !== undefined) {
    await Deno.remove(path).catch(ifMissing);
  }
}

/** Runs what may fail on the disk, and says which file it was about. */
async function onDisk<T>(file: string, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof FactoryError) throw error;
    throw new Error(
      `The plan could not be written to "${file}": ${(error as Error).message}`,
    );
  }
}

/**
 * Takes the last plan away and has this one ready to `place` where checkers
 * read it. Whoever calls it makes the plan current and saves it in between, so
 * the file is the current plan or it is not there, wherever this stops, and is
 * never one the ledger does not know. A checker that misses its file errors,
 * while one that read another plan could pass the wrong one.
 */
async function prepareFile(
  context: PlanContext,
  file: string | undefined,
  document: string,
): Promise<{ place(): Promise<void>; discard(): Promise<void> }> {
  const nothing = () => Promise.resolve();
  if (file === undefined) return { place: nothing, discard: nothing };
  return await onDisk(file, async () => {
    const path = await pathOf(context, file);
    await sweep(context, path);
    const digest = await digestOf(document);
    if (await claim(context, file, path, digest) === digest) {
      return { place: nothing, discard: nothing };
    }
    // Hidden, so nobody who looks for *.md takes it for a plan.
    const temporary = join(
      dirname(path),
      `${unfinished(context)}${crypto.randomUUID()}.tmp`,
    );
    const discard = () => Deno.remove(temporary).catch(() => {});
    try {
      // Written first, so a folder that takes no file changes nothing.
      await Deno.writeTextFile(temporary, document, { createNew: true });
      await takeAway(context, file, path);
    } catch (error) {
      await discard();
      throw error;
    }
    const place = () =>
      onDisk(file, async () => {
        // Both may have changed while the item was called.
        if (await pathOf(context, file) !== path) {
          throw new Error("its folder moved while it was being written");
        }
        if (await Deno.lstat(path).catch(ifMissing)) throw foreign(file);
        await Deno.rename(temporary, path);
      });
    return { place, discard };
  });
}

/** Writes a plan the ledger already holds to the file. */
async function putFile(
  context: PlanContext,
  file: string | undefined,
  entry: Entry,
): Promise<void> {
  const document = await documentOf(context, entry);
  const ready = await prepareFile(context, file, document);
  try {
    await ready.place();
  } finally {
    await ready.discard();
  }
}

/** What a plan comes to, for a gate to read. */
function judge(settings: Settings, entry: Entry): Judgement {
  return {
    summary: {
      version: entry.version,
      steps: entry.steps.length,
      // Empty when it was written, and not after a repin that requires more.
      missing: missingFrom(entry.steps, settings),
      needsApproval: settings.approval !== "none",
    },
    judgedAt: entry.at,
  };
}

/** The subject of the last plan written. */
function lastOf(all: readonly { subject: string }[]): Subject | undefined {
  return all.map(({ subject }) => parseSubject(subject))
    .toSorted((a, b) => a.round - b.round).at(-1);
}

/** The plan a subject names. */
async function planOf(
  context: LedgerContext,
  subject: Subject,
): Promise<Entry> {
  const [entry] = await store.entries(context, subject);
  if (entry) return entry;
  throw new FactoryError(
    "data_invalid",
    `This ledger has no plan "${formatSubject(subject)}". Write it`,
  );
}

/** The item this ledger belongs to, by the ledger's own name. */
function itemOf(context: LedgerContext): string {
  const { name } = context.definition;
  const item = name.slice(0, -`-${LEDGER}`.length);
  if (item && name === ledgerInstanceName(item, LEDGER)) return item;
  throw new FactoryError(
    "subject_other_item",
    `A plan ledger is named after its item, "<item>-${LEDGER}", not "${name}"`,
  );
}

const own = (text: string, context: LedgerContext) =>
  parseOwnSubject(text, context.definition.name, LEDGER);

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** How the work will be done. It makes each version it writes the current one. */
export const model = {
  type: "@swamp/factory/plan",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.23.2",
    description:
      "A plan's document names its ledger; plans already written keep their form, and settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description:
      "write works on a remote worker. With a file in the settings, write, export and repin are refused there before anything changes; settings stay as they are",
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
      "Nothing changes here; published again so that the registry shows the type of more arguments",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.1",
    description:
      "Only the README changes: a checker-lens gets the plan with documents: [plan]",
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
    ...store.resources,
    settings: kept("The settings in force", PinnedSettingsSchema),
    moved: kept("What the last repin did with the file", MovedSchema),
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
      description: "Give the ledger its settings, before any plan is written",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: PlanContext,
      ) => {
        const { file } = parseSettings(SettingsSchema, args.settings);
        // Once it has settings, nothing is saved below.
        if (!await context.readResource(SETTINGS_NAME)) {
          await requireSavableSettings(
            context,
            SettingsSchema,
            args.settings,
            attributionFrom(context),
          );
        }
        const path = file ? await placeOf(context, file) : undefined;
        const isNew = !await context.readResource(SETTINGS_NAME);
        if (file && path && isNew) await claim(context, file, path);
        const empty = await store.isEmpty(context);
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          !empty,
        );
        if (file && path) {
          // With no plan yet, one of its own is what a crash left there.
          if (isNew && empty) await takeAway(context, file, path);
          await sweep(context, path);
        }
        return done();
      }),
    },
    write: {
      description:
        "Write the plan and make it the current one. The same plan again changes nothing",
      arguments: z.object({
        body: Text.describe("What will be done and why, in Markdown"),
        steps: z.array(StepSchema).min(1).refine(
          (steps) => new Set(steps.map(({ id }) => id)).size === steps.length,
          "two steps have the same id",
        ).describe("The steps in order, each with an id such as rollback"),
        by: BySchema.optional(),
      }),
      execute: reportsKept(async (
        { body, steps, by }: { body: string; steps: Step[]; by?: By },
        context: PlanContext,
      ) => {
        const item = itemOf(context);
        const { settings, settingsVersion } = await currentWithFile(context);
        const missing = missingFrom(steps, settings);
        if (missing.length > 0) {
          throw new FactoryError(
            "data_invalid",
            `The plan is refused: it has no step ${
              missing.map((id) => `"${id}"`).join(", ")
            }, which requiredSteps asks for`,
          );
        }
        const attribution = attributionFrom(context, by);
        const all = await store.all(context);
        const last = lastOf(all);
        const [previous] = last ? await store.entries(context, last) : [];
        // The same plan again keeps its form, and so its digest and reviews.
        const marked = previous && !previous.marked &&
            render(previous.body, previous.steps) === render(body, steps)
          ? undefined
          : true;
        const document = await documentOf(context, { body, steps, marked });
        const digest = await digestOf(document);
        await requireRepository(context, settings.file);
        const ready = await prepareFile(context, settings.file, document);
        try {
          const subject = await advanceSubject(context, item, KIND, digest);
          const [before] = await store.entries(context, subject);
          const versions = all.flatMap((j) => j.entries.map((e) => e.version));
          // The same plan keeps its author and date. Its file and note are still
          // seen to, since a write that was cut off is finished by another.
          const entry: Entry = before ?? {
            ...attribution,
            version: Math.max(0, ...versions) + 1,
            body,
            steps,
            settingsVersion,
            ...(marked ? { marked } : {}),
            at: new Date().toISOString(),
          };
          await saveAndNote(context, LEDGER, subject, async () => {
            await keepSettings(
              context,
              SettingsSchema,
              attributionFrom(context),
            );
            if (!before) await store.save(context, subject, [entry]);
            await ready.place();
            return judge(settings, entry);
          });
        } finally {
          await ready.discard();
        }
        return done();
      }),
    },
    export: {
      description:
        "Write the current plan to the settings' file again, as for a new working directory",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: PlanContext) => {
        const { settings } = await currentWithFile(context);
        if (!settings.file) {
          throw new FactoryError(
            "settings_invalid",
            "The settings name no file to write the plan to",
          );
        }
        await requireRepository(context, settings.file);
        const last = lastOf(await store.all(context));
        if (!last) {
          throw new FactoryError("data_invalid", "No plan has been written");
        }
        const entry = await planOf(context, last);
        // Before the note, so somebody else's file shuts no gate.
        const place = await placeOf(context, settings.file);
        if (place) await isThere(context, settings.file, place, last.digest);
        // The item refuses the note when this plan is not the current one.
        await saveAndNote(context, LEDGER, last, async () => {
          await putFile(context, settings.file, entry);
          return judge(settings, entry);
        });
        return done();
      }),
    },
    summary: {
      description: "Write the plan's note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: LedgerContext) => {
          const subject = own(args.subject, context);
          const { settings } = await current(context);
          const entry = await planOf(context, subject);
          await saveAndNote(
            context,
            LEDGER,
            subject,
            () => Promise.resolve(judge(settings, entry)),
          );
          return done();
        },
      ),
    },
    repin: {
      description:
        "Change the settings, judge the plan by the new ones, and move its file if they name another",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: PlanContext,
      ) => {
        const settings = compileComplete(
          context,
          parseSettings(SettingsSchema, args.settings),
        );
        await requireSavableSettings(
          context,
          SettingsSchema,
          args.settings,
          attributionFrom(context),
        );
        const subjects = (await store.all(context)).map((j) =>
          own(j.subject, context)
        );
        // Settings that cannot be read must not stop the repin that repairs them.
        const last = PinnedSettingsSchema.safeParse(
          await context.readResource(SETTINGS_NAME),
        ).data?.settings.file;
        const { file } = settings;
        const moves = file !== last;
        const lastFile = RepositoryFile.safeParse(last).data;
        await requireRepository(context, file ?? lastFile);
        const place = moves && file ? await placeOf(context, file) : undefined;
        if (moves && file && !place && subjects.length > 0) {
          throw new FactoryError(
            "settings_invalid",
            `"${file}" is refused: its folder does not exist`,
          );
        }
        if (file && place) await claim(context, file, place);
        let left: string | undefined;
        let written = false;
        let failed: string | undefined;
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          // Neither place may keep a plan that a checker could take for the
          // current one. The old one gets no later version, and what is there
          // now may be somebody else's, which stops nothing.
          if (moves && lastFile) {
            try {
              const path = await placeOf(context, lastFile);
              if (path) {
                await sweep(context, path);
                await takeAway(context, lastFile, path);
              }
            } catch (error) {
              left = withoutErrorCode((error as Error).message);
            }
          }
          if (file && place) await takeAway(context, file, place);
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attributionFrom(context),
          );
          // Called for the item's current plan only.
          return async (subject) => {
            const entry = await planOf(context, subject);
            if (moves) {
              await putFile(context, file, entry);
              written = file !== undefined;
            } else if (file) {
              // A repin that stopped halfway left no file, and is run again.
              // What is there now must not stop a change of other settings.
              try {
                const path = await pathOf(context, file);
                if (!await isThere(context, file, path, subject.digest)) {
                  await putFile(context, file, entry);
                  written = true;
                }
                await sweep(context, path);
              } catch (error) {
                failed = withoutErrorCode((error as Error).message);
              }
            }
            return judge(settings, entry);
          };
        });
        if (!moves && !written && !failed) return done();
        const handle = await context.writeResource("moved", "moved-main", {
          from: lastFile,
          to: file,
          written,
          ...(left
            ? {
              left: lastFile,
              message:
                `"${lastFile}" was left as it is, so make sure no checker reads it: ${left}`,
            }
            : {}),
          ...(failed
            ? { message: `The plan was not written to "${file}": ${failed}` }
            : {}),
          at: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      }),
    },
    show: {
      description: "Every version of the plan, with its document",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        const { settings, settingsVersion } = await current(context);
        const all = await store.all(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: itemOf(context),
          settingsVersion,
          subjects: await Promise.all(
            all.map(async ({ subject, entries }) => ({
              subject,
              entries: await Promise.all(
                entries.map(async (entry) => ({
                  ...entry,
                  document: await documentOf(context, entry),
                })),
              ),
              summary: judge(settings, entries[0]).summary,
            })),
          ),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
