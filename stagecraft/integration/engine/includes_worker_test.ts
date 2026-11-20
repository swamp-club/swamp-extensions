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

import { assert, assertEquals, assertNotEquals } from "@std/assert";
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
// Included files on enrolled workers (swamp-club #4937): a work item started
// in a workflow step placed on a worker, whose directory is an empty
// dispatch directory, takes the files' texts from its factory's snapshot.
// One serve, two workers: one whose host sets SWAMP_SERVE_URL (the start
// refreshes the snapshot through the serve first, so the texts are
// current), one whose host does not (the start pins the snapshot it finds,
// marked unverified). A step before the start, with no placement, can
// refresh the snapshot instead and pass its version.
// ---------------------------------------------------------------------------

const STARTER = new URL(
  "../../.claude/skills/stagecraft/references/examples/starter.yaml",
  import.meta.url,
);

/** A workflow file in the repo, named workflow-<name>.yaml as swamp reads. */
async function writeWorkflow(
  repo: SwampRepo,
  name: string,
  id: string,
  doc: Record<string, unknown>,
) {
  await Deno.mkdir(join(repo.dir, "workflows"), { recursive: true });
  await Deno.writeTextFile(
    join(repo.dir, "workflows", `workflow-${name}.yaml`),
    stringifyYaml({ id, name, version: 1, ...doc }),
  );
}

const INPUTS = {
  properties: { key: { type: "string" }, factory: { type: "string" } },
  required: ["key", "factory"],
};

const startStep = (snapshotVersion?: string) => ({
  name: "start",
  task: {
    type: "model_method",
    modelIdOrName: "${{ inputs.key }}",
    methodName: "start",
    inputs: {
      factory: "${{ inputs.factory }}",
      ...(snapshotVersion === undefined ? {} : { snapshotVersion }),
    },
  },
});

/** Enroll a worker labelled pool=<label>, its host's environment with or
 * without SWAMP_SERVE_URL, from an empty directory of its own. */
async function enroll(
  repo: SwampRepo,
  ws: string,
  label: string,
  serveUrl: boolean,
) {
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
  const host = await Deno.makeTempDir({
    prefix: `stagecraft-worker-${label}-`,
  });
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
    env: {
      ...swampEnv(Deno.env.toObject()),
      ...(serveUrl ? { SWAMP_SERVE_URL: ws } : {}),
    },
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

/** The text a work item pinned for the plan stage's prompt, and how. */
async function pinnedPrompt(repo: SwampRepo, key: string) {
  const record = await repo.data(key, "definition");
  const definition = record.definition as {
    stages: { id: string; work?: { systemPrompt?: string } }[];
  };
  return {
    text: definition.stages[0].work?.systemPrompt,
    includes: record.includes as {
      from: string;
      verified?: boolean;
      version?: number;
      reason?: string;
    },
  };
}

Deno.test("includes on workers: a refresh through the serve, a snapshot step, an unverified pin and a refusal", async () => {
  await withRepo(async (repo) => {
    const definition = (await readExample(STARTER)).definition as {
      stages: { work?: Record<string, unknown> }[];
      description?: string;
    };
    definition.stages[0].work!.systemPrompt = { file: "prompts/plan.md" };
    await Deno.mkdir(join(repo.dir, "prompts"));
    const prompt = (text: string) =>
      Deno.writeTextFile(join(repo.dir, "prompts", "plan.md"), text);
    await prompt("Version one.\n");
    await repo.factory("team", definition);
    await repo.factoryMethod("team", "validate");

    for (const label of ["url", "nourl"]) {
      await writeWorkflow(repo, `start-${label}`, crypto.randomUUID(), {
        description: `start on the ${label} worker`,
        inputs: INPUTS,
        jobs: [{
          name: "start",
          labels: { pool: label },
          steps: [startStep()],
        }],
      });
    }
    await writeWorkflow(repo, "snapshot-then-start", crypto.randomUUID(), {
      description: "snapshot on the serve, then start on the nourl worker",
      inputs: INPUTS,
      jobs: [
        {
          name: "snapshot",
          steps: [{
            name: "snapshot",
            task: {
              type: "workflow",
              workflowIdOrName: "@swamp/stagecraft/snapshot",
              inputs: { factory: "${{ inputs.factory }}" },
            },
          }],
        },
        {
          name: "start",
          dependsOn: [{ job: "snapshot", condition: { type: "completed" } }],
          labels: { pool: "nourl" },
          steps: [
            startStep(
              '${{ data.latest(inputs.factory, "snapshot").version }}',
            ),
          ],
        },
      ],
    });
    await writeWorkflow(repo, "dispatch-nourl", crypto.randomUUID(), {
      description: "dispatch on the nourl worker",
      inputs: {
        properties: {
          key: { type: "string" },
          expectedStage: { type: "string" },
          expectedCycle: { type: "string" },
          expectedEra: { type: "string" },
        },
        required: ["key", "expectedStage", "expectedCycle", "expectedEra"],
      },
      jobs: [{
        name: "dispatch",
        labels: { pool: "nourl" },
        steps: [{
          name: "dispatch",
          task: {
            type: "model_method",
            modelIdOrName: "${{ inputs.key }}",
            methodName: "dispatch",
            inputs: {
              expectedStage: "${{ inputs.expectedStage }}",
              expectedCycle: "${{ inputs.expectedCycle }}",
              expectedEra: "${{ inputs.expectedEra }}",
            },
          },
        }],
      }],
    });
    for (const key of ["w-1", "w-2", "w-3", "w-4"]) {
      await repo.swamp(["behavior", "create", WORK_ITEM_TYPE, key, "--json"]);
    }

    const serve = await swampServe(repo);
    const ws = serve.url.replace(/^http/, "ws");
    const workers = [
      await enroll(repo, ws, "url", true),
      await enroll(repo, ws, "nourl", false),
    ];
    const run = (workflow: string, inputs: Record<string, string>) =>
      repo.swamp(
        [
          "workflow",
          "run",
          workflow,
          "--server",
          ws,
          ...Object.entries(inputs).flatMap((
            [k, v],
          ) => ["--input", `${k}=${v}`]),
          "--json",
        ],
        { allowFailure: true },
      );
    try {
      // The file changed since validate took the snapshot.
      await prompt("Version two.\n");

      // No SWAMP_SERVE_URL on the worker host: the snapshot as it is,
      // marked unverified.
      const unverified = await run("start-nourl", {
        key: "w-1",
        factory: "team",
      });
      assertEquals(unverified.code, 0, unverified.output);
      const w1 = await pinnedPrompt(repo, "w-1");
      assertEquals(w1.text, "Version one.\n");
      assertEquals(w1.includes.from, "snapshot");
      assertEquals(w1.includes.verified, false);
      assert(
        w1.includes.reason?.includes("SWAMP_SERVE_URL"),
        w1.includes.reason,
      );
      // In the repository, status says what the worker could not see.
      const status = await repo.workItem("w-1", "status");
      assert(status.output.includes("unverified"), status.output);
      assert(
        status.output.includes(
          "included file prompts/plan.md has changed since this work item " +
            "pinned it",
        ),
        status.output,
      );

      // With SWAMP_SERVE_URL: the start refreshes the snapshot through the
      // serve, so it pins the file as it is now.
      const started = Date.now();
      const verified = await run("start-url", { key: "w-2", factory: "team" });
      assertEquals(verified.code, 0, verified.output);
      console.log(
        `a worker start with a refresh took ${Date.now() - started} ms`,
      );
      const w2 = await pinnedPrompt(repo, "w-2");
      assertEquals(w2.text, "Version two.\n");
      assertEquals(w2.includes.verified, true);

      // A snapshot step on the serve before the start, its version passed.
      await prompt("Version three.\n");
      const stepped = await run("snapshot-then-start", {
        key: "w-3",
        factory: "team",
      });
      assertEquals(stepped.code, 0, stepped.output);
      const w3 = await pinnedPrompt(repo, "w-3");
      assertEquals(w3.text, "Version three.\n");
      assertEquals(w3.includes.verified, true);

      // A dispatch on the worker reads the pinned copy, never the files.
      const expected = await repo.expected("w-3");
      const dispatched = await run("dispatch-nourl", {
        key: "w-3",
        ...expected,
      });
      assertEquals(dispatched.code, 0, dispatched.output);
      assertEquals((await repo.run("w-3")).dispatches.length, 1);

      // The definition edited, with no snapshot taken since: refused.
      definition.description = "edited after the last snapshot";
      await repo.editFactory("team", definition);
      const refused = await run("start-nourl", { key: "w-4", factory: "team" });
      assertNotEquals(refused.code, 0);
      assert(
        refused.output.includes("taken for another version of its definition"),
        refused.output,
      );
    } finally {
      for (const w of workers) {
        await stop(w.child, w.outputs);
        await Deno.remove(w.host, { recursive: true }).catch(() => {});
      }
      await stop(serve.child, serve.outputs);
    }
  });
});
