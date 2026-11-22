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
import { join } from "@std/path";
import { stringify as stringifyYaml } from "@std/yaml";
import {
  readExample,
  swampEnv,
  type SwampRepo,
  withRepo,
  WORK_ITEM_TYPE,
} from "../harness.ts";
import { stop, swampServe, watchOutput, within } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// Start from a ticket on the real engine (swamp-club #4987): the shipped
// start-from-ticket workflow claims a built-in ticket and starts the key it
// reserved, tied to the ticket, in one run, locally and through a serve; a
// plain start of a claimed key takes the claim's ticket, also on an enrolled
// worker; a finished work item started without its ticket is given it and
// published.
// ---------------------------------------------------------------------------

const MINIMAL = new URL(
  "../../.claude/skills/stagecraft/references/examples/minimal.yaml",
  import.meta.url,
);
const START_FROM_TICKET = "@swamp/stagecraft/start-from-ticket";

/** File a built-in ticket on 'board'; its id. */
async function ticket(repo: SwampRepo, title: string): Promise<string> {
  const { output } = await repo.swamp([
    "behavior",
    "run",
    "board",
    "create",
    "--literal-inputs",
    "--input",
    `title:json=${JSON.stringify(title)}`,
    "--input",
    "body=b",
    "--input",
    "type=feature",
    "--json",
  ]);
  const id = output.match(/board-\d+/)?.[0];
  if (id === undefined) throw new Error(output);
  return id;
}

/** How far the board's cursor for a work item has delivered, or null. */
async function delivered(repo: SwampRepo, key: string) {
  const { stdout } = await repo.swamp([
    "data",
    "query",
    `modelName == "board" && name == "cursor-${key}"`,
    "--select",
    "content",
    "--json",
  ]);
  const rows = (JSON.parse(stdout) as {
    results: { journalVersion: number; issue: string }[];
  }).results;
  return rows.at(-1) ?? null;
}

function startFromTicket(
  repo: SwampRepo,
  issue: string,
  server?: string,
) {
  return repo.swamp(
    [
      "workflow",
      "run",
      START_FROM_TICKET,
      "--input",
      "tracker=board",
      "--input",
      `issue=${issue}`,
      "--input",
      "factory=team",
      ...(server === undefined ? [] : ["--server", server]),
      "--json",
    ],
    { allowFailure: true },
  );
}

async function finish(repo: SwampRepo, key: string) {
  await repo.workItem(key, "record_artifact", {
    name: "summary",
    "payload:json": JSON.stringify({ text: "done" }),
    ...await repo.expected(key),
  });
  await repo.workItem(key, "advance", {
    transition: "finish",
    ...await repo.expected(key),
  });
}

Deno.test("start from a ticket: one run claims and starts, a second run starts nothing, and the title is stored as written", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", (await readExample(MINIMAL)).definition);
    // A title anyone filing a ticket writes, holding an expression.
    const title = "Fix ${{ inputs.tracker }} @readme";
    const id = await ticket(repo, title);

    const first = await startFromTicket(repo, id);
    assertEquals(first.code, 0, first.output);
    const run = await repo.run(id);
    assertEquals(run.status, "active");
    assertEquals(run.externalRefs, { builtin: id, "builtin.display": id });
    assertEquals(run.title, title);
    // The start published to the ticket on its way.
    assertEquals((await delivered(repo, id))?.journalVersion, 1);

    // Again: the ticket's work item is at work, so the start is skipped.
    const again = await startFromTicket(repo, id);
    assertEquals(again.code, 0, again.output);
    assert(
      /"step":"start","job":"start","status":"skipped","reason":"guarded"/
        .test(again.output),
      again.output,
    );
    assertEquals((await repo.run(id)).journal.length, run.journal.length);
  });
});

Deno.test("start from a ticket: a plain start of a claimed key takes the claim's ticket; refs naming another are refused", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", (await readExample(MINIMAL)).definition);
    const id = await ticket(repo, "Plain start");
    await repo.swamp([
      "behavior",
      "run",
      "board",
      "claim",
      "--input",
      `issue=${id}`,
      "--input",
      "factory=team",
      "--json",
    ]);
    const refused = await repo.workItem(id, "start", {
      factory: "team",
      externalRefs: JSON.stringify({ builtin: "board-999" }),
    }, { allowFailure: true });
    assert(refused.code !== 0);
    assert(
      refused.output.includes(`is claimed by ticket ${id} (${id})`),
      refused.output,
    );

    const started = await repo.workItem(id, "start", { factory: "team" });
    assert(
      started.output.includes(`ticket ${id} from its claim on tracker 'board'`),
      started.output,
    );
    assertEquals((await repo.run(id)).externalRefs.builtin, id);
    assertEquals((await delivered(repo, id))?.journalVersion, 1);
  });
});

Deno.test("start from a ticket: a finished work item started without its ticket is given it, and the ticket catches up", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", (await readExample(MINIMAL)).definition);
    const key = await repo.newKey("team");
    const started = await repo.workItem(key, "start", { factory: "team" });
    assert(
      started.output.includes(`'${key}' has no ticket on tracker 'board'`),
      started.output,
    );
    await finish(repo, key);
    assertEquals(await delivered(repo, key), null);

    const id = await ticket(repo, "Done without its ticket");
    await repo.workItem(key, "retarget", {
      "externalRefs": JSON.stringify({ builtin: id, "builtin.display": id }),
      reason: "started without its ticket",
      ...await repo.expected(key),
    });
    const run = await repo.run(key);
    assertEquals(run.status, "terminal");
    const cursor = await delivered(repo, key);
    assertEquals(cursor?.issue, id);
    assertEquals(cursor?.journalVersion, run.journal.length);
    // The ticket's index names the work item now.
    assertEquals((await repo.data("board", `ticket-${id}`)).key, key);
  });
});

/** Enroll a worker labelled pool=<label>, from an empty directory. */
async function enroll(repo: SwampRepo, ws: string, label: string) {
  const { stdout } = await repo.swamp([
    "worker",
    "token",
    "create",
    `w-${label}`,
    "--duration",
    "1h",
    "--server",
    ws,
    "--json",
  ]);
  const token = (JSON.parse(stdout) as { token: string }).token;
  const host = await Deno.makeTempDir({ prefix: `stagecraft-sft-${label}-` });
  const child = new Deno.Command("swamp", {
    args: [
      "worker",
      "connect",
      ws,
      "--token",
      token,
      "--label",
      `pool=${label}`,
      "--cache-dir",
      join(host, "cache"),
    ],
    cwd: host,
    env: { ...swampEnv(Deno.env.toObject()), SWAMP_SERVE_URL: ws },
    clearEnv: true,
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  const out = watchOutput(child.stdout);
  const err = watchOutput(child.stderr);
  await within(
    60_000,
    `worker ${label} to enroll`,
    Promise.race([out.match(/Enrolled/), err.match(/Enrolled/)]),
  );
  return { child, host, outputs: [out, err] };
}

Deno.test("start from a ticket: through a serve, and a claimed key started on an enrolled worker takes its ticket", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", (await readExample(MINIMAL)).definition);
    // A team's own workflow placing the start on its workers.
    await Deno.mkdir(join(repo.dir, "workflows"), { recursive: true });
    await Deno.writeTextFile(
      join(repo.dir, "workflows", "workflow-start-on-worker.yaml"),
      stringifyYaml({
        id: crypto.randomUUID(),
        name: "start-on-worker",
        version: 1,
        description: "start a claimed key on a worker, with no refs",
        inputs: {
          properties: { key: { type: "string" } },
          required: ["key"],
        },
        jobs: [{
          name: "start",
          labels: { pool: "w" },
          steps: [{
            name: "start",
            task: {
              type: "model_method",
              modelType: WORK_ITEM_TYPE,
              modelName: "${{ inputs.key }}",
              methodName: "start",
              inputs: { factory: "team" },
            },
          }],
        }],
      }),
    );
    const serve = await swampServe(repo);
    const ws = serve.url.replace(/^http/, "ws");
    const worker = await enroll(repo, ws, "w");
    try {
      const id = await ticket(repo, "Through the serve");
      const served = await startFromTicket(repo, id, ws);
      assertEquals(served.code, 0, served.output);
      assertEquals((await repo.run(id)).externalRefs.builtin, id);

      const onWorker = await ticket(repo, "On a worker");
      await repo.swamp([
        "behavior",
        "run",
        "board",
        "claim",
        "--input",
        `issue=${onWorker}`,
        "--input",
        "factory=team",
        "--json",
      ]);
      const placed = await repo.swamp([
        "workflow",
        "run",
        "start-on-worker",
        "--input",
        `key=${onWorker}`,
        "--server",
        ws,
        "--json",
      ], { allowFailure: true });
      assertEquals(placed.code, 0, placed.output);
      assertEquals((await repo.run(onWorker)).externalRefs, {
        builtin: onWorker,
        "builtin.display": onWorker,
      });
    } finally {
      await stop(worker.child, worker.outputs);
      await Deno.remove(worker.host, { recursive: true }).catch(() => {});
      await stop(serve.child, serve.outputs);
    }
  });
});
