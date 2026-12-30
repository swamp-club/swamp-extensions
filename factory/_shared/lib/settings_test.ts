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
    /** Whether it knows a secret, and saves it as it is. */
    clear: false,
    /** Whether it gives a run no way to ask. */
    cannotTell: false,
    /** Whether what it gives a run to ask with has no such function. */
    cannotAsk: false,
    cannotDelete: false,
    /** When each record was saved, if not now. */
    savedAt: new Map<string, Date>(),
    warnings: [] as string[],
    everSaved: "",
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
      const saved = swamp.clear ? value : masked(value, swamp.secret);
      data.set(name, saved as typeof value);
      swamp.everSaved += JSON.stringify(saved);
      return Promise.resolve({ name });
    },
    deleteResource: (name: string) => {
      if (swamp.cannotDelete) return Promise.reject(new Error("no network"));
      data.delete(name);
      return Promise.resolve();
    },
    get redactor() {
      if (swamp.cannotTell) return undefined;
      if (swamp.cannotAsk) return {} as never;
      // One that knows nothing leaves it to the copy that is compared.
      const known = swamp.clear ? swamp.secret : undefined;
      return { redact: (text: string) => masked(text, known) };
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

Deno.test("a secret that swamp would save in the clear is never saved, not even in a copy", async () => {
  const secret = "zebra-7731";
  const settings = { names: ["a", `x ${secret} y`], block: { [secret]: 1 } };
  for (const how of ["open", "keep", "repin"] as const) {
    const open = ledger(how === "keep" ? settings : {});
    if (how === "repin") await open({ names: ["first"] });
    Object.assign(open.swamp, { secret, clear: true });
    const said = await why(
      how === "keep"
        ? open.keep()
        : how === "open"
        ? open(settings)
        : open.repin(settings),
    );
    assert(said.includes('"names.1"') && said.includes('"block"'), said);
    assert(!(said + open.swamp.everSaved).includes(secret), how);
  }
  const open = ledger();
  Object.assign(open.swamp, { secret, clear: true });
  await open({ names: ["a"] });
  assertEquals((await open.use()).settings.names, ["a"]);
  // One that was only created with it has saved nothing yet.
  const created = ledger(settings);
  Object.assign(created.swamp, { secret, clear: true });
  assert((await why(created(settings))).startsWith("Settings are refused"));
});

Deno.test("settings with a text are refused where nobody can tell a vault's", async () => {
  for (const how of ["open", "keep", "repin"] as const) {
    const open = ledger(how === "keep" ? { names: ["a"] } : {});
    if (how === "repin") await open({ names: ["first"] });
    open.swamp.cannotTell = true;
    const before = open.swamp.everSaved;
    const said = await why(
      how === "keep"
        ? open.keep()
        : how === "open"
        ? open({ names: ["a"] })
        : open.repin({ names: ["a"] }),
    );
    assert(said.includes("no way to tell"), said);
    assertEquals(open.swamp.everSaved, before, how);
  }
  // Without a text there is nothing to tell.
  const open = ledger();
  open.swamp.cannotTell = true;
  await open({ names: [], block: { port: 1 } });
});

Deno.test("a number or a switch from a vault is refused, and one that only looks like it is not", async () => {
  for (const [secret, value] of [["8443", 8443], ["true", true]] as const) {
    const open = ledger();
    Object.assign(open.swamp, { secret, clear: true });
    const said = await why(open({ block: { deep: { value } } }));
    assert(said.includes('"block.deep.value"'), said);
  }
  const open = ledger();
  Object.assign(open.swamp, { secret: "443", clear: true });
  await open({ block: { port: 8443 } });
});

Deno.test("a secret that was saved in the clear is refused until a repin", async () => {
  const names = ["a", "x zebra-7731 y"];
  const open = ledger({ names });
  await open({ names });
  Object.assign(open.swamp, { secret: "zebra-7731", clear: true });
  for (const run of [open.use, () => open({ names })]) {
    const said = await why(run());
    assert(said.includes('"names.1"') && said.includes("in the clear"), said);
    assert(said.includes("repin") && !said.includes("zebra"), said);
  }
  // One that got them from `open` only meets them there.
  const opened = ledger();
  await opened({ names });
  Object.assign(opened.swamp, { secret: "zebra-7731", clear: true });
  assert((await why(opened({ names }))).includes("in the clear"));
  await open.repin({ names: ["a"] });
  assertEquals((await open.use()).settings.names, ["a"]);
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

Deno.test("a refusal over a vault's text says what to do when it is no secret", async () => {
  const advice = "If it isn't a secret, take that read out of the run";
  const names = ["dev-7731"];
  const known = { secret: "dev-7731", clear: true };
  const fresh = ledger();
  Object.assign(fresh.swamp, known);
  const pinned = ledger({ names });
  await pinned({ names });
  Object.assign(pinned.swamp, known);
  for (
    const run of [
      () => fresh({ names }),
      () => fresh.repin({ names }),
      () => pinned.use(),
    ]
  ) {
    const said = await why(run());
    assert(said.includes(advice) && said.includes('"names.0"'), said);
  }
});

Deno.test("a position in a list is not compared with a vault's values", async () => {
  const names = Array.from({ length: 121 }, () => "a");
  const known = { secret: "120", clear: true };
  const open = ledger();
  Object.assign(open.swamp, known);
  await open({ names });
  assertEquals((await open.use()).settings.names, names);
  // One that somebody chose is, and so is what stands in a list.
  for (const settings of [{ block: { 120: "a" } }, { names: ["a", "120"] }]) {
    const other = ledger();
    Object.assign(other.swamp, known);
    const said = await why(other(settings));
    assert(said.startsWith("Settings are refused"), said);
  }
});

Deno.test("where swamp gives no way to ask, nothing fails with a TypeError", async () => {
  const saved = ledger({ names: ["a"] });
  await saved({ names: ["a"] });
  saved.swamp.cannotAsk = true;
  // A run that only reads what was saved goes on.
  assertEquals((await saved.use()).settings.names, ["a"]);
  const said = await why(saved.repin({ names: ["b"] }));
  assert(said.includes("no way to tell"), said);
  const open = ledger();
  open.swamp.cannotAsk = true;
  await open({ names: [], block: { port: 1 } });
});
