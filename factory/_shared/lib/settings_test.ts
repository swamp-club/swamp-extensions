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
import { openSettings } from "./settings.ts";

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
  return (settings: Record<string, unknown>, hasEntries = false) =>
    openSettings(context, Schema, () => {}, settings, {
      by: { kind: "person", id: "tester" },
      verified: false,
    }, hasEntries);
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
