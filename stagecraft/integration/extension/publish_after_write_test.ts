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
import { parse as parseYaml, stringify as stringifyYaml } from "@std/yaml";
import {
  FAKE_TOKEN,
  ISSUE_UUID,
  linearFake,
} from "../../extensions/models/_lib/tracker/backends/linear_fake.ts";
import {
  ADMIN_KEY,
  LAB_ISSUE,
  swampClubFake,
} from "../../extensions/models/_lib/tracker/backends/swamp_club_fake.ts";
import {
  entriesDefinition,
  trackedDefinition,
} from "../../extensions/models/_lib/tracker/core/test_support.ts";
import { BUILTIN_TYPE } from "../../extensions/models/_lib/tracker/backends/builtin.ts";
import { LINEAR_TYPE } from "../../extensions/models/_lib/tracker/backends/linear.ts";
import { SWAMP_CLUB_TYPE } from "../../extensions/models/_lib/tracker/backends/swamp_club.ts";
import { type SwampRepo, withRepo } from "../harness.ts";

// ---------------------------------------------------------------------------
// A write publishes (swamp-club #4916; DESIGN.md, "The publisher"): on the
// real engine, each work-item write runs publish-work-item on the tracker the
// work item is bound to, so the ticket is current after every write with no
// publish step, and at every human gate. A failed publish keeps the write. A
// manual factory and a work item with no ticket publish nothing. publish
// with no workItem delivers every work item with events waiting.
// ---------------------------------------------------------------------------

/** A built-in tracker named board, with the statuses given. */
async function board(
  repo: SwampRepo,
  statuses = ["open", "triaged", "in_progress", "in_review", "shipped"],
): Promise<void> {
  const { stdout } = await repo.swamp([
    "behavior",
    "create",
    BUILTIN_TYPE,
    "board",
    "--json",
  ]);
  const path = (JSON.parse(stdout) as { path: string }).path;
  const definition = parseYaml(await Deno.readTextFile(path)) as Record<
    string,
    unknown
  >;
  definition.globalArguments = {
    prefix: "cue",
    statuses,
    types: ["bug", "feature", "security"],
  };
  await Deno.writeTextFile(path, stringifyYaml(definition));
}

/** Run a shipped workflow; a failed run throws unless allowed. */
function workflow(
  repo: SwampRepo,
  name: string,
  inputs: Record<string, string>,
  options: { allowFailure?: boolean } = {},
) {
  return repo.swamp([
    "workflow",
    "run",
    `@swamp/stagecraft/${name}`,
    ...Object.entries(inputs).flatMap(([k, v]) => ["--input", `${k}=${v}`]),
    "--json",
  ], options);
}

/** File and claim a built-in ticket; its id. */
async function ticket(repo: SwampRepo, factory: string): Promise<string> {
  const created = await workflow(repo, "create", {
    tracker: "board",
    title: "Board shortcuts",
    type: "bug",
  });
  const id = /cue-\d+/.exec(created.output)?.[0];
  assert(id !== undefined, created.output);
  await workflow(repo, "claim", { tracker: "board", issue: id, factory });
  return id;
}

/** The cursor's journal version on an instance, or 0 with none. */
async function delivered(
  repo: SwampRepo,
  instance: string,
  key: string,
): Promise<number> {
  const names = await repo.versions(instance);
  if (names[`cursor-${key}`] === undefined) return 0;
  return (await repo.data(instance, `cursor-${key}`)).journalVersion as number;
}

Deno.test("publish after write: a built-in ticket is current after every write and at the human gate, with no publish step", async () => {
  await withRepo(async (repo) => {
    await board(repo);
    await repo.factory("entries", entriesDefinition(), { tracker: "board" });
    const id = await ticket(repo, "entries");
    const level = async () =>
      assertEquals(
        await delivered(repo, "board", id),
        (await repo.run(id)).journal.length,
      );

    const started = await repo.workItem(id, "start", {
      factory: "entries",
      externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
    });
    assert(started.output.includes("published to tracker 'board'"));
    assert(!started.output.includes("behind by"), started.output);
    await level();

    await repo.workItem(id, "record_artifact", {
      name: "note",
      payload: JSON.stringify({ text: "a plan", type: "feature" }),
      ...await repo.expected(id),
    });
    await level();
    assertEquals((await repo.data("board", `issue-${id}`)).type, "feature");

    // review waits on a person: the ticket says so before anyone answers.
    const advanced = await repo.workItem(id, "advance", {
      transition: "submit",
      ...await repo.expected(id),
    });
    assert(advanced.output.includes("published to tracker 'board'"));
    await level();
    assertEquals(
      (await repo.data("board", `issue-${id}`)).status,
      { id: "in_review", name: "in_review" },
    );
    const status = await repo.workItem(id, "status");
    assert(!status.output.includes("tracker 'board'"), status.output);
  });
});

Deno.test("publish after write: on a v3 datastore, which one process writes at a time, the write publishes in its own process", async () => {
  const store = await Deno.makeTempDir({ prefix: "stagecraft-v3-" });
  try {
    await withRepo(async (repo) => {
      await repo.swamp([
        "datastore",
        "setup",
        "filesystem",
        "--path",
        store,
        "--format",
        "3",
        "--json",
      ]);
      await board(repo);
      await repo.factory("entries", entriesDefinition(), { tracker: "board" });
      const id = await ticket(repo, "entries");
      const started = await repo.workItem(id, "start", {
        factory: "entries",
        externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
      });
      assert(
        started.output.includes("published to tracker 'board'"),
        started.output,
      );
      // quiet: the tracker's own lines stay out of the write's output.
      assert(!started.output.includes("commented on"), started.output);
      const advanced = await repo.workItem(id, "advance", {
        transition: "submit",
        ...await repo.expected(id),
      });
      assert(
        advanced.output.includes("published to tracker 'board'"),
        advanced.output,
      );
      assertEquals(
        await delivered(repo, "board", id),
        (await repo.run(id)).journal.length,
      );
      assertEquals(
        (await repo.data("board", `issue-${id}`)).status,
        { id: "in_review", name: "in_review" },
      );
    });
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
});

Deno.test("publish after write: a manual factory leaves the ticket behind, and publish with the work item catches it up", async () => {
  await withRepo(async (repo) => {
    await board(repo);
    await repo.factory("tracked", trackedDefinition(), {
      tracker: "board",
      publish: "manual",
    });
    const id = await ticket(repo, "tracked");
    const started = await repo.workItem(id, "start", {
      factory: "tracked",
      externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
    });
    assert(!started.output.includes("published to"), started.output);
    assert(started.output.includes("tracker 'board' behind by"));
    assertEquals(await delivered(repo, "board", id), 0);

    await workflow(repo, "publish", { tracker: "board", workItem: id });
    assertEquals(
      await delivered(repo, "board", id),
      (await repo.run(id)).journal.length,
    );
  });
});

Deno.test("publish after write: a work item with no ticket runs no publish", async () => {
  await withRepo(async (repo) => {
    await board(repo);
    await repo.factory("tracked", trackedDefinition(), { tracker: "board" });
    const key = await repo.newKey("tracked");
    const started = await repo.workItem(key, "start", { factory: "tracked" });
    // No publish line (published / publish ... failed / not published),
    // and the start says why nothing will be (swamp-club #4987).
    assert(
      !/^(published|publish|not published) to tracker/m.test(started.output),
      started.output,
    );
    assert(
      started.output.includes(`warning: '${key}' has no ticket on tracker`),
      started.output,
    );
    await repo.workItem(key, "advance", {
      transition: "submit",
      ...await repo.expected(key),
    });
    // No run reached the tracker: it holds no round of any publish.
    const rounds = Object.keys(await repo.versions("board")).filter((n) =>
      n.startsWith("round-")
    );
    assertEquals(rounds, []);
  });
});

Deno.test("publish after write: a failed publish keeps the write, says what failed, and status shows it", async () => {
  await withRepo(async (repo) => {
    // The board has no in_review, so the move into review cannot land.
    await board(repo, ["open", "in_progress", "shipped"]);
    await repo.factory("tracked", trackedDefinition(), { tracker: "board" });
    const id = await ticket(repo, "tracked");
    await repo.workItem(id, "start", {
      factory: "tracked",
      externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
    });
    const advanced = await repo.workItem(id, "advance", {
      transition: "submit",
      ...await repo.expected(id),
    });
    assertEquals(advanced.code, 0);
    assert(
      advanced.output.includes("publish to tracker 'board' failed:"),
      advanced.output,
    );
    assert(
      advanced.output.includes("could not move the ticket to 'in_review'"),
      advanced.output,
    );
    // The write is recorded.
    assertEquals((await repo.run(id)).stage, "review");
    const status = await repo.workItem(id, "status");
    assert(
      status.output.includes("could not move the ticket to 'in_review'"),
      status.output,
    );
  });
});

Deno.test("publish after write: publish with no workItem delivers every work item with events waiting, and one failing does not stop the rest", async () => {
  await withRepo(async (repo) => {
    // No in_review on the board: a work item in review cannot be delivered.
    await board(repo, ["open", "in_progress", "shipped"]);
    await repo.factory("tracked", trackedDefinition(), {
      tracker: "board",
      publish: "manual",
    });
    const stuck = await ticket(repo, "tracked");
    const fine = await ticket(repo, "tracked");
    for (const id of [stuck, fine]) {
      await repo.workItem(id, "start", {
        factory: "tracked",
        externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
      });
    }
    await repo.workItem(stuck, "advance", {
      transition: "submit",
      ...await repo.expected(stuck),
    });

    const run = await workflow(repo, "publish", { tracker: "board" }, {
      allowFailure: true,
    });
    assert(run.code !== 0, run.output);
    assert(
      run.output.includes(`not delivered to tracker 'board': ${stuck}`),
      run.output,
    );
    assertEquals(
      await delivered(repo, "board", fine),
      (await repo.run(fine)).journal.length,
    );

    // Run again, the sweep tries only the one still waiting.
    const again = await workflow(repo, "publish", { tracker: "board" }, {
      allowFailure: true,
    });
    assert(
      again.output.includes(`not delivered to tracker 'board': ${stuck}.`),
      again.output,
    );
    assert(!again.output.includes(`publish-${fine}`), again.output);
  });
});

Deno.test("publish after write: publish with a workItem keeps its refusals", async () => {
  await withRepo(async (repo) => {
    await board(repo);
    await repo.factory("tracked", trackedDefinition(), { tracker: "board" });
    const key = await repo.newKey("tracked");
    await repo.workItem(key, "start", { factory: "tracked" });
    const run = await workflow(repo, "publish", {
      tracker: "board",
      workItem: key,
    }, { allowFailure: true });
    assert(run.code !== 0);
    assert(run.output.includes("has no externalRefs.builtin"), run.output);
  });
});

/** A Linear adapter named linear on the fake, its token from a vault. */
async function linear(repo: SwampRepo, url: string): Promise<void> {
  await repo.swamp(["vault", "create", "local_encryption", "secrets"]);
  await repo.swamp(["vault", "put", "secrets", "linear-token", FAKE_TOKEN]);
  const { stdout } = await repo.swamp([
    "behavior",
    "create",
    LINEAR_TYPE,
    "linear",
    "--json",
  ]);
  const path = (JSON.parse(stdout) as { path: string }).path;
  const definition = parseYaml(await Deno.readTextFile(path)) as Record<
    string,
    unknown
  >;
  definition.globalArguments = {
    apiToken: "${{ vault.get(secrets, linear-token) }}",
    apiUrl: url,
    statuses: {
      in_progress: "In Progress",
      in_review: "In Review",
      shipped: "Done",
    },
  };
  await Deno.writeTextFile(path, stringifyYaml(definition));
}

Deno.test("publish after write: Linear is current after each write, and a write while Linear fails is kept and caught up by the next", async () => {
  const fake = linearFake();
  try {
    await withRepo(async (repo) => {
      await linear(repo, fake.url);
      await repo.factory(
        "tracked",
        { ...trackedDefinition(), tracker: { kind: "linear" } },
        { tracker: "linear" },
      );
      const key = await repo.newKey("tracked");
      await repo.workItem(key, "start", {
        factory: "tracked",
        externalRefs: JSON.stringify({ linear: ISSUE_UUID }),
      });
      assertEquals(fake.comments.length, 1);

      // Linear answers every request with a 500 for a while.
      for (let n = 0; n < 40; n++) {
        fake.queue.push({ status: 500, body: "{}" });
      }
      const advanced = await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      assertEquals(advanced.code, 0);
      assert(
        advanced.output.includes("publish to tracker 'linear' failed:"),
        advanced.output,
      );
      assert(advanced.output.includes("tracker 'linear' behind by"));
      assertEquals((await repo.run(key)).stage, "review");

      fake.queue.length = 0;
      await repo.workItem(key, "approve", {
        gateId: "ship-approval",
        ...await repo.expected(key),
      });
      assertEquals(
        await delivered(repo, "linear", key),
        (await repo.run(key)).journal.length,
      );
      assertEquals(fake.issues[0].stateId, "state-review");
      assert(
        fake.comments.some((c) => c.body.includes("entered **review**")),
        fake.comments.map((c) => c.body).join("\n"),
      );
    });
  } finally {
    await fake.close();
  }
});

Deno.test("publish after write: a Lab issue is current after each write", async () => {
  const fake = swampClubFake();
  try {
    await withRepo(async (repo) => {
      await repo.swamp(["vault", "create", "local_encryption", "secrets"]);
      await repo.swamp(["vault", "put", "secrets", "lab-key", ADMIN_KEY]);
      const { stdout } = await repo.swamp([
        "behavior",
        "create",
        SWAMP_CLUB_TYPE,
        "lab",
        "--json",
      ]);
      const path = (JSON.parse(stdout) as { path: string }).path;
      const definition = parseYaml(await Deno.readTextFile(path)) as Record<
        string,
        unknown
      >;
      definition.globalArguments = {
        apiKey: "${{ vault.get(secrets, lab-key) }}",
        url: fake.url,
        // The Lab has no review status: review counts as in progress.
        statuses: {
          in_progress: "in_progress",
          in_review: "in_progress",
          shipped: "shipped",
        },
      };
      await Deno.writeTextFile(path, stringifyYaml(definition));
      await repo.factory(
        "tracked",
        { ...trackedDefinition(), tracker: { kind: "swamp-club" } },
        { tracker: "lab" },
      );
      const key = await repo.newKey("tracked");
      await repo.workItem(key, "start", {
        factory: "tracked",
        externalRefs: JSON.stringify({ "swamp-club": String(LAB_ISSUE) }),
      });
      await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      assertEquals(
        await delivered(repo, "lab", key),
        (await repo.run(key)).journal.length,
      );
      // Each event reached the issue as a comment, the review included.
      assert(
        fake.comments.some((c) => c.body.includes("entered **review**")),
        fake.comments.map((c) => c.body).join("\n"),
      );
      const status = await repo.workItem(key, "status");
      assert(!status.output.includes("tracker 'lab'"), status.output);
    });
  } finally {
    await fake.close();
  }
});

// --- bounded publishing (swamp-club #4983) ----------------------------------

/** A Linear issue of its own for each work item, on the fake. */
function issueFor(fake: ReturnType<typeof linearFake>, n: number): string {
  const id = crypto.randomUUID();
  fake.issues.push({
    id,
    identifier: `GW-${200 + n}`,
    title: `bounded ${n}`,
    stateId: "state-todo",
  });
  return id;
}

Deno.test("publish after write: a Linear that does not answer costs a write its 10 s request timeout, a slow one stops at 30 s, and the next write catches up", async () => {
  const fake = linearFake();
  try {
    await withRepo(async (repo) => {
      await linear(repo, fake.url);
      await repo.factory(
        "tracked",
        { ...trackedDefinition(), tracker: { kind: "linear" } },
        { tracker: "linear" },
      );
      const key = await repo.newKey("tracked");
      await repo.workItem(key, "start", {
        factory: "tracked",
        externalRefs: JSON.stringify({ linear: ISSUE_UUID }),
      });

      // Every request stalls after its headers.
      for (let n = 0; n < 40; n++) {
        fake.queue.push({ status: 200, body: "{", stall: true });
      }
      let started = Date.now();
      const stalled = await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      let took = Date.now() - started;
      assertEquals(stalled.code, 0);
      assert(
        stalled.output.includes("publish to tracker 'linear' failed:"),
        stalled.output,
      );
      assert(took < 25_000, `a stalled write took ${took} ms`);

      // Each request answers in 9 s: under the request timeout, and past the
      // publish's 30 s within a few requests.
      fake.queue.length = 0;
      fake.delayMs = 9_000;
      started = Date.now();
      const slow = await repo.workItem(key, "advance", {
        transition: "again",
        confirm: "true",
        ...await repo.expected(key),
      });
      took = Date.now() - started;
      assertEquals(slow.code, 0);
      assert(
        slow.output.includes(
          "publish to tracker 'linear' did not finish in 30s; the next " +
            "publish carries on from what it delivered",
        ),
        slow.output,
      );
      assert(took < 45_000, `a slow write took ${took} ms`);

      fake.delayMs = 0;
      const caughtUp = await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      assert(
        caughtUp.output.includes("published to tracker 'linear'"),
        caughtUp.output,
      );
      assertEquals(
        await delivered(repo, "linear", key),
        (await repo.run(key)).journal.length,
      );
    });
  } finally {
    await fake.close();
  }
});

Deno.test("publish sweep: a Linear that does not answer stops the sweep after one work item, naming the rest, and the next sweep delivers them all", async () => {
  const fake = linearFake();
  try {
    await withRepo(async (repo) => {
      await linear(repo, fake.url);
      await repo.factory(
        "tracked",
        { ...trackedDefinition(), tracker: { kind: "linear" } },
        { tracker: "linear", publish: "manual" },
      );
      const keys: string[] = [];
      for (let n = 0; n < 3; n++) {
        const key = await repo.newKey("tracked");
        keys.push(key);
        await repo.workItem(key, "start", {
          factory: "tracked",
          externalRefs: JSON.stringify({ linear: issueFor(fake, n) }),
        });
      }
      keys.sort();

      for (let n = 0; n < 40; n++) {
        fake.queue.push({ status: 200, body: "{", stall: true });
      }
      const asked = fake.requests.length;
      const started = Date.now();
      const stopped = await workflow(repo, "publish", { tracker: "linear" }, {
        allowFailure: true,
      });
      const took = Date.now() - started;
      assert(stopped.code !== 0, stopped.output);
      assert(
        stopped.output.includes(
          `so the sweep stopped after ${keys[0]}. Not delivered: ` +
            keys.join(", "),
        ),
        stopped.output,
      );
      // One request waited out its timeout; the rest were never asked.
      assertEquals(fake.requests.length - asked, 1);
      assert(took < 60_000, `the stopped sweep took ${took} ms`);
      // swamp's guard skipped the rest; the round's backstop would fail them
      // instead, which would mean the guard stopped working.
      for (const key of keys.slice(1)) {
        assert(
          new RegExp(
            `"name":\\s*"publish-${key}"[^}]*"status":\\s*"skipped"`,
          ).test(stopped.stdout),
          `publish-${key} was not skipped by the guard`,
        );
      }

      fake.queue.length = 0;
      const healthy = await workflow(repo, "publish", { tracker: "linear" });
      assertEquals(healthy.code, 0, healthy.output);
      for (const key of keys) {
        assertEquals(
          await delivered(repo, "linear", key),
          (await repo.run(key)).journal.length,
          key,
        );
      }
    });
  } finally {
    await fake.close();
  }
});

Deno.test("publish sweep: a ticket Linear cannot find fails that work item only, and the sweep goes on", async () => {
  const fake = linearFake();
  try {
    await withRepo(async (repo) => {
      await linear(repo, fake.url);
      await repo.factory(
        "tracked",
        { ...trackedDefinition(), tracker: { kind: "linear" } },
        { tracker: "linear", publish: "manual" },
      );
      const keys: string[] = [];
      for (let n = 0; n < 2; n++) {
        const key = await repo.newKey("tracked");
        keys.push(key);
        await repo.workItem(key, "start", {
          factory: "tracked",
          externalRefs: JSON.stringify({ linear: issueFor(fake, n) }),
        });
      }
      keys.sort();
      fake.queue.push({
        status: 200,
        body: JSON.stringify({
          data: null,
          errors: [{ message: "Entity not found: Issue" }],
        }),
      });
      const run = await workflow(repo, "publish", { tracker: "linear" }, {
        allowFailure: true,
      });
      assert(run.code !== 0, run.output);
      assert(
        run.output.includes(`not delivered to tracker 'linear': ${keys[0]}.`),
        run.output,
      );
      assertEquals(
        await delivered(repo, "linear", keys[1]),
        (await repo.run(keys[1])).journal.length,
      );
    });
  } finally {
    await fake.close();
  }
});
