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

import { assertEquals, assertRejects } from "@std/assert";
import { z } from "zod";
import type { LedgerContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { keepSettings, openSettings, repinSettings } from "./settings.ts";

const Schema = z.object({
  block: z.record(z.string(), z.unknown()).optional(),
  names: z.array(z.string()).default([]),
}).strict();

function ledger(globalArgs: Record<string, unknown> = {}) {
  const data = new Map<string, Record<string, unknown>>();
  const context = {
    globalArgs,
    definition: { name: "wi-1-marks" },
    readResource: (name: string) => Promise.resolve(data.get(name) ?? null),
    writeResource: (
      _spec: string,
      name: string,
      value: Record<string, unknown>,
    ) => {
      data.set(name, value);
      return Promise.resolve({ name });
    },
  } as unknown as LedgerContext;
  const who = {
    by: { kind: "person" as const, id: "tester" },
    verified: false,
  };
  const open = (settings: Record<string, unknown>, hasEntries = false) =>
    openSettings(context, Schema, () => {}, settings, who, hasEntries);
  const repin = (settings: Record<string, unknown>) =>
    repinSettings(context, Schema, () => {}, settings, who);
  const keep = () => keepSettings(context, Schema, who);
  return Object.assign(open, { repin, keep, data });
}

async function refused(run: Promise<unknown>): Promise<void> {
  assertEquals(
    (await assertRejects(() => run, FactoryError)).code,
    "already_open",
  );
}

Deno.test("openSettings: the order of keys does not make settings different", async () => {
  const open = ledger();
  await open({ names: ["a"], block: { x: 1, y: 2 } });
  await open({ block: { y: 2, x: 1 }, names: ["a"] }, true);
  await refused(open({ names: ["a"], block: { x: [["y", 2]] } }));
});

Deno.test("openSettings: settings from creation, or entries, are already in use", async () => {
  await refused(ledger({ names: ["a"] })({ names: ["b"] }));
  await ledger({ names: ["a"] })({ names: ["a"] });
  await refused(ledger()({ names: ["b"] }, true));
});

Deno.test("openSettings: after a repin, only the settings in force", async () => {
  const opened = ledger();
  await opened({ names: ["a"] });
  const created = ledger({ names: ["a"] });
  for (const open of [opened, created]) {
    await open.repin({ names: ["b"] });
    await open.repin({ names: ["c"] });
    const saved = open.data.get("settings-main");
    for (const names of [["a"], ["b"], []]) await refused(open({ names }));
    assertEquals(await open({ names: ["c"] }), {
      settings: { names: ["c"] },
      settingsVersion: 3,
    });
    assertEquals(open.data.get("settings-main"), saved);
  }
});

Deno.test("openSettings: a record from an older version still opens", async () => {
  const open = ledger();
  await open({ names: ["a"] });
  const saved = open.data.get("settings-main")!;
  open.data.set("settings-main", {
    ...saved,
    settingsVersion: 2,
    settings: { names: ["b"] },
    firstSettings: { names: ["a"] },
  });
  await refused(open({ names: ["a"] }));
  assertEquals((await open({ names: ["b"] })).settingsVersion, 2);
});

Deno.test("openSettings: a refusal says that somebody repinned", async () => {
  const open = ledger();
  await open({ names: ["a"] });
  const said = async () =>
    (await assertRejects(() => open({ names: ["x"] }), FactoryError)).message;
  assertEquals((await said()).includes("(version 1)"), true);
  await open.repin({ names: ["b"] });
  assertEquals((await said()).includes("(version 2, after a repin)"), true);
});

Deno.test("keepSettings: saves what the ledger was created with, once", async () => {
  const created = ledger({ names: ["a"] });
  await created.keep();
  const saved = created.data.get("settings-main");
  assertEquals([saved?.settingsVersion, saved?.settings], [1, {
    names: ["a"],
  }]);
  await created.keep();
  assertEquals(created.data.get("settings-main"), saved);
  // One created with nothing is still to be opened.
  const empty = ledger();
  await empty.keep();
  assertEquals(empty.data.size, 0);
  await empty({ names: ["b"] });
});
