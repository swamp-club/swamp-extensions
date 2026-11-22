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
import { fromFileUrl, join } from "@std/path";
import { trackedDefinition } from "../../extensions/models/_lib/tracker/core/test_support.ts";
import { PUBLISHER_TYPE } from "../../extensions/models/_lib/engine/tracker_binding.ts";
import {
  swampEnv,
  type SwampRepo,
  withRepo,
  WORK_ITEM_TYPE,
} from "../harness.ts";
import { stop, swampServe, watchOutput, within } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// A write publishes to a tracker written as a separate extension (swamp-club
// #4996): on the real engine, with the notes tracker (examples/notes-tracker)
// in the repository's own extensions, behind a publisher. On a v3 datastore
// with no serve, the write's process holds the one writer lease, so the
// publisher's publish runs in it, calling the tracker's operate through
// runModel; on v2, and on a worker, the child publish-work-item run does as
// before. Bounded as the trackers stagecraft ships are (#4983).
// ---------------------------------------------------------------------------

const NOTES_SOURCE = fromFileUrl(
  new URL(
    "../../examples/notes-tracker/extensions/models/notes_tracker.ts",
    import.meta.url,
  ),
);

/** The notes tracker in the repository's own extensions, a user's own
 * tracker; with `stallUrl`, each operate first fetches it, so a server that
 * never answers stalls the tracker. */
async function notesInRepo(repo: SwampRepo, stallUrl?: string) {
  let source = await Deno.readTextFile(NOTES_SOURCE);
  if (stallUrl !== undefined) {
    const at = "        ctx: Context,\n      ) => {\n";
    const operate = source.indexOf("    operate: {");
    const body = source.indexOf(at, operate);
    assert(operate !== -1 && body !== -1, "operate's body in notes_tracker.ts");
    source = source.slice(0, body + at.length) +
      `        await (await fetch(${
        JSON.stringify(stallUrl)
      })).body?.cancel();\n` +
      source.slice(body + at.length);
  }
  await Deno.mkdir(join(repo.dir, "extensions", "models"), { recursive: true });
  await Deno.writeTextFile(
    join(repo.dir, "extensions", "models", "notes_tracker.ts"),
    source,
  );
  await repo.swamp([
    "behavior",
    "create",
    "@acme/notes-tracker",
    "notes",
    "--json",
  ]);
  await repo.swamp(["behavior", "run", "notes", "describe"]);
  const { stdout } = await repo.swamp([
    "behavior",
    "create",
    PUBLISHER_TYPE,
    "notes-pub",
    "--json",
  ]);
  const path = (JSON.parse(stdout) as { path: string }).path;
  const definition = parseYaml(await Deno.readTextFile(path)) as Record<
    string,
    unknown
  >;
  definition.globalArguments = {
    tracker: "notes",
    prefix: "n",
    statuses: { in_progress: "doing", in_review: "doing", shipped: "done" },
  };
  await Deno.writeTextFile(path, stringifyYaml(definition));
}

/** The repository's datastore made v3, before it holds any record. */
async function v3(repo: SwampRepo, store: string) {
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
}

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

/** File and claim the n-th notes ticket; the work item's key. */
async function claimed(repo: SwampRepo, n: number): Promise<string> {
  await workflow(repo, "create", {
    tracker: "notes-pub",
    title: `Notes search ${n}`,
    type: "feature",
  });
  await workflow(repo, "claim", {
    tracker: "notes-pub",
    issue: `N-${n}`,
    factory: "team",
  });
  return String((await repo.data("notes-pub", `ticket-n-${n}`)).key);
}

const refs = (n: number) =>
  JSON.stringify({ notes: `n-${n}`, "notes.display": `N-${n}` });

/** The first lines of the comments on the n-th notes ticket. */
async function comments(repo: SwampRepo, n: number): Promise<string[]> {
  const ticket = await repo.data("notes", `ticket-n-${n}`);
  return (ticket.activity as { body: string }[]).map((a) =>
    a.body.split("\n")[0]
  );
}

async function delivered(repo: SwampRepo, key: string): Promise<number> {
  return (await repo.data("notes-pub", `cursor-${key}`))
    .journalVersion as number;
}

async function withStore(fn: (store: string) => Promise<void>) {
  const store = await Deno.makeTempDir({ prefix: "stagecraft-v3-" });
  try {
    await fn(store);
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
}

for (const format of ["v3", "v2"] as const) {
  Deno.test(`publish to a separate extension (${format}): a tracker in the repository is current after each write, with no publish step`, async () => {
    await withStore(async (store) => {
      await withRepo(async (repo) => {
        if (format === "v3") await v3(repo, store);
        await notesInRepo(repo);
        await repo.factory(
          "team",
          { ...trackedDefinition(), tracker: { kind: "notes" } },
          { tracker: "notes-pub" },
        );
        const key = await claimed(repo, 1);
        const started = await repo.workItem(key, "start", {
          factory: "team",
          externalRefs: refs(1),
        });
        assert(
          started.output.includes("published to tracker 'notes-pub'"),
          started.output,
        );
        assert(!started.output.includes("not published"), started.output);
        const advanced = await repo.workItem(key, "advance", {
          transition: "submit",
          ...await repo.expected(key),
        });
        assert(
          advanced.output.includes("published to tracker 'notes-pub'"),
          advanced.output,
        );
        const after = await comments(repo, 1);
        assertEquals(after.length, 3, after.join("\n"));
        assert(after[0].includes("started in factory `team`"), after[0]);
        assertEquals(
          (await repo.data("notes", "ticket-n-1")).status,
          "doing",
        );
        assertEquals(
          await delivered(repo, key),
          (await repo.run(key)).journal.length,
        );
        const status = await repo.workItem(key, "status");
        assert(!status.output.includes("behind by"), status.output);

        // A publish by hand finds nothing new.
        await workflow(repo, "publish", {
          tracker: "notes-pub",
          workItem: key,
        });
        assertEquals((await comments(repo, 1)).length, 3, "nothing new");
      });
    });
  });
}

Deno.test("publish to a separate extension (v3): a tracker that does not answer costs a write its 10 s request timeout, the write is kept, and the next write catches up", async () => {
  let stalling = false;
  const held: Deno.Conn[] = [];
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const serving = (async () => {
    for await (const conn of listener) {
      if (stalling) {
        // Accept, read nothing, answer nothing.
        held.push(conn);
        continue;
      }
      const reply = "HTTP/1.1 200 OK\r\ncontent-length: 0\r\n" +
        "connection: close\r\n\r\n";
      // Read the request's head before answering and closing.
      const buf = new Uint8Array(4096);
      await conn.read(buf).catch(() => null);
      await conn.write(new TextEncoder().encode(reply)).catch(() => 0);
      conn.close();
    }
  })().catch(() => {});
  const { port } = listener.addr as Deno.NetAddr;
  try {
    await withStore(async (store) => {
      await withRepo(async (repo) => {
        await v3(repo, store);
        await notesInRepo(repo, `http://127.0.0.1:${port}/`);
        await repo.factory(
          "team",
          { ...trackedDefinition(), tracker: { kind: "notes" } },
          { tracker: "notes-pub" },
        );
        const key = await claimed(repo, 1);
        const started = await repo.workItem(key, "start", {
          factory: "team",
          externalRefs: refs(1),
        });
        assert(
          started.output.includes("published to tracker 'notes-pub'"),
          started.output,
        );

        stalling = true;
        const expected = await repo.expected(key);
        const began = Date.now();
        const stalled = await repo.workItem(key, "advance", {
          transition: "submit",
          ...expected,
        });
        const took = Date.now() - began;
        assertEquals(stalled.code, 0);
        assert(
          stalled.output.includes("publish to tracker 'notes-pub' failed:") &&
            stalled.output.includes("did not answer"),
          stalled.output,
        );
        assert(took < 25_000, `a stalled write took ${took} ms`);
        assertEquals((await repo.run(key)).stage, "review", "the write kept");

        stalling = false;
        for (const conn of held.splice(0)) conn.close();
        const caughtUp = await repo.workItem(key, "advance", {
          transition: "again",
          confirm: "true",
          ...await repo.expected(key),
        });
        assert(
          caughtUp.output.includes("published to tracker 'notes-pub'"),
          caughtUp.output,
        );
        assertEquals(
          await delivered(repo, key),
          (await repo.run(key)).journal.length,
        );
      });
    });
  } finally {
    for (const conn of held) conn.close();
    listener.close();
    await serving;
  }
});

Deno.test("publish to a separate extension (v3): with publishing manual, the publish sweep delivers every work item waiting", async () => {
  await withStore(async (store) => {
    await withRepo(async (repo) => {
      await v3(repo, store);
      await notesInRepo(repo);
      await repo.factory(
        "team",
        { ...trackedDefinition(), tracker: { kind: "notes" } },
        { tracker: "notes-pub", publish: "manual" },
      );
      const keys: string[] = [];
      for (const n of [1, 2]) {
        const key = await claimed(repo, n);
        const started = await repo.workItem(key, "start", {
          factory: "team",
          externalRefs: refs(n),
        });
        assert(!started.output.includes("published"), started.output);
        keys.push(key);
      }
      await workflow(repo, "publish", { tracker: "notes-pub" });
      for (const [i, key] of keys.entries()) {
        assertEquals(
          await delivered(repo, key),
          (await repo.run(key)).journal.length,
          key,
        );
        assert((await comments(repo, i + 1)).length > 0);
      }
    });
  });
});

/** Enroll a worker labelled pool=<label> whose host sets SWAMP_SERVE_URL. */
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
  const host = await Deno.makeTempDir({ prefix: `stagecraft-pse-${label}-` });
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

Deno.test("publish to a separate extension (v3): a write through a serve publishes in the serve's process, and a write on an enrolled worker through the serve", async () => {
  await withStore(async (store) => {
    await withRepo(async (repo) => {
      await v3(repo, store);
      await notesInRepo(repo);
      await repo.factory(
        "team",
        { ...trackedDefinition(), tracker: { kind: "notes" } },
        { tracker: "notes-pub" },
      );
      const served = await claimed(repo, 1);
      const placed = await claimed(repo, 2);
      await Deno.mkdir(join(repo.dir, "workflows"), { recursive: true });
      await Deno.writeTextFile(
        join(repo.dir, "workflows", "workflow-start-on-worker.yaml"),
        stringifyYaml({
          id: crypto.randomUUID(),
          name: "start-on-worker",
          version: 1,
          description: "start a claimed key on a worker",
          inputs: {
            properties: {
              key: { type: "string" },
              refs: { type: "string" },
            },
            required: ["key", "refs"],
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
                inputs: {
                  factory: "team",
                  externalRefs: "${{ inputs.refs }}",
                },
              },
            }],
          }],
        }),
      );
      // The serve's own environment has no SWAMP_SERVE_URL (the harness
      // strips SWAMP_ variables), so a write it runs has no child route.
      const serve = await swampServe(repo);
      const ws = serve.url.replace(/^http/, "ws");
      const worker = await enroll(repo, ws, "w");
      try {
        const viaServe = await repo.swamp([
          "behavior",
          "run",
          WORK_ITEM_TYPE,
          "start",
          served,
          "--input",
          "factory=team",
          "--input",
          `externalRefs=${refs(1)}`,
          "--server",
          ws,
        ], { allowFailure: true });
        assertEquals(viaServe.code, 0, viaServe.output);
        assert(
          viaServe.output.includes("published to tracker 'notes-pub'"),
          viaServe.output,
        );
        const onWorker = await repo.swamp([
          "workflow",
          "run",
          "start-on-worker",
          "--input",
          `key=${placed}`,
          "--input",
          `refs=${refs(2)}`,
          "--server",
          ws,
          "--json",
        ], { allowFailure: true });
        assertEquals(onWorker.code, 0, onWorker.output);
      } finally {
        await stop(worker.child, worker.outputs);
        await Deno.remove(worker.host, { recursive: true }).catch(() => {});
        await stop(serve.child, serve.outputs);
      }
      // Read once the serve has let the datastore go.
      for (const key of [served, placed]) {
        assertEquals(
          await delivered(repo, key),
          (await repo.run(key)).journal.length,
          key,
        );
      }
      assertEquals((await comments(repo, 1)).length, 1);
      assertEquals((await comments(repo, 2)).length, 1);
    });
  });
});
