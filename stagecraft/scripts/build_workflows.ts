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

import { stringify } from "npm:yaml@2.8.3";

// ---------------------------------------------------------------------------
// The workflows stagecraft ships for driving a tracker (swamp-club #3274),
// written out from one description so each stays in step with the round
// method. A run is rounds: the round method on the bound instance (a
// tracker stagecraft ships, or the publisher) records the last round's
// answers and plans the next; then the tracker's operate makes each write,
// in order, each only after the one before succeeded; then the read. A
// workflow cannot loop, so the rounds are written out to a bound, and a
// check at the end fails the run if it stopped or did not finish.
//
//   deno task build:workflows        writes extensions/workflows/*.yaml
//   build_workflows_test.ts          fails when they differ from this
// ---------------------------------------------------------------------------

interface Input {
  name: string;
  /** The round method's argument it fills; the same name by default. */
  argument?: string;
  description: string;
  type?: "string" | "boolean";
  /** Absent: required. */
  default?: string | boolean;
}

interface Kind {
  kind:
    | "publish"
    | "mark_duplicate"
    | "claim"
    | "create"
    | "fetch_issue"
    | "adopt"
    | "conformance";
  file: string;
  id: string;
  /** The workflow's name, when it is not the kind's (workflowName). */
  name?: string;
  description: string;
  rounds: number;
  /** Whether a round may need a ticket read; false leaves out read jobs. */
  reads?: false;
  inputs: Input[];
  /** Round arguments the workflow fixes, beside its inputs. */
  roundArguments?: Record<string, unknown>;
}

const TRACKER: Input = {
  name: "tracker",
  description:
    "The tracker instance the factory is bound to: a tracker stagecraft " +
    "ships, or a publisher for a tracker written as a separate extension",
};

export const KINDS: Kind[] = [
  {
    kind: "publish",
    file: "publish_work_item.yaml",
    id: "0b6f4f63-6f0e-4b8e-9b0a-6b1f9d5c2e41",
    name: "@swamp/stagecraft/publish-work-item",
    description:
      "Replay one work item's journal to its ticket, for any tracker: what " +
      "@swamp/stagecraft/publish runs for each work item, and what a " +
      "work-item write runs after it. It delivers only what is new.",
    rounds: 12,
    inputs: [TRACKER, {
      name: "workItem",
      description: "The work item's key",
    }, {
      name: "sweep",
      description:
        "The run id of the @swamp/stagecraft/publish sweep running this " +
        "(it passes its own); leave it out otherwise. A publish that finds " +
        "the tracker unreachable stops that sweep",
      default: "",
    }],
  },
  {
    kind: "mark_duplicate",
    file: "mark_duplicate.yaml",
    id: "8b3681c8-1322-4637-9266-66a81dc5e9ed",
    description:
      "Mark a ticket a duplicate of a primary: relate it duplicate_of and " +
      "close it where the tracker does not. It moves no work item.",
    // Reads of both tickets, the relate, a read, the close, a read: 12
    // leaves room for display ids and a slow tracker.
    rounds: 12,
    inputs: [TRACKER, {
      name: "issue",
      description: "The duplicate ticket",
    }, {
      name: "primary",
      description: "The ticket it duplicates",
    }],
  },
  {
    kind: "claim",
    file: "claim.yaml",
    id: "77b36c9c-f784-47a9-ab6d-39ea84599f09",
    description:
      "Start from a ticket: report its work item, or reserve a key for a " +
      "new one and print the start command.",
    rounds: 3,
    inputs: [TRACKER, {
      name: "issue",
      description: "The ticket: its stable id, or its display identifier",
    }, {
      name: "factory",
      description:
        "The factory to start a new work item under; needed only when the " +
        "ticket has no work item, or its last one has finished",
      default: "",
    }, {
      name: "dryRun",
      description: "Report the ticket's work item, and write nothing",
      type: "boolean",
      default: false,
    }],
  },
  {
    kind: "create",
    file: "create.yaml",
    id: "e0443507-7a20-48b2-bfed-25d06a9bb172",
    description:
      "File a new ticket on the tracker and record it; a retry after the " +
      "tracker accepted it files another.",
    rounds: 3,
    inputs: [TRACKER, {
      name: "title",
      description: "The ticket's title",
    }, {
      name: "body",
      description: "The ticket's body, as markdown",
      default: "",
    }, {
      name: "type",
      description: "One of the tracker's types",
    }],
  },
  {
    kind: "fetch_issue",
    file: "fetch_issue.yaml",
    id: "8ef3524b-6bae-495d-97ad-91185f5a6ae2",
    description:
      "Read a ticket and record it, with the externalRefs to start a work " +
      "item from it.",
    rounds: 3,
    inputs: [TRACKER, {
      name: "issue",
      description: "The ticket: its stable id, or its display identifier",
    }],
  },
  {
    kind: "adopt",
    file: "adopt.yaml",
    id: "c37c0318-7b03-4b0d-a027-fc964f2b29c7",
    description:
      "The first step of a rebind, which @swamp/stagecraft/rebind runs: " +
      "point the new ticket's index record at the work item before the " +
      "work item names it, so no claim starts a second work item there.",
    rounds: 3,
    inputs: [TRACKER, {
      name: "workItem",
      description: "The work item's key",
    }, {
      name: "issue",
      description: "The ticket: its stable id, or its display identifier",
    }],
  },
  {
    kind: "conformance",
    file: "conformance.yaml",
    id: "4343d3d9-9017-4696-a90f-d1b06c31cbb7",
    description:
      "Check that a tracker meets the tracker contract: the checks " +
      "stagecraft's own trackers pass, made through its operate one call " +
      "at a time. It files and changes tickets, so point it at a tracker " +
      "kept for testing.",
    // The checks make 84 calls on a tracker with every capability.
    rounds: 100,
    reads: false,
    inputs: [TRACKER, {
      name: "statusNames",
      description:
        "Two status names the tracker has, comma-separated; a new ticket " +
        "starts in neither",
    }, {
      name: "createType",
      description: "A type create accepts",
    }, {
      name: "missing",
      description: "A well-formed stable id of no ticket",
    }, {
      name: "entryStatus",
      description:
        "For a tracker that keeps history: a status name entries may carry",
      default: "",
    }, {
      name: "entryTypes",
      description: "For a tracker that keeps history: two ticket types, " +
        "comma-separated; a new ticket is in neither",
      default: "",
    }, {
      name: "user",
      description: "For a tracker that assigns: a user it accepts",
      default: "",
    }],
  },
];

/** The workflow's name: what a person runs. */
export function workflowName(kind: Kind["kind"]): string {
  return `@swamp/stagecraft/${kind.replaceAll("_", "-")}`;
}

/** A kind's workflow name: its own, or the kind's. */
export function nameOf(k: Kind): string {
  return k.name ?? workflowName(k.kind);
}

/** The workflow for one kind, as data. */
export function workflow(k: Kind): Record<string, unknown> {
  const record = `data.latest(inputs.tracker, "round-${k.kind}-" + run.id)`;
  const roundInputs = (check: boolean): Record<string, unknown> => ({
    kind: k.kind,
    run: "${{ run.id }}",
    ...Object.fromEntries(
      k.inputs.filter((i) => i !== TRACKER).map((
        i,
      ) => [i.argument ?? i.name, `\${{ inputs.${i.name} }}`]),
    ),
    ...k.roundArguments,
    ...(check ? { check: true } : {}),
  });
  const after = (job: string) => [{ job, condition: { type: "completed" } }];
  // swamp runs a forEach's iterations in the order of their names, so the
  // workflow iterates the calls' zero-padded ids (which sort in list order)
  // and reads each call from the round record by its id.
  const call = (field: string) => `${record}.attributes.byId[self.op].${field}`;
  // A call only once the call before it succeeded.
  const guard = `\${{ ${call("prev")} != "" && ` +
    `(data.latest(${call("tracker")}, ${call("prev")}) == null || ` +
    `data.latest(${call("tracker")}, ${
      call("prev")
    }).attributes.ok != true) }}`;
  const calls = (list: "opIds" | "readIds") => ({
    name: "operate",
    forEach: { item: "op", in: `\${{ ${record}.attributes.${list} }}` },
    concurrency: 1,
    guard,
    task: {
      type: "model_method",
      modelIdOrName: `\${{ ${call("tracker")} }}`,
      methodName: "operate",
      inputs: {
        operation: `\${{ ${call("operation")} }}`,
        request: `\${{ ${call("request")} }}`,
        answer: `\${{ ${call("answer")} }}`,
        run: "${{ run.id }}",
      },
    },
  });
  const jobs: Record<string, unknown>[] = [];
  for (let n = 1; n <= k.rounds; n++) {
    const last = k.reads === false ? `write-${n - 1}` : `read-${n - 1}`;
    jobs.push({
      name: `round-${n}`,
      description: n === 1
        ? "Plan the first round"
        : "Record the last round's answers and plan the next",
      ...(n === 1 ? {} : { dependsOn: after(last) }),
      steps: [{
        name: "round",
        ...(n === 1 ? {} : { guard: `\${{ ${record}.attributes.done }}` }),
        task: {
          type: "model_method",
          modelIdOrName: "${{ inputs.tracker }}",
          methodName: "round",
          inputs: roundInputs(false),
        },
      }],
    });
    jobs.push({
      name: `write-${n}`,
      description: "Make the round's writes on the tracker, in order",
      dependsOn: after(`round-${n}`),
      steps: [calls("opIds")],
    });
    if (k.reads !== false) {
      jobs.push({
        name: `read-${n}`,
        description: "Read the ticket the round needs",
        dependsOn: after(`write-${n}`),
        steps: [calls("readIds")],
      });
    }
  }
  jobs.push({
    name: "check",
    description: "Fail the run if it stopped or did not finish",
    dependsOn: after(
      k.reads === false ? `write-${k.rounds}` : `read-${k.rounds}`,
    ),
    steps: [{
      name: "check",
      task: {
        type: "model_method",
        modelIdOrName: "${{ inputs.tracker }}",
        methodName: "round",
        inputs: roundInputs(true),
      },
    }],
  });
  return {
    id: k.id,
    name: nameOf(k),
    description: k.description,
    version: 1,
    inputs: {
      properties: Object.fromEntries(k.inputs.map((i) => [i.name, {
        type: i.type ?? "string",
        description: i.description,
        ...(i.default === undefined ? {} : { default: i.default }),
      }])),
      required: k.inputs.filter((i) => i.default === undefined).map((i) =>
        i.name
      ),
    },
    jobs,
  };
}

/** start-from-ticket (swamp-club #4987; DESIGN.md, "Start from a ticket"):
 * claim a ticket, then start the key the claim reserved, in one run. The
 * claim's own jobs are inlined, not nested as a workflow step: a nested run
 * has its own run id, and the start step reads the claim round's record,
 * named by the run's. The start step names the work item by type and key,
 * so swamp creates it and takes its lock as for any step; it passes the
 * factory, the ticket's title and its refs, which start checks against the
 * claim in the index. claim's rounds are told the run starts the key, so its
 * answer prints no start command. A ticket whose work item is at work
 * already skips the start. */
export const START_FROM_TICKET_FILE = "start_from_ticket.yaml";

const WORK_ITEM_TYPE = "@swamp/stagecraft/work-item";

export function startFromTicketWorkflow(): Record<string, unknown> {
  const claim = KINDS.find((k) => k.kind === "claim")!;
  const base = workflow({
    ...claim,
    id: "c10a7a27-b203-4fbf-ab30-c5f02dd12fb0",
    name: "@swamp/stagecraft/start-from-ticket",
    description:
      "Start from a ticket in one run: claim it, then start the work item " +
      "under the key the claim reserved, tied to the ticket. A ticket whose " +
      "work item is at work already is reported and nothing is started.",
    inputs: [TRACKER, {
      name: "issue",
      description: "The ticket: its stable id, or its display identifier",
    }, {
      name: "factory",
      description:
        "The factory to start the work item under, bound to this tracker",
    }],
    // claim's answer says this run starts the key, not to run a command.
    roundArguments: { startsNext: true },
  });
  const claimed =
    `data.latest(inputs.tracker, "round-claim-" + run.id).attributes.claim`;
  const jobs = base.jobs as Record<string, unknown>[];
  jobs.push({
    name: "start",
    description:
      "Start the claimed key's work item; skipped when the ticket's work " +
      "item is at work already",
    dependsOn: [{ job: "check", condition: { type: "succeeded" } }],
    steps: [{
      name: "start",
      guard: `\${{ ${claimed}.start != true }}`,
      task: {
        type: "model_method",
        modelType: WORK_ITEM_TYPE,
        modelName: `\${{ ${claimed}.key }}`,
        methodName: "start",
        inputs: {
          factory: `\${{ ${claimed}.factory }}`,
          title: `\${{ ${claimed}.title }}`,
          // The claimed ticket, given: start checks it against the claim
          // rather than finding it, so a failed index read cannot start the
          // work item without its ticket.
          externalRefs: `\${{ ${claimed}.externalRefs }}`,
        },
      },
    }],
  });
  return base;
}

/** The start-from-ticket workflow file's text. */
export function startFromTicketWorkflowText(): string {
  return HEADER + stringify(startFromTicketWorkflow(), { lineWidth: 0 });
}

/** The publish workflow (DESIGN.md, "The publisher"): list the work items
 * with events waiting on the tracker (just the one given, if any), publish
 * each in its own nested run, one failing not stopping the rest, then fail
 * naming any still waiting. */
export const PUBLISH_FILE = "publish.yaml";

export function publishWorkflow(): Record<string, unknown> {
  const pendingInputs = (check: boolean) => ({
    kind: "pending",
    run: "${{ run.id }}",
    workItem: "${{ inputs.workItem }}",
    ...(check ? { check: true } : {}),
  });
  return {
    id: "301c82d9-7df9-4fb2-bc57-3414ae9e2d15",
    name: workflowName("publish"),
    description:
      "Replay work items' journals to their tickets, for any tracker: " +
      "every work item with events waiting, or the one given. A " +
      "work-item write publishes its own; run this to catch up.",
    version: 1,
    inputs: {
      properties: {
        tracker: { type: "string", description: TRACKER.description },
        workItem: {
          type: "string",
          description:
            "The work item's key; leave it out to publish every work item " +
            "with events waiting on the tracker",
          default: "",
        },
      },
      required: ["tracker"],
    },
    jobs: [{
      name: "pending",
      description: "List the work items with events waiting, by key",
      steps: [{
        name: "pending",
        task: {
          type: "model_method",
          modelIdOrName: "${{ inputs.tracker }}",
          methodName: "round",
          inputs: pendingInputs(false),
        },
      }],
    }, {
      name: "publish",
      description:
        "Publish each work item in turn; one that fails does not stop the " +
        "rest, unless the tracker did not answer",
      dependsOn: [{ job: "pending", condition: { type: "succeeded" } }],
      steps: [{
        name: "publish-${{ self.key }}",
        forEach: {
          item: "key",
          in: '${{ data.latest(inputs.tracker, "round-pending-" + run.id)' +
            ".attributes.keys }}",
        },
        concurrency: 1,
        allowFailure: true,
        // Once a work item's publish finds the tracker unreachable, the rest
        // would each wait out the same timeout (swamp-club #4983): skip them.
        // They stay behind, and the check names them.
        guard: '${{ data.latest(inputs.tracker, "round-pending-" + run.id)' +
          '.attributes.stopped != "" }}',
        task: {
          type: "workflow",
          workflowIdOrName: "@swamp/stagecraft/publish-work-item",
          inputs: {
            tracker: "${{ inputs.tracker }}",
            workItem: "${{ self.key }}",
            sweep: "${{ run.id }}",
          },
        },
      }],
    }, {
      name: "check",
      description: "Fail the run, naming each work item still behind",
      dependsOn: [{ job: "publish", condition: { type: "completed" } }],
      steps: [{
        name: "check",
        task: {
          type: "model_method",
          modelIdOrName: "${{ inputs.tracker }}",
          methodName: "round",
          inputs: pendingInputs(true),
        },
      }],
    }],
  };
}

/** The publish workflow file's text. */
export function publishWorkflowText(): string {
  return HEADER + stringify(publishWorkflow(), { lineWidth: 0 });
}

/** The rebind workflow (DESIGN.md, "Rebinding"): adopt the new ticket,
 * rebind the work item, then publish the old ticket and the new one. Each
 * step is a workflow or method stagecraft ships, so it is not rounds. */
export const REBIND_FILE = "rebind.yaml";

export function rebindWorkflow(): Record<string, unknown> {
  const record =
    `data.latest(inputs.tracker, "rebind-" + inputs.workItem).attributes`;
  const text = (description: string, extra: Record<string, unknown> = {}) => ({
    type: "string",
    description,
    ...extra,
  });
  return {
    id: "6279e8d6-b3e3-4508-b57c-fab068fbc734",
    name: "@swamp/stagecraft/rebind",
    description:
      "Move a work item to the tracker its factory is bound to now: adopt " +
      "the ticket there, rebind the work item, then publish the old ticket " +
      "(a note naming where the work went) and the new one (a note naming " +
      "where it came from, and the work from here on).",
    version: 1,
    inputs: {
      properties: {
        tracker: text(
          "The tracker instance the work item moves to: the one its factory " +
            "is bound to now",
        ),
        workItem: text("The work item's key"),
        issue: text(
          "The ticket on that tracker: its stable id, or its display " +
            "identifier",
        ),
        reason: text("Why the work moves tracker"),
        expectedStage: text("The stage status reported"),
        expectedCycle: {
          type: "integer",
          description: "The cycle status reported",
        },
        expectedEra: text("The era status reported"),
        onBehalfOf: text(
          "Who the caller acts for; recorded beside the platform principal, " +
            "unverified",
          { default: "" },
        ),
      },
      required: [
        "tracker",
        "workItem",
        "issue",
        "reason",
        "expectedStage",
        "expectedCycle",
        "expectedEra",
      ],
    },
    jobs: [{
      name: "adopt",
      description: "Point the new ticket's index record at the work item",
      steps: [{
        name: "adopt",
        task: {
          type: "workflow",
          workflowIdOrName: workflowName("adopt"),
          inputs: {
            tracker: "${{ inputs.tracker }}",
            workItem: "${{ inputs.workItem }}",
            issue: "${{ inputs.issue }}",
          },
        },
      }],
    }, {
      name: "rebind",
      description: "Move the work item to the tracker and its ticket",
      dependsOn: [{ job: "adopt", condition: { type: "succeeded" } }],
      steps: [{
        name: "rebind",
        task: {
          type: "model_method",
          modelIdOrName: "${{ inputs.workItem }}",
          methodName: "rebind",
          inputs: {
            tracker: "${{ inputs.tracker }}",
            externalRefs: `\${{ ${record}.externalRefs }}`,
            reason: "${{ inputs.reason }}",
            expectedStage: "${{ inputs.expectedStage }}",
            expectedCycle: "${{ inputs.expectedCycle }}",
            expectedEra: "${{ inputs.expectedEra }}",
            onBehalfOf: "${{ inputs.onBehalfOf }}",
          },
        },
      }],
    }, {
      name: "publish-old",
      description:
        "Publish the old ticket: what it had not been sent, and a note " +
        "naming where the work went",
      dependsOn: [{ job: "rebind", condition: { type: "succeeded" } }],
      steps: [{
        name: "publish",
        task: {
          type: "workflow",
          workflowIdOrName: workflowName("publish"),
          inputs: {
            tracker: `\${{ ${record}.from }}`,
            workItem: "${{ inputs.workItem }}",
          },
        },
      }],
    }, {
      name: "publish-new",
      description:
        "Publish the new ticket: a note naming where the work came from, " +
        "and the work from the rebind on",
      // After the old ticket, whether or not it published: each ticket has
      // its own cursor, and a failed one fails the run.
      dependsOn: [{ job: "publish-old", condition: { type: "completed" } }],
      steps: [{
        name: "publish",
        task: {
          type: "workflow",
          workflowIdOrName: workflowName("publish"),
          inputs: {
            tracker: "${{ inputs.tracker }}",
            workItem: "${{ inputs.workItem }}",
          },
        },
      }],
    }],
  };
}

/** The rebind workflow file's text. */
export function rebindWorkflowText(): string {
  return HEADER + stringify(rebindWorkflow(), { lineWidth: 0 });
}

/** The repin workflow (swamp-club #5530): list the factory's work items on
 * an older definition, repin each that would not be refused, one at a time,
 * then list what is left. A refusal repin finds only on the run (a product
 * the new schemas refuse) does not stop the rest. */
export const REPIN_FILE = "repin.yaml";

export function repinWorkflow(): Record<string, unknown> {
  const record = `data.latest(inputs.factory, "stale-pins").attributes`;
  const list = (name: string, description: string) => ({
    name,
    description,
    steps: [{
      name: "stale-pins",
      task: {
        type: "model_method",
        modelIdOrName: "${{ inputs.factory }}",
        methodName: "stale_pins",
        inputs: {},
      },
    }],
  });
  return {
    id: "0b7f4a52-6c1e-4f43-9a3d-5530a1e2f9c4",
    name: "@swamp/stagecraft/repin",
    description:
      "Move every active work item of a factory that is pinned to an older " +
      "definition onto its current one, where each stands (repin), on a " +
      "person's word; dryRun=true shows what each would change and writes " +
      "nothing. Items repin refuses are listed, not moved, and do not stop " +
      "the rest.",
    version: 1,
    inputs: {
      properties: {
        factory: {
          type: "string",
          description: "The factory whose work items move",
        },
        onBehalfOf: {
          type: "string",
          description: "The person whose word moves them; recorded beside " +
            "the platform principal, unverified",
        },
        dryRun: {
          type: "string",
          enum: ["true", "false"],
          description: "true: show what each repin would change, and write " +
            "nothing to the work items",
          default: "false",
        },
      },
      required: ["factory", "onBehalfOf"],
    },
    jobs: [
      list(
        "list",
        "List the factory's work items on an older definition, and which " +
          "repin would refuse",
      ),
      {
        name: "repin",
        description:
          "Repin each work item that would not be refused, one at a time; " +
          "one that is refused does not stop the rest",
        dependsOn: [{ job: "list", condition: { type: "succeeded" } }],
        steps: [{
          name: "repin-${{ self.key }}",
          forEach: { item: "key", in: `\${{ ${record}.repinnable }}` },
          concurrency: 1,
          allowFailure: true,
          task: {
            type: "model_method",
            modelIdOrName: "${{ self.key }}",
            methodName: "repin",
            inputs: {
              dryRun: "${{ inputs.dryRun }}",
              expectedStage: `\${{ ${record}.byKey[self.key].stage }}`,
              expectedCycle: `\${{ ${record}.byKey[self.key].cycle }}`,
              expectedEra: `\${{ ${record}.byKey[self.key].era }}`,
              onBehalfOf: "${{ inputs.onBehalfOf }}",
            },
          },
        }],
      },
      {
        ...list(
          "remaining",
          "List the work items still on an older definition, each with why " +
            "repin refuses it",
        ),
        dependsOn: [{ job: "repin", condition: { type: "completed" } }],
      },
    ],
  };
}

/** The repin workflow file's text. */
export function repinWorkflowText(): string {
  return HEADER + stringify(repinWorkflow(), { lineWidth: 0 });
}

/** The snapshot workflow (DESIGN.md, "Included files"): run the factory's
 * snapshot method where the repository is. A step with no placement runs on
 * the serve, so a work item started on an enrolled worker can read the
 * texts of the files its factory includes; such a start also runs this
 * workflow through the serve itself (SWAMP_SERVE_URL). */
export const SNAPSHOT_FILE = "snapshot.yaml";

export function snapshotWorkflow(): Record<string, unknown> {
  return {
    id: "5d0c1f7e-3a2b-4c6d-9e8f-4937a1b2c3d4",
    name: "@swamp/stagecraft/snapshot",
    description:
      "Bring a factory's snapshot of its included files level with the " +
      "repository, writing only when they differ: what a work item started " +
      "on an enrolled worker reads. Run it with no placement, so on the " +
      "serve, before such a start, and pass the factory's latest snapshot " +
      "version to start as snapshotVersion.",
    version: 1,
    inputs: {
      properties: {
        factory: {
          type: "string",
          description: "The factory whose included files to snapshot",
        },
      },
      required: ["factory"],
    },
    jobs: [{
      name: "snapshot",
      description: "Read the included files and write the snapshot",
      steps: [{
        name: "snapshot",
        task: {
          type: "model_method",
          modelIdOrName: "${{ inputs.factory }}",
          methodName: "snapshot",
        },
      }],
    }],
  };
}

/** The snapshot workflow file's text. */
export function snapshotWorkflowText(): string {
  return HEADER + stringify(snapshotWorkflow(), { lineWidth: 0 });
}

/** The run-on-enter workflow (DESIGN.md, decision log, 2026-12-08): run a finished work
 * item's onEnter call at top level. A write runs the call itself where it
 * can; this is what runs a workflow call on a local v3 datastore, whose one
 * writer is the write, and on an enrolled worker with no serve to reach,
 * as an unplaced step after the write. */
export const RUN_ON_ENTER_FILE = "run_on_enter.yaml";

const CALL = '${{ data.latest(inputs.workItem, "on-enter-call").attributes';
// A step's guard skips it when true: these skip a step unless a call is due.
const SKIP_UNLESS = `${CALL}.due == false ||`;

export function runOnEnterWorkflow(): Record<string, unknown> {
  const record = (outcome: "succeeded" | "failed") => ({
    name: "record",
    task: {
      type: "model_method",
      modelIdOrName: "${{ inputs.workItem }}",
      methodName: "run_on_enter",
      inputs: {
        record: outcome,
        key: `${CALL}.key }}`,
        ...(outcome === "failed"
          ? { reason: "the call failed in run-on-enter run ${{ run.id }}" }
          : {}),
      },
    },
  });
  return {
    id: "8e2a6c41-5b7d-4f3e-a1c9-5095e0a7c1d2",
    name: "@swamp/stagecraft/run-on-enter",
    description:
      "Run a finished work item's onEnter call at top level and journal " +
      "how it went: for a workflow call on a local v3 datastore, and as an " +
      "unplaced step after writes placed on enrolled workers. With no call " +
      "due it runs nothing.",
    version: 1,
    inputs: {
      properties: {
        workItem: { type: "string", description: "The work item's key" },
      },
      required: ["workItem"],
    },
    jobs: [
      {
        name: "prepare",
        description: "Write the due call, if any",
        steps: [{
          name: "prepare",
          task: {
            type: "model_method",
            modelIdOrName: "${{ inputs.workItem }}",
            methodName: "run_on_enter",
            inputs: { prepare: "true" },
          },
        }],
      },
      {
        name: "call",
        description: "Run the call: a workflow or a behavior method",
        dependsOn: [{ job: "prepare", condition: { type: "succeeded" } }],
        steps: [
          {
            name: "workflow",
            guard: `${SKIP_UNLESS} ${CALL.slice(4)}.workflow == "" }}`,
            task: {
              type: "workflow",
              workflowIdOrName: `${CALL}.workflow }}`,
              inputs: `${CALL}.inputs }}`,
            },
          },
          {
            // A behavior call runs in this run's own process through
            // runModel, which a v3 datastore allows, so run_on_enter runs
            // and journals it itself.
            name: "behavior",
            guard: `${SKIP_UNLESS} ${CALL.slice(4)}.behavior == "" }}`,
            task: {
              type: "model_method",
              modelIdOrName: "${{ inputs.workItem }}",
              methodName: "run_on_enter",
            },
          },
        ],
      },
      // The two record jobs journal a workflow call only: a behavior call
      // went through run_on_enter, which journaled it itself.
      {
        name: "succeeded",
        description: "Journal that the call succeeded",
        dependsOn: [{ job: "call", condition: { type: "succeeded" } }],
        steps: [{
          ...record("succeeded"),
          guard: `${SKIP_UNLESS} ${CALL.slice(4)}.workflow == "" }}`,
        }],
      },
      {
        name: "failed",
        description: "Journal that the call failed",
        dependsOn: [{ job: "call", condition: { type: "failed" } }],
        steps: [{
          ...record("failed"),
          guard: `${SKIP_UNLESS} ${CALL.slice(4)}.workflow == "" }}`,
        }],
      },
    ],
  };
}

/** The run-on-enter workflow file's text. */
export function runOnEnterWorkflowText(): string {
  return HEADER + stringify(runOnEnterWorkflow(), { lineWidth: 0 });
}

/** The drive workflows (swamp-club #5402): wake one work item and take its
 * next step when the step is the driver's, by the work item's next record.
 * drive-call is its own workflow because swamp reads a step's methodName
 * when its workflow starts: nested, drive-call starts after drive has
 * dispatched, so a behavior stage's method is known by then. */
export const DRIVE_FILE = "drive.yaml";
export const DRIVE_CALL_FILE = "drive_call.yaml";

/** The driver's own next record, next-<driverId> (swamp-club #5746): every
 * step reads and writes only this one, so a next a person or another driver
 * runs between this run's steps cannot change what it acts on. */
const NEXT =
  'data.latest(inputs.workItem, "next-" + inputs.driverId).attributes';
/** Write the driver's own next record, when it changed. */
const nextStep = (guard?: string) =>
  workItemStep(
    "next",
    "next",
    { driverId: "${{ inputs.driverId }}" },
    guard,
  );
/** The expect triple, from the next record. */
const EXPECTED = {
  expectedStage: `\${{ ${NEXT}.expected.expectedStage }}`,
  expectedCycle: `\${{ ${NEXT}.expected.expectedCycle }}`,
  expectedEra: `\${{ ${NEXT}.expected.expectedEra }}`,
};
/** The stage's resultEvidence schema takes what drive-call records: when it
 * refuses, drive neither dispatches nor runs the call (swamp-club #5746). */
const RESULT_TAKEN = `${NEXT}.resultRefused == null`;
/** The next record says a call is this driver's to make now: dispatch on a
 * workflow or behavior stage, or finish the dispatch this driver left open
 * (one driver per driverId, so an open one of its own is dead). */
const OWN_OPEN = `${NEXT}.kind == "finish-dispatch" && ` +
  `${NEXT}.openDispatch != null && ` +
  `${NEXT}.openDispatch.driverId == inputs.driverId`;
const CALL_DUE = `${NEXT}.call != null && ` +
  `(${NEXT}.kind == "dispatch" || (${OWN_OPEN})) && ${RESULT_TAKEN}`;
/** The call the open dispatch recorded is this driver's to run. */
const RUN_DUE = `${NEXT}.call != null && ${OWN_OPEN} && ${RESULT_TAKEN}`;
/** A field of the record's call, or `orElse` with no call, so a step a
 * guard skips never fails on a missing call. */
const callField = (field: string, orElse: string) =>
  `\${{ ${NEXT}.call != null && ${NEXT}.call.${field} != null ? ` +
  `${NEXT}.call.${field} : ${orElse} }}`;
/** The open dispatch's id, or 0 with none. */
const OPEN_ID = `\${{ ${NEXT}.openDispatch != null ? ` +
  `${NEXT}.openDispatch.id : 0 }}`;

const workItemStep = (
  name: string,
  methodName: string,
  inputs?: Record<string, unknown>,
  guard?: string,
) => ({
  name,
  ...(guard !== undefined ? { guard: `\${{ ${guard} }}` } : {}),
  task: {
    type: "model_method",
    modelIdOrName: "${{ inputs.workItem }}",
    methodName,
    ...(inputs !== undefined ? { inputs } : {}),
  },
});

const DRIVE_INPUTS = {
  properties: {
    workItem: { type: "string", description: "The work item's key" },
    driverId: {
      type: "string",
      description: "Who drives: one id per trigger (a schedule, a webhook), " +
        "since a dispatch left open under this id is taken for dead",
    },
  },
  required: ["workItem", "driverId"],
};

export function driveWorkflow(): Record<string, unknown> {
  return {
    id: "5402d71e-0d1e-4c6b-9a8e-7f3b2c1d0e01",
    name: "@swamp/stagecraft/drive",
    description:
      "Wake one work item and take its next step when the step is the " +
      "driver's, by its next record: advance on the exit no person must " +
      "decide, dispatch and run a workflow or behavior stage's call (again, " +
      "superseding, when this driverId's own dispatch was left open), record " +
      "its result evidence, and run a finished stage's onEnter call. A " +
      "person's step, a hold, an agent's stage or another driver's open " +
      "dispatch writes nothing. Safe to repeat.",
    version: 1,
    inputs: DRIVE_INPUTS,
    jobs: [
      {
        name: "read",
        description: "Write the driver's own next record, when it changed",
        steps: [nextStep()],
      },
      {
        name: "wake",
        description: "Take the driver's step the next record names",
        dependsOn: [{ job: "read", condition: { type: "succeeded" } }],
        steps: [
          workItemStep(
            "advance",
            "advance",
            { transition: `\${{ ${NEXT}.transition }}`, ...EXPECTED },
            `${NEXT}.kind != "advance"`,
          ),
          workItemStep(
            "dispatch",
            "dispatch",
            {
              driverId: "${{ inputs.driverId }}",
              exclusive: "true",
              ...EXPECTED,
            },
            `!(${NEXT}.call != null && ${NEXT}.kind == "dispatch" && ` +
              `${RESULT_TAKEN})`,
          ),
          workItemStep(
            "supersede",
            "dispatch",
            {
              driverId: "${{ inputs.driverId }}",
              // Not exclusive: another driver's dispatch open beside it
              // would refuse it on every fire. Two drives of one driverId
              // cannot both supersede: the second names a closed dispatch.
              supersedes: OPEN_ID,
              ...EXPECTED,
            },
            `!(${RUN_DUE})`,
          ),
          {
            name: "on-enter",
            guard: `\${{ ${NEXT}.kind != "on-enter" }}`,
            task: {
              type: "workflow",
              workflowIdOrName: "@swamp/stagecraft/run-on-enter",
              inputs: { workItem: "${{ inputs.workItem }}" },
            },
          },
        ],
      },
      {
        name: "call",
        description: "Run the call, record its result evidence, and advance " +
          "on the exit it opens for the driver",
        dependsOn: [{ job: "wake", condition: { type: "succeeded" } }],
        steps: [{
          name: "call",
          guard: `\${{ !(${CALL_DUE}) }}`,
          // A failed call is recorded by drive-call and shows on its run;
          // this run fails only when its own writes do.
          allowFailure: true,
          task: {
            type: "workflow",
            workflowIdOrName: "@swamp/stagecraft/drive-call",
            inputs: {
              workItem: "${{ inputs.workItem }}",
              driverId: "${{ inputs.driverId }}",
            },
          },
        }],
      },
      {
        name: "settle",
        description: "Write the driver's next record again, so it says " +
          "where the work item stands once this run's writes are in; " +
          "nothing is written when it did not move",
        dependsOn: [
          { job: "wake", condition: { type: "always" } },
          { job: "call", condition: { type: "always" } },
        ],
        steps: [nextStep()],
      },
    ],
  };
}

export function driveCallWorkflow(): Record<string, unknown> {
  const record = (status: "succeeded" | "failed") => [
    workItemStep(
      "record",
      "record_evidence",
      {
        name: `\${{ ${NEXT}.resultEvidence }}`,
        // The run that ran the call: the call's own run for a behavior, the
        // nested workflow's parent for a workflow (swamp-club #5721).
        payload: { status, runId: "${{ run.id }}" },
        // No dispatchId: a product write takes one only with usage, and
        // closes the stage's one open dispatch, this one, by itself.
        ...EXPECTED,
      },
      `!(${RUN_DUE}) || ${NEXT}.resultEvidence == null`,
    ),
    {
      // Closes the dispatch when the record left it open (the stage owes
      // more than the result, or names no result evidence); refused, and
      // let be, when the record closed it. Never after a refused record:
      // the dispatch stays open, so the next wake supersedes it and the
      // interruption cap parks a record that keeps failing.
      ...workItemStep(
        "close",
        "record_outcome",
        {
          dispatchId: OPEN_ID,
          outcome: status,
        },
        `!(${RUN_DUE})`,
      ),
      dependsOn: [{
        step: "record",
        condition: {
          type: "or",
          conditions: [{ type: "succeeded" }, { type: "skipped" }],
        },
      }],
      allowFailure: true,
    },
  ];
  return {
    id: "5402d71e-0d1e-4c6b-9a8e-7f3b2c1d0e02",
    name: "@swamp/stagecraft/drive-call",
    description:
      "Run the call a work item's open dispatch recorded, when that dispatch " +
      "is this driverId's, record the stage's result evidence, close the " +
      "dispatch, and advance on the exit that opens for the driver. Run by " +
      "@swamp/stagecraft/drive after it dispatches.",
    version: 1,
    inputs: DRIVE_INPUTS,
    jobs: [
      {
        name: "read",
        description: "Write the driver's next record, which now names the " +
          "open dispatch and its recorded call",
        steps: [nextStep()],
      },
      {
        name: "call",
        description: "Run the call: a workflow or a behavior method",
        dependsOn: [{ job: "read", condition: { type: "succeeded" } }],
        steps: [
          {
            name: "workflow",
            guard: `\${{ !(${RUN_DUE}) || ${NEXT}.call.workflow == null }}`,
            task: {
              type: "workflow",
              workflowIdOrName: callField("workflow", '""'),
              inputs: callField("inputs", "{}"),
            },
          },
          {
            name: "behavior",
            guard: `\${{ !(${RUN_DUE}) || ${NEXT}.call.behavior == null }}`,
            task: {
              type: "model_method",
              modelIdOrName: callField("behavior", '""'),
              // Read when this workflow starts, from the driver's next record
              // drive wrote before it dispatched: the stage's method, which the
              // definition names literally.
              methodName: callField("method", '"none"'),
              inputs: callField("inputs", "{}"),
            },
          },
        ],
      },
      {
        name: "succeeded",
        description: "Record that the call succeeded",
        dependsOn: [{ job: "call", condition: { type: "succeeded" } }],
        steps: record("succeeded"),
      },
      {
        name: "failed",
        description: "Record that the call failed",
        dependsOn: [{ job: "call", condition: { type: "failed" } }],
        steps: record("failed"),
      },
      {
        name: "move",
        description: "Read the next step again and advance when it is the " +
          "driver's exit",
        dependsOn: [
          { job: "succeeded", condition: { type: "always" } },
          { job: "failed", condition: { type: "always" } },
        ],
        steps: [
          nextStep(`!(${RUN_DUE})`),
          {
            ...workItemStep(
              "advance",
              "advance",
              { transition: `\${{ ${NEXT}.transition }}`, ...EXPECTED },
              `${NEXT}.kind != "advance"`,
            ),
            dependsOn: [{ step: "next", condition: { type: "succeeded" } }],
          },
        ],
      },
    ],
  };
}

export function driveWorkflowText(): string {
  return HEADER + stringify(driveWorkflow(), { lineWidth: 0 });
}

export function driveCallWorkflowText(): string {
  return HEADER + stringify(driveCallWorkflow(), { lineWidth: 0 });
}

const HEADER =
  "# Written by scripts/build_workflows.ts: change it there, then\n" +
  "# run deno task build:workflows.\n";

/** The workflow file's text for one kind. */
export function workflowText(k: Kind): string {
  return HEADER + stringify(workflow(k), { lineWidth: 0 });
}

export const WORKFLOWS_DIR = new URL(
  "../extensions/workflows/",
  import.meta.url,
);

if (import.meta.main) {
  await Deno.mkdir(WORKFLOWS_DIR, { recursive: true });
  for (const k of KINDS) {
    await Deno.writeTextFile(new URL(k.file, WORKFLOWS_DIR), workflowText(k));
  }
  await Deno.writeTextFile(
    new URL(REBIND_FILE, WORKFLOWS_DIR),
    rebindWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(PUBLISH_FILE, WORKFLOWS_DIR),
    publishWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(SNAPSHOT_FILE, WORKFLOWS_DIR),
    snapshotWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(START_FROM_TICKET_FILE, WORKFLOWS_DIR),
    startFromTicketWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(RUN_ON_ENTER_FILE, WORKFLOWS_DIR),
    runOnEnterWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(REPIN_FILE, WORKFLOWS_DIR),
    repinWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(DRIVE_FILE, WORKFLOWS_DIR),
    driveWorkflowText(),
  );
  await Deno.writeTextFile(
    new URL(DRIVE_CALL_FILE, WORKFLOWS_DIR),
    driveCallWorkflowText(),
  );
}
