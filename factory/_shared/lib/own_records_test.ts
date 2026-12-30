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
import type { DataRecord, RecordsContext } from "./context.ts";
import { ownRecords } from "./own_records.ts";

const record = (modelId: string | undefined, name = "a"): DataRecord => ({
  ...{ name, version: 1, modelType: "@demo/one", modelId },
  ...{ createdAt: "2026-12-30T10:00:00.000Z", attributes: {} },
});
const all = [record("old"), record("new"), record(""), record(undefined)];
const context = (
  find: NonNullable<
    RecordsContext["definitionRepository"]
  >["findByNameGlobal"],
) => ({
  readModelData: () => Promise.resolve(all),
  definitionRepository: { findByNameGlobal: find },
});
const found = (id: string, name: string) =>
  context(() => Promise.resolve({ definition: { id, name } }));

Deno.test("ownRecords: only those of the behavior that has the name now", async () => {
  assertEquals(await ownRecords(found("new", "wi-1"), "wi-1"), {
    id: "new",
    records: [record("new")],
  });
  // That there is one other behavior's does not make it this one's.
  assertEquals((await ownRecords(found("newer", "wi-1"), "wi-1")).records, []);
});

Deno.test("ownRecords: a method knows its own id without looking it up", async () => {
  const own = {
    ...context(() => Promise.reject(new Error("looked up"))),
    definition: { id: "new", name: "wi-1" },
  };
  assertEquals((await ownRecords(own, "wi-1")).id, "new");
  assertEquals((await ownRecords(own, "wi-2")).id, undefined);
});

Deno.test("ownRecords: says so when nobody can tell whose they are", async () => {
  for (
    const [given, why] of [
      [{ readModelData: () => Promise.resolve(all) }, "does not let a method"],
      [context(() => Promise.resolve(null)), "does not know it"],
      [found("", "wi-1"), "does not know it"],
      // A lookup that also takes an id.
      [found("wi-1", "other"), "does not know it"],
      [context(() => Promise.reject(new Error("no rights"))), "no rights"],
    ] as const
  ) {
    const { id, records, unknown } = await ownRecords(given, "wi-1");
    assertEquals([id, records.length], [undefined, all.length]);
    assertStringIncludes(unknown!, why);
  }
});
