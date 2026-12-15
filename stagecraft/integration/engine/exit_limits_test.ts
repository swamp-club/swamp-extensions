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
import { type SwampRepo, withRepo } from "../harness.ts";

// ---------------------------------------------------------------------------
// Exit limits (swamp-club #5093), on the real engine (repo format 2, as the
// harness makes every repo): two reviews in series each send work back to
// implement with a maxCycles of their own. Drive takes the loops by itself
// and stops for a person when an exit's limit closes; a cycle override naming
// the exit lets it go round once more; one review's send-backs never count
// against the other's.
// ---------------------------------------------------------------------------

function verdictGates(evidence: string) {
  const gate = (verdict: string) => [{
    type: "evidence-recorded",
    config: { name: evidence, requireField: { verdict } },
  }];
  return { ok: gate("ok"), changes: gate("changes") };
}

/** A review's evidence: its verdict on the change. */
function verdictEvidence(name: string) {
  return [{
    name,
    schema: {
      type: "object",
      required: ["verdict"],
      properties: { verdict: { enum: ["ok", "changes"] } },
    },
  }];
}

const CODE = verdictGates("code-verdict");
const TESTS = verdictGates("test-verdict");

const DEFINITION = {
  schemaVersion: 5,
  stages: [
    {
      id: "implement",
      initial: true,
      maxCycles: 7,
      transitions: [{ name: "submit", to: "code-review" }],
    },
    {
      // Entered once at the start and again after every send-back of
      // either review: six times here, past the default of five.
      id: "code-review",
      maxCycles: 7,
      evidence: verdictEvidence("code-verdict"),
      transitions: [
        { name: "accept", to: "test-review", gates: CODE.ok },
        {
          name: "rework",
          to: "implement",
          maxCycles: 2,
          description: "Code review found problems to fix.",
          gates: CODE.changes,
        },
      ],
    },
    {
      id: "test-review",
      evidence: verdictEvidence("test-verdict"),
      transitions: [
        { name: "accept", to: "release", gates: TESTS.ok },
        {
          name: "rework",
          to: "implement",
          maxCycles: 2,
          description: "Test review found tests to fix.",
          gates: TESTS.changes,
        },
      ],
    },
    { id: "release", terminal: true },
  ],
};

/** What next says while a review's verdict is owed: its interactive work
 * on the first visit, then a wait on a fresh verdict. */
const OWED = ["dispatch", "wait"];

/** Drive until it stops with a review's verdict owed. */
async function owed(repo: SwampRepo, key: string) {
  const kind = await driveUntilStopped(repo, key);
  const run = await repo.run(key);
  assert(
    OWED.includes(kind),
    `${kind} at ${run.stage}: ${
      JSON.stringify((await repo.data(key, "next-sweep")).text)
    }`,
  );
}

async function drive(repo: SwampRepo, key: string) {
  const out = await repo.swamp([
    "workflow",
    "run",
    "@swamp/stagecraft/drive",
    "--input",
    `workItem=${key}`,
    "--input",
    "driverId=sweep",
    "--json",
  ], { allowFailure: true });
  assertEquals(out.code, 0, out.output);
}

/** Wake drive until a wake writes nothing: the next step is a person's, or
 * the review's own work (its verdict) is owed. The next step's kind. */
async function driveUntilStopped(
  repo: SwampRepo,
  key: string,
): Promise<string> {
  for (let wakes = 1; wakes <= 8; wakes++) {
    const before = JSON.stringify(await repo.versions(key));
    await drive(repo, key);
    if (JSON.stringify(await repo.versions(key)) === before) {
      return (await repo.data(key, "next-sweep")).kind as string;
    }
  }
  const run = await repo.run(key);
  throw new Error(
    `drive never stopped: ${
      JSON.stringify(await repo.data(key, "next-sweep"))
    } ` +
      `at ${run.stage} ${JSON.stringify(run.entries)}`,
  );
}

/** A review asks for changes on each visit: record its verdict and let
 * drive act on it, until drive stops for a person. */
async function review(
  repo: SwampRepo,
  key: string,
  evidence: string,
): Promise<void> {
  for (let visit = 1; visit <= 6; visit++) {
    await verdict(repo, key, evidence, "changes");
    if (await driveUntilStopped(repo, key) === "person") return;
  }
  throw new Error(`${evidence}: drive never stopped for a person`);
}

async function verdict(
  repo: SwampRepo,
  key: string,
  name: string,
  value: string,
) {
  await repo.workItem(key, "record_evidence", {
    name,
    payload: JSON.stringify({ verdict: value }),
    ...await repo.expected(key),
  });
}

/** Times each stage's exit was taken, from the journal. */
async function taken(repo: SwampRepo, key: string): Promise<string[]> {
  return (await repo.run(key)).journal.flatMap((e) =>
    e.type === "advanced" && e.transition === "rework" ? [e.stage] : []
  );
}

Deno.test("exit limits: two reviews keep separate send-back limits, drive stops at a closed exit, and an override reopens it", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", DEFINITION);
    const validated = await repo.factoryMethod("team", "validate");
    assert(
      !validated.output.includes("default-cycle-bound"),
      validated.output,
    );

    const key = await repo.newKey("team");
    await repo.workItem(key, "start", { factory: "team" });
    await owed(repo, key);
    assertEquals((await repo.run(key)).stage, "code-review");

    // Code review asks for changes on each visit. Drive sends the work back
    // twice, then stops: code review's exit is closed, and only a person can
    // open it.
    await review(repo, key, "code-verdict");
    let run = await repo.run(key);
    assertEquals(run.stage, "code-review");
    assertEquals(await taken(repo, key), ["code-review", "code-review"]);
    const next = await repo.data(key, "next-sweep");
    assertEquals(next.person, [{
      kind: "cycle-override",
      name: "code-review",
      transition: "rework",
    }]);
    assertEquals(
      next.text,
      "a person decides: a cycle override for exit 'rework'",
    );
    const status = await repo.workItem(key, "status");
    assert(
      status.output.includes(
        "exit 'rework' has been taken 2 time(s) in this era, its limit is 2",
      ),
      status.output,
    );
    const refused = await repo.workItem(key, "advance", {
      transition: "rework",
      ...await repo.expected(key),
    }, { allowFailure: true });
    assert(refused.code !== 0);
    assert(
      refused.output.includes(
        "a person must grant a cycle override for exit 'rework'",
      ),
      refused.output,
    );
    // Woken again with nothing changed, drive writes nothing.
    const before = await repo.versions(key);
    await drive(repo, key);
    assertEquals(await repo.versions(key), before);

    // A person grants one more round for the exit.
    await repo.workItem(key, "grant_override", {
      kind: "cycle",
      transition: "rework",
      note: "one more round for the API rename",
      onBehalfOf: "sam",
      ...await repo.expected(key),
    });
    run = await repo.run(key);
    assertEquals(
      run.overrides.map((o) => [o.kind, o.stage, o.transition]),
      [["cycle", "code-review", "rework"]],
    );
    // Drive takes the exit once more; on the next visit code review asks for
    // changes again and its exit is closed again.
    await owed(repo, key);
    await review(repo, key, "code-verdict");
    assertEquals(await taken(repo, key), [
      "code-review",
      "code-review",
      "code-review",
    ]);
    assertEquals((await repo.run(key)).stage, "code-review");

    // Code review passes; test review sends work back twice on its own
    // limit, which code review's three send-backs never touched.
    await verdict(repo, key, "code-verdict", "ok");
    await owed(repo, key);
    assertEquals((await repo.run(key)).stage, "test-review");
    // Each test-review send-back passes code review again on the way.
    for (let round = 0; round < 2; round++) {
      await verdict(repo, key, "test-verdict", "changes");
      await owed(repo, key);
      assertEquals((await repo.run(key)).stage, "code-review");
      await verdict(repo, key, "code-verdict", "ok");
      await owed(repo, key);
      assertEquals((await repo.run(key)).stage, "test-review");
    }
    await verdict(repo, key, "test-verdict", "changes");
    assertEquals(await driveUntilStopped(repo, key), "person");
    run = await repo.run(key);
    assertEquals(run.stage, "test-review");
    assertEquals(await taken(repo, key), [
      "code-review",
      "code-review",
      "code-review",
      "test-review",
      "test-review",
    ]);
    assertEquals(run.entries.implement, 6);
    assertEquals((await repo.data(key, "next-sweep")).person, [{
      kind: "cycle-override",
      name: "test-review",
      transition: "rework",
    }]);
  });
});
