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
      'self.data["note-review-plan"].attributes.summary.approved',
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

const attested = 'self.data["note-attestation-commit"].attributes';

Deno.test("process@1: a gate on a complete, current attestation passes", () => {
  for (
    const complete of [
      `${attested}.summary.complete`,
      `${attested}.summary.complete == true`,
      `true == ${attested}.summary["complete"]`,
      `(${clean} && ${attested}.summary.complete)`,
      `(1 == 2 || 1 == 1) && ${attested}.summary.complete`,
      `"b" != "https://a" && "||" != "?" && ${attested}.summary.complete`,
    ]
  ) {
    assertProcessConformance(
      gate(`${attested}.current && ${complete}`),
      "demo",
    );
  }
  // One that is not complete may send the item to a person.
  assertProcessConformance(
    process({
      demo_unattested: {
        ...{ from: ["building"], to: "needs_attention" },
        requires: when(`!${attested}.summary.complete`),
      },
    }),
    "demo",
  );
});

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
  "takes an attestation of any version": [
    gate(`${attested}.summary.complete == true`),
    "does not demand its current",
  ],
  "takes an attestation because it is there": [
    gate(`${attested} != null && ${attested}.current`),
    "does not demand its summary.complete",
  ],
  "takes an attestation that is not complete": [
    gate(`${attested}.current && ${attested}.summary.complete == false`),
    "does not demand its summary.complete",
  ],
  "hides an || behind a quote in quotes": [
    gate(
      `'"' != "" || '"' == '"' && "" == "" && '"' != "" && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "hides an || behind a quote in single quotes": [
    gate(
      `"'" == "'" || '"' == '"' && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "hides an || behind an escaped quote": [
    gate(
      `"\\"" != "" || "\\"" != "" && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "hides an || behind three quotes": [
    gate(
      `"""a"c""" != "" || """a"c""" != "" && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "hides an || behind a comment": [
    gate(
      `"" == "" // "\n || true // "\n && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "writes a raw text beside an attestation": [
    gate(
      `r"a" == "a" && ${attested}.current && ${attested}.summary.complete`,
    ),
    "must write every text in plain double quotes",
  ],
  "turns a complete attestation round": [
    gate(`${attested}.current && false == ${attested}.summary.complete`),
    "does not demand its summary.complete",
  ],
  "turns it round outside its brackets": [
    gate(`${attested}.current && (${attested}.summary.complete) == false`),
    "does not demand its summary.complete",
  ],
  "chooses by a complete attestation": [
    gate(
      `${attested}.current && (${attested}.summary.complete ? false : true)`,
    ),
    "does not demand its summary.complete",
  ],
  "chooses by the whole condition": [
    gate(`${attested}.current && ${attested}.summary.complete ? false : true`),
    "does not demand its current",
  ],
  "has a way round the attestation": [
    gate(`(${attested}.current && ${attested}.summary.complete) || true`),
    "does not demand its current",
  ],
  "negates a complete attestation": [
    gate(`${attested}.current && !(${attested}.summary.complete == true)`),
    "does not demand its summary.complete",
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

const A = 'self.data["note-approval-plan"]';
const asked =
  `${A} != null && ${A}.attributes.current && "summary" in ${A}.attributes`;
const state = `${A}.attributes.summary.state`;
const askable =
  `${asked} && ${A}.attributes.summary.state in ["waiting", "approved"]`;
const approved = `${asked} && ${A}.attributes.summary.state == "approved" && ` +
  `!${A}.attributes.summary.unchecked`;

/** The good process with a state that waits for a person. */
function waits(
  changes: Record<string, Partial<ProcessTransition> | undefined> = {},
): Process {
  const states = [...good.lifecycle.states, "approving"];
  const but = states.filter((state) => state !== "approving");
  const waiting: Record<string, ProcessTransition> = {
    ...itemHousekeeping(states),
    advance: { from: but },
    demo_planned: {
      from: ["planning"],
      to: "approving",
      requires: when(`${clean} && ${askable}`),
    },
    demo_approve: {
      from: ["approving"],
      to: "building",
      requires: when(approved),
    },
    demo_reject: {
      from: ["approving"],
      to: "planning",
      requires: when(`${asked} && ${A}.attributes.summary.state == "rejected"`),
    },
    demo_replan: { from: ["approving"], to: "planning" },
  };
  const changed = Object.entries(changes).map(([method, change]) => [
    method,
    change && { ...waiting[method], ...change },
  ]);
  return process({ ...waiting, ...Object.fromEntries(changed) }, { states });
}

Deno.test("process@1: a state that waits for approval passes, also when a later gate asks again", () => {
  assertProcessConformance(waits(), "demo");
  assertProcessConformance(
    waits({
      demo_ship: { requires: when(approved) },
    }),
    "demo",
  );
  const unchecked = waits({
    demo_approve: {
      requires: when(`${asked} && ${state} == "approved"`),
    },
  });
  assertProcessConformance({ ...unchecked, uncheckedApprovals: true }, "demo");
});

/** A process that only a person drives: nothing in it starts by itself. */
const byHand = (
  one: Process,
  rest: Partial<Process["lifecycle"]> = {},
): Process => ({
  drivenBy: "person",
  workingStates: [],
  lifecycle: { ...one.lifecycle, timers: undefined, ...rest },
});

Deno.test("process@1: a process that only a person drives passes", () => {
  const states = ["new", "planning", "building", "done"];
  const plain = process({
    ...itemHousekeeping(states),
    demo_rework: { limit: undefined },
    demo_stalled: undefined,
    demo_resume: undefined,
  }, { states });
  assertProcessConformance(byHand(plain), "demo");
  // With needs_attention, and with an approval that no server checked.
  const unchecked = waits({
    demo_approve: { requires: when(`${asked} && ${state} == "approved"`) },
  });
  assertProcessConformance(
    { ...byHand(unchecked), uncheckedApprovals: true },
    "demo",
  );
});

const BY_HAND: Record<string, [Process, string]> = {
  "starts a stage": [
    byHand(good, signals("building")),
    "but triggers is not empty",
  ],
  "has a schedule": [
    byHand(good, { triggers: [{ on: { schedule: "0 * * * *" } }] }),
    "but triggers is not empty",
  ],
  "has a timer": [
    byHand(good, { timers: good.lifecycle.timers }),
    "but timers is not empty",
  ],
  "has a working state": [
    { ...byHand(good), workingStates: ["building"] },
    "but workingStates is not empty",
  ],
  "has a state that signals": [
    { ...byHand(good), nonWorkingStages: ["done"] },
    "but nonWorkingStages is not empty",
  ],
  "does not say so": [
    { ...byHand(good), drivenBy: undefined },
    'say drivenBy: "person"',
  ],
  // And what every process must keep to.
  "stops a ledger from writing": [
    byHand(process({ note: undefined })),
    'housekeeping: "note" is not declared',
  ],
  "has no way in": [byHand(process({ open: undefined })), "open: the process"],
  "takes findings as clean too soon": [
    byHand(gate(`${summary}.blocking == 0`)),
    'takes "note-findings-plan" as clean',
  ],
  "takes an approval that nobody checked": [
    byHand(waits({
      demo_approve: { requires: when(`${asked} && ${state} == "approved"`) },
    })),
    "without !summary.unchecked",
  ],
  "cannot resume": [
    byHand(process({ demo_resume: undefined })),
    "attention: no transition resumes",
  ],
};

for (const [name, [broken, message]] of Object.entries(BY_HAND)) {
  Deno.test(`process@1: a process that only a person drives and that ${name} fails`, () => {
    assertThrows(
      () => assertProcessConformance(broken, "demo"),
      Error,
      message,
    );
  });
}

const gated = (condition: string) =>
  waits({ demo_approve: { requires: when(condition) } });

/** The same with more states, in all of which the version can change. */
function longer(
  more: string[],
  changes: Record<string, Partial<ProcessTransition>>,
): Process {
  const states = [...good.lifecycle.states, "approving", ...more];
  const { lifecycle } = waits({
    ...itemHousekeeping(states),
    advance: { from: states.filter((state) => state !== "approving") },
    ...changes,
  });
  return { ...good, lifecycle: { ...lifecycle, states } };
}

Deno.test("process@1: an approval may be asked again later, in brackets, and beside an || of its own", () => {
  const later = {
    demo_built: { from: ["building"], to: "verifying" },
    demo_ship: { from: ["verifying"], requires: when(approved) },
  };
  assertProcessConformance(longer(["verifying"], later), "demo");
  // Also when the work goes back and forth behind the gate.
  assertProcessConformance(
    longer(["verifying", "fixing"], {
      ...later,
      demo_fix: { from: ["verifying"], to: "fixing" },
      demo_fixed: { from: ["fixing"], to: "verifying" },
    }),
    "demo",
  );
  for (
    const condition of [
      approved.replace(/!(\S+unchecked)/, "$1 == false"),
      approved.replace(/!(\S+unchecked)/, "!($1)"),
      `(${approved})`,
      `(${asked}) && (${approved.slice(asked.length + 4)})`,
      `${approved} && (args.a == 1 || args.b == 2)`,
      `${approved} && args.?a.orValue(1) == 1`,
      `${approved} && args.a in ["owner", "r", "", "https://example.com"]`,
    ]
  ) assertProcessConformance(gated(condition), "demo");
});

Deno.test("process@1: work may pause before and behind an approval", () => {
  assertProcessConformance(
    longer(["paused"], {
      demo_pause: { from: ["approving", "building"], to: "paused" },
      demo_unpause: { from: ["paused"], to: "planning" },
    }),
    "demo",
  );
  assertProcessConformance(
    longer(["clarifying"], {
      demo_clarify: { from: ["planning"], to: "clarifying" },
      demo_clear: { from: ["clarifying"], to: "planning" },
    }),
    "demo",
  );
});

Deno.test("process@1: a person may put an item back behind the approval, if it has it", () => {
  assertProcessConformance(
    waits({
      demo_again: {
        ...{ from: ["needs_attention"], to: "building" },
        requires: when(approved),
      },
    }),
    "demo",
  );
});

Deno.test("process@1: an item may be given up, or go around an approval, by a way that says so", () => {
  for (
    const [method, way] of [
      ["demo_cancel", { from: ["approving"], to: "done" }],
      ["demo_cancel", { from: "*", to: "done" }],
      ["demo_small", { from: ["planning"], to: "building" }],
    ] as const
  ) {
    const around = waits({ [method]: way });
    assertThrows(() => assertProcessConformance(around, "demo"), Error, method);
    assertProcessConformance({ ...around, withoutApproval: [method] }, "demo");
    assertThrows(
      () =>
        assertProcessConformance(
          { ...around, withoutApproval: ["demo_smal"] },
          "demo",
        ),
      Error,
      "is no transition",
    );
  }
});

/** Work is verified before it ships, and this can go around the approval. */
const verified = (changes: Record<string, Partial<ProcessTransition>>) =>
  longer(["verifying"], {
    demo_built: { from: ["building"], to: "verifying" },
    demo_ship: { from: ["verifying"] },
    ...changes,
  });

const form = "in a form that cannot be checked";
const plain = "reads an approval, so its condition must write every text";
for (
  const [name, broken, message] of [
    [
      "approves without current",
      gated(approved.replace(`${A}.attributes.current && `, "")),
      ".attributes.current, so an answer",
    ],
    [
      "approves without asking for a summary",
      gated(approved.replace(`"summary" in ${A}.attributes && `, "")),
      '"summary"in',
    ],
    [
      "takes unchecked approvals and does not say so",
      gated(`${asked} && ${state} == "approved"`),
      "without !summary.unchecked",
    ],
    [
      "takes everything that is not rejected",
      gated(`${asked} && ${state} != "rejected"`),
      form,
    ],
    [
      "writes the approval another way",
      gated(`${asked} && ${state} in ["approved"]`),
      form,
    ],
    [
      "writes the approval the other way round",
      gated(`${asked} && "approved" == ${state}`),
      form,
    ],
    [
      "reads the summary by its name",
      gated(`${asked} && ${A}.attributes["summary"].state == "approved"`),
      form,
    ],
    [
      "reads one approval alone",
      gated(
        `${asked} && ${A}.attributes.summary.approvals.owner.state == "approved"`,
      ),
      form,
    ],
    [
      "also opens while it waits",
      gated(`${approved} || ${state} == "waiting"`),
      "has an ||",
    ],
    [
      "also opens for something else",
      gated(`${approved} || args.force == true`),
      "has an ||",
    ],
    [
      "goes on as soon as somebody was asked",
      gated(asked),
      "must say once which state",
    ],
    [
      "goes on while people are still asked",
      gated(askable),
      "does not wait for it",
    ],
    [
      "takes an approved item on from everywhere",
      waits({ demo_approve: { from: "*" } }),
      'from "*"',
    ],
    [
      "chooses beside the approval",
      gated(`args.force == true ? true : args.a == 1 && ${approved}`),
      "or a ? beside",
    ],
    [
      "chooses after the approval",
      gated(`${approved} && args.a == 1 ? true : true`),
      "or a ? beside",
    ],
    [
      "can skip the approval",
      waits({ demo_skip: { from: ["approving"], to: "building" } }),
      '"demo_skip" enters "building" without the approval',
    ],
    [
      "can skip the approval from everywhere",
      waits({ demo_skip: { from: "*", to: "building" } }),
      '"demo_skip" enters "building" without the approval',
    ],
    [
      "never comes to the approval",
      waits({ demo_skip: { from: ["planning"], to: "building" } }),
      '"demo_skip" enters "building" without the approval',
    ],
    [
      "resumes behind the approval",
      waits({ demo_resume: { to: "building" } }),
      '"demo_resume" enters "building" without the approval',
    ],
    [
      "skips to a state further on that asks again",
      longer(["verifying", "shipping"], {
        demo_built: { from: ["building"], to: "verifying" },
        demo_verified: {
          from: ["verifying"],
          to: "shipping",
          requires: when(approved),
        },
        demo_ship: { from: ["shipping"] },
        demo_skip: { from: ["approving"], to: "verifying" },
      }),
      '"demo_skip" enters "verifying"',
    ],
    ...[
      ["approving"],
      ["planning"],
      ["needs_attention"],
      ["approving", "building"],
      ["planning", "building"],
      ["needs_attention", "building"],
      "*" as const,
    ].map((from) =>
      [
        `goes from ${from} to a state further on that asks nothing`,
        verified({
          demo_skip: { from, to: "verifying" },
          // Work that goes back does not make it right.
          demo_again: { from: ["verifying"], to: "planning" },
        }),
        '"demo_skip" enters "verifying" without the approval',
      ] as const
    ),
    [
      "has two ways around the approval, each hiding the other",
      verified({
        demo_skip: { from: ["approving"], to: "verifying" },
        demo_jump: { from: ["planning"], to: "verifying" },
      }),
      '"demo_skip" or "demo_jump" enters "verifying"',
    ],
    [
      "widens the way that comes after the approval",
      verified({
        demo_built: { from: ["approving", "building"], to: "verifying" },
      }),
      'an item can come to "done"',
    ],
    ...["approving", "planning", "needs_attention"].map((state) =>
      [
        `ships from ${state} too`,
        waits({ demo_ship: { from: ["building", state] } }),
        'an item can come to "done" by "demo_ship"',
      ] as const
    ),
    [
      "ends with its approval, and also without",
      waits({
        demo_approve: { from: ["approving"], to: "done" },
        demo_skip: { from: ["approving"], to: "done" },
      }),
      '"demo_skip" enters "done" without the approval',
    ],
    ...[
      ["approving"],
      ["approving", "building"],
    ].map((from) =>
      [
        `goes from ${from} around the approval by a side state that it names`,
        {
          withoutApproval: ["demo_park"],
          ...longer(["parked"], {
            demo_park: { from, to: "parked" },
            demo_unpark: { from: ["parked"], to: "building" },
          }),
        },
        '"demo_park" in withoutApproval goes to "parked"',
      ] as const
    ),
    [
      "hides an || between two kinds of quotes",
      gated(
        `${approved} && args.a == "a\"' || true || '\""`.replaceAll("\\", ""),
      ),
      plain,
    ],
    [
      "hides an || in a string with three quotes",
      gated(`${approved} && """a"b""" == "" || true`),
      plain,
    ],
    [
      "hides an || in a raw string with three quotes",
      gated(`${approved} && r"""a"b""" == "" || true`),
      plain,
    ],
    ...["r", "R", "b", "br", "rb"].map((prefix) =>
      [
        `has a string that starts with ${prefix}`,
        gated(`${approved} && args.a == ${prefix}"a"`),
        plain,
      ] as const
    ),
    [
      "hides an || behind a quote in a comment",
      gated(`${approved} // "\n || true`),
      plain,
    ],
    [
      "hides something behind a backslash",
      gated(`${approved} && args.a == "\\""`),
      plain,
    ],
    [
      "takes a detour around the approval",
      longer(["paused"], {
        demo_pause: { from: ["approving"], to: "paused" },
        demo_unpause: { from: ["paused"], to: "building" },
      }),
      '"demo_unpause" enters "building" without the approval',
    ],
    [
      "has a way back that never returns",
      {
        withoutApproval: ["demo_give_up"],
        ...longer(["paused"], {
          demo_replan: { to: "paused" },
          demo_give_up: { from: ["paused"], to: "done" },
        }),
      },
      "has no way back",
    ],
    [
      "asks again about what was rejected",
      waits({
        demo_planned: {
          requires: when(`${asked} && ${state} == "rejected"`),
        },
      }),
      '"demo_planned" enters "approving"',
    ],
    [
      "puts an item back to work behind the approval, and asks for none",
      waits({ demo_again: { from: ["needs_attention"], to: "building" } }),
      '"demo_again" enters "building" without the approval',
    ],
    [
      "waits for what nobody was asked for",
      waits({ demo_planned: { requires: when(clean) } }),
      '"demo_planned" enters "approving"',
    ],
    [
      "resumes into waiting unasked",
      waits({ demo_resume: { to: "approving" } }),
      '"demo_resume" enters "approving"',
    ],
    [
      "lets the version change while it waits",
      waits(itemHousekeeping([...states, "approving"])),
      '"advance" can run in "approving"',
    ],
    [
      "has no way back while nobody answers",
      waits({ demo_replan: undefined }),
      "has no way back",
    ],
    [
      "leaves advance out of another state",
      waits({ advance: { from: ["new", "planning", "done"] } }),
      'housekeeping: "advance" cannot run in',
    ],
  ] as const
) {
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
    nonWorkingStages: example.nonWorkingStages,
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
