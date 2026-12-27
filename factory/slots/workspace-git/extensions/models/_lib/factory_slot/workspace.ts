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
import { attributionFrom, AttributionSchema } from "../factory/by.ts";
import { valuesNamed } from "../factory/answer.ts";
import type {
  CelContext,
  LedgerContext,
  RecordsContext,
  ResourceHandle,
} from "../factory/context.ts";
import { FactoryError } from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import { NoteSchema } from "../factory/note.ts";
import { RuleSet } from "../factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  settingsCheck,
} from "../factory/settings.ts";
import {
  formatSubject,
  ledgerInstanceName,
  parseSubject,
  type Subject,
  subjectKey,
} from "../factory/subject.ts";
import { requireOwnFolder } from "./git_view.ts";

const PLAN = "plan";
const COMMIT = "commit";
/** The evidence that a commit is on its branch at the remote. */
export const DELIVERED = "delivered";
/**
 * The files of the last save and of the next one. A save writes the one that
 * the record of the last does not name, and only then its own record. So no
 * save can cost the file in use: not one that is killed, refused or repeated,
 * and not many of them.
 */
const BUNDLES = ["bundle-a", "bundle-b"] as const;
/** The most one save may put into swamp, unless a filler takes less. */
export const MOST_BYTES = 100 * 1024 * 1024;
/** How many versions of each. Another clone can be a save or two behind. */
const FILES_KEPT = 3;

/** Settings every filler has. */
export const WorkspaceSettings = {
  lease: z.string().regex(
    /^lease-[a-z0-9][a-z0-9-]*$/,
    "the name of a lease ledger, such as lease-acme-42",
  ).describe("The lease that names the workspace's folder"),
  remote: z.string().min(1).describe("Where the repository is"),
  base: z.string().min(1).describe("The branch that the work starts from"),
  branch: z.string().min(1).optional().describe(
    "The item's own branch, named as the item without it",
  ),
  pushWhen: z.string().min(1).describe(
    "CEL over subject, item and notes: whether the commit may leave for the remote",
  ),
};

interface CommonSettings {
  readonly lease: string;
  readonly remote: string;
  readonly base: string;
  readonly branch?: string;
  readonly pushWhen: string;
}

/** What the item's work started from. It never changes. */
const OriginSchema = z.object({
  remote: z.string(),
  base: z.string(),
  branch: z.string(),
  /** Where the base was when the first workspace was made. */
  commit: z.string(),
  at: z.string(),
});
type Origin = z.infer<typeof OriginSchema>;

/**
 * What a workspace says about itself. Swamp may have lost what a killed run
 * saved, so this is enough to know the workspace again.
 */
const MarkSchema = z.object({
  id: z.string(),
  /** The behavior that made it. */
  by: z.string(),
  /** The one before it, as swamp had it then. */
  after: z.string().optional(),
  origin: OriginSchema,
});
type Mark = z.infer<typeof MarkSchema>;

const PlaceSchema = z.object({
  id: z.string(),
  /** The name of the machine it is on, for a person to find it. */
  host: z.string(),
  path: z.string(),
  /** `making` and `removing` mean that a run was cut off there. */
  state: z.enum(["making", "ready", "removing", "removed", "abandoned"]),
  /** The last that prepared it, and in which turn of the lease. */
  subject: z.string(),
  turn: z.number().int(),
  at: z.string(),
  /** Who gave it up, although something unsaved may have been in it. */
  abandoned: AttributionSchema.extend({ at: z.string() }).optional(),
});
type Place = z.infer<typeof PlaceSchema>;

/** Every version of the work, by the name the workspace has for it. */
const RefsSchema = z.record(z.string(), z.string());

export const SaveSchema = z.object({
  /** The workspace it came from, and the turn of the lease. */
  place: z.string(),
  turn: z.number().int(),
  subject: z.string(),
  base: z.string(),
  branch: z.string(),
  commit: z.string(),
  refs: RefsSchema,
  /** Whether nothing was left there that is in no commit. */
  clean: z.boolean(),
  /** Absent when the remote has all of it already. */
  file: z.object({
    name: z.enum(BUNDLES),
    version: z.number().int(),
    bytes: z.number().int(),
    sha256: z.string(),
  }).optional(),
  /** False when there was nothing that the save before did not have. */
  changed: z.boolean(),
  at: z.string(),
});
export type Save = z.infer<typeof SaveSchema>;

/** The record of a push. The evidence ledger reads it. */
const RunSchema = z.object({
  subject: z.string(),
  evidence: z.object({ kind: z.literal(DELIVERED) }),
  remote: z.string(),
  branch: z.string(),
  commit: z.string(),
  base: z.string(),
  at: z.string(),
  details: z.object({ settingsVersion: z.number().int() }),
});

/** What every filler saves. */
export const workspaceResources = {
  origin: kept("What the item's work started from", OriginSchema),
  place: kept("The last workspace, and where it is", PlaceSchema),
  save: kept("What was saved of the workspace, and when", SaveSchema),
  run: kept("A commit that was pushed", RunSchema),
  settings: kept("The settings in force", PinnedSettingsSchema),
};

export const workspaceFiles = {
  bundle: {
    description: "The work that the remote does not have yet",
    contentType: "application/octet-stream",
    lifetime: "infinite" as const,
    garbageCollection: FILES_KEPT,
  },
};

export interface WorkspaceContext
  extends LedgerContext, Omit<RecordsContext, "dataRepository"> {
  repoDir?: string;
  signal?: AbortSignal;
  readonly modelType: unknown;
  readonly modelId: string;
  createFileWriter(spec: string, name: string): {
    writeAll(content: Uint8Array): Promise<ResourceHandle>;
  };
  readonly dataRepository: {
    readonly namespace: string;
    getContent(
      type: unknown,
      id: string,
      name: string,
      version?: number,
    ): Promise<Uint8Array | null>;
  };
}

/** A workspace as it is found. */
export interface Found {
  /** What `make` was given, if a filler of this slot made it. */
  readonly mark?: string;
  readonly remote?: string;
  /** The branch it is on, if it is on one. */
  readonly branch?: string;
  /** The version it is at. */
  readonly commit?: string;
  /** The item's branch, and whatever a worker keeps under `refs/factory/`. */
  readonly refs: Readonly<Record<string, string>>;
  /** Whether nothing is there that is in no commit. */
  readonly clean: boolean;
}

/** What a workspace is made from, when it was saved before. */
export interface Saved {
  readonly commit: string;
  readonly refs: Readonly<Record<string, string>>;
  /** What `pack` wrote, unless there was nothing to pack. */
  readonly file?: string;
}

export interface Making<S> {
  readonly settings: S;
  /** The absolute path of an empty folder. */
  readonly path: string;
  readonly branch: string;
  /** The version of the base to start from. */
  readonly commit: string;
  readonly mark: string;
  readonly from?: Saved;
  readonly signal?: AbortSignal;
}

export interface Pushing<S> {
  readonly settings: S;
  readonly branch: string;
  readonly commit: string;
  readonly base: string;
  readonly from: Saved;
  /** It was there before, so a branch that is gone was removed by somebody. */
  readonly wasPushed: boolean;
  readonly signal?: AbortSignal;
}

/** What a filler of the slot brings. */
export interface Filler<S extends CommonSettings> {
  readonly schema: z.ZodType<S>;
  /** Less than `MOST_BYTES`, for a filler that takes less. */
  readonly mostBytes?: number;
  /** Throws when settings cannot be used, beyond what the schema says. */
  check?(settings: S): void;
  /** The version the base is at now. */
  tip(settings: S, signal?: AbortSignal): Promise<string>;
  /** Makes a workspace in an empty folder. Keeps the folder when it fails. */
  make(making: Making<S>): Promise<void>;
  /** Undefined when nothing is there. Changes nothing. */
  look(path: string, branch: string): Promise<Found | undefined>;
  /**
   * Writes all of `refs`, without what the base has, to a file. False when the
   * base has everything, and there is no file.
   */
  pack(
    path: string,
    refs: Readonly<Record<string, string>>,
    base: string,
    file: string,
  ): Promise<boolean>;
  /**
   * Names what is in a workspace and neither in a save nor in `base`, which the
   * work started from. Empty when nothing is.
   */
  unsaved(
    path: string,
    base: string | undefined,
    save: Omit<Saved, "file"> | undefined,
  ): Promise<string[]>;
  /**
   * Puts the commit on the branch at the remote, and reads the branch back. It
   * succeeds when it is there already. Throws when somebody else's work is on
   * the branch: nothing at the remote may ever be lost.
   */
  push(pushing: Pushing<S>): Promise<void>;
}

async function call(
  context: WorkspaceContext,
  definition: string,
  method: string,
  args: Record<string, unknown> = {},
): Promise<ResourceHandle[]> {
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      "This must run where it can call the item and its ledgers",
    );
  }
  const result = await context.runModel({
    definition,
    method,
    arguments: args,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.resources;
}

/** One of the records a call wrote. */
async function answer<T>(
  schema: z.ZodType<T>,
  name: string,
  ...asked: Parameters<typeof call>
): Promise<T> {
  const [context, behavior] = asked;
  const parsed = schema.safeParse(
    await valuesNamed(context, behavior, await call(...asked), name),
  );
  if (parsed.success) return parsed.data;
  throw new FactoryError(
    "item_call_failed",
    `"${asked[1]}" gave no usable answer to ${asked[2]}`,
  );
}

async function stored<T>(
  schema: z.ZodType<T>,
  context: WorkspaceContext,
  name: string,
): Promise<T | undefined> {
  const found = await context.readResource(name);
  if (!found) return undefined;
  const parsed = schema.safeParse(found);
  if (parsed.success) return parsed.data;
  throw new FactoryError("data_invalid", `The record "${name}" is damaged`);
}

const ItemSchema = z.object({
  title: z.string().optional(),
  fields: z.record(z.string(), z.unknown()).default({}),
  subjects: z.record(z.string(), z.string()),
  notes: z.record(z.string(), NoteSchema),
});

const TurnSchema = z.object({
  turn: z.number().int(),
  subject: z.string(),
  until: z.string(),
  ended: z.object({ cause: z.string() }).optional(),
  acquiring: z.boolean().optional(),
  workspace: z.object({ path: z.string() }).optional(),
});
type Turn = z.infer<typeof TurnSchema>;

/**
 * What a rule that goes by the findings overlooks. `pushWhen` is saved when a
 * workspace is opened, so one with a gap stays in use however the docs change.
 * A rule that asks for a check's pass by its name goes by that check.
 *
 * It reads the rule's text, so this is a safety net for rules that people
 * copied and no proof: somebody can always write one that it misreads.
 */
function overlooked(rule: string, findings: unknown): string | undefined {
  const text = rule.replaceAll(/\s+/g, "").replaceAll("'", '"');
  if (!/\bfindings\b/.test(text)) return;
  if (/\bverifiers(\["[^"]+"\]|\.\w+)=="pass"/.test(text)) return;
  const asksFor = (field: string) =>
    new RegExp(`\\b${field}("\\])?([=<]=0|<1)(?![\\d.])`).test(text);
  const summary = (findings ?? {}) as Record<string, unknown>;
  const gaps = Object.entries({
    missingVerifiers: [
      "Required checks that have not reported",
      "nothing blocks when a check has not reported",
    ],
    errored: [
      "Required checks that could not run",
      "an errored check counts in neither blocking nor missingVerifiers",
    ],
  }).flatMap(([field, [what, why]]) => {
    const count = Number(summary[field]);
    if (asksFor(field) || !(count > 0)) return [];
    const names = field === "errored" ? erroredIn(summary, count) : "";
    return `${what}: ${count}${names}. Add notes.findings.${field} == 0 to ` +
      `pushWhen, since ${why}.`;
  });
  if (gaps.length === 0) return;
  return `${
    gaps.join(" ")
  } This workspace keeps the rule it was opened with, ` +
    "so change it there with repin";
}

/** Which checks errored, unless one that is not required did so too. */
function erroredIn(summary: Record<string, unknown>, count: number): string {
  const names = Object.entries(summary.verifiers ?? {})
    .filter(([, verdict]) => verdict === "error").map(([name]) => `"${name}"`);
  return names.length === count ? ` (${names.join(", ")})` : "";
}

const LeaseViewSchema = z.object({ turns: z.array(TurnSchema) });

const turnsOf = async (context: WorkspaceContext, lease: string) =>
  (await answer(LeaseViewSchema, "view-main", context, lease, "show")).turns;

/** The turn that holds the lease for this subject, with a full term left. */
async function heldFor(
  context: WorkspaceContext,
  lease: string,
  subject: string,
  turn?: number,
): Promise<Turn> {
  const [last] = await turnsOf(context, lease);
  if (
    !last || last.ended || last.acquiring || last.subject !== subject ||
    turn !== undefined && last.turn !== turn
  ) {
    throw new FactoryError(
      "not_allowed",
      `"${lease}" is not held for "${subject}"${
        turn === undefined ? ". Acquire it first" : ` in turn ${turn} any more`
      }`,
    );
  }
  await call(context, lease, "renew", { subject, turn: last.turn });
  return last;
}

function ownSubject(
  text: string,
  kind: string,
  context: WorkspaceContext,
): Subject {
  const subject = parseSubject(text);
  if (subject.kind !== kind) {
    throw new FactoryError(
      "subject_invalid",
      `This takes the item's ${kind}, and "${text}" is a ${subject.kind}`,
    );
  }
  if (!context.definition.name.startsWith(`${subject.id}-`)) {
    throw new FactoryError(
      "subject_other_item",
      `"${context.definition.name}" has no workspace for "${subject.id}": name it "${subject.id}-workspace"`,
    );
  }
  return subject;
}

async function currentItem(
  context: WorkspaceContext,
  { id }: Subject,
): Promise<z.infer<typeof ItemSchema>> {
  return await answer(ItemSchema, "view-main", context, id, "show");
}

function requireCurrent(
  item: z.infer<typeof ItemSchema>,
  subject: Subject,
): void {
  const text = formatSubject(subject);
  if (item.subjects[subject.kind] !== text) {
    throw new FactoryError(
      "subject_not_current",
      `"${text}" is not the current ${subject.kind} of "${subject.id}"`,
    );
  }
}

async function sha256(bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    bytes as Uint8Array<ArrayBuffer>,
  );
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const sameRefs = (
  a: Readonly<Record<string, string>>,
  b: Readonly<Record<string, string>>,
) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.entries(a).every(([name, value]) => b[name] === value);

const has = (save: Save, commit: string): boolean =>
  save.commit === commit || Object.values(save.refs).includes(commit);

const partOf = (save: Save | undefined) =>
  save && { commit: save.commit, refs: save.refs };

const isMissing = (error: unknown) => error instanceof Deno.errors.NotFound;

async function remove(path: string): Promise<void> {
  try {
    await Deno.remove(path, { recursive: true });
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
}

/** A run's folder, and the file beside it that the run holds a lock on. */
const RUN = /^run-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const lockOf = (dir: string) => `${dir}.lock`;
/** How long what a killed run left stays. */
const LEFT_MS = 24 * 60 * 60_000;

/**
 * Removes what killed runs left. Never a folder whose run still holds its lock,
 * however old, and never one that no run here made. The system gives a lock
 * back when the process that held it ends, in whatever way.
 */
export async function removeLeft(all: string): Promise<void> {
  for await (const { name } of Deno.readDir(all)) {
    const run = name.slice(0, -lockOf("").length);
    if (name !== lockOf(run) || !RUN.test(run)) continue;
    const dir = `${all}/${run}`;
    using lock = await Deno.open(lockOf(dir), { write: true })
      .catch((error) => {
        // Its own run, or another clean-up, was faster.
        if (isMissing(error)) return undefined;
        throw error;
      });
    const { mtime } = await lock?.stat() ?? {};
    if (!lock || !mtime || Date.now() - mtime.getTime() < LEFT_MS) continue;
    if (!await lock.tryLock(true)) continue;
    await remove(dir);
    await remove(lockOf(dir));
  }
}

/**
 * A folder for one run's own files. Never a temporary one: an agent's sandbox
 * lets it write in those, so one could change what git does or saves here.
 */
export async function withFolder<T>(
  use: (dir: string) => Promise<T>,
): Promise<T> {
  const all = `${await requireOwnFolder()}/workspaces`;
  await Deno.mkdir(all, { recursive: true, mode: 0o700 });
  await removeLeft(all);
  const dir = `${all}/run-${crypto.randomUUID()}`;
  using lock = await Deno.open(lockOf(dir), { createNew: true, write: true });
  try {
    await lock.lock(true);
    await Deno.mkdir(dir, { mode: 0o700 });
    return await use(dir);
  } finally {
    await remove(dir);
    await remove(lockOf(dir));
  }
}

/** Folders beside the workspace that only an unfinished run leaves. */
const besides = (path: string) => ({
  making: `${path}.making-`,
  removing: `${path}.removing-`,
});

/**
 * The folders of one workspace beside these paths, from a run that was cut off.
 * One is made before swamp hears of it, and removed after, so it says whether
 * the workspace is here, whatever this machine is called or shares. Neither
 * holds anything unsaved: no worker ever had the first, and tidy looked through
 * the second.
 */
async function asidesOf(
  paths: readonly string[],
  id: string,
): Promise<string[]> {
  const found: string[] = [];
  for (const path of new Set(paths)) {
    for (const start of Object.values(besides(path))) {
      try {
        await Deno.lstat(start + id);
        found.push(start + id);
      } catch (error) {
        if (!isMissing(error)) throw error;
      }
    }
  }
  return found;
}

/** Whether tidy found nothing unsaved in it here, and was then cut off. */
const wasMovedAside = async (paths: readonly string[], id: string) =>
  (await asidesOf(paths, id)).some((one) => one.endsWith(`.removing-${id}`));

async function removeLeftovers(path: string): Promise<void> {
  const at = path.lastIndexOf("/");
  const [dir, name] = [path.slice(0, at) || "/", path.slice(at + 1)];
  const starts = Object.values(besides(name));
  try {
    for await (const entry of Deno.readDir(dir)) {
      if (starts.some((start) => entry.name.startsWith(start))) {
        await remove(`${dir}/${entry.name}`);
      }
    }
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
}

const now = () => new Date().toISOString();

/** The slot's methods, for a filler that knows one kind of repository. */
export function workspaceMethods<S extends CommonSettings>(filler: Filler<S>) {
  const { schema, mostBytes = MOST_BYTES } = filler;
  const compile = (context: CelContext, settings: S): RuleSet => {
    filler.check?.(settings);
    return RuleSet.compile(
      context,
      {
        pushWhen: { variables: ["subject", "item", "notes"], failsAs: false },
      },
      { pushWhen: settings.pushWhen },
    );
  };
  const inUse = async (context: WorkspaceContext) => {
    const current = await effectiveSettings(context, schema);
    return { ...current, rules: compile(context, current.settings) };
  };
  const placeOf = (path: string, context: WorkspaceContext) =>
    path.startsWith("/") ? path : `${context.repoDir ?? Deno.cwd()}/${path}`;

  const markOf = (
    found: Found | undefined,
    context: WorkspaceContext,
  ): Mark | undefined => {
    if (found?.mark === undefined) return undefined;
    let value: unknown;
    try {
      value = JSON.parse(found.mark);
    } catch {
      return undefined;
    }
    const mark = MarkSchema.safeParse(value);
    return mark.success && mark.data.by === context.definition.name
      ? mark.data
      : undefined;
  };

  /** Refuses a workspace that is no longer as it was made. */
  const requireAsMade = (path: string, found: Found, { origin }: Mark) => {
    const refuse = (what: string) =>
      new FactoryError(
        "not_allowed",
        `The workspace "${path}" ${what}. Nothing in it was changed. Put it back as it was, or move it away`,
      );
    if (found.remote !== origin.remote) {
      throw refuse(`has another remote than "${origin.remote}"`);
    }
    if (found.branch !== origin.branch) {
      throw refuse(`is not on its branch "${origin.branch}"`);
    }
  };

  const savedOf = async (
    context: WorkspaceContext,
    save: Save | undefined,
    dir: string,
  ): Promise<Saved | undefined> => {
    if (!save) return undefined;
    const { commit, refs } = save;
    if (!save.file) return { commit, refs };
    const bytes = await contentOf(context, save.file);
    const file = `${dir}/saved`;
    await Deno.writeFile(file, bytes);
    return { commit, refs, file };
  };

  /** What was saved, or nothing at all: never a part of it. */
  const contentOf = async (
    context: WorkspaceContext,
    file: NonNullable<Save["file"]>,
  ): Promise<Uint8Array> => {
    const bytes = await context.dataRepository.getContent(
      context.modelType,
      context.modelId,
      file.name,
      file.version,
    );
    if (bytes?.length === file.bytes && await sha256(bytes) === file.sha256) {
      return bytes;
    }
    throw new FactoryError(
      "data_invalid",
      `Version ${file.version} of "${file.name}" is not what was saved, so nothing was taken from it. Save the workspace again, where it still is`,
    );
  };

  const holds = async (
    context: WorkspaceContext,
    file: NonNullable<Save["file"]>,
  ): Promise<boolean> => {
    try {
      await contentOf(context, file);
      return true;
    } catch (error) {
      if (error instanceof FactoryError) return false;
      throw error;
    }
  };

  /** The origin that is kept, or the one that a first workspace gets. */
  async function originFor(
    subject: Subject,
    settings: S,
    mark: Mark | undefined,
    context: WorkspaceContext,
  ): Promise<Origin> {
    const { remote, base, branch = subject.id } = settings;
    if (branch === base) {
      throw new FactoryError(
        "settings_invalid",
        `The branch of "${subject.id}" cannot be "${base}", which it starts from. Set branch`,
      );
    }
    const origin = await stored(OriginSchema, context, "origin-main") ??
      mark?.origin;
    if (!origin) {
      const commit = await filler.tip(settings, context.signal);
      return { remote, base, branch, commit, at: now() };
    }
    if (
      origin.remote !== remote || origin.base !== base ||
      origin.branch !== branch
    ) {
      throw new FactoryError(
        "not_allowed",
        `The work of "${subject.id}" started from "${origin.base}" of "${origin.remote}" on branch "${origin.branch}", and remote, base and branch cannot change after that`,
      );
    }
    return origin;
  }

  /**
   * Whether nothing in a workspace that cannot be seen from here is lost
   * without it. A worker can go on after a save, so this needs the turn to
   * have ended in order, which a stage does only after its last save.
   */
  async function isSafe(
    place: Place,
    save: Save | undefined,
    lease: string,
    commit: string | undefined,
    context: WorkspaceContext,
  ): Promise<boolean> {
    if (!save?.clean || save.place !== place.id || save.turn !== place.turn) {
      return false;
    }
    if (commit !== undefined && !has(save, commit)) return false;
    const turn = (await turnsOf(context, lease)).find((one) =>
      one.turn === place.turn
    );
    return turn?.ended?.cause === "released";
  }

  const elsewhere = ({ id, host, path }: Place, why: string) =>
    new FactoryError(
      "not_allowed",
      host === Deno.hostname()
        ? `The workspace "${path}" was made on "${host}", which is this machine's name too, and is not here any more. If it is gone, a person can give it up with abandon=${id}`
        : `The workspace is "${path}" on "${host}", not here, and ${why}. Run this there. If that machine is gone, a person can give it up with abandon=${id}`,
    );

  const About = z.object({
    subject: z.string().describe(
      "The plan that the lease is held for, plan:<item>@<digest>#<round>",
    ),
  });
  const Abandon = z.string().min(1).optional().describe(
    "Gives up a workspace that cannot be reached any more, with what was not saved there. The refusal says its id",
  );
  const Preparing = About.extend({ abandon: Abandon });
  const Tidying = z.object({ abandon: Abandon });

  async function prepare(
    args: z.infer<typeof Preparing>,
    context: WorkspaceContext,
  ): Promise<ResourceHandle[]> {
    const subject = ownSubject(args.subject, PLAN, context);
    const item = await currentItem(context, subject);
    requireCurrent(item, subject);
    await keepSettings(context, schema, attributionFrom(context));
    const { settings } = await inUse(context);
    const { lease } = settings;
    const { turn, workspace } = await heldFor(context, lease, args.subject);
    if (!workspace) {
      throw new FactoryError(
        "settings_invalid",
        `"${lease}" names no workspace`,
      );
    }
    const path = placeOf(workspace.path, context);
    const place = await stored(PlaceSchema, context, "place-main");
    const save = await stored(SaveSchema, context, "save-main");
    const branch = settings.branch ?? subject.id;
    const found = await filler.look(path, branch);
    const mark = markOf(found, context);
    if (found && !mark) {
      throw new FactoryError(
        "not_allowed",
        `"${path}" was not made by "${context.definition.name}", so it stays as it is. Move it away, or lease another folder`,
      );
    }
    const origin = await originFor(subject, settings, mark, context);
    const write = (one: Omit<Place, "subject" | "turn" | "at">) =>
      context.writeResource("place", "place-main", {
        ...one,
        subject: args.subject,
        turn,
        at: now(),
      });
    const keepOrigin = async () => {
      if (await context.readResource("origin-main")) return;
      await context.writeResource("origin", "origin-main", origin);
    };

    // Swamp may not know the newest one, when the run that made it was killed.
    const isThis = mark &&
      (!place || mark.id === place.id ||
        mark.after === place.id);
    if (found && mark && isThis) {
      if (args.abandon !== undefined) {
        throw new FactoryError(
          "not_allowed",
          `The workspace "${path}" is here, so there is none to give up`,
        );
      }
      requireAsMade(path, found, mark);
      await keepOrigin();
      return [
        await write({
          id: mark.id,
          host: Deno.hostname(),
          path,
          state: "ready",
        }),
      ];
    }

    if (args.abandon !== undefined && args.abandon !== place?.id) {
      throw new FactoryError(
        "not_allowed",
        `abandon is "${args.abandon}", and the last workspace is ${
          place ? `"${place.id}"` : "none"
        }`,
      );
    }
    const mayBeThere = place &&
      ["making", "ready", "removing"].includes(place.state);
    if (mayBeThere && args.abandon === place.id) {
      await context.writeResource("place", "place-main", {
        ...place,
        state: "abandoned",
        abandoned: { ...attributionFrom(context), at: now() },
      });
    } else if (
      place?.state === "ready" &&
      !await wasMovedAside([path, place.path], place.id) &&
      !await isSafe(place, save, lease, commitOf(item), context)
    ) {
      throw elsewhere(place, "it may hold work that was not saved");
    }

    return await withFolder(async (dir) => {
      const from = await savedOf(context, save, dir);
      if (found) {
        // An older one of its own, from before another machine had its turn.
        // It does not know what came later, so its own last save counts.
        const own = await stored(SaveSchema, context, `save-${mark!.id}`);
        const left = await filler.unsaved(
          path,
          origin.commit,
          partOf(own),
        );
        if (left.length > 0) {
          throw new FactoryError(
            "not_allowed",
            `"${path}" is an older workspace of this item with something that was never saved: ${
              left.join(", ")
            }. Move it away`,
          );
        }
        await remove(path);
      }
      await removeLeftovers(path);
      if (place) {
        // The lease may have named another folder then.
        for (const one of await asidesOf([place.path], place.id)) {
          await remove(one);
        }
      }
      await keepOrigin();
      const id = crypto.randomUUID();
      const made: Mark = {
        id,
        by: context.definition.name,
        ...(place ? { after: place.id } : {}),
        origin,
      };
      const about = { id, host: Deno.hostname(), path };
      const aside = besides(path).making + id;
      // Before the record: whoever reads that can tell where it was made.
      await Deno.mkdir(aside, { recursive: true });
      await write({ ...about, state: "making" });
      await filler.make({
        settings,
        path: aside,
        branch: origin.branch,
        commit: origin.commit,
        mark: JSON.stringify(made),
        ...(from ? { from } : {}),
        signal: context.signal,
      });
      const there = await filler.look(aside, origin.branch);
      if (
        there?.mark !== JSON.stringify(made) || !there.clean ||
        there.commit !== (from?.commit ?? origin.commit) ||
        from && !sameRefs(there.refs, from.refs)
      ) {
        throw new FactoryError(
          "data_invalid",
          `The new workspace is not ${
            from ? "what was saved" : "at the base"
          }, so it is not used`,
        );
      }
      await heldFor(context, lease, args.subject, turn);
      await Deno.rename(aside, path);
      return [await write({ ...about, state: "ready" })];
    });
  }

  async function save(
    { subject: text }: z.infer<typeof About>,
    context: WorkspaceContext,
  ): Promise<ResourceHandle[]> {
    ownSubject(text, PLAN, context);
    const { settings } = await inUse(context);
    const { turn, workspace } = await heldFor(context, settings.lease, text);
    const place = await stored(PlaceSchema, context, "place-main");
    const origin = await stored(OriginSchema, context, "origin-main");
    if (place?.state !== "ready" || !origin || place.turn !== turn) {
      throw new FactoryError(
        "not_allowed",
        `No workspace was prepared in turn ${turn} of "${settings.lease}". Prepare it first`,
      );
    }
    // Where it is on this machine, which may not be the one that made it.
    const path = placeOf(workspace?.path ?? place.path, context);
    const look = async (): Promise<Found & { commit: string }> => {
      const found = await filler.look(path, origin.branch);
      const mark = markOf(found, context);
      if (!found || mark?.id !== place.id) {
        throw elsewhere(place, "only that one can be saved");
      }
      requireAsMade(path, found, mark);
      if (found.commit === undefined) {
        throw new FactoryError(
          "data_invalid",
          `The workspace "${path}" is at no commit`,
        );
      }
      return { ...found, commit: found.commit };
    };
    const { commit, refs, clean } = await look();
    const before = await stored(SaveSchema, context, "save-main");
    const isSame = before?.commit === commit && sameRefs(before.refs, refs);
    // What is relied on again must still be there, and is saved anew if not.
    const isKept = isSame &&
      (!before.file || await holds(context, before.file));
    const bytes = isKept ? undefined : await withFolder(async (dir) => {
      const packed = `${dir}/packed`;
      if (!await filler.pack(path, refs, origin.commit, packed)) return;
      const { size } = await Deno.stat(packed);
      if (size > mostBytes) {
        const mb = (bytes: number) => (bytes / 1024 / 1024).toFixed(1);
        throw new FactoryError(
          "not_allowed",
          `The work is ${mb(size)} MB, and a save takes at most ${
            mb(mostBytes)
          } MB. Nothing was saved, and it is still in "${path}" on "${place.host}"`,
        );
      }
      return await Deno.readFile(packed);
    });
    const after = await look();
    if (after.commit !== commit || !sameRefs(after.refs, refs)) {
      throw new FactoryError(
        "not_allowed",
        `Somebody changed "${path}" while it was saved. Save it again`,
      );
    }
    await heldFor(context, settings.lease, text, turn);
    const handles: ResourceHandle[] = [];
    let file = isKept ? before.file : undefined;
    if (bytes) {
      const name = BUNDLES.find((one) => one !== before?.file?.name)!;
      const handle = await context.createFileWriter("bundle", name)
        .writeAll(bytes);
      handles.push(handle);
      const { version } = handle;
      if (version === undefined) {
        throw new Error("swamp did not say which version of the file it saved");
      }
      file = {
        name,
        version,
        bytes: bytes.length,
        sha256: await sha256(bytes),
      };
      await contentOf(context, file);
      await heldFor(context, settings.lease, text, turn);
    }
    const saved: Save = {
      place: place.id,
      turn,
      subject: text,
      base: origin.commit,
      branch: origin.branch,
      commit,
      refs,
      clean: clean && after.clean,
      ...(file ? { file } : {}),
      changed: !isSame,
      at: now(),
    };
    // Each workspace's own is kept, to know later that nothing is only there.
    for (const name of [`save-${place.id}`, "save-main"]) {
      handles.push(await context.writeResource("save", name, saved));
    }
    return handles;
  }

  async function push(
    { subject: text }: { subject: string },
    context: WorkspaceContext,
  ): Promise<ResourceHandle[]> {
    const subject = ownSubject(text, COMMIT, context);
    const { settings, settingsVersion, rules } = await inUse(context);
    const item = await currentItem(context, subject);
    requireCurrent(item, subject);
    const about = Object.values(item.notes).filter((note) =>
      note.current && note.subject === text && note.summary
    );
    const notes = Object.fromEntries(
      about.map(({ source, summary }) => [source, summary]),
    );
    const allowed = rules.evaluate("pushWhen", {
      subject,
      item: { title: item.title ?? null, fields: item.fields },
      notes,
    });
    if (!allowed?.value) {
      throw new FactoryError(
        "not_allowed",
        `"${text}" may not be pushed: ${
          allowed?.failure ?? "pushWhen does not hold"
        }`,
      );
    }
    const gap = overlooked(settings.pushWhen, notes.findings);
    if (gap) {
      throw new FactoryError(
        "not_allowed",
        `"${text}" may not be pushed. ${gap}`,
      );
    }
    const save = await stored(SaveSchema, context, "save-main");
    const origin = await stored(OriginSchema, context, "origin-main");
    const { digest: commit } = subject;
    if (!save || !origin || !has(save, commit)) {
      throw new FactoryError(
        "not_allowed",
        `"${text}" was not saved. Save the workspace first`,
      );
    }
    // Refuses settings that no longer say where the work started.
    const { remote, base, branch } = await originFor(
      subject,
      settings,
      undefined,
      context,
    );
    await withFolder(async (dir) => {
      const from = await savedOf(context, save, dir);
      await filler.push({
        settings,
        branch,
        commit,
        base: save.base,
        from: from!,
        wasPushed: await context.readResource("pushed-main") !== null,
        signal: context.signal,
      });
    });
    const run = {
      subject: text,
      evidence: { kind: DELIVERED },
      remote,
      branch,
      commit,
      base,
      at: now(),
      details: { settingsVersion },
    };
    await context.writeResource("run", "pushed-main", run);
    const name = `run-${await subjectKey(subject)}`;
    const handle = await context.writeResource("run", name, run);
    if (handle.version === undefined) {
      throw new Error("swamp did not say which version of the run it saved");
    }
    await call(context, ledgerInstanceName(subject.id, "evidence"), "record", {
      subject: text,
      kind: DELIVERED,
      receipt: {
        behavior: context.definition.name,
        name,
        version: handle.version,
      },
    });
    return [handle];
  }

  async function tidy(
    { abandon }: z.infer<typeof Tidying>,
    context: WorkspaceContext,
  ): Promise<void> {
    const place = await stored(PlaceSchema, context, "place-main");
    if (abandon !== undefined && abandon !== place?.id) {
      throw new FactoryError(
        "not_allowed",
        `abandon is "${abandon}", and the last workspace is ${
          place ? `"${place.id}"` : "none"
        }`,
      );
    }
    if (!place) return;
    const { settings } = await inUse(context);
    const [last] = await turnsOf(context, settings.lease);
    if (last && !last.ended && Date.parse(last.until) > Date.now()) {
      throw new FactoryError(
        "not_allowed",
        `"${settings.lease}" is held for "${last.subject}", so its workspace may be in use`,
      );
    }
    // No prepare can come between this and the end: runs of one behavior take
    // turns on its lock in swamp.
    const write = (changes: Partial<Place>) =>
      context.writeResource("place", "place-main", { ...place, ...changes });
    const { id } = place;
    const leased = placeOf(last?.workspace?.path ?? place.path, context);
    // The lease may name another folder by now than the one it was made in.
    const paths = [...new Set([place.path, leased])];
    const removeAllLeftovers = async () => {
      // By name: beside an earlier folder may be what is somebody else's.
      for (const one of await asidesOf(paths, id)) await remove(one);
      await removeLeftovers(leased);
    };
    if (["removed", "abandoned"].includes(place.state)) {
      return await removeAllLeftovers();
    }
    const origin = await stored(OriginSchema, context, "origin-main");
    let path: string | undefined;
    for (const one of paths) {
      const found = await filler.look(one, origin?.branch ?? "");
      if (markOf(found, context)?.id !== id) continue;
      path = one;
      break;
    }
    if (path === undefined) {
      if (abandon === id) {
        await write({
          state: "abandoned",
          abandoned: { ...attributionFrom(context), at: now() },
        });
        return;
      }
      // Cut off after it was moved aside, or before it was put in its place.
      if ((await asidesOf(paths, id)).length === 0) {
        throw elsewhere(place, "it is still there");
      }
      await write({ state: "removed" });
      return await removeAllLeftovers();
    }
    if (abandon !== undefined) {
      throw new FactoryError(
        "not_allowed",
        `The workspace "${path}" is here, so there is none to give up`,
      );
    }
    const save = await stored(SaveSchema, context, `save-${id}`);
    const left = await filler.unsaved(path, origin?.commit, partOf(save));
    if (left.length > 0) {
      throw new FactoryError(
        "not_allowed",
        `"${path}" holds something that was not saved: ${
          left.join(", ")
        }. It was not removed`,
      );
    }
    await write({ state: "removing" });
    // Moved first and removed last: what is beside it says that it was here,
    // also when swamp loses what a killed run saved.
    await Deno.rename(path, besides(path).removing + id);
    await write({ state: "removed" });
    await removeAllLeftovers();
  }

  const done = (dataHandles: ResourceHandle[] = []) => ({ dataHandles });
  const Settled = z.object({ settings: z.record(z.string(), z.unknown()) });

  return {
    checks: { settings: settingsCheck(schema, compile) },
    open: {
      description: "Save the settings, without making a workspace",
      arguments: z.object({}),
      execute: reportsKept(
        async (_args: unknown, context: WorkspaceContext) => {
          await openSettings(
            context,
            schema,
            compile,
            context.globalArgs,
            attributionFrom(context),
            false,
          );
          return done();
        },
      ),
    },
    repin: {
      description: "Change the settings. Nothing done before changes",
      arguments: Settled,
      execute: reportsKept(async (
        args: z.infer<typeof Settled>,
        context: WorkspaceContext,
      ) => {
        await repinSettings(
          context,
          schema,
          compile,
          args.settings,
          attributionFrom(context),
        );
        return done();
      }),
    },
    prepare: {
      description:
        "Make the leased workspace on this machine, from the base or from what was saved, or keep the one that is there",
      arguments: Preparing,
      execute: async (
        args: z.infer<typeof Preparing>,
        context: WorkspaceContext,
      ) => done(await prepare(args, context)),
    },
    save: {
      description:
        "Put the work in the leased workspace into swamp, so that it outlives this machine",
      arguments: About,
      execute: async (
        args: z.infer<typeof About>,
        context: WorkspaceContext,
      ) => done(await save(args, context)),
    },
    push: {
      description:
        "Put the item's saved commit on its branch at the remote, from any machine, and record that as evidence",
      arguments: z.object({
        subject: z.string().describe(
          "The item's current commit, commit:<item>@<digest>#<round>",
        ),
      }),
      execute: async (args: { subject: string }, context: WorkspaceContext) =>
        done(await push(args, context)),
    },
    tidy: {
      description:
        "Remove the workspace, once nothing is in it that was not saved",
      arguments: Tidying,
      execute: reportsKept(async (
        args: z.infer<typeof Tidying>,
        context: WorkspaceContext,
      ) => {
        await tidy(args, context);
        return done();
      }),
    },
  };
}

/** The version that the item's current commit names. */
const commitOf = (
  { subjects }: z.infer<typeof ItemSchema>,
): string | undefined =>
  subjects[COMMIT] ? parseSubject(subjects[COMMIT]).digest : undefined;
