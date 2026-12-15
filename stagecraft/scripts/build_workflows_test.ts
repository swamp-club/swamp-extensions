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

import { assertEquals } from "@std/assert";
import { parse } from "npm:yaml@2.8.3";
import { model as builtin } from "../extensions/models/tracker/builtin.ts";
import { model as publisher } from "../extensions/models/tracker/publisher.ts";
import { model as workItem } from "../extensions/models/engine/work_item.ts";
import { model as factory } from "../extensions/models/engine/factory.ts";
import { NextStepSchema } from "../extensions/models/_lib/engine/next_step.ts";
import {
  DRIVE_CALL_FILE,
  DRIVE_FILE,
  driveCallWorkflow,
  driveCallWorkflowText,
  driveWorkflow,
  driveWorkflowText,
  KINDS,
  nameOf,
  PUBLISH_FILE,
  publishWorkflow,
  publishWorkflowText,
  REBIND_FILE,
  rebindWorkflow,
  rebindWorkflowText,
  REPIN_FILE,
  repinWorkflow,
  repinWorkflowText,
  SNAPSHOT_FILE,
  snapshotWorkflowText,
  START_FROM_TICKET_FILE,
  startFromTicketWorkflow,
  startFromTicketWorkflowText,
  workflowName,
  WORKFLOWS_DIR,
  workflowText,
} from "./build_workflows.ts";

Deno.test("workflows: each shipped workflow is what build_workflows writes", async () => {
  for (const k of KINDS) {
    assertEquals(
      await Deno.readTextFile(new URL(k.file, WORKFLOWS_DIR)),
      workflowText(k),
      `${k.file} is stale: run deno task build:workflows`,
    );
  }
  assertEquals(
    await Deno.readTextFile(new URL(REBIND_FILE, WORKFLOWS_DIR)),
    rebindWorkflowText(),
    `${REBIND_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(PUBLISH_FILE, WORKFLOWS_DIR)),
    publishWorkflowText(),
    `${PUBLISH_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(SNAPSHOT_FILE, WORKFLOWS_DIR)),
    snapshotWorkflowText(),
    `${SNAPSHOT_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(START_FROM_TICKET_FILE, WORKFLOWS_DIR)),
    startFromTicketWorkflowText(),
    `${START_FROM_TICKET_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(REPIN_FILE, WORKFLOWS_DIR)),
    repinWorkflowText(),
    `${REPIN_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(DRIVE_FILE, WORKFLOWS_DIR)),
    driveWorkflowText(),
    `${DRIVE_FILE} is stale: run deno task build:workflows`,
  );
  assertEquals(
    await Deno.readTextFile(new URL(DRIVE_CALL_FILE, WORKFLOWS_DIR)),
    driveCallWorkflowText(),
    `${DRIVE_CALL_FILE} is stale: run deno task build:workflows`,
  );
});

Deno.test("workflows: drive and drive-call pass work-item methods only arguments they take, and read only fields the next record has (#5402)", () => {
  type Step = {
    task: {
      type: string;
      modelIdOrName?: string;
      methodName?: string;
      inputs?: Record<string, unknown> | string;
    };
  };
  const fields = new Set<string>();
  for (
    const [doc, text] of [
      [driveWorkflow(), driveWorkflowText()],
      [driveCallWorkflow(), driveCallWorkflowText()],
    ] as const
  ) {
    for (
      const m of text.matchAll(
        /"next-" \+ inputs\.driverId\)\.attributes\.(\w+)/g,
      )
    ) {
      fields.add(m[1]);
    }
    const jobs = (doc as { jobs: { steps: Step[] }[] }).jobs;
    for (const step of jobs.flatMap((j) => j.steps)) {
      if (step.task.modelIdOrName !== "${{ inputs.workItem }}") continue;
      const name = step.task.methodName as keyof typeof workItem.methods;
      const method = workItem.methods[name];
      assertEquals(method !== undefined, true, String(name));
      const shape = method.arguments.shape as Record<string, unknown>;
      const inputs = step.task.inputs;
      if (typeof inputs !== "object") continue;
      for (const key of Object.keys(inputs)) {
        assertEquals(key in shape, true, `${String(name)}: ${key}`);
      }
    }
  }
  for (const field of fields) {
    assertEquals(field in NextStepSchema.shape, true, field);
  }
  assertEquals(fields.size > 5, true);
});

Deno.test("workflows: drive and drive-call read and write only the driver's own next record, and leave a call whose result is refused alone (#5746)", () => {
  type Step = {
    name: string;
    guard?: string;
    task: { type: string; methodName?: string; inputs?: unknown };
  };
  for (
    const [doc, text] of [
      [driveWorkflow(), driveWorkflowText()],
      [driveCallWorkflow(), driveCallWorkflowText()],
    ] as const
  ) {
    // The shared record is someone else's to rewrite between two steps: no
    // step reads it, by any spelling.
    assertEquals(/data\.latest\([^)]*"next"\)/.test(text), false);
    const steps = (doc as { jobs: { steps: Step[] }[] }).jobs.flatMap((j) =>
      j.steps
    );
    const nexts = steps.filter((s) => s.task.methodName === "next");
    assertEquals(nexts.length > 0, true);
    for (const step of nexts) {
      assertEquals(
        step.task.inputs,
        { driverId: "${{ inputs.driverId }}" },
        step.name,
      );
    }
    // Every step that dispatches or runs the call skips when the record
    // says the result schema refuses drive's payload.
    for (
      const step of steps.filter((s) =>
        s.task.methodName === "dispatch" || s.name === "call" ||
        s.name === "workflow" || s.name === "behavior"
      )
    ) {
      assertEquals(
        step.guard?.includes(".resultRefused == null"),
        true,
        step.name,
      );
    }
  }
});

Deno.test("workflows: repin passes repin and stale_pins only arguments they take, and one refusal does not stop the rest", () => {
  const doc = repinWorkflow() as {
    inputs: { required: string[] };
    jobs: {
      name: string;
      steps: {
        allowFailure?: boolean;
        forEach?: unknown;
        task: { methodName: string; inputs: Record<string, unknown> };
      }[];
    }[];
  };
  assertEquals(doc.inputs.required.sort(), ["factory", "onBehalfOf"]);
  const shapes: Record<string, Record<string, unknown>> = {
    repin: workItem.methods.repin.arguments.shape,
    stale_pins: factory.methods.stale_pins.arguments.shape,
  };
  for (const job of doc.jobs) {
    for (const step of job.steps) {
      const shape = shapes[step.task.methodName];
      assertEquals(shape !== undefined, true, step.task.methodName);
      for (const name of Object.keys(step.task.inputs)) {
        assertEquals(name in shape, true, `${step.task.methodName}: ${name}`);
      }
    }
  }
  const each = doc.jobs.find((j) => j.name === "repin")?.steps[0];
  assertEquals(each?.allowFailure, true);
  assertEquals(each?.forEach !== undefined, true);
});

Deno.test("workflows: start-from-ticket runs claim's own jobs under its run, then starts the claimed key with arguments start takes", () => {
  const doc = startFromTicketWorkflow() as {
    inputs: { required: string[] };
    jobs: {
      name: string;
      dependsOn?: { job: string; condition: { type: string } }[];
      steps: {
        guard?: string;
        task: {
          type: string;
          modelType?: string;
          modelName?: string;
          methodName?: string;
          workflowIdOrName?: string;
          inputs: Record<string, unknown>;
        };
      }[];
    }[];
  };
  assertEquals(doc.inputs.required, ["tracker", "issue", "factory"]);
  // No nested workflow: the start step reads the claim round's record,
  // which is named by this run's id.
  assertEquals(
    doc.jobs.flatMap((j) => j.steps).filter((s) => s.task.type === "workflow"),
    [],
  );
  for (const job of doc.jobs.filter((j) => j.name.startsWith("round-"))) {
    assertEquals(job.steps[0].task.inputs.kind, "claim");
    assertEquals(job.steps[0].task.inputs.run, "${{ run.id }}");
    // claim says the run starts the key, rather than printing a command.
    assertEquals(job.steps[0].task.inputs.startsNext, true);
  }
  const start = doc.jobs.at(-1)!;
  assertEquals(start.name, "start");
  assertEquals(start.dependsOn, [{
    job: "check",
    condition: { type: "succeeded" },
  }]);
  const [step] = start.steps;
  assertEquals(step.task.modelType, "@swamp/stagecraft/work-item");
  assertEquals(step.task.methodName, "start");
  const record =
    'data.latest(inputs.tracker, "round-claim-" + run.id).attributes.claim';
  assertEquals(step.task.modelName, `\${{ ${record}.key }}`);
  assertEquals(step.guard, `\${{ ${record}.start != true }}`);
  // The claimed ticket is given, so start checks it rather than finding it.
  assertEquals(
    step.task.inputs.externalRefs,
    `\${{ ${record}.externalRefs }}`,
  );
  const shape = workItem.methods.start.arguments.shape;
  for (const name of Object.keys(step.task.inputs)) {
    assertEquals(name in shape, true, `start has no ${name}`);
  }
});

Deno.test("workflows: publish lists with the round method, publishes each work item through publish-work-item, and checks", () => {
  const doc = publishWorkflow() as {
    jobs: {
      steps: {
        allowFailure?: boolean;
        guard?: string;
        task: {
          type: string;
          methodName?: string;
          workflowIdOrName?: string;
          inputs: Record<string, unknown>;
        };
      }[];
    }[];
  };
  const byName = new Map(KINDS.map((k) => [nameOf(k), k.inputs]));
  const [pending, each, check] = doc.jobs.map((j) => j.steps[0]);
  for (const step of [pending, check]) {
    assertEquals(step.task.methodName, "round");
    assertEquals(step.task.inputs.kind, "pending");
    for (const model of [builtin, publisher]) {
      const shape = model.methods.round.arguments.shape;
      for (const name of Object.keys(step.task.inputs)) {
        assertEquals(name in shape, true, `round has no ${name}`);
      }
    }
  }
  assertEquals(each.allowFailure, true);
  const inputs = byName.get(each.task.workflowIdOrName ?? "");
  assertEquals(inputs !== undefined, true, each.task.workflowIdOrName);
  assertEquals(
    Object.keys(each.task.inputs).sort(),
    (inputs ?? []).map((i) => i.name).sort(),
  );
  // A sweep stops once a work item's publish finds the tracker unreachable
  // (swamp-club #4983): each nested run knows its sweep, and the rest are
  // skipped once the sweep's pending record says it stopped.
  assertEquals(each.task.inputs.sweep, "${{ run.id }}");
  assertEquals(
    each.guard,
    '${{ data.latest(inputs.tracker, "round-pending-" + run.id)' +
      '.attributes.stopped != "" }}',
  );
});

Deno.test("workflows: rebind passes the work item's rebind method only arguments it takes, and the nested workflows only their inputs", () => {
  const doc = rebindWorkflow() as {
    jobs: {
      steps: {
        task: {
          type: string;
          methodName?: string;
          workflowIdOrName?: string;
          inputs: Record<string, unknown>;
        };
      }[];
    }[];
  };
  const shape = workItem.methods.rebind.arguments.shape;
  const byName = new Map(
    [
      ...KINDS.map((k) => [nameOf(k), k.inputs.map((i) => i.name)] as const),
      [workflowName("publish"), ["tracker", "workItem"]] as const,
    ],
  );
  for (const job of doc.jobs) {
    for (const { task } of job.steps) {
      const names = Object.keys(task.inputs);
      if (task.type === "model_method") {
        assertEquals(task.methodName, "rebind");
        for (const name of names) {
          assertEquals(name in shape, true, `rebind has no ${name}`);
        }
      } else {
        const inputs = byName.get(task.workflowIdOrName ?? "");
        assertEquals(inputs !== undefined, true, task.workflowIdOrName);
        assertEquals(names.sort(), [...(inputs ?? [])].sort());
      }
    }
  }
});

Deno.test("workflows: every round input is an argument the round method takes, on a tracker and on the publisher", () => {
  for (const k of KINDS) {
    const doc = parse(workflowText(k)) as {
      name: string;
      jobs: {
        steps: {
          task: { methodName: string; inputs: Record<string, unknown> };
        }[];
      }[];
    };
    assertEquals(doc.name, nameOf(k));
    for (const job of doc.jobs) {
      for (const step of job.steps) {
        if (step.task.methodName !== "round") continue;
        for (const model of [builtin, publisher]) {
          const shape = model.methods.round.arguments.shape;
          for (const name of Object.keys(step.task.inputs)) {
            assertEquals(
              name in shape,
              true,
              `${k.file}: round has no ${name}`,
            );
          }
        }
      }
    }
  }
});
