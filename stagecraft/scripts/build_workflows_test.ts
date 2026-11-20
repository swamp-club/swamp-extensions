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
import {
  KINDS,
  nameOf,
  PUBLISH_FILE,
  publishWorkflow,
  publishWorkflowText,
  REBIND_FILE,
  rebindWorkflow,
  rebindWorkflowText,
  SNAPSHOT_FILE,
  snapshotWorkflowText,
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
});

Deno.test("workflows: publish lists with the round method, publishes each work item through publish-work-item, and checks", () => {
  const doc = publishWorkflow() as {
    jobs: {
      steps: {
        allowFailure?: boolean;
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
