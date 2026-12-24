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
import { RealItem } from "../../ledgers/item/testing/suite_item.ts";
import type { ReadContext, WriteContext } from "../lib/context.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { SlotHost } from "./slot_host.ts";

const Listed = z.object({ names: z.array(z.string()) });

/** Adds a name to a list it keeps, or saves a view that only looks at it. */
const keeper = (kind: "read" | "write"): LedgerModel => ({
  type: "@demo/keeper",
  globalArguments: z.object({}),
  resources: { listed: { schema: Listed } },
  methods: {
    add: {
      kind,
      arguments: z.object({ name: z.string() }),
      execute: async (
        { name }: { name: string },
        context: ReadContext & WriteContext,
      ) => {
        const kept = await context.readResource("listed-main");
        const names = kept ? Listed.parse(kept).names : [];
        await context.writeResource("listed", "listed-main", {
          names: [...names, name],
        });
      },
    },
    show: {
      kind: "read",
      arguments: z.object({}),
      execute: async (_args: never, context: ReadContext & WriteContext) => {
        const kept = await context.readResource("listed-main");
        await context.writeResource(
          "listed",
          "view-main",
          kept ?? {
            names: [],
          },
        );
      },
    },
  },
});

const hosts = {
  LedgerHost: (kind: "read" | "write") => {
    const host = new LedgerHost(
      keeper(kind),
      "wi-1-keeper",
      {},
      new RealItem("wi-1"),
    );
    return {
      run: (method: string, args: Record<string, unknown> = {}) =>
        host.run({ method, arguments: args }),
      saved: (name: string) => host.data.get(name),
    };
  },
  SlotHost: (kind: "read" | "write") => {
    const host = new SlotHost("keeper", { model: keeper(kind), settings: {} });
    return {
      run: (method: string, args: Record<string, unknown> = {}) =>
        host.run(method, args),
      saved: (name: string) => host.records.get(name)?.attributes,
    };
  },
};

for (const [name, host] of Object.entries(hosts)) {
  Deno.test(`${name}: refuses a read that saves what it has read`, async () => {
    const wrong = host("read");
    await assertRejects(
      () => wrong.run("add", { name: "a" }),
      Error,
      'this one saves "listed-main", which it has read. Make it a write',
    );
    assertEquals(wrong.saved("listed-main"), undefined);
  });

  Deno.test(`${name}: lets a write do so, and a read save a view`, async () => {
    const right = host("write");
    await right.run("add", { name: "a" });
    await right.run("add", { name: "b" });
    await right.run("show");
    await right.run("show");
    assertEquals(right.saved("view-main"), { names: ["a", "b"] });
  });
}
