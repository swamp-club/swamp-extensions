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

import { assertEquals, assertRejects, assertThrows } from "@std/assert";
import { z } from "zod";
import { FactoryError } from "../lib/errors.ts";
import {
  itemHousekeeping,
  ledgerHousekeeping,
  requireProcess,
} from "../lib/lifecycle.ts";
import {
  assertNextConformance,
  assertProcessConformance,
  type Process,
  type ProcessTransition,
} from "./process_conformance.ts";

const states = ["new", "planning", "building", "needs_attention", "done"];
const summary = 'self.data["note-findings-plan"].attributes.summary';
const clean = `${summary}.blocking == 0 && ${summary}.missingVerifiers == 0 ` +
  `&& ${summary}.errored == 0`;
const when = (condition: string) => ({ when: "${{ " + condition + " }}" });

const good: Process = {
  workingStates: ["planning", "building"],
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...itemHousekeeping(states),
      open: { from: ["new"], to: "planning" },
      demo_approve: {
        from: ["planning"],
        to: "building",
        requires: when(clean),
      },
      demo_rework: {
        from: ["building"],
        to: "planning",
        limit: {
          times: 3,
          then: "needs_attention",
          resetOn: ["needs_attention"],
        },
      },
      demo_ship: { from: ["building"], to: "done" },
      demo_stalled: {
        from: ["planning", "building"],
        to: "needs_attention",
        requires: when('!("state" in args) || args.state == lifecycle.state'),
      },
      demo_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: ["planning", "building"].map((state) => ({
      in: state,
      after: "2h",
      run: "demo_stalled",
    })),
  },
};

/** The good process with some transitions replaced, or removed by undefined. */
function process(
  changes: Record<string, Partial<ProcessTransition> | undefined>,
  rest: Partial<Process["lifecycle"]> = {},
): Process {
  const transitions: Record<string, ProcessTransition> = {
    ...good.lifecycle.transitions,
  };
  for (const [method, change] of Object.entries(changes)) {
    if (change === undefined) delete transitions[method];
    else {
      transitions[method] = {
        ...(transitions[method] ?? { from: [] }),
        ...change,
      };
    }
  }
  return { ...good, lifecycle: { ...good.lifecycle, ...rest, transitions } };
}

const gate = (condition: string) =>
  process({ demo_approve: { requires: when(condition) } });

Deno.test("process@1: a process that follows the rules passes", () => {
  assertProcessConformance(good, "demo");
});

Deno.test("process@1: only a gate that takes findings as clean needs all three, or a pass by name", () => {
  for (
    const condition of [
      `${summary}.blocking > 0`,
      `${summary}.verifiers.conformance == "pass"`,
      `${summary}.blocking == 0 && ${summary}.verifiers["tests"] == "pass"`,
      `${summary}.blocking == 0 && ${summary}.verifiers.tests == 'pass'`,
      `${summary}.blocking <= 0 && ${summary}.missingVerifiers < 1 && ${summary}.errored == 0`,
      'self.data["note-approval-plan"].attributes.summary.approved',
    ]
  ) assertProcessConformance(gate(condition), "demo");
});

const note = 'self.data["note-findings-plan"].attributes';
const fresh = `${note}.judgedAt != null && ` +
  `(lifecycle.since == null || ${note}.judgedAt > lifecycle.since)`;
const verifiedAt = `${note}.summary.verifiedAt`;
const freshCheck = `"conformance" in ${verifiedAt} && ` +
  `(lifecycle.since == null || ${verifiedAt}["conformance"] > lifecycle.since)`;
const signals = (...to: string[]) => ({
  triggers: to.map((state) => ({
    on: { transition: { to: state } },
    signal: { workflow: `demo-${state}`, key: "enter" },
  })),
});

Deno.test("process@1: a gate on fresh work and signals for its stages pass", () => {
  assertProcessConformance(gate(`${clean} && ${fresh}`), "demo");
  // Swamp takes either quote, also when a gate mixes them.
  const single = note.replaceAll('"', "'");
  for (const [guard, read] of [[single, note], [note, single]]) {
    const mixed = `${guard}.judgedAt != null && ` +
      `(lifecycle.since == null || ${read}.judgedAt > lifecycle.since)`;
    assertProcessConformance(gate(`${clean} && ${mixed}`), "demo");
  }
  assertProcessConformance(gate(`${clean} && ${freshCheck}`), "demo");
  const mirrored = process({}, signals("planning", "building", "done"));
  assertProcessConformance({ ...mirrored, nonWorkingStages: ["done"] }, "demo");
});

const decisions = 'self.data["note-decision-plan"].attributes.summary';
const decided = `${decisions}.outcomes["safe"]`;
const decisionNote = decisions.replace(".summary", "");
const named = `${decisionNote}.current && "safe" in ${decisions}.outcomes && ` +
  `${decided} == "yes"`;
const freshDecision = `"safe" in ${decisions}.decidedAt && ` +
  `(lifecycle.since == null || ${decisions}.decidedAt["safe"] > lifecycle.since)`;

Deno.test("process@1: a gate that names the decision it needs passes", () => {
  assertProcessConformance(
    gate(
      `self.data["note-decision-plan"] != null && ${named}`,
    ),
    "demo",
  );
  // How old it is may matter for something else than the item's state.
  assertProcessConformance(
    gate(
      `${named} && ${decisions}.decidedAt["safe"] > self.data["subject-plan"].attributes.at`,
    ),
    "demo",
  );
});

Deno.test("process@1: new and a watching state with its own timer are not working states", () => {
  const all = [...states, "watching"];
  const watched = process({
    ...itemHousekeeping(all),
    demo_ship: { to: "watching" },
    demo_watched: { from: ["watching"], to: "done" },
  }, {
    states: all,
    timers: [
      ...good.lifecycle.timers ?? [],
      { in: "watching", after: "14d", run: "demo_watched" },
    ],
  });
  assertProcessConformance(watched, "demo");
});

const BROKEN: Record<string, [Process, string]> = {
  "leaves out a housekeeping method": [
    process({ note: undefined }),
    'housekeeping: "note" is not declared',
  ],
  "takes housekeeping from every state but the final ones": [
    process({ note: { from: "*" } }),
    "leaves out the final states",
  ],
  "leaves a state out of housekeeping": [
    process({ note: { from: ["planning"] } }),
    "cannot run in",
  ],
  "moves the item on housekeeping": [
    process({ note: { to: "done" } }),
    "must not move",
  ],
  "limits housekeeping": [process({ note: { limit: 0 } }), "must not move"],
  "puts a condition on housekeeping": [
    process({ link: { requires: when("true") } }),
    "or have a condition",
  ],
  "has no open": [process({ open: undefined }), "open:"],
  "names a stage method without the prefix": [
    process({ ship: { from: ["building"] } }),
    'does not start with "demo_"',
  ],
  "reads a note that names no kind": [
    gate("self.data['note-findings'].attributes.x == 0"),
    'reads "note-findings"',
  ],
  "uses has() on an index": [
    gate(`has(self.data["note-findings-plan"].attributes) && ${clean}`),
    "uses has()",
  ],
  "judges freshness by createdAt": [
    gate(`${clean} && ${note}.createdAt > lifecycle.since`),
    "reads createdAt",
  ],
  "judges freshness by an indexed createdAt": [
    gate(`${clean} && ${note}["createdAt"] > lifecycle.since`),
    "reads createdAt",
  ],
  "compares a judgedAt that can be null": [
    gate(`lifecycle.since == null || ${note}.judgedAt > lifecycle.since`),
    "without judgedAt != null",
  ],
  "compares a judgedAt that can be null, in single quotes": [
    gate(
      `lifecycle.since == null || ${
        note.replaceAll('"', "'")
      }.judgedAt > lifecycle.since`,
    ),
    "without judgedAt != null",
  ],
  "compares a verifiedAt that may not be there": [
    gate(freshCheck.replace(/^.*?&& /, "")),
    'without "conformance" in verifiedAt',
  ],
  "guards another verifier's verifiedAt": [
    gate(freshCheck.replace('"conformance" in', '"security" in')),
    'without "conformance" in verifiedAt',
  ],
  "forgets an item that has not moved, with verifiedAt": [
    gate(freshCheck.replace("lifecycle.since == null || ", "")),
    "without lifecycle.since == null",
  ],
  "guards another note's judgedAt": [
    gate(
      `${fresh} && ${
        fresh.replaceAll("findings", "evidence").replace(/^.*?&& /, "")
      }`,
    ),
    "without judgedAt != null",
  ],
  "forgets an item that has not moved": [
    gate(`${note}.judgedAt != null && ${note}.judgedAt > lifecycle.since`),
    "without lifecycle.since == null",
  ],
  "asks what a decision is not": [
    gate(`${decided} != "no"`),
    "asks what a decision is not",
  ],
  "asks what a decision is not, the other way round": [
    gate(`"no" != ${decided.replaceAll('"', "'")}`),
    "asks what a decision is not",
  ],
  "negates a decision": [
    gate(`!(${decided} == "no")`),
    "asks what a decision is not",
  ],
  "negates a decision from the other side": [
    gate(`!("no" == ${decided})`),
    "asks what a decision is not",
  ],
  "asks for a decision since the item moved": [
    gate(`${named} && ${freshDecision}`),
    "compares a decision with lifecycle.since",
  ],
  "asks the same the other way round, by the note": [
    gate(
      `${named} && lifecycle.since <= ${
        decisionNote.replaceAll('"', "'")
      }.judgedAt`,
    ),
    "compares a decision with lifecycle.since",
  ],
  "takes a decision about any version": [
    gate(named.replace(/^.*?&& /, "")),
    "without its current",
  ],
  "takes a decision about an earlier version": [
    gate(`!${named}`),
    "without its current",
  ],
  "takes any version of a plan": [
    gate('size(self.data["note-plan-plan"].attributes.summary.missing) == 0'),
    "reads a plan in",
  ],
  "ignores missing verifiers": [
    gate(`${summary}.blocking == 0 && ${summary}.errored == 0`),
    "without checking missingVerifiers",
  ],
  "ignores errored verifiers": [
    gate(`${summary}.blocking == 0 && ${summary}.missingVerifiers == 0`),
    "without checking errored",
  ],
  "names a verifier without asking for its pass": [
    gate(`${summary}.blocking == 0 && ${summary}.verifiers["tests"] != "fail"`),
    "without checking missingVerifiers",
  ],
  "names a pass in another note": [
    gate(
      `${summary}.blocking == 0 && ${
        summary.replace("-plan", "-commit")
      }.verifiers["tests"] == "pass"`,
    ),
    'takes "note-findings-plan" as clean',
  ],
  "checks another note's verifiers": [
    gate(
      `${clean.replaceAll("-plan", "-commit")} && ${summary}.blocking == 0`,
    ),
    'takes "note-findings-plan" as clean',
  ],
  "has no stalled transition": [
    process({ demo_stalled: undefined }),
    'stalls: "demo_stalled" does not take',
  ],
  "cannot stall one of its working states": [
    process({ demo_stalled: { from: ["planning"] } }),
    'does not take "building"',
  ],
  "stalls whatever state the item is in": [
    process({ demo_stalled: { requires: undefined } }),
    "must refuse a stage the item has left",
  ],
  "has a working state without a timer": [
    process({}, { timers: good.lifecycle.timers?.slice(1) }),
    'stalls: "planning" has no timer',
  ],
  "has no working states": [
    { ...good, workingStates: [] },
    "workingStates is empty",
  ],
  "signals a stage it does not call working": [
    { ...process({}, signals("building")), workingStates: ["planning"] },
    'entering "building" signals a stage',
  ],
  "calls a state both working and not": [
    { ...good, nonWorkingStages: ["building"] },
    "or is a working one",
  ],
  "names a working state it does not have": [
    { ...good, workingStates: ["plannning"] },
    "is not a state",
  ],
  "names a final state as working": [
    { ...good, workingStates: ["done"] },
    "is final",
  ],
  "ends in needs_attention": [
    process({}, { final: ["done", "needs_attention"] }),
    "attention: needs_attention is final",
  ],
  "cannot resume": [
    process({ demo_resume: undefined }),
    "attention: no transition resumes",
  ],
  "keeps a spent limit after a person stepped in": [
    process({ demo_rework: { limit: { times: 3, then: "needs_attention" } } }),
    'attention: the limit on "demo_rework"',
  ],
};

for (const [name, [broken, message]] of Object.entries(BROKEN)) {
  Deno.test(`process@1: a process that ${name} fails`, () => {
    assertThrows(
      () => assertProcessConformance(broken, "demo"),
      Error,
      message,
    );
  });
}

Deno.test("process@1: the README's example passes", async () => {
  const readme = await Deno.readTextFile(
    new URL("../../README.md", import.meta.url),
  );
  const code = [...readme.matchAll(/```ts\n(.*?)```/gs)].map((m) => m[1])
    .find((block) => block.includes("workingStates"));
  const example = await import(
    `data:application/typescript,${encodeURIComponent(code ?? "")}`
  );
  assertProcessConformance({
    lifecycle: example.extension.lifecycle,
    workingStates: example.workingStates,
  }, "acme");
});

Deno.test("requireProcess: refuses an item no lifecycle applies to", () => {
  const definition = { name: "wi-1" };
  assertEquals(
    requireProcess({ definition, lifecycle: { state: "planning" } }),
    "planning",
  );
  const error = assertThrows(
    () => requireProcess({ definition }),
    FactoryError,
  );
  assertEquals(error.code, "process_missing");
});

Deno.test("ledgerHousekeeping: names each method from every state", () => {
  assertEquals(ledgerHousekeeping(["open", "closed"], ["record", "summary"]), {
    record: { from: ["open", "closed"] },
    summary: { from: ["open", "closed"] },
  });
});

Deno.test("next: answers for every state what the process declares", async () => {
  const stalledByState = good.lifecycle.transitions.demo_stalled;
  const lifecycle: Process["lifecycle"] = {
    ...good.lifecycle,
    transitions: {
      ...good.lifecycle.transitions,
      demo_stalled: {
        ...stalledByState,
        requires: when('!("since" in args) || args.since == lifecycle.since'),
      },
    },
    timers: [
      { in: "planning", after: "2h", run: "demo_stalled" },
      { in: "building", after: "1d", run: "demo_stalled" },
    ],
    triggers: [{
      on: { transition: { to: "planning" } },
      signal: { workflow: "demo-planning" },
    }],
  };
  type Answer = {
    action: string;
    method: string;
    workflow: string;
    since?: string;
    working?: unknown;
  };
  interface Context {
    lifecycle: { state: string };
    readModelData(): Promise<
      { version: number; attributes: { transitionedAt: string } }[]
    >;
    writeResource(spec: string, name: string, data: unknown): Promise<unknown>;
  }
  const next = (
    change: (answer: Answer, state: string, after: string) => Partial<Answer>,
    kind = "read",
  ) => ({
    kind,
    arguments: z.object({ after: z.string().default("") }),
    execute: async ({ after }: { after: string }, context: Context) => {
      const { state } = context.lifecycle;
      const [{ version, attributes }] = await context.readModelData();
      const waited = Date.now() - Date.parse(attributes.transitionedAt);
      const hours = { planning: 2, building: 24 }[state];
      const late = hours !== undefined && waited >= hours * 3_600_000;
      const starts = state === "planning" && !late;
      const answer = {
        action: state === "done"
          ? "ended"
          : !late && !starts
          ? "wait"
          : after === String(version)
          ? "stopped"
          : late
          ? "method"
          : "workflow",
        method: late ? "demo_stalled" : "",
        workflow: starts ? "demo-planning" : "",
      };
      return await context.writeResource("view", "view-next", {
        state,
        entry: String(version),
        since: attributes.transitionedAt,
        ...answer,
        ...change(answer, state, after),
      });
    },
  });
  await assertNextConformance({ lifecycle }, next(() => ({})));
  const working = [
    { state: "planning", stage: true, timers: [{ after: "2h" }] },
    { state: "building", stage: false, timers: [{ after: "1d" }] },
  ];
  await assertNextConformance({ lifecycle }, next(() => ({ working })));
  const [timer] = lifecycle.timers!;
  const scheduled = { on: { schedule: "0 6 * * *" }, run: "demo_next" };
  const refused: [string, Partial<Process["lifecycle"]>][] = [
    ["has moved", {
      transitions: { ...lifecycle.transitions, demo_stalled: stalledByState },
    }],
    ["must not end in _next", {
      transitions: {
        ...lifecycle.transitions,
        demo_fail_next: { from: ["planning"], to: "needs_attention" },
      },
    }],
    ["must not end in _next", { timers: [{ ...timer, run: "demo_next" }] }],
    ["must not end in _next", {
      triggers: [scheduled],
    }],
    ["is not like 30m", { timers: [{ ...timer, after: "1h30m" }] }],
  ];
  for (const [message, changed] of refused) {
    await assertRejects(
      () =>
        assertNextConformance(
          { lifecycle: { ...lifecycle, ...changed } },
          next(() => ({})),
        ),
      Error,
      message,
    );
  }
  for (
    const [message, method] of [
      ["of the kind read", next(() => ({}), "write")],
      [
        "what the triggers say",
        next((_, state) => state === "building" ? { action: "workflow" } : {}),
      ],
      ["since when", next(() => ({ since: "" }))],
      ['"working" is not', next(() => ({ working: working.slice(1) }))],
      [
        "start again",
        next(({ action }) =>
          action === "stopped" ? { action: "workflow" } : {}
        ),
      ],
      [
        "timer that is overdue",
        next(({ action }) => action === "method" ? { action: "wait" } : {}),
      ],
    ] as const
  ) {
    await assertRejects(
      () => assertNextConformance({ lifecycle }, method),
      Error,
      message,
    );
  }
});
