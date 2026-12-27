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

import { assert } from "@std/assert";
import { join } from "@std/path";
import {
  gitIn,
  newRepository,
} from "../../_shared/testing/checker_conformance.ts";
import { filesOf, Repo } from "../harness.ts";

export const LENS = "@swamp/factory/checker-lens";
const COMMAND = "@swamp/factory/checker-command";
export const PASS = { verdict: "pass", reason: null, findings: [] };
export const FAIL = {
  verdict: "fail",
  reason: null,
  findings: [{
    rule: "no-rollback",
    severity: "high",
    title: "There is no way back",
    detail: "",
    file: "plan.md",
    line: 1,
  }],
};

export const ITEM = "scratch-1";

/** An open item, its ledgers and its checkers, over a git repository. */
async function setUp(repo: Repo) {
  const work = join(repo.dir, "work");
  await Deno.mkdir(work);
  await newRepository(work);
  await Deno.writeTextFile(join(work, "plan.md"), "Do it.\n");
  const answers = join(repo.dir, "answer.json");
  const answer = (value: unknown) =>
    Deno.writeTextFile(answers, JSON.stringify(value));

  await repo.create("@swamp/factory/item", ITEM);
  await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
  await repo.create("@swamp/factory/evidence", `${ITEM}-evidence`);
  await repo.create("@demo/runner", "agent", { answers });
  const lens = (verifier: string, prompt: string, runner: unknown) =>
    repo.create(LENS, `${ITEM}-${verifier}`, {
      verifier,
      runner,
      model: "model-a",
      prompt,
      files: ["plan.md"],
      workingDir: work,
    });
  // One with a runner of its own, and one with a runner made beforehand.
  await lens("review", "Can this plan go wrong?", {
    type: "@demo/runner",
    settings: { answers },
  });
  await lens("conformance", "Does the commit do what plan.md says?", "agent");
  await repo.create(COMMAND, `${ITEM}-tests`, {
    verifier: "tests",
    // What setup makes is in the copy that the command runs in, and only there.
    setup: ["touch", "installed"],
    command: ["test", "-f", "feature.txt", "-a", "-f", "installed"],
    workingDir: work,
  });
  await repo.run(ITEM, "open", { title: "Add the feature" });
  await repo.run(`${ITEM}-findings`, "open", {
    settings: {
      requiredVerifiers: {
        plan: [{ name: "review", type: LENS }],
        commit: [
          { name: "tests", type: COMMAND },
          { name: "conformance", type: LENS },
        ],
      },
    },
  });
  await repo.run(`${ITEM}-evidence`, "open", {
    settings: {
      requiredEvidence: {
        plan: [],
        commit: [{ kind: "check_run", name: "tests", type: COMMAND }],
      },
    },
  });
  const commit = async (file: string) => {
    await Deno.writeTextFile(join(work, file), `${file}\n`);
    await gitIn(work, "add", ".");
    await gitIn(work, "commit", "--quiet", "--no-gpg-sign", "-m", file);
    return await gitIn(work, "rev-parse", "HEAD");
  };
  const verify = async (kind: string, verifier: string) => {
    const { ok, output } = await repo.verify(ITEM, kind, [
      `${ITEM}-${verifier}`,
    ]);
    assert(ok, output);
    return (await repo.summary(ITEM, "findings", kind)).verifiers as Record<
      string,
      string
    >;
  };
  return { work, answer, commit, lens, verify };
}

/** Runs a test on that item, in a repo with the scratch factory. */
export async function onScratchFactory(
  test: (repo: Repo, tools: Awaited<ReturnType<typeof setUp>>) => Promise<void>,
): Promise<void> {
  await Repo.with(
    async (repo) => await test(repo, await setUp(repo)),
    await filesOf("reference", "process.ts", "stages.ts", "fake_runner.ts"),
  );
}
