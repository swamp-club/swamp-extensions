// Copyright (C) 2026 System Initiative, Inc.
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

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { advance, expectedOf, recordDispatch, start } from "./run_ops.ts";
import type { RunRecord } from "./run_record.ts";
import { stalePinsLines, stalePinsOf } from "./stale_pins.ts";
import {
  ALICE,
  PASS,
  smallDefinition,
  TEST_TRACKER,
  testEnv,
} from "./test_support.ts";

const DEFINITION = smallDefinition();

function item(key: string, digest: string): RunRecord {
  const run = start(
    DEFINITION,
    { key, tracker: TEST_TRACKER, factory: "team", definitionDigest: digest },
    ALICE,
    testEnv(),
  );
  return { ...run, definition: { digest, version: 1 } };
}

Deno.test("stale pins: active items on another digest, each with whether repin would refuse", async () => {
  const env = testEnv();
  const current = item("a-current", "sha256:new");
  const stale = item("b-stale", "sha256:old");
  const open = recordDispatch(
    item("c-open", "sha256:old"),
    DEFINITION,
    expectedOf(item("c-open", "sha256:old")),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(open.ok);
  const finishing = item("d-done", "sha256:old");
  const done = await advance(
    finishing,
    DEFINITION,
    expectedOf(finishing),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(done.ok);
  const list = stalePinsOf(
    "team",
    [current, stale, open.run, done.run],
    DEFINITION,
    "sha256:new",
    [],
    env,
  );
  assertEquals(list.items.map((i) => i.key), ["b-stale", "c-open"]);
  assertEquals(list.repinnable, ["b-stale"]);
  assertEquals(list.byKey, {
    "b-stale": { stage: "write", cycle: 1, era: stale.era },
  });
  assertStringIncludes(list.items[1].refusal ?? "", "still open");
  assertEquals(list.items.map((i) => i.heldBy), [null, null]);
  const lines = stalePinsLines(list).join("\n");
  assertStringIncludes(lines, "2 active work items on an older definition");
  assertStringIncludes(lines, "b-stale: stage 'write' cycle 1");
  assertStringIncludes(lines, "repin would refuse: dispatch(es) 1");
  assertStringIncludes(lines, "@swamp/stagecraft/repin");
});

Deno.test("stale pins: none stale says so and suggests nothing", () => {
  const list = stalePinsOf(
    "team",
    [item("a", "sha256:new")],
    DEFINITION,
    "sha256:new",
    [],
    testEnv(),
  );
  assertEquals(list.items, []);
  assertEquals(stalePinsLines(list), [
    `factory 'team': no active work items on an older definition than its ` +
    `current one (sha256:new), as of ${list.asOf}`,
  ]);
});

Deno.test("stale pins: a copy whose upgraded form is the current definition is not stale", () => {
  const list = stalePinsOf(
    "team",
    [item("a", "sha256:old-format")],
    DEFINITION,
    "sha256:new",
    [],
    testEnv(),
    new Set(["sha256:old-format"]),
  );
  assertEquals(list.items, []);
});
