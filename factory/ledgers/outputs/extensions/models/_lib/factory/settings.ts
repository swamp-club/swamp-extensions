// Generated from factory/_shared/lib/ - do not edit this copy.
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
import type {
  CelContext,
  LedgerContext,
  ReadContext,
  ResourceHandle,
  SecretsContext,
  WriteContext,
} from "./context.ts";
import { type Attribution, AttributionSchema } from "./by.ts";
import { FactoryError } from "./errors.ts";

/** The data name, and resource spec name, of a ledger's stored settings. */
export const SETTINGS_RESOURCE = "settings";
export const SETTINGS_NAME = "settings-main";

/** The resource schema of stored settings. */
export const PinnedSettingsSchema = AttributionSchema.extend({
  settingsVersion: z.number().int().min(1),
  settings: z.record(z.string(), z.unknown()),
  at: z.string(),
});

/** A ledger's settings and the version its entries record. */
export interface EffectiveSettings<T> {
  readonly settings: T;
  /** 1 for the settings the ledger was opened with, then one per repin. */
  readonly settingsVersion: number;
}

/**
 * Compiles parsed settings, throwing when they cannot be used.
 *
 * A ledger that needs a setting passes `openSettings` and `repinSettings` a
 * compiler that also refuses settings without it, and `settingsCheck` one that
 * does not. Swamp runs that check before every method, so a ledger created
 * with nothing could otherwise never be opened.
 */
export type SettingsCompiler<T> = (context: CelContext, settings: T) => unknown;

export function parseSettings<T>(schema: z.ZodType<T>, settings: unknown): T {
  const parsed = schema.safeParse(settings);
  if (parsed.success) return parsed.data;
  const issues = parsed.error.issues.map((issue) =>
    `${issue.path.join(".") || "settings"}: ${issue.message}`
  );
  throw new FactoryError(
    "settings_invalid",
    `Settings are refused: ${issues.join("; ")}`,
  );
}

/** What swamp writes in place of a secret in whatever it saves. */
const MASK = "***";

/** Whether `saved` is `passed` with masks in it, wherever the two differ. */
function isMasked(saved: unknown, passed: unknown): boolean {
  if (typeof saved !== "string" || !saved.includes(MASK)) return false;
  if (typeof passed !== "string") return saved === MASK;
  // No secret is empty, so somebody typed that ***.
  if (passed === "") return false;
  const [start, ...rest] = saved.split(MASK);
  const end = rest.pop()!;
  if (!passed.startsWith(start) || !passed.endsWith(end)) return false;
  let at = start.length;
  for (const part of rest) {
    const found = passed.indexOf(part, at);
    if (found < 0) return false;
    at = found + part.length;
  }
  return at <= passed.length - end.length;
}

interface Difference {
  /** Where, by names from the saved copy, which hold no secret. */
  readonly path: string;
  readonly masked: boolean;
}

/** Where a saved copy is not what was passed. */
function differences(
  saved: unknown,
  passed: unknown,
  path: readonly string[] = [],
): Difference[] {
  const isTree = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;
  const here = path.join(".") || "settings";
  if (
    !isTree(saved) || !isTree(passed) ||
    Array.isArray(saved) !== Array.isArray(passed)
  ) {
    return sameJson(saved, passed)
      ? []
      : [{ path: here, masked: isMasked(saved, passed) }];
  }
  const namesOf = (tree: Record<string, unknown>) =>
    Object.keys(tree).filter((name) => tree[name] !== undefined);
  const only = (these: string[], others: Record<string, unknown>) =>
    these.filter((name) =>
      !Object.hasOwn(others, name) || others[name] === undefined
    );
  const added = only(namesOf(saved), passed);
  const missing = only(namesOf(passed), saved);
  return [
    // A name can hold a secret too, so only the place around it is told.
    ...(added.length + missing.length > 0
      ? [{
        path: here,
        masked: added.length === missing.length &&
          added.every((name) => name.includes(MASK)),
      }]
      : []),
    ...namesOf(saved).filter((name) => !added.includes(name)).flatMap((name) =>
      differences(saved[name], passed[name], [...path, name])
    ),
  ];
}

/**
 * Where a value from a vault is, by names without one. Swamp saves such a value
 * as it is, unless the argument is marked sensitive, and it refuses ordinary
 * settings in one that is. So the kit has to ask before it saves.
 */
function fromVault(
  { redactor }: SecretsContext,
  value: unknown,
  path: readonly string[] = [],
): string[] {
  if (typeof redactor?.redact !== "function") return [];
  const holds = (text: string) => redactor.redact(text) !== text;
  // Whole, since the digits of one can sit in another.
  const isOne = (text: string) => redactor.redact(text) === MASK;
  const here = path.join(".") || "settings";
  if (typeof value === "string") return holds(value) ? [here] : [];
  if (typeof value === "number" || typeof value === "boolean") {
    return isOne(String(value)) ? [here] : [];
  }
  if (typeof value !== "object" || value === null) return [];
  // A position in a list is a name that nobody chose.
  const isList = Array.isArray(value);
  return Object.entries(value).flatMap(([name, inner]) =>
    !isList && holds(name)
      ? [here]
      : fromVault({ redactor }, inner, [...path, name])
  );
}

const NO_SECRET =
  "If it isn't a secret, take that read out of the run: another part of it may read the same text";

const hasText = (value: unknown): boolean =>
  typeof value === "string" ||
  typeof value === "object" && value !== null &&
    Object.values(value).some(hasText);

const named = (paths: readonly string[]) =>
  [...new Set(paths)].map((path) => `"${path}"`).join(", ");

/** What a slot's settings schema says about secrets, for a refusal. */
function wayOf(schema: z.ZodType): string {
  const { secrets } = (schema.meta() ?? {}) as { secrets?: unknown };
  return typeof secrets === "string"
    ? secrets
    : "No setting here can use a secret";
}

/**
 * Names of copies that are only there to be compared. Each run has its own, so
 * no clone and no run that is tried again meets another's.
 */
const TRIAL = "settings-trial-";
/** Longer than a run that saves settings, or its lock, can last. */
const LEFT_BEHIND_MS = 10 * 60 * 1000;

type SavingContext = ReadContext & WriteContext;

async function removeTrial(
  context: SavingContext,
  name: string,
): Promise<void> {
  try {
    if (!context.deleteResource) throw new Error("this swamp has no way to");
    await context.deleteResource(name);
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    context.logger?.warning(
      `The copy "${name}" could not be removed: ${why}. Nothing reads it, and it is removed later`,
    );
  }
}

/** Removes copies that a killed run left, or one that could not remove its own. */
export async function removeOldTrials(
  context: SavingContext & Pick<LedgerContext, "definition" | "queryData">,
): Promise<void> {
  let records;
  try {
    records = await context.queryData?.(
      `modelName == ${
        JSON.stringify(context.definition.name)
      } && specName == "${SETTINGS_RESOURCE}"`,
    ) as { name: string; createdAt: string | Date }[] | undefined;
  } catch {
    // They do no harm, so they stop nothing.
    return;
  }
  for (const { name, createdAt } of records ?? []) {
    const age = Date.now() - +new Date(createdAt);
    // One without a time is not from a run that is still going.
    if (name.startsWith(TRIAL) && !(age <= LEFT_BEHIND_MS)) {
      await removeTrial(context, name);
    }
  }
}

/**
 * Wraps a method that may save settings, so that it reports what it kept. When
 * a method names no records, swamp takes all it wrote, and on a remote worker
 * the run fails because the copy that was compared is no longer there.
 */
export function reportsKept<A, C extends WriteContext>(
  execute: (
    args: A,
    context: C,
  ) => Promise<{ dataHandles: ResourceHandle[] }>,
): (args: A, context: C) => Promise<{ dataHandles: ResourceHandle[] }> {
  return async (args, context) => {
    // Swamp takes each name once, so the last version stands for the others.
    const kept = new Map<string, ResourceHandle>();
    let tried = false;
    const result = await execute(args, {
      ...context,
      writeResource: async (specName, name, data) => {
        const handle = await context.writeResource(specName, name, data);
        if (name.startsWith(TRIAL)) tried = true;
        else kept.set(name, handle);
        return handle;
      },
    });
    return tried && result.dataHandles.length === 0
      ? { dataHandles: [...kept.values()] }
      : result;
  };
}

/**
 * Refuses values that swamp would save as something else. It writes `***` for
 * a secret from a vault, in every record, and whoever reads the record later
 * works with that text. So the record is saved under a name nobody reads, and
 * compared, before it is saved for good. `names` are the parts that count.
 */
export async function requireSavable(
  context: SavingContext,
  record: Record<string, unknown>,
  names: readonly string[],
  way: string,
): Promise<void> {
  if (
    typeof context.redactor?.redact !== "function" &&
    names.some((name) => hasText(record[name]))
  ) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: this swamp gives the kit no way to tell a value from a vault, so a secret in them could be saved in the clear. Use a version of swamp and of the kit that go together",
    );
  }
  // Before the copy, which would hold it too.
  const secret = names.flatMap((name) =>
    fromVault(context, record[name], name === "settings" ? [] : [name])
  );
  if (secret.length > 0) {
    throw new FactoryError(
      "settings_invalid",
      `Settings are refused: ${
        named(secret)
      } holds the text of a vault value this run read, which would be saved in the clear or as ***. ${NO_SECRET}. If it is one: ${way}`,
    );
  }
  const trial = `${TRIAL}${crypto.randomUUID()}`;
  let saved;
  try {
    await context.writeResource(SETTINGS_RESOURCE, trial, record);
    saved = await context.readResource(trial);
  } finally {
    await removeTrial(context, trial);
  }
  if (!saved) {
    throw new FactoryError(
      "settings_invalid",
      "Swamp did not return the copy of the settings it saved, so they could not be compared and nothing was changed. Try again",
    );
  }
  const found = names.flatMap((name) =>
    differences(saved[name], record[name], name === "settings" ? [] : [name])
  );
  if (found.length === 0) return;
  const paths = named(found.map(({ path }) => path));
  throw new FactoryError(
    "settings_invalid",
    found.every(({ masked }) => masked)
      ? `Settings are refused: ${paths} would be saved with *** in place of a secret, and later runs would use that text. ${way}`
      : `Settings are refused: ${paths} would not be saved as it was passed. ${way}`,
  );
}

/** Settings that were compared already, so a caller can do it early. */
const savable = new WeakSet<object>();

/**
 * The same for a ledger's settings. `openSettings`, `keepSettings` and
 * `repinSettings` do it themselves. Call it before them when something is
 * saved, or a note made pending, that a refusal must not leave behind.
 */
export async function requireSavableSettings<T>(
  context: SavingContext,
  schema: z.ZodType<T>,
  settings: Record<string, unknown>,
  attribution: Attribution,
): Promise<void> {
  if (savable.has(settings)) return;
  await requireSavable(
    context,
    {
      ...attribution,
      settingsVersion: 1,
      settings,
      at: new Date().toISOString(),
    },
    ["settings"],
    wayOf(schema),
  );
  savable.add(settings);
}

/** Refuses settings that were saved with a secret, or a mask in its place. */
function requireUnmasked<T>(
  context: SecretsContext & { definition?: { name: string } },
  schema: z.ZodType<T>,
  saved: T,
  passed: unknown,
): void {
  const parsed = schema.safeParse(passed);
  const brought = parsed.success ? fromVault(context, parsed.data) : [];
  const clear = fromVault(context, saved).filter((path) =>
    brought.includes(path)
  );
  if (clear.length > 0) {
    throw new FactoryError(
      "settings_invalid",
      `${named(clear)} of "${
        context.definition?.name ?? "this behavior"
      }" was saved in the clear with the text of a vault value this run read. ${NO_SECRET}. If it is one, replace it where it is used. Take it out of the settings, then repin and delete the old records. ${
        wayOf(schema)
      }`,
    );
  }
  const found = parsed.success ? differences(saved, parsed.data) : [];
  if (found.length === 0 || !found.every(({ masked }) => masked)) return;
  throw new FactoryError(
    "settings_invalid",
    `${named(found.map(({ path }) => path))} of "${
      context.definition?.name ?? "this behavior"
    }" was saved with *** in place of a secret, and every run since used that text. Take the secret out of it, then repin. ${
      wayOf(schema)
    }`,
  );
}

/** The latest stored settings, else the ones the ledger was created with. */
export async function effectiveSettings<T>(
  context: ReadContext & {
    globalArgs: Record<string, unknown>;
    definition?: { name: string };
  },
  schema: z.ZodType<T>,
): Promise<EffectiveSettings<T>> {
  const stored = await context.readResource(SETTINGS_NAME);
  if (!stored) {
    return {
      settings: parseSettings(schema, context.globalArgs),
      settingsVersion: 1,
    };
  }
  const pinned = PinnedSettingsSchema.safeParse(stored);
  if (!pinned.success) {
    throw new FactoryError(
      "settings_invalid",
      `The stored settings in "${SETTINGS_NAME}" cannot be read`,
    );
  }
  const { settingsVersion } = pinned.data;
  const settings = parseSettings(schema, pinned.data.settings);
  // Only the first ones came from its creation settings.
  if (settingsVersion === 1) {
    requireUnmasked(context, schema, settings, context.globalArgs);
  }
  return { settings, settingsVersion };
}

/** The same JSON, whatever the order of its keys. */
function sameJson(a: unknown, b: unknown): boolean {
  const ordered = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(ordered);
    if (value === null || typeof value !== "object") return value;
    // Rebuilt as an object, so it never equals a list of the same pairs, and
    // JSON leaves out keys whose value is undefined.
    return Object.fromEntries(
      Object.entries(value).sort(([x], [y]) => x < y ? -1 : 1)
        .map(([key, inner]) => [`.${key}`, ordered(inner)]),
    );
  };
  return JSON.stringify(ordered(a)) === JSON.stringify(ordered(b));
}

/**
 * Saves the settings a ledger was created with, the first time they are used.
 * Swamp does not hold them still: running a behavior by its type can bring
 * others for one run. Every method that writes calls this as part of its save,
 * so a refused run never leaves its own settings behind. Empty ones are not
 * saved, since such a ledger is still to be opened.
 */
export async function keepSettings<T>(
  context: LedgerContext,
  schema: z.ZodType<T>,
  attribution: Attribution,
): Promise<void> {
  if (await context.readResource(SETTINGS_NAME)) return;
  const unset = schema.safeParse({});
  const created = parseSettings(schema, context.globalArgs);
  if (unset.success && sameJson(unset.data, created)) return;
  await requireSavableSettings(
    context,
    schema,
    context.globalArgs,
    attribution,
  );
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion: 1,
    settings: context.globalArgs,
    at: new Date().toISOString(),
  });
}

/**
 * Gives a new ledger its settings, before its first entry. Opening it again
 * with the settings it has changes nothing, so a stage can be tried again.
 * Anything else is refused, also its first ones after a `repin`: a stage that
 * still brings those must stop, or it would go by settings that are not its own.
 *
 * The schema must accept an empty object: swamp parses a ledger's creation
 * arguments before any method runs, so one with a required setting could never
 * be created without it and then opened.
 */
export async function openSettings<T>(
  context: LedgerContext,
  schema: z.ZodType<T>,
  compile: SettingsCompiler<T>,
  settings: Record<string, unknown>,
  attribution: Attribution,
  hasEntries: boolean,
): Promise<EffectiveSettings<T>> {
  const parsed = parseSettings(schema, settings);
  compile(context, parsed);
  await removeOldTrials(context);
  const stored = await context.readResource(SETTINGS_NAME);
  const unset = schema.safeParse({});
  const created = schema.safeParse(context.globalArgs);
  const fresh = !stored && !hasEntries &&
    // Settings the ledger was created with are its own, unless they are empty.
    unset.success && created.success && sameJson(unset.data, created.data);
  if (!fresh) {
    const current = await effectiveSettings(context, schema);
    if (stored) requireUnmasked(context, schema, current.settings, settings);
    if (sameJson(current.settings, parsed)) {
      await keepSettings(context, schema, attribution);
      return current;
    }
    const differing = named(
      differences(current.settings, parsed).map(({ path }) =>
        path.split(".")[0]
      ),
    );
    throw new FactoryError(
      "already_open",
      `"${context.definition.name}" already has other settings (version ${current.settingsVersion}${
        current.settingsVersion > 1 ? ", after a repin" : ""
      }). These differ: ${differing}. An input with the name of a setting counts as that setting. Find out who set them; only repin changes them`,
    );
  }
  await requireSavableSettings(context, schema, settings, attribution);
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion: 1,
    settings,
    at: new Date().toISOString(),
  });
  return { settings: parsed, settingsVersion: 1 };
}

/**
 * Replaces an item's pinned settings. The caller passes them, since a ledger
 * cannot read the factory that owns them. They are compiled before they are
 * saved, so a bad rule never replaces a good one.
 *
 * Call `parseSettings`, the compiler and `requireSavableSettings` before making
 * any note pending, and this
 * as the `save` of `saveAndNoteAll`, so gates never follow the old rules. Two
 * repins cannot meet, since swamp holds the ledger's lock
 * for the whole method.
 */
export async function repinSettings<T>(
  context: LedgerContext,
  schema: z.ZodType<T>,
  compile: SettingsCompiler<T>,
  settings: Record<string, unknown>,
  attribution: Attribution,
): Promise<EffectiveSettings<T>> {
  const parsed = parseSettings(schema, settings);
  compile(context, parsed);
  await requireSavableSettings(context, schema, settings, attribution);
  const stored = await context.readResource(SETTINGS_NAME);
  // A damaged record must not stop a repin, which is what repairs it.
  const previous = Number(stored?.settingsVersion);
  const settingsVersion =
    (Number.isSafeInteger(previous) && previous > 0 ? previous : 1) + 1;
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion,
    settings,
    at: new Date().toISOString(),
  });
  return { settings: parsed, settingsVersion };
}

/**
 * The check every ledger declares, so `validate` and a normal run refuse bad
 * settings before anything happens. It sees the creation settings only; repin
 * compiles its own.
 */
export function settingsCheck<T>(
  schema: z.ZodType<T>,
  compile: SettingsCompiler<T>,
): {
  description: string;
  execute(
    context: CelContext & { globalArgs: Record<string, unknown> },
  ): Promise<{ pass: boolean; errors?: string[] }>;
} {
  return {
    description: "The team's settings, rules and data schemas are valid",
    execute: (context) => {
      try {
        compile(context, parseSettings(schema, context.globalArgs));
        return Promise.resolve({ pass: true });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return Promise.resolve({ pass: false, errors: [message] });
      }
    },
  };
}
