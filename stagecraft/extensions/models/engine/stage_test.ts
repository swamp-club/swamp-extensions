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

// The stage read (swamp-club #4956): what the current stage expects, through
// the work-item model's own method, as the CLI calls it.

import { assert, assertEquals, assertRejects } from "@std/assert";
import { model } from "./work_item.ts";
import {
  type FakeSwamp,
  fakeSwamp,
  parseExample,
} from "../_lib/engine/fake_swamp.ts";
import { systemEnv } from "../_lib/engine/run_ops.ts";
import { buildCelContext } from "../_lib/engine/cel_context.ts";
import { buildDispatch } from "../_lib/engine/dispatch.ts";
import { contextStore, loadRun } from "../_lib/engine/run_store.ts";
import {
  describeStatus,
  dispatch,
  type MethodContextLike,
} from "../_lib/engine/work_item_ops.ts";
import { DEFINITION_SCHEMA_VERSION } from "../_lib/engine/definition_schema.ts";
import type { StageRead } from "../_lib/engine/stage_view.ts";

const ITEM = "suite-abcdefgh";

/** A factory with a stage of each work mode, each kind of product contract,
 * a person's evidence, human gates and a terminal stage. */
const SUITE = {
  schemaVersion: DEFINITION_SCHEMA_VERSION,
  stages: [
    {
      id: "draft",
      initial: true,
      work: {
        mode: "interactive",
        systemPrompt: "Draft the change for {{key}}.",
        let: { key: "item.key" },
      },
      artifacts: [{
        name: "draft",
        schema: {
          type: "object",
          required: ["text"],
          properties: {
            text: { type: "string", description: "The draft itself." },
            tags: { type: "array", items: { type: "string" } },
          },
        },
      }],
      evidence: [{
        name: "feedback",
        recordedBy: "person",
        schema: {
          type: "object",
          required: ["feedback"],
          properties: { feedback: { type: "string" } },
        },
      }],
      transitions: [
        {
          name: "submit",
          to: "review",
          gates: [{ type: "artifact-exists", config: { artifact: "draft" } }],
        },
      ],
    },
    {
      id: "review",
      work: {
        mode: "dispatch",
        systemPrompt: "Review the draft.",
        skills: ["code-review", "security-review"],
        context: { inject: ["draft"] },
      },
      artifacts: [
        { name: "review", kind: "findings" },
        {
          name: "notes",
          kind: "findings",
          schema: {
            type: "object",
            required: ["summary"],
            properties: { summary: { type: "string" } },
          },
        },
      ],
      transitions: [
        {
          name: "approve",
          to: "build",
          gates: [
            {
              type: "findings-clear",
              config: { artifact: "review", blocking: ["critical"] },
            },
            { type: "human-approval", config: { id: "review-approval" } },
          ],
        },
        {
          name: "rework",
          to: "draft",
          gates: [{
            type: "findings-open",
            config: { artifact: "review", blocking: ["critical"] },
          }],
        },
      ],
    },
    {
      id: "build",
      work: {
        mode: "workflow",
        workflow: { name: "build-it" },
        resultEvidence: "outcome",
      },
      transitions: [{
        name: "next",
        to: "call",
        gates: [
          { type: "evidence-recorded", config: { name: "outcome" } },
          {
            type: "human-approval",
            config: { id: "hotfix-approval", when: "false" },
          },
        ],
      }],
    },
    {
      id: "call",
      work: {
        mode: "behavior",
        behavior: { behaviorIdOrName: "agent", methodName: "run" },
        resultEvidence: "result",
      },
      evidence: [{
        name: "result",
        schema: {
          type: "object",
          required: ["ok"],
          properties: { ok: { type: "boolean" } },
        },
      }],
      transitions: [{
        name: "finish",
        to: "done",
        gates: [{ type: "evidence-recorded", config: { name: "result" } }],
      }],
    },
    { id: "done", terminal: true },
  ],
};

type MethodName = keyof typeof model.methods;

async function call(
  swamp: FakeSwamp,
  name: MethodName,
  raw: Record<string, unknown> = {},
) {
  const method = model.methods[name];
  const execute = method.execute as (
    args: unknown,
    context: MethodContextLike,
  ) => Promise<unknown>;
  return await execute(method.arguments.parse(raw), swamp.context(ITEM));
}

async function expected(swamp: FakeSwamp): Promise<Record<string, string>> {
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  return {
    expectedStage: view.expected.expectedStage,
    expectedCycle: String(view.expected.expectedCycle),
    expectedEra: view.expected.expectedEra,
  };
}

/** Read the stage: its text and its logged view. */
async function stage(
  swamp: FakeSwamp,
  detail?: "short" | "full",
): Promise<{ text: string; view: StageRead }> {
  await call(swamp, "stage", detail === undefined ? {} : { detail });
  const props = swamp.logs.at(-1)?.props;
  return { text: String(props?.summary), view: props?.stage as StageRead };
}

async function suite(): Promise<FakeSwamp> {
  const swamp = fakeSwamp();
  swamp.factory("suite", SUITE);
  await call(swamp, "start", { factory: "suite" });
  return swamp;
}

async function record(
  swamp: FakeSwamp,
  kind: "artifact" | "evidence",
  name: string,
  payload: unknown,
  extra: Record<string, string> = {},
) {
  await call(
    swamp,
    kind === "artifact" ? "record_artifact" : "record_evidence",
    {
      name,
      payload: JSON.stringify(payload),
      ...extra,
      ...await expected(swamp),
    },
  );
}

async function advance(swamp: FakeSwamp, transition: string) {
  await call(swamp, "advance", { transition, ...await expected(swamp) });
}

const noDirs = {
  make: () => Promise.resolve("/tmp/stagecraft-x"),
  remove: () => Promise.resolve(),
  exists: () => Promise.resolve(true),
};

/** The suite at review, the draft recorded. */
async function atReview(): Promise<FakeSwamp> {
  const swamp = await suite();
  await record(swamp, "artifact", "draft", { text: "a draft" });
  await advance(swamp, "submit");
  return swamp;
}

const product = (view: StageRead, name: string) => {
  const found = view.products.find((p) => p.name === name);
  assert(found !== undefined, `no product ${name}`);
  return found;
};

Deno.test("stage: an interactive stage's prompt, products, a person's evidence and gates, short and full", async () => {
  const swamp = await suite();
  const short = await stage(swamp);
  const lines = short.text.split("\n");
  assertEquals(lines[0], `${ITEM}: active at stage 'draft' cycle 1`);
  assert(lines[1].startsWith("  expect: --input expectedStage=draft "));
  assert(lines.includes("  work: interactive; dispatches this cycle 0 of 2"));
  const prompt = `Draft the change for ${ITEM}.`;
  assert(
    lines.includes(
      `  prompt: ${prompt.length} chars, rendered as dispatch would send it; detail=full prints it`,
    ),
    short.text,
  );
  // No prompt text in the short form.
  assert(!short.text.includes(prompt), short.text);
  assert(
    lines.includes(
      "  artifact draft: not recorded; you record it; its schema",
    ),
    short.text,
  );
  assert(lines.includes("    fields: text* (string), tags (array of string)"));
  assert(
    lines.includes(
      "  evidence feedback: not recorded; a person records it, in their words; its schema",
    ),
    short.text,
  );
  assert(lines.includes("  exit submit -> review: not ready"));
  assert(lines.includes("    gates: artifact-exists draft not met"));
  assertEquals(lines.at(-2), "  next: dispatch");
  assertEquals(
    lines.at(-1),
    "  the prompt, every field and every gate's reason: pass --input detail=full",
  );
  assertEquals(product(short.view, "draft").recordedBy, "driver");
  assertEquals(product(short.view, "feedback").recordedBy, "person");

  const full = await stage(swamp, "full");
  assert(
    full.text.includes(
      `  prompt, rendered as dispatch would send it:\n    ${prompt}\n`,
    ),
    full.text,
  );
  assert(full.text.includes(`  let values: {"key":"${ITEM}"}`), full.text);
  assert(full.text.includes("      text* string: The draft itself."));
  assert(full.text.includes("    recorded by: a person, in their words"));
  // The definition schema's own documentation of recordedBy.
  assert(full.text.includes("      (recordedBy: person: a person records it"));
  assert(
    full.text.includes(
      `    artifact-exists {"artifact":"draft"}: not met: artifact 'draft' has not been recorded`,
    ),
    full.text,
  );
  assert(
    full.text.includes(
      "  gate types:\n    artifact-exists: Passes once the artifact has been recorded at least once.",
    ),
    full.text,
  );
  assert(full.text.endsWith("\n  next: dispatch"), full.text);
});

Deno.test("stage: the rendered prompt is the one the next dispatch sends; with a dispatch open, the one it sent", async () => {
  const swamp = await suite();
  const { view } = await stage(swamp);
  const run = await loadRun(contextStore(swamp.context(ITEM)));
  assert(run !== null);
  const store = contextStore(swamp.context(ITEM));
  const pinned = swamp.resources.get(ITEM)?.get("definition")?.[0] as {
    definition: Parameters<typeof buildDispatch>[0];
  };
  const packet = buildDispatch(
    pinned.definition,
    run,
    await buildCelContext(run, store),
  );
  assertEquals(view.prompt, { text: packet.prompt ?? "", source: "rendered" });

  await call(swamp, "dispatch", await expected(swamp));
  const sent = (await loadRun(store))?.dispatches[0].prompt;
  const after = await stage(swamp);
  assertEquals(after.view.prompt, {
    text: sent ?? "",
    source: "dispatch",
    dispatchId: 1,
  });
  assert(
    after.text.includes(`, as sent with dispatch 1; detail=full prints it`),
    after.text,
  );
  assert(after.text.includes("  open dispatch 1 since "), after.text);
});

Deno.test("stage: a dispatch stage's subagents, built-in findings contracts, injects and a human gate", async () => {
  const swamp = await atReview();
  const short = await stage(swamp);
  const lines = short.text.split("\n");
  assert(
    lines.includes(
      "  work: dispatch, 2 subagents (code-review, security-review); dispatches this cycle 0 of 2",
    ),
    short.text,
  );
  assert(
    lines.includes(
      "  artifact review: not recorded; a subagent writes it; you record its file; the built-in findings contract",
    ),
    short.text,
  );
  assert(
    lines.includes(
      "  artifact notes: not recorded; a subagent writes it; you record its file; the built-in findings contract and its schema",
    ),
    short.text,
  );
  // The built-in findings fields, and the artifact's own beside them.
  const notes = product(short.view, "notes").fields.map((f) => f.name);
  assert(notes.includes("findings") && notes.includes("summary"), notes.join());
  assertEquals(
    product(short.view, "notes").fields.find((f) => f.name === "summary")
      ?.required,
    true,
  );
  assert(
    lines.includes(
      "  exit approve -> build [human: review-approval]: not ready",
    ),
    short.text,
  );
  assert(
    lines.includes(
      "    gates: findings-clear review not met; human-approval review-approval not met",
    ),
    short.text,
  );

  const full = await stage(swamp, "full");
  assert(full.text.includes("  reads:\n    draft: swamp data query "));
  assert(
    full.text.includes(
      "  each subagent's prompt is this one, then where to read and write; dispatch prints them",
    ),
    full.text,
  );

  // Once dispatched, where each subagent was told to write.
  const e = await expected(swamp);
  await dispatch(
    swamp.context(ITEM),
    {
      expectedStage: e.expectedStage,
      expectedCycle: Number(e.expectedCycle),
      expectedEra: e.expectedEra,
    },
    systemEnv,
    noDirs,
  );
  const open = await stage(swamp, "full");
  assertEquals(open.view.subagents.length, 2);
  assert(
    open.text.includes(
      "  subagent 1 of 2 (code-review) writes:\n    review: /tmp/stagecraft-x/",
    ),
    open.text,
  );
});

Deno.test("stage: a product recorded this entry, one from an earlier cycle, and a rejection", async () => {
  const swamp = await atReview();
  await record(swamp, "artifact", "review", {
    findings: [{
      id: "F1",
      severity: "critical",
      description: "It breaks.",
    }],
  });
  const reviewed = await stage(swamp);
  assert(
    reviewed.text.includes("  artifact review: recorded v1 this entry;"),
    reviewed.text,
  );
  assert(
    reviewed.text.includes("    gates: findings-open review met"),
    reviewed.text,
  );
  await advance(swamp, "rework");
  // Back at draft, cycle 2: the draft is from cycle 1.
  const again = await stage(swamp);
  assert(
    again.text.includes(
      "  artifact draft: v1 from stage 'draft' cycle 1, not this entry;",
    ),
    again.text,
  );
  assertEquals(product(again.view, "draft").recorded?.thisEntry, false);
  // A payload that breaks the schema is kept as feedback.
  await assertRejects(
    () => record(swamp, "artifact", "draft", { text: 7 }),
    Error,
    "artifact 'draft' was rejected and kept as retry feedback",
  );
  const rejected = await stage(swamp);
  assert(
    rejected.text.includes("    rejected (stage 'draft' cycle 2): "),
    rejected.text,
  );
});

Deno.test("stage: a workflow stage's outcome contract and an approval not required now; a behavior stage; a terminal stage", async () => {
  const swamp = await atReview();
  await record(swamp, "artifact", "review", { findings: [] });
  await call(swamp, "approve", {
    gateId: "review-approval",
    note: "ok",
    onBehalfOf: "sam",
    ...await expected(swamp),
  });
  await advance(swamp, "approve");
  const build = await stage(swamp);
  const lines = build.text.split("\n");
  assert(
    lines.includes(
      "  work: workflow; runs workflow 'build-it'; dispatches this cycle 0 of 2",
    ),
    build.text,
  );
  assert(!lines.some((l) => l.startsWith("  prompt")), build.text);
  assert(
    lines.includes(
      "  evidence outcome: not recorded; you record it from the call's result; the built-in outcome contract",
    ),
    build.text,
  );
  assert(
    lines.includes(
      "  exit next -> call [approval not required now: hotfix-approval]: not ready",
    ),
    build.text,
  );
  assert(
    lines.includes(
      "    gates: evidence-recorded outcome not met; human-approval hotfix-approval not required now",
    ),
    build.text,
  );
  assert(
    product(build.view, "outcome").fields.some((f) => f.name === "status"),
  );

  await record(swamp, "evidence", "outcome", {
    status: "succeeded",
    runId: "r1",
  });
  await advance(swamp, "next");
  const behavior = await stage(swamp);
  assert(
    behavior.text.includes(
      "  work: behavior; calls behavior 'agent' method 'run'; dispatches this cycle 0 of 2",
    ),
    behavior.text,
  );
  assert(
    behavior.text.includes(
      "  evidence result: not recorded; you record it from the call's result; its schema",
    ),
    behavior.text,
  );

  await record(swamp, "evidence", "result", { ok: true });
  await advance(swamp, "finish");
  for (const detail of ["short", "full"] as const) {
    const terminal = await stage(swamp, detail);
    assertEquals(terminal.text.split("\n").length, 3, terminal.text);
    assertEquals(
      terminal.text.split("\n")[0],
      `${ITEM}: terminal at stage 'done' cycle 1`,
    );
    assert(terminal.text.endsWith("; run summary"), terminal.text);
    assertEquals(terminal.view.products, []);
  }
});

Deno.test("stage: next is the next step the short status names, on every stage of the example", async () => {
  const swamp = fakeSwamp();
  swamp.factory(
    "team",
    parseExample(
      await Deno.readTextFile(
        new URL(
          "../../../.claude/skills/stagecraft/references/examples/build-swamp-extension.yaml",
          import.meta.url,
        ),
      ),
    ).definition,
  );
  const key = "build-swamp-extension-abcdefgh";
  const method = model.methods.start;
  await (method.execute as (
    a: unknown,
    c: MethodContextLike,
  ) => Promise<unknown>)(
    method.arguments.parse({ factory: "team" }),
    swamp.context(key),
  );
  const shortNext = (text: string) =>
    text.split("\n").find((l) => l.startsWith("  next: "));
  const startNext = shortNext(String(swamp.logs.at(-1)?.props?.summary));
  const read = model.methods.stage;
  await (read.execute as (
    a: unknown,
    c: MethodContextLike,
  ) => Promise<unknown>)(
    read.arguments.parse({}),
    swamp.context(key),
  );
  assertEquals(shortNext(String(swamp.logs.at(-1)?.props?.summary)), startNext);
});

Deno.test("stage: a let that fails shows dispatch not ready, and the read still answers", async () => {
  const swamp = fakeSwamp();
  const broken = structuredClone(SUITE);
  (broken.stages[0].work as Record<string, unknown>).let = {
    key: 'item.externalRefs["nope"]',
  };
  swamp.factory("suite", broken);
  await call(swamp, "start", { factory: "suite" });
  const { text, view } = await stage(swamp);
  assert(text.includes("  dispatch not ready: let 'key'"), text);
  assertEquals(view.work?.ready, false);
});

Deno.test("stage: a read takes no lock and writes nothing", async () => {
  const swamp = await suite();
  const before = JSON.stringify([...swamp.resources.get(ITEM)!.entries()]);
  await stage(swamp);
  await stage(swamp, "full");
  assertEquals(
    JSON.stringify([...swamp.resources.get(ITEM)!.entries()]),
    before,
  );
  assertEquals(model.methods.stage.kind, "read");
});

Deno.test("stage: a product named like an Object.prototype member is not recorded until it is", async () => {
  const swamp = fakeSwamp();
  const named = structuredClone(SUITE);
  const draft = named.stages[0] as Record<string, unknown>;
  draft.artifacts = [{ name: "constructor", schema: { type: "object" } }];
  // Nothing else declares the draft the review injects.
  (named.stages[1].work as Record<string, unknown>).context = undefined;
  draft.transitions = [{
    name: "submit",
    to: "review",
    gates: [{ type: "artifact-exists", config: { artifact: "constructor" } }],
  }];
  swamp.factory("suite", named);
  await call(swamp, "start", { factory: "suite" });
  const before = await stage(swamp);
  assertEquals(product(before.view, "constructor").recorded, null);
  assert(
    before.text.includes("  artifact constructor: not recorded;"),
    before.text,
  );
  await record(swamp, "artifact", "constructor", { any: "thing" });
  const after = await stage(swamp);
  assertEquals(product(after.view, "constructor").recorded?.version, 1);
});
