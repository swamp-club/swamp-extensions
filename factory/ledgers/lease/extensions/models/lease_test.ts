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

import { assertEquals, assertStringIncludes } from "@std/assert";
import {
  assertResourceConformance,
  codeOf,
  later,
} from "../../../../_shared/testing/resource_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { model } from "./lease.ts";

const NAME = "lease-acme-42";

async function setUp(settings: Record<string, unknown> = {}, name = NAME) {
  const item = new RealItem("wi-1", { leases: [NAME] });
  const subject = await item.advance("plan", "v1");
  const host = new LedgerHost(model, name, settings, item);
  const call = (method: string, args: Record<string, unknown> = {}) =>
    host.run({ method, arguments: args });
  return {
    item,
    host,
    call,
    subject,
    acquire: (args: Record<string, unknown> = {}) =>
      call("acquire", { subject, ...args }),
    last: () => host.data.get("lease-main") as Record<string, unknown>,
  };
}

Deno.test("lease: conforms, with the real item", () =>
  assertResourceConformance({
    model,
    name: NAME,
    settings: { breakWhen: "true", term: 5 },
    minutes: 5,
    stricterSettings: { breakWhen: "false" },
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      { settings: { breakWhen: "nobody" }, code: "rule_invalid" },
      { settings: { term: 20, maxHold: 10 }, code: "settings_invalid" },
      { settings: { workspace: { path: "work/x" } }, code: "settings_invalid" },
    ],
    item: (id) => new RealItem(id, { leases: [NAME] }),
  }));

Deno.test("lease: is named after what it is for", async () => {
  for (const name of ["acme-42", "lease-", "lease-Acme", "lease-a_b"]) {
    const { call, acquire, host } = await setUp({}, name);
    assertEquals(await codeOf(acquire()), "note_name_invalid", name);
    assertEquals(
      await codeOf(call("open", { settings: {} })),
      "note_name_invalid",
      name,
    );
    assertEquals(host.data.size, 0);
  }
});

Deno.test("lease: a workspace has one name, and is never looked at", async () => {
  const allows = async (workspace: Record<string, unknown>) => {
    const { call } = await setUp();
    return await codeOf(call("open", { settings: { workspace } }));
  };
  for (
    const workspace of [
      { path: "work/acme-42" },
      { path: "acme-42" },
      { path: "/srv/work/acme-42", worker: "builder-1" },
    ]
  ) assertEquals(await allows(workspace), undefined, workspace.path);
  for (
    const workspace of [
      { path: "work/acme-43" },
      { path: "work/acme-42/" },
      { path: "work/./acme-42" },
      { path: "../acme-42" },
      { path: "work//acme-42" },
      { path: "work\\..\\other/acme-42" },
      { path: "/" },
      { path: "work/acme-42", worker: "builder-1" },
    ]
  ) assertEquals(await allows(workspace), "settings_invalid", workspace.path);
});

Deno.test("lease: its answer has the turn and the workspace it was leased with", async () => {
  const workspace = { path: "/srv/acme-42", worker: "builder-1" };
  const { call, acquire, last, subject } = await setUp({ workspace });
  await acquire({ by: { kind: "agent", id: "claude" } });
  assertEquals(
    [last().turn, last().workspace, last().item, last().by],
    [1, workspace, "wi-1", { kind: "agent", id: "claude" }],
  );
  await call("repin", { settings: {} });
  await call("renew", { subject, turn: 1 });
  assertEquals(last().workspace, workspace);
});

Deno.test("lease: nobody keeps it longer than maxHold", async () => {
  const { call, acquire, last, subject } = await setUp({
    term: 10,
    maxHold: 15,
  });
  await acquire();
  const since = Date.parse(String(last().since));
  const mine = { subject, turn: 1 };
  await later(9, () => call("renew", mine));
  assertEquals(Date.parse(String(last().until)) - since, 15 * 60_000);
  await later(16, async () => {
    assertEquals(await codeOf(call("renew", mine)), "lease_too_long");
    await acquire();
    assertEquals(last().turn, 2);
  });
});

Deno.test("lease: nobody breaks it until a rule says who", async () => {
  const { call, acquire, host } = await setUp();
  await acquire();
  const before = JSON.stringify([...host.data]);
  assertEquals(await codeOf(call("break", { reason: "x" })), "not_allowed");
  assertEquals(JSON.stringify([...host.data]), before);
});

Deno.test("lease: who breakWhen names breaks it, with a reason", async () => {
  const { call, acquire, item, last, subject } = await setUp({
    breakWhen: 'actor.initiatedBy in ["user:tester"] && actor.kind != "agent"',
  });
  assertEquals(await codeOf(call("break", { reason: "x" })), "lease_lost");
  await acquire();
  // It has run out, so there is nobody to take it from.
  await later(11, async () => {
    assertEquals(await codeOf(call("break", { reason: "x" })), "lease_lost");
  });
  const agent = { kind: "agent", id: "claude" };
  assertEquals(
    await codeOf(call("break", { reason: "mine", by: agent })),
    "not_allowed",
  );
  await call("break", { reason: "The worker hangs" });
  const { cause, reason } = last().ended as Record<string, unknown>;
  assertEquals([cause, reason], ["broken", "The worker hangs"]);
  const note = item.noteOf(NAME, "plan")?.summary as {
    held: boolean;
    ended: { cause: string };
  };
  assertEquals([note.held, note.ended.cause], [false, "broken"]);
  assertEquals(await codeOf(call("renew", { subject, turn: 1 })), "lease_lost");
});

Deno.test("lease: breakWhen can read who holds it", async () => {
  const { call, acquire } = await setUp({
    breakWhen: 'holder.item == "wi-2" || actor.initiatedBy == "user:sam"',
  });
  await acquire();
  assertEquals(await codeOf(call("break", { reason: "x" })), "not_allowed");
});

Deno.test("lease: every end is kept, with why the item took no note", async () => {
  const { host, call, acquire, item, last, subject } = await setUp({
    breakWhen: "true",
  });
  await acquire();
  await call("release", { subject, turn: 1 });
  await acquire();
  await later(11, () => acquire());
  await later(12, () => call("renew", { subject, turn: 3 }));
  await later(25, () => call("renew", { subject, turn: 3 }));
  assertEquals((last().lapsed as string[]).length, 1);
  await call("break", { reason: "stuck" });
  await acquire();
  await item.advance("plan", "v2");
  await call("release", { subject, turn: 4 });
  assertStringIncludes(String(last().noteRefused), "is not the current plan");
  await call("show");
  const view = host.data.get("view-main") as {
    state: string;
    resource: string;
    turns: { turn: number; ended: { cause: string } }[];
  };
  assertEquals([view.state, view.resource], ["free", "acme-42"]);
  assertEquals(view.turns.map(({ turn, ended }) => [turn, ended.cause]), [
    [4, "released"],
    [3, "broken"],
    [2, "expired"],
    [1, "released"],
  ]);
});

Deno.test("lease: a damaged record stops it instead of freeing it", async () => {
  const { host, acquire } = await setUp();
  await acquire();
  host.data.set("lease-main", { turn: "?" });
  assertEquals(await codeOf(acquire()), "data_invalid");
});

Deno.test("lease: acquire writes its own turn last, also when it takes over", async () => {
  const written: string[] = [];
  const leases = [NAME];
  const [first, second] = ["wi-1", "wi-2"].map((id) =>
    new RealItem(id, { leases })
  );
  const host = new LedgerHost(model, NAME, {}, first);
  const acquire = async (item: RealItem) => {
    Object.assign(host, { item });
    const subject = await item.advance("plan", "v1");
    await host.run({ method: "acquire", arguments: { subject } });
  };
  await acquire(first);
  const set = host.data.set.bind(host.data);
  host.data.set = (name, data) => {
    written.push(`${name} ${data.turn}`);
    return set(name, data);
  };
  // The first holder's item is not there to be told.
  await later(11, () => acquire(second));
  assertEquals(written, [
    "turn-1 1",
    "turn-1 1",
    "lease-main 2",
    "lease-main 2",
  ]);
});
