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
import { parse as parseYaml } from "@std/yaml";
import { parseExample } from "./fake_swamp.ts";
import {
  analyzeDefinition,
  formatFinding,
  type GraphFinding,
  type GraphReport,
} from "./graph.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";

function definition(yaml: string): FactoryDefinition {
  const result = parseDefinition(
    parseYaml(`schemaVersion: ${DEFINITION_SCHEMA_VERSION}\n${yaml}`),
  );
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

/** Findings as `code path [stage]` lines, for compact assertions. */
function codes(findings: GraphFinding[]): string[] {
  return findings.map((f) =>
    `${f.code} ${f.path}${f.stage !== undefined ? ` [${f.stage}]` : ""}`
  );
}

function only(report: GraphReport, code: string): GraphFinding {
  const found = [...report.errors, ...report.warnings].filter((f) =>
    f.code === code
  );
  assertEquals(found.length, 1, JSON.stringify(found, null, 2));
  return found[0];
}

const OBJECT = "{ type: object }";

// --- reachability and dead ends ---------------------------------------------

Deno.test("graph: a stage behind a gate that can never pass is unreachable", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    transitions:
      - name: finish
        to: done
      - name: detour
        to: orphan
        gates:
          - type: evidence-recorded
            config: { name: proof }
  - id: orphan
    evidence: [{ name: proof, schema: ${OBJECT} }]
    transitions: [{ name: back, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(codes(report.errors), [
    "gate-never-passes stages.0.transitions.1 [a]",
    "unreachable-stage stages.1 [orphan]",
  ]);
  const gate = report.errors[0];
  assert(
    gate.message.includes("which stage 'a' does not record"),
    gate.message,
  );
  assertEquals(gate.trace, ["a"]);
  assertEquals(report.warnings, []);
});

Deno.test("graph: evidence recorded by the stage itself passes", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    evidence: [{ name: proof, schema: ${OBJECT} }]
    transitions:
      - name: finish
        to: done
        gates:
          - type: evidence-recorded
            config: { name: proof }
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

Deno.test("graph: a loop with no way to a terminal stage is a dead end", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    maxCycles: 3
    transitions:
      - name: finish
        to: done
        gates:
          - type: artifact-exists
            config: { artifact: never }
      - name: spin
        to: b
  - id: b
    artifacts: [{ name: never, schema: ${OBJECT} }]
    transitions: [{ name: back, to: b }]
  - id: done
    terminal: true
`));
  // done is unreachable too: finish was its only way in.
  assertEquals(codes(report.errors), [
    "dead-end stages.0 [a]",
    "gate-never-passes stages.0.transitions.0 [a]",
    "dead-end stages.1 [b]",
    "unreachable-stage stages.2 [done]",
  ]);
  assertEquals(report.errors[2].trace, ["a", "b"]);
});

Deno.test("graph: a global transition to a stage that cannot finish is no way out", () => {
  // escalate leads to triage, which only loops on itself, so it rescues
  // nothing: a and b are still dead ends.
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    maxCycles: 3
    transitions: [{ name: next, to: b }]
  - id: b
    maxCycles: 3
    transitions: [{ name: back, to: a }]
  - id: triage
    maxCycles: 3
    transitions: [{ name: again, to: triage, manual: true }]
  - id: done
    terminal: true
globalTransitions:
  - name: escalate
    to: triage
    gates: [{ type: human-approval, config: { id: escalation } }]
`));
  assertEquals(codes(report.errors), [
    "dead-end stages.0 [a]",
    "dead-end stages.1 [b]",
    "dead-end stages.2 [triage]",
    "unreachable-stage stages.3 [done]",
  ]);
});

Deno.test("graph: a loop left only through a global transition is escape-only", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    maxCycles: 3
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: back, to: a, description: goes back }]
  - id: abandoned
    terminal: true
globalTransitions:
  - name: abandon
    to: abandoned
    gates: [{ type: human-approval, config: { id: abandon } }]
`));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), ["escape-only stages.0 [a]"]);
  assert(report.warnings[0].message.includes("'a', 'b'"));
});

// --- gates --------------------------------------------------------------------

Deno.test("graph: artifact-fresh recordedThisCycle needs the stage to declare the artifact", () => {
  const doc = (declaredBy: "a" | "b") =>
    definition(`
stages:
  - id: a
    initial: true
    artifacts:
      - { name: subject, schema: ${OBJECT} }
${
      declaredBy === "a"
        ? "      - { name: review, kind: findings, reviews: subject }"
        : ""
    }
    transitions:
      - name: next
        to: b
      - name: finish
        to: done
        gates:
          - type: artifact-fresh
            config: { artifact: review, recordedThisCycle: true }
  - id: b
    maxCycles: 2
${
      declaredBy === "b"
        ? "    artifacts:\n      - { name: review, kind: findings, reviews: subject }"
        : ""
    }
    transitions: [{ name: back, to: a }]
  - id: done
    terminal: true
`);
  // finish is the only way to done, so the never-passing gate cascades.
  assertEquals(codes(analyzeDefinition(doc("b")).errors), [
    "dead-end stages.0 [a]",
    "gate-never-passes stages.0.transitions.1 [a]",
    "dead-end stages.1 [b]",
    "unreachable-stage stages.2 [done]",
  ]);
  assertEquals(analyzeDefinition(doc("a")).errors, []);
});

Deno.test("graph: a gate on an artifact one path skips warns with that path", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: start
    initial: true
    transitions:
      - { name: long, to: design }
      - { name: short, to: build, manual: true }
  - id: design
    artifacts: [{ name: spec, schema: ${OBJECT} }]
    transitions: [{ name: next, to: build }]
  - id: build
    work:
      mode: interactive
      context: { inject: [spec] }
    transitions:
      - name: finish
        to: done
        gates:
          - type: artifact-exists
            config: { artifact: spec }
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.2.transitions.0.gates.0 [build]",
    "product-missing-on-path stages.2.work.context.inject.0 [build]",
  ]);
  assertEquals(report.warnings[0].trace, ["start", "build"]);
});

Deno.test("graph: an inject no path produces is a warning", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    work:
      mode: interactive
      context: { inject: [later] }
    transitions: [{ name: next, to: b }]
  - id: b
    artifacts: [{ name: later, schema: ${OBJECT} }]
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  const finding = only(report, "product-missing-on-path");
  assert(finding.message.includes("no path to it produces"), finding.message);
});

Deno.test("graph: an inject produced only in the stage's own loop is context from an earlier pass, not a warning", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: plan
    initial: true
    maxCycles: 3
    work:
      mode: interactive
      context: { inject: [plan, review, feedback] }
    artifacts: [{ name: plan, schema: ${OBJECT} }]
    transitions: [{ name: submit, to: review }]
  - id: review
    artifacts: [{ name: review, kind: findings, reviews: plan }]
    evidence:
      - { name: feedback, recordedBy: person, schema: ${OBJECT} }
    transitions:
      - { name: approve, to: done }
      - name: revise
        to: plan
        description: goes back
        manual: true
        gates: [{ type: evidence-recorded, config: { name: feedback } }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

Deno.test("graph: an inject whose producer is upstream, outside the stage's loop, still warns", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: start
    initial: true
    transitions:
      - { name: long, to: design }
      - { name: short, to: build, manual: true }
  - id: design
    artifacts: [{ name: spec, schema: ${OBJECT} }]
    transitions: [{ name: next, to: build }]
  - id: build
    maxCycles: 3
    work:
      mode: interactive
      context: { inject: [spec, result] }
    transitions: [{ name: check, to: check }]
  - id: check
    evidence: [{ name: result, schema: ${OBJECT} }]
    transitions:
      - { name: again, to: build, manual: true, description: goes back }
      - { name: finish, to: done }
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  // spec is missing on the short path and comes from outside the loop;
  // result is the loop's own, from the last check.
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.2.work.context.inject.0 [build]",
  ]);
});

Deno.test("graph: an optional inject a path does not produce is not a warning", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: start
    initial: true
    transitions:
      - { name: long, to: design }
      - { name: short, to: build, manual: true }
  - id: design
    artifacts: [{ name: spec, schema: ${OBJECT} }]
    transitions: [{ name: next, to: build }]
  - id: build
    work:
      mode: interactive
      context: { inject: [spec], optional: [spec] }
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

Deno.test("graph: an optional inject no path produces still warns", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: build
    initial: true
    work:
      mode: interactive
      context: { inject: [later], optional: [later] }
    transitions: [{ name: next, to: after }]
  - id: after
    artifacts: [{ name: later, schema: ${OBJECT} }]
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.0.work.context.inject.0 [build]",
  ]);
});

// --- products CEL reads ------------------------------------------------------

/** start reaches build directly or through design, which records the spec
 * artifact and the review evidence. `build` is the build stage's body. */
function twoPaths(build: string): FactoryDefinition {
  return definition(`
stages:
  - id: start
    initial: true
    transitions:
      - { name: long, to: design }
      - { name: short, to: build, manual: true }
  - id: design
    artifacts: [{ name: spec, schema: ${OBJECT} }]
    evidence: [{ name: review, schema: ${OBJECT} }]
    transitions: [{ name: next, to: build }]
  - id: build
${build}
  - id: done
    terminal: true
`);
}

Deno.test("graph: a let value reading a product one path does not produce warns at the let value", () => {
  const report = analyzeDefinition(twoPaths(`
    work:
      mode: interactive
      let: { summary: 'artifacts["spec"].payload.summary' }
    transitions: [{ name: finish, to: done }]`));
  assertEquals(report.errors, []);
  const finding = only(report, "product-missing-on-path");
  assertEquals(finding.path, "stages.2.work.let.summary");
  assertEquals(finding.stage, "build");
  assertEquals(finding.trace, ["start", "build"]);
  assertEquals(
    finding.message,
    "stage 'build' let 'summary' reads artifact 'spec', which this path to it does not produce",
  );
});

Deno.test("graph: a let value reading a product no path produces warns", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    work:
      mode: interactive
      let: { later: 'artifacts.later.payload' }
    transitions: [{ name: next, to: b }]
  - id: b
    artifacts: [{ name: later, schema: ${OBJECT} }]
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  const finding = only(report, "product-missing-on-path");
  assert(finding.message.includes("no path to it produces"), finding.message);
});

Deno.test("graph: member, index and validations reads are all caught, once per product per expression", () => {
  const report = analyzeDefinition(twoPaths(`
    work:
      mode: interactive
      let:
        a: 'artifacts.spec.payload'
        b: 'artifacts["spec"].version + validations.artifacts.spec.errors.size()'
        c: 'validations["evidence"]["review"]'
        d: 'evidence.review.payload'
    transitions: [{ name: finish, to: done }]`));
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.2.work.let.a [build]",
    "product-missing-on-path stages.2.work.let.b [build]",
    "product-missing-on-path stages.2.work.let.c [build]",
    "product-missing-on-path stages.2.work.let.d [build]",
  ]);
  assert(report.warnings[2].message.includes("evidence 'review'"));
});

Deno.test("graph: a test for a product exempts the expression's reads of it, and only of it", () => {
  const report = analyzeDefinition(twoPaths(`
    work:
      mode: interactive
      let:
        guarded: 'has(artifacts.spec) ? artifacts.spec.payload.summary : ""'
        nested: 'has(artifacts.spec.payload.summary) ? artifacts.spec.payload.summary : ""'
        inMap: '"spec" in artifacts ? artifacts["spec"].version : 0'
        other: 'has(artifacts.spec) ? evidence.review.payload : null'
    transitions: [{ name: finish, to: done }]`));
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.2.work.let.other [build]",
  ]);
  assert(report.warnings[0].message.includes("evidence 'review'"));
});

Deno.test("graph: a cel gate and an approval's when that read a missing product warn at the expression", () => {
  const report = analyzeDefinition(twoPaths(`
    transitions:
      - name: finish
        to: done
        gates:
          - type: cel
            config: { expr: 'artifacts.spec.version > 0' }
          - type: human-approval
            config: { id: ok, when: 'evidence.review.payload.risky == true' }`));
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.2.transitions.0.gates.0.config.expr [build]",
    "product-missing-on-path stages.2.transitions.0.gates.1.config.when [build]",
  ]);
  assertEquals(
    report.warnings[0].message,
    "stage 'build' transition 'finish' (cel expr) reads artifact 'spec', which this path to it does not produce",
  );
});

Deno.test("graph: a cel gate reading a product no path produces still warns", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    transitions:
      - name: next
        to: b
        gates: [{ type: cel, config: { expr: 'has(item.key) && artifacts.later.version > 0' } }]
  - id: b
    artifacts: [{ name: later, schema: ${OBJECT} }]
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  const finding = only(report, "product-missing-on-path");
  assertEquals(finding.path, "stages.0.transitions.0.gates.0.config.expr");
  assert(finding.message.includes("no path to it produces"), finding.message);
});

Deno.test("graph: a let value reading a product of its own loop warns, unlike an inject", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: plan
    initial: true
    maxCycles: 3
    work:
      mode: interactive
      context: { inject: [feedback] }
      let: { notes: 'evidence.feedback.payload' }
    artifacts: [{ name: plan, schema: ${OBJECT} }]
    transitions: [{ name: submit, to: review }]
  - id: review
    evidence:
      - { name: feedback, recordedBy: person, schema: ${OBJECT} }
    transitions:
      - { name: approve, to: done }
      - name: revise
        to: plan
        description: goes back
        manual: true
        gates: [{ type: evidence-recorded, config: { name: feedback } }]
  - id: done
    terminal: true
`));
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.0.work.let.notes [plan]",
  ]);
  assertEquals(report.warnings[0].trace, ["plan"]);
});

Deno.test("graph: a let value reading its stage's own product warns; a gate reading it does not", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: plan
    initial: true
    work:
      mode: interactive
      let: { previous: 'artifacts.plan.payload' }
    artifacts: [{ name: plan, schema: ${OBJECT} }]
    transitions:
      - name: finish
        to: done
        gates: [{ type: cel, config: { expr: 'artifacts.plan.version >= 1' } }]
  - id: done
    terminal: true
`));
  assertEquals(codes(report.warnings), [
    "product-missing-on-path stages.0.work.let.previous [plan]",
  ]);
  assert(
    report.warnings[0].message.includes("no path to it produces"),
    report.warnings[0].message,
  );
});

Deno.test("graph: CEL reads produced on every path are not reported", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: design
    initial: true
    artifacts: [{ name: spec, schema: ${OBJECT} }]
    transitions: [{ name: next, to: build }]
  - id: build
    work:
      mode: interactive
      let: { summary: 'artifacts.spec.payload.summary', key: 'item.key' }
    transitions:
      - name: finish
        to: done
        gates: [{ type: cel, config: { expr: 'artifacts.spec.version > 0' } }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

// --- cycle limits -------------------------------------------------------------

Deno.test("graph: retry and escalate split by max-cycles are exclusive and bounded", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: work
    initial: true
    transitions:
      - name: finish
        to: done
        manual: true
      - name: retry
        to: work
        description: goes back
        gates: [{ type: max-cycles, config: { stage: work, limit: 3 } }]
      - name: escalate
        to: human
        gates:
          - type: max-cycles
            config: { stage: work, limit: 3, invert: true }
  - id: human
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

Deno.test("graph: a transition only a cycle override opens is a warning, and its target stays reachable", () => {
  // escalate needs 9 entries into work, but work's limit is 5: only a cycle
  // override gets there. That is a design choice a person can make, not an
  // error, and escalated is not unreachable.
  const report = analyzeDefinition(definition(`
stages:
  - id: work
    initial: true
    transitions:
      - name: finish
        to: done
        manual: true
      - name: retry
        to: work
        description: goes back
        manual: true
      - name: escalate
        to: escalated
        gates:
          - type: max-cycles
            config: { stage: work, limit: 9, invert: true }
  - id: escalated
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "default-cycle-bound stages.0 [work]",
    "needs-cycle-override stages.0.transitions.2 [work]",
  ]);
  assert(
    report.warnings[1].message.includes(
      "max-cycles on 'work' (limit 9, inverted)",
    ),
    report.warnings[1].message,
  );
});

Deno.test("graph: a loop with maxCycles on a stage is not default-bound", () => {
  const doc = (limit: string) =>
    definition(`
stages:
  - id: a
    initial: true
${limit}
    transitions:
      - { name: again, to: a, manual: true, description: goes back }
      - { name: finish, to: done }
  - id: done
    terminal: true
`);
  assertEquals(
    codes(analyzeDefinition(doc("")).warnings),
    ["default-cycle-bound stages.0 [a]"],
  );
  assertEquals(analyzeDefinition(doc("    maxCycles: 5")).warnings, []);
});

Deno.test("graph: a way back with no description warns at the transition", () => {
  const doc = (description: string) =>
    definition(`
stages:
  - id: work
    initial: true
    maxCycles: 3
    transitions: [{ name: review, to: review }]
  - id: review
    transitions:
      - { name: finish, to: done }
      - { name: rework, to: work, manual: true${description} }
  - id: done
    terminal: true
`);
  const report = analyzeDefinition(doc(""));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "undescribed-way-back stages.1.transitions.1 [review]",
  ]);
  const finding = report.warnings[0];
  assert(
    finding.message.includes("transition 'rework' (to 'work')"),
    finding.message,
  );
  assertEquals(finding.trace, ["work", "review"]);
  // A blank description is no reason.
  assertEquals(
    codes(analyzeDefinition(doc(", description: '  '")).warnings),
    ["undescribed-way-back stages.1.transitions.1 [review]"],
  );
  assertEquals(
    analyzeDefinition(doc(", description: the review sent it back")).warnings,
    [],
  );
});

Deno.test("graph: a transition to its own stage is a way back", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    maxCycles: 3
    transitions:
      - { name: again, to: a, manual: true }
      - { name: finish, to: done }
  - id: done
    terminal: true
`));
  assertEquals(codes(report.warnings), [
    "undescribed-way-back stages.0.transitions.0 [a]",
  ]);
});

Deno.test("graph: only the edge back to an earlier stage is a way back, not the loop's forward edges or a global transition", () => {
  // Forward edges inside the loop (a -> b -> c) need no reason; the global
  // restart into the loop is an escape hatch, not a way back.
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    maxCycles: 3
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: next, to: c }]
  - id: c
    transitions:
      - { name: finish, to: done }
      - { name: back, to: a, manual: true }
  - id: done
    terminal: true
globalTransitions:
  - name: restart
    to: a
    gates: [{ type: human-approval, config: { id: restart } }]
`));
  assertEquals(codes(report.warnings), [
    "undescribed-way-back stages.2.transitions.1 [c]",
  ]);
});

Deno.test("graph: an edge to an earlier stage that closes no loop is not a way back", () => {
  // The stages are listed out of flow order: b comes first in the file but
  // second in the flow, and nothing leads from b back to a.
  const report = analyzeDefinition(definition(`
stages:
  - id: b
    transitions: [{ name: finish, to: done }]
  - id: a
    initial: true
    transitions: [{ name: next, to: b }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

// --- ambiguous exits ----------------------------------------------------------

/** Stage a: ship and drop told apart by the cel gates given; also-ship shares
 * ship's target, and ask is manual. */
function celSiblings(ship: string, drop: string): GraphReport {
  return analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    transitions:
      - name: ship
        to: done
        gates: [{ type: cel, config: { expr: ${JSON.stringify(ship)} } }]
      - name: drop
        to: dropped
        gates: [{ type: cel, config: { expr: ${JSON.stringify(drop)} } }]
      - name: also-ship
        to: done
      - name: ask
        to: dropped
        manual: true
  - id: done
    terminal: true
  - id: dropped
    terminal: true
`));
}

Deno.test("graph: sibling transitions told apart only by cel are ambiguous unless the cel is complementary", () => {
  // ship/also-ship share a target; ask is manual; drop/also-ship stay
  // ambiguous either way.
  const different = celSiblings("item.key == 'a'", "item.key == 'b'");
  assertEquals(codes(different.warnings), [
    "ambiguous-exit stages.0.transitions.0 [a]",
    "ambiguous-exit stages.0.transitions.1 [a]",
  ]);
  assert(
    different.warnings[0].message.includes("cel gates could not be compared"),
  );
  assert(different.warnings[0].message.includes("DESIGN.md"));
  const complement = celSiblings("item.key != ''", "item.key == ''");
  assertEquals(codes(complement.warnings), [
    "ambiguous-exit stages.0.transitions.1 [a]",
  ]);
});

Deno.test("graph: a conditional approval is not a person choosing; an unconditional one is", () => {
  const siblings = (when: string) =>
    analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    transitions:
      - name: ship
        to: done
        gates: [{ type: human-approval, config: { id: go${when} } }]
      - name: drop
        to: dropped
  - id: done
    terminal: true
  - id: dropped
    terminal: true
`));
  const conditional = siblings(", when: \"item.key == 'x'\"");
  assertEquals(codes(conditional.warnings), [
    "ambiguous-exit stages.0.transitions.0 [a]",
  ]);
  assert(
    conditional.warnings[0].message.includes(
      "a human-approval gate without when",
    ),
  );
  assertEquals(codes(siblings("").warnings), []);
});

/** The implement stage from swamp-club #3368: submitted needs pr evidence,
 * no-change needs no-change evidence and a cel gate given by `expr`. */
function noChange(expr: string): GraphReport {
  return analyzeDefinition(definition(`
stages:
  - id: implement
    initial: true
    evidence:
      - { name: pr, schema: ${OBJECT} }
      - { name: no-change, schema: ${OBJECT} }
      - { name: other, schema: ${OBJECT} }
    transitions:
      - name: submitted
        to: review
        gates:
          - type: evidence-recorded
            config: { name: pr }
      - name: no-change
        to: validate
        gates:
          - type: evidence-recorded
            config: { name: no-change }
          - type: cel
            config: { expr: ${JSON.stringify(expr)} }
  - id: review
    terminal: true
  - id: validate
    terminal: true
`));
}

Deno.test("graph: a cel gate requiring a sibling's evidence-recorded evidence absent makes them exclusive", () => {
  for (
    const expr of [
      '!("pr" in evidence)',
      "!has(evidence.pr)",
      "item.key != '' && !has(evidence.pr)",
    ]
  ) {
    const report = noChange(expr);
    assertEquals(report.errors, [], expr);
    assertEquals(report.warnings, [], expr);
  }
});

Deno.test("graph: a cel gate that can pass while the sibling's evidence exists stays ambiguous", () => {
  for (
    const expr of [
      "!has(evidence.pr) || item.key == ''",
      "!has(evidence.pr.payload.f)",
      '!("other" in evidence)',
      '!("pr" in validations.evidence)',
    ]
  ) {
    const report = noChange(expr);
    assertEquals(codes(report.warnings), [
      "ambiguous-exit stages.0.transitions.0 [implement]",
    ], expr);
    assert(
      report.warnings[0].message.includes("cel gates could not be compared"),
      expr,
    );
  }
});

const NOT_HERE = '!("review-feedback" in evidence && ' +
  'evidence["review-feedback"].stage == stage.id && ' +
  'evidence["review-feedback"].cycle == stage.cycle)';

/** The review stage from swamp-club #4765: accept and again need the
 * feedback absent in this stage and cycle (by `absent`) and split on the
 * review's version (by `accept` and `again`); revise needs the feedback. */
function review4765(
  absent = NOT_HERE,
  accept = 'artifacts["review"].version >= 2',
  again = 'artifacts["review"].version < 2',
): GraphReport {
  const q = JSON.stringify;
  return analyzeDefinition(definition(`
stages:
  - id: research
    initial: true
    artifacts: [{ name: notes, schema: ${OBJECT} }]
    transitions: [{ name: go, to: review }]
  - id: review
    maxCycles: 5
    artifacts: [{ name: review, kind: findings, reviews: notes }]
    evidence: [{ name: review-feedback, schema: ${OBJECT} }]
    transitions:
      - name: accept
        to: deliver
        gates:
          - { type: cel, config: { expr: ${q(absent)} } }
          - type: findings-clear
            config: { artifact: review, blocking: [critical, high] }
          - { type: cel, config: { expr: ${q(accept)} } }
      - name: again
        to: review
        description: review the revised notes once more
        gates:
          - { type: cel, config: { expr: ${q(absent)} } }
          - type: findings-clear
            config: { artifact: review, blocking: [critical, high] }
          - { type: cel, config: { expr: ${q(again)} } }
      - name: revise
        to: research
        description: the reviewer asked for more research
        gates:
          - type: evidence-recorded
            config: { name: review-feedback }
  - id: deliver
    terminal: true
`));
}

Deno.test("graph: the #4765 review stage, absent in this stage and cycle and split on version, has no ambiguous exits", () => {
  const report = review4765();
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
  const deMorgan = review4765(
    '!("review-feedback" in evidence) || ' +
      'evidence["review-feedback"].stage != stage.id || ' +
      'evidence["review-feedback"].cycle != stage.cycle',
  );
  assertEquals(deMorgan.warnings, []);
});

Deno.test("graph: near misses of the #4765 forms stay ambiguous", () => {
  const revise = (absent: string) =>
    codes(review4765(absent).warnings).filter((c) =>
      c.startsWith("ambiguous-exit")
    );
  for (
    const absent of [
      '!("review-feedback" in evidence && item.key == "")',
      '!("review-feedback" in evidence && ' +
      'evidence["review-feedback"].stage == "review")',
      '!("review-feedback" in evidence && ' +
      'evidence["review-feedback"].payload.done == true)',
    ]
  ) {
    assertEquals(revise(absent), [
      "ambiguous-exit stages.1.transitions.0 [review]",
      "ambiguous-exit stages.1.transitions.1 [review]",
    ], absent);
  }
  for (
    const [accept, again] of [
      ['artifacts["review"].version <= 2', 'artifacts["review"].version >= 2'],
      ['artifacts["review"].version >= 2', 'artifacts["review"].version < 3'],
      ['artifacts["review"].version >= 2', 'artifacts["review"].version < 2.0'],
    ]
  ) {
    const report = review4765(NOT_HERE, accept, again);
    assertEquals(codes(report.warnings), [
      "ambiguous-exit stages.1.transitions.0 [review]",
    ], `${accept} / ${again}`);
    assert(
      report.warnings[0].message.includes("cel gates could not be compared"),
    );
  }
});

Deno.test("graph: findings-clear and findings-open on the same findings are exclusive when open's severities all block clear", () => {
  const siblings = (clear: string, open: string, artifact = "review") =>
    analyzeDefinition(definition(`
stages:
  - id: write
    initial: true
    maxCycles: 3
    artifacts: [{ name: draft, schema: ${OBJECT} }]
    transitions: [{ name: submit, to: check }]
  - id: check
    maxCycles: 3
    artifacts:
      - { name: review, kind: findings, reviews: draft }
      - { name: other, kind: findings, reviews: draft }
    transitions:
      - name: approve
        to: done
        gates:
          - type: findings-clear
            config: { artifact: review, blocking: [${clear}] }
      - name: rework
        to: write
        description: goes back
        gates:
          - type: findings-open
            config: { artifact: ${artifact}, blocking: [${open}] }
  - id: done
    terminal: true
`));
  assertEquals(
    codes(siblings("critical, high", "critical, high").warnings),
    [],
  );
  assertEquals(codes(siblings("critical, high", "high").warnings), []);
  // A low finding opens rework but does not block approve, and the warning
  // says so.
  const mismatch = siblings("critical, high", "high, low");
  assertEquals(codes(mismatch.warnings), [
    "ambiguous-exit stages.1.transitions.0 [check]",
  ]);
  assert(
    mismatch.warnings[0].message.includes(
      "findings-open on 'review' counts severities its findings-clear does not block on",
    ),
    mismatch.warnings[0].message,
  );
  assertEquals(
    codes(siblings("critical, high", "critical, high", "other").warnings),
    ["ambiguous-exit stages.1.transitions.0 [check]"],
  );
});

Deno.test("graph: requireField values that differ make siblings exclusive", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: check
    initial: true
    maxCycles: 3
    evidence:
      - name: checks
        schema: ${OBJECT}
    transitions:
      - name: passed
        to: done
        gates:
          - type: evidence-recorded
            config: { name: checks, requireField: { status: passed } }
      - name: failed
        to: fix
        gates:
          - type: evidence-recorded
            config: { name: checks, requireField: { status: failed } }
  - id: fix
    maxCycles: 3
    transitions: [{ name: recheck, to: check, description: goes back }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(report.warnings, []);
});

/** Two sibling exits gated on the same evidence, one requireField each. */
function siblings(left: string, right: string): GraphReport {
  return analyzeDefinition(definition(`
stages:
  - id: check
    initial: true
    maxCycles: 3
    evidence: [{ name: checks, schema: ${OBJECT} }]
    transitions:
      - name: passed
        to: done
        gates:
          - type: evidence-recorded
            config: { name: checks, requireField: ${left} }
      - name: failed
        to: fix
        gates:
          - type: evidence-recorded
            config: { name: checks, requireField: ${right} }
  - id: fix
    maxCycles: 3
    transitions: [{ name: recheck, to: check, description: goes back }]
  - id: done
    terminal: true
`));
}

Deno.test("graph: requireField keys are compared as field paths, not literally", () => {
  const exclusive: [string, string][] = [
    // A dotted key and a nested object naming the same field.
    ["{ a.b: 1 }", "{ a: { b: 2 } }"],
    ["{ a: { b: 2 } }", "{ a.b: 1 }"],
    // The nested value lacks the field the dotted key requires.
    ["{ a: { c: 1 } }", "{ a.b: 1 }"],
    // A scalar has no fields.
    ["{ a: 5 }", "{ a.b: 1 }"],
    // Neither does an array: a path never steps into one.
    ["{ a: [{ b: 1 }] }", "{ a.0.b: 1 }"],
    ["{ a.b: { c: 1 } }", "{ a.b.c: 2 }"],
  ];
  for (const [left, right] of exclusive) {
    const report = siblings(left, right);
    assertEquals(report.errors, [], `${left} / ${right}`);
    assertEquals(report.warnings, [], `${left} / ${right}`);
  }
});

Deno.test("graph: requireField paths that can both hold stay ambiguous", () => {
  const ambiguous: [string, string][] = [
    ["{ a.b: 1 }", "{ a: { b: 1 } }"],
    // 'ab' is not above 'a.b': only whole segments nest.
    ["{ ab: { b: 1 } }", "{ a.b: 2 }"],
  ];
  for (const [left, right] of ambiguous) {
    assertEquals(codes(siblings(left, right).warnings), [
      "ambiguous-exit stages.0.transitions.0 [check]",
    ], `${left} / ${right}`);
  }
});

/** A stage that can always finish, plus one transition gated by `gates`. */
function guarded(gates: string): GraphReport {
  return analyzeDefinition(definition(`
stages:
  - id: check
    initial: true
    evidence: [{ name: checks, schema: ${OBJECT} }, { name: other, schema: ${OBJECT} }]
    transitions:
      - name: guarded
        to: done
        gates: ${gates}
      - name: finish
        to: done
  - id: done
    terminal: true
`));
}

Deno.test("graph: requireField entries no payload can satisfy never pass", () => {
  const cases: [string, string][] = [
    [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { a: { b: 1 }, a.b: 2 } } }]",
      `'a' to be {"b":1} and 'a.b' to be 2`,
    ],
    [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { a: 5, a.b: 1 } } }]",
      "'a' to be 5 and 'a.b' to be 1",
    ],
    // Every gate of a transition reads the same payload.
    [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { status: passed } } }, " +
      "{ type: evidence-recorded, config: { name: checks, requireField: { status: failed } } }]",
      `'status' to be "passed" and 'status' to be "failed"`,
    ],
  ];
  for (const [gates, conflict] of cases) {
    const report = guarded(gates);
    assertEquals(codes(report.errors), [
      "gate-never-passes stages.0.transitions.0 [check]",
    ], gates);
    assert(
      report.errors[0].message.includes(
        `evidence-recorded on 'checks' requires ${conflict}, which no payload can hold`,
      ),
      report.errors[0].message,
    );
  }
});

Deno.test("graph: requireField entries that can all hold do not block", () => {
  for (
    const gates of [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { a: { b: 1 }, a.b: 1 } } }]",
      // Different evidence, different payloads.
      "[{ type: evidence-recorded, config: { name: checks, requireField: { status: passed } } }, " +
      "{ type: evidence-recorded, config: { name: other, requireField: { status: failed } } }]",
    ]
  ) {
    assertEquals(guarded(gates).errors, [], gates);
  }
});

Deno.test("graph: a global transition that contradicts itself gives a finding per stage", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    evidence: [{ name: blocked, schema: ${OBJECT} }]
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
  - id: parked
    terminal: true
globalTransitions:
  - name: park
    to: parked
    gates:
      - type: evidence-recorded
        config: { name: blocked, requireField: { reason: { code: 1 }, reason.code: 2 } }
`));
  assertEquals(codes(report.errors), [
    "gate-never-passes globalTransitions.0 [a]",
    "gate-never-passes globalTransitions.0 [b]",
    "unreachable-stage stages.3 [parked]",
  ]);
  // The contradiction holds from every stage, alongside any other reason.
  for (const finding of report.errors.slice(0, 2)) {
    assert(
      finding.message.includes(
        `'reason' to be {"code":1} and 'reason.code' to be 2`,
      ),
      finding.message,
    );
  }
  assert(report.errors[1].message.includes("which stage 'b' does not record"));
});

// --- global transitions ------------------------------------------------------

Deno.test("graph: a global transition that fails from two stages gives a finding per stage", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: next, to: c }]
  - id: c
    evidence: [{ name: blocked, schema: ${OBJECT} }]
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
  - id: parked
    terminal: true
globalTransitions:
  - name: park
    to: parked
    gates:
      - type: evidence-recorded
        config: { name: blocked }
      - type: human-approval
        config: { id: park }
`));
  assertEquals(codes(report.errors), [
    "gate-never-passes globalTransitions.0 [a]",
    "gate-never-passes globalTransitions.0 [b]",
  ]);
  assertEquals(
    formatFinding(report.errors[1]).split(":")[0],
    "globalTransitions.0 (from stage 'b')",
  );
});

// --- truncation -----------------------------------------------------------------

Deno.test("graph: a truncated exploration demotes its errors to warnings", () => {
  const doc = definition(`
stages:
  - id: a
    initial: true
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`);
  assertEquals(analyzeDefinition(doc).errors, []);
  const report = analyzeDefinition(doc, { maxStates: 1 });
  assert(report.truncated);
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "exploration-truncated (root)",
    "exploration-truncated (root)",
    "dead-end stages.0 [a]",
    "unreachable-stage stages.1 [b]",
    "unreachable-stage stages.2 [done]",
  ]);
  assert(
    report.warnings.every((w) =>
      w.code === "exploration-truncated" ||
      w.message.includes("exploration was incomplete")
    ),
  );
});

// --- the fixtures --------------------------------------------------------------

const TESTDATA = new URL("../../../../testdata/", import.meta.url);

async function fixtures(dir: string): Promise<string[]> {
  const files: string[] = [];
  for await (const entry of Deno.readDir(new URL(dir, TESTDATA))) {
    if (entry.isFile && entry.name.endsWith(".yaml")) files.push(entry.name);
  }
  return files.sort();
}

Deno.test("graph: every testdata fixture has no errors and only the explained warnings", async () => {
  // The ported software-factory examples loop plan <-> review and
  // implement <-> test without maxCycles, as the originals did: they rely on
  // the default cycle limit, which is the warning, not a defect.
  const expected: Record<string, string[]> = {
    "factories/feature-factory.yaml": [
      "default-cycle-bound stages.0 [planning]",
      "default-cycle-bound stages.2 [implementing]",
    ],
    "factories/retry-feedback.yaml": [],
    "factories/sdlc-classic.yaml": [
      "default-cycle-bound stages.0 [planning]",
      "default-cycle-bound stages.2 [implementing]",
      // Its test stage's result schema asks for counts drive never records.
      "result-refuses-drive stages.3.evidence.0.schema [testing]",
    ],
    "factories/ten-stage.yaml": [],
  };
  const seen: string[] = [];
  for (const file of await fixtures("factories/")) {
    const name = `factories/${file}`;
    seen.push(name);
    const raw = parseYaml(await Deno.readTextFile(new URL(name, TESTDATA)));
    const parsed = parseDefinition(raw);
    if (!parsed.ok) throw new Error(`${name}: ${parsed.errors.join("\n")}`);
    const report = analyzeDefinition(parsed.value);
    assertEquals(codes(report.errors), [], name);
    assertEquals(codes(report.warnings), expected[name], name);
  }
  assertEquals(seen, Object.keys(expected));
});

// --- match ------------------------------------------------------------------

/** Two sibling exits gated on the same evidence, each with the given config
 * beside the evidence name (requireField, match or both). */
function matchSiblings(left: string, right: string): GraphReport {
  return analyzeDefinition(definition(`
stages:
  - id: check
    initial: true
    maxCycles: 3
    evidence: [{ name: checks, schema: ${OBJECT} }]
    transitions:
      - name: passed
        to: done
        gates:
          - type: evidence-recorded
            config: { name: checks, ${left} }
      - name: failed
        to: fix
        gates:
          - type: evidence-recorded
            config: { name: checks, ${right} }
  - id: fix
    maxCycles: 3
    transitions: [{ name: recheck, to: check, description: goes back }]
  - id: done
    terminal: true
`));
}

Deno.test("graph: match const, enum and not of those make siblings exclusive", () => {
  const exclusive: [string, string][] = [
    ["match: { s: { const: a } }", "match: { s: { const: b } }"],
    ["match: { s: { enum: [a, b] } }", "match: { s: { enum: [c] } }"],
    ["match: { s: { const: a } }", "match: { s: { not: { const: a } } }"],
    [
      "match: { s: { enum: [a, b] } }",
      "match: { s: { not: { enum: [a, b, c] } } }",
    ],
    // requireField reads as a const, in either direction.
    ["requireField: { s: a }", "match: { s: { not: { const: a } } }"],
    // Annotations inside a not change nothing it accepts.
    [
      "requireField: { s: a }",
      "match: { s: { not: { const: a, description: x, x-note: y } } }",
    ],
    ["match: { s: { enum: [b, c] } }", "requireField: { s: a }"],
    // Sibling keywords only narrow a const or enum.
    [
      "match: { s: { const: a, type: string, description: x } }",
      "match: { s: { const: b } }",
    ],
    // Both const and enum: only what both allow.
    ["match: { s: { const: a, enum: [a, b] } }", "match: { s: { const: b } }"],
    // A set required above is read at the path below.
    ["match: { a: { const: { b: 1 } } }", "match: { a.b: { const: 2 } }"],
    [
      "match: { a: { enum: [{ b: 1 }, { c: 1 }] } }",
      "requireField: { a.b: 2 }",
    ],
    ["requireField: { a: { b: 1 } }", "match: { a.b: { not: { const: 1 } } }"],
  ];
  for (const [left, right] of exclusive) {
    const report = matchSiblings(left, right);
    assertEquals(report.errors, [], `${left} / ${right}`);
    assertEquals(report.warnings, [], `${left} / ${right}`);
  }
});

Deno.test("graph: match fragments that can both hold, or cannot be compared, stay ambiguous", () => {
  const ambiguous: [string, string][] = [
    ["match: { s: { enum: [a, b] } }", "match: { s: { enum: [b, c] } }"],
    [
      "match: { s: { not: { const: a } } }",
      "match: { s: { not: { const: b } } }",
    ],
    ["match: { s: { const: a } }", "match: { s: { not: { const: b } } }"],
    // Only const, enum and not of those are read.
    ["match: { s: { type: string } }", "match: { s: { type: number } }"],
    ["match: { s: { minimum: 5 } }", "match: { s: { maximum: 1 } }"],
    // Excluding whole values above says nothing definite about a field below.
    ["match: { a: { not: { const: { b: 1 } } } }", "requireField: { a.b: 1 }"],
    // Different fields.
    ["match: { s: { const: a } }", "match: { t: { const: b } }"],
    // A keyword beside the const inside a not narrows what is excluded: this
    // not of nothing excludes nothing.
    [
      "match: { s: { const: a } }",
      "match: { s: { not: { const: a, type: number } } }",
    ],
    [
      "requireField: { s: a }",
      "match: { s: { not: { enum: [a], minLength: 3 } } }",
    ],
  ];
  for (const [left, right] of ambiguous) {
    assertEquals(codes(matchSiblings(left, right).warnings), [
      "ambiguous-exit stages.0.transitions.0 [check]",
    ], `${left} / ${right}`);
  }
});

Deno.test("graph: match that no payload can satisfy never passes", () => {
  const cases: [string, string][] = [
    [
      "[{ type: evidence-recorded, config: { name: checks, match: { s: false } } }]",
      "'s' to match false and 's' to match false",
    ],
    [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { s: a }, match: { s: { not: { const: a } } } } }]",
      `'s' to be "a" and 's' to match {"not":{"const":"a"}}`,
    ],
    // Across two gates on one evidence.
    [
      "[{ type: evidence-recorded, config: { name: checks, match: { s: { enum: [a] } } } }, " +
      "{ type: evidence-recorded, config: { name: checks, match: { s: { enum: [b] } } } }]",
      `'s' to match {"enum":["a"]} and 's' to match {"enum":["b"]}`,
    ],
  ];
  for (const [gates, conflict] of cases) {
    const report = guarded(gates);
    assertEquals(codes(report.errors), [
      "gate-never-passes stages.0.transitions.0 [check]",
    ], gates);
    assert(
      report.errors[0].message.includes(
        `evidence-recorded on 'checks' requires ${conflict}, which no payload can hold`,
      ),
      report.errors[0].message,
    );
  }
  for (
    const gates of [
      "[{ type: evidence-recorded, config: { name: checks, requireField: { s: a }, match: { s: { enum: [a, b] }, t: { not: { const: a } } } } }]",
      // s: a passes this match: the not's inner schema accepts nothing.
      "[{ type: evidence-recorded, config: { name: checks, requireField: { s: a }, match: { s: { not: { const: a, type: number } } } } }]",
    ]
  ) {
    assertEquals(guarded(gates).errors, [], gates);
  }
});

// --- count-pass pruning ------------------------------------------------------

/** The full count exploration, the reference pruning must agree with. */
const FULL = { pruneCounts: false, maxStates: 2_000_000 };

/**
 * Pruned and full count passes give the same report, apart from the size.
 * Returns both, so callers do not explore again.
 */
function assertPruningExact(
  doc: FactoryDefinition,
  label: string,
): { pruned: GraphReport; full: GraphReport } {
  const pruned = analyzeDefinition(doc);
  const full = analyzeDefinition(doc, FULL);
  assert(!full.truncated, `${label}: the reference exploration stopped`);
  assert(!pruned.truncated, `${label}: the pruned exploration stopped`);
  assertEquals(pruned.errors, full.errors, label);
  assertEquals(pruned.warnings, full.warnings, label);
  assertEquals(
    pruned.statesExplored.structural,
    full.statesExplored.structural,
    label,
  );
  assert(
    pruned.statesExplored.counts <= full.statesExplored.counts,
    `${label}: ${JSON.stringify([pruned.statesExplored, full.statesExplored])}`,
  );
  return { pruned, full };
}

async function yamlFiles(dir: URL): Promise<URL[]> {
  const files: URL[] = [];
  for await (const entry of Deno.readDir(dir)) {
    if (entry.isFile && entry.name.endsWith(".yaml")) {
      files.push(new URL(entry.name, dir));
    }
  }
  return files.sort((a, b) => a.href.localeCompare(b.href));
}

function parsed(raw: unknown, label: string): FactoryDefinition {
  const result = parseDefinition(raw);
  if (!result.ok) throw new Error(`${label}: ${result.errors.join("\n")}`);
  return result.value;
}

const ROOT = new URL("../../../../", import.meta.url);
const EXAMPLES = ".claude/skills/stagecraft/references/examples/";

Deno.test("graph: pruning the count pass agrees with the full exploration on every shipped document", async () => {
  const dirs = [EXAMPLES, "testdata/factories/"];
  let checked = 0;
  for (const dir of dirs) {
    for (const file of await yamlFiles(new URL(dir, ROOT))) {
      const label = file.href.slice(ROOT.href.length);
      const text = await Deno.readTextFile(file);
      const raw = dir === EXAMPLES
        ? parseExample(text).definition
        : parseYaml(text);
      assertPruningExact(parsed(raw, label), label);
      checked++;
    }
  }
  assert(checked >= 6, `only ${checked} documents found`);
});

Deno.test("graph: seven self-loops at the default cycle limit finish under the cap", () => {
  // Each stage loops on itself up to the default limit, so the unpruned count
  // pass multiplies the loops: 175,780 count states, past the 100,000 cap.
  const stages = Array.from({ length: 7 }, (_, i) =>
    `  - id: s${i}\n` +
    (i === 0 ? "    initial: true\n" : "") +
    "    transitions:\n" +
    `      - { name: next, to: ${i < 6 ? `s${i + 1}` : "done"} }\n` +
    `      - { name: again, to: s${i} }`);
  const doc = definition(
    `stages:\n${stages.join("\n")}\n  - id: done\n    terminal: true\n`,
  );
  const { pruned, full } = assertPruningExact(doc, "seven self-loops");
  assert(
    full.statesExplored.counts > 100_000,
    JSON.stringify(full.statesExplored),
  );
  assert(
    pruned.statesExplored.counts < 1_000,
    JSON.stringify(pruned.statesExplored),
  );
});

/** mulberry32: a small seeded PRNG, so generated cases are reproducible. */
function prng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A small random factory definition: forward and back transitions, cycle
 * limits, max-cycles gates (some inverted), artifact gates that make the stages
 * entered matter, and global transitions to the terminal stage. Globals never
 * lead back into the loop, since globals are exempt from the cycle limit and
 * the full exploration would never finish.
 */
function generated(seed: number): FactoryDefinition {
  const rand = prng(seed);
  const int = (lo: number, hi: number) =>
    lo + Math.floor(rand() * (hi - lo + 1));
  const pick = <T>(xs: T[]): T => xs[Math.floor(rand() * xs.length)];
  const n = int(3, 6);
  const ids = Array.from({ length: n }, (_, i) => `s${i}`);
  const stages: Record<string, unknown>[] = ids.map((id, i) => {
    const transitions: Record<string, unknown>[] = [];
    const count = int(1, 3);
    for (let t = 0; t < count; t++) {
      const to = rand() < 0.3 ? "done" : pick(ids);
      const gates: Record<string, unknown>[] = [];
      if (rand() < 0.4) {
        gates.push({
          type: "max-cycles",
          config: { stage: pick(ids), limit: int(1, 5), invert: rand() < 0.4 },
        });
      }
      if (rand() < 0.3) {
        gates.push({
          type: "artifact-exists",
          config: { artifact: `a${int(0, n - 1)}` },
        });
      }
      transitions.push({
        name: `t${t}`,
        to,
        ...(rand() < 0.5 ? { manual: true } : {}),
        ...(gates.length > 0 ? { gates } : {}),
      });
    }
    // Always a way on, so most stages can finish.
    transitions.push({ name: "next", to: i + 1 < n ? ids[i + 1] : "done" });
    return {
      id,
      ...(i === 0 ? { initial: true } : {}),
      ...(rand() < 0.5 ? { maxCycles: int(1, 4) } : {}),
      artifacts: [{ name: `a${i}`, schema: { type: "object" } }],
      transitions,
    };
  });
  stages.push({ id: "done", terminal: true });
  const doc: Record<string, unknown> = {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages,
  };
  if (rand() < 0.3) {
    doc.globalTransitions = [{
      name: "stop",
      to: "done",
      ...(rand() < 0.5
        ? {
          gates: [{
            type: "max-cycles",
            config: {
              stage: pick(ids),
              limit: int(1, 4),
              invert: rand() < 0.5,
            },
          }],
        }
        : {}),
    }];
  }
  return parsed(doc, `seed ${seed}`) as FactoryDefinition;
}

Deno.test("graph: pruning the count pass agrees with the full exploration on generated definitions", () => {
  let overrides = 0;
  let inverted = 0;
  let pruned = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const doc = generated(seed);
    const { pruned: report, full } = assertPruningExact(doc, `seed ${seed}`);
    if (report.warnings.some((w) => w.code === "needs-cycle-override")) {
      overrides++;
    }
    if (JSON.stringify(doc).includes('"invert":true')) inverted++;
    if (report.statesExplored.counts < full.statesExplored.counts) pruned++;
  }
  // The generator must exercise what pruning has to get right.
  assert(overrides >= 20, `${overrides} definitions need a cycle override`);
  assert(inverted >= 50, `${inverted} definitions have an inverted gate`);
  assert(pruned >= 100, `${pruned} definitions were pruned`);
});

Deno.test("graph: a stage an inverted max-cycles gate counts is tracked exactly", () => {
  // escalate opens only on the third entry into work. More entries are better
  // for it, so pruning must not drop a state for having more of them.
  const doc = definition(`
stages:
  - id: work
    initial: true
    maxCycles: 4
    transitions:
      - name: finish
        to: done
        manual: true
      - name: retry
        to: work
        description: goes back
        manual: true
      - name: escalate
        to: escalated
        gates:
          - type: max-cycles
            config: { stage: work, limit: 3, invert: true }
  - id: escalated
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`);
  const { pruned: report } = assertPruningExact(doc, "inverted");
  // Compared by dominance, the second to fourth entries into work would be
  // dropped, escalate would never open, and it would be reported as needing
  // an override.
  assertEquals(report.warnings, []);
  assertEquals(report.statesExplored.counts, 12);
});

Deno.test("graph: a global transition back into the loop no longer runs the count pass to its cap", () => {
  // Globals are exempt from the cycle limit, so without pruning every restart
  // is a new state and the count pass never finishes.
  const doc = definition(`
stages:
  - id: a
    initial: true
    transitions: [{ name: next, to: b }]
  - id: b
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
globalTransitions:
  - name: restart
    to: a
    manual: true
`);
  const report = analyzeDefinition(doc);
  assert(!report.truncated);
  // a, b and done, then a again once b has been entered.
  assertEquals(report.statesExplored.counts, 4);
  assert(
    analyzeDefinition(doc, { pruneCounts: false, maxStates: 1000 }).truncated,
  );
});

Deno.test("graph: a literal call target swamp would not create warns; a templated one does not", () => {
  const report = analyzeDefinition(definition(`
stages:
  - id: a
    initial: true
    work:
      mode: behavior
      behavior: { behaviorIdOrName: My Legacy Server, methodName: run }
    transitions: [{ name: next, to: b }]
  - id: b
    work:
      mode: workflow
      workflow: { name: "{{suite}}_tests" }
      let: { suite: "'smoke'" }
    transitions: [{ name: next, to: c }]
  - id: c
    work:
      mode: behavior
      behavior: { behaviorIdOrName: "@acme/planner", methodName: run }
    transitions: [{ name: finish, to: done }]
  - id: done
    terminal: true
`));
  assertEquals(report.errors, []);
  assertEquals(codes(report.warnings), [
    "target-name stages.0.work.behavior.behaviorIdOrName [a]",
  ]);
  assert(
    report.warnings[0].message.includes("a name swamp would not create"),
    report.warnings[0].message,
  );
});
