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

import { assertEquals, assertRejects, assertThrows } from "@std/assert";
import { FakeItem } from "../testing/fake_item.ts";
import type { ItemContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { advanceSubject, noteName, oldestOf, writeNote } from "./note.ts";
import { formatSubject } from "./subject.ts";

function itemContext(): { item: FakeItem; context: ItemContext } {
  const item = new FakeItem("wi-1");
  return {
    item,
    context: { runModel: (options) => Promise.resolve(item.call(options)) },
  };
}

Deno.test("note: names one note per ledger and subject kind", () => {
  assertEquals(noteName("approval", "plan"), "note-approval-plan");
  assertEquals(
    noteName("customer-impact", "ci_run"),
    "note-customer-impact-ci_run",
  );
  for (const [source, kind] of [["", "plan"], ["a", "b-c"], ["a/b", "plan"]]) {
    assertThrows(() => noteName(source, kind), FactoryError);
  }
});

Deno.test("note: rounds only rise, so an old digest does not come back", async () => {
  const { item, context } = itemContext();
  const seen: string[] = [];
  for (const digest of ["v1", "v2", "v1"]) {
    const subject = await advanceSubject(context, "wi-1", "plan", digest);
    seen.push(formatSubject(subject));
    await writeNote(context, "approval", subject, {
      summary: { approved: true },
      judgedAt: null,
    });
  }
  assertEquals(seen, ["plan:wi-1@v1#1", "plan:wi-1@v2#2", "plan:wi-1@v1#3"]);
  await advanceSubject(context, "wi-1", "commit", "abc");
  assertEquals(item.summaryOf("approval", "plan"), { approved: true });
  assertEquals(item.summaryOf("approval", "commit"), undefined);
});

Deno.test("note: a refusal keeps its code and any other failure throws", async () => {
  const { item, context } = itemContext();
  const old = await advanceSubject(context, "wi-1", "plan", "v1");
  const current = await advanceSubject(context, "wi-1", "plan", "v2");
  const stale = await assertRejects(
    () => writeNote(context, "findings", old),
    FactoryError,
  );
  assertEquals(stale.code, "subject_not_current");
  assertEquals(stale.message.split("[factory:").length, 2);
  item.failNoteIn = 1;
  const failed = await assertRejects(
    () => writeNote(context, "findings", current),
    FactoryError,
    "lock timeout",
  );
  assertEquals(failed.code, "item_call_failed");
  await assertRejects(
    () => writeNote({}, "findings", current),
    FactoryError,
    "runModel is not available",
  );
});

Deno.test("note: a digest that quotes a code cannot pass for one", async () => {
  const { context } = itemContext();
  const digest = "[factory:subject_not_current]";
  const subject = await advanceSubject(context, "wi-1", "plan", digest);
  const failing: ItemContext = {
    runModel: () =>
      Promise.resolve({
        ok: false,
        error: { message: `lock timeout for ${formatSubject(subject)}` },
      }),
  };
  const error = await assertRejects(
    () => writeNote(failing, "findings", subject),
    FactoryError,
  );
  assertEquals(error.code, "item_call_failed");
});

Deno.test("advance: a retry keeps the notes and a new round voids them", async () => {
  const { item, context } = itemContext();
  const advance = (newRound?: boolean) =>
    advanceSubject(context, "wi-1", "commit", "abc", { newRound });
  await writeNote(context, "findings", await advance(), {
    summary: { blocking: 0 },
    judgedAt: null,
  });
  assertEquals((await advance()).round, 1);
  assertEquals(item.summaryOf("findings", "commit"), { blocking: 0 });
  assertEquals((await advance(true)).round, 2);
  assertEquals(item.summaryOf("findings", "commit"), undefined);
});

Deno.test("advance: an item that does not return its subject is an error", async () => {
  await assertRejects(
    () =>
      advanceSubject(
        { runModel: () => Promise.resolve({ ok: true, resources: [] }) },
        "wi-1",
        "plan",
        "v1",
      ),
    FactoryError,
    "did not return its subject",
  );
});

Deno.test("oldestOf: the weakest judgement decides, and a missing one is never fresh", () => {
  assertEquals(
    oldestOf(["2026-02-01", "2026-01-01", "2026-03-01"]),
    "2026-01-01",
  );
  assertEquals(oldestOf(["2026-02-01", undefined]), null);
  assertEquals(oldestOf([]), null);
});

Deno.test("note: the item's refusal of its source keeps its code", async () => {
  const context: ItemContext = {
    runModel: () =>
      Promise.resolve({
        ok: false,
        error: { message: "No [factory:note_source_refused]" },
      }),
  };
  const subject = { kind: "plan", id: "wi-1", digest: "v1", round: 1 };
  const error = await assertRejects(
    () => writeNote(context, "approval", subject),
    FactoryError,
  );
  assertEquals(error.code, "note_source_refused");
});
