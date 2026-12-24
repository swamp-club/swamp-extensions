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
import { valuesNamed, valuesOf } from "./answer.ts";
import type { DataRecord } from "./context.ts";

const record = (
  text: string,
  createdAt: string,
): DataRecord => ({
  name: "view-main",
  version: 2,
  modelType: "@demo/item",
  createdAt,
  attributes: { text },
});

Deno.test("valuesOf: takes what the answer brings, and asks nothing", async () => {
  const queryData = () => Promise.reject(new Error("asked"));
  const handle = { name: "view-main", version: 2, attributes: { a: 1 } };
  assertEquals(await valuesOf({ queryData }, "wi-1", handle), { a: 1 });
});

Deno.test("valuesOf: without values it reads the very version the answer names", async () => {
  const asked: string[] = [];
  const context = {
    // A record deleted and made again has two of the same number.
    queryData: (query: string) => {
      asked.push(query);
      return Promise.resolve([
        record("new", "2026-12-24T10:00:00Z"),
        record("old", "2026-12-23T10:00:00Z"),
      ]);
    },
    dataRepository: { namespace: "team-a" },
  };
  assertEquals(
    await valuesNamed(
      context,
      'wi-"1"',
      [{ name: "other", version: 7 }, { name: "view-main", version: 2 }],
      "view-main",
    ),
    { text: "new" },
  );
  assertEquals(asked, [
    'modelName == "wi-\\"1\\"" && name == "view-main" && version == 2 && ns == "team-a"',
  ]);
  assertEquals(await valuesNamed(context, "wi-1", [], "view-main"), undefined);
});

Deno.test("valuesOf: a version that cannot be read is an error that names it", async () => {
  for (const context of [{}, { queryData: () => Promise.resolve([]) }]) {
    await assertRejects(
      () => valuesOf(context, "wi-1", { name: "view-main", version: 2 }),
      Error,
      '"wi-1" answered with version 2 of "view-main", which cannot be read here [factory:answer_unreadable]',
    );
  }
});
