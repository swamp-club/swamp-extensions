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

import { assertEquals } from "@std/assert";
import { watchWorkItems } from "./studio_work_items.ts";
import { type QueryData, runsPredicate } from "./work_item_reads.ts";

// A query over run records' [modelName, version] pairs, as the poll projects
// them.
function pairsQuery(pairs: Array<[string, number]>): QueryData {
  return (_predicate, select) => {
    assertEquals(select, "[modelName, version]");
    return Promise.resolve(pairs.map((p) => [...p]));
  };
}

// --- the poll --------------------------------------------------------------------

Deno.test("studio work items: the poll reads where a watch stands when first asked, tells it once per change, and drops it once no one asks", async () => {
  const records: Array<[string, number]> = [["team-a", 1]];
  const query = pairsQuery(records);
  const told: string[] = [];
  let clock = 0;
  const watch = watchWorkItems(query, (e) => told.push(JSON.stringify(e)), {
    now: () => clock,
    expiryMs: 1000,
  });
  const board = { kind: "work-items" as const, factory: "team" };
  await watch.ask(board, runsPredicate("team"));
  // Written before the first tick, after the ask: still told.
  records[0] = ["team-a", 2];
  await watch.tick();
  assertEquals(told, [JSON.stringify(board)]);
  await watch.tick();
  assertEquals(told.length, 1, "nothing changed");
  records.push(["team-b", 1]);
  await watch.tick();
  assertEquals(told.length, 2, "a work item added");
  // Asked again: one watch, kept alive.
  clock = 900;
  await watch.ask(board, runsPredicate("team"));
  assertEquals(watch.size(), 1);
  clock = 1800;
  await watch.tick();
  assertEquals(watch.size(), 1);
  clock = 2000;
  await watch.tick();
  assertEquals(watch.size(), 0, "not asked for past the expiry");
});

Deno.test("studio work items: a poll whose read fails tells nothing and tries again next time", async () => {
  let fail = false;
  let version = 1;
  const query: QueryData = () =>
    fail
      ? Promise.reject(new Error("datastore down"))
      : Promise.resolve([["team-a", version]]);
  const told: unknown[] = [];
  const watch = watchWorkItems(query, (e) => told.push(e));
  await watch.ask(
    { kind: "work-items", factory: "team" },
    runsPredicate("team"),
  );
  fail = true;
  version = 2;
  await watch.tick();
  assertEquals(told, []);
  fail = false;
  await watch.tick();
  assertEquals(told.length, 1);
});

Deno.test("studio work items: a watch on a read tells when what it reads differs, and takes what the caller just read as where it stands", async () => {
  let now = "a";
  let reads = 0;
  const read = () => {
    reads++;
    return Promise.resolve(now);
  };
  const told: unknown[] = [];
  const watch = watchWorkItems(() => Promise.resolve([]), (e) => told.push(e));
  const event = { kind: "tickets" as const, factory: "team" };
  await watch.askRead(event, "source", read, "a");
  assertEquals(reads, 0);
  await watch.tick();
  assertEquals(told, []);
  now = "b";
  await watch.tick();
  assertEquals(told, [event]);
  // Asked again under the same id: one watch.
  await watch.askRead(event, "source", read);
  assertEquals(watch.size(), 1);
});

Deno.test("studio work items: a watch's first read can go through its own query, and the poll through the watch's", async () => {
  const asked: string[] = [];
  const polled: string[] = [];
  const answer: QueryData = () => Promise.resolve([["team-a", 1]]);
  const watch = watchWorkItems(
    (p) => {
      polled.push(p);
      return answer(p);
    },
    () => {},
    {
      askQuery: (p) => {
        asked.push(p);
        return answer(p);
      },
    },
  );
  await watch.ask(
    { kind: "work-items", factory: "team" },
    runsPredicate("team"),
  );
  assertEquals([asked.length, polled.length], [1, 0]);
  await watch.tick();
  assertEquals([asked.length, polled.length], [1, 1]);
});
