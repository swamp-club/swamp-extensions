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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { RealItem } from "../../testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./item.ts";

const JUDGEMENT = {
  summary: { blocking: 0 },
  judgedAt: "2026-12-22T10:00:00.000Z",
};

/** A note as the ledger of that name writes it. */
const leave = (
  item: RealItem,
  args: { source: string; subject: string; [key: string]: unknown },
  modelType = `@swamp/factory/${args.source}`,
) =>
  item.run("note", args, {
    modelType,
    modelName: `${item.name}-${args.source}`,
  });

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
    repin: {},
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
  await leave(item, { source: "findings", subject: v1, ...JUDGEMENT });
  await leave(item, { source: "evidence", subject: v1, ...JUDGEMENT });
  await leave(item, { source: "findings", subject: commit, ...JUDGEMENT });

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

Deno.test("item: a version says since when it is current", async () => {
  const item = new RealItem("wi-1");
  const at = async (args: Record<string, unknown> = {}) => {
    await new Promise((resolve) => setTimeout(resolve, 3));
    const result = await item.call({
      definition: "wi-1",
      method: "advance",
      arguments: { kind: "plan", digest: "v1", ...args },
    });
    assert(result.ok);
    return String(
      result.resources.find((r) => r.name === "subject-plan")?.attributes?.at,
    );
  };
  const first = await at();
  assertEquals(await at(), first);
  const again = await at({ newRound: true });
  assert(again > first, `${again} is not after ${first}`);
  assert(await at({ digest: "v2" }) > again);
});

Deno.test("item: a note is kept whole, and refused unless its subject is current", async () => {
  const item = new RealItem("wi-1");
  const v1 = await item.advance("plan", "v1");
  await leave(item, { source: "findings", subject: v1 });
  assertEquals("summary" in item.noteOf("findings", "plan")!, false);
  await leave(item, { source: "findings", subject: v1, ...JUDGEMENT });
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
      leave(item, { source: "findings", subject, ...JUDGEMENT }),
      "subject_not_current",
    );
  }
  await refused(
    leave(item, { source: "Bad Name", subject: "plan:wi-1@v2#2" }),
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
  const approval = "@local/review";
  const item = new RealItem("wi-1", { noteSources: [approval] }, "planning");
  await item.run("show");
  assertEquals(item.data.get("view-main")?.notes, {});
  await item.run("open", { title: "t" });
  const subject = await item.advance("plan", "v1");
  await leave(item, { source: "findings", subject, ...JUDGEMENT });
  await leave(item, { source: "review", subject }, approval);
  await item.run("show");
  const shown = item.data.get("view-main")!;
  assertEquals([shown.state, shown.title, shown.subjects], [
    "planning",
    "t",
    { plan: subject },
  ]);
  assertEquals(Object.keys(shown.notes as object).sort(), [
    "note-findings-plan",
    "note-review-plan",
  ]);
  await item.run("summary");
  assertEquals(item.data.get("summary-main"), {
    item: "wi-1",
    title: "t",
    state: "planning",
    subjects: { plan: subject },
    notes: {
      "note-findings-plan": { blocking: 0 },
      "note-review-plan": null,
    },
  });
});

Deno.test("item: only its own ledgers may write a note", async () => {
  const item = new RealItem("wi-1", { noteSources: ["@local/review"] });
  const subject = await item.advance("plan", "v1");
  const from = (modelType: string, modelName: string, source = "findings") =>
    item.run("note", { source, subject, ...JUDGEMENT }, {
      modelType,
      modelName,
    });
  const kit = "@swamp/factory/findings";
  const refusals = [
    item.run("note", { source: "findings", subject, ...JUDGEMENT }),
    from("@local/other", "wi-1-findings"),
    // A listed ledger that writes in another's name, or for another item.
    from("@local/review", "wi-1-review"),
    from("@local/review", "wi-1-findings"),
    from("@swamp/factory/evidence", "wi-1-findings"),
    from(kit, "wi-2-findings"),
    from("@local/review", "wi-1-decision", "decision"),
    from("@local/review", "wi-1-plan", "plan"),
    from("@local/review", "wi-1-signals", "signals"),
    from("@local/review", "wi-1-outputs", "outputs"),
    from("@local/review", "wi-1-outcome", "outcome"),
    from("@local/review", "wi-1-approval", "approval"),
    from("@local/review", "wi-1-attestation", "attestation"),
    from("@swamp/factory/signals", "wi-2-signals", "signals"),
    from("@swamp/factory/outputs", "wi-1-signals", "signals"),
  ];
  for (const run of refusals) await refused(run, "note_source_refused");
  assertEquals(item.noteOf("findings", "plan"), undefined);
  await from(kit, "wi-1-findings");
  await from("@swamp/factory/evidence", "wi-1-evidence", "evidence");
  await from("@swamp/factory/decision", "wi-1-decision", "decision");
  await from("@swamp/factory/plan", "wi-1-plan", "plan");
  await from("@swamp/factory/signals", "wi-1-signals", "signals");
  await from("@swamp/factory/outputs", "wi-1-outputs", "outputs");
  await from("@swamp/factory/outcome", "wi-1-outcome", "outcome");
  await from("@swamp/factory/approval", "wi-1-approval", "approval");
  await from("@local/review", "wi-1-review", "review");
  await from("@swamp/factory/attestation", "wi-1-attestation", "attestation");
});

Deno.test("item: a run cannot bring its own note sources", async () => {
  const mine = { noteSources: ["@local/mine"] };
  const approval = { noteSources: ["@local/review"] };
  const noted = (item: RealItem, type: string, source: string) =>
    leave(item, { source, subject: "plan:wi-1@v1#1" }, type);
  const allowed = async (item: RealItem, type: string, source: string) =>
    await noted(item, type, source).then(() => true, () => false);

  const item = new RealItem("wi-1", approval);
  await item.run("open", { title: "t" });
  item.settings = mine;
  await item.run("open", { title: "again" });
  await item.advance("plan", "v1");
  assertEquals(await allowed(item, "@local/mine", "mine"), false);
  assertEquals(await allowed(item, "@local/review", "review"), true);
  // Whoever owns the settings changes them on purpose.
  await item.run("repin");
  assertEquals(await allowed(item, "@local/mine", "mine"), true);
  assertEquals(await allowed(item, "@local/review", "review"), false);
  await item.run("show");
  assertEquals(item.data.get("view-main")?.noteSources, [
    "@swamp/factory/findings",
    "@swamp/factory/evidence",
    "@swamp/factory/decision",
    "@swamp/factory/plan",
    "@swamp/factory/signals",
    "@swamp/factory/outputs",
    "@swamp/factory/outcome",
    "@swamp/factory/approval",
    "@swamp/factory/attestation",
    "@local/mine",
  ]);

  // From before the list was saved: a refused note must not save one.
  const old = new RealItem("wi-1", approval);
  await old.advance("plan", "v1");
  old.data.delete("settings-main");
  old.settings = mine;
  assertEquals(await allowed(old, "@local/mine", "mine"), false);
  assertEquals(old.data.has("settings-main"), false);
  assertEquals(await allowed(old, "@swamp/factory/findings", "findings"), true);
});

Deno.test("item: one opened before the kit had a ledger takes its notes too", async () => {
  // The signals ledger names its own type when it opens an item.
  const signals = "@swamp/factory/signals";
  const item = new RealItem("wi-1", {
    noteSources: ["@local/review", signals],
  });
  await item.run("open", { title: "t" });
  assertEquals(item.data.get("settings-main")?.noteSources, [
    "@local/review",
    signals,
  ]);
  const subject = await item.advance("event", "v1");
  for (
    const [type, source] of [
      [signals, "signals"],
      ["@swamp/factory/outputs", "outputs"],
      ["@swamp/factory/outcome", "outcome"],
      ["@local/review", "review"],
      ["@swamp/factory/attestation", "attestation"],
    ]
  ) {
    await leave(item, { source, subject }, type);
  }
  await item.run("show");
  const sources = item.data.get("view-main")?.noteSources as string[];
  assertEquals(sources.filter((type) => type === signals), [signals]);
});

Deno.test("item: a note source is written as swamp writes a type", () => {
  const parses = (type: string) =>
    model.globalArguments.safeParse({ noteSources: [type] }).success;
  assertEquals(
    ["@local/review", "@Local/Review", "@local::review", ""].map(parses),
    [true, false, false, false],
  );
});

Deno.test("item: hears only from the leases it names", async () => {
  const LEASE = "@swamp/factory/lease";
  const settings = { leases: ["lease-acme-42"], noteSources: ["@local/mine"] };
  const item = new RealItem("wi-1", settings);
  const subject = await item.advance("plan", "v1");
  const from = (modelType: string, modelName: string, source = modelName) =>
    item.run("note", { source, subject, ...JUDGEMENT }, {
      modelType,
      modelName,
    });
  await from(LEASE, "lease-acme-42");
  const refusals = [
    from(LEASE, "lease-acme-43"),
    from(LEASE, "lease-acme-43", "lease-acme-42"),
    from(LEASE, "wi-1-lease", "lease"),
    from(LEASE, "wi-1-findings", "findings"),
    from("@local/mine", "lease-acme-42"),
    from("@local/mine", "wi-1-lease-acme-42", "lease-acme-42"),
    from("@local/mine", "wi-1-lease", "lease"),
    from("@swamp/factory/findings", "lease-acme-42"),
  ];
  for (const run of refusals) await refused(run, "note_source_refused");

  // A run cannot bring its own list, and one from before the list has none.
  item.settings = { leases: ["lease-acme-43"] };
  await item.advance("plan", "v1");
  await refused(from(LEASE, "lease-acme-43"), "note_source_refused");
  await item.run("repin");
  await from(LEASE, "lease-acme-43");
  await item.run("show");
  assertEquals(item.data.get("view-main")?.leases, ["lease-acme-43"]);
  const { leases: _, ...before } = item.data.get("settings-main")!;
  item.data.set("settings-main", before);
  await refused(from(LEASE, "lease-acme-43"), "note_source_refused");

  const parses = (name: string) =>
    model.globalArguments.safeParse({ leases: [name] }).success;
  assertEquals(
    ["lease-acme-42", "lease-", "lease", "acme-42", "lease-A"].map(parses),
    [true, false, false, false, false],
  );
});

const APPROVAL = "@local/review";
const APPROVED = { summary: { approved: true }, judgedAt: null };

/** An item whose team ledger approved the plan, then lost its place. */
async function dropped(change: (item: RealItem) => void) {
  const item = new RealItem("wi-1", { noteSources: [APPROVAL] });
  await item.run("open", { title: "t" });
  const subject = await item.advance("plan", "v1");
  await leave(item, { source: "review", subject, ...APPROVED }, APPROVAL);
  await leave(item, { source: "findings", subject, ...JUDGEMENT });
  assertEquals(await item.check("ship"), []);
  change(item);
  return { item, subject };
}

Deno.test("item: a note stops counting once its source is refused, and any write voids it", async () => {
  const writes: Record<string, (i: RealItem, s: string) => Promise<unknown>> = {
    note: (item, subject) =>
      leave(item, { source: "findings", subject, ...JUDGEMENT }),
    link: (item) => item.run("link", { rel: "pr", to: "1" }),
    set_field: (item) => item.run("set_field", { name: "a", value: 1 }),
    repin: (item) => item.run("repin"),
    advance: (item) => item.advance("plan", "v1"),
    "advance of another kind": (item) => item.advance("commit", "c"),
  };
  for (const [name, write] of Object.entries(writes)) {
    // As if a new version of the item had stopped taking it.
    const { item, subject } = await dropped((item) => {
      item.settings = {};
      item.data.get("settings-main")!.noteSources = [];
    });
    const [error, help] = await item.check("ship");
    assertStringIncludes(error, '"note-review-plan" does not count');
    assertStringIncludes(help, "Run summary on one of the ledgers");
    // What moves the item is held up, and what repairs it is not.
    assertEquals((await item.check("open")).length, 2);
    assertEquals(await item.check(name.split(" ")[0]), []);
    // Reads tell the same and save nothing.
    await item.run("show");
    const { notes } = item.data.get("view-main") as {
      notes: Record<string, { current: boolean; summary?: unknown }>;
    };
    assertEquals(notes["note-review-plan"].current, false);
    assertEquals(item.noteOf("review", "plan")?.current, true);

    await write(item, subject);
    const { current, summary } = item.noteOf("review", "plan")!;
    assertEquals([current, summary], [false, undefined], name);
    assertEquals(item.noteOf("findings", "plan")?.current, true, name);
    assertEquals(await item.check("ship"), []);
  }
});

Deno.test("item: repin voids the notes of a type or a lease that it drops", async () => {
  const lease = "lease-main";
  const item = new RealItem("wi-1", { leases: [lease] });
  await item.run("open", { title: "t" });
  const subject = await item.advance("plan", "v1");
  await item.run("note", { source: lease, subject, ...APPROVED }, {
    modelType: "@swamp/factory/lease",
    modelName: lease,
  });
  item.settings = {};
  assertEquals(await item.check("ship"), []);
  await item.run("repin");
  assertEquals(item.noteOf(lease, "plan")?.current, false);
});

Deno.test("item: an older note counts only when its ledger is one the item takes", async () => {
  const kit = "@swamp/factory/signals";
  const [before, after] = [new Date(0), new Date(Date.now() + 60_000)];
  const cases: [
    string,
    { type: string; openedAt?: Date } | undefined,
    number,
  ][] = [
    ["the kit's own", { type: kit, openedAt: before }, 0],
    ["one that keeps no settings", { type: kit }, 0],
    ["a team's under the kit's name", { type: APPROVAL }, 2],
    ["the kit's, made after the note", { type: kit, openedAt: after }, 2],
    ["one that is gone", undefined, 2],
  ];
  for (const [name, ledger, errors] of cases) {
    const item = new RealItem("wi-1", { noteSources: [APPROVAL] });
    await item.run("open", { title: "t" });
    const subject = await item.advance("plan", "v1");
    await leave(item, { source: "signals", subject, ...APPROVED }, kit);
    // Before 2026.12.24.3 the item did not keep who wrote it.
    const index = item.data.get("index-main")!;
    delete index.writers;
    if (ledger) item.behaviors.set("wi-1-signals", ledger);
    assertEquals((await item.check("ship")).length, errors, name);
    await item.run("link", { rel: "pr", to: "1" });
    assertEquals(item.noteOf("signals", "plan")?.current, errors === 0, name);
    // From then on it is known, whatever becomes of the ledger.
    item.behaviors.clear();
    assertEquals(await item.check("ship"), [], name);
  }
});

Deno.test("item: an attestation is void once anything it covers moves on", async () => {
  const item = new RealItem("wi-1");
  const plan = await item.advance("plan", "v1");
  const commit = await item.advance("commit", "abc");
  const attest = (subjects: Record<string, string>) =>
    item.run("note", {
      ...{ source: "attestation", subject: commit },
      summary: { complete: true, subjects },
    }, {
      modelType: "@swamp/factory/attestation",
      modelName: "wi-1-attestation",
    });
  const stands = () => item.noteOf("attestation", "commit")?.current;
  await attest({ commit, plan });
  assertEquals(stands(), true);
  // The ledger refuses an item that does not say it does this.
  assertEquals(item.data.get("note-attestation-commit")?.voidsCovered, true);
  // The same version again changes nothing, and neither does another kind.
  await item.advance("plan", "v1");
  await item.advance("release", "r1");
  assertEquals(stands(), true);
  await item.advance("plan", "v2");
  assertEquals(stands(), false);
  assertEquals(item.noteOf("attestation", "commit")?.summary, undefined);
  // It was still being written when the plan moved on.
  await refused(attest({ commit, plan }), "subject_not_current");
  assertEquals(stands(), false);
  await attest({ commit });
  await item.advance("plan", "v3");
  assertEquals(stands(), true);
});
