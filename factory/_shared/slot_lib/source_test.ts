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

import { assertEquals } from "@std/assert";
import type { DataRecord, RecordsContext } from "../lib/context.ts";
import { idOf } from "../testing/ledger_host.ts";
import { findUndelivered, type SourceContext } from "./source.ts";

const SOURCE = "alerts";
const NOW = new Date().toISOString();
const row = (
  name: string,
  modelId: string,
  attributes: Record<string, unknown>,
): DataRecord => ({
  ...{ name, version: 1, modelType: "@demo/any", modelId, createdAt: NOW },
  attributes,
});
const intake = (item: string, modelId = idOf(SOURCE)) =>
  row(`intake-${item}`, modelId, {
    ...{ item, correlation: "disk", seq: 2, at: NOW },
    ...{ signals: {}, seen: [], events: [] },
  });
const reported = (seq: number, modelId: string) =>
  row("reported-main", modelId, { seq });

/** The items to hand on again, by what there is under each name. */
async function undelivered(
  records: Record<string, DataRecord[]>,
  knows: (name: string) => boolean = () => true,
): Promise<string[]> {
  let items: { item: string }[] = [];
  const context = {
    definition: { id: idOf(SOURCE), name: SOURCE },
    readModelData: (name: string) => Promise.resolve(records[name] ?? []),
    definitionRepository: {
      findByNameGlobal: (name: string) =>
        Promise.resolve(
          knows(name) ? { definition: { id: idOf(name), name } } : null,
        ),
    },
    writeResource: (_: string, name: string, data: Record<string, unknown>) => {
      items = data.items as typeof items;
      return Promise.resolve({ name });
    },
  } as unknown as SourceContext & RecordsContext;
  await findUndelivered(context, "look", { minutes: 60, limit: 50 });
  return items.map(({ item }) => item);
}

Deno.test("undelivered: only what its own ledger has not reported", async () => {
  const LEDGER = "wi-1-signals";
  const [own, older] = [idOf(LEDGER), "the older one"];
  const come = { [SOURCE]: [intake("wi-1")] };
  assertEquals(
    await undelivered({ ...come, [LEDGER]: [reported(2, own)] }),
    [],
  );
  assertEquals(
    await undelivered({ ...come, [LEDGER]: [reported(1, own)] }),
    ["wi-1"],
  );
  // Another ledger had the name, and what it reported is not this one's.
  assertEquals(
    await undelivered({ ...come, [LEDGER]: [reported(2, older)] }),
    ["wi-1"],
  );
  // One of another checkout: it would be handed on for ever.
  const here = (name: string) => name !== LEDGER;
  assertEquals(
    await undelivered({ ...come, [LEDGER]: [reported(2, own)] }, here),
    [],
  );
  // When nobody can tell which it is, twice is better than never.
  const both = [reported(2, older), reported(1, own)];
  assertEquals(
    await undelivered({ ...come, [LEDGER]: both }, here),
    ["wi-1"],
  );
  // One of them was cut off before it reported anything.
  const begun = [reported(2, older), row("state-main", own, {})];
  assertEquals(
    await undelivered({ ...come, [LEDGER]: begun }, here),
    ["wi-1"],
  );
});

Deno.test("undelivered: nothing of a source that had the name before", async () => {
  assertEquals(
    await undelivered({ [SOURCE]: [intake("wi-1", "the older one")] }),
    [],
  );
});
