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
import type { DataRecord } from "./_lib/factory/context.ts";
import { assertLedgerConformance } from "../../../../_shared/testing/ledger_conformance.ts";
import {
  LedgerHost,
  type LedgerModel,
} from "../../../../_shared/testing/ledger_host.ts";
import { model as decision } from "../../../decision/extensions/models/decision.ts";
import { model as evidence } from "../../../evidence/extensions/models/evidence.ts";
import { model as findings } from "../../../findings/extensions/models/findings.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./attestation.ts";

const MARKER = "text of a stranger";
const REQUIRED = ["findings-commit", "evidence-commit", "decision-commit"];
const requires = (...commit: string[]) => ({ requires: { commit } });
const AI = { kind: "agent", id: "wi-1-ai", model: "m-1" };

async function refused(run: Promise<unknown>, code: string): Promise<void> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

/** The attestation beside the kit's own ledgers, all on the real item. */
function setUp(settings: Record<string, unknown> = requires(...REQUIRED)) {
  const item = new RealItem("wi-1", { noteSources: ["@local/review"] });
  const host = new LedgerHost(model, "wi-1-attestation", settings, item);
  const versions = new Map<string, { version: number; text: string }>();
  /** Shows the attestation what swamp has of a behavior by now. */
  const sync = (
    behavior: string,
    data: ReadonlyMap<string, Record<string, unknown>>,
  ) =>
    host.records.set(
      behavior,
      [...data].map(([name, attributes]): DataRecord => {
        const key = `${behavior} ${name}`;
        const text = JSON.stringify(attributes);
        const last = versions.get(key);
        const version = !last
          ? 1
          : last.text === text
          ? last.version
          : last.version + 1;
        versions.set(key, { version, text });
        return {
          ...{ name, version, attributes: JSON.parse(text) },
          ...{ modelType: "@x/y", createdAt: new Date().toISOString() },
        };
      }),
    );
  const syncItem = () => sync("wi-1", item.data);
  // The ledger looks at its own note while it writes it.
  const get = host.records.get.bind(host.records);
  const isOwn = (name: string) => name.startsWith("note-attestation-");
  host.records.get = (behavior) => {
    const found = get(behavior);
    if (behavior !== "wi-1") return found;
    return [
      ...(found ?? []).filter(({ name }) => !isOwn(name)),
      ...[...item.data].filter(([name]) => isOwn(name)).map((
        [name, attributes],
      ) => ({
        ...{ name, version: 1, modelType: "@x/y", createdAt: "" },
        attributes: beforeItVoided
          ? { ...attributes, voidsCovered: undefined }
          : attributes,
      })),
    ];
  };
  let beforeItVoided = false;
  const olderItem = () => beforeItVoided = true;
  const ledger = (of: LedgerModel, settings: Record<string, unknown>) => {
    const name = `wi-1-${of.type.split("/")[2]}`;
    const its = new LedgerHost(of, name, settings, item);
    const call = async (method: string, args: Record<string, unknown>) => {
      await its.run({ method, arguments: args });
      sync(name, its.data);
      syncItem();
    };
    return { its, call };
  };
  const checks = ledger(findings, {
    requiredVerifiers: { commit: ["lens"], plan: ["lens"] },
  });
  const facts = ledger(evidence, {
    requiredEvidence: { commit: ["pr"], plan: [] },
  });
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
  const verdict = (subject: string, more: object = {}) =>
    checks.call("record", {
      ...{ subject, verifier: "lens", verdict: "pass", findings: [] },
      by: { kind: "rule", id: "lens", version: "3" },
      ...more,
    });
  const pr = (subject: string) =>
    facts.call("record", {
      ...{ subject, kind: "pr", name: "7", data: { a: MARKER } },
    });
  const yes = async (subject: string) => {
    asked.its.records.set("wi-1-ai", [{
      ...{ name: "run-1", version: 1, modelType: "@acme/ai" },
      createdAt: "2026-12-22T10:00:00.000Z",
      attributes: {
        ...{ subject, evidence: { kind: "decision", name: "merge" }, by: AI },
        ...{ answered: true, inputs: { text: MARKER }, reason: MARKER },
        ...{ outcome: "yes", confidence: 0.7 },
      },
    }]);
    await asked.call("record", {
      ...{ subject, question: "merge" },
      receipt: { behavior: "wi-1-ai", name: "run-1", version: 1 },
    });
  };
  const all = async (subject: string) => {
    await verdict(subject);
    await pr(subject);
    await yes(subject);
  };
  const advance = async (kind: string, digest: string) => {
    const subject = await item.advance(kind, digest);
    syncItem();
    return subject;
  };
  const assemble = (subject: string, args: Record<string, unknown> = {}) =>
    host.run({ method: "assemble", arguments: { subject, ...args } });
  const run = (method: string, args: Record<string, unknown>) =>
    host.run({ method, arguments: args });
  const summary = () => item.noteOf("attestation", "commit")?.summary;
  const show = async () => {
    await run("show", {});
    // deno-lint-ignore no-explicit-any -- a test reads any part of it
    return host.data.get("view-main") as any;
  };
  const entry = async () => (await show()).subjects.at(-1).entries[0];
  const document = async () => JSON.parse((await entry()).document);
  const check = async (subject: string) => {
    await run("check", { subject });
    return host.data.get("view-check")!;
  };
  return {
    ...{ item, host, checks, facts, asked, verdict, pr, yes, all, advance },
    ...{ assemble, run, summary, show, entry, document, check, sync, syncItem },
    olderItem,
  };
}

/**
 * A ledger that is given its subject's notes by the caller, since the suite can
 * only pass arguments: the process version says which of them there are.
 */
function toldByTheCaller(): LedgerModel {
  const judged = new Map<string, string>();
  const subjects = new Map<string, string>();
  const base = { modelType: "@x/y", modelId: "wi-1", version: 1 };
  const recordsFor = (kind: string, none: boolean) => [
    ...[...subjects.keys()].map((kind) => ({
      ...{ ...base, name: `note-attestation-${kind}`, createdAt: "" },
      attributes: { voidsCovered: true },
    })),
    ...[...subjects].map(([kind, subject]) => ({
      ...{ ...base, name: `subject-${kind}`, createdAt: "" },
      attributes: { subject },
    })),
    ...(none ? [] : [...judged].flatMap(([key, judgedAt]) => {
      const [subject, source] = key.split(" ");
      if (subject !== subjects.get(kind)) return [];
      return [{
        ...{ ...base, name: `note-${source}-${kind}`, createdAt: judgedAt },
        attributes: {
          ...{ source, kind, subject, round: 1, createdAt: judgedAt },
          ...{ judgedAt, current: true, summary: { ok: true } },
        },
      }];
    })),
  ];
  const methods = Object.entries(model.methods).map(([name, method]) => [name, {
    ...method,
    execute: (
      args: { subject?: string; process?: { version: string } },
      context: object,
    ) => {
      const kind = args.subject?.split(":")[0] ?? "";
      const none = args.process?.version === "nothing";
      if (args.subject && args.process) {
        subjects.set(kind, args.subject);
        if (!none) {
          judged.set(
            `${args.subject} ${args.process.version}`,
            new Date().toISOString(),
          );
        }
      }
      return (method.execute as (a: unknown, c: unknown) => Promise<unknown>)(
        args,
        {
          ...context,
          readModelData: () => Promise.resolve(recordsFor(kind, none)),
          definitionRepository: {
            findByNameGlobal: (name: string) =>
              Promise.resolve({ definition: { id: name, name } }),
          },
        },
      );
    },
  }]);
  return {
    ...model,
    methods: Object.fromEntries(methods),
  } as unknown as LedgerModel;
}

Deno.test("attestation: passes ledger@1 against the real item", async () => {
  const needs = (...sources: string[]) => ({
    requires: Object.fromEntries(
      ["commit", "plan"].map((
        kind,
      ) => [kind, sources.map((s) => `${s}-${kind}`)]),
    ),
  });
  const withNotes = (version: string) => (subject: string) => ({
    method: "assemble",
    arguments: { subject, process: { digest: "d1", version } },
  });
  await assertLedgerConformance({
    model: toldByTheCaller(),
    ledger: "attestation",
    kind: "commit",
    otherKind: "plan",
    item: (name) => new RealItem(name),
    settings: needs("audit"),
    stricterSettings: needs("audit", "review"),
    badSettings: [
      { settings: { unknown: 1 }, code: "settings_invalid" },
      {
        settings: { requires: { commit: ["findings"] } },
        code: "settings_invalid",
      },
      {
        settings: { requires: { commit: ["attestation-plan"] } },
        code: "settings_invalid",
      },
    ],
    incompleteSettings: [{}, { requires: {} }],
    settingsWithoutKind: { requires: { plan: [] } },
    clean: withNotes("audit"),
    closing: withNotes("nothing"),
    pair: {
      settings: needs("one", "two"),
      first: withNotes("one"),
      second: withNotes("two"),
    },
    isBlocked: (summary) => summary.complete !== true,
  });
});

Deno.test("attestation: says who gave each result, by which settings and from which record", async () => {
  const s = setUp();
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject, {
    findings: [{ severity: "low", title: MARKER, detail: MARKER }],
  });
  await s.pr(subject);
  await s.yes(subject);
  await s.asked.call("override", {
    ...{ subject, question: "merge", outcome: "yes", reason: MARKER },
  });
  await s.assemble(subject, { process: { digest: "p1", version: "7" } });

  const doc = await s.document();
  assertEquals(
    [doc.subject, doc.requires, doc.process, doc.unread, doc.made.by.id],
    [subject, REQUIRED, { digest: "p1", version: "7" }, [], "tester"],
  );
  const by = Object.fromEntries(
    doc.covers.map((c: { note: string }) => [c.note, c]),
  );
  assertEquals(Object.keys(by), REQUIRED.toSorted());
  const [lens] = by["findings-commit"].entries;
  assertEquals(
    [lens.verifier, lens.verdict, lens.findings, lens.by, lens.settingsVersion],
    ["lens", "pass", { open: 1 }, {
      ...{ kind: "rule", id: "lens", version: "3" },
    }, 1],
  );
  assertEquals(by["findings-commit"].result.open, 1);
  const [fact] = by["evidence-commit"].entries;
  assertEquals([fact.kind, fact.name, fact.ran, fact.by.id], [
    ...["pr", "7", false, "tester"],
  ]);
  const [answer, override] = by["decision-commit"].entries;
  assertEquals(
    [answer.outcome, answer.confidence, answer.by, answer.receipt],
    ["yes", 0.7, AI, {
      ...{ type: "@acme/ai", behavior: "wi-1-ai", name: "run-1", version: 1 },
    }],
  );
  assertEquals([override.kind, override.by.id], ["override", "tester"]);
  assertEquals(by["decision-commit"].result.overridden, ["merge"]);
  assertEquals(JSON.stringify([...s.host.data]).includes(MARKER), false);
});

Deno.test("attestation: the digest is of the text as it is saved", async () => {
  const s = setUp();
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  await s.assemble(subject);
  const { document, digest, at } = await s.entry();
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(document),
  );
  const hex = [...new Uint8Array(hash)]
    .map((byte) => byte.toString(16).padStart(2, "0")).join("");
  assertEquals(digest, hex);
  assertEquals(s.summary(), {
    ...{ complete: true, missing: [], digest, at },
    subjects: { commit: subject },
  });
  assertEquals(JSON.parse(document).process, null);
  const answer = {
    ...{ subject, missing: [], digest, intact: true, changed: [] },
    matches: true,
  };
  assertEquals(await s.check(subject), answer);

  const [name] = [...s.host.data.keys()].filter((n) => n.startsWith("judged-"));
  const stored = s.host.data.get(name) as {
    entries: { document: string }[];
  };
  // Only when it was made, which no comparison of what it says would see.
  stored.entries[0].document = document.replace(at, "2020-01-01T00:00:00.000Z");
  assertEquals(await s.check(subject), {
    ...answer,
    ...{ missing: ["document (damaged)"], intact: false, matches: false },
  });
  await s.run("summary", { subject });
  assertEquals([s.summary()?.complete, s.summary()?.missing], [false, [
    "document (damaged)",
  ]]);
  // A stored text that is no longer its own is written again.
  await s.assemble(subject);
  assertEquals((await s.check(subject)).matches, true);
});

type SetUp = ReturnType<typeof setUp>;

/** What stops a document, and the reason that is told for it. */
const FAULTS: Record<string, [(s: SetUp) => unknown, string]> = {
  "a note that is not there": [
    (s) => {
      s.item.data.delete("note-evidence-commit");
      s.syncItem();
    },
    "evidence-commit (missing)",
  ],
  "a note its ledger has not finished": [
    (s) => {
      delete s.item.data.get("note-findings-commit")!.summary;
      s.syncItem();
    },
    "findings-commit (pending)",
  ],
  "a note about a version the item has left": [
    (s) => {
      s.item.data.get("note-findings-commit")!.current = false;
      s.syncItem();
    },
    "findings-commit (another version)",
  ],
  "a note about another version of what is attested": [
    (s) => {
      s.item.data.get("note-findings-commit")!.subject = "commit:wi-1@old#1";
      s.syncItem();
    },
    "findings-commit (another version)",
  ],
  "a check that has not reported": [
    (s) =>
      s.checks.call("repin", {
        settings: { requiredVerifiers: { commit: ["lens", "tests"] } },
      }),
    "findings-commit (incomplete)",
  ],
  "evidence that is not there": [
    (s) =>
      s.facts.call("repin", {
        settings: { requiredEvidence: { commit: ["pr", "deploy"] } },
      }),
    "evidence-commit (incomplete)",
  ],
  "a ledger without records": [
    (s) => s.host.records.delete("wi-1-findings"),
    "findings-commit (missing)",
  ],
  "records of another ledger that had the name": [
    (s) => {
      for (const record of s.host.records.get("wi-1-findings")!) {
        record.modelId = "of another";
      }
    },
    "findings-commit (missing)",
  ],
  "a ledger nobody can place": [
    (s) => s.host.holders.set("wi-1-evidence", undefined),
    "evidence-commit (unknown owner)",
  ],
  "an item nobody can place": [
    (s) => s.host.itemId = undefined,
    "item (unknown owner)",
  ],
  "a damaged entry": [
    (s) => {
      for (const { name, attributes } of s.host.records.get("wi-1-decision")!) {
        if (name.startsWith("judged-")) attributes.entries = [{}];
      }
    },
    "decision-commit (damaged)",
  ],
  "a damaged record": [
    (s) => {
      for (const { name, attributes } of s.host.records.get("wi-1-findings")!) {
        if (name.startsWith("judged-")) delete attributes.subject;
      }
    },
    "findings-commit (damaged)",
  ],
  "a ledger whose settings are not there": [
    (s) => {
      const records = s.host.records.get("wi-1-findings")!;
      s.host.records.set(
        "wi-1-findings",
        records.filter(({ name }) => name !== "settings-main"),
      );
    },
    "findings-commit (damaged)",
  ],
  "a ledger that lost what its note tells of": [
    (s) => {
      const records = s.host.records.get("wi-1-findings")!;
      s.host.records.set(
        "wi-1-findings",
        records.filter(({ name }) => !name.startsWith("judged-")),
      );
    },
    "findings-commit (missing)",
  ],
  "a damaged note": [
    (s) => {
      s.host.records.get("wi-1")!
        .find(({ name }) => name === "note-decision-commit")!
        .attributes = { current: true };
    },
    "decision-commit (damaged)",
  ],
  "records that cannot be read": [
    (s) => {
      const { records } = s.host;
      const get = records.get.bind(records);
      records.get = (behavior) => {
        if (behavior === "wi-1-findings") throw new Error("swamp is down");
        return get(behavior);
      };
    },
    "findings-commit (failed)",
  ],
  "a check that reports while it reads": [
    (s) => {
      const { records } = s.host;
      const get = records.get.bind(records);
      records.get = (behavior) => {
        const found = get(behavior);
        if (behavior === "wi-1-findings") {
          const note = get("wi-1")!.find(({ name }) =>
            name === "note-findings-commit"
          )!;
          records.set(
            "wi-1",
            get("wi-1")!.map((record) =>
              record === note
                ? { ...note, version: note.version + 1 }
                : { ...record }
            ),
          );
        }
        return found;
      };
    },
    "findings-commit (changed while it was read)",
  ],
};

for (const [what, [spoil, why]] of Object.entries(FAULTS)) {
  Deno.test(`attestation: ${what} stops it, also after a good document`, async () => {
    for (const first of [false, true]) {
      const s = setUp();
      const subject = await s.advance("commit", "abc");
      await s.all(subject);
      if (first) {
        await s.assemble(subject);
        assertEquals(s.summary()?.complete, true);
      }
      await spoil(s);
      await s.assemble(subject);
      const closed = {
        ...{ complete: false, missing: [why], digest: null, at: null },
        subjects: {},
      };
      assertEquals(s.summary(), closed);
      assertEquals((await s.entry()).document, undefined);
      // Neither brings the earlier document back.
      await s.run("summary", { subject });
      assertEquals(s.summary(), closed);
      await s.run("repin", { settings: requires("findings-commit") });
      assertEquals(s.summary(), closed);
    }
  });
}

Deno.test("attestation: a fault in what it was not asked for is told, and stops nothing", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  s.host.holders.set("wi-1-evidence", undefined);
  await s.assemble(subject);
  const doc = await s.document();
  assertEquals(doc.unread, [{
    ...{ note: "evidence-commit", why: "unknown owner" },
  }]);
  assertEquals(doc.covers.map((c: { note: string }) => c.note), [
    ...["decision-commit", "findings-commit"],
  ]);
  assertEquals(s.summary()?.complete, true);
});

Deno.test("attestation: the same again keeps the first document, and a changed one replaces it", async () => {
  const s = setUp();
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  await s.assemble(subject);
  const first = [await s.entry(), s.summary()];
  await new Promise((resolve) => setTimeout(resolve, 3));
  await s.assemble(subject);
  assertEquals([await s.entry(), s.summary()], first);
  // A stage that is started again may be by somebody else, on another lease.
  s.item.data.set("note-lease-wi-1-stage-commit", {
    ...s.item.data.get("note-findings-commit")!,
    source: "lease-wi-1-stage",
  });
  s.syncItem();
  await s.host.run({ method: "assemble", arguments: { subject } }, "user:ann");
  assertEquals([await s.entry(), s.summary()], first);

  await s.assemble(subject, { process: { digest: "p2" } });
  assert((await s.entry()).digest !== first[0].digest);
  await s.assemble(subject);
  const before = (await s.entry()).digest;
  await s.verdict(subject, { by: { kind: "rule", id: "lens", version: "4" } });
  const { changed, matches } = await s.check(subject);
  assertEquals([changed, matches], [["findings-commit"], false]);
  await s.assemble(subject);
  assert((await s.entry()).digest !== before);
  assertEquals((await s.check(subject)).matches, true);
});

Deno.test("attestation: blocking findings are recorded and stop nothing here", async () => {
  const s = setUp();
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  await s.verdict(subject, {
    verdict: "fail",
    findings: [{ severity: "critical", title: MARKER }],
  });
  await s.assemble(subject);
  assertEquals(s.summary()?.complete, true);
  const { covers } = await s.document();
  assertEquals(
    covers.find((c: { note: string }) => c.note === "findings-commit").result
      .blocking,
    1,
  );
});

Deno.test("attestation: a ledger of another type counts by its note, and a lease is left out", async () => {
  const s = setUp(requires("findings-commit", "review-commit"));
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  const note = (summary: Record<string, unknown>) =>
    s.item.run("note", {
      ...{ source: "review", subject, summary },
      judgedAt: "2026-12-22T10:00:00.000Z",
    }, { modelType: "@local/review", modelName: "wi-1-review" });
  await note({ missing: ["a second person"], why: MARKER });
  s.syncItem();
  await s.assemble(subject);
  assertEquals(s.summary()?.missing, ["review-commit (incomplete)"]);
  await note({ missing: [], why: MARKER });
  const lease = s.item.data.get("note-review-commit")!;
  s.item.data.set("note-lease-wi-1-stage-commit", {
    ...lease,
    source: "lease-wi-1-stage",
  });
  s.syncItem();
  await s.assemble(subject);
  const doc = await s.document();
  assertEquals(doc.leftOut, ["lease-wi-1-stage-commit"]);
  assertEquals(doc.covers.at(-1), {
    ...{ note: "review-commit", subject },
    judgedAt: "2026-12-22T10:00:00.000Z",
  });
  assertEquals(JSON.stringify([...s.host.data]).includes(MARKER), false);
  // The stage's own lease moves on while it runs.
  lease.createdAt = "2026-12-23T10:00:00.000Z";
  s.item.data.delete("note-lease-wi-1-stage-commit");
  s.syncItem();
  assertEquals((await s.check(subject)).matches, true);
});

Deno.test("attestation: a repin leaves the document, which counts while it covers what is asked", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  await s.assemble(subject);
  const first = await s.entry();
  const complete = s.summary();
  await s.run("repin", { settings: requires() });
  assertEquals([await s.entry(), s.summary()], [first, complete]);
  await s.run("repin", { settings: requires(...REQUIRED) });
  assertEquals(await s.entry(), first);
  assertEquals([s.summary()?.complete, s.summary()?.missing], [false, [
    "evidence-commit (not in the document)",
    "decision-commit (not in the document)",
  ]]);
  await s.run("repin", { settings: requires("findings-commit") });
  assertEquals(s.summary(), complete);

  // A repin of a ledger it covers leaves it alone as well.
  await s.checks.call("repin", {
    settings: { requiredVerifiers: { commit: [] } },
  });
  assertEquals(s.summary(), complete);
});

Deno.test("attestation: a new version of the item has none", async () => {
  const s = setUp();
  const old = await s.advance("commit", "abc");
  await s.all(old);
  await s.assemble(old);
  const subject = await s.advance("commit", "def");
  assertEquals(s.item.noteOf("attestation", "commit")?.current, false);
  await s.run("summary", { subject });
  assertEquals(s.summary()?.missing, ["document (not assembled)"]);
  await refused(s.assemble(old), "subject_not_current");
  await refused(
    s.assemble(await s.advance("plan", "v1")),
    "settings_invalid",
  );
});

Deno.test("attestation: a text that holds a vault value is not saved", async () => {
  const s = setUp();
  const subject = await s.advance("commit", "abc");
  await s.all(subject);
  const { assemble } = model.methods;
  const secret = "wi-1-ai";
  const leaky = {
    ...model,
    methods: {
      ...model.methods,
      assemble: {
        ...assemble,
        execute: (args: never, context: object) =>
          assemble.execute(args, {
            ...context,
            redactor: {
              redact: (text: string) => text.replaceAll(secret, "***"),
            },
          } as never),
      },
    },
  } as unknown as LedgerModel;
  const host = new LedgerHost(leaky, s.host.name, s.host.settings, s.item);
  host.itemId = s.host.itemId;
  host.records.get = s.host.records.get;
  await host.run({ method: "assemble", arguments: { subject } });
  assertEquals(s.summary()?.missing, [
    "document (holds the text of a vault value)",
  ]);
  assertEquals(JSON.stringify([...host.data]).includes(secret), false);
});

Deno.test("attestation: a run killed at either note is finished by the next one", async () => {
  for (const at of [1, 2]) {
    const s = setUp();
    const subject = await s.advance("commit", "abc");
    await s.all(subject);
    s.item.failNoteIn = at;
    await assertRejects(() => s.assemble(subject));
    assert(s.summary()?.complete !== true);
    const saved = [...s.host.data].filter(([n]) => n.startsWith("judged-"));
    await s.assemble(subject);
    assertEquals(s.summary()?.complete, true);
    if (at === 2) {
      assertEquals(
        [...s.host.data].filter(([n]) => n.startsWith("judged-")),
        saved,
      );
    }
  }
});

Deno.test("attestation: what it covers moves on, and it counts no more", async () => {
  const s = setUp({ requires: { commit: ["findings-plan"] } });
  const plan = await s.advance("plan", "v1");
  await s.verdict(plan);
  const subject = await s.advance("commit", "abc");
  await s.assemble(subject);
  assertEquals(s.summary()?.subjects, { commit: subject, plan });

  // The next plan is clean as well, but nobody attested it.
  const next = await s.advance("plan", "v2");
  assertEquals([s.item.noteOf("attestation", "commit")?.current], [false]);
  await s.verdict(next);
  for (
    const [method, args] of [
      ["summary", { subject }],
      ["repin", { settings: { requires: { commit: ["findings-plan"] } } }],
    ] as const
  ) {
    await s.run(method, args);
    assertEquals([s.summary()?.complete, s.summary()?.missing], [false, [
      "findings-plan (another version)",
    ]]);
  }
  assertEquals((await s.check(subject)).missing, [
    "findings-plan (another version)",
  ]);
  await s.assemble(subject);
  assertEquals(s.summary()?.subjects, { commit: subject, plan: next });
});

Deno.test("attestation: marks which entries count, and says by which settings", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  s.checks.its.records.set("wi-1-lens", [{
    ...{ name: "run-1", version: 1, modelType: "@acme/lens" },
    createdAt: "2026-12-22T10:00:00.000Z",
    attributes: {
      ...{ subject, evidence: { kind: "check_run", name: "lens" }, by: AI },
      ...{ verdict: "pass", findings: [] },
    },
  }]);
  await s.checks.call("repin", {
    settings: {
      requiredVerifiers: { commit: [{ name: "lens", type: "@acme/lens" }] },
    },
  });
  await s.checks.call("record", {
    ...{ subject, verifier: "lens" },
    receipt: { behavior: "wi-1-lens", name: "run-1", version: 1 },
  });
  // Typed in by hand, so its ledger does not take it for the lens.
  await s.verdict(subject, {
    verdict: "fail",
    findings: [{ severity: "critical", title: MARKER }],
  });
  await s.assemble(subject);
  const [covered] = (await s.document()).covers;
  assertEquals(covered.settingsVersion, 2);
  assertEquals(covered.result.verifiers, { lens: "pass" });
  assertEquals(
    covered.entries.map((
      e: { verdict: string; counts: boolean },
    ) => [e.verdict, e.counts]).toSorted(),
    [["fail", false], ["pass", true]],
  );
  // One that says the same as the lens counts no more than that.
  await s.verdict(subject);
  await s.assemble(subject);
  const [{ entries }] = (await s.document()).covers;
  assertEquals(
    entries.map((e: { verdict: string; receipt?: object; counts: boolean }) => [
      ...[e.verdict, e.receipt !== undefined, e.counts],
    ]).toSorted(),
    [["pass", false, false], ["pass", true, true]],
  );
});

/** What the decision ledger says each outcome rests on, and what is copied. */
async function decided(
  deciders: unknown[],
  answers: {
    from: string;
    outcome: string;
    at: number;
    confidence?: number;
    id?: string;
    noRule?: boolean;
  }[],
  more: object = {},
) {
  const s = setUp(requires("decision-commit"));
  const subject = await s.advance("commit", "abc");
  await s.asked.call("repin", {
    settings: {
      questions: {
        commit: {
          merge: {
            ...{ outcomes: ["yes", "no"], deciders, minConfidence: 0.5 },
            ...more,
          },
        },
      },
      overrideWhen: "true",
    },
  });
  for (const { from, outcome, at, confidence, id, noRule } of answers) {
    const name = `wi-1-${from}`;
    if (id) s.asked.its.holders.set(name, id);
    s.asked.its.records.set(name, [{
      ...{ name: `run-${at}`, version: 1, modelType: `@acme/${from}` },
      createdAt: `2026-12-22T1${at}:00:00.000Z`,
      attributes: {
        ...{ subject, evidence: { kind: "decision", name: "merge" } },
        by: confidence === undefined ? { kind: "rule", id: name } : AI,
        ...{ answered: true, inputs: {}, outcome },
        ...(confidence === undefined ? {} : { confidence }),
        ...(noRule ? { details: { noRule } } : {}),
      },
    }]);
    await s.asked.call("record", {
      ...{ subject, question: "merge" },
      receipt: { behavior: name, name: `run-${at}`, version: 1 },
    });
  }
  const counts = async () => {
    await s.assemble(subject);
    assertEquals(s.summary()?.missing, []);
    return (await s.document()).covers[0].entries.map((
      e: { receipt?: { name: string }; counts: boolean },
    ) => [e.receipt?.name ?? "override", e.counts]);
  };
  return { ...s, subject, counts };
}

Deno.test("attestation: an overruled answer does not count", async () => {
  const s = await decided(
    ["first", "second"].map((name) => ({ type: `@acme/${name}`, name })),
    [
      { from: "first", outcome: "yes", at: 1 },
      { from: "second", outcome: "no", at: 2 },
    ],
    { precedence: true },
  );
  assertEquals(await s.counts(), [["run-1", true], ["run-2", false]]);
  await s.asked.call("override", {
    ...{ subject: s.subject, question: "merge", outcome: "no" },
    reason: MARKER,
  });
  assertEquals(await s.counts(), [
    ...[["run-1", false], ["run-2", false], ["override", true]],
  ]);
});

Deno.test("attestation: a decider that left the question to the next does not count", async () => {
  const s = await decided(
    ["first", "second"].map((name) => ({ type: `@acme/${name}`, name })),
    [
      { from: "first", outcome: "needs_person", at: 1, noRule: true },
      { from: "second", outcome: "yes", at: 2 },
    ],
    { precedence: true },
  );
  assertEquals(await s.counts(), [["run-1", false], ["run-2", true]]);
});

Deno.test("attestation: the answer of an AI that was replaced counts as its ledger says", async () => {
  const s = await decided(["@acme/ai"], [
    { from: "ai", outcome: "yes", at: 1, confidence: 0.6, id: "old" },
    { from: "ai", outcome: "yes", at: 2, confidence: 0.9, id: "new" },
  ]);
  // The least sure of the two stands, so that asking again gains nothing.
  assertEquals(await s.counts(), [["run-1", true], ["run-2", false]]);
});

Deno.test("attestation: a decision note that does not say what it rests on stops it", async () => {
  const s = await decided(["@acme/rules"], [
    { from: "rules", outcome: "yes", at: 1 },
  ]);
  const { summary } = s.item.data.get("note-decision-commit")!;
  delete (summary as Record<string, unknown>).restsOn;
  s.syncItem();
  await s.assemble(s.subject);
  assertEquals(s.summary()?.missing, ["decision-commit (older version)"]);
});

Deno.test("attestation: an item that would leave its note standing stops it", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  await s.assemble(subject);
  assertEquals(s.summary()?.complete, true);
  s.olderItem();
  for (const method of ["summary", "assemble"]) {
    await s.run(method, { subject });
    assertEquals([s.summary()?.complete, s.summary()?.missing], [false, [
      "item (older version)",
    ]]);
  }
});

Deno.test("attestation: show says when a document counts no more", async () => {
  const s = setUp({ requires: { commit: ["findings-plan"] } });
  await s.verdict(await s.advance("plan", "v1"));
  const subject = await s.advance("commit", "abc");
  await s.assemble(subject);
  const shown = async () => (await s.show()).subjects[0].summary;
  assertEquals((await shown()).complete, true);
  await s.advance("plan", "v2");
  assertEquals((await shown()).missing, ["findings-plan (another version)"]);
  await s.advance("commit", "def");
  assertEquals((await shown()).missing, [
    ...["item (another version)", "findings-plan (another version)"],
  ]);
});

Deno.test("attestation: says who disposed of a finding, and what a rule lowered", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.checks.call("repin", {
    settings: {
      requiredVerifiers: { commit: ["lens"] },
      acceptWhen: "true",
    },
  });
  await s.verdict(subject, {
    verdict: "fail",
    findings: [{ severity: "critical", title: MARKER }],
  });
  await s.checks.call("show", {});
  // deno-lint-ignore no-explicit-any -- a test reads any part of it
  const shown = s.checks.its.data.get("view-main") as any;
  await s.checks.its.run({
    method: "dispose",
    arguments: {
      ...{ subject, verifier: "lens" },
      ...{ finding: shown.subjects[0].entries[0].findings[0].id },
      ...{ disposition: "wont_fix", reason: MARKER },
    },
  }, "user:boss");
  s.sync("wi-1-findings", s.checks.its.data);
  s.syncItem();
  // As the decision ledger writes it, with the rule's own text.
  await s.yes(subject);
  const note = s.item.data.get("note-decision-commit")!;
  (note.summary as Record<string, unknown>).capped = {
    merge: { from: "yes", to: "no", rule: MARKER, by: "wi-1-rules" },
  };
  s.syncItem();
  await s.assemble(subject);
  const { covers } = await s.document();
  assertEquals(covers[0].result.capped, {
    merge: { from: "yes", to: "no", by: "wi-1-rules" },
  });
  const [{ severity, disposition, by }] = covers[1].entries[0].disposed;
  assertEquals([severity, disposition, by.id], [
    ...["critical", "wont_fix", "boss"],
  ]);
  assertEquals(JSON.stringify([...s.host.data]).includes(MARKER), false);
});

Deno.test("attestation: a ledger that asks for nothing is satisfied, and has no age", async () => {
  const s = setUp(requires("findings-commit", "evidence-commit"));
  const subject = await s.advance("commit", "abc");
  await s.facts.call("repin", {
    settings: { requiredEvidence: { commit: [] } },
  });
  await s.facts.call("summary", { subject });
  await s.verdict(subject);
  await s.assemble(subject);
  assertEquals([s.summary()?.complete, s.summary()?.missing], [true, []]);
  assertEquals(
    s.item.noteOf("attestation", "commit")?.judgedAt,
    s.item.noteOf("findings", "commit")?.judgedAt,
  );
});

Deno.test("attestation: it has no age when that of something it needs is not known", async () => {
  const s = setUp(requires("findings-commit", "review-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  await s.item.run("note", {
    ...{ source: "review", subject, summary: { missing: [] } },
  }, { modelType: "@local/review", modelName: "wi-1-review" });
  s.syncItem();
  await s.assemble(subject);
  assertEquals(s.summary()?.complete, true);
  assertEquals(s.item.noteOf("attestation", "commit")?.judgedAt, null);
});

Deno.test("attestation: copies the entries of this round, not of an older one", async () => {
  const s = setUp(requires("findings-commit"));
  const old = await s.advance("commit", "abc");
  await s.verdict(old, { by: { kind: "rule", id: "lens", version: "old" } });
  const subject = await s.advance("commit", "def");
  await s.verdict(subject, {
    by: { kind: "rule", id: "lens", version: "new" },
  });
  await s.assemble(subject);
  const { covers: [{ entries }] } = await s.document();
  assertEquals(
    entries.map((e: { by: { version: string } }) => e.by.version),
    ["new"],
  );
});

Deno.test("attestation: a note of another ledger that changes while it reads stops it", async () => {
  const s = setUp(requires("findings-commit", "review-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  await s.item.run("note", {
    ...{ source: "review", subject, summary: { missing: [] } },
  }, { modelType: "@local/review", modelName: "wi-1-review" });
  s.syncItem();
  const { records } = s.host;
  const get = records.get.bind(records);
  records.get = (behavior) => {
    const found = get(behavior);
    if (behavior === "wi-1-findings") {
      records.set(
        "wi-1",
        get("wi-1")!.map((record) =>
          record.name === "note-review-commit"
            ? { ...record, version: record.version + 1 }
            : record
        ),
      );
    }
    return found;
  };
  await s.assemble(subject);
  assertEquals(s.summary()?.missing, [
    "review-commit (changed while it was read)",
  ]);
});

Deno.test("attestation: a check does not match when a note cannot be read or more is asked", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  assertEquals((await s.check(subject)).matches, false);
  await s.assemble(subject);
  s.host.holders.set("wi-1-findings", undefined);
  assertEquals((await s.check(subject)).changed, ["findings-commit"]);
  s.host.holders.clear();
  assertEquals((await s.check(subject)).matches, true);
  await s.run("repin", { settings: requires(...REQUIRED) });
  const { matches, changed } = await s.check(subject);
  assertEquals([matches, changed], [false, []]);
});

Deno.test("attestation: an earlier document does not count while the item cannot be read", async () => {
  const s = setUp(requires("findings-commit"));
  const subject = await s.advance("commit", "abc");
  await s.verdict(subject);
  await s.assemble(subject);
  assertEquals(s.summary()?.complete, true);
  s.host.itemId = undefined;
  await s.run("summary", { subject });
  const { complete, missing } = s.summary() as {
    complete: boolean;
    missing: string[];
  };
  assertEquals([complete, missing.length], [false, 1]);
  assert(missing[0].startsWith("item ("), missing[0]);
});
