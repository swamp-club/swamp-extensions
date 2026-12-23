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
import { assertEquals } from "@std/assert";
import { assertDeciderConformance } from "../../../../_shared/testing/decider_conformance.ts";
import { DeciderHost } from "../../../../_shared/testing/decider_host.ts";
import { FakeItem } from "../../../../_shared/testing/fake_item.ts";
import {
  LedgerHost,
  type LedgerModel,
} from "../../../../_shared/testing/ledger_host.ts";
import { model } from "./decider_rules.ts";

const decider = model as unknown as LedgerModel;

const LINES = { check: "inputs.lines <= 500", value: "inputs.lines" };
const CLEAN = {
  check: "notes.findings.blocking == 0",
  value: "notes.findings.blocking",
};

function hostFor(rules: unknown[]) {
  return new DeciderHost({
    model: decider,
    question: "safe",
    outcomes: ["yes", "no"],
    settings: { questions: { safe: rules } },
  });
}

/** What the rules make of a plan, from the decider's own record. */
async function decide(
  rules: unknown[],
  inputs?: Record<string, unknown>,
  blocking?: number,
) {
  const host = hostFor(rules);
  await host.item.run("open", { title: "Fix it", fields: { area: "docs" } });
  const subject = await host.item.advance("plan", "v1");
  if (blocking !== undefined) {
    await host.item.run("note", {
      source: "findings",
      subject,
      summary: { blocking },
      judgedAt: null,
    }, { modelType: "@swamp/factory/findings", modelName: "wi-1-findings" });
  }
  await host.decide(subject, inputs);
  const attributes = host.lastRun;
  const { outcome, rule, reason, blockers } = attributes;
  return { outcome, rule, reason, blockers, by: attributes.by };
}

Deno.test("decider-rules: passes decider@1", async () => {
  const settings = (...rules: unknown[]) => ({
    settings: { questions: { safe: rules } },
  });
  const small = { name: "small", outcome: "yes", when: { lines: LINES } };
  await assertDeciderConformance({
    model: decider,
    question: "safe",
    outcomes: ["yes", "no"],
    decides: { ...settings(small), inputs: { lines: 20 }, outcome: "yes" },
    swapped: { ...settings({ name: "never", outcome: "no" }), outcome: "no" },
    asks: {
      "no rule holds": { ...settings(small), inputs: { lines: 700 } },
      "a rule that says so": settings({ name: "ask", outcome: "needs_person" }),
    },
    cannot: {
      "a rule cannot be evaluated": settings(small),
      "no rules for the question": {
        settings: { questions: { size: [small] } },
      },
    },
  });
});

Deno.test("decider-rules: the first rule that holds decides", async () => {
  const rules = [
    {
      name: "risky",
      outcome: "no",
      when: { big: { check: "inputs.lines > 500" } },
    },
    { name: "small", outcome: "yes", when: { lines: LINES, clean: CLEAN } },
    { name: "otherwise", outcome: "no" },
  ];
  const small = await decide(rules, { lines: 20 }, 0);
  assertEquals([small.outcome, small.rule], ["yes", "small"]);
  assertEquals(small.by, {
    kind: "rule",
    id: "wi-1-decider",
    version: model.version,
  });

  // Every condition that stopped an earlier rule is named, with its value.
  const blocked = await decide(rules, { lines: 500 }, 2);
  assertEquals(blocked, {
    outcome: "no",
    rule: "otherwise",
    reason: undefined,
    blockers: [
      { rule: "risky", name: "big", value: null },
      { rule: "small", name: "clean", value: 2 },
    ],
    by: small.by,
  });
  assertEquals((await decide(rules, { lines: 501 }, 0)).rule, "risky");
});

Deno.test("decider-rules: a condition it cannot evaluate stops it there", async () => {
  const { outcome, reason, blockers } = await decide([
    { name: "small", outcome: "yes", when: { lines: LINES } },
    { name: "otherwise", outcome: "yes" },
  ]);
  assertEquals(outcome, "needs_person");
  assertEquals(String(reason).includes("could not be evaluated"), true);
  assertEquals(blockers, [{ rule: "small", name: "lines", value: null }]);
});

Deno.test("decider-rules: rules read the subject and the item", async () => {
  const { outcome } = await decide([{
    name: "docs",
    outcome: "yes",
    when: {
      plan: { check: 'subject.kind == "plan" && subject.digest == "v1"' },
      area: { check: 'item.fields.area == "docs"' },
      title: { check: 'item.title.contains("Fix")' },
    },
  }]);
  assertEquals(outcome, "yes");
});

Deno.test("decider-rules: a rule can ask for a person", async () => {
  const { outcome, reason } = await decide([
    { name: "always_ask", outcome: "needs_person" },
  ]);
  assertEquals([outcome, reason], [
    "needs_person",
    'the rule "always_ask" asks for a person',
  ]);
});

Deno.test("decider-rules: a long value is cut short", async () => {
  const { blockers } = await decide([{
    name: "none",
    outcome: "yes",
    when: {
      files: { check: "size(inputs.files) == 0", value: "inputs.files" },
    },
  }], { files: ["x".repeat(900)] });
  const [{ value }] = blockers as { value: string }[];
  assertEquals(value.length, 203);
});

Deno.test("decider-rules: refuses rules that could never work", async () => {
  const same = { name: "a", outcome: "yes" };
  for (
    const rules of [
      [],
      [same, same],
      [{ ...same, when: { x: { check: "nobody.knows == 1" } } }],
      [{ ...same, when: { x: { check: "a ==" } } }],
      [{ ...same, when: { x: { check: "true", value: "secrets.key" } } }],
      [{ ...same, then: "yes" }],
    ]
  ) {
    const host = new LedgerHost(
      decider,
      "wi-1-decider",
      { questions: { safe: rules } },
      new FakeItem("wi-1"),
    );
    assertEquals((await host.checkErrors()).length > 0, true, `${rules}`);
  }
});
