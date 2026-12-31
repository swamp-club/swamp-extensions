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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { join } from "@std/path";
import {
  assertNextConformance,
  assertProcessConformance,
} from "../_shared/testing/process_conformance.ts";
import { BUG, filesInReadme, filesOf, Repo } from "./harness.ts";
import { FAIL, PASS } from "./reference/set_up.ts";

/** Who swamp says runs the commands of this test. */
async function me(repo: Repo, item: string): Promise<string> {
  const { createdBy } = await repo.data(item, "item-main");
  return (createdBy as { initiatedBy: string }).initiatedBy;
}

Deno.test("the README's process loads as written and gates an item", async () => {
  const files = await filesInReadme();
  assertEquals(Object.keys(files), [
    "acme_process.ts",
    "acme_stages.ts",
    "acme_next.ts",
  ]);
  await Repo.with(async (repo) => {
    const { extension, workingStates, nonWorkingStages } = await import(
      `file://${join(repo.dir, "extensions/models/acme_process.ts")}`
    );
    assertProcessConformance(
      { lifecycle: extension.lifecycle, workingStates, nonWorkingStages },
      "acme",
    );
    const { extension: stages } = await import(
      `file://${join(repo.dir, "extensions/models/acme_next.ts")}`
    );
    await assertNextConformance(extension, stages.methods[0].acme_next);

    const item = "acme-42";
    const ledger = `${item}-findings`;
    await repo.create("@swamp/factory/item", item);
    await repo.create("@swamp/factory/findings", ledger);
    await repo.run(item, "open", { title: "Fix it" });
    await repo.run(ledger, "open", {
      settings: { requiredVerifiers: { plan: ["security"] } },
    });
    const check = (subject: string, verdict: string, findings: unknown[]) =>
      repo.run(ledger, "record", {
        subject,
        verifier: "security",
        verdict,
        findings,
      });
    const CLEAN = "The plan needs clean checks";
    const approval = `${item}-approval`;
    // This serve-less test takes the word of who runs it.
    await repo.create("@swamp/factory/approval", approval, {
      people: { me: [await me(repo, item)] },
      approvals: { plan: { owner: { from: ["me"] } } },
      signIn: "not_checked",
    });
    const ask = (subject: string) => repo.run(approval, "ask", { subject });

    const v1 = await repo.advance(item, "plan", "v1");
    await check(v1, "fail", [BUG]);
    await ask(v1);
    await repo.refused(item, "acme_planned", {}, CLEAN);
    const v2 = await repo.advance(item, "plan", "v2");
    await check(v2, "pass", []);
    // Nobody was asked about this version yet.
    await repo.refused(item, "acme_planned", {}, CLEAN);
    await ask(v2);
    await repo.run(item, "acme_planned");
    // The plan cannot change while a person looks at it.
    await repo.refused(
      item,
      "advance",
      { kind: "plan", digest: "v3" },
      '"advance" cannot run',
    );
    await repo.refused(item, "acme_approve", {}, CLEAN);
    await repo.refused(item, "acme_reject", {}, "Nobody rejected the plan.");
    await repo.run(approval, "answer", {
      ...{ subject: v2, approval: "owner", answer: "rejected" },
    });
    await repo.refused(item, "acme_approve", {}, CLEAN);
    await repo.run(item, "acme_reject");
    // The same version is not asked about twice.
    await repo.refused(item, "acme_planned", {}, CLEAN);
    const v3 = await repo.advance(item, "plan", "v3");
    await check(v3, "pass", []);
    await ask(v3);
    await repo.run(item, "acme_planned");
    await repo.run(item, "acme_replan");
    await repo.run(item, "acme_planned");
    await repo.run(approval, "answer", {
      ...{ subject: v3, approval: "owner", answer: "approved" },
    });
    // Approved, and still shut: no server checked who answered.
    const { state, unchecked } = await repo.summary(item, "approval", "plan");
    assertEquals([state, unchecked], ["approved", true]);
    await repo.refused(item, "acme_approve", {}, CLEAN);

    // An item the process does not cover runs no stage unguarded.
    await repo.create("@swamp/factory/item", "other-1");
    await repo.refused("other-1", "acme_ship", {}, "No process applies");
  }, files);
});

Deno.test("the README's example takes an item past its gate as written", async () => {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  const example = readme.match(/^```sh\n(# Open the item[\s\S]*?)^```$/m)?.[1];
  assert(example, "the README has no example");
  // The gate is its last command, and what comes before "Say which" sets up.
  const again = example.slice(example.indexOf("# Say which"));
  assert(again.startsWith("# Say which") && again.includes("acme_planned"));

  // It names the real runner's type, and gets a stand-in instead of a model.
  const { "fake_runner.ts": runner } = await filesOf(
    "reference",
    "fake_runner.ts",
  );
  const standIn = runner.replace("@demo/runner", "@swamp/agent-runner")
    .replace(
      "answers: z.string()",
      `version: z.string(), auth: z.literal("cli"), provider: z.literal("claude"),
       answers: z.string().default("answer.json")`,
    );
  await Repo.with(async (repo) => {
    const write = (name: string, text: string) =>
      Deno.writeTextFile(join(repo.dir, name), text);
    const state = async () => {
      await repo.run("acme-42", "summary");
      return (await repo.data("acme-42", "summary-main")).state;
    };
    await write("plan.md", "Add the page. Rollback: remove it.\n");
    await write("answer.json", JSON.stringify(FAIL));
    await assertRejects(
      () => repo.sh(example),
      Error,
      "The plan needs clean checks",
    );
    assertEquals(await state(), "planning");
    assertEquals(
      (await repo.data("acme-42-findings", "outcome-main")).why,
      "acme-42-security found 1 blocking",
    );
    await write("plan.md", "Add the page, safely. Rollback: remove it.\n");
    await write("answer.json", JSON.stringify(PASS));
    await repo.sh(again);
    assertEquals(await state(), "approving");
  }, { ...await filesInReadme(), "agent_runner.ts": standIn });
});
