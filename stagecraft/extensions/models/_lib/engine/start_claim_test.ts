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

// A start on a key a ticket has claimed (swamp-club #4987).

import { assert, assertEquals, assertRejects } from "@std/assert";
import type { PublishRunner } from "./publish_after_write.ts";
import { fakeSwamp, parseExample } from "./fake_swamp.ts";
import { systemEnv } from "./run_ops.ts";
import { contextStore, loadRun } from "./run_store.ts";
import {
  type MethodContextLike,
  startWorkItem,
  TICKET_INDEX_SPEC,
  type WriteEnv,
} from "./work_item_ops.ts";
import { claimIn, startRefs } from "./start_claim.ts";

const MINIMAL = new URL(
  "../../../../.claude/skills/stagecraft/references/examples/minimal.yaml",
  import.meta.url,
);
const KEY = "cue-7";
const CLAIM = {
  tracker: "builtin",
  issue: "cue-7",
  display: "cue-7",
  key: KEY,
  factory: "small",
  claimedAt: "2026-11-21T00:00:00.000Z",
  previous: [],
};

/** A runner that records the publishes a write asks for. */
function stub() {
  const calls: Parameters<PublishRunner>[0][] = [];
  const runner: PublishRunner = (call) => {
    calls.push(call);
    return Promise.resolve({ outcome: "published" });
  };
  return { calls, env: { ...systemEnv, publish: runner } as WriteEnv };
}

/** A repo with factory 'small' bound to the built-in tracker 'board', and
 * the board's index holding `records` (name to record). */
async function repo(
  records: Record<string, Record<string, unknown>> = {},
) {
  const swamp = fakeSwamp();
  swamp.factory(
    "small",
    parseExample(await Deno.readTextFile(MINIMAL)).definition,
  );
  swamp.factory(
    "other",
    parseExample(await Deno.readTextFile(MINIMAL)).definition,
  );
  for (const [name, record] of Object.entries(records)) {
    await swamp.context("board").writeResource?.(
      TICKET_INDEX_SPEC,
      name,
      record,
    );
  }
  return swamp;
}

async function start(
  swamp: ReturnType<typeof fakeSwamp>,
  env: WriteEnv,
  args: { factory?: string; externalRefs?: Record<string, string> } = {},
) {
  const ctx = swamp.context(KEY) as MethodContextLike;
  await startWorkItem(ctx, { factory: "small", ...args }, env);
  return (await loadRun(contextStore(ctx)))!;
}

function lines(swamp: ReturnType<typeof fakeSwamp>): string[] {
  return String(swamp.logs.at(-1)?.props?.summary).split("\n");
}

Deno.test("start: a claimed key with no refs takes the claim's ticket, says so, and its first write publishes there", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const { calls, env } = stub();
  const run = await start(swamp, env);
  assertEquals(run.externalRefs, {
    builtin: "cue-7",
    "builtin.display": "cue-7",
  });
  assertEquals(
    lines(swamp)[0],
    `started '${KEY}' at stage 'work' (factory 'small'; tracker 'board'; ` +
      "ticket cue-7 from its claim on tracker 'board')",
  );
  assertEquals(calls.map((c) => c.instance), ["board"]);
});

Deno.test("start: other refs on a claimed key are kept beside the claim's ticket", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const run = await start(swamp, stub().env, {
    externalRefs: { "pr": "42" },
  });
  assertEquals(run.externalRefs, {
    pr: "42",
    builtin: "cue-7",
    "builtin.display": "cue-7",
  });
});

Deno.test("start: refs naming the claimed ticket start as given, with no note", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const run = await start(swamp, stub().env, {
    externalRefs: { builtin: "cue-7", "builtin.display": "CUE-7" },
  });
  assertEquals(run.externalRefs["builtin.display"], "CUE-7");
  assert(!lines(swamp)[0].includes("from its claim"), lines(swamp)[0]);
});

Deno.test("start: refs naming another ticket on a claimed key are refused, naming the claim, and nothing starts", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const error = await assertRejects(() =>
    start(swamp, stub().env, {
      externalRefs: { builtin: "cue-9", "builtin.display": "cue-9" },
    })
  );
  assert(
    String(error).includes(
      "work item 'cue-7' is claimed by ticket cue-7 (cue-7) on tracker " +
        "'board', but externalRefs names builtin 'cue-9'",
    ),
    String(error),
  );
  assertEquals(
    await loadRun(contextStore(swamp.context(KEY) as MethodContextLike)),
    null,
  );
});

Deno.test("start: a claimed key under another factory than the reservation's is refused, as claim words it", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const error = await assertRejects(() =>
    start(swamp, stub().env, { factory: "other" })
  );
  assert(
    String(error).includes(
      "under factory 'small', not 'other'; start it with 'small'",
    ),
    String(error),
  );
});

Deno.test("start: an unclaimed key with no ticket on the bound tracker starts, with a warning naming start-from-ticket", async () => {
  const swamp = await repo();
  const { calls, env } = stub();
  const run = await start(swamp, env);
  assertEquals(run.externalRefs, {});
  const warning = lines(swamp)[1];
  assert(
    warning.startsWith(
      "warning: 'cue-7' has no ticket on tracker 'board', so nothing will " +
        "be published there",
    ),
    warning,
  );
  assert(
    warning.includes("@swamp/stagecraft/start-from-ticket"),
    warning,
  );
  assertEquals(calls, []);
});

Deno.test("start: an unclaimed key with a ticket given starts with no warning", async () => {
  const swamp = await repo();
  await start(swamp, stub().env, { externalRefs: { builtin: "cue-3" } });
  assert(!lines(swamp).some((l) => l.startsWith("warning:")));
});

Deno.test("start: a claim another tracker instance holds is not this factory's, and a record naming another key is no claim", async () => {
  const swamp = await repo({
    "ticket-cue-8": { ...CLAIM, issue: "cue-8", key: "cue-8" },
  });
  await swamp.context("lab").writeResource?.(
    TICKET_INDEX_SPEC,
    "ticket-L1",
    { ...CLAIM, tracker: "swamp-club", issue: "L1" },
  );
  const run = await start(swamp, stub().env);
  assertEquals(run.externalRefs, {});
});

Deno.test("start: an index that cannot be read warns and starts with the refs given", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const ctx = swamp.context(KEY) as MethodContextLike & {
    readModelData: (name: string, spec?: string) => Promise<unknown[]>;
  };
  const read = ctx.readModelData.bind(ctx);
  ctx.readModelData = (name, spec) =>
    spec === TICKET_INDEX_SPEC
      ? Promise.reject(new Error("datastore offline"))
      : read(name, spec);
  await startWorkItem(ctx, { factory: "small" }, stub().env);
  const run = (await loadRun(contextStore(ctx)))!;
  assertEquals(run.externalRefs, {});
  assert(
    swamp.logs.some((l) =>
      String(l.props?.warning).includes(
        "could not read tracker 'board''s ticket index (datastore offline)",
      )
    ),
  );
});

Deno.test("claimIn: the latest version of each record, the instance's own records only", () => {
  const record = (
    name: string,
    version: number,
    key: string,
    modelId?: string,
  ) => ({
    name,
    version,
    ...(modelId === undefined ? {} : { modelId }),
    data: { ...CLAIM, key },
  });
  // The ticket's record moved on to another key since: no claim on cue-7.
  assertEquals(
    claimIn("board", KEY, [
      record("ticket-cue-7", 1, KEY),
      record("ticket-cue-7", 2, "cue-7-2"),
    ]),
    null,
  );
  // A record an earlier definition under this name wrote is not this one's.
  assertEquals(
    claimIn("board", KEY, [record("ticket-cue-7", 1, KEY, "old")], "new"),
    null,
  );
  assertEquals(
    claimIn("board", KEY, [record("ticket-cue-7", 1, KEY, "new")], "new")
      ?.issue,
    "cue-7",
  );
  // A record that does not read as an index record is skipped.
  assertEquals(
    claimIn("board", KEY, [{
      name: "ticket-x",
      version: 1,
      data: { key: KEY },
    }]),
    null,
  );
});

Deno.test("startRefs: an empty ref under the bound kind names no ticket", () => {
  const claim = { instance: "board", ...CLAIM };
  assertEquals(
    startRefs(KEY, "small", { builtin: "" }, {
      instance: "board",
      kind: "builtin",
    }, claim).refs.builtin,
    "cue-7",
  );
  assert(
    startRefs(KEY, "small", { builtin: "" }, {
      instance: "board",
      kind: "builtin",
    }, null).warning !== undefined,
  );
});

Deno.test("start: a blank title is no title, so the key shows where one would", async () => {
  const swamp = await repo({ "ticket-cue-7": CLAIM });
  const ctx = swamp.context(KEY) as MethodContextLike;
  await startWorkItem(ctx, { factory: "small", title: "  " }, stub().env);
  const run = (await loadRun(contextStore(ctx)))!;
  assertEquals(run.title, undefined);
});

Deno.test("start: two tickets claiming one key refuse the start, naming both", async () => {
  const swamp = await repo({
    "ticket-cue-7": CLAIM,
    "ticket-cue-9": { ...CLAIM, issue: "cue-9", display: "cue-9" },
  });
  const error = await assertRejects(() => start(swamp, stub().env));
  assert(
    String(error).includes(
      "tracker 'board''s ticket index has 2 tickets claiming 'cue-7' " +
        "(cue-7, cue-9); nothing was started",
    ),
    String(error),
  );
});
