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

import { assertEquals } from "jsr:@std/assert@1.0.19";
import {
  DRIVER_KINDS,
  nextOf,
  NextStepSchema,
  nextText,
  type NextView,
} from "./next_step.ts";

// The rule as data (swamp-club #5402): each branch gives its kind, and the
// next: line is the record rendered, so the two cannot disagree. The lines
// themselves are pinned by work_item_test and stage_test, which run the
// real status.

type Exit = NextView["exits"][number];

function exit(name: string, over: Partial<Exit> = {}): Exit {
  return {
    name,
    to: `${name}-stage`,
    manual: false,
    humanGates: [],
    ready: false,
    needs: [],
    escape: false,
    cycleLimited: false,
    approvals: [],
    onlyApprovals: false,
    ...over,
  };
}

function view(over: Partial<NextView> = {}): NextView {
  return {
    key: "team-1",
    status: "active",
    stage: "build",
    cycle: 1,
    expected: { expectedStage: "build", expectedCycle: 1, expectedEra: "e1" },
    hold: null,
    exits: [],
    dispatch: null,
    dispatchCap: { allowed: true },
    awaitingDispatchOverride: false,
    parkedOn: null,
    openDispatches: [],
    personRecords: [],
    onEnter: null,
    ...over,
  };
}

const CALL_STAGE = {
  mode: "workflow" as const,
  ready: true,
  problems: [],
  products: [{ kind: "evidence", name: "build-run" }],
  inputs: { ref: "abc" },
  workflow: "build-it",
};

const OWED = exit("built", {
  needs: [{ kind: "evidence", name: "build-run" }],
});

function check(v: NextView, extra?: Parameters<typeof nextOf>[1]) {
  const next = nextOf(v, extra);
  NextStepSchema.parse(next);
  assertEquals(nextText(next, v.openDispatches.length > 0), next.text);
  return next;
}

Deno.test("next: one ready exit no person must decide is the driver's advance", () => {
  const next = check(view({ exits: [exit("built", { ready: true })] }));
  assertEquals(next.kind, "advance");
  assertEquals(next.transition, "built");
  assertEquals(next.text, "advance --input transition=built");
  assertEquals(next.person, []);
});

Deno.test("next: owed work with nothing open is a dispatch, carrying a call stage's call", () => {
  const next = check(view({ exits: [OWED], dispatch: CALL_STAGE }), {
    resultEvidence: "build-run",
  });
  assertEquals(next.kind, "dispatch");
  assertEquals(next.mode, "workflow");
  assertEquals(next.call, {
    workflow: "build-it",
    behavior: null,
    method: null,
    inputs: { ref: "abc" },
  });
  assertEquals(next.resultEvidence, "build-run");
  assertEquals(next.text, "dispatch");
});

Deno.test("next: an agent's stage dispatches with no call", () => {
  const next = check(
    view({
      exits: [OWED],
      dispatch: { ...CALL_STAGE, mode: "interactive", workflow: undefined },
    }),
    { resultEvidence: "build-run" },
  );
  assertEquals(next.kind, "dispatch");
  assertEquals(next.call, null);
  assertEquals(next.resultEvidence, null);
});

Deno.test("next: an open dispatch is finished, with the call it recorded", () => {
  const next = check(
    view({
      exits: [OWED],
      dispatch: CALL_STAGE,
      openDispatches: [{
        id: 3,
        at: "2026-12-11T10:00:00Z",
        driverId: "sweep",
      }],
    }),
    {
      recorded: (id) =>
        id === 3
          ? {
            id: 3,
            inputs: { ref: "def" },
            behavior: { behaviorIdOrName: "ci", methodName: "run" },
          }
          : undefined,
    },
  );
  assertEquals(next.kind, "finish-dispatch");
  assertEquals(next.openDispatch, {
    id: 3,
    at: "2026-12-11T10:00:00Z",
    driverId: "sweep",
  });
  assertEquals(next.owed, [{ kind: "evidence", name: "build-run" }]);
  assertEquals(next.call, {
    workflow: null,
    behavior: "ci",
    method: "run",
    inputs: { ref: "def" },
  });
  assertEquals(
    next.text,
    "finish open dispatch 3 and record evidence build-run, or close it " +
      "with record_outcome if abandoned",
  );
});

Deno.test("next: a packet that cannot be built is fix-dispatch, naming why", () => {
  const next = check(
    view({
      exits: [OWED],
      dispatch: { ...CALL_STAGE, ready: false, problems: ["let 'ref' failed"] },
    }),
  );
  assertEquals(next.kind, "fix-dispatch");
  assertEquals(next.problems, ["let 'ref' failed"]);
});

Deno.test("next: an approval is a person's decision, never the driver's", () => {
  const next = check(view({
    exits: [exit("ship", {
      humanGates: ["ship-ok"],
      needs: [{ kind: "approval", name: "ship-ok" }],
      approvals: ["ship-ok"],
      onlyApprovals: true,
    })],
  }));
  assertEquals(next.kind, "person");
  assertEquals(next.person, [{ kind: "approval", name: "ship-ok" }]);
  assertEquals(next.text, "a person decides: approval ship-ok");
});

Deno.test("next: two exits of the driver's own are a person's choice", () => {
  const next = check(view({
    exits: [exit("a", { ready: true }), exit("b", { ready: true })],
  }));
  assertEquals(next.kind, "person");
  assertEquals(next.person.map((d) => d.name), ["a", "b"]);
});

Deno.test("next: the driver's step comes with the person's decisions beside it", () => {
  const next = check(view({
    exits: [
      exit("built", { ready: true }),
      exit("abandon", { ready: true, escape: true }),
    ],
  }));
  assertEquals(next.kind, "advance");
  assertEquals(next.person, [
    { kind: "exit", name: "abandon", manual: false, global: true },
  ]);
  assertEquals(
    next.text,
    "advance --input transition=built; or a person decides: exit abandon " +
      "(global)",
  );
});

Deno.test("next: at the dispatch cap the step is a person's override", () => {
  const next = check(view({
    exits: [OWED],
    dispatch: CALL_STAGE,
    dispatchCap: { allowed: false },
    awaitingDispatchOverride: true,
    parkedOn: "interruptions",
  }));
  assertEquals(next.kind, "person");
  assertEquals(next.person, [
    { kind: "dispatch-override", name: "interruptions" },
  ]);
});

Deno.test("next: a cycle limit names every stage at it once", () => {
  const next = check(view({
    exits: [
      exit("a", { cycleLimited: true, to: "build" }),
      exit("b", { cycleLimited: true, to: "test" }),
    ],
  }));
  assertEquals(next.kind, "person");
  assertEquals(
    next.text,
    "a person decides: a cycle override for 'build', 'test'",
  );
});

Deno.test("next: another stage's product is waited on", () => {
  const next = check(view({
    exits: [exit("go", { needs: [{ kind: "artifact", name: "plan" }] })],
  }));
  assertEquals(next.kind, "wait");
  assertEquals(next.waitsOn, [{ kind: "artifact", name: "plan" }]);
  assertEquals(next.text, "no exit is ready: it waits on artifact plan");
});

Deno.test("next: held, terminal and a due onEnter call", () => {
  const hold = { reason: "r", since: "2026-12-11T10:00:00Z", by: "sam" };
  assertEquals(
    check(view({ hold, exits: [exit("go", { ready: true })] })).kind,
    "held",
  );
  assertEquals(check(view({ status: "terminal" })).kind, "terminal");
  const onEnter = check(view({
    status: "terminal",
    onEnter: { key: "k", due: true, last: null },
  }));
  assertEquals(onEnter.kind, "on-enter");
  assertEquals(
    onEnter.text,
    "the work item is terminal, and its onEnter call has not succeeded; " +
      "run run_on_enter",
  );
});

Deno.test("next: the driver's kinds are exactly the steps a driver takes", () => {
  assertEquals([...DRIVER_KINDS], [
    "advance",
    "dispatch",
    "finish-dispatch",
    "fix-dispatch",
    "on-enter",
  ]);
});
