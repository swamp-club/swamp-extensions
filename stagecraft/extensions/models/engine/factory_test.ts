// Copyright (C) 2026 System Initiative, Inc.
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
  assertFalse,
  assertMatch,
  assertRejects,
  assertStrictEquals,
  assertThrows,
} from "@std/assert";
import { DEFINITION_SCHEMA_VERSION } from "../_lib/engine/definition_schema.ts";
import { parse as parseYaml } from "@std/yaml";
import { FactoryArgumentsSchema, model as factory } from "./factory.ts";
import { fakeSwamp } from "../_lib/engine/fake_swamp.ts";
import {
  definitionItem,
  recordStore,
} from "../_lib/engine/studio_work_items_testing.ts";
import {
  DRIVER_TURN_NAME,
  DRIVER_TURN_SPEC,
  DriverTurnSchema,
} from "../_lib/engine/driver_turn.ts";
import {
  WAITING_NAME,
  WAITING_SPEC,
  WaitingListSchema,
} from "../_lib/engine/waiting.ts";
import { z } from "npm:zod@4.6.7";
import {
  FACTORY_TYPE,
  nthKey,
  prefixProblem,
  ticketKeyBase,
  trackerPrefix,
} from "../_lib/engine/work_item_ops.ts";

const BUILD = new URL(
  "../../../.claude/skills/stagecraft/references/examples/build-swamp-extension.yaml",
  import.meta.url,
);

/** The build-swamp-extension example's definition block. */
async function buildDefinition(): Promise<Record<string, unknown>> {
  const example = parseYaml(await Deno.readTextFile(BUILD)) as {
    definition: Record<string, unknown>;
  };
  return example.definition;
}

Deno.test("factory: the globalArguments schema survives swamp's .partial() and takes a definition, a tracker and scenarios", async () => {
  // swamp validates globalArguments with schema.partial() before every
  // method; zod throws on .partial() of a refined top level, and swamp then
  // falls back to checking key by key. This guards against adding one.
  const partial = FactoryArgumentsSchema.partial();
  const definition = await buildDefinition();
  const args = { definition, tracker: "board", scenarios: [] };
  assert(partial.safeParse(args).success);
  assert(FactoryArgumentsSchema.safeParse(args).success);
  // Created with only its tracker, before the definition is written in.
  assert(FactoryArgumentsSchema.safeParse({ tracker: "board" }).success);
  assertFalse(FactoryArgumentsSchema.safeParse({ definition }).success);
  // partial() is shallow: a definition that is present is checked in full,
  // refinements included.
  const stages = structuredClone(definition.stages) as {
    transitions: unknown[];
  }[];
  stages[1].transitions.push({ name: "nowhere", to: "missing" });
  const bad = partial.safeParse({ definition: { ...definition, stages } });
  assertFalse(bad.success);
  assert(
    bad.error.issues.some((i) =>
      i.path[0] === "definition" && i.message.includes("'missing'")
    ),
    JSON.stringify(bad.error.issues),
  );
});

Deno.test("factory: the schema reads every schemaVersion the runtime reads, and refuses a newer one by name", async () => {
  // swamp behavior validate checks globalArguments without running upgrades
  // (swamp-club #3196), so the schema upgrades the definition itself.
  const definition = await buildDefinition();
  assert(
    FactoryArgumentsSchema.safeParse({ definition, tracker: "b" }).success,
  );
  const newer = { ...definition, schemaVersion: DEFINITION_SCHEMA_VERSION + 1 };
  const refused = FactoryArgumentsSchema.partial().safeParse({
    definition: newer,
  });
  assertFalse(refused.success);
  assert(
    refused.error.issues.some((i) =>
      i.path.join(".") === "definition.schemaVersion" &&
      i.message.includes("needs a newer @swamp/stagecraft")
    ),
    JSON.stringify(refused.error.issues),
  );
});

Deno.test("factory: the JSON Schema swamp shows still describes the definition", () => {
  const schema = z.toJSONSchema(FactoryArgumentsSchema) as unknown as {
    properties: { definition: { properties?: Record<string, unknown> } };
  };
  const definition = schema.properties.definition.properties ?? {};
  for (const key of ["schemaVersion", "stages", "globalTransitions"]) {
    assert(key in definition, key);
  }
});

Deno.test("factory: its upgrades end at its version and leave a current definition alone", async () => {
  // swamp refuses a model whose last upgrade is not its version.
  const upgrades = factory.upgrades;
  assertEquals(upgrades.at(-1)?.toVersion, factory.version);
  const args = { definition: await buildDefinition(), tracker: "board" };
  for (const upgrade of upgrades) {
    assertStrictEquals(upgrade.upgradeAttributes(args), args);
  }
});

Deno.test("factory: definition and scenarios are marked as foreign template text", () => {
  // swamp's template scan reads this mark, so {{name}} placeholders neither
  // warn nor fail swamp behavior validate (foreign_template_fields.ts in swamp).
  const shape = FactoryArgumentsSchema.shape;
  for (const key of ["definition", "scenarios"] as const) {
    const meta = z.globalRegistry.get(shape[key]) as
      | { foreignTemplate?: boolean }
      | undefined;
    assertEquals(meta?.foreignTemplate, true, key);
  }
});

// --- the tracker binding -----------------------------------------------------

Deno.test("factory: validate names the tracker the factory is bound to", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await factory.methods.validate.execute({}, swamp.context("team"));
  assertEquals(swamp.logs.at(-1)?.props?.tracker, {
    instance: "board",
    kind: "builtin",
  });
  assert(
    String(swamp.logs.at(-1)?.props?.summary).endsWith(
      "; tracker 'board' (builtin)",
    ),
  );
});

Deno.test("factory: validate refuses a factory that names no tracker", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), { tracker: null });
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "factory 'team' names no tracker: create a " +
      "@swamp/stagecraft/tracker instance",
  );
});

Deno.test("factory: validate refuses a tracker no model is named", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), { tracker: "board" });
  swamp.definitions.delete("board");
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "factory 'team' names tracker 'board', but no model is named 'board': " +
      "create it with swamp behavior create @swamp/stagecraft/tracker board",
  );
});

Deno.test("factory: validate refuses a tracker of another kind than the definition's", async () => {
  const swamp = fakeSwamp();
  swamp.definitions.set("board", {
    globalArguments: {},
    type: "@swamp/stagecraft/linear",
  });
  const definition = await buildDefinition();
  definition.tracker = { kind: "swamp-club" };
  swamp.factory("team", definition, { tracker: "board" });
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "factory 'team' has a definition for a swamp-club tracker, which is a " +
      "@swamp/stagecraft/swamp-club, but its tracker 'board' is a " +
      "@swamp/stagecraft/linear",
  );
});

Deno.test("factory: validate reports a valid definition", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await factory.methods.validate.execute({}, swamp.context("team"));
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assert(
    summary.startsWith(
      "factory 'team' is valid: 9 stages",
    ),
    summary,
  );
});

Deno.test("factory: validate logs each graph warning", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await factory.methods.validate.execute({}, swamp.context("team"));
  const warnings = swamp.logs.filter((l) => l.message === "{warning}");
  assertEquals(
    warnings.map((l) => l.props?.code),
    ["default-cycle-bound", "default-cycle-bound"],
  );
  assert(
    String(warnings[0].props?.warning).startsWith(
      "stages.0 (from stage 'plan'): the loop through 'plan', 'plan-review'",
    ),
  );
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(", 2 warning(s), "),
  );
});

Deno.test("factory: validate warns about a way back with no description", async () => {
  const definition = await buildDefinition();
  const stages = definition.stages as {
    id: string;
    transitions?: { name: string; description?: string }[];
  }[];
  const review = stages.find((s) => s.id === "plan-review");
  const rework = review?.transitions?.find((t) => t.name === "rework");
  assert(rework !== undefined);
  delete rework.description;
  const swamp = fakeSwamp();
  swamp.factory("team", definition);
  await factory.methods.validate.execute({}, swamp.context("team"));
  const warnings = swamp.logs.filter((l) => l.message === "{warning}");
  assertEquals(warnings.map((l) => l.props?.code), [
    "default-cycle-bound",
    "undescribed-way-back",
    "default-cycle-bound",
  ]);
});

// --- saved scenarios ---------------------------------------------------------

const PLAN_TO_REVIEW = `scenario: plan-to-review
steps:
  - record: { artifact: plan }
    payload:
      summary: Add list
      steps: [{ description: Add list, files: [x.ts] }]
      testingStrategy: Unit tests
      versionBump: { needed: true, reason: New method }
  - move: submit
  - move: approve
    expect: { refused: "awaiting approval 'plan-approval'" }
  - expect: { stage: plan-review }
`;

/** The plan-to-review scenario, as data; `edit` changes its text first. */
function planToReview(edit: (text: string) => string = (t) => t): unknown {
  return parseYaml(edit(PLAN_TO_REVIEW));
}

Deno.test("factory: validate runs the saved scenarios and counts them in its summary", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), {
    scenarios: [planToReview()],
  });
  await factory.methods.validate.execute({}, swamp.context("team"));
  const passed = swamp.logs.filter((l) => l.message === "{scenario}");
  assertEquals(passed.map((l) => l.props?.scenario), [
    "scenarios.0 (plan-to-review): passed, 4 steps",
  ]);
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      ", 1 saved scenario(s) passed; ",
    ),
  );
});

Deno.test("factory: validate passes with no saved scenarios", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition());
  await factory.methods.validate.execute({}, swamp.context("team"));
  assert(
    String(swamp.logs.at(-1)?.props?.summary).includes(
      ", 0 saved scenario(s) passed; ",
    ),
  );
});

Deno.test("factory: validate fails on an unexpected step, naming the scenario and step", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), {
    scenarios: [
      planToReview((t) =>
        t.replace("awaiting approval 'plan-approval'", "a different message")
      ),
    ],
  });
  const error = await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
  );
  assertMatch(
    error.message,
    /1 of 1 saved scenario\(s\) failed:\nscenarios\.0 \(plan-to-review\) step 3 \(move approve\): expected a refusal mentioning "a different message", but it was refused for another reason: .*awaiting approval 'plan-approval'/,
  );
});

Deno.test("factory: validate fails on malformed scenarios, reporting each with its path", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), {
    scenarios: [
      planToReview(),
      parseYaml("scenario: b\nsteps:\n  - move: submit\n    wait: 5\n"),
      { scenario: "c", factory: "team", steps: [{ move: "submit" }] },
    ],
  });
  const error = await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
  );
  assertEquals(
    error.message,
    "factory 'team' has saved scenarios that are not valid " +
      "(globalArguments.scenarios):\n" +
      "  scenarios.1.steps.0: a step has one verb, not move and wait\n" +
      '  scenarios.2: Unrecognized key: "factory"',
  );
});

Deno.test("factory: validate refuses two saved scenarios with one name", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", await buildDefinition(), {
    scenarios: [planToReview(), planToReview()],
  });
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "  scenarios.1.scenario: another scenario is already named 'plan-to-review'",
  );
});

Deno.test("factory: validate fails on a graph error, listing it with its path", async () => {
  const swamp = fakeSwamp();
  const definition = await buildDefinition();
  const stages = definition.stages as { transitions: unknown[] }[];
  // checks is recorded by the check stage, so plan can never see it.
  stages[0].transitions.push({
    name: "shortcut",
    to: "code-review",
    gates: [{ type: "evidence-recorded", config: { name: "checks" } }],
  });
  swamp.factory("team", definition);
  const error = await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
  );
  const text = (error as Error).message;
  assert(text.includes("factory 'team' has design errors:"), text);
  assert(
    text.includes(
      "stages.0.transitions.2 (from stage 'plan'): transition 'shortcut' (to 'code-review') can never pass",
    ),
    text,
  );
  assert(text.includes("warnings:\nstages.0 (from stage 'plan')"), text);
});

Deno.test("factory: validate fails when the graph analysis stops at the state cap", async () => {
  // 15 stages, each with a manual transition to every other and to done: the
  // structural pass meets 15 * 2^14 (stage, entered set) states, past the
  // default cap of 100,000. Nothing enters the orphan stage.
  const ids = Array.from({ length: 15 }, (_, i) => `s${i}`);
  const stages: Record<string, unknown>[] = ids.map((id, i) => ({
    id,
    ...(i === 0 ? { initial: true } : {}),
    maxCycles: 1,
    transitions: [...ids.filter((other) => other !== id), "done"].map(
      (to) => ({ name: `to-${to}`, to, manual: true }),
    ),
  }));
  stages.push(
    { id: "orphan", transitions: [{ name: "finish", to: "done" }] },
    { id: "done", terminal: true },
  );
  const swamp = fakeSwamp();
  swamp.factory("team", { schemaVersion: DEFINITION_SCHEMA_VERSION, stages });
  const error = await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
  );
  const text = (error as Error).message;
  assert(
    text.includes(
      "factory 'team' could not be checked in full: the graph analysis stopped at its cap of 100000 states",
    ),
    text,
  );
  assert(text.includes("the structural pass stopped at 100000 states"), text);
  assertMatch(text, /stages\.15[^\n]*: stage 'orphan'/);
  assert(!swamp.logs.some((l) => l.message === "{summary}"));
});

Deno.test("factory: validate reads the raw definition, so a platform expression gets the schema's own error", async () => {
  const swamp = fakeSwamp();
  const definition = await buildDefinition();
  const stages = definition.stages as {
    work: Record<string, unknown>;
    transitions: unknown[];
  }[];
  stages[0].work.systemPrompt = "Plan ${{ model.x }}";
  stages[1].transitions.push({ name: "nowhere", to: "missing" });
  swamp.factory("team", definition);
  const error = await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
  );
  const text = (error as Error).message;
  assert(text.includes("stages.0.work.systemPrompt: contains ${{ }}"), text);
  assert(text.includes("targets unknown stage 'missing'"), text);
});

Deno.test("trackerPrefix: the given prefix, a trailing '-' dropped, else the instance's name cut to 12", () => {
  assertEquals(trackerPrefix("blog", "board"), "blog");
  assertEquals(trackerPrefix("blog-", "board"), "blog");
  assertEquals(trackerPrefix(undefined, "board"), "board");
  assertEquals(trackerPrefix("", "board"), "board");
  // A name is made into a prefix: lowercase, other characters as '-', cut
  // to 12 with no trailing separator.
  assertEquals(trackerPrefix(undefined, "Team_Board"), "team-board");
  assertEquals(trackerPrefix(undefined, "engineering-tickets"), "engineering");
  assertThrows(
    () => trackerPrefix(undefined, "___"),
    Error,
    "has no letters or digits to make a prefix from",
  );
  assertThrows(() => trackerPrefix("Blog", "board"), Error, "lowercase");
  assertThrows(
    () => trackerPrefix("a".repeat(13), "board"),
    Error,
    "longer than 12",
  );
});

Deno.test("prefixProblem: lowercase letters, digits and '-', at most 12", () => {
  assertEquals(prefixProblem("blog"), null);
  assertEquals(prefixProblem("2026-ops"), null);
  assertEquals(prefixProblem("a".repeat(12)), null);
  for (const bad of ["", "-blog", "Blog", "blog_x", "a".repeat(13)]) {
    assert(prefixProblem(bad) !== null, bad);
  }
});

Deno.test("ticketKeyBase: a ticket's id as-is, lowercased; a bare number takes the prefix", () => {
  assertEquals(ticketKeyBase("ABC-12", "abc"), "abc-12");
  assertEquals(ticketKeyBase("ABC-12", "other"), "abc-12");
  assertEquals(ticketKeyBase("#2711", "lab"), "lab-2711");
  assertEquals(ticketKeyBase("2711", "lab"), "lab-2711");
  assertEquals(ticketKeyBase("blog-12", "blog"), "blog-12");
  // Other characters become single hyphens, none at either end.
  assertEquals(ticketKeyBase("  Ops/Infra.7 ", "x"), "ops-infra-7");
  assertEquals(ticketKeyBase("Café-3", "x"), "cafe-3");
  assertThrows(
    () => ticketKeyBase("###", "x"),
    Error,
    "has no letters or digits to make a key from",
  );
  // A longer id is cut to 64 characters, with no trailing separator.
  assertEquals(ticketKeyBase("a".repeat(70), "x"), "a".repeat(64));
  assertEquals(ticketKeyBase(`${"a".repeat(63)}-b`, "x"), "a".repeat(63));
});

Deno.test("nthKey: the base, then -n; a qualifier goes between, cut to fit 64", () => {
  assertEquals(nthKey("abc-12", 1), "abc-12");
  assertEquals(nthKey("abc-12", 2), "abc-12-2");
  assertEquals(nthKey("abc-12", 1, "linear"), "abc-12-linear");
  assertEquals(nthKey("abc-12", 3, "linear"), "abc-12-linear-3");
  // The qualifier is made key-safe.
  assertEquals(nthKey("abc-12", 1, "Team_Linear"), "abc-12-team-linear");
  // A long qualifier is cut so the key fits, with no trailing separator.
  const key = nthKey("x".repeat(50), 2, "linear-tracker-for-the-team");
  assertEquals(key, `${"x".repeat(50)}-linear-trac-2`);
  assert(key.length <= 64);
  // An old id that fills 64 characters is cut before the number or the
  // qualifier, never refused.
  const old = `cue-${"board-shortcuts-".repeat(3)}${"x".repeat(7)}-r2ne`;
  assertEquals(old.length, 64);
  assertEquals(nthKey(old, 1), old);
  assertEquals(nthKey(old, 2), `${old.slice(0, 62)}-2`);
  assertEquals(nthKey(old, 1, "linear"), old);
  assertEquals(nthKey("x".repeat(60), 1, "linear"), `${"x".repeat(60)}-lin`);
  for (const k of [nthKey(old, 12), nthKey(old, 3, "linear")]) {
    assert(k.length <= 64, k);
  }
});

Deno.test("factory: validate refuses a definition of another type", async () => {
  const swamp = fakeSwamp();
  swamp.definitions.set("team", {
    globalArguments: await buildDefinition(),
    type: "@acme/other",
  });
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "is a @acme/other, not a factory",
  );
});

Deno.test("factory: the model's literal type is FACTORY_TYPE", () => {
  // swamp reads `type` from the source as a string literal, so it cannot be
  // the constant itself; this keeps the two in step.
  assert(factory.type === FACTORY_TYPE);
});

Deno.test("factory: validate refuses a factory with no definition yet, saying where to write one", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", undefined);
  await assertRejects(
    () => factory.methods.validate.execute({}, swamp.context("team")),
    Error,
    "factory 'team' has no definition: write one under " +
      "globalArguments.definition in its model definition",
  );
});

Deno.test("factory: has no init or new_key method; the skill writes the definition in, and claim names work items", () => {
  assertEquals(Object.keys(factory.methods).sort(), [
    "check_products",
    "driver_turn",
    "snapshot",
    "stale_pins",
    "validate",
    "waiting",
  ]);
});

Deno.test("factory: waiting writes one waiting record, the Board's list, and logs a line per work item", async () => {
  const store = recordStore();
  await definitionItem(
    {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "review",
          initial: true,
          transitions: [{
            name: "ship",
            to: "done",
            gates: [{ type: "human-approval", config: { id: "ok" } }],
          }],
        },
        { id: "done", terminal: true },
      ],
    },
    { scenario: "held", steps: [{ expect: { stage: "review" } }] },
    "team-1",
    store,
  );
  const swamp = fakeSwamp();
  const context = { ...swamp.context("team"), queryData: store.query };
  const written = store.records.length;
  const out = await factory.methods.waiting.execute({}, context);
  assertEquals(out.dataHandles, [{ name: "waiting", version: 1 }]);
  // Nothing of the work items' is written; only the factory's own record.
  assertEquals(store.records.length, written);
  assertEquals([...(swamp.resources.get("team")?.keys() ?? [])], [
    WAITING_NAME,
  ]);
  const record = WaitingListSchema.parse(
    swamp.resources.get("team")?.get(WAITING_NAME)?.[0],
  );
  assertEquals(record.factory, "team");
  assertEquals(record.items.map((i) => i.key), ["team-1"]);
  assertEquals(record.items[0].waiting?.exits[0].gateIds, ["ok"]);
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assertMatch(summary, /^factory 'team': 1 work item waiting on a person/);
  assertMatch(summary, /team-1: stage 'review'/);
  assertMatch(summary, /exit ship -> done: approval ok/);
  assertEquals(factory.methods.waiting.kind, "read");
  assert(WAITING_SPEC in factory.resources);
});

Deno.test("factory: driver_turn lists the work items whose next step is the driver's, since when, and writes only its own record (#5402)", async () => {
  const store = recordStore();
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "build",
        initial: true,
        work: {
          mode: "workflow",
          workflow: { name: "build-it" },
          resultEvidence: "build-run",
        },
        transitions: [{
          name: "built",
          to: "review",
          gates: [{
            type: "evidence-recorded",
            config: { name: "build-run" },
          }],
        }],
      },
      {
        id: "review",
        transitions: [{
          name: "ship",
          to: "done",
          gates: [{ type: "human-approval", config: { id: "ok" } }],
        }],
      },
      { id: "done", terminal: true },
    ],
  };
  // team-1 owes its build: a dispatch the drive workflow makes. team-2
  // has recorded it: an advance. team-3 waits on a person, which is not
  // the driver's turn.
  await definitionItem(
    definition,
    {
      scenario: "fresh",
      steps: [{ expect: { stage: "build" } }],
    },
    "team-1",
    store,
  );
  await definitionItem(
    definition,
    {
      scenario: "built",
      steps: [
        {
          record: { evidence: "build-run" },
          payload: { status: "succeeded", runId: "r1" },
        },
        { expect: { stage: "build" } },
      ],
    },
    "team-2",
    store,
  );
  await definitionItem(
    definition,
    {
      scenario: "review",
      steps: [
        {
          record: { evidence: "build-run" },
          payload: { status: "succeeded", runId: "r1" },
        },
        { move: "built" },
        { expect: { stage: "review" } },
      ],
    },
    "team-3",
    store,
  );
  const swamp = fakeSwamp();
  const context = { ...swamp.context("team"), queryData: store.query };
  const written = store.records.length;
  const out = await factory.methods.driver_turn.execute({}, context);
  assertEquals(out.dataHandles, [{ name: DRIVER_TURN_NAME, version: 1 }]);
  assertEquals(store.records.length, written);
  const record = DriverTurnSchema.parse(
    swamp.resources.get("team")?.get(DRIVER_TURN_NAME)?.[0],
  );
  assertEquals(
    record.items.map((i) => [i.key, i.kind, i.drivable, i.transition]),
    [
      ["team-1", "dispatch", true, null],
      ["team-2", "advance", true, "built"],
    ],
  );
  assertEquals(record.items[0].mode, "workflow");
  assert(record.items[1].since !== "");
  assertEquals(record.heldHidden, 0);
  assertEquals(record.problems, []);
  const summary = String(swamp.logs.at(-1)?.props?.summary);
  assertMatch(summary, /^factory 'team': 2 work items waiting on a driver/);
  assertMatch(summary, /team-2: stage 'build', advance since/);
  assertEquals(factory.methods.driver_turn.kind, "read");
  assert(DRIVER_TURN_SPEC in factory.resources);
});

Deno.test("factory: driver_turn lists an open dispatch as drivable only for the driverId that left it, and one unreadable finished item never stops the list (#5402)", async () => {
  const store = recordStore();
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "build",
        initial: true,
        work: {
          mode: "workflow",
          workflow: { name: "build-it" },
          resultEvidence: "build-run",
        },
        transitions: [
          {
            name: "built",
            to: "done",
            gates: [{
              type: "evidence-recorded",
              config: { name: "build-run" },
            }],
          },
          { name: "drop", to: "dropped", manual: true },
        ],
      },
      { id: "done", terminal: true },
      {
        id: "dropped",
        terminal: true,
        onEnter: { workflow: { name: "tidy" } },
      },
    ],
  };
  // A dispatch the sweep left open: scenarios do not dispatch, so it is
  // written into the stored run as dispatch writes it.
  const open = await definitionItem(
    definition,
    {
      scenario: "open",
      steps: [{ expect: { stage: "build" } }],
    },
    "team-1",
    store,
  );
  store.put(open.key, "run", {
    ...open.run,
    dispatches: [{
      id: 1,
      era: open.run.era,
      stage: "build",
      cycle: 1,
      at: "2026-12-11T10:00:00.000Z",
      actor: open.run.journal[0].actor,
      mode: "workflow",
      inputs: {},
      workflow: "build-it",
      driverId: "sweep",
    }],
  } as unknown as Record<string, unknown>);
  const dropped = await definitionItem(
    definition,
    {
      scenario: "dropped",
      steps: [{ move: "drop" }, { expect: { stage: "dropped" } }],
    },
    "team-2",
    store,
  );
  const read = async (driverId?: string) => {
    const swamp = fakeSwamp();
    await factory.methods.driver_turn.execute(
      driverId === undefined ? {} : { driverId },
      { ...swamp.context("team"), queryData: store.query },
    );
    return DriverTurnSchema.parse(
      swamp.resources.get("team")?.get(DRIVER_TURN_NAME)?.[0],
    );
  };
  const drivable = (list: { items: { key: string; drivable: boolean }[] }) =>
    list.items.map((i) => [i.key, i.drivable]);
  assertEquals(drivable(await read("sweep")), [["team-1", true], [
    "team-2",
    true,
  ]]);
  assertEquals(drivable(await read("webhook")), [["team-1", false], [
    "team-2",
    true,
  ]]);
  assertEquals(drivable(await read()), [["team-1", false], ["team-2", true]]);

  // A finished work item whose records cannot be read is a problem, not a
  // failed list.
  store.put(dropped.key, "run", { ...dropped.run, products: "broken" });
  const list = await read("sweep");
  assertEquals(list.items.map((i) => i.key), ["team-1"]);
  assertEquals(list.problems.map((p) => p.key), ["team-2"]);
});

Deno.test("factory: driver_turn leaves a held item's cooldowns out of recheckBy, marks a refusing result schema not drivable, and judges a finished item's onEnter from its run record (#5746)", async () => {
  const store = recordStore();
  const definition = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "build",
        initial: true,
        work: {
          mode: "workflow",
          workflow: { name: "build-it" },
          resultEvidence: "build-run",
        },
        transitions: [
          {
            name: "built",
            to: "done",
            gates: [{
              type: "cooldown",
              // Far ahead of any clock this test runs on.
              config: { afterEvidence: "build-run", seconds: 1e10 },
            }],
          },
          { name: "drop", to: "dropped", manual: true },
        ],
      },
      { id: "done", terminal: true },
      {
        id: "dropped",
        terminal: true,
        onEnter: { workflow: { name: "tidy" } },
      },
    ],
  };
  const cooling = await definitionItem(
    definition,
    {
      scenario: "cooling",
      steps: [
        {
          record: { evidence: "build-run" },
          payload: { status: "succeeded", runId: "r1" },
        },
        { expect: { stage: "build" } },
      ],
    },
    "team-1",
    store,
  );
  const dropped = await definitionItem(
    definition,
    {
      scenario: "dropped",
      steps: [
        { move: "drop", manual: true },
        { expect: { stage: "dropped" } },
      ],
    },
    "team-2",
    store,
  );
  const read = async () => {
    const swamp = fakeSwamp();
    await factory.methods.driver_turn.execute(
      { driverId: "sweep" },
      { ...swamp.context("team"), queryData: store.query },
    );
    return {
      list: DriverTurnSchema.parse(
        swamp.resources.get("team")?.get(DRIVER_TURN_NAME)?.[0],
      ),
      summary: String(swamp.logs.at(-1)?.props?.summary),
    };
  };
  // Unheld, the cooldown ahead is when the list can change.
  const first = (await read()).list;
  assert(first.recheckBy !== null);
  assertEquals(first.items.map((i) => [i.key, i.kind]), [[
    "team-2",
    "on-enter",
  ]]);

  // Held, nothing about it changes the list: no recheck for its cooldown.
  const actor = cooling.run.journal[0].actor;
  const event = {
    at: "2026-12-14T10:00:00.000Z",
    era: cooling.run.era,
    stage: "build",
    cycle: 1,
    actor,
  };
  store.put(cooling.key, "run", {
    ...cooling.run,
    journal: [...cooling.run.journal, {
      ...event,
      type: "held",
      reason: "waiting on legal",
    }],
  } as unknown as Record<string, unknown>);
  const held = (await read()).list;
  assertEquals(held.heldHidden, 1);
  assertEquals(held.recheckBy, null);
  assertEquals(held.items.map((i) => i.key), ["team-2"]);

  // A finished item whose onEnter succeeded is judged from its run record
  // alone (no status view is built for it), and left out.
  store.put(dropped.key, "run", {
    ...dropped.run,
    journal: [...dropped.run.journal, {
      ...event,
      stage: "dropped",
      type: "on_enter",
      key: `${dropped.key}:${dropped.run.era}:dropped:1`,
      target: "workflow tidy",
      outcome: "succeeded",
    }],
  } as unknown as Record<string, unknown>);
  assertEquals((await read()).list.items, []);

  // A result schema drive's payload cannot meet: listed, not drivable,
  // and the line says why.
  const strict = structuredClone(definition) as typeof definition & {
    stages: { evidence?: unknown[] }[];
  };
  (strict.stages[0] as { transitions: unknown[] }).transitions[0] = {
    name: "built",
    to: "done",
    gates: [{ type: "evidence-recorded", config: { name: "build-run" } }],
  };
  strict.stages[0].evidence = [{
    name: "build-run",
    schema: {
      type: "object",
      required: ["status", "runId", "passed"],
      properties: { passed: { type: "integer" } },
    },
  }];
  const store2 = recordStore();
  await definitionItem(
    strict,
    { scenario: "fresh", steps: [{ expect: { stage: "build" } }] },
    "team-3",
    store2,
  );
  const swamp = fakeSwamp();
  await factory.methods.driver_turn.execute(
    { driverId: "sweep" },
    { ...swamp.context("team"), queryData: store2.query },
  );
  const refused = DriverTurnSchema.parse(
    swamp.resources.get("team")?.get(DRIVER_TURN_NAME)?.[0],
  );
  assertEquals(
    refused.items.map((i) => [i.key, i.kind, i.drivable]),
    [["team-3", "dispatch", false]],
  );
  assertMatch(String(refused.items[0].resultRefused), /passed/);
  assertMatch(
    String(swamp.logs.at(-1)?.props?.summary),
    /not for @swamp\/stagecraft\/drive: the result evidence's schema refuses what drive records \(status and runId\): .*passed/,
  );
});

Deno.test("factory: waiting refuses, saying why, when swamp gives no data query", async () => {
  const swamp = fakeSwamp();
  const { queryData: _, ...context } = swamp.context("team");
  await assertRejects(
    () => factory.methods.waiting.execute({}, context),
    Error,
    "no data query (queryData)",
  );
  assertEquals(swamp.resources.get("team"), undefined);
});

Deno.test("factory: snapshot reads the repository, so on a worker it says to run it unplaced (#4937)", async () => {
  const swamp = fakeSwamp();
  swamp.factory("team", {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "plan",
        initial: true,
        work: { mode: "dispatch", systemPrompt: { file: "prompts/plan.md" } },
        transitions: [{ name: "done", to: "done" }],
      },
      { id: "done", terminal: true },
    ],
  });
  await assertRejects(
    () => factory.methods.snapshot.execute({}, swamp.context("team")),
    Error,
    "factory 'team': snapshot reads the files in the repository, and this " +
      "method has none (it runs on an enrolled worker): run it in a step " +
      "with no placement, which runs on the serve",
  );
});

Deno.test("factory: swamp's check of the globalArguments takes an include where a prompt or a skill goes, and nowhere else (#4937)", () => {
  const definition = (work: Record<string, unknown>) => ({
    tracker: "board",
    definition: {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "plan",
          initial: true,
          work: { mode: "dispatch", ...work },
          transitions: [{ name: "done", to: "done" }],
        },
        { id: "done", terminal: true },
      ],
    },
  });
  assertEquals(
    FactoryArgumentsSchema.safeParse(definition({
      systemPrompt: { file: "prompts/plan.md" },
      command: { file: "prompts/command.md" },
      constraints: { file: "prompts/constraints.md" },
      skills: ["review", { file: "skills/s.md" }],
    })).success,
    true,
  );
  assertEquals(
    FactoryArgumentsSchema.safeParse(definition({
      description: { file: "prompts/about.md" },
    })).success,
    false,
  );
});
