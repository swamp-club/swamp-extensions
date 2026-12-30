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

import { assert, assertEquals } from "@std/assert";
import { createModelTestContext } from "@swamp-club/swamp-testing";
import type { CelContext } from "../lib/context.ts";
import { errorCodeOf } from "../lib/errors.ts";
import type { LedgerModel } from "./ledger_host.ts";
import type { SlotHost } from "./slot_host.ts";

/** A value as swamp saves it: with `***` for a secret, in names too. */
export function masked(value: unknown, secret: string | undefined): unknown {
  if (!secret) return value;
  const hide = (text: string) => text.replaceAll(secret, "***");
  if (typeof value === "string") return hide(value);
  if (Array.isArray(value)) return value.map((one) => masked(one, secret));
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map((
      [name, inner],
    ) => [hide(name), masked(inner, secret)]),
  );
}

/** Every text in some settings, with the names that lead to it. */
function textsIn(value: unknown, path: string[] = []): [string[], string][] {
  if (typeof value === "string") return value === "" ? [] : [[path, value]];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([name, inner]) =>
    textsIn(inner, [...path, name])
  );
}

export interface MaskedCase {
  readonly model: LedgerModel;
  /** Valid settings, with as many texts in them as there can be. */
  readonly settings: Record<string, unknown>;
  /** How `open` gets them: with the behavior, or as its argument. */
  readonly given: "created" | "argument";
  /** Settings that are there for secrets, and never saved. */
  readonly forSecrets?: readonly string[];
}

/**
 * What every filler and ledger owes its factory: settings that swamp would
 * save with a mask in them are refused, by `open` and by `repin`, and never
 * pinned. Each text of the settings is taken for a secret in turn.
 */
export async function assertNeverMasked(tried: MaskedCase): Promise<void> {
  // Swamp masked a secret in all it saved, and since 2026.12.29 it only does so
  // for a marked argument. Teams run either one.
  for (const masks of [true, false]) await assertRefused(tried, masks);
}

async function assertRefused(
  { model, settings, given, forSecrets = [] }: MaskedCase,
  masks: boolean,
): Promise<void> {
  const host = (globalArgs: Record<string, unknown>) => {
    const records = new Map<string, Record<string, unknown>>();
    /** Also what was removed again: swamp's log keeps it. */
    const everSaved: string[] = [];
    let secret: string | undefined;
    const { context } = createModelTestContext({});
    const run = async (name: string, args: Record<string, unknown>) => {
      const method = model.methods[name];
      try {
        await method.execute(method.arguments.parse(args) as never, {
          globalArgs: model.globalArguments.parse(globalArgs),
          definition: { name: "wi-1-masked" },
          createCelEnvironment: () =>
            (context as unknown as CelContext).createCelEnvironment(),
          initiatedBy: "user:tester",
          repoDir: "/nowhere",
          logger: { info() {}, warning() {}, error() {}, debug() {} },
          readResource: (name: string) =>
            Promise.resolve(records.get(name) ?? null),
          writeResource: (
            _spec: string,
            name: string,
            data: Record<string, unknown>,
          ) => {
            const saved = masks ? masked(data, secret) : data;
            records.set(name, saved as Record<string, unknown>);
            everSaved.push(JSON.stringify(saved));
            return Promise.resolve({ name, version: 1 });
          },
          deleteResource: (name: string) => {
            records.delete(name);
            return Promise.resolve();
          },
          redactor: {
            redact: (text: string) => masked(text, secret) as string,
          },
          readModelData: () => Promise.resolve([]),
          queryData: () => Promise.resolve([]),
          definitionRepository: {
            findByNameGlobal: () => Promise.resolve(null),
          },
        } as never);
        return undefined;
      } catch (error) {
        return (error as Error).message;
      }
    };
    return {
      records,
      everSaved,
      open: () => run("open", given === "created" ? {} : { settings }),
      repin: () => run("repin", { settings: withoutSecrets }),
      hide: (text: string | undefined) => secret = text,
    };
  };
  const withoutSecrets = Object.fromEntries(
    Object.entries(settings).filter(([name]) => !forSecrets.includes(name)),
  );
  const created = given === "created" ? settings : {};
  const isRefused = (
    message: string | undefined,
    text: string,
    how: string,
  ) => {
    assert(
      message !== undefined && errorCodeOf(message) === "settings_invalid",
      `masked: ${how} must refuse settings that would be saved with ***, and said ${message}`,
    );
    // Short ones are also words of the message.
    assert(
      text.length < 12 || !message.includes(text),
      `masked: what ${how} says must not hold the secret`,
    );
  };
  const texts = textsIn(settings);
  assert(texts.length > 0, "masked: the settings have no text to try");
  for (const [path, text] of texts) {
    const where = path.join(".");
    const isForSecrets = forSecrets.includes(path[0]);
    const fresh = host(created);
    fresh.hide(text);
    const said = await fresh.open();
    if (isForSecrets) {
      assertEquals(said, undefined, `masked: ${where} is there for secrets`);
      assert(
        !JSON.stringify([...fresh.records]).includes(text),
        `masked: ${where} must never be saved`,
      );
      continue;
    }
    isRefused(said, text, `open, with a secret in ${where},`);
    // Short ones are also in the names of records.
    assert(
      masks || text.length < 12 || !fresh.everSaved.join().includes(text),
      `masked: ${where} was saved in the clear`,
    );
    assertEquals(
      [...fresh.records.keys()].filter((name) => /settings|secrets/.test(name)),
      [],
      `masked: open, refused for ${where}, must leave no settings`,
    );

    const used = host(created);
    assertEquals(await used.open(), undefined, "masked: open must work");
    const before = structuredClone([...used.records]);
    used.hide(text);
    isRefused(await used.repin(), text, `repin, with a secret in ${where},`);
    assertEquals(
      [...used.records],
      before,
      `masked: repin, refused for ${where}, must change nothing`,
    );
  }
}

/** The same for whatever uses a filler first, when nobody called `open`. */
export async function assertFirstNeverMasked(
  host: SlotHost,
  first: () => Promise<unknown>,
  /** Why it did not answer, when it records that instead of refusing. */
  recorded: () => string | undefined = () => undefined,
): Promise<void> {
  const [[path, text]] = textsIn(host.settings).toSorted(([, a], [, b]) =>
    b.length - a.length
  );
  host.secret = text;
  let said;
  try {
    await first();
    said = recorded();
  } catch (error) {
    said = (error as Error).message;
  }
  assert(
    said?.includes("***") ||
      said !== undefined && errorCodeOf(said) === "settings_invalid",
    `masked: a first run, with a secret in ${
      path.join(".")
    }, must be refused, and said ${said}`,
  );
  assertEquals(
    [...host.records.keys()].filter((name) => name.startsWith("settings-")),
    [],
    "masked: a refused first run must leave no settings",
  );
}
