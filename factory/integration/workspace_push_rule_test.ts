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
import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { parse } from "@std/yaml";
import { committed, gitIn, prepared, withRepo } from "./worker/set_up.ts";

/** What the READMEs said until 2026-12-27, and workspaces may still have. */
const OLD =
  "notes.findings.blocking == 0 && notes.findings.missingVerifiers == 0";

/** The `pushWhen` that a README tells people to use, as they would copy it. */
async function ruleIn(slot: string): Promise<string> {
  const text = await Deno.readTextFile(
    fromFileUrl(new URL(`../slots/${slot}/README.md`, import.meta.url)),
  );
  const found = [...text.matchAll(/^( *)pushWhen:.*\n(?:\1 +\S.*\n)*/gm)];
  assertEquals(found.length, 1, `Rules in the README of ${slot}`);
  const { pushWhen } = parse(found[0][0]) as { pushWhen: string };
  return pushWhen;
}

Deno.test("a commit whose required check could not run is not pushed, by the READMEs' rules or the old one", () =>
  withRepo(async (repo) => {
    const rules = {
      "acme-1": [await ruleIn("workspace-git"), "pushWhen does not hold"],
      "acme-2": [await ruleIn("worker-agent"), "pushWhen does not hold"],
      "acme-3": [OLD, "Add notes.findings.errored == 0 to pushWhen"],
    };
    for (const [item, [rule, refusal]] of Object.entries(rules)) {
      const space = await prepared(repo, item, rule);
      await repo.runType(
        "@swamp/factory/findings",
        "open",
        `${item}-findings`,
        {
          settings: { requiredVerifiers: { plan: [], commit: ["tests"] } },
        },
      );
      const commit = await committed(repo, item, space);
      const { subject } = await repo.data(item, "subject-commit");
      const answer = { subject, verifier: "tests" };
      await repo.run(`${item}-findings`, "record", {
        ...answer,
        verdict: "error",
        reason: "the check could not run",
      });
      const { blocking, missingVerifiers, errored } = await repo.summary(
        ...[item, "findings", "commit"] as const,
      );
      assertEquals([blocking, missingVerifiers, errored], [0, 0, 1]);

      const push = [`${item}-workspace`, "push", { subject }] as const;
      const branches = () =>
        gitIn(space.remote, "for-each-ref", "--format=%(refname:short)");
      await repo.refused(...push, refusal);
      assertEquals(await branches(), "main", `${rule}: the remote`);

      // Once the check could run and passed, the same rule lets it out.
      await repo.run(`${item}-findings`, "record", {
        ...answer,
        verdict: "pass",
      });
      await repo.run(...push);
      assertEquals(await gitIn(space.remote, "rev-parse", item), commit);
    }
  }));
