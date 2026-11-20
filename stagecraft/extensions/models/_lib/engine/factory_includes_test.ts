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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { DEFINITION_SCHEMA_VERSION } from "./definition_schema.ts";
import {
  type IncludeContext,
  type IncludeOptions,
  readIncludes,
} from "./factory_includes.ts";
import { type IncludeText, textInclude } from "./includes.ts";
import type { RepoKind } from "./publish_after_write.ts";
import { SNAPSHOT_NAME, SNAPSHOT_SPEC } from "./snapshot.ts";

const DEFINITION = {
  schemaVersion: DEFINITION_SCHEMA_VERSION,
  stages: [
    {
      id: "plan",
      initial: true,
      work: { mode: "dispatch", systemPrompt: { file: "prompts/plan.md" } },
      transitions: [{ name: "done", to: "done" }],
    },
    { id: "done", terminal: true },
  ],
};

/** The factory's records, shared by every context: the factory's own (its
 * methods) and a work item's (which reads them as data). */
function world() {
  const snapshots: Record<string, unknown>[] = [];
  const logs: string[] = [];
  const runs: string[] = [];
  const base = {
    logger: {
      info: (_m: string, props?: Record<string, unknown>) =>
        logs.push(String(props?.warning ?? props?.summary ?? _m)),
    },
    readModelData: (model: string, spec?: string) =>
      Promise.resolve(
        model === "team" && spec === SNAPSHOT_SPEC && snapshots.length > 0
          ? [{
            name: SNAPSHOT_NAME,
            version: snapshots.length,
            content: snapshots.at(-1),
          }]
          : [],
      ),
  };
  const factory: IncludeContext = {
    ...base,
    repoDir: "/repo",
    readResource: (name) =>
      Promise.resolve(
        name === SNAPSHOT_NAME
          ? structuredClone(snapshots.at(-1) ?? null)
          : null,
      ),
    writeResource: (_spec, _name, data) => {
      snapshots.push(structuredClone(data));
      return Promise.resolve({ version: snapshots.length });
    },
  };
  const workItem = (repoDir: string | undefined): IncludeContext => ({
    ...base,
    repoDir,
    runModel: (o) => {
      runs.push(`${o.definition}.${o.method}`);
      return readIncludes(factory, "team", DEFINITION, {
        ...options(files),
        refresh: "self",
      }).then(() => ({ ok: true }));
    },
  });
  let files = new Map<string, IncludeText>([
    ["prompts/plan.md", textInclude("Plan it.\n")],
  ]);
  const setFile = (text: string) => {
    files = new Map([["prompts/plan.md", textInclude(text)]]);
  };
  return {
    snapshots,
    logs,
    runs,
    factory,
    workItem,
    setFile,
    files: () => files,
  };
}

function options(
  files: Map<string, IncludeText>,
  over: Partial<IncludeOptions> & {
    kind?: RepoKind;
    env?: Record<string, string>;
    spawn?: (
      args: string[],
    ) =>
      | Promise<{ code: number; stdout: string; stderr: string }>
      | { code: number; stdout: string; stderr: string };
  } = {},
): IncludeOptions {
  const spawned = over.spawn ?? (() => ({ code: 0, stdout: "", stderr: "" }));
  return {
    refresh: over.refresh ?? "none",
    ...(over.snapshotVersion !== undefined
      ? { snapshotVersion: over.snapshotVersion }
      : {}),
    ...(over.callback !== undefined ? { callback: over.callback } : {}),
    readFiles: () => Promise.resolve(files),
    now: () => "2026-11-20T00:00:00.000Z",
    seams: {
      execPath: () => "/usr/bin/swamp",
      env: () => over.env ?? {},
      repoKind: () => Promise.resolve(over.kind ?? "repo"),
      spawn: async (_binary, args) => await spawned(args),
    },
  };
}

const textOf = (definition: unknown): unknown =>
  (definition as { stages: { work?: { systemPrompt?: unknown } }[] })
    .stages[0].work?.systemPrompt;

Deno.test("factory includes: validate writes the snapshot only when the files or the definition differ", async () => {
  const w = world();
  const first = await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  assertEquals(textOf(first.definition), "Plan it.\n");
  assertEquals(first.origin, { from: "files", snapshotVersion: 1 });
  assertEquals(w.snapshots.length, 1);
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  assertEquals(w.snapshots.length, 1, "unchanged sources write nothing");
  w.setFile("Plan it better.\n");
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  assertEquals(w.snapshots.length, 2);
});

Deno.test("factory includes: a start in the repository reads the files and runs the factory's snapshot only when it differs", async () => {
  const w = world();
  const ctx = w.workItem("/repo");
  const started = await readIncludes(ctx, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "runModel",
  });
  assertEquals(textOf(started.definition), "Plan it.\n");
  assertEquals(w.runs, ["team.snapshot"]);
  await readIncludes(ctx, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "runModel",
  });
  assertEquals(w.runs, ["team.snapshot"], "level already: no run");
});

Deno.test("factory includes: a start whose snapshot cannot be updated still pins the files, and says so", async () => {
  const w = world();
  const ctx: IncludeContext = {
    ...w.workItem("/repo"),
    runModel: () =>
      Promise.resolve({ ok: false, error: { message: "locked" } }),
  };
  const started = await readIncludes(ctx, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "runModel",
  });
  assertEquals(textOf(started.definition), "Plan it.\n");
  assert(w.logs.some((l) => l.includes("not brought up to date (locked)")));
});

Deno.test("factory includes: on a worker with no snapshot, or one for another definition, the start is refused", async () => {
  const w = world();
  const worker = w.workItem(undefined);
  await assertRejects(
    () => readIncludes(worker, "team", DEFINITION, options(w.files())),
    Error,
    "has no snapshot of them: run validate, or @swamp/stagecraft/snapshot",
  );
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  const edited = structuredClone(DEFINITION);
  edited.stages[1].id = "finished";
  edited.stages[0].transitions = [{ name: "done", to: "finished" }];
  await assertRejects(
    () => readIncludes(worker, "team", edited, options(w.files())),
    Error,
    "was taken for another version of its definition",
  );
});

Deno.test("factory includes: on a worker, the snapshot a step before took is verified while it is the latest", async () => {
  const w = world();
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  const worker = w.workItem(undefined);
  const pinned = await readIncludes(worker, "team", DEFINITION, {
    ...options(new Map()),
    snapshotVersion: 1,
  });
  assertEquals(textOf(pinned.definition), "Plan it.\n");
  assertEquals(pinned.origin, {
    from: "snapshot",
    version: 1,
    takenAt: "2026-11-20T00:00:00.000Z",
    verified: true,
  });
  w.setFile("Plan it better.\n");
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  await assertRejects(
    () =>
      readIncludes(worker, "team", DEFINITION, {
        ...options(new Map()),
        snapshotVersion: 1,
      }),
    Error,
    "snapshotVersion 1 is not factory 'team''s latest snapshot (version 2)",
  );
});

Deno.test("factory includes: on a worker, a refresh through the serve verifies the snapshot", async () => {
  const w = world();
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  w.setFile("Plan it better.\n");
  const calls: string[][] = [];
  const pinned = await readIncludes(w.workItem(undefined), "team", DEFINITION, {
    ...options(new Map(), {
      env: { SWAMP_SERVE_URL: "ws://serve:9090", SWAMP_REPO_DIR: "/x" },
      spawn: async (args) => {
        calls.push(args);
        // The serve's snapshot method reads the files now.
        await readIncludes(w.factory, "team", DEFINITION, {
          ...options(w.files()),
          refresh: "self",
        });
        return { code: 0, stdout: "", stderr: "" };
      },
    }),
    callback: true,
  });
  assertEquals(calls, [[
    "workflow",
    "run",
    "@swamp/stagecraft/snapshot",
    "--server",
    "ws://serve:9090",
    "--input",
    "factory=team",
    "--json",
  ]]);
  assertEquals(textOf(pinned.definition), "Plan it better.\n");
  assertEquals(
    pinned.origin.from === "snapshot" && pinned.origin.verified,
    true,
  );
});

Deno.test("factory includes: on a worker that cannot refresh, the latest matching snapshot is pinned unverified, with why", async () => {
  const w = world();
  await readIncludes(w.factory, "team", DEFINITION, {
    ...options(w.files()),
    refresh: "self",
  });
  const none = await readIncludes(w.workItem(undefined), "team", DEFINITION, {
    ...options(new Map()),
    callback: true,
  });
  assertEquals(none.origin, {
    from: "snapshot",
    version: 1,
    takenAt: "2026-11-20T00:00:00.000Z",
    verified: false,
    reason: "no SWAMP_SERVE_URL on the worker host to refresh it through",
  });
  const refused = await readIncludes(
    w.workItem(undefined),
    "team",
    DEFINITION,
    {
      ...options(new Map(), {
        env: { SWAMP_SERVE_URL: "ws://serve:9090" },
        spawn: () => ({
          code: 1,
          stdout: "",
          stderr: 'Remote ws://serve:9090\n{"error":"Authentication failed"}',
        }),
      }),
      callback: true,
    },
  );
  assertEquals(
    refused.origin.from === "snapshot" ? refused.origin.reason : "",
    "refreshing it through the serve failed: Authentication failed",
  );
});

Deno.test("factory includes: a definition with no includes reads nothing and touches no snapshot", async () => {
  const w = world();
  const plain = structuredClone(DEFINITION) as unknown as {
    stages: { work?: { systemPrompt: unknown } }[];
  };
  plain.stages[0].work!.systemPrompt = "Inline.";
  const read = await readIncludes(w.workItem(undefined), "team", plain, {
    ...options(new Map()),
    callback: true,
  });
  assertEquals(read.origin, { from: "none" });
  assertEquals(w.snapshots.length, 0);
});
