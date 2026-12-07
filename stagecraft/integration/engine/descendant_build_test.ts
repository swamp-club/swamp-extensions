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
import { parseExample } from "../../extensions/models/_lib/engine/fake_swamp.ts";

// ---------------------------------------------------------------------------
// swamp-club #5457 on the real engine: two merges land in a row, the first
// leaves main unbuildable until a later fix lands, and one build of the fix's
// commit carries both. Each work item records that build, a person approves
// it on each, and both reach done. The ancestry check is the package work's,
// as the example's prompt says: this test plays that work, running
// git merge-base --is-ancestor in a real git repository. stagecraft itself
// runs no git.
// ---------------------------------------------------------------------------

const EXAMPLE = new URL(
  "../../.claude/skills/stagecraft/references/examples/build-and-deploy.yaml",
  import.meta.url,
);

/** Run git in `dir` with no user or system config, so the host's settings
 * (signing, hooks, default branch) cannot change what it does. */
async function git(dir: string, args: string[]): Promise<
  { code: number; stdout: string }
> {
  const out = await new Deno.Command("git", {
    args: [
      "-c",
      "user.name=Stagecraft Test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "commit.gpgsign=false",
      ...args,
    ],
    cwd: dir,
    env: {
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
      PATH: Deno.env.get("PATH") ?? "",
    },
    clearEnv: true,
    stdin: "null",
  }).output();
  return { code: out.code, stdout: new TextDecoder().decode(out.stdout) };
}

/** Commit an empty change on main and return its full SHA. */
async function commit(dir: string, message: string): Promise<string> {
  const made = await git(dir, ["commit", "--allow-empty", "-q", "-m", message]);
  assertEquals(made.code, 0, `git commit ${message}`);
  return (await git(dir, ["rev-parse", "HEAD"])).stdout.trim();
}

function driver(repo: SwampRepo, key: string) {
  return {
    record: async (
      kind: "artifact" | "evidence",
      name: string,
      payload: Record<string, unknown>,
    ) =>
      repo.workItem(key, `record_${kind}`, {
        name,
        payload: JSON.stringify(payload),
        ...await repo.expected(key),
      }),
    go: async (transition: string, allowFailure = false) =>
      repo.workItem(
        key,
        "advance",
        { transition, ...await repo.expected(key) },
        { allowFailure },
      ),
    approve: async (gateId: string, note: string) =>
      repo.workItem(key, "approve", {
        gateId,
        note,
        ...await repo.expected(key),
      }),
  };
}

Deno.test("descendant build: two work items carried by one later build each record it, are approved, and pass package and deploy (#5457)", async () => {
  const code = await Deno.makeTempDir({ prefix: "stagecraft-git-" });
  try {
    assertEquals((await git(code, ["init", "-q", "-b", "main"])).code, 0);
    await commit(code, "initial");
    const broken = await commit(code, "merge #41: breaks the build");
    const second = await commit(code, "merge #42: another change");
    const fix = await commit(code, "merge #43: fix the build");

    // The package work's check: each merge commit is an ancestor of the
    // build commit, so the build may list it in carries.
    for (const merge of [broken, second]) {
      const ancestry = await git(code, [
        "merge-base",
        "--is-ancestor",
        merge,
        fix,
      ]);
      assertEquals(ancestry.code, 0, `${merge} is not an ancestor of ${fix}`);
    }

    await withRepo(async (repo) => {
      const { definition } = parseExample(await Deno.readTextFile(EXAMPLE));
      await repo.factory("deploys", definition);
      const image = {
        commit: fix,
        reference: "registry.example.com/app@sha256:abcd",
        builtFrom: "descendant",
        carries: [broken, second, fix],
      };
      const items: [string, string][] = [];
      for (const merge of [broken, second]) {
        const key = await repo.newKey("deploys");
        items.push([key, merge]);
        await repo.workItem(key, "start", { factory: "deploys" });
      }

      for (const [key, merge] of items) {
        const w = driver(repo, key);
        await w.record("evidence", "merge", {
          pullRequest: `https://example.com/pulls/${key}`,
          mergeCommit: merge,
        });
        await w.go("merged");
        await w.record("artifact", "image", image);
        const waiting = await w.go("packaged", true);
        assert(waiting.code !== 0, `${key}: packaged opened without approval`);
        assert(
          waiting.output.includes("awaiting approval 'descendant-build'"),
          waiting.output,
        );
        await w.approve(
          "descendant-build",
          `build ${fix.slice(0, 7)} contains ${merge.slice(0, 7)}`,
        );
        await w.go("packaged");
        await w.record("evidence", "deploy-result", {
          commit: fix,
          environment: "production",
          status: "healthy",
        });
        await w.go("deployed");
      }

      for (const [key, merge] of items) {
        const run = await repo.run(key);
        assertEquals(run.stage, "done", key);
        const approvals = run.journal.filter((e) => e.type === "approval");
        assertEquals(approvals.length, 1, key);
        const summary = await repo.workItem(key, "summary");
        console.log(`--- ${key} (merge ${merge}) ---\n${summary.output}`);
        assert(
          summary.output.includes("approved 'descendant-build'") &&
            summary.output.includes(
              `build ${fix.slice(0, 7)} contains ${merge.slice(0, 7)}`,
            ),
          `${key}: the summary does not show the approval\n${summary.output}`,
        );
      }
    });
  } finally {
    await Deno.remove(code, { recursive: true });
  }
});
