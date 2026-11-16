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

import { assert, assertEquals } from "@std/assert";
import { evaluate } from "npm:@marcbachmann/cel-js@7.6.1";
import {
  celClauses,
  type Clause,
  clausesExclusive,
  clausesWhen,
  gateClauses,
} from "./gate_clauses.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  type GateSpec,
  parseDefinition,
  type TransitionSpec,
} from "./definition_schema.ts";
import { evaluateGates } from "./gates.ts";
import type { RunRecord } from "./run_record.ts";
import {
  loadRun,
  memoryStore,
  recordProduct,
  type RunStore,
  startRun,
} from "./run_store.ts";
import { ALICE, expectNow, TEST_TRACKER, testEnv } from "./test_support.ts";

/** A clause as text: literals in order, `=T`/`=F` for the value. */
function show(clauses: Clause[]): string[] {
  return clauses.map((c) =>
    c.map((l) => `${l.atom.key}=${l.value ? "T" : "F"}`).join(" | ")
  );
}

const cel = (expr: string): GateSpec => ({ type: "cel", config: { expr } });
const recorded = (
  name: string,
  requireField?: Record<string, unknown>,
): GateSpec => ({
  type: "evidence-recorded",
  config: { name, ...(requireField ? { requireField } : {}) },
} as GateSpec);

// --- translation ----------------------------------------------------------

Deno.test("gate clauses: spellings of one comparison or existence test share an atom", () => {
  const same = (exprs: string[]) => {
    const [first, ...rest] = exprs.map((e) => show(celClauses(e)));
    for (const [i, other] of rest.entries()) {
      assertEquals(other, first, exprs[i + 1]);
    }
  };
  same(['"x" in evidence', "has(evidence.x)", 'has(evidence["x"])']);
  same(["a.v < 2", "2 > a.v", 'a["v"] < 2']);
  same(["a.v <= 2", "2 >= a.v"]);
  same(["evidence.x.stage == stage.id", 'stage["id"] == evidence["x"].stage']);
  same(["a.v != 2", "!(a.v == 2)", "!(2 == a.v)"]);
  same(["!(a && b)", "!a || !b"]);
  same(["!(a || b)", "!a && !b"]);
  same(["a", "!!a"]);
});

Deno.test("gate clauses: && splits clauses, || and negated && join literals", () => {
  assertEquals(show(celClauses("a.v < 2 && b")), [
    'lt(.(id:a,"v"),int:2)=T',
    "expr(id:b)=T",
  ]);
  assertEquals(show(celClauses('!("x" in evidence) || b')), [
    'exists(evidence,"x")=F | expr(id:b)=T',
  ]);
  assertEquals(show(celClauses("(a && b) || c")), [
    "expr(id:a)=T | expr(id:c)=T",
    "expr(id:b)=T | expr(id:c)=T",
  ]);
});

Deno.test("gate clauses: literal types, other maps and payload tests keep distinct atoms", () => {
  const atoms = (expr: string) => show(celClauses(expr))[0];
  assert(atoms("a.v < 2") !== atoms("a.v < 2.0"));
  assert(atoms('"x" in evidence') !== atoms('"x" in validations.evidence'));
  assert(atoms('"x" in evidence') !== atoms('"x" in artifacts'));
  assert(atoms("has(evidence.x)") !== atoms("has(evidence.x.payload.f)"));
  assert(atoms("a.v < 2u") !== atoms("a.v < 2u"), "uint has no stable key");
});

Deno.test("gate clauses: an n-ary && or || takes every operand", () => {
  const id = (name: string) => ({ op: "id", args: name });
  const node = (op: string) => ({ op, args: [id("a"), id("b"), id("c")] });
  assertEquals(show(clausesWhen(node("||"), true)), [
    "expr(id:a)=T | expr(id:b)=T | expr(id:c)=T",
  ]);
  assertEquals(show(clausesWhen(node("&&"), true)), [
    "expr(id:a)=T",
    "expr(id:b)=T",
    "expr(id:c)=T",
  ]);
  assertEquals(show(clausesWhen(node("&&"), false)), [
    "expr(id:a)=F | expr(id:b)=F | expr(id:c)=F",
  ]);
  assertEquals(clausesWhen({ op: "||", args: [] }, true), []);
});

Deno.test("gate clauses: past the cap, distribution drops the expression's clauses", () => {
  const wide = Array.from({ length: 6 }, (_, i) => `(a${i} && b${i})`).join(
    " || ",
  );
  assertEquals(celClauses(wide), []);
  assertEquals(celClauses("a ||"), [], "a parse error yields nothing");
});

Deno.test("gate clauses: evidence-recorded requires the record in this stage and cycle", () => {
  assertEquals(show(gateClauses(recorded("x"))), [
    'exists(evidence,"x")=T',
    'eq(.(.(id:evidence,"x"),"stage"),.(id:stage,"id"))=T',
    'eq(.(.(id:evidence,"x"),"cycle"),.(id:stage,"cycle"))=T',
  ]);
  assertEquals(
    gateClauses(
      { type: "max-cycles", config: { stage: "s", limit: 2 } } as GateSpec,
    ),
    [],
  );
});

// --- the cel-js semantics the translation relies on -----------------------

type Outcome = boolean | "error" | "other";

function run(expr: string, ctx: Record<string, unknown>): Outcome {
  try {
    const v = evaluate(expr, ctx);
    return typeof v === "boolean" ? v : "other";
  } catch {
    return "error";
  }
}

/** Values for an operand, including the ones that make comparisons error. */
const VALUES: [string, Record<string, unknown>][] = [
  ["-1", { v: -1 }],
  ["2", { v: 2 }],
  ["2.5", { v: 2.5 }],
  ["3", { v: 3 }],
  ["NaN", { v: NaN }],
  ["null", { v: null }],
  ['"2"', { v: "2" }],
  ['"b"', { v: "b" }],
  ["[1]", { v: [1] }],
  ["true", { v: true }],
  ["{}", { v: {} }],
  ["missing", {}],
];

Deno.test("gate clauses: cel-js comparison identities hold for every operand pair", () => {
  const rhs = ["2", "2.0", "'b'", "b.v"];
  for (const [an, a] of VALUES) {
    for (const [bn, b] of VALUES) {
      const ctx = { a, b };
      for (const r of rhs) {
        const at = `a=${an} b=${bn} r=${r}`;
        assertEquals(run(`a.v > ${r}`, ctx), run(`${r} < a.v`, ctx), at);
        assertEquals(run(`a.v >= ${r}`, ctx), run(`${r} <= a.v`, ctx), at);
        assertEquals(run(`a.v == ${r}`, ctx), run(`${r} == a.v`, ctx), at);
        assertEquals(
          run(`a.v != ${r}`, ctx),
          run(`!(a.v == ${r})`, ctx),
          at,
        );
        assertEquals(run(`a["v"] < ${r}`, ctx), run(`a.v < ${r}`, ctx), at);
        assert(
          !(run(`a.v < ${r}`, ctx) === true &&
            run(`${r} <= a.v`, ctx) === true),
          at,
        );
      }
    }
  }
  for (const evidence of [{}, { x: { stage: "s" } }]) {
    assertEquals(
      run("has(evidence.x)", { evidence }),
      run('"x" in evidence', { evidence }),
    );
  }
});

Deno.test("gate clauses: cel-js logic is only true or false when the clauses say", () => {
  const sides: [string, unknown][] = [
    ["true", true],
    ["false", false],
    ["error", undefined],
    ["other", 1],
  ];
  for (const [an, a] of sides) {
    for (const [bn, b] of sides) {
      const ctx = {
        s: {
          ...(a === undefined ? {} : { a }),
          ...(b === undefined ? {} : { b }),
        },
      };
      const at = `a=${an} b=${bn}`;
      const and = run("s.a && s.b", ctx);
      const or = run("s.a || s.b", ctx);
      if (and === true) assert(an === "true" && bn === "true", at);
      if (and === false) assert(an === "false" || bn === "false", at);
      if (or === true) assert(an === "true" || bn === "true", at);
      if (or === false) assert(an === "false" && bn === "false", at);
    }
    const not = run("!s.a", { s: a === undefined ? {} : { a } });
    if (not === true) assertEquals(an, "false");
    if (not === false) assertEquals(an, "true");
  }
});

// --- soundness against the real gate evaluators ----------------------------

function soundnessDefinition(): FactoryDefinition {
  const result = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "s",
        initial: true,
        evidence: [
          { name: "x", schema: { type: "object" } },
          { name: "e", schema: { type: "object" } },
        ],
        transitions: [{ name: "done", to: "t" }],
      },
      { id: "t", terminal: true },
    ],
  });
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

const DEFINITION = soundnessDefinition();

async function started(): Promise<RunStore> {
  const store = memoryStore();
  await startRun(
    store,
    DEFINITION,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:g",
    },
    ALICE,
    testEnv(),
  );
  return store;
}

async function recordEvidence(
  store: RunStore,
  name: string,
  payload: Record<string, unknown>,
): Promise<RunRecord> {
  const result = await recordProduct(
    store,
    DEFINITION,
    await expectNow(store),
    "evidence",
    name,
    payload,
    ALICE,
    testEnv(),
  );
  assert(result.ok, JSON.stringify(result));
  const run = await loadRun(store);
  assert(run !== null);
  return run;
}

async function passes(
  run: RunRecord,
  store: RunStore,
  gate: GateSpec,
): Promise<boolean> {
  const transition: TransitionSpec = { name: "probe", to: "t", gates: [gate] };
  const checks = await evaluateGates(
    run,
    DEFINITION,
    transition,
    store,
    testEnv(),
  );
  return checks.every((c) => c.pass);
}

interface Pair {
  a: GateSpec;
  b: GateSpec;
  /** What the analyser must say. */
  exclusive: boolean;
  /** Some state lets both pass: checks the table can see a real overlap. */
  overlap?: true;
}

/** For every state, a pair the analyser calls exclusive never both passes;
 * the analyser's verdict matches the table; and overlap rows do overlap. */
async function assertSound(
  pairs: Pair[],
  states: { name: string; run: RunRecord; store: RunStore }[],
) {
  for (const pair of pairs) {
    const at = JSON.stringify([pair.a.config, pair.b.config]);
    assertEquals(clausesExclusive([pair.a], [pair.b]), pair.exclusive, at);
    let overlap = false;
    for (const state of states) {
      const both = await passes(state.run, state.store, pair.a) &&
        await passes(state.run, state.store, pair.b);
      if (pair.exclusive) assert(!both, `${at} both pass in ${state.name}`);
      overlap ||= both;
    }
    if (pair.overlap) assert(overlap, `${at} never overlaps`);
  }
}

const NOT_HERE = '!("x" in evidence && evidence["x"].stage == stage.id && ' +
  'evidence["x"].cycle == stage.cycle)';

Deno.test("gate clauses: evidence-recorded and absence tests are never both passing when called exclusive", async () => {
  // Every combination of where x was recorded and the stage's current
  // cycle, plus x never recorded, for payloads with and without f.
  const states: { name: string; run: RunRecord; store: RunStore }[] = [];
  const absent = await started();
  states.push({ name: "absent", run: (await loadRun(absent))!, store: absent });
  for (const payload of [{ f: 1 }, {}]) {
    const store = await started();
    const base = await recordEvidence(store, "x", payload);
    for (const stage of ["s", "t"]) {
      for (const cycle of [1, 2]) {
        for (const entries of [1, 2]) {
          const run = structuredClone(base);
          run.entries = { ...run.entries, s: entries };
          run.products.evidence.x = {
            ...run.products.evidence.x,
            stage,
            cycle,
          };
          states.push({
            name: `${
              JSON.stringify(payload)
            } in ${stage}#${cycle}, s#${entries}`,
            run,
            store,
          });
        }
      }
    }
  }
  const exclusive = [
    NOT_HERE,
    '!("x" in evidence) || evidence["x"].stage != stage.id || ' +
    'evidence["x"].cycle != stage.cycle',
    "!(stage.cycle == evidence.x.cycle && has(evidence.x) && stage.id == evidence.x.stage)",
    '!("x" in evidence)',
    "!has(evidence.x)",
    "item.key != '' && !has(evidence.x)",
    '!(evidence["x"].cycle == stage.cycle)',
  ];
  const notExclusive: [string, boolean][] = [
    ["!has(evidence.x.payload.f)", true],
    ['!("x" in evidence && item.key == "")', true],
    ['!("x" in evidence && evidence["x"].stage == "t")', true],
    ['!("x" in evidence && evidence["e"].stage == stage.id)', false],
    ['!("e" in evidence)', true],
    ['!("x" in validations.evidence)', true],
    ["!has(evidence.x) || item.key == 'wi-1'", true],
  ];
  const pairs: Pair[] = [];
  for (const gate of [recorded("x"), recorded("x", { f: 1 })]) {
    for (const expr of exclusive) {
      pairs.push({ a: gate, b: cel(expr), exclusive: true });
    }
    for (const [expr, overlap] of notExclusive) {
      pairs.push({
        a: gate,
        b: cel(expr),
        exclusive: false,
        // requireField f makes a test that f is absent fail with it.
        ...(overlap && !(gate.config as { requireField?: unknown }).requireField
          ? { overlap: true as const }
          : {}),
      });
    }
  }
  await assertSound(pairs, states);
});

Deno.test("gate clauses: complementary comparisons are never both passing when called exclusive", async () => {
  const values: [string, Record<string, unknown>][] = [
    ["-1", { v: -1 }],
    ["0", { v: 0 }],
    ["2", { v: 2 }],
    ["2.5", { v: 2.5 }],
    ["3", { v: 3 }],
    ["null", { v: null }],
    ['"2"', { v: "2" }],
    ["[1]", { v: [1] }],
    ["true", { v: true }],
    ["{}", { v: {} }],
    ["missing", {}],
  ];
  const states = [];
  for (const [name, payload] of values) {
    const store = await started();
    states.push({
      name,
      run: await recordEvidence(store, "e", payload),
      store,
    });
  }
  const V = 'evidence["e"].payload.v';
  const pair = (
    a: string,
    b: string,
    exclusive: boolean,
    overlap = false,
  ): Pair => ({
    a: cel(a),
    b: cel(b),
    exclusive,
    ...(overlap ? { overlap: true as const } : {}),
  });
  await assertSound([
    pair(`${V} >= 2`, `${V} < 2`, true),
    pair(`2 > ${V}`, `${V} >= 2`, true),
    pair(`${V} <= 2`, `${V} > 2`, true),
    pair(`${V} == 2`, `${V} != 2`, true),
    pair(`${V} == 2`, `!(${V} == 2)`, true),
    pair(`${V} < 2 && item.key != ''`, `${V} >= 2`, true),
    pair(`!(${V} >= 2) || item.key == 'nope'`, `${V} >= 2`, false),
    pair(`${V} <= 2`, `${V} >= 2`, false, true),
    // v 0 makes v / 0.0 NaN: both comparisons false, so both negations pass.
    pair(`!(${V} / 0.0 < 2.0)`, `!(${V} / 0.0 >= 2.0)`, false, true),
    pair(`${V} >= 2`, `${V} < 3`, false, true),
    pair(`${V} == 2`, `${V} == 3`, false),
    pair(`${V} >= 2`, `${V} < 2.0`, false),
  ], states);
});
