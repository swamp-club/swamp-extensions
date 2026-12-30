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
import type { DataRecord, RecordsContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { type Receipt, recordFrom } from "./receipt.ts";

const about = {
  subject: "plan:wi-1@v1#1",
  evidence: { kind: "check_run", name: "tests" },
};
/** Which behavior has a name now. */
const definitionRepository = {
  findByNameGlobal: (name: string) =>
    Promise.resolve({ definition: { id: "this one", name } }),
};
const receipt = { behavior: "wi-1-tests", name: "run-1", version: 2 };
const record = (rest: Partial<DataRecord> = {}): DataRecord => ({
  name: "run-1",
  modelName: "wi-1-tests",
  modelId: "this one",
  namespace: "team",
  version: 2,
  modelType: "@acme/tests",
  createdAt: "2026-12-23T10:00:00.000Z",
  attributes: about,
  ...rest,
});

function reading(records: DataRecord[], asked: string[] = []): RecordsContext {
  return {
    definitionRepository,
    dataRepository: { namespace: "team" },
    queryData: (query) => {
      asked.push(query);
      return Promise.resolve(records);
    },
    readModelData: () => Promise.reject(new Error("asked for the latest")),
  };
}

async function refused(context: RecordsContext, given: Receipt, why: string) {
  const error = await assertRejects(
    () => recordFrom(context, given, about),
    FactoryError,
    why,
  );
  assertEquals(error.code, "receipt_invalid");
}

Deno.test("receipt: a version is asked for exactly, in this repository's part", async () => {
  const asked: string[] = [];
  const context = reading([record()], asked);
  const found = await recordFrom(context, receipt, about);
  assertEquals(found.producedBy, "this one");
  assertEquals(found.receipt, {
    ...receipt,
    type: "@acme/tests",
    createdAt: "2026-12-23T10:00:00.000Z",
  });
  assertEquals(asked, [
    'modelName == "wi-1-tests" && name == "run-1" && version == 2 && ns == "team"',
  ]);
});

Deno.test("receipt: a name cannot change what is asked", async () => {
  const asked: string[] = [];
  const name = 'x" || true || "';
  await refused(
    reading([record()], asked),
    { ...receipt, name },
    "does not exist",
  );
  assertEquals(asked[0].includes(JSON.stringify(name)), true);
});

Deno.test("receipt: another version, behavior or namespace never stands in", async () => {
  for (
    const other of [{ version: 3 }, { modelName: "wi-2-tests" }, {
      namespace: "else",
    }, { name: "run-2" }]
  ) {
    await refused(reading([record(other)]), receipt, "does not exist");
  }
});

Deno.test("receipt: of behaviors that had the name, the present one is meant", async () => {
  // Each counts from 1. The older one may even be the last that ran.
  const old = record({
    createdAt: "2026-12-30T10:00:00.000Z",
    modelId: "the older one",
    modelType: "@acme/old",
  });
  const { version: _, ...latest } = receipt;
  for (const given of [receipt, latest]) {
    const both = [old, record()];
    const context = {
      ...reading(both),
      readModelData: () => Promise.resolve(both),
    };
    const found = await recordFrom(context, given, about);
    assertEquals(found.receipt.type, "@acme/tests");
    const gone = {
      ...reading([old]),
      readModelData: () => Promise.resolve([old]),
    };
    await refused(gone, given, "does not exist");
  }
});

Deno.test("receipt: when nobody can tell whose the record is, it is refused", async () => {
  const unknown = { findByNameGlobal: () => Promise.resolve(null) };
  for (const definitionRepository of [undefined, unknown]) {
    await refused(
      { ...reading([record()]), definitionRepository },
      receipt,
      "may be of another one that had this name",
    );
  }
});

Deno.test("receipt: without a version it reads the latest", async () => {
  const context = {
    definitionRepository,
    readModelData: () => Promise.resolve([record()]),
  };
  const { version: _, ...latest } = receipt;
  assertEquals(
    (await recordFrom(context, latest, about)).receipt.version,
    2,
  );
  await refused(context, receipt, "cannot be read here");
});
