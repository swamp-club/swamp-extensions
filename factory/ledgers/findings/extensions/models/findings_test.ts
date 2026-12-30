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
import { idOf, LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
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
  const { item, record, host, ...rest } = setUp();
  const summary = () => {
    const { verifiedAt: _, ...summary } = rest.summary() ?? {};
    return summary;
  };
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

const CHECKER = "@acme/checker";
const RUN = { behavior: "wi-1-security", name: "run-1" };

/** Saves a checker's own record, as swamp would hold it. */
function ran(
  { records }: LedgerHost,
  attributes: Record<string, unknown>,
  { at = "2026-12-22T10:00:00.000Z", type = CHECKER } = {},
) {
  records.set(RUN.behavior, [{
    name: RUN.name,
    version: 1,
    modelType: type,
    createdAt: at,
    attributes: {
      evidence: { kind: "check_run", name: "security" },
      ...attributes,
    },
  }]);
}

const fromRun = (subject: string, rest: Record<string, unknown> = {}) => ({
  method: "record",
  arguments: { subject, verifier: "security", receipt: RUN, ...rest },
});

Deno.test("findings: a verifier's type counts only from a run of that type", async () => {
  const { item, host, record, summary, answers } = setUp({
    requiredVerifiers: { plan: [{ name: "security", type: CHECKER }] },
  });
  const subject = await item.advance("plan", "v1");
  const missing = () => summary()?.missingVerifiers;
  await record(subject, "pass");
  assertEquals(missing(), 1);
  ran(host, { subject, verdict: "pass" }, { type: "@any/echo" });
  await host.run(fromRun(subject));
  assertEquals(missing(), 1);
  const by = { kind: "agent", id: "lens", model: "m-1" };
  ran(host, { subject, verdict: "fail", findings: [bug], by });
  await host.run(fromRun(subject));
  assertEquals([missing(), summary()?.blocking], [0, 1]);
  assertEquals(
    item.noteOf("findings", "plan")?.judgedAt,
    "2026-12-22T10:00:00.000Z",
  );
  const entries = await answers(subject) as unknown as {
    by: unknown;
    receipt?: { type: string };
  }[];
  assertEquals(entries.map((e) => e.receipt?.type), [
    undefined,
    "@any/echo",
    CHECKER,
  ]);
  assertEquals(entries[2].by, by);
});

Deno.test("findings: a claim or another type's run cannot replace a typed answer", async () => {
  const { item, host, record, summary, answers } = setUp({
    requiredVerifiers: { plan: [{ name: "security", type: CHECKER }] },
    acceptWhen: "true",
  });
  const subject = await item.advance("plan", "v1");
  ran(host, { subject, verdict: "fail", findings: [bug] });
  await host.run(fromRun(subject));
  const proven = summary();
  assertEquals([proven?.missingVerifiers, proven?.blocking], [0, 1]);

  await record(subject, "pass");
  assertEquals(summary(), proven);
  ran(host, { subject, verdict: "pass" }, { type: "@any/echo" });
  await host.run(fromRun(subject));
  assertEquals(summary(), proven);
  // All three are kept, and a decision is about the one that stands.
  const entries = await answers(subject);
  assertEquals(entries.length, 3);
  const { id } = entries.find(({ findings }) => findings.length > 0)!
    .findings[0];
  await host.run({
    method: "dispose",
    arguments: {
      subject,
      verifier: "security",
      finding: id,
      disposition: "accepted",
      reason: "known",
    },
  });
  assertEquals(summary()?.blocking, 0);

  // Nor can a claim of a problem shut the gate on a real pass.
  const next = await item.advance("plan", "v2");
  ran(host, { subject: next, verdict: "pass" });
  await host.run(fromRun(next));
  await record(next, "fail", [bug]);
  assertEquals([summary()?.missingVerifiers, summary()?.blocking], [0, 0]);
});

Deno.test("findings: a receipt brings its own answer, and must be about this check", async () => {
  const { item, host, summary } = setUp();
  const subject = await item.advance("plan", "v1");
  ran(host, { subject, verdict: "fail", findings: [bug] });
  for (
    const rest of [{ verdict: "pass" }, { findings: [] }, {
      by: { kind: "person", id: "ann" },
    }]
  ) {
    await assertRejects(() => host.run(fromRun(subject, rest)), Error);
  }
  await assertRejects(
    () =>
      host.run({
        method: "record",
        arguments: { subject, verifier: "security" },
      }),
    Error,
  );
  const wrong: [Record<string, unknown>, string][] = [
    [{ subject: "plan:wi-1@v0#1", verdict: "pass" }, "receipt_invalid"],
    [{
      subject,
      verdict: "pass",
      evidence: { kind: "check_run", name: "style" },
    }, "receipt_invalid"],
    [{ subject, evidence: { kind: "check_run" } }, "receipt_invalid"],
    [{ subject }, "receipt_invalid"],
    [{ subject, verdict: "fail" }, "answer_invalid"],
  ];
  for (const [attributes, code] of wrong) {
    ran(host, attributes);
    await refused(host.run(fromRun(subject)), code);
  }
  host.records.clear();
  await refused(host.run(fromRun(subject)), "receipt_invalid");
  assertEquals(summary(), undefined);
});

Deno.test("findings: an older run recorded late does not hide a newer one", async () => {
  const { item, host, summary } = setUp();
  const subject = await item.advance("plan", "v1");
  for (const [hour, verdict] of [["11", "fail"], ["10", "pass"]]) {
    ran(host, {
      subject,
      verdict,
      findings: verdict === "fail" ? [bug] : [],
    }, { at: `2026-12-22T${hour}:00:00.000Z` });
    await host.run(fromRun(subject));
  }
  assertEquals(summary()?.blocking, 1);
});

Deno.test("findings: a finding accepted at one cvss blocks again at a worse one", async () => {
  const { item, record, dispose, summary } = setUp({
    acceptWhen: "true",
    blockWhen: "finding.data.cvss >= 7",
  });
  const subject = await item.advance("plan", "v1");
  const report = (data: unknown, tags = ["a", "b"]) =>
    record(subject, "fail", [{
      rule: "cve",
      severity: "medium",
      title: "Known hole",
      data,
      tags,
    }]);
  await report({ cvss: 5, at: "x" });
  await dispose(subject, "accepted");
  assertEquals(summary()?.open, 0);
  // The same thing in another order is still the same thing.
  await report({ at: "x", cvss: 5 }, ["b", "a"]);
  assertEquals(summary()?.open, 0);
  await report({ cvss: 9.8, at: "x" });
  assertEquals([summary()?.open, summary()?.blocking], [1, 1]);
  await dispose(subject, "accepted");
  await report({ cvss: 9.8, at: "x" }, ["a", "exploited"]);
  assertEquals(summary()?.blocking, 1);
});

Deno.test("findings: verifiedAt says when each verifier's own run was", async () => {
  const { item, host, record, summary } = setUp({
    requiredVerifiers: {
      plan: [{ name: "security", type: CHECKER }, "style"],
    },
  });
  const subject = await item.advance("plan", "v1");
  const at = () => summary()?.verifiedAt as Record<string, string>;
  // A claim, and a look-alike, cannot count for a verifier with a type.
  await record(subject, "pass");
  assertEquals(at(), {});
  ran(host, { subject, verdict: "pass" }, { type: "@any/echo" });
  await host.run(fromRun(subject));
  assertEquals(at(), {});
  ran(host, { subject, verdict: "pass" });
  await host.run(fromRun(subject));
  // Recording the same run again does not make it newer.
  await host.run(fromRun(subject));
  assertEquals(at(), { security: "2026-12-22T10:00:00.000Z" });
  await host.run(answer("extra", "pass")(subject));
  assertEquals(Object.keys(at()).sort(), ["extra", "security"]);
  ran(
    host,
    { subject, verdict: "skipped", reason: "nothing to check" },
    { at: "2026-12-22T11:00:00.000Z" },
  );
  await host.run(fromRun(subject));
  assertEquals(Object.keys(at()), ["extra"]);
});

Deno.test("findings: a receipt's version is the one that is read", async () => {
  const { item, host, summary } = setUp();
  const subject = await item.advance("plan", "v1");
  ran(host, { subject, verdict: "fail", findings: [bug] });
  const [first] = host.records.get(RUN.behavior)!;
  const later = {
    ...first,
    version: 2,
    createdAt: "2026-12-22T11:00:00.000Z",
    attributes: { ...first.attributes, verdict: "pass", findings: [] },
  };
  host.records.set(RUN.behavior, [first, later]);
  const version = (version: number) =>
    host.run({
      method: "record",
      arguments: {
        subject,
        verifier: "security",
        receipt: { ...RUN, version },
      },
    });
  const said = () => (summary()?.verifiers as Record<string, string>).security;
  await version(1);
  assertEquals(said(), "fail");
  await version(2);
  assertEquals(said(), "pass");
  await version(1); // older, so it changes nothing
  assertEquals(said(), "pass");
  await refused(version(3), "receipt_invalid");
});

Deno.test("findings: a run cannot loosen the settings it was created with", async () => {
  const { item, host, summary } = setUp({
    requiredVerifiers: { plan: ["security", "style"] },
  });
  const subject = await item.advance("plan", "v1");
  const summarize = () =>
    host.run({ method: "summary", arguments: { subject } });
  await summarize();
  host.settings = { requiredVerifiers: { plan: [] } };
  await summarize();
  assertEquals(summary()?.missingVerifiers, 2);
});

/** Saves a run of any checker and records it by its receipt. */
async function ranBy(
  host: LedgerHost,
  subject: string,
  behavior: string,
  answer: Record<string, unknown>,
  {
    verifier = behavior.slice("wi-1-".length),
    type = CHECKER,
    at = new Date().toISOString(),
  } = {},
) {
  host.records.set(behavior, [{
    name: "run-1",
    version: 1,
    modelType: type,
    createdAt: at,
    attributes: {
      subject,
      evidence: { kind: "check_run", name: verifier },
      ...answer,
    },
  }]);
  await host.run({
    method: "record",
    arguments: { subject, verifier, receipt: { behavior, name: "run-1" } },
  });
}

Deno.test("findings: an answer that cannot count never shows as a pass", async () => {
  const { item, host, record, summary } = setUp({
    requiredVerifiers: { plan: [{ name: "security", type: CHECKER }] },
  });
  const subject = await item.advance("plan", "v1");
  await record(subject, "pass");
  assertEquals(summary()?.verifiers, {});
  await ranBy(host, subject, "wi-1-security", { verdict: "pass" }, {
    type: "@any/echo",
  });
  assertEquals(summary()?.verifiers, {});
  await ranBy(host, subject, "wi-1-security", { verdict: "pass" });
  assertEquals(summary()?.verifiers, { security: "pass" });
});

Deno.test("findings: a verifier can be one named checker", async () => {
  const { item, host, summary, answers } = setUp({
    requiredVerifiers: {
      plan: [{ name: "security", type: CHECKER, checker: "lens" }],
    },
  });
  const subject = await item.advance("plan", "v1");
  const says = (behavior: string, verdict: string, type = CHECKER) =>
    ranBy(host, subject, behavior, {
      verdict,
      findings: verdict === "fail" ? [bug] : [],
    }, { verifier: "security", type });
  // Made by somebody else, of the same type, or the right name of another type.
  for (const behavior of ["wi-1-security", "wi-1-mine", "lens"]) {
    await says(behavior, "pass");
    assertEquals([summary()?.missingVerifiers, summary()?.verifiers], [1, {}]);
  }
  await says("wi-1-lens", "pass", "@any/echo");
  assertEquals(summary()?.missingVerifiers, 1);
  await says("wi-1-lens", "fail");
  assertEquals([summary()?.missingVerifiers, summary()?.blocking], [0, 1]);
  // Nor does a later pass by another push it out.
  const stands = summary();
  await says("wi-1-mine", "pass");
  assertEquals(summary(), stands);
  assertEquals((await answers(subject)).length, 5);

  await host.run({
    method: "outcome",
    arguments: { subject, checkers: ["wi-1-mine"] },
  });
  assertEquals(host.data.get("outcome-main")?.result, "attention");
});

Deno.test("findings: with a plain type the newest run stands, whoever made it", async () => {
  const { item, host, summary, answers } = setUp({
    requiredVerifiers: { plan: [{ name: "security", type: CHECKER }] },
  });
  const subject = await item.advance("plan", "v1");
  const verdicts: [string, string, string][] = [
    ["wi-1-b", "11", "fail"],
    // Older, and recorded late.
    ["wi-1-a", "10", "pass"],
    ["wi-1-c", "09", "pass"],
  ];
  for (const [behavior, hour, verdict] of verdicts) {
    await ranBy(host, subject, behavior, {
      verdict,
      findings: verdict === "fail" ? [bug] : [],
    }, {
      verifier: "security",
      at: `2026-12-22T${hour}:00:00.000Z`,
    });
    assertEquals(summary()?.verifiers, { security: "fail" });
  }
  assertEquals((await answers(subject)).length, 3);
  await ranBy(host, subject, "wi-1-a", { verdict: "pass" }, {
    verifier: "security",
    at: "2026-12-22T12:00:00.000Z",
  });
  assertEquals(summary()?.verifiers, { security: "pass" });
});

Deno.test("findings: a named checker needs its type", async () => {
  const { host } = setUp({
    requiredVerifiers: { plan: [{ name: "tests", checker: "tests" }] },
  });
  const [error] = await host.checkErrors();
  assertEquals(error.includes("say which type the checker is"), true, error);
});

Deno.test("findings: a repin that drops a broken checker clears its error", async () => {
  const { item, host, summary } = setUp({
    requiredVerifiers: { plan: ["security", "style"] },
  });
  const subject = await item.advance("plan", "v1");
  await ranBy(host, subject, "wi-1-security", { verdict: "pass" });
  await ranBy(host, subject, "wi-1-style", { verdict: "error", reason: "x" });
  assertEquals(summary()?.errored, 1);
  await host.run({
    method: "repin",
    arguments: { settings: { requiredVerifiers: { plan: ["security"] } } },
  });
  assertEquals([summary()?.errored, summary()?.missingVerifiers], [0, 0]);
});

Deno.test("findings: outcome is about the checkers it names, and no others", async () => {
  const { item, host, record } = setUp({
    requiredVerifiers: {
      plan: [{ name: "tests", type: CHECKER }, "later"],
    },
  });
  const outcome = async (subject: string, ...checkers: string[]) => {
    await host.run({ method: "outcome", arguments: { subject, checkers } });
    const { result, why } = host.data.get("outcome-main")!;
    return [result, why];
  };
  const tests = "wi-1-tests";
  const lint = "wi-1-lint";
  const ends = async (
    digest: string,
    answers: Record<string, Record<string, unknown>>,
    type = CHECKER,
  ) => {
    const subject = await item.advance("plan", digest);
    for (const [behavior, answer] of Object.entries(answers)) {
      await ranBy(host, subject, behavior, answer, { type });
    }
    return await outcome(subject, ...Object.keys(answers));
  };
  const pass = { verdict: "pass" };
  const fail = { verdict: "fail", findings: [bug] };
  const skipped = { verdict: "skipped", reason: "nothing" };

  // "later" has not run, and is somebody else's concern.
  assertEquals(await ends("a", { [tests]: pass }), ["pass", "1 passed"]);
  assertEquals(await ends("b", { [tests]: fail, [lint]: pass }), [
    "fail",
    "wi-1-tests found 1 blocking",
  ]);
  assertEquals(
    await ends("c", { [tests]: { verdict: "fail", findings: [nit] } }),
    ["fail", "wi-1-tests says fail"],
  );
  // A pass whose findings block is not one.
  assertEquals(
    (await ends("d", { [tests]: { ...pass, findings: [bug] } }))[0],
    "fail",
  );
  assertEquals(
    await ends("e", {
      [tests]: { verdict: "error", reason: "timed out" },
      [lint]: fail,
    }),
    [
      "attention",
      "wi-1-tests could not run: timed out; wi-1-lint found 1 blocking",
    ],
  );
  assertEquals((await ends("f", { [tests]: skipped }))[0], "attention");
  assertEquals(
    (await ends("g", { [tests]: pass, [lint]: skipped }))[0],
    "pass",
  );
  assertEquals((await ends("h", { [lint]: skipped }))[0], "attention");
  assertEquals(
    (await ends("i", { [tests]: pass }, "@any/echo"))[0],
    "attention",
  );
  assertEquals(await ends("j", {}), ["attention", "nothing was checked"]);

  // One that crashed left nothing, and a claim is not its answer.
  const subject = await item.advance("plan", "k");
  await record(subject, "pass", [], { verifier: "tests" });
  assertEquals(await outcome(subject, tests), [
    "attention",
    "wi-1-tests left no answer",
  ]);
  // Another checker's blocking finding does not change this one's answer.
  await ranBy(host, subject, tests, pass);
  await ranBy(host, subject, "wi-1-later", fail);
  assertEquals((await outcome(subject, tests))[0], "pass");
});

Deno.test("findings: blockers lists what to repair, once all that were asked have answered", async () => {
  const { item, host } = setUp({
    requiredVerifiers: { plan: [{ name: "tests", type: CHECKER }] },
  });
  const [tests, lint] = ["wi-1-tests", "wi-1-lint"];
  const subject = await item.advance("plan", "a");
  const ask = (attention = "") =>
    host.run({
      method: "outcome",
      arguments: { subject, checkers: [tests, lint], attention },
    });
  const blockers = async () => {
    await host.run({ method: "blockers", arguments: { subject } });
    const { result, blockers } = host.data.get("blockers-main")!;
    return [result, (blockers as { title: string }[]).map((b) => b.title)];
  };
  await ranBy(host, subject, tests, { verdict: "fail", findings: [bug, nit] });
  // Nobody said yet who has to answer.
  assertEquals(await blockers(), ["attention", []]);
  await ask();
  // One has not answered.
  assertEquals(await blockers(), ["attention", []]);
  await ranBy(host, subject, lint, { verdict: "pass" });
  assertEquals(await blockers(), ["fail", [bug.title]]);

  // A reason from outside changes what a stage is told, and nothing else.
  await ask("no money");
  const { result, why } = host.data.get("outcome-main")!;
  assertEquals([result, why], [
    "attention",
    "no money; wi-1-tests found 1 blocking",
  ]);
  assertEquals(await blockers(), ["fail", [bug.title]]);

  // A fail without a blocker is still to be repaired.
  await ranBy(host, subject, tests, { verdict: "fail", findings: [nit] });
  assertEquals(await blockers(), ["fail", [nit.title]]);

  // Another stage asks about its own checker, before and after it answers.
  const later = "wi-1-later";
  const askLater = () =>
    host.run({
      method: "outcome",
      arguments: { subject, checkers: [later] },
    });
  await askLater();
  assertEquals(await blockers(), ["fail", [nit.title]]);
  await ranBy(host, subject, later, { verdict: "pass" });
  await askLater();
  assertEquals(await blockers(), ["fail", [nit.title]]);

  // Verify asks about none when it could not check anything.
  await host.run({ method: "outcome", arguments: { subject, checkers: [] } });
  await ranBy(host, subject, tests, { verdict: "pass" });
  assertEquals(await blockers(), ["pass", []]);
});

Deno.test("findings: answered names the checkers that need not run again", async () => {
  const { item, host } = setUp({
    requiredVerifiers: { plan: [{ name: "tests", type: CHECKER }] },
  });
  const subject = await item.advance("plan", "v1");
  const [entered, at, later] = [6, 7, 8].map((h) =>
    `2026-12-28T0${h}:00:00.000Z`
  );
  const about = (name: string, attributes: Record<string, unknown>) => ({
    name,
    version: 1,
    modelType: "@swamp/factory/evidence",
    createdAt: at,
    attributes,
  });
  const receipt = {
    behavior: "wi-1-tests",
    name: "run-1",
    version: 1,
    type: CHECKER,
    createdAt: at,
  };
  const producedBy = idOf("wi-1-tests");
  const answered = async (
    {
      verdict = "pass",
      since = entered,
      ranWith = 1 as number | null,
      hasNow = 1 as number | null,
      evidence = [
        about("judged-1", { subject, entries: [{ receipt, producedBy }] }),
        about("subjects-main", { keys: ["judged-1"] }),
      ],
      type = CHECKER,
    } = {},
  ) => {
    await ranBy(host, subject, "wi-1-tests", {
      verdict,
      ...(verdict === "error" ? { reason: "down" } : {}),
      ...(verdict === "fail" ? { findings: [bug] } : {}),
      details: ranWith === null ? {} : { settingsVersion: ranWith },
    }, { at, type });
    if (hasNow !== null) {
      host.records.get("wi-1-tests")!.push(
        about("settings-main", { settingsVersion: hasNow }),
      );
    }
    host.records.set("wi-1-evidence", evidence);
    await host.run({
      method: "answered",
      arguments: {
        subject,
        checkers: ["wi-1-tests", "wi-1-other"],
        since,
      },
    });
    return host.data.get("answered-main")!.answered;
  };
  const YES = ["wi-1-tests"];
  assertEquals(await answered(), YES);
  assertEquals(await answered({ verdict: "fail" }), YES);
  assertEquals(await answered({ since: at }), YES);
  // An errored check says nothing about the version.
  assertEquals(await answered({ verdict: "error" }), []);
  // From before the item came back: a person may want it checked again.
  assertEquals(await answered({ since: later }), []);
  // Repinned, or a checker that does not say what it ran with.
  assertEquals(await answered({ hasNow: 2 }), []);
  assertEquals(await answered({ ranWith: null }), []);
  assertEquals(
    await answered({ ranWith: null, hasNow: null }),
    [],
  );
  // Killed before the evidence was told, or in the middle of telling it.
  assertEquals(await answered({ evidence: [] }), []);
  assertEquals(
    await answered({
      evidence: [
        about("judged-1", { subject, entries: [{ receipt, producedBy }] }),
      ],
    }),
    [],
  );
  // Told by an older ledger, which did not say whose run it was.
  assertEquals(
    await answered({
      evidence: [
        about("judged-1", { subject, entries: [{ receipt }] }),
        about("subjects-main", { keys: ["judged-1"] }),
      ],
    }),
    [],
  );
  // One that cannot count for the gate.
  assertEquals(await answered({ type: "@any/echo" }), []);
  await assertRejects(() => answered({ since: "" }));
  // What was said about one version says nothing about the next.
  assertEquals(await answered(), YES);
  await host.run({
    method: "answered",
    arguments: {
      subject: await item.advance("plan", "v2"),
      checkers: YES,
      since: entered,
    },
  });
  assertEquals(host.data.get("answered-main")!.answered, []);
});

Deno.test("findings: because adds to a fail, and changes no result", async () => {
  const { item, host } = setUp({
    requiredVerifiers: { plan: [{ name: "tests", type: CHECKER }] },
  });
  const tests = "wi-1-tests";
  const subject = await item.advance("plan", "a");
  const ask = async (attention = "") => {
    await host.run({
      method: "outcome",
      arguments: {
        subject,
        checkers: [tests],
        attention,
        because: "no attempt is left",
      },
    });
    const { result, why } = host.data.get("outcome-main")!;
    return [result, why];
  };
  const found = `${tests} found 1 blocking`;
  assertEquals(await ask(), ["attention", `${tests} left no answer`]);
  await ranBy(host, subject, tests, { verdict: "fail", findings: [bug] });
  assertEquals(await ask(), ["fail", `${found}; no attempt is left`]);
  assertEquals(await ask("a limit"), ["attention", `a limit; ${found}`]);
  await ranBy(host, subject, tests, { verdict: "pass" });
  assertEquals(await ask(), ["pass", "1 passed"]);
});

Deno.test("findings: outcome takes the ledger's lock, since it keeps what blockers goes by", () => {
  // Swamp runs a read without the lock, and two at once then lose a list.
  assertEquals("kind" in model.methods.outcome, false);
});

Deno.test("findings: what a checker said that had the name before is not the present one's answer", async () => {
  const { item, host } = setUp({ requiredVerifiers: { plan: ["tests"] } });
  const subject = await item.advance("plan", "v1");
  const NAME = "wi-1-tests";
  const since = new Date(Date.now() - 60_000).toISOString();
  await ranBy(host, subject, NAME, {
    verdict: "pass",
    details: { settingsVersion: 1 },
  });
  const [run] = host.records.get(NAME)!;
  const pinned = {
    ...run,
    name: "settings-main",
    attributes: { settingsVersion: 1 },
  };
  const evidence = {
    ...run,
    name: "judged-1",
    attributes: {
      entries: [{
        receipt: {
          ...{ behavior: NAME, name: "run-1", version: 1, type: CHECKER },
          createdAt: run.createdAt,
        },
        producedBy: idOf(NAME),
      }],
    },
  };
  host.records.set("wi-1-evidence", [evidence, {
    ...evidence,
    name: "subjects-main",
    attributes: { keys: ["judged-1"] },
  }]);
  const answered = async () => {
    await host.run({
      method: "answered",
      arguments: { subject, checkers: [NAME], since },
    });
    return host.data.get("answered-main")!.answered;
  };
  host.records.set(NAME, [run, pinned]);
  assertEquals(await answered(), [NAME]);

  // Renamed, and another one made under its name, with settings of version 1.
  const older = { modelId: "the older one" };
  host.records.set(NAME, [
    { ...run, ...older },
    { ...pinned, ...older },
    { ...pinned, modelId: idOf(NAME) },
  ]);
  assertEquals(await answered(), []);
  // Nor does its run become the new one's by its number.
  host.records.set(NAME, [run, pinned]);
  host.looksUp = false;
  assertEquals(await answered(), [], "nobody can tell");
  host.looksUp = true;
  assertEquals(await answered(), [NAME]);

  // The new one has a run and settings of the same numbers, but the answer and
  // its evidence are from the older one.
  const byOlder = <T>(value: T): T =>
    JSON.parse(
      JSON.stringify(value).replaceAll(
        `"producedBy":"${idOf(NAME)}"`,
        '"producedBy":"the older one"',
      ),
    );
  for (const [name, value] of host.data) host.data.set(name, byOlder(value));
  host.records.set(
    "wi-1-evidence",
    byOlder(host.records.get("wi-1-evidence")!),
  );
  assertEquals(await answered(), []);
});
