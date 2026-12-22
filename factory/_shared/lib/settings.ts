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

/** The data name, and resource spec name, of a ledger's repinned settings. */
export const SETTINGS_RESOURCE = "settings";
export const SETTINGS_NAME = "settings-main";

/** The resource schema of repinned settings. */
export const PinnedSettingsSchema = AttributionSchema.extend({
  settingsVersion: z.number().int().min(2),
  settings: z.record(z.string(), z.unknown()),
  at: z.string(),
});

/** A ledger's settings and the version its entries record. */
export interface EffectiveSettings<T> {
  readonly settings: T;
  /** 1 for the settings the ledger was created with, then one per repin. */
  readonly settingsVersion: number;
}

/** Parses settings and compiles their rules, throwing on either. */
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

/** The latest repinned settings, else the ones the ledger was created with. */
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
      `The repinned settings in "${SETTINGS_NAME}" cannot be read`,
    );
  }
  return {
    settings: parseSettings(schema, pinned.data.settings),
    settingsVersion: pinned.data.settingsVersion,
  };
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
