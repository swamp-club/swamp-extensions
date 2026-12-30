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

import { assertEquals, assertStringIncludes } from "jsr:@std/assert@1.0.19";
import { report } from "./glibchit_report.ts";
import {
  POSTGRES_17_2,
  POSTGRES_LISTS,
  statusFrom,
} from "../models/_lib/fixture_test_helpers.ts";
import type { Status } from "../models/_lib/schemas.ts";

function context(statuses: Status[], modelType = "@swamp/cve/glibchit") {
  const byName = new Map(statuses.map((s) => [s.target, s]));
  return {
    modelType,
    modelId: "m1",
    methodName: "scan",
    dataHandles: [
      ...statuses.map((s) => ({
        specName: "status",
        name: s.target,
        version: "1",
      })),
      { specName: "log", name: "ignored-log", version: "1" },
    ],
    dataRepository: {
      getContent: (_t: string, _m: string, name: string) => {
        const s = byName.get(name);
        return Promise.resolve(
          s ? new TextEncoder().encode(JSON.stringify(s)) : null,
        );
      },
    },
  };
}

const vulnerable = statusFrom(POSTGRES_17_2, POSTGRES_LISTS, "postgres:17.2");
const patched = statusFrom(
  POSTGRES_17_2,
  { ...POSTGRES_LISTS, PKG_VERSION: ["2.36-9+deb12u15"] },
  "postgres:17.7",
);

Deno.test("the report leads with vulnerable targets and counts verdicts", async () => {
  const r = await report.execute(context([patched, vulnerable]));
  assertStringIncludes(
    r.markdown,
    "2 target(s) scanned — 1 vulnerable, 1 not vulnerable, 0 unknown",
  );
  const table = r.markdown.split("\n").filter((l) =>
    l.startsWith("| postgres")
  );
  assertStringIncludes(table[0], "postgres:17.2");
  assertStringIncludes(table[0], "**VULNERABLE**");
  assertStringIncludes(r.markdown, "## Recommendations");
  assertStringIncludes(r.markdown, "no-new-privileges");
  const json = r.json as Array<{ target: string; verdict: string }>;
  assertEquals(json.map((j) => j.verdict), ["vulnerable", "not-vulnerable"]);
});

Deno.test("the report ignores other model types and empty runs", async () => {
  const other = await report.execute(
    context([vulnerable], "@swamp/cve/sshole"),
  );
  assertEquals(other.markdown, "");
  const empty = await report.execute(context([]));
  assertEquals(empty.markdown, "");
});
