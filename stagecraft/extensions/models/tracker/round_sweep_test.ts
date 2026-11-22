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

// A publish sweep stops once a work item's publish finds the tracker
// unreachable (swamp-club #4983), driven as the publish and
// publish-work-item workflows drive it: the pending round, then each work
// item's rounds and operate calls with the sweep's run id. The Linear model on
// linear_fake gives each failure kind its real shape.

import { assert, assertEquals, assertRejects } from "@std/assert";
import { model } from "./linear.ts";
import {
  FAKE_TOKEN,
  ISSUE_UUID,
  type LinearFake,
  linearFake,
  type RawResponse,
} from "../_lib/tracker/backends/linear_fake.ts";
import {
  PendingRecordSchema,
  RoundRecordSchema,
} from "../_lib/tracker/core/round_method.ts";
import { type FakeSwamp, fakeSwamp } from "../_lib/engine/tracker_testing.ts";
import {
  TRACKED_ITEM,
  trackedItem,
} from "../_lib/tracker/core/test_support.ts";

const INSTANCE = "linear";
const SWEEP = "sweep-1";

type MethodName = keyof typeof model.methods;

async function call(
  swamp: FakeSwamp,
  name: MethodName,
  raw: Record<string, unknown>,
) {
  const method = model.methods[name];
  const execute = method.execute as (
    args: unknown,
    ctx: ReturnType<FakeSwamp["context"]>,
  ) => Promise<unknown>;
  return await execute(method.arguments.parse(raw), swamp.context(INSTANCE));
}

function latest(swamp: FakeSwamp, name: string): unknown {
  return swamp.resources.get(INSTANCE)?.get(name)?.at(-1);
}

/** The sweep's pending record, as the publish workflow's guard reads it. */
function sweepRecord(swamp: FakeSwamp) {
  return PendingRecordSchema.parse(latest(swamp, `round-pending-${SWEEP}`));
}

/** One work item's publish-work-item run, as the workflow makes it. */
async function publishRun(swamp: FakeSwamp, run: string) {
  const args = {
    kind: "publish",
    run,
    workItem: TRACKED_ITEM,
    sweep: SWEEP,
  };
  for (let n = 0; n < 12; n++) {
    await call(swamp, "round", args);
    const state = RoundRecordSchema.parse(
      latest(swamp, `round-publish-${run}`),
    );
    if (state.done || state.error !== undefined) return state;
    // A call only once the call before it succeeded, as the guard has it.
    for (const op of [...state.ops, ...state.reads]) {
      await call(swamp, "operate", {
        operation: op.operation,
        request: op.request,
        answer: op.answer,
        run,
      });
      const answer = latest(swamp, op.answer) as { ok: boolean };
      if (!answer.ok) break;
    }
  }
  throw new Error("the run did not finish in 12 rounds");
}

async function withSweep(
  fn: (swamp: FakeSwamp, fake: LinearFake) => Promise<void>,
) {
  const fake = linearFake();
  try {
    const swamp = fakeSwamp();
    swamp.globalArgs.set(INSTANCE, {
      apiToken: FAKE_TOKEN,
      apiUrl: fake.url,
      statuses: JSON.stringify({ in_progress: "In Progress" }),
    });
    await trackedItem(
      swamp,
      { linear: ISSUE_UUID },
      undefined,
      { tracker: INSTANCE, kind: "linear" },
    );
    await call(swamp, "round", {
      kind: "pending",
      run: SWEEP,
      workItem: TRACKED_ITEM,
    });
    assertEquals(sweepRecord(swamp).keys, [TRACKED_ITEM]);
    assertEquals(sweepRecord(swamp).stopped, "");
    await fn(swamp, fake);
  } finally {
    await fake.close();
  }
}

/** How each stopping kind names the tracker in the skip and the check. */
const CAUSE = {
  upstream: [`tracker '${INSTANCE}' did not answer`, "once it answers"],
  auth: [
    `tracker '${INSTANCE}' refused its credentials`,
    "once its credentials are fixed",
  ],
  rate_limited: [
    `tracker '${INSTANCE}' is rate limiting requests`,
    "once its rate limit resets",
  ],
} as const;

const failures: {
  kind: string;
  response: RawResponse;
  stops: boolean;
  by?: keyof typeof CAUSE;
}[] = [
  {
    kind: "upstream (5xx)",
    response: { status: 502, body: "{}" },
    stops: true,
    by: "upstream",
  },
  {
    kind: "upstream (no reply)",
    response: { status: 200, body: "{", reset: true },
    stops: true,
    by: "upstream",
  },
  {
    kind: "auth",
    response: { status: 401, body: "{}" },
    stops: true,
    by: "auth",
  },
  {
    kind: "rate_limited",
    response: { status: 429, body: "{}" },
    stops: true,
    by: "rate_limited",
  },
  {
    kind: "not_found",
    response: {
      status: 200,
      body: JSON.stringify({
        data: null,
        errors: [{ message: "Entity not found: Issue" }],
      }),
    },
    stops: false,
  },
  {
    kind: "invalid",
    response: {
      status: 200,
      body: JSON.stringify({
        data: null,
        errors: [{
          message: "Argument Validation Error",
          extensions: { code: "INVALID_INPUT" },
        }],
      }),
    },
    stops: false,
  },
];

for (const { kind, response, stops, by } of failures) {
  Deno.test(`publish sweep: a ${kind} failure ${stops ? "stops" : "does not stop"} the sweep`, async () => {
    await withSweep(async (swamp, fake) => {
      fake.queue.push(response);
      const state = await publishRun(swamp, "run-1");
      assert(state.error !== undefined, "the work item's publish stopped");
      const sweep = sweepRecord(swamp);
      if (stops) {
        assertEquals(sweep.stoppedAfter, TRACKED_ITEM);
        assert((sweep.stopped ?? "") !== "", JSON.stringify(sweep));
        assert(sweep.stopped?.includes(state.error ?? "?"), sweep.stopped);
        assertEquals(sweep.stoppedBy, by);
        // The skip and the check name the actual cause.
        const [cause, again] = CAUSE[by ?? "upstream"];
        const skipped = await publishRun(swamp, "run-2");
        assertEquals(
          skipped.error,
          `skipped: the sweep stopped after ${TRACKED_ITEM}, because ${cause}`,
        );
        const error = await assertRejects(
          () =>
            call(swamp, "round", {
              kind: "pending",
              run: SWEEP,
              workItem: TRACKED_ITEM,
              check: true,
            }),
          Error,
        );
        assert(
          error.message.startsWith(`${cause} (${sweep.stopped}), so the sweep`),
          error.message,
        );
        assert(
          error.message.includes(`Run publish again ${again};`),
          error.message,
        );
      } else {
        assertEquals(sweep.stopped, "");
        assertEquals(sweep.stoppedAfter, undefined);
        assertEquals(sweep.stoppedBy, undefined);
      }
    });
  });
}

Deno.test("publish sweep: once stopped, a work item's run asks the tracker nothing, and the check names the reason and what is behind", async () => {
  await withSweep(async (swamp, fake) => {
    fake.queue.push({ status: 503, body: "{}" });
    await publishRun(swamp, "run-1");
    const reason = sweepRecord(swamp).stopped ?? "";
    assert(reason.includes("HTTP 503"), reason);

    // The workflow's guard skips the rest; a run that starts anyway (the
    // backstop) plans no call.
    const asked = fake.requests.length;
    const skipped = await publishRun(swamp, "run-2");
    assertEquals(fake.requests.length, asked);
    assertEquals(skipped.ops, []);
    assertEquals(skipped.reads, []);
    assert(
      skipped.error?.startsWith(
        `skipped: the sweep stopped after ${TRACKED_ITEM}`,
      ),
      skipped.error,
    );
    // The first reason is kept.
    assertEquals(sweepRecord(swamp).stopped, reason);

    const error = await assertRejects(
      () =>
        call(swamp, "round", {
          kind: "pending",
          run: SWEEP,
          workItem: TRACKED_ITEM,
          check: true,
        }),
      Error,
    );
    assert(
      error.message.startsWith(
        `tracker '${INSTANCE}' did not answer (${reason}), so the sweep ` +
          `stopped after ${TRACKED_ITEM}. Not delivered: ${TRACKED_ITEM}.`,
      ),
      error.message,
    );
  });
});

Deno.test("publish sweep: a publish run outside a sweep, or a healthy one in it, leaves the sweep going", async () => {
  await withSweep(async (swamp, fake) => {
    // Outside a sweep: the failure is the run's alone.
    fake.queue.push({ status: 503, body: "{}" });
    for (let n = 0; n < 12; n++) {
      await call(swamp, "round", {
        kind: "publish",
        run: "alone",
        workItem: TRACKED_ITEM,
      });
      const state = RoundRecordSchema.parse(
        latest(swamp, "round-publish-alone"),
      );
      if (state.done || state.error !== undefined) break;
      for (const op of [...state.ops, ...state.reads]) {
        await call(swamp, "operate", {
          operation: op.operation,
          request: op.request,
          answer: op.answer,
          run: "alone",
        });
      }
    }
    assertEquals(sweepRecord(swamp).stopped, "");
    // A healthy run in the sweep delivers, and the check passes.
    const state = await publishRun(swamp, "run-1");
    assertEquals(state.done, true);
    assertEquals(sweepRecord(swamp).stopped, "");
    await call(swamp, "round", {
      kind: "pending",
      run: SWEEP,
      workItem: TRACKED_ITEM,
      check: true,
    });
  });
});
