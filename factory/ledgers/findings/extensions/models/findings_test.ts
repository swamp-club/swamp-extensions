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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { assertLedgerConformance } from "../../../../_shared/testing/ledger_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { findingIds } from "./_lib/finding_id.ts";
import { model } from "./findings.ts";

const bug = {
  rule: "sql-injection",
  severity: "high",
  title: "Query built from input",
  location: { path: "db.ts", line: 10 },
};
const nit = { severity: "low", title: "Long line" };
const TRUST_ANN = 'actor.kind == "person" && actor.id == "ann"';

function setUp(settings: Record<string, unknown> = {}) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(
    model,
    "wi-1-findings",
    { requiredVerifiers: { plan: ["security"] }, ...settings },
    item,
  );
  const record = (
    subject: string,
    verdict: string,
    findings: unknown[] = [],
    rest: Record<string, unknown> = {},
  ) =>
    host.run({
      method: "record",
      arguments: { subject, verifier: "security", verdict, findings, ...rest },
    });
  const answers = async (subject: string) => {
    await host.run({ method: "show", arguments: {} });
    const { subjects } = host.data.get("view-main") as {
      subjects: {
        subject: string;
        entries: { verifier: string; findings: Record<string, unknown>[] }[];
      }[];
    };
    return subjects.find((s) => s.subject === subject)?.entries ?? [];
  };
  const dispose = async (
    subject: string,
    disposition: string,
    rest: Record<string, unknown> = {},
  ) =>
    await host.run({
      method: "dispose",
      arguments: {
        subject,
        verifier: "security",
        finding: (await answers(subject))[0].findings[0].id,
        disposition,
        reason: "because",
        ...rest,
      },
    });
  const summary = () => item.noteOf("findings", "plan")?.summary;
  return { item, host, record, dispose, answers, summary };
}

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

const answer =
  (verifier: string, verdict: string, findings: unknown[] = []) =>
  (
    subject: string,
  ) => ({
    method: "record",
    arguments: { subject, verifier, verdict, findings },
  });

Deno.test("findings: passes ledger@1 against the real item", async () => {
  const required = { plan: ["security"], commit: ["security"] };
  const [finding] = await findingIds("security", [bug]);
  await assertLedgerConformance({
    model,
    ledger: "findings",
    kind: "plan",
    otherKind: "commit",
    item: (name) => new RealItem(name),
    settings: { requiredVerifiers: required, acceptWhen: "true" },
    stricterSettings: { requiredVerifiers: required, blocking: ["low"] },
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      {
        settings: { requiredVerifiers: required, severities: ["bad"] },
        code: "settings_invalid",
      },
      {
        settings: {
          requiredVerifiers: required,
          dataSchema: { version: "1", schema: { type: "object", x: 1 } },
        },
        code: "schema_unsupported",
      },
    ],
    incompleteSettings: [{}, { requiredVerifiers: {} }],
    settingsWithoutKind: { requiredVerifiers: { commit: [] } },
    rule: {
      sense: "blocks",
      settings: (blockWhen) => ({ requiredVerifiers: required, blockWhen }),
    },
    clean: answer("security", "pass", [nit]),
    closing: answer("security", "fail", [bug]),
    dispose: (subject) => ({
      method: "dispose",
      arguments: {
        subject,
        verifier: "security",
        finding,
        disposition: "accepted",
        reason: "known",
      },
    }),
    pair: {
      settings: { requiredVerifiers: { plan: ["security", "tests"] } },
      first: answer("security", "pass"),
      second: answer("tests", "pass"),
    },
    isBlocked: ({ blocking, missingVerifiers, errored }) =>
      blocking !== 0 || missingVerifiers !== 0 || errored !== 0,
  });
});

Deno.test("findings: a gate can tell missing, errored, skipped and failed apart", async () => {
  const { item, record, summary, host } = setUp();
  const subject = await item.advance("plan", "v1");
  await host.run({ method: "summary", arguments: { subject } });
  const none = {
    blocking: 0,
    open: 0,
    missingVerifiers: 1,
    errored: 0,
    verifiers: {},
  };
  assertEquals(summary(), none);
  await record(subject, "skipped", [], { reason: "nothing to check" });
  assertEquals(summary(), { ...none, verifiers: { security: "skipped" } });
  assertEquals(item.noteOf("findings", "plan")?.judgedAt, null);
  await record(subject, "error", [], { reason: "timed out" });
  assertEquals(summary(), {
    ...none,
    missingVerifiers: 0,
    errored: 1,
    verifiers: { security: "error" },
  });
  await record(subject, "fail", [bug, nit]);
  assertEquals(summary(), {
    blocking: 1,
    open: 2,
    missingVerifiers: 0,
    errored: 0,
    verifiers: { security: "fail" },
  });
  await record(subject, "pass");
  assertEquals(summary(), {
    ...none,
    missingVerifiers: 0,
    verifiers: { security: "pass" },
  });
});

Deno.test("findings: an answer that contradicts itself is refused", async () => {
  const { item, record, host } = setUp();
  const subject = await item.advance("plan", "v1");
  await refused(record(subject, "fail"), "answer_invalid");
  await refused(record(subject, "error"), "answer_invalid");
  await refused(
    record(subject, "skipped", [nit], { reason: "r" }),
    "answer_invalid",
  );
  await refused(
    record(subject, "fail", [{ ...bug, severity: "awful" }]),
    "answer_invalid",
  );
  await refused(
    record(await item.advance("commit", "abc"), "pass"),
    "settings_invalid",
  );
  assertEquals(host.data.size, 0);
});

Deno.test("findings: only someone acceptWhen allows can stop a finding blocking", async () => {
  for (
    const disposition of [
      "accepted",
      "wont_fix",
      "deferred",
      "rejected",
      "resolved",
    ]
  ) {
    const nobody = setUp();
    const subject = await nobody.item.advance("plan", "v1");
    await nobody.record(subject, "fail", [bug]);
    await refused(nobody.dispose(subject, disposition), "not_allowed");
    assertEquals(nobody.summary()?.blocking, 1);

    const { item, record, dispose, summary } = setUp({ acceptWhen: TRUST_ANN });
    await item.advance("plan", "v1");
    await record(subject, "fail", [bug]);
    await refused(dispose(subject, disposition), "not_allowed");
    const by = { kind: "person", id: "ann" };
    await dispose(subject, disposition, { by });
    assertEquals([summary()?.blocking, summary()?.open], [0, 0]);
    await dispose(subject, "open");
    assertEquals(summary()?.blocking, 1);
  }
});

Deno.test("findings: a rule that cannot be evaluated allows nobody", async () => {
  const { item, record, dispose } = setUp({
    acceptWhen: 'finding.data.owner == "ann"',
  });
  const subject = await item.advance("plan", "v1");
  await record(subject, "fail", [bug]);
  await refused(dispose(subject, "accepted"), "not_allowed");
});

Deno.test("findings: a disposition lasts while the version does", async () => {
  const { item, record, dispose, summary, answers } = setUp({
    acceptWhen: "true",
  });
  const v1 = await item.advance("plan", "v1");
  await record(v1, "fail", [bug]);
  await dispose(v1, "accepted");
  await record(v1, "fail", [{ ...bug, detail: "said differently" }]);
  assertEquals(summary()?.blocking, 0, "the same finding, on the same version");
  await record(v1, "fail", [{ ...bug, severity: "critical" }]);
  assertEquals(summary()?.blocking, 1, "it got worse");

  await record(v1, "fail", [bug]);
  await dispose(v1, "accepted");
  for (const digest of ["v2", "v3"]) {
    const next = await item.advance("plan", digest);
    await record(next, "fail", [{
      ...bug,
      location: { path: "db.ts", line: 99 },
    }]);
    assertEquals(summary()?.blocking, 1);
    const [finding] = (await answers(next))[0].findings;
    const previous = finding.previousDisposition as Record<string, unknown>;
    assertEquals(
      [previous.disposition, previous.reason, previous.subject],
      ["accepted", "because", v1],
    );
  }
});

Deno.test("findings: sameBlockersTwice says when a round changed nothing", async () => {
  const { item, record, summary } = setUp({ sameBlockersTwice: "stop" });
  const other = { ...bug, rule: "xss" };
  const rounds: [unknown[], boolean][] = [
    [[bug], false],
    [[bug, nit], true],
    [[bug, other], false],
    [[other], false],
    [[other], true],
  ];
  for (const [i, [findings, repeated]] of rounds.entries()) {
    await record(await item.advance("plan", `v${i}`), "fail", findings);
    assertEquals(summary()?.repeated, repeated ? true : undefined, `v${i}`);
  }
  for (const digest of ["clean", "clean again"]) {
    await record(await item.advance("plan", digest.replace(" ", "-")), "pass");
    assertEquals(summary()?.repeated, undefined);
  }
});

Deno.test("findings: repin cannot leave out a kind it has judged", async () => {
  const { item, record, host, summary } = setUp();
  await record(await item.advance("plan", "v1"), "pass", [nit]);
  const repin = (settings: Record<string, unknown>) =>
    host.run({ method: "repin", arguments: { settings } });
  await refused(
    repin({ requiredVerifiers: { commit: [] } }),
    "settings_invalid",
  );
  assertEquals(summary()?.blocking, 0);
  // Nobody can say how bad "low" is on the new scale.
  await repin({
    requiredVerifiers: { plan: ["security"] },
    severities: ["bad", "fine"],
    blocking: ["bad"],
  });
  assertEquals(summary()?.blocking, 1);
});

Deno.test("findings: team data is checked, by verifier when it has its own schema", async () => {
  const schema = (field: string) => ({
    version: field,
    schema: {
      type: "object",
      properties: { [field]: { type: "number" } },
      required: [field],
    },
  });
  const { item, record, answers } = setUp({
    dataSchema: schema("cost"),
    kindSchemas: { security: schema("cvss") },
    blockWhen: "has(finding.data.cvss) && finding.data.cvss >= 7.0",
  });
  const subject = await item.advance("plan", "v1");
  await refused(record(subject, "fail", [nit]), "data_invalid");
  await record(subject, "pass", [{ ...nit, data: { cvss: 9.1 } }]);
  assertEquals(item.noteOf("findings", "plan")?.summary?.blocking, 1);
  await record(subject, "pass", [{ ...nit, data: { cvss: 2 } }]);
  assertEquals(item.noteOf("findings", "plan")?.summary?.blocking, 0);
  assertEquals(
    (await answers(subject))[0].findings[0].dataSchemaVersion,
    "cvss",
  );
});

Deno.test("finding ids: the same after an edit, and never shared", async () => {
  const [a] = await findingIds("security", [bug]);
  const [moved, twin, elsewhere, untitled] = await findingIds("security", [
    { ...bug, title: "Reworded" },
    bug,
    { ...bug, location: { path: "api.ts" } },
    { title: bug.rule, location: bug.location },
  ]);
  assertEquals(moved, a);
  assertEquals(twin, `${a}-2`);
  assertEquals(new Set([a, twin, elsewhere, untitled]).size, 4);
  assert((await findingIds("tests", [bug]))[0] !== a);
});
