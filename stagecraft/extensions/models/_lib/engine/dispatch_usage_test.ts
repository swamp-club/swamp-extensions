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
  attachUsage,
  dispatchUsage,
  usageReportsFrom,
} from "./dispatch_usage.ts";
import type { Dispatch } from "./run_record.ts";

function dispatchOf(subagents: number): Dispatch {
  return {
    id: 4,
    era: "e1",
    stage: "review",
    cycle: 1,
    at: "2026-11-20T00:00:00.000Z",
    actor: { principal: "user:alice", source: "platform" },
    inputs: {},
    ...(subagents > 0
      ? {
        subagentPrompts: Array.from({ length: subagents }, () => ({
          resultPaths: {},
          prompt: "p",
        })),
      }
      : {}),
  };
}

function attached(d: Dispatch, reports: Parameters<typeof attachUsage>[1]) {
  const result = attachUsage(d, reports);
  assert(result.ok, result.ok ? "" : result.reason);
  return result.dispatch;
}

Deno.test("usageReportsFrom: an object, a list, or either as JSON", () => {
  assertEquals(usageReportsFrom({ totalTokens: 5 }), {
    ok: true,
    reports: [{ totalTokens: 5 }],
  });
  assertEquals(
    usageReportsFrom('[{"subagent":1,"totalTokens":5,"model":"m"}]'),
    { ok: true, reports: [{ subagent: 1, totalTokens: 5, model: "m" }] },
  );
  for (
    const [input, reason] of [
      ["[]", "usage is an empty list"],
      ['{"tokens":5}', "usage has unknown field(s) tokens"],
      ['[{"totalTokens":5},{"totalTokens":-1}]', "usage entry 2: totalTokens"],
      ['{"totalTokens":"5"}', "usage: totalTokens must be a whole number"],
      ["[1]", "usage must be an object"],
    ] as const
  ) {
    const read = usageReportsFrom(input);
    assert(!read.ok && read.reason.startsWith(reason), JSON.stringify(read));
  }
});

Deno.test("dispatchUsage: subagents summed, the longest duration, the split only when every one has it", () => {
  let d = attached(dispatchOf(3), [
    {
      subagent: 2,
      inputTokens: 10,
      outputTokens: 5,
      durationMs: 9,
      model: "a",
    },
  ]);
  let u = dispatchUsage(d);
  assertEquals(u?.coverage, "partial");
  assertEquals([u?.reported, u?.expected], [1, 3]);
  d = attached(d, [
    { subagent: 1, totalTokens: 100, toolUses: 3, durationMs: 40, model: "a" },
    { subagent: 3, totalTokens: 7, toolUses: 1, model: "b" },
  ]);
  u = dispatchUsage(d);
  assertEquals(d.subagentUsage?.map((s) => s.subagent), [1, 2, 3]);
  assertEquals(u?.coverage, "complete");
  assertEquals(u?.usage, {
    totalTokens: 122,
    toolUses: 4,
    durationMs: 40,
    attested: true,
  });
  assertEquals(u?.records.map((r) => r.model), ["a", "a", "b"]);
});

Deno.test("dispatchUsage: one subagent or none takes one record; none recorded is undefined", () => {
  assertEquals(dispatchUsage(dispatchOf(2)), undefined);
  const one = attached(dispatchOf(1), [{ totalTokens: 5 }]);
  assertEquals(one.subagentUsage?.[0].subagent, 1);
  assertEquals(dispatchUsage(one)?.coverage, "complete");
  const none = attached(dispatchOf(0), [{ totalTokens: 5 }]);
  assertEquals(none.usage, { totalTokens: 5, attested: true });
  for (
    const [d, reports, reason] of [
      [dispatchOf(0), [{ subagent: 1, totalTokens: 5 }], "names no subagent"],
      [
        dispatchOf(0),
        [{ totalTokens: 5 }, { totalTokens: 6 }],
        "takes one usage record",
      ],
      [dispatchOf(2), [{ inputTokens: 5, subagent: 1 }], "subagent 1: usage"],
      [none, [{ totalTokens: 1 }], "already has usage recorded"],
    ] as const
  ) {
    const result = attachUsage(d, [...reports]);
    assert(
      !result.ok && result.reason.includes(reason),
      JSON.stringify(result),
    );
  }
});

Deno.test("dispatchUsage: the cache pair is summed only when every subagent gave it (swamp-club #5526)", () => {
  const cached = (subagent: number, read: number, write: number) => ({
    subagent,
    inputTokens: 10,
    outputTokens: 5,
    cacheReadTokens: read,
    cacheWriteTokens: write,
  });
  const both = attached(dispatchOf(2), [cached(1, 100, 20), cached(2, 50, 0)]);
  assertEquals(dispatchUsage(both)?.usage, {
    totalTokens: 10 + 5 + 100 + 20 + 10 + 5 + 50,
    inputTokens: 20,
    outputTokens: 10,
    cacheReadTokens: 150,
    cacheWriteTokens: 20,
    attested: true,
  });
  const one = attached(dispatchOf(2), [
    cached(1, 100, 20),
    { subagent: 2, inputTokens: 10, outputTokens: 5 },
  ]);
  const u = dispatchUsage(one)?.usage;
  assertEquals([u?.cacheReadTokens, u?.cacheWriteTokens], [
    undefined,
    undefined,
  ]);
  assertEquals([u?.inputTokens, u?.totalTokens], [20, 150]);
  // A report reads the pair from a product write's usage JSON.
  const read = usageReportsFrom(
    '{"totalTokens":9,"cacheReadTokens":1,"cacheWriteTokens":2}',
  );
  assert(read.ok);
  assertEquals(read.reports[0], {
    totalTokens: 9,
    cacheReadTokens: 1,
    cacheWriteTokens: 2,
  });
  const half = attachUsage(dispatchOf(0), [{
    totalTokens: 9,
    cacheReadTokens: 1,
  }]);
  assert(!half.ok && half.reason.includes("go together"), JSON.stringify(half));
});
