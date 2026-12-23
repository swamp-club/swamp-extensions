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
import type { CelContext, LedgerContext, ReadContext } from "./context.ts";
import { type Attribution, AttributionSchema } from "./by.ts";
import { FactoryError } from "./errors.ts";

/** The data name, and resource spec name, of a ledger's stored settings. */
export const SETTINGS_RESOURCE = "settings";
export const SETTINGS_NAME = "settings-main";

/** The resource schema of stored settings. */
export const PinnedSettingsSchema = AttributionSchema.extend({
  settingsVersion: z.number().int().min(1),
  settings: z.record(z.string(), z.unknown()),
  /** What the ledger was opened or created with, which `repin` keeps. */
  firstSettings: z.record(z.string(), z.unknown()).optional(),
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

/** The latest stored settings, else the ones the ledger was created with. */
export async function effectiveSettings<T>(
  context: ReadContext & { globalArgs: Record<string, unknown> },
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
  return {
    settings: parseSettings(schema, pinned.data.settings),
    settingsVersion: pinned.data.settingsVersion,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion: 1,
    settings: context.globalArgs,
    firstSettings: context.globalArgs,
    at: new Date().toISOString(),
  });
}

/**
 * Gives a new ledger its settings, before its first entry. Opening it again
 * with the settings it has, or with its first ones after a `repin`, changes
 * nothing, so a stage can be tried again. Anything else is refused: only
 * `repin` changes settings.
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
  const stored = await context.readResource(SETTINGS_NAME);
  const unset = schema.safeParse({});
  const created = schema.safeParse(context.globalArgs);
  const fresh = !stored && !hasEntries &&
    // Settings the ledger was created with are its own, unless they are empty.
    unset.success && created.success && sameJson(unset.data, created.data);
  if (!fresh) {
    const current = await effectiveSettings(context, schema);
    const first = schema.safeParse(stored?.firstSettings);
    if (
      sameJson(current.settings, parsed) ||
      (first.success && sameJson(first.data, parsed))
    ) {
      await keepSettings(context, schema, attribution);
      return current;
    }
    throw new FactoryError(
      "already_open",
      `"${context.definition.name}" already has other settings; use repin to change them`,
    );
  }
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion: 1,
    settings,
    firstSettings: settings,
    at: new Date().toISOString(),
  });
  return { settings: parsed, settingsVersion: 1 };
}

/**
 * Replaces an item's pinned settings. The caller passes them, since a ledger
 * cannot read the factory that owns them. They are compiled before they are
 * saved, so a bad rule never replaces a good one.
 *
 * Call `parseSettings` and the compiler before making any note pending, and this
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
  const stored = await context.readResource(SETTINGS_NAME);
  // A damaged record must not stop a repin, which is what repairs it.
  const previous = Number(stored?.settingsVersion);
  const first = stored ? stored.firstSettings : context.globalArgs;
  const settingsVersion =
    (Number.isSafeInteger(previous) && previous > 0 ? previous : 1) + 1;
  await context.writeResource(SETTINGS_RESOURCE, SETTINGS_NAME, {
    ...attribution,
    settingsVersion,
    settings,
    // Left out when a damaged record no longer says.
    ...(isRecord(first) ? { firstSettings: first } : {}),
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
