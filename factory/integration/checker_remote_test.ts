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
import { demo, filesOf, Repo } from "./harness.ts";
import { LENS, PASS } from "./reference/set_up.ts";

const COMMAND = "@swamp/factory/checker-command";
const ITEM = "demo-1";

const step = (checker: string, subject: string, labels: string) =>
  `jobs:
  - name: check
    steps:
      - name: check
        ${labels}
        task:
          type: behavior
          behavior: ${checker}
          methodName: check
          inputs: { subject: "${subject}" }
`;
const REMOTE = "labels: { role: builder }\n        writes: true";

/** What gates read of these checks, and why one errored. */
async function outcome(repo: Repo, checker: string) {
  const { verifiers } = await repo.summary(ITEM, "findings", "plan") as {
    verifiers: Record<string, string>;
  };
  const { missing } = await repo.summary(ITEM, "evidence", "plan") as {
    missing: string[];
  };
  const { stdout } = await repo.swamp(
    ...["data", "query", `modelName == "${checker}" && specName == "run"`],
    "--json",
  );
  const [{ name }] = JSON.parse(stdout).results as { name: string }[];
  const { reason } = await repo.data(checker, name);
  return {
    verdict: verifiers[checker],
    isProven: !missing.some((name) => name.includes(checker)),
    reason: String(reason ?? ""),
  };
}

Deno.test("on a remote worker a checker never passes work it did not see", async () => {
  const files = {
    ...await demo(),
    ...await filesOf("reference", "fake_runner.ts"),
  };
  await Repo.with(async (repo) => {
    const work = join(repo.dir, "work");
    await Deno.mkdir(work);
    // What the check must find, wherever a checker may look.
    for (const dir of [repo.dir, work]) {
      await Deno.writeTextFile(join(dir, "BAD"), "");
    }
    const places = {
      here: {},
      none: {},
      "relative": { workingDir: "work" },
      "absolute": { workingDir: work },
    };
    const lens = "lens";
    const names = [...Object.keys(places), lens];
    await repo.create("@swamp/factory/item", ITEM);
    await repo.run(ITEM, "open", { title: "Fix it" });
    await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
    await repo.run(`${ITEM}-findings`, "open", {
      settings: { requiredVerifiers: { plan: names } },
    });
    await repo.create("@swamp/factory/evidence", `${ITEM}-evidence`);
    await repo.run(`${ITEM}-evidence`, "open", {
      settings: {
        requiredEvidence: {
          plan: names.map((name) => ({ kind: "check_run", name })),
        },
      },
    });
    for (const [name, place] of Object.entries(places)) {
      await repo.create(COMMAND, name, {
        verifier: name,
        command: ["sh", "-c", "test ! -e BAD"],
        ...place,
      });
    }
    const answers = join(repo.dir, "answer.json");
    await Deno.writeTextFile(answers, JSON.stringify(PASS));
    await repo.create("@demo/runner", "agent", { answers });
    await repo.create(LENS, lens, {
      verifier: lens,
      runner: "agent",
      prompt: "Is it good?",
      workingDir: work,
    });
    const subject = await repo.advance(ITEM, "plan", "v1");
    for (const name of names) {
      await repo.workflow(`remote-${name}`, step(name, subject, REMOTE));
    }
    await repo.workflow("here", step("here", subject, "writes: true"));

    await repo.withRemote("role=builder", async (run) => {
      const check = async (workflow: string, checker: string) => {
        const { ok, output } = await run("workflow", "run", workflow);
        assert(ok, output);
        return await outcome(repo, checker);
      };
      // Through the server, on the machine that has the repository.
      const here = await check("here", "here");
      assertEquals([here.verdict, here.isProven], ["fail", true]);
      for (const name of ["none", "relative"]) {
        const { verdict, isProven, reason } = await check(
          `remote-${name}`,
          name,
        );
        assertEquals([name, verdict, isProven], [name, "error", false]);
        assert(reason.includes("absolute workingDir"), reason);
      }
      const seen = await check("remote-absolute", "absolute");
      assertEquals([seen.verdict, seen.isProven], ["fail", true]);
      await Deno.remove(join(work, "BAD"));
      const { verdict } = await check("remote-absolute", "absolute");
      assertEquals(verdict, "pass");

      const refused = await check(`remote-${lens}`, lens);
      assertEquals([refused.verdict, refused.isProven], ["error", false]);
      assert(refused.reason.includes("remote worker"), refused.reason);
    });
    // Not even started: a run of the agent's would have left its answer.
    const { stdout } = await repo.swamp(
      ...["data", "query", 'modelName == "agent" && specName == "runResult"'],
      "--json",
    );
    assertEquals(JSON.parse(stdout).results, []);
  }, files);
});
