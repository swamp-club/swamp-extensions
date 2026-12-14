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
import {
  type FieldRow,
  gateRows,
  gateTypeDescription,
  gateTypeRow,
  nextFieldIndex,
  notApplicableText,
  placePopover,
  proseValue,
  rowTags,
  splitUnset,
  type StageExplorer,
  stageExplorer,
  transitionRows,
  valueOpens,
} from "./field_rows.ts";
import { EXAMPLES, loadOk } from "./test_support.ts";
import { productFlow } from "./flow.ts";
import type { StageSpec } from "../../extensions/models/_lib/engine/definition_schema.ts";
import {
  STAGE_FIELDS,
  WORK_FIELDS,
} from "../../extensions/models/_lib/engine/field_docs.ts";

/** Every row, items' rows included, in drawing order. */
function allRows(rows: FieldRow[]): FieldRow[] {
  return rows.flatMap((r) => [
    r,
    ...(r.items ?? []).flatMap((i) => allRows(i.rows)),
  ]);
}

const rowsOf = (ex: StageExplorer) => ex.groups.flatMap((g) => g.rows);

const row = (ex: StageExplorer, label: string) =>
  rowsOf(ex).find((r) => r.label === label);

const group = (ex: StageExplorer, name: string) =>
  ex.groups.find((g) => g.group === name)!;

Deno.test("field rows: groups come in the explorer's order", () => {
  const ex = stageExplorer({ id: "s", work: { mode: "dispatch" } });
  assertEquals(ex.groups.map((g) => g.title), [
    "Identity",
    "Work",
    "Prompts",
    "Products",
    "Exits",
    "Limits",
    "On the ticket",
  ]);
});

Deno.test("field rows: a dispatch stage leaves out the call fields and names them", () => {
  const ex = stageExplorer({ id: "s", work: { mode: "dispatch" } });
  assertEquals(ex.notApplicable, ["workflow", "behavior", "inputsSchema"]);
  for (const name of ex.notApplicable) {
    assertEquals(row(ex, `work.${name}`), undefined);
  }
  assertEquals(
    notApplicableText(ex.notApplicable, "dispatch"),
    "workflow, behavior and inputsSchema don't apply to dispatch stages.",
  );
  assertEquals(
    notApplicableText(["behavior"], "workflow"),
    "behavior doesn't apply to workflow stages.",
  );
});

Deno.test("field rows: a workflow stage shows its call, one level deeper", () => {
  const spec: StageSpec = {
    id: "build",
    work: {
      mode: "workflow",
      workflow: { name: "wf-{{n}}", passAsInputs: ["n"] },
      let: { n: "item.key" },
      inputsSchema: { type: "object" },
    },
  };
  const ex = stageExplorer(spec);
  assertEquals(ex.notApplicable, ["behavior"]);
  const call = row(ex, "work.workflow")!;
  assertEquals(rowTags(call), ["required for workflow"]);
  assertEquals(row(ex, "work.workflow.name")?.depth, 1);
  assertEquals(row(ex, "work.workflow.name")?.value, {
    kind: "code",
    text: "wf-{{n}}",
  });
  assertEquals(row(ex, "work.workflow.inputs")?.value, { kind: "unset" });
  assertEquals(row(ex, "work.let")?.value, {
    kind: "map",
    entries: [{ key: "n", value: { kind: "cel", text: "item.key" } }],
  });
  assertEquals(row(ex, "work.inputsSchema")?.value, {
    kind: "schema",
    schema: { type: "object" },
    summary: "object",
  });
});

Deno.test("field rows: a behavior stage leaves out the workflow block", () => {
  const ex = stageExplorer({
    id: "s",
    work: {
      mode: "behavior",
      behavior: { behaviorIdOrName: "b", methodName: "run" },
    },
  });
  assertEquals(ex.notApplicable, ["workflow"]);
  assertEquals(row(ex, "work.behavior.methodName")?.value, {
    kind: "code",
    text: "run",
  });
});

Deno.test("field rows: an interactive stage shows every mode-free work field", () => {
  const ex = stageExplorer({ id: "s", work: { mode: "interactive" } });
  const labels = rowsOf(ex).filter((r) => r.depth === 0).map((r) => r.label);
  for (const f of WORK_FIELDS) {
    const shown = labels.includes(`work.${f.name}`);
    assertEquals(shown, f.modes === undefined, f.name);
  }
});

Deno.test("field rows: a stage with no work shows the work group collapsed", () => {
  const ex = stageExplorer({ id: "done", terminal: true });
  assertEquals(ex.notApplicable, []);
  assertEquals(ex.mode, undefined);
  assert(group(ex, "work").emptyText?.startsWith("No work"));
  assertEquals(group(ex, "identity").emptyText, undefined);
  assertEquals(row(ex, "terminal")?.value, { kind: "code", text: "true" });
});

Deno.test("field rows: a field left out shows its default, tagged", () => {
  const ex = stageExplorer({ id: "s", maxDispatchesPerCycle: 4 });
  const cycles = row(ex, "maxCycles")!;
  assertEquals(cycles.value, { kind: "default", text: "5", literal: true });
  assertEquals(rowTags(cycles), ["default", "optional"]);
  const dispatches = row(ex, "maxDispatchesPerCycle")!;
  assertEquals(dispatches.value, { kind: "code", text: "4" });
  assertEquals(rowTags(dispatches), ["optional"]);
  assertEquals(rowTags(row(ex, "id")!), ["required"]);
  assertEquals(row(ex, "description")?.value, { kind: "unset" });
  assertEquals(group(ex, "limits").emptyText, undefined);
});

Deno.test("field rows: short prose is inline; long prose collapses with room for its file", () => {
  assertEquals(proseValue("one line"), {
    kind: "prose",
    text: "one line",
    firstLine: "one line",
    lines: 1,
    collapsed: false,
  });
  const long = proseValue("first\nsecond\nthird\n");
  assert(long.kind === "prose" && long.collapsed && long.lines === 3);
  assert(!("source" in long));
  const wide = proseValue("x".repeat(161));
  assert(wide.kind === "prose" && wide.collapsed);
  const fromFile = proseValue("text", "prompts/plan.md");
  assert(fromFile.kind === "prose" && fromFile.source === "prompts/plan.md");
  const ex = stageExplorer({
    id: "s",
    work: { mode: "dispatch", systemPrompt: "a\nb\nc" },
  });
  assertEquals(group(ex, "prompts").emptyText, undefined);
  const prompt = row(ex, "work.systemPrompt")!.value;
  assert(prompt.kind === "prose" && prompt.collapsed);
});

Deno.test("field rows: products are cards titled by name, with their own rows", () => {
  const ex = stageExplorer({
    id: "s",
    artifacts: [{ name: "plan", schema: { type: "object" } }],
    evidence: [{ name: "feedback", recordedBy: "person" }],
  });
  const artifacts = row(ex, "artifacts")!;
  assertEquals(artifacts.value, { kind: "count", text: "1 artifact" });
  assertEquals(artifacts.items?.[0].title, "plan");
  assertEquals(
    artifacts.items?.[0].rows.map((r) => r.label),
    ["description", "kind", "reviews", "schema"],
  );
  const evidence = row(ex, "evidence")!.items![0];
  assertEquals(
    evidence.rows.find((r) => r.label === "recordedBy")?.value,
    { kind: "code", text: "person" },
  );
  assertEquals(group(ex, "products").emptyText, undefined);
  assert(
    stageExplorer({ id: "s" }).groups.find((g) => g.group === "products")!
      .emptyText?.startsWith("No products"),
  );
});

Deno.test("field rows: tracker entries read their trigger and default status", () => {
  const ex = stageExplorer({
    id: "s",
    tracker: {
      status: "open",
      entries: [{
        on: { record: "plan" },
        step: "planned",
        emoji: "📝",
        summary: "{{summary}}",
      }],
    },
  });
  assertEquals(row(ex, "tracker.status")?.depth, 1);
  const entry = row(ex, "tracker.entries")!.items![0];
  assertEquals(entry.title, "📝 planned");
  const on = entry.rows.find((r) => r.label === "on")!;
  assertEquals(on.value, { kind: "code", text: "record plan" });
  assertEquals(entry.rows.find((r) => r.label === "status")?.value, {
    kind: "default",
    text: "the stage's status",
    literal: false,
  });
});

Deno.test("field rows: exits are cards, so the transitions row has no items", () => {
  const ex = stageExplorer({
    id: "s",
    transitions: [{ name: "go", to: "t" }],
  });
  const transitions = row(ex, "transitions")!;
  assertEquals(transitions.value, { kind: "count", text: "1 exit" });
  assertEquals(transitions.items, undefined);
  const rows = transitionRows({ name: "go", to: "t" }, "s");
  assertEquals(rows.map((r) => r.label), [
    "to",
    "description",
    "manual",
    "maxCycles",
  ]);
  assertEquals(rows[2].value, {
    kind: "default",
    text: "false",
    literal: true,
  });
});

Deno.test("field rows: a gate's rows are its config; its type is said in words", () => {
  const rows = gateRows(
    { type: "human-approval", config: { id: "go", when: "has(evidence.x)" } },
    "g",
  );
  assertEquals(rows.map((r) => r.label), [
    "config.id",
    "config.minApprovals",
    "config.when",
  ]);
  assert(
    gateTypeDescription("human-approval")?.startsWith("A person's decision"),
  );
  assertEquals(rows[1].value, { kind: "default", text: "1", literal: true });
  assertEquals(rows[2].value, { kind: "cel", text: "has(evidence.x)" });
});

Deno.test("field rows: rows with nothing to show collapse; set and defaulted rows stay", () => {
  const ex = stageExplorer({
    id: "s",
    work: { mode: "dispatch", context: { inject: ["plan"] } },
  });
  const work = group(ex, "work").rows;
  const { shown, unset } = splitUnset(work);
  assertEquals(shown.map((r) => r.label), [
    "work.mode",
    "work.context",
    "work.context.inject",
  ]);
  assert(unset.some((r) => r.label === "work.context.optional"));
  assertEquals(row(ex, "work.context")?.value, { kind: "object" });
  const limits = splitUnset(group(ex, "limits").rows);
  assertEquals(limits.unset, []);
});

Deno.test("field rows: on every example, row ids are unique, so each description is one", async () => {
  for (const name of EXAMPLES) {
    const loaded = await loadOk(name);
    assert(loaded.ok);
    for (const stage of loaded.definition.stages) {
      const ex = stageExplorer(stage);
      const ids = [
        ...allRows(rowsOf(ex)),
        ...(stage.transitions ?? []).flatMap((t) => [
          ...transitionRows(t, stage.id),
          ...(t.gates ?? []).flatMap((g, k) =>
            gateRows(g, `f-${stage.id}-x-${t.name}-g${k}`)
          ),
        ]),
      ].map((r) => r.id);
      assertEquals(ids.length, new Set(ids).size, `${name}/${stage.id}`);
      // Every stage field has a row (work's own fields under work.).
      const labels = new Set(rowsOf(ex).map((r) => r.label));
      for (const f of STAGE_FIELDS) {
        if (f.name === "work") continue;
        assert(labels.has(f.name), `${name}/${stage.id}: ${f.name}`);
      }
    }
  }
});

Deno.test("field rows: Up, Down, Home and End move between field names, and stop at the ends", () => {
  assertEquals(nextFieldIndex("ArrowDown", 0, 3), 1);
  assertEquals(nextFieldIndex("ArrowDown", 2, 3), 2);
  assertEquals(nextFieldIndex("ArrowUp", 0, 3), 0);
  assertEquals(nextFieldIndex("Home", 2, 3), 0);
  assertEquals(nextFieldIndex("End", 0, 3), 2);
  assertEquals(nextFieldIndex("Tab", 0, 3), null);
  assertEquals(nextFieldIndex("ArrowDown", 0, 0), null);
});

Deno.test("field rows: only text too long for its row and schemas open in the box", () => {
  assert(valueOpens(proseValue("a\nb\nc")));
  assert(!valueOpens(proseValue("short")));
  assert(valueOpens({ kind: "schema", schema: {}, summary: "any" }));
  assert(!valueOpens({ kind: "map", entries: [] }));
  assert(!valueOpens({ kind: "code", text: "x" }));
});

Deno.test("field rows: a gate's type opens the box with what that gate does", () => {
  const row = gateTypeRow("cooldown", "g0");
  assertEquals(row.label, "cooldown");
  assert(row.field.description.startsWith("Passes once enough time"));
  assertEquals(row.field.values, undefined);
});

const panel = { left: 1037, top: 60, width: 403, height: 900 };
const viewport = { width: 1440, height: 1000 };

Deno.test("field rows: the box sits left of the panel, level with its row, on screen", () => {
  const at = placePopover(
    panel,
    { left: 1040, top: 300, width: 100, height: 20 },
    viewport,
    200,
  );
  assertEquals(at.side, "beside");
  assertEquals(at.width, 420);
  assertEquals(at.left + at.width, panel.left - 12);
  assertEquals(at.top, 292);
  // Near the bottom it moves up so all of it shows.
  const low = placePopover(
    panel,
    { left: 1040, top: 950, width: 100, height: 20 },
    viewport,
    300,
  );
  assertEquals(low.top, 1000 - 12 - 300);
  // Taller than the page: from the top, scrolling inside.
  const tall = placePopover(
    panel,
    { left: 1040, top: 500, width: 100, height: 20 },
    viewport,
    5000,
  );
  assertEquals([tall.top, tall.maxHeight], [12, 976]);
});

Deno.test("field rows: on a narrow page the box goes across it, with a gutter each side", () => {
  const narrow = placePopover(
    { left: 18, top: 600, width: 324, height: 900 },
    { left: 20, top: 700, width: 100, height: 20 },
    { width: 360, height: 800 },
    200,
  );
  assertEquals(narrow.side, "over");
  assertEquals([narrow.left, narrow.width], [16, 328]);
  // A panel with only a little room beside it still goes over.
  const tight = placePopover(
    { ...panel, left: 300 },
    { left: 310, top: 100, width: 50, height: 20 },
    viewport,
    100,
  );
  assertEquals(tight.side, "over");
});

Deno.test("field rows: a product's schema row shows the contract its payload is checked against", () => {
  const ex = stageExplorer({
    id: "s",
    work: { mode: "workflow", workflow: { name: "w" }, resultEvidence: "run" },
    artifacts: [
      { name: "review", kind: "findings" },
      { name: "notes", kind: "findings", schema: { type: "object" } },
    ],
    evidence: [{ name: "run" }, { name: "other", schema: { type: "object" } }],
  });
  const [review, notes] = row(ex, "artifacts")!.items!;
  const schemaOf = (item: { rows: FieldRow[] }) =>
    item.rows.find((r) => r.label === "schema")!;
  const builtIn = schemaOf(review);
  assert(builtIn.value.kind === "schema");
  assertEquals(builtIn.value.builtIn, "the built-in findings contract");
  assertEquals(builtIn.value.summary, "object · 1 field");
  assertEquals(rowTags(builtIn), ["built-in", "optional"]);
  const both = schemaOf(notes).value;
  assert(both.kind === "schema" && both.builtIn === undefined);
  assertEquals(both.alsoBuiltIn, "the built-in findings contract");
  const [run, other] = row(ex, "evidence")!.items!;
  const outcome = schemaOf(run).value;
  assert(outcome.kind === "schema");
  assertEquals(outcome.builtIn, "the built-in outcome contract");
  const own = schemaOf(other).value;
  assert(own.kind === "schema" && own.builtIn === undefined);
});

Deno.test("field rows: each row knows its document path, for Copy reference and Show in source", () => {
  const spec: StageSpec = {
    id: "review",
    work: { mode: "dispatch", context: { inject: ["plan"] } },
    artifacts: [{ name: "notes", schema: { type: "object" } }],
    transitions: [{
      name: "go",
      to: "done",
      gates: [{ type: "human-approval", config: { id: "ok" } }],
    }],
  };
  const ex = stageExplorer(spec, { at: ["stages", 2] });
  assertEquals(row(ex, "maxCycles")?.path, "stages.2.maxCycles");
  assertEquals(
    row(ex, "work.context.inject")?.path,
    "stages.2.work.context.inject",
  );
  const notes = row(ex, "artifacts")!.items![0];
  assertEquals(
    notes.rows.find((r) => r.label === "schema")?.path,
    "stages.2.artifacts.0.schema",
  );
  const at = ["stages", 2, "transitions", 0];
  assertEquals(
    transitionRows(spec.transitions![0], "review", at)[0].path,
    "stages.2.transitions.0.to",
  );
  assertEquals(
    gateRows(spec.transitions![0].gates![0], "g", [...at, "gates", 0])[0].path,
    "stages.2.transitions.0.gates.0.config.id",
  );
  // Without a path, rows have none, and the box offers no source actions.
  assertEquals(row(stageExplorer(spec), "maxCycles")?.path, undefined);
});

Deno.test("field rows: a stage's inputs say which stages record them; its products say what reads them", async () => {
  const loaded = await loadOk("feature-factory");
  assert(loaded.ok);
  const flows = productFlow(loaded.definition);
  const review = loaded.definition.stages.find((s) => s.id === "plan-review")!;
  const ex = stageExplorer(review, { flows });
  assertEquals(row(ex, "work.context.inject")?.inputs, [
    { name: "plan", from: ["planning"] },
  ]);
  assertEquals(row(ex, "work.let")?.inputs, [
    { name: "plan", from: ["planning"] },
  ]);
  const planning = loaded.definition.stages.find((s) => s.id === "planning")!;
  const plan = row(stageExplorer(planning, { flows }), "artifacts")!.items![0];
  assertEquals(plan.flow?.recordedBy, ["planning"]);
  assert(
    plan.flow!.uses.some((u) =>
      u.stage === "plan-review" && u.what === "injects"
    ),
  );
});

Deno.test("field rows: a stage's result evidence is one of its products, though no evidence entry lists it", () => {
  const ex = stageExplorer({
    id: "testing",
    work: {
      mode: "workflow",
      workflow: { name: "w" },
      resultEvidence: "test-run",
    },
  });
  assertEquals(group(ex, "products").emptyText, undefined);
  const evidence = row(ex, "evidence")!;
  assertEquals(evidence.value, {
    kind: "count",
    text: "1 entry, the stage's result",
  });
  const item = evidence.items![0];
  assertEquals(item.title, "test-run");
  assertEquals(item.declaredBy, "work.resultEvidence");
  const schema = item.rows.find((r) => r.label === "schema")!.value;
  assert(schema.kind === "schema");
  assertEquals(schema.builtIn, "the built-in outcome contract");
  // An evidence entry of the same name is the same product, drawn once.
  const listed = stageExplorer({
    id: "testing",
    work: { mode: "workflow", workflow: { name: "w" }, resultEvidence: "run" },
    evidence: [{ name: "run", schema: { type: "object" } }],
  });
  assertEquals(row(listed, "evidence")!.items!.map((i) => i.title), ["run"]);
  assertEquals(row(listed, "evidence")!.items![0].declaredBy, undefined);
});

Deno.test("field rows: an included prompt shows its file in the source slot, and a file skill by its path (#4937)", () => {
  const ex = stageExplorer({
    id: "s",
    work: {
      mode: "dispatch",
      systemPrompt: "Plan it.\n",
      constraints: "Short.",
      skills: ["review", { file: "skills/s.md", text: "Do it well.\n" }],
    },
  }, { includes: { systemPrompt: "prompts/plan.md" } });
  const prompt = row(ex, "work.systemPrompt")!.value;
  assert(prompt.kind === "prose" && prompt.source === "prompts/plan.md");
  const constraints = row(ex, "work.constraints")!.value;
  assert(constraints.kind === "prose" && !("source" in constraints));
  const skills = JSON.stringify(row(ex, "work.skills")!.value);
  assert(skills.includes("skills/s.md"), skills);
  assert(!skills.includes("Do it well."), skills);
});
