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

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { fromFileUrl, join } from "@std/path";
import { parse, stringify } from "@std/yaml";
import {
  DONE,
  FAILED,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { Forge } from "./process/forge.ts";
import {
  atForge,
  gitIn,
  openItem,
  readmeStage,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKSPACE = `${ITEM}-workspace`;
const TYPE = "@swamp/factory/workspace-git";
const HERE = ["open-lease", "look", "acquire", "release", "release-unused"];

interface Stage {
  inputs: { properties: Record<string, unknown> };
  jobs: { affinity?: boolean; steps: Record<string, unknown>[] }[];
}

/** The worker's stage as its README says to change it for a remote worker. */
function onAnother(stage: string, work: string): string {
  const relative = "work/${{ inputs.item }}";
  assert(stage.includes(relative));
  const { inputs, jobs, ...rest } = parse(
    stage.replaceAll(relative, `${work}/\${{ inputs.item }}`),
  ) as Stage;
  inputs.properties.role = { type: "string" };
  for (const job of jobs) {
    job.affinity = true;
    for (const step of job.steps) {
      const name = String(step.name);
      if (HERE.includes(name) || name.startsWith("open-")) continue;
      step.labels = { role: "${{ inputs.role }}" };
      step.writes = true;
    }
  }
  return stringify({ inputs, ...rest, jobs });
}

/** The README's stage that delivers. */
async function delivering(): Promise<string> {
  const readme = await Deno.readTextFile(
    fromFileUrl(new URL("../slots/workspace-git/README.md", import.meta.url)),
  );
  return readme.match(/^```yaml\n(inputs:[\s\S]*?)^```$/m)![1];
}

Deno.test("a remote worker is lost after its work: another repairs it, the server delivers it, and it gets its pull request", () =>
  withRepo(async (repo) => {
    const forge = new Forge();
    try {
      const work = join(repo.dir, "work");
      const { plan, checkout } = await openItem(repo, ITEM);
      const { remote, base } = await atForge(
        repo,
        ITEM,
        checkout,
        "grep -q good src/new\n",
      );
      const evidence = {
        requiredEvidence: {
          plan: [],
          commit: [
            "work",
            { kind: "delivered", type: TYPE, checker: "workspace" },
          ],
        },
      };
      await repo.run(`${ITEM}-evidence`, "repin", { settings: evidence });
      await repo.runType(
        ...["@swamp/factory/findings", "open", `${ITEM}-findings`] as const,
        { settings: { requiredVerifiers: { commit: ["tests"] } } },
      );
      const stage = await readmeStage(join(repo.dir, "forge"));
      await repo.workflow("build", onAnother(stage, work));
      await repo.workflow("deliver", await delivering());
      await forge.connect(repo);
      // The first work fails its checks, and so does every repair there.
      const [one, two] = ["one", "two"].map((name) => join(repo.dir, name));
      const writes = (what: string) =>
        `mkdir -p src; echo ${what} >src/new; ${DONE}`;
      await placeAgent(
        one,
        `if [ $(wc -c <"$here/starts") -eq 1 ]; then ${writes("bad")}
else ${FAILED}; fi`,
      );
      let starts = 0;
      const { commit, output } = await (async () => {
        const digest = async () =>
          String((await repo.data(ITEM, "subject-commit")).digest);
        let first = "";
        await repo.withRemote(
          "role=none",
          async (run, _line, _restart, connect) => {
            const lose = await connect("one", "role=one");
            const on = (role: string) =>
              run(
                ...["workflow", "run", "build", "--input", `item=${ITEM}`],
                ...["--input", `role=${role}`],
              );
            const deliver = () =>
              run("workflow", "run", "deliver", "--input", `item=${ITEM}`);
            const built = await on("one");
            first = await digest();
            starts = await startsOf(one);
            assert(starts > 1, built.output);
            const refused = await deliver();
            assertEquals(refused.ok, false);
            assertStringIncludes(refused.output, "may not be pushed");
            assertEquals(
              await gitIn(remote, "for-each-ref", "--format=%(refname:short)"),
              "main",
            );

            // The machine is gone, with its disk.
            await lose();
            await Deno.rename(work, join(repo.dir, "lost"));
            await connect("two", "role=two");
            await placeAgent(two, writes("good"));
            const repaired = await on("two");
            assert(repaired.ok, repaired.output);
            const delivered = await deliver();
            assert(delivered.ok, delivered.output);
            // There as here, and again: nothing changes.
            const again = await deliver();
            assert(again.ok, again.output);
          },
        );
        return { commit: await digest(), output: first };
      })();
      const log = await gitIn(remote, "log", "--format=%H", ITEM);
      assertEquals(log.split("\n").slice(0, 3), [commit, output, base]);
      const made = await workOn(repo, ITEM, "commit");
      assertEquals(made?.plan, plan);
      assertEquals(
        (made?.tries as { outcome: string }[]).map(({ outcome }) => outcome),
        ["committed", ...Array(starts - 1).fill("failed"), "committed"],
      );
      const note = await repo.summary(ITEM, "evidence", "commit");
      assertEquals(note.missing, []);

      await repo.run(`${ITEM}-worker`, "tidy");
      await repo.run(WORKSPACE, "tidy");
      assertEquals(await there(checkout), false);
      await forge.outputs(repo, ITEM);
      await forge.outputs(repo, ITEM);
      assertEquals(
        forge.pulls.map(({ number, title, head, base }) => ({
          number,
          title,
          head: head.ref,
          base: base.ref,
        })),
        [{ number: 1, title: "Fix it", head: ITEM, base: "main" }],
      );
      await repo.run(ITEM, "acme_accept");
    } finally {
      await forge.close();
    }
  }));
