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
import { join } from "@std/path";
import {
  cacheOf,
  DONE,
  placeAgent,
  startsOf,
  VERSION,
} from "../slots/worker-agent/testing/stand_in.ts";
import {
  gitIn,
  outcomeOf,
  readyToWork,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const LENS = "@swamp/factory/checker-lens";
const STAGE = `inputs:
  properties:
    subject: { type: string }
  required: [subject]
jobs:
  - name: build
    affinity: true
    steps:
      - name: work
        labels: { role: builder }
        writes: true
        task:
          type: behavior
          behavior: ${ITEM}-worker
          methodName: work
          inputs: { subject: "\${{ inputs.subject }}" }
      - name: verify
        dependsOn:
          - { step: work, condition: { type: succeeded } }
        labels: { role: builder }
        writes: true
        task:
          type: workflow
          workflowIdOrName: "@swamp/factory/verify"
          inputs:
            item: ${ITEM}
            kind: commit
            checkers: ["${ITEM}-conforming"]
            repairWith: ${ITEM}-worker
`;

/** What the CLI prints for a review. */
const reviewed = (verdict: "pass" | "fail") =>
  JSON.stringify({
    type: "result",
    subtype: "success",
    is_error: false,
    total_cost_usd: 0.1,
    result: JSON.stringify({
      verdict,
      reason: null,
      findings: verdict === "pass" ? [] : [{
        rule: "not-in-plan",
        severity: "high",
        title: "It says first",
        detail: "The plan wants second",
        file: "tracked.txt",
        line: 1,
      }],
    }),
  });

/**
 * One CLI for both agents: the worker's gets it wrong once, and the lens's
 * passes only the repaired commit. It keeps what each review saw.
 */
const AGENTS = `case "$*" in
*--json-schema*)
  cat tracked.txt >>"$here/reviewed"; pwd >>"$here/dirs"
  printf '%s' "$2" >"$here/prompt"
  if grep -q second tracked.txt; then echo '${reviewed("pass")}'
  else echo '${reviewed("fail")}'; fi ;;
*)
  if [ -f "$here/reviewed" ]; then echo second >tracked.txt
  else echo first >tracked.txt; fi
  ${DONE} ;;
esac`;

Deno.test("a lens reviews what a remote worker made and repaired, on that machine, where the server cannot look", () =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan, base } = await readyToWork(repo, ITEM, {}, {
      path: checkout,
      worker: "builder",
    });
    await repo.runType("@swamp/factory/findings", "open", `${ITEM}-findings`, {
      settings: {
        requiredVerifiers: {
          plan: [],
          commit: [{ name: "conforming", type: LENS, checker: "conforming" }],
        },
      },
    });
    await repo.runType(LENS, "open", `${ITEM}-conforming`, {
      verifier: "conforming",
      prompt: "Does the commit do all of the plan, and nothing else?",
      model: "model-a",
      runner: { settings: { version: VERSION, auth: "cli" } },
      documents: ["plan"],
      workingDir: checkout,
    });
    await repo.workflow("stage", STAGE);
    // Only that machine has the CLI. The server's would fail the test.
    await placeAgent(repo.builder, AGENTS);
    await placeAgent(repo.dir, "exit 9");
    await repo.withRemote("role=builder", async (run) => {
      const { ok, output } = await run(
        ...["workflow", "run", "stage", "--input", `subject=${plan}`],
      );
      assert(ok, output);
    }, { hidden: join(repo.dir, "work") });

    assertEquals(await outcomeOf(repo, ITEM), {
      result: "pass",
      why: "1 passed",
    });
    assertEquals(await startsOf(repo.dir), 0);
    // Two commits and a review of each.
    assertEquals(await startsOf(repo.builder), 4);
    const head = await gitIn(checkout, "rev-parse", "HEAD");
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD~2"), base);
    const { subject } = await repo.data(ITEM, "subject-commit");
    assertStringIncludes(String(subject), head);
    const here = join(
      cacheOf(repo.builder),
      "swamp-factory/.swamp/agent-runner/bin/claude",
      VERSION,
    );
    const read = (name: string) => Deno.readTextFile(join(here, name));
    assertEquals(await read("reviewed"), "first\nsecond\n");
    assertStringIncludes(await read("prompt"), `This is ${plan}, between`);
    assertStringIncludes(await read("prompt"), "change tracked.txt");
    for (const dir of (await read("dirs")).trim().split("\n")) {
      assertStringIncludes(dir, "/copy-");
      assertEquals(await there(dir), false);
    }
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.paths, ["tracked.txt"]);
    // What the review cost is with the check, since no runner saved it.
    const check = await workOn(repo, ITEM, "commit", "check_run");
    assert(check, "The review left no evidence");
  }));
