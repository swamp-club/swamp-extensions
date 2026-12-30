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
import type { DataRecord } from "./_lib/factory/context.ts";
import { assertLedgerConformance } from "../../../../_shared/testing/ledger_conformance.ts";
import { idOf, LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { model as decision } from "../../../decision/extensions/models/decision.ts";
import { model as evidence } from "../../../evidence/extensions/models/evidence.ts";
import { model as findings } from "../../../findings/extensions/models/findings.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./outcome.ts";

const AT = "2026-12-22T10:00:00.000Z";
const MARKER = "text of a stranger";
const REVERT = { kind: "reverted", ref: "9f2c1e" };

interface ShownEntry {
  by: { id: string };
  dataSchemaVersion?: string;
  untrusted: { data: { score?: number } };
}

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

function setUp(settings: Record<string, unknown> = {}) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(
    model,
    "wi-1-outcome",
    { requiredOutcomes: { commit: ["settled"] }, ...settings },
    item,
  );
  const record = (
    subject: string,
    args: Record<string, unknown>,
    who?: string,
  ) => host.run({ method: "record", arguments: { subject, ...args } }, who);
  const settle = (subject: string) =>
    host.run({ method: "settle", arguments: { subject } });
  const summary = () => item.noteOf("outcome", "commit")?.summary;
  const show = async () => {
    await host.run({ method: "show", arguments: {} });
    // deno-lint-ignore no-explicit-any -- a test reads any part of it
    return host.data.get("view-main") as any;
  };
  return { item, host, record, settle, summary, show };
}

const attribution = {
  by: { kind: "rule", id: "lens", version: "3" },
  verified: false,
  settingsVersion: 1,
  at: AT,
};
const receipt = (behavior: string) => ({
  ...{ behavior, name: "run-main", version: 4, type: "@acme/lens" },
  ...{ workflowRunId: "run-7", createdAt: AT },
});

/** The item's notes and its three ledgers, with a stranger's text in them. */
function withHistory(host: LedgerHost, subject: string) {
  const base = { version: 1, modelType: "@x/y", createdAt: AT };
  const note = (source: string, summary: object, more: object = {}) => ({
    ...base,
    name: `note-${source}-commit`,
    attributes: {
      ...{ source, kind: "commit", subject, round: 1, createdAt: AT },
      ...{ judgedAt: AT, current: true, summary, ...more },
    },
  });
  const judged = (entries: unknown[]): DataRecord[] => [{
    ...base,
    name: "judged-commit-r1-abc",
    attributes: { subject, entries },
  }];
  const notes = [
    note("findings", { blocking: 0 }),
    note("decision", { outcomes: { merge: "yes" }, overridden: ["merge"] }),
    note("evidence", { missing: [] }),
    note("approval", { approved: true, why: MARKER }),
  ];
  host.records.set("wi-1", notes);
  host.records.set(
    "wi-1-findings",
    judged([{
      ...attribution,
      ...{ verifier: "lens", verdict: "pass", reason: MARKER },
      ...{ receipt: receipt("wi-1-lens"), producedBy: "id-lens" },
      findings: [
        { title: MARKER, disposition: "rejected", disposed: MARKER },
        { title: MARKER, disposition: "open" },
        { title: MARKER, disposition: "open" },
      ],
    }]),
  );
  host.records.set(
    "wi-1-decision",
    judged([{
      ...attribution,
      ...{ kind: "override", question: "merge", outcome: "yes" },
      ...{ reason: MARKER, by: { kind: "person", id: "sam" } },
      replaced: [{
        ...{ outcome: "no", confidence: 0.6, at: AT, reason: MARKER },
        ...{ by: attribution.by, receipt: receipt("wi-1-jev") },
      }],
    }]),
  );
  host.records.set(
    "wi-1-evidence",
    judged([{
      ...attribution,
      ...{ kind: "check_run", name: "tests", ran: true },
      ...{ data: { log: MARKER }, receipt: receipt("wi-1-tests") },
    }]),
  );
  return { note, notes };
}

Deno.test("outcome: passes ledger@1 against the real item", async () => {
  const needs = (...kinds: string[]) => ({
    requiredOutcomes: { commit: kinds, plan: kinds },
  });
  // Another report each time, as the same one again would make no entry.
  const reported = (kind: string) => (subject: string) => ({
    method: "record",
    arguments: { subject, kind, ref: crypto.randomUUID() },
  });
  await assertLedgerConformance({
    model,
    ledger: "outcome",
    kind: "commit",
    otherKind: "plan",
    item: (name) => new RealItem(name),
    settings: needs("audited"),
    stricterSettings: needs("audited", "settled"),
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      { settings: needs("Not a kind"), code: "settings_invalid" },
      { settings: needs("nothing_reported"), code: "settings_invalid" },
      {
        settings: {
          ...needs("audited"),
          kindSchemas: { rating: { version: "1", schema: { type: "list" } } },
        },
        code: "schema_unsupported",
      },
    ],
    incompleteSettings: [{}, { requiredOutcomes: {} }],
    settingsWithoutKind: { requiredOutcomes: { plan: [] } },
    clean: reported("audited"),
    closing: reported("reverted"),
    cleanIsFinal: true,
    pair: {
      settings: needs("audited", "signed_off"),
      first: reported("audited"),
      second: reported("signed_off"),
    },
    isBlocked: (summary) => (summary.missing as string[]).length > 0,
  });
});

Deno.test("outcome: the same report counts once, and the first one stays", async () => {
  const { item, record, settle, summary, show } = setUp();
  const subject = await item.advance("commit", "abc");
  await record(subject, { ...REVERT, reason: "it broke", data: { n: 1 } });
  const first = (await show()).subjects[0].entries;
  await record(subject, { ...REVERT, ref: " 9f2c1e ", reason: "again" });
  assertEquals((await show()).subjects[0].entries, first);
  assertEquals(first[0].untrusted, { reason: "it broke", data: { n: 1 } });

  await record(subject, { ...REVERT, ref: "77aa01" });
  await record(subject, { ...REVERT, kind: "reopened" });
  const kinds = summary()?.kinds as Record<
    string,
    { count: number; at: string }
  >;
  assertEquals([kinds.reverted.count, kinds.reopened.count], [2, 1]);
  const last = (await show()).subjects[0].entries[1];
  assertEquals([last.ref, last.at], ["77aa01", kinds.reverted.at]);

  await settle(subject);
  const settled = (await show()).subjects[0].entries;
  await settle(subject);
  assertEquals((await show()).subjects[0].entries, settled);
});

Deno.test("outcome: a person's new rating replaces theirs, and nobody else's", async () => {
  const { item, host, record, summary, show } = setUp();
  const subject = await item.advance("commit", "abc");
  const rate = (score: number, who?: string, by?: unknown) =>
    record(subject, {
      ...{ kind: "rating", ref: `survey-${score}`, data: { score } },
      ...(by ? { by } : {}),
    }, who);
  await rate(1, "user:sam");
  await rate(2, "user:sam");
  await rate(5, "user:ann");
  await rate(4, "user:sam");
  const scores = (await show()).subjects[0].entries.map((
    entry: ShownEntry,
  ) => [entry.by.id, entry.untrusted.data.score]);
  assertEquals(scores, [["ann", 5], ["sam", 4]]);
  assertEquals(
    (summary()?.kinds as Record<string, { count: number }>).rating.count,
    2,
  );
  // What a webhook delivers again changes nothing, also once it was replaced.
  const before = [(await show()).subjects[0].entries, summary()];
  await rate(4, "user:sam");
  await rate(2, "user:sam");
  await rate(1, "user:sam");
  assertEquals([(await show()).subjects[0].entries, summary()], before);
  // Two people whose ratings come through one webhook are not one person.
  await refused(rate(1, "service:webhook"), "by_invalid");
  await rate(1, "service:webhook", { kind: "person", id: "kim" });
  host.remote = true;
  await refused(rate(3), "by_invalid");
});

Deno.test("outcome: that nothing was reported ends with a later report", async () => {
  const { item, record, settle, summary } = setUp();
  const subject = await item.advance("commit", "abc");
  await settle(subject);
  assertEquals(summary(), {
    ...{ missing: [], settled: true, nothingReported: true, kinds: {} },
  });
  await record(subject, { ...REVERT, reason: MARKER });
  assertEquals(summary()?.nothingReported, false);
  assertEquals(summary()?.settled, true);
  assertEquals(JSON.stringify(summary()).includes(MARKER), false);
  for (const kind of ["settled", "nothing_reported"]) {
    await assertRejects(() => record(subject, { kind, ref: "x" }));
  }
  await assertRejects(
    () => record(subject, { kind: "reverted" }),
    Error,
    "ref",
  );
  await assertRejects(() => record(subject, { ...REVERT, ref: " " }));
});

Deno.test("outcome: copies what let it through as facts, without any text", async () => {
  const { item, host, record, show } = setUp();
  const subject = await item.advance("commit", "abc");
  withHistory(host, subject);
  await record(subject, REVERT);
  const { at: _, ...copy } = (await show()).subjects[0].letThrough;
  const from = (behavior: string) => ({
    ...{ type: "@acme/lens", behavior, name: "run-main", version: 4 },
  });
  const fact = { by: attribution.by, settingsVersion: 1, at: AT };
  assertEquals(copy, {
    subject,
    findings: [{
      subject,
      answers: [{
        ...fact,
        ...{ verifier: "lens", verdict: "pass" },
        findings: { rejected: 1, open: 2 },
        ...{ receipt: from("wi-1-lens"), producedBy: "id-lens" },
      }],
    }],
    decisions: [{
      subject,
      outcomes: { merge: "yes" },
      overridden: ["merge"],
      answers: [{
        ...fact,
        ...{ kind: "override", question: "merge", outcome: "yes" },
        by: { kind: "person", id: "sam" },
        replaced: [{
          ...{ outcome: "no", confidence: 0.6, at: AT, by: attribution.by },
          receipt: from("wi-1-jev"),
        }],
      }],
    }],
    evidence: [{
      subject,
      entries: [{
        ...fact,
        ...{ kind: "check_run", name: "tests", ran: true },
        receipt: from("wi-1-tests"),
      }],
    }],
    others: [{ subject, source: "approval", judgedAt: AT }],
    unread: [],
  });
  assertEquals(JSON.stringify([...host.data]).includes(MARKER), false);
});

Deno.test("outcome: copies what the kit's own ledgers save", async () => {
  const { item, host, record, show } = setUp();
  const subject = await item.advance("commit", "abc");
  const base = { version: 1, modelType: "@acme/ai", createdAt: AT };
  const ledger = (
    of: typeof findings | typeof evidence | typeof decision,
    settings: Record<string, unknown>,
  ) => {
    const name = `wi-1-${of.type.split("/")[2]}`;
    const its = new LedgerHost(of, name, settings, item);
    const call = async (method: string, args: Record<string, unknown>) => {
      await its.run({ method, arguments: { subject, ...args } });
      host.records.set(
        name,
        [...its.data].map(([name, attributes]) => ({
          ...{ ...base, name, attributes },
        })),
      );
    };
    return { its, call };
  };
  const checks = ledger(findings, {
    requiredVerifiers: { commit: ["lens"] },
  });
  await checks.call("record", {
    ...{ verifier: "lens", verdict: "fail" },
    findings: [{ severity: "high", title: MARKER, detail: MARKER }],
  });
  const facts = ledger(evidence, { requiredEvidence: { commit: ["pr"] } });
  await facts.call("record", { kind: "pr", name: "7", data: { a: MARKER } });
  const asked = ledger(decision, {
    questions: {
      commit: {
        merge: {
          ...{ outcomes: ["yes", "no"], deciders: ["@acme/ai"] },
          minConfidence: 0.5,
        },
      },
    },
    overrideWhen: "true",
  });
  const by = { kind: "agent", id: "wi-1-ai", model: "m-1" };
  asked.its.records.set("wi-1-ai", [{
    ...base,
    name: "run-1",
    attributes: {
      ...{ subject, evidence: { kind: "decision", name: "merge" }, by },
      ...{ answered: true, inputs: { text: MARKER }, reason: MARKER },
      ...{ outcome: "no", confidence: 0.7 },
    },
  }]);
  await asked.call("record", {
    question: "merge",
    receipt: { behavior: "wi-1-ai", name: "run-1", version: 1 },
  });
  await asked.call("override", {
    ...{ question: "merge", outcome: "yes", reason: MARKER },
  });
  host.records.set(
    "wi-1",
    [...item.data].filter(([name]) => name.startsWith("note-"))
      .map(([name, attributes]) => ({ ...base, name, attributes })),
  );

  await record(subject, REVERT);
  const { letThrough } = (await show()).subjects[0];
  assertEquals(letThrough.unread, []);
  const [{ answers: [check] }] = letThrough.findings;
  assertEquals([check.verdict, check.findings], ["fail", { open: 1 }]);
  const [{ entries: [fact] }] = letThrough.evidence;
  assertEquals([fact.kind, fact.name, fact.ran], ["pr", "7", false]);
  const [{ outcomes, overridden, answers }] = letThrough.decisions;
  assertEquals([outcomes, overridden], [{ merge: "yes" }, ["merge"]]);
  const [answer, override] = answers;
  assertEquals(
    [answer.outcome, answer.confidence, answer.by, answer.receipt],
    ["no", 0.7, by, {
      ...{ type: "@acme/ai", behavior: "wi-1-ai", name: "run-1", version: 1 },
    }],
  );
  assertEquals(answer.producedBy, idOf("wi-1-ai"));
  assertEquals([override.kind, override.outcome], ["override", "yes"]);
  assertEquals(override.replaced[0].outcome, "no");
  assertEquals(JSON.stringify([...host.data]).includes(MARKER), false);
});

Deno.test("outcome: the copy is made once, and later changes leave it alone", async () => {
  const { item, host, record, settle, show } = setUp();
  const subject = await item.advance("commit", "abc");
  withHistory(host, subject);
  await settle(subject);
  const { letThrough } = (await show()).subjects[0];
  assertEquals(letThrough.findings.length, 1);
  host.records.clear();
  await record(subject, REVERT);
  await host.run({
    method: "repin",
    arguments: { settings: { requiredOutcomes: { commit: [] } } },
  });
  assertEquals((await show()).subjects[0].letThrough, letThrough);
});

Deno.test("outcome: a ledger that cannot be read costs no report", async () => {
  const cases: [string, (host: LedgerHost, subject: string) => void, string][] =
    [
      ["findings", (host) => host.records.delete("wi-1-findings"), "missing"],
      [
        "findings",
        (host) =>
          host.records.get("wi-1-findings")![0].attributes.entries = [{}],
        "damaged",
      ],
      [
        "decision",
        (host) =>
          delete host.records.get("wi-1-decision")![0].attributes.entries,
        "damaged",
      ],
      [
        "evidence",
        (host) =>
          host.records.get("wi-1-evidence")![0].attributes.subject =
            "commit:wi-1@old#1",
        "missing",
      ],
      [
        "evidence",
        (host) => host.holders.set("wi-1-evidence", undefined),
        "unknown_owner",
      ],
      [
        "findings",
        (host) =>
          delete host.records.get("wi-1-findings")![0].attributes.subject,
        "damaged",
      ],
      [
        "decision",
        (host) => delete host.records.get("wi-1")![1].attributes.summary,
        "pending",
      ],
      ["findings", (host) => {
        const { records } = host;
        const get = records.get.bind(records);
        records.get = (behavior) => {
          if (behavior === "wi-1-findings") throw new Error("swamp is down");
          return get(behavior);
        };
      }, "failed"],
      // Another one had the name before, and what it saved is still there.
      [
        "findings",
        (host) => host.records.get("wi-1-findings")![0].modelId = "of another",
        "missing",
      ],
    ];
  for (const [source, spoil, why] of cases) {
    const { item, host, record, summary, show } = setUp();
    const subject = await item.advance("commit", "abc");
    withHistory(host, subject);
    spoil(host, subject);
    await record(subject, REVERT);
    assertEquals(Object.keys(summary()?.kinds as object), ["reverted"]);
    const { letThrough } = (await show()).subjects[0];
    assertEquals(letThrough.unread, [{ source, subject, why }]);
    const part = source === "decision" ? "decisions" : source;
    assertEquals(letThrough[part], []);
    assertEquals(
      ["findings", "decisions", "evidence"].flatMap((p) => letThrough[p])
        .length,
      2,
    );
  }
  // Nobody can tell whose notes these are, or look at all.
  for (const looksUp of [false, "fails"] as const) {
    const { item, host, record, show } = setUp();
    const subject = await item.advance("commit", "abc");
    withHistory(host, subject);
    host.looksUp = looksUp;
    await record(subject, REVERT);
    const { letThrough } = (await show()).subjects[0];
    assertEquals(letThrough.unread, [{ source: "item", why: "unknown_owner" }]);
  }
});

Deno.test("outcome: notes of another item, or of an earlier version, are not copied", async () => {
  const { item, host, record, show } = setUp();
  const subject = await item.advance("commit", "abc");
  const { note, notes } = withHistory(host, subject);
  host.records.set("wi-1", [
    { ...notes[0], modelId: idOf("an item of this name before") },
    note("decision", {}, { current: false }),
    note("evidence", {}, { subject: 7 }),
    { ...note("plan", {}), name: "note-lens-commit" },
    note("", {}),
  ]);
  await record(subject, REVERT);
  const { letThrough } = (await show()).subjects[0];
  assertEquals(
    [letThrough.findings, letThrough.decisions, letThrough.evidence],
    [[], [], []],
  );
  assertEquals(letThrough.unread, [
    { source: "note-evidence-commit", why: "damaged" },
    { source: "note-lens-commit", why: "damaged" },
  ]);
  assertEquals(letThrough.others, [
    { subject, source: "", judgedAt: AT },
  ]);
});

Deno.test("outcome: checks the shape of what a kind of report brings", async () => {
  const { item, record, show } = setUp({
    kindSchemas: {
      rating: {
        version: "2",
        schema: {
          type: "object",
          properties: { score: { type: "number" } },
          required: ["score"],
        },
      },
    },
  });
  const subject = await item.advance("commit", "abc");
  const rating = { kind: "rating", ref: "survey" };
  await refused(record(subject, rating), "data_invalid");
  await record(subject, { ...rating, data: { score: 4 } });
  await record(subject, REVERT);
  const versions = (await show()).subjects[0].entries.map((entry: ShownEntry) =>
    entry.dataSchemaVersion
  );
  assertEquals(versions, ["2", undefined]);
  await refused(
    record(await item.advance("plan", "v1"), REVERT),
    "settings_invalid",
  );
});

Deno.test("outcome: a run cut off between the copy and the report loses neither", async () => {
  const { item, host, record, summary, show } = setUp();
  const subject = await item.advance("commit", "abc");
  withHistory(host, subject);
  const { execute } = model.methods.record;
  const cutOff: typeof execute = (args, context) =>
    execute(args, {
      ...context,
      writeResource: (spec, name, data) =>
        spec === "judged"
          ? Promise.reject(new Error("cut off"))
          : context.writeResource(spec, name, data),
    });
  const methods = {
    ...model.methods,
    record: { ...model.methods.record, execute: cutOff },
  };
  const first = new LedgerHost(
    { ...model, methods },
    ...[host.name, host.settings, item] as const,
  );
  for (const [name, records] of host.records) first.records.set(name, records);
  await assertRejects(
    () => first.run({ method: "record", arguments: { subject, ...REVERT } }),
    Error,
    "cut off",
  );
  assertEquals(summary(), undefined);
  for (const [name, data] of first.data) host.data.set(name, data);

  host.records.clear();
  await record(subject, REVERT);
  const [{ letThrough, entries }] = (await show()).subjects;
  assertEquals(letThrough.findings.length, 1);
  assertEquals(entries.length, 1);
  assertEquals(summary()?.missing, ["settled"]);
});
