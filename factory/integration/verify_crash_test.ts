// Copyright (C) 2026 Elder Swamp Club, Inc.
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
import { Repo, until } from "./harness.ts";

const COMMAND = "@swamp/factory/checker-command";
const VERIFY = "@swamp/factory/verify";
const ITEM = "demo-1";
const STAGE = `inputs:
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: stage
    steps:
      - name: verify
        guard: \${{ false }}
        task:
          type: workflow
          workflowIdOrName: "${VERIFY}"
          inputs:
            item: \${{ inputs.item }}
            kind: plan
            checkers: ["\${{ inputs.item }}-tests"]
`;

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.stat(path);
    return true;
  } catch {
    return false;
  }
}

/** Every workflow run, by its own record. */
async function runs(repo: Repo): Promise<Record<string, string[]>> {
  const found: Record<string, string[]> = {};
  for (const workflow of [VERIFY, "stage"]) {
    const { ok, stdout } = await repo.swamp(
      ...["workflow", "history", "search", "--workflow", workflow, "--json"],
    );
    const { results } = ok ? JSON.parse(stdout) : { results: [] };
    found[workflow] = results.map(({ status }: { status: string }) => status);
  }
  return found;
}

/**
 * An item with a plan and a checker that hangs at its first check, until the
 * test lets go. That way a crash always lands in the middle of a check.
 */
async function hanging(repo: Repo): Promise<() => Promise<void>> {
  await repo.create("@swamp/factory/item", ITEM);
  await repo.run(ITEM, "open", { title: "Fix it" });
  for (
    const [ledger, settings] of [
      ["findings", { requiredVerifiers: { plan: ["tests"] } }],
      ["evidence", { requiredEvidence: { plan: [] } }],
    ] as const
  ) {
    await repo.create(`@swamp/factory/${ledger}`, `${ITEM}-${ledger}`);
    await repo.run(`${ITEM}-${ledger}`, "open", { settings });
  }
  await repo.advance(ITEM, "plan", "v1");
  const [started, go] = ["started", "go"].map((f) => join(repo.dir, f));
  await repo.runType(COMMAND, "open", `${ITEM}-tests`, {
    verifier: "tests",
    command: [
      "sh",
      "-c",
      'touch "$1"; while [ -d "$0" ] && [ ! -e "$2" ]; do sleep 0.2; done',
      repo.dir,
      started,
      go,
    ],
  });
  return () => until("the check starts", () => exists(started));
}

const verdicts = async (repo: Repo) =>
  (await repo.summary(ITEM, "findings", "plan")).verifiers;

Deno.test("verify: a killed run is recovered without accepting a risk", async () => {
  await Repo.with(async (repo) => {
    const checking = await hanging(repo);
    const run = repo.start(
      ...["workflow", "run", VERIFY, "--input", `item=${ITEM}`],
      ...["--input", "kind=plan"],
      ...["--input", `checkers:json=["${ITEM}-tests"]`],
    );
    await checking();
    run.kill("SIGKILL");
    await run.status;
    await Deno.writeTextFile(join(repo.dir, "go"), "");

    const recovered = await repo.must("workflow", "recover", VERIFY);
    const id = recovered.match(/--run ([0-9a-f-]{36})/)?.[1];
    assert(id, recovered);
    await repo.must("workflow", "resume", VERIFY, "--run", id);
    assertEquals(await verdicts(repo), { tests: "pass" });
    assertEquals((await runs(repo))[VERIFY], ["succeeded"]);
  });
});

Deno.test("verify: serve continues a run it was killed in, inside a stage", async () => {
  await Repo.with(async (repo) => {
    const checking = await hanging(repo);
    await repo.workflow("stage", STAGE);
    await repo.crashing(async ({ client, restart }) => {
      client("workflow", "run", "stage", "--input", `item=${ITEM}`);
      await checking();
      await restart(() => Deno.writeTextFile(join(repo.dir, "go"), ""));
      // The stage starts a new verify, which takes the place of the old one.
      const settled = ["succeeded", "cancelled"];
      await until("every run settles", async () => {
        const { stage, [VERIFY]: verify } = await runs(repo);
        return stage[0] === "succeeded" &&
          verify.every((status) => settled.includes(status));
      });
      assert((await runs(repo))[VERIFY].includes("succeeded"));
      assertEquals(await verdicts(repo), { tests: "pass" });
    });
  });
});

for (const isAlone of [false, true]) {
  Deno.test(
    `verify: serve stopped as for a deploy goes on with ${
      isAlone ? "it" : "it and the stage that waits for it"
    }`,
    async () => {
      await Repo.with(async (repo) => {
        const checking = await hanging(repo);
        await repo.workflow("stage", STAGE);
        await repo.crashing(async ({ client, redeploy }) => {
          client(
            ...["workflow", "run", isAlone ? VERIFY : "stage"],
            ...["--input", `item=${ITEM}`],
            ...(isAlone
              ? [
                ...["--input", "kind=plan"],
                ...["--input", `checkers:json=["${ITEM}-tests"]`],
              ]
              : []),
          );
          await checking();
          await redeploy(() => Deno.writeTextFile(join(repo.dir, "go"), ""));
          await until("both are done", async () => {
            const { stage, [VERIFY]: verify } = await runs(repo);
            return [...stage, ...verify].every((it) => it === "succeeded");
          }, 180);
          assertEquals(await verdicts(repo), { tests: "pass" });
        });
      });
    },
  );
}
