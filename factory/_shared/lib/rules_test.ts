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

import { assertEquals, assertThrows } from "@std/assert";
import { createModelTestContext } from "@swamp-club/swamp-testing";
import type { CelContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { RuleSet } from "./rules.ts";

const context = createModelTestContext().context as unknown as CelContext;
const specs = {
  blockWhen: { variables: ["finding", "subject"], failsAs: true },
  acceptWhen: { variables: ["finding", "by"], failsAs: false },
};
const compile = (blockWhen: string) =>
  RuleSet.compile(context, specs, { blockWhen });

Deno.test("rules: evaluates a team's expression", () => {
  const rules = compile(
    'finding.tags.exists(t, t == "security") || (has(finding.data.cvss) && finding.data.cvss >= 7)',
  );
  const evaluate = (finding: unknown) =>
    rules.evaluate("blockWhen", { finding, subject: "" });
  assertEquals(evaluate({ tags: ["security"], data: {} }), { value: true });
  assertEquals(evaluate({ tags: [], data: { cvss: 7.5 } }), { value: true });
  assertEquals(evaluate({ tags: [], data: {} }), { value: false });
  assertEquals(rules.has("blockWhen"), true);
  assertEquals(rules.has("acceptWhen"), false);
  assertEquals(rules.evaluate("acceptWhen", {}), undefined);
});

Deno.test("rules: refuses what does not parse and what the ledger lacks", () => {
  for (const expression of ["", "finding ==", "finding.tags.exists("]) {
    const error = assertThrows(() => compile(expression), FactoryError);
    assertEquals(error.code, "rule_invalid");
  }
  assertThrows(
    () => RuleSet.compile(context, specs, { blockWhenn: "true" }),
    FactoryError,
    'There is no rule "blockWhenn"',
  );
});

Deno.test("rules: refuses a variable the ledger does not document", () => {
  for (
    const expression of [
      'fnding.severity == "high"',
      "by.id == finding.id",
      "finding.tags.exists(t, t == other)",
      "finding.tags.exists(t, true) && t == 1",
      "other.exists(t, t)",
      "size(other) > 0",
      "finding.startsWith(other)",
      "true ? other : false",
      "[1, other] == []",
      '{"a": other} == {}',
      "finding[other]",
      "finding[?other].hasValue()",
      "!other",
      "-other < 0",
      "cel.bind(x, other, x)",
      "cel.bind(x, finding, true) && x",
      "other.?a.hasValue()",
    ]
  ) assertThrows(() => compile(expression), FactoryError, "it may read");
});

Deno.test("rules: accepts variables an expression binds itself", () => {
  for (
    const expression of [
      "finding.tags.all(t, t != subject)",
      "finding.a.exists(x, finding.b.exists(y, x == y))",
      "finding.a.map(x, x > 1, x + 1) == [2]",
      "finding.a.filter(x, x > 1).size() == 1",
      "cel.bind(x, finding.a, x == 1)",
      "type(finding.a) == int",
      "finding.?data.?cvss.orValue(0) >= 7",
      '{"a": finding.a}.a == 1',
    ]
  ) compile(expression);
});

Deno.test("rules: refuses a kind of node it does not know", () => {
  const parse = () =>
    Object.assign(() => true, { ast: { op: "future", args: [] } });
  assertThrows(
    () =>
      RuleSet.compile(
        { createCelEnvironment: () => ({ parse }) },
        specs,
        { blockWhen: "true" },
      ),
    FactoryError,
    'uses "future"',
  );
});

Deno.test("rules: one that throws or gives no boolean falls to its safe side", () => {
  const rules = RuleSet.compile(context, specs, {
    blockWhen: "finding.data.cvss >= 7",
    acceptWhen: "finding.title",
  });
  const blocked = rules.evaluate("blockWhen", { finding: { data: {} } });
  assertEquals(blocked?.value, true);
  assertEquals(blocked?.failure?.includes("could not be evaluated"), true);
  const accepted = rules.evaluate("acceptWhen", { finding: { title: "yes" } });
  assertEquals(accepted?.value, false);
  assertEquals(accepted?.failure?.includes("no true or false"), true);
});
