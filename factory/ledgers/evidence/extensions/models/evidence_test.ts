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
import { assertLedgerConformance } from "../../../../_shared/testing/ledger_conformance.ts";
import { idOf, LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./evidence.ts";

const TESTS_RAN = { kind: "check_run", name: "tests", ran: true };

function setUp(needs: unknown[], settings: Record<string, unknown> = {}) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(
    model,
    "wi-1-evidence",
    { requiredEvidence: { commit: needs }, ...settings },
    item,
  );
  const record = (subject: string, args: Record<string, unknown>) =>
    host.run({ method: "record", arguments: { subject, ...args } });
  const note = () => item.noteOf("evidence", "commit");
  /** What a checker behavior saved about a run. */
  const ran = (
    attributes: Record<string, unknown>,
    createdAt = "2026-12-22T10:00:00.000Z",
    modelType = "@acme/tests",
    behavior = "wi-1-tests",
  ) =>
    host.records.set(behavior, [{
      name: "run-main",
      version: 3,
      modelType,
      workflowRunId: "run-7",
      createdAt,
      attributes,
    }]);
  return { item, host, record, note, ran };
}

const receipt = { behavior: "wi-1-tests", name: "run-main" };

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

const fact = (kind: string) => (subject: string) => ({
  method: "record",
  arguments: { subject, kind },
});

Deno.test("evidence: passes ledger@1 against the real item", async () => {
  const needs = (...kinds: string[]) => ({
    requiredEvidence: { commit: kinds, plan: kinds },
  });
  await assertLedgerConformance({
    model,
    ledger: "evidence",
    kind: "commit",
    otherKind: "plan",
    item: (name) => new RealItem(name),
    settings: needs("deploy"),
    stricterSettings: needs("deploy", "sign_off"),
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      { settings: needs("Not a kind"), code: "settings_invalid" },
      {
        settings: {
          requiredEvidence: {
            commit: [{ kind: "a", type: "@b/c", ran: false }],
          },
        },
        code: "settings_invalid",
      },
      {
        settings: {
          requiredEvidence: { commit: [{ kind: "a", checker: "b" }] },
        },
        code: "settings_invalid",
      },
      {
        settings: {
          ...needs("deploy"),
          kindSchemas: { deploy: { version: "1", schema: { type: "list" } } },
        },
        code: "schema_unsupported",
      },
    ],
    incompleteSettings: [{}, { requiredEvidence: {} }],
    settingsWithoutKind: { requiredEvidence: { plan: [] } },
    clean: fact("deploy"),
    closing: fact("pr"),
    cleanIsFinal: true,
    pair: {
      settings: needs("deploy", "merge"),
      first: fact("deploy"),
      second: fact("merge"),
    },
    isBlocked: (summary) => (summary.missing as string[]).length > 0,
  });
});

Deno.test("evidence: says what is missing, by name when one is asked for", async () => {
  const { item, record, note } = setUp(["pr", {
    kind: "check_run",
    name: "tests",
  }]);
  const subject = await item.advance("commit", "abc");
  await record(subject, { kind: "check_run", name: "lint" });
  assertEquals(note()?.summary?.missing, ["pr", "check_run:tests"]);
  await record(subject, { kind: "pr", name: "7", data: { url: "u" } });
  await record(subject, { kind: "check_run", name: "tests" });
  assertEquals(note()?.summary?.missing, []);
  assertEquals(Object.keys(note()?.summary?.kinds as object).sort(), [
    "check_run:lint",
    "check_run:tests",
    "pr:7",
  ]);
  await refused(
    record(await item.advance("plan", "v1"), { kind: "pr" }),
    "settings_invalid",
  );
});

Deno.test("evidence: a claim never counts as something swamp ran", async () => {
  const { item, host, record, note, ran } = setUp([TESTS_RAN]);
  const subject = await item.advance("commit", "abc");
  await record(subject, {
    kind: "check_run",
    name: "tests",
    data: { exitCode: 0, ran: true },
  });
  assertEquals(note()?.summary?.missing, ["check_run:tests"]);
  await assertRejects(() =>
    record(subject, {
      kind: "check_run",
      name: "tests",
      data: { exitCode: 0 },
      receipt,
    })
  );

  ran({
    subject,
    evidence: { kind: "check_run", name: "tests" },
    exitCode: 1,
  });
  await record(subject, { kind: "check_run", name: "tests", receipt });
  assertEquals(note()?.summary, {
    missing: [],
    kinds: {
      "check_run:tests": {
        at: "2026-12-22T10:00:00.000Z",
        verified: false,
        ran: true,
      },
    },
  });
  await host.run({
    method: "has",
    arguments: { subject, ...TESTS_RAN },
  });
  const { has, entry } = host.data.get("has-main") as {
    has: boolean;
    entry: Record<string, unknown>;
  };
  assertEquals([has, entry.data, entry.receipt], [true, { exitCode: 1 }, {
    ...receipt,
    type: "@acme/tests",
    version: 3,
    workflowRunId: "run-7",
    createdAt: "2026-12-22T10:00:00.000Z",
  }]);
  assertEquals(entry.producedBy, idOf("wi-1-tests"));
});

Deno.test("evidence: a receipt that does not check out is refused", async () => {
  const { item, host, record, ran } = setUp([TESTS_RAN]);
  const old = await item.advance("commit", "old");
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  const attempt = () =>
    refused(record(subject, { ...evidence, receipt }), "receipt_invalid");
  await attempt();
  for (
    const attributes of [
      { subject: old, evidence },
      { subject, evidence: { ...evidence, name: "lint" } },
      { subject, evidence: { kind: "deploy", name: "tests" } },
      { subject },
      { evidence },
    ]
  ) {
    ran(attributes);
    await attempt();
  }
  // A note names the subject too, and proves nothing ran.
  await item.run("note", { source: "findings", subject }, {
    modelType: "@swamp/factory/findings",
    modelName: "wi-1-findings",
  });
  host.records.set("wi-1", [{
    name: "note-findings-commit",
    version: 1,
    modelType: "@swamp/factory/item",
    createdAt: new Date(),
    attributes: { ...item.noteOf("findings", "commit") },
  }]);
  await refused(
    record(subject, {
      ...evidence,
      receipt: { behavior: "wi-1", name: "note-findings-commit" },
    }),
    "receipt_invalid",
  );
  assertEquals(host.data.size, 0);
});

Deno.test("evidence: recording an old run again does not make it new", async () => {
  const { item, record, note, ran } = setUp([TESTS_RAN]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  ran({ subject, evidence });
  for (let i = 0; i < 2; i++) {
    await record(subject, { ...evidence, receipt });
    assertEquals(note()?.judgedAt, "2026-12-22T10:00:00.000Z");
  }
});

Deno.test("evidence: a claim does not replace what swamp ran", async () => {
  const { item, record, note, ran } = setUp([TESTS_RAN]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  ran({ subject, evidence });
  await record(subject, { ...evidence, receipt });
  const proven = note()?.summary;
  await record(subject, { ...evidence, data: { exitCode: 0 } });
  assertEquals(note()?.summary, proven);
  ran({ subject, evidence }, "not a time");
  await refused(record(subject, { ...evidence, receipt }), "receipt_invalid");
});

Deno.test("evidence: only the behavior type asked for can prove a run", async () => {
  const { item, host, record, note, ran } = setUp([
    { kind: "check_run", name: "tests", type: "@acme/tests" },
  ]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  const missing = () => note()?.summary?.missing;
  const has = async (type: string) => {
    await host.run({
      method: "has",
      arguments: { subject, ...evidence, type },
    });
    return host.data.get("has-main")?.has;
  };
  await record(subject, { ...evidence, data: { type: "@acme/tests" } });
  assertEquals(missing(), ["check_run:tests (type @acme/tests)"]);
  ran({ subject, evidence }, undefined, "@any/echo");
  await record(subject, { ...evidence, receipt });
  assertEquals(missing(), ["check_run:tests (type @acme/tests)"]);
  ran({ subject, evidence });
  await record(subject, { ...evidence, receipt });
  assertEquals(missing(), []);
  // Another type's later run does not push it out.
  ran({ subject, evidence }, "2026-12-22T11:00:00.000Z", "@any/echo");
  await record(subject, { ...evidence, receipt });
  assertEquals(missing(), []);
  assertEquals(note()?.judgedAt, "2026-12-22T10:00:00.000Z");
  assertEquals(
    (note()?.summary?.kinds as Record<string, { at: string }>)[
      "check_run:tests"
    ].at,
    "2026-12-22T10:00:00.000Z",
    "the run that counts is the one shown",
  );
  assertEquals([await has("@acme/tests"), await has("@other/x")], [
    true,
    false,
  ]);
});

Deno.test("evidence: one named checker can be asked for", async () => {
  const typed = { kind: "check_run", name: "tests", type: "@acme/tests" };
  const { item, host, record, note, ran } = setUp([
    { ...typed, checker: "tests" },
  ]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  const from = async (behavior: string, at?: string) => {
    ran({ subject, evidence }, at, undefined, behavior);
    await record(subject, {
      ...evidence,
      receipt: { ...receipt, behavior },
    });
    return note()?.summary?.missing;
  };
  const has = async (checker: string) => {
    await host.run({
      method: "has",
      arguments: { subject, ...typed, checker },
    });
    return host.data.get("has-main")?.has;
  };
  assertEquals(await from("wi-1-other"), [
    "check_run:tests (type @acme/tests, checker tests)",
  ]);
  assertEquals([await has("tests"), await has("other")], [false, true]);
  assertEquals(await from("wi-1-tests"), []);
  // Another's later run does not push it out.
  assertEquals(await from("wi-1-other", "2026-12-22T11:00:00.000Z"), []);
  assertEquals(note()?.judgedAt, "2026-12-22T10:00:00.000Z");
});

Deno.test("evidence: an older run recorded late does not hide a newer one", async () => {
  const { item, host, record, ran } = setUp([TESTS_RAN]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  for (const [hour, exitCode] of [["10", 0], ["11", 1], ["10", 0]] as const) {
    ran({ subject, evidence, exitCode }, `2026-12-22T${hour}:00:00.000Z`);
    await record(subject, { ...evidence, receipt });
  }
  await host.run({ method: "has", arguments: { subject, ...TESTS_RAN } });
  const { entry } = host.data.get("has-main") as {
    entry: { data: unknown };
  };
  assertEquals(entry.data, { exitCode: 1 });
});

Deno.test("evidence: a lost record stops the ledger instead of being skipped", async () => {
  const { item, host, record } = setUp(["pr"]);
  const subject = await item.advance("commit", "abc");
  await record(subject, { kind: "pr" });
  const name = [...host.data.keys()].find((n) => n.startsWith("judged-"))!;
  host.data.set(name, { subject });
  await refused(
    host.run({ method: "has", arguments: { subject, kind: "pr" } }),
    "data_invalid",
  );
  host.data.delete(name);
  await refused(
    host.run({ method: "summary", arguments: { subject } }),
    "data_invalid",
  );
  assertEquals("summary" in item.noteOf("evidence", "commit")!, false);
});

Deno.test("evidence: each kind's data passes its own schema", async () => {
  const { item, record, note } = setUp(["deploy"], {
    kindSchemas: {
      deploy: {
        version: "2",
        schema: {
          type: "object",
          properties: { env: { type: "string" } },
          required: ["env"],
        },
      },
    },
  });
  const subject = await item.advance("commit", "abc");
  await refused(record(subject, { kind: "deploy" }), "data_invalid");
  await record(subject, { kind: "pr" });
  await record(subject, { kind: "deploy", data: { env: "prod" } });
  assertEquals(note()?.summary?.missing, []);
});

Deno.test("evidence: says which type is missing, when it asks for one", async () => {
  const typed = { kind: "check_run", name: "tests", type: "@acme/tests" };
  const { item, record, note, ran } = setUp([typed, "pr"]);
  const subject = await item.advance("commit", "abc");
  const evidence = { kind: "check_run", name: "tests" };
  await record(subject, evidence);
  assertEquals(note()?.summary?.missing, [
    "check_run:tests (type @acme/tests)",
    "pr",
  ]);
  // A claim cannot meet it, so a gate must not find it there.
  assertEquals(note()?.summary?.kinds, {});
  ran({ subject, evidence });
  await record(subject, { ...evidence, receipt });
  assertEquals(note()?.summary?.missing, ["pr"]);
  assertEquals(Object.keys(note()?.summary?.kinds as object), [
    "check_run:tests",
  ]);
});
