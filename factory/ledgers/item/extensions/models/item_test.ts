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
import { RealItem } from "../../testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./item.ts";

const JUDGEMENT = {
  summary: { blocking: 0 },
  judgedAt: "2026-12-22T10:00:00.000Z",
};

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

const fieldsSchema = {
  version: "1",
  schema: {
    type: "object",
    properties: {
      lane: { type: "string", enum: ["fast", "slow"] },
      size: { type: "integer" },
    },
    required: ["lane"],
    additionalProperties: false,
  },
};

Deno.test("item: every method that writes needs a process", async () => {
  const item = new RealItem("wi-1", {}, null);
  const calls: Record<string, Record<string, unknown>> = {
    open: { title: "t" },
    advance: { kind: "plan", digest: "v1" },
    note: { source: "findings", subject: "plan:wi-1@v1#1" },
    link: { rel: "child", to: "wi-2" },
    set_field: { name: "lane", value: "fast" },
  };
  const writing = Object.entries(model.methods)
    .filter(([, method]) => !("kind" in method)).map(([name]) => name);
  assertEquals(Object.keys(calls).sort(), writing.sort());
  for (const [method, args] of Object.entries(calls)) {
    await refused(item.run(method, args), "process_missing");
  }
  assertEquals(item.data.size, 0);
});

Deno.test("item: open says what it is and who asked", async () => {
  const item = new RealItem("wi-1");
  await item.run("open", {
    title: "Fix the login page",
    source: { slot: "github", ref: "acme/site#7" },
    createdBy: { kind: "person", id: "ann" },
  });
  const { openedAt: _, ...stored } = item.data.get("item-main")!;
  assertEquals(stored, {
    title: "Fix the login page",
    source: { slot: "github", ref: "acme/site#7" },
    createdBy: {
      by: { kind: "person", id: "ann" },
      verified: false,
      initiatedBy: "user:tester",
    },
    fields: {},
  });
});

Deno.test("item: fields always pass the team's schema", async () => {
  const item = new RealItem("wi-1", { fieldsSchema });
  await refused(item.run("open", { title: "t" }), "data_invalid");
  await refused(
    item.run("set_field", { name: "lane", value: "fast" }),
    "item_not_open",
  );
  await item.run("open", { title: "t", fields: { lane: "fast" } });
  await item.run("set_field", { name: "size", value: 3 });
  assertEquals(item.data.get("item-main")?.fields, { lane: "fast", size: 3 });
  assertEquals(item.data.get("item-main")?.fieldsSchemaVersion, "1");
  await refused(
    item.run("set_field", { name: "lane", value: "x" }),
    "data_invalid",
  );
  await refused(item.run("set_field", { name: "lane" }), "data_invalid");
  await item.run("set_field", { name: "size" });
  assertEquals(item.data.get("item-main")?.fields, { lane: "fast" });
});

Deno.test("item: a schema it cannot enforce is refused by its check", async () => {
  const check = (schema: Record<string, unknown>) =>
    model.checks.settings.execute({
      globalArgs: { fieldsSchema: { version: "1", schema } },
    });
  assertEquals((await check(fieldsSchema.schema)).pass, true);
  assertEquals((await check({ type: "object", minProperties: 1 })).pass, false);
});

Deno.test("item: a new version starts a round and voids only its own notes", async () => {
  const item = new RealItem("wi-1");
  const v1 = await item.advance("plan", "v1");
  const commit = await item.advance("commit", "abc");
  await item.run("note", { source: "findings", subject: v1, ...JUDGEMENT });
  await item.run("note", { source: "evidence", subject: v1, ...JUDGEMENT });
  await item.run("note", { source: "findings", subject: commit, ...JUDGEMENT });

  assertEquals(await item.advance("plan", "v1"), v1);
  assertEquals(item.noteOf("findings", "plan")?.summary, { blocking: 0 });

  assertEquals(await item.advance("plan", "v2"), "plan:wi-1@v2#2");
  for (const source of ["findings", "evidence"]) {
    const note = item.noteOf(source, "plan");
    assertEquals([note?.current, note?.summary, note?.judgedAt], [
      false,
      undefined,
      null,
    ]);
  }
  assertEquals(item.noteOf("findings", "commit")?.current, true);

  assertEquals(await item.advance("plan", "v1"), "plan:wi-1@v1#3");
  assertEquals(await item.advance("plan", "v1", true), "plan:wi-1@v1#4");
});

Deno.test("item: advance returns the subject even when nothing changed", async () => {
  const item = new RealItem("wi-1");
  for (let i = 0; i < 2; i++) {
    const result = await item.call({
      definition: "wi-1",
      method: "advance",
      arguments: { kind: "plan", digest: "v1" },
    });
    assertEquals(
      result.ok && result.resources.find((r) => r.name === "subject-plan")
        ?.attributes?.subject,
      "plan:wi-1@v1#1",
    );
  }
});

Deno.test("item: a note is kept whole, and refused unless its subject is current", async () => {
  const item = new RealItem("wi-1");
  const v1 = await item.advance("plan", "v1");
  await item.run("note", { source: "findings", subject: v1 });
  assertEquals("summary" in item.noteOf("findings", "plan")!, false);
  await item.run("note", { source: "findings", subject: v1, ...JUDGEMENT });
  const { createdAt: _, ...note } = item.noteOf("findings", "plan")!;
  assertEquals(note, {
    source: "findings",
    kind: "plan",
    subject: v1,
    round: 1,
    current: true,
    ...JUDGEMENT,
  });
  await item.advance("plan", "v2");
  for (const subject of [v1, "plan:wi-2@v2#2", "commit:wi-1@v2#2"]) {
    await refused(
      item.run("note", { source: "findings", subject, ...JUDGEMENT }),
      "subject_not_current",
    );
  }
  await refused(
    item.run("note", { source: "Bad Name", subject: "plan:wi-1@v2#2" }),
    "note_name_invalid",
  );
});

Deno.test("item: linking twice keeps one link", async () => {
  const item = new RealItem("wi-1");
  await item.run("link", { rel: "child", to: "wi-2" });
  await item.run("link", { rel: "child", to: "wi-3" });
  await item.run("link", { rel: "child", to: "wi-2", url: "https://a.test" });
  const { links } = item.data.get("links-main") as {
    links: { to: string; url?: string }[];
  };
  assertEquals(links.map((l) => [l.to, l.url]), [
    ["wi-3", undefined],
    ["wi-2", "https://a.test"],
  ]);
});

Deno.test("item: show and summary are reads that say the state and the notes", async () => {
  const item = new RealItem("wi-1", {}, "planning");
  await item.run("show");
  assertEquals(item.data.get("view-main")?.notes, {});
  await item.run("open", { title: "t" });
  const subject = await item.advance("plan", "v1");
  await item.run("note", { source: "findings", subject, ...JUDGEMENT });
  await item.run("note", { source: "approval", subject });
  await item.run("show");
  const shown = item.data.get("view-main")!;
  assertEquals([shown.state, shown.title, shown.subjects], [
    "planning",
    "t",
    { plan: subject },
  ]);
  assertEquals(Object.keys(shown.notes as object).sort(), [
    "note-approval-plan",
    "note-findings-plan",
  ]);
  await item.run("summary");
  assertEquals(item.data.get("summary-main"), {
    item: "wi-1",
    title: "t",
    state: "planning",
    subjects: { plan: subject },
    notes: {
      "note-findings-plan": { blocking: 0 },
      "note-approval-plan": null,
    },
  });
});
