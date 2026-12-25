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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { z } from "zod";
import type { LedgerContext, WriteContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { masked } from "../testing/masked.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  repinSettings,
  reportsKept,
} from "./settings.ts";

const Schema = z.object({
  block: z.record(z.string(), z.unknown()).optional(),
  names: z.array(z.string()).default([]),
}).strict();

function ledger(globalArgs: Record<string, unknown> = {}) {
  const data = new Map<string, Record<string, unknown>>();
  const swamp = {
    /** Text that swamp masks in whatever it saves. */
    secret: undefined as string | undefined,
    cannotDelete: false,
    /** When each record was saved, if not now. */
    savedAt: new Map<string, Date>(),
    warnings: [] as string[],
  };
  const context = {
    globalArgs,
    definition: { name: "wi-1-marks" },
    readResource: (name: string) => Promise.resolve(data.get(name) ?? null),
    writeResource: (
      _spec: string,
      name: string,
      value: Record<string, unknown>,
    ) => {
      data.set(name, masked(value, swamp.secret) as typeof value);
      return Promise.resolve({ name });
    },
    deleteResource: (name: string) => {
      if (swamp.cannotDelete) return Promise.reject(new Error("no network"));
      data.delete(name);
      return Promise.resolve();
    },
    queryData: () =>
      Promise.resolve(
        [...data.keys()].map((name) => ({
          name,
          createdAt: swamp.savedAt.get(name) ?? new Date(),
        })),
      ),
    logger: { warning: (text: string) => swamp.warnings.push(text) },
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
  const use = () => effectiveSettings(context, Schema);
  return Object.assign(open, { repin, keep, use, data, swamp });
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

const why = async (run: Promise<unknown>) =>
  (await assertRejects(() => run, FactoryError)).message;

Deno.test("settings that would be saved with a mask are never pinned", async () => {
  const secret = "zebra-7731";
  const settings = {
    names: ["a", `x ${secret} y`],
    block: { deep: { [secret]: 1 }, port: "8080" },
  };
  for (const how of ["open", "keep", "repin"] as const) {
    const open = ledger(how === "keep" ? settings : {});
    if (how === "repin") await open({ names: ["first"] });
    const before = structuredClone([...open.data]);
    open.swamp.secret = secret;
    const said = await why(
      how === "keep"
        ? open.keep()
        : how === "open"
        ? open(settings)
        : open.repin(settings),
    );
    assert(said.includes('"names.1"') && said.includes('"block.deep"'), said);
    assert(said.includes("***") && said.includes("[factory:settings_invalid]"));
    assert(!said.includes(secret), said);
    assertEquals([...open.data], before, how);
  }
  // A team may use the text itself.
  const open = ledger();
  open.swamp.secret = secret;
  await open({ names: ["***"] });
  assertEquals((await open.use()).settings.names, ["***"]);
});

Deno.test("settings that were pinned with a mask are refused until a repin", async () => {
  const names = ["a", "x zebra-7731 y"];
  const old = async (saved: string[], version = 1) => {
    const open = ledger({ names });
    await open({ names });
    const record = open.data.get("settings-main")!;
    open.data.set("settings-main", {
      ...record,
      settings: { names: saved },
      settingsVersion: version,
    });
    return open;
  };
  const open = await old(["a", "x *** y"]);
  for (const run of [open.use, () => open({ names })]) {
    const said = await why(run());
    assert(said.includes('"names.1"') && said.includes("repin"), said);
    assert(!said.includes("zebra"), said);
  }
  await open.repin({ names: ["a"] });
  assertEquals((await open.use()).settings.names, ["a"]);
  // Others than masks are somebody else's settings, brought for one run.
  for (const saved of [["b", "x *** y"], ["a", "z *** y"], ["a"]]) {
    assertEquals((await (await old(saved)).use()).settings.names, saved);
  }
  // Where it came from is not known after a repin.
  assertEquals((await (await old(["a", "***"], 2)).use()).settingsVersion, 2);
});

Deno.test("a copy that cannot be removed stops nothing, and goes later", async () => {
  const open = ledger();
  open.swamp.cannotDelete = true;
  await open({ names: ["a"] });
  const [left] = [...open.data.keys()].filter((n) => n !== "settings-main");
  assert(left.startsWith("settings-trial-"));
  assert(open.swamp.warnings[0].includes(left), open.swamp.warnings[0]);
  assertEquals((await open.use()).settings.names, ["a"]);
  open.swamp.cannotDelete = false;
  // A young one may be that of a run that is still going.
  await open({ names: ["a"] });
  assert(open.data.has(left));
  open.swamp.savedAt.set(left, new Date(Date.now() - 3_600_000));
  open.swamp.savedAt.set("settings-main", new Date(0));
  await open({ names: ["a"] });
  assertEquals([...open.data.keys()], ["settings-main"]);
  // Not even then is a masked one pinned.
  const other = ledger();
  Object.assign(other.swamp, { cannotDelete: true, secret: "zebra-7731" });
  await why(other({ names: ["zebra-7731"] }));
  assert(!other.data.has("settings-main"));
  assert(!JSON.stringify([...other.data]).includes("zebra"));
});

Deno.test("openSettings: a refusal names the settings that differ, not their values", async () => {
  const open = ledger();
  await open({ names: ["a"], block: { x: "one" } });
  const said = await why(open({ names: ["a"], block: { x: "two" } }));
  assert(said.includes('These differ: "block"'), said);
  assert(!/one"|two/.test(said) && !said.includes('"names"'), said);
});

Deno.test("a typed *** is not taken for a mask when another run brings an empty text", async () => {
  const Text = z.object({ rule: z.string().default("") });
  const pinned = {
    by: { kind: "person", id: "tester" },
    verified: false,
    settingsVersion: 1,
    settings: { rule: "***" },
    at: "2026-12-24T10:00:00.000Z",
  };
  const use = (globalArgs: Record<string, unknown>) =>
    effectiveSettings({
      globalArgs,
      readResource: () => Promise.resolve(pinned),
    }, Text);
  assertEquals((await use({})).settings, { rule: "***" });
  await assertRejects(() => use({ rule: "secret" }), FactoryError, "***");
});

Deno.test("reportsKept: names what is still there, once, and only after a comparison", async () => {
  const writeResource = (_spec: string, name: string) =>
    Promise.resolve({ name });
  const reported = async (written: string[], named: string[] = []) => {
    const run = reportsKept(async (_args: unknown, context: WriteContext) => {
      for (const name of written) await context.writeResource("s", name, {});
      return { dataHandles: named.map((name) => ({ name })) };
    });
    const { dataHandles } = await run({}, { writeResource });
    return dataHandles.map(({ name }) => name);
  };
  const trial = "settings-trial-1";
  assertEquals(await reported(["a", trial, "b", "a"]), ["a", "b"]);
  assertEquals(await reported([trial, "a", "b"], ["b"]), ["b"]);
  // Nothing was removed, so swamp may take all of it.
  assertEquals(await reported(["a", "b"]), []);
});
