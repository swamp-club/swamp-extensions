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
import { Repo } from "./harness.ts";
import { openForDecision, question, SHUT } from "./process/decision_set_up.ts";

Deno.test("an AI that is away or unsure keeps the gate shut, until a person decides", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-decision`;
    const decider = `${item}-oracle`;
    const subject = await openForDecision(repo, item);
    const ask = async (settings: Record<string, unknown>) => {
      const all = { outcome: "yes", confidence: 0.97, ...settings };
      const inputs = Object.entries({ question, subject, ...all }).flatMap((
        [name, value],
      ) => ["--input", `${name}:json=${JSON.stringify(value)}`]);
      // By its type, as a workflow would, with the settings of this run.
      await repo.must(
        ...["behavior", "run", "@demo/oracle", "decide", decider],
        ...inputs,
      );
      return (await repo.summary(item, "decision", "plan")).outcomes;
    };
    const person = { [question]: "needs_person" };
    assertEquals(await ask({ unavailable: true }), person);
    await repo.refused(item, "demo_automate", {}, SHUT);
    assertEquals(await ask({ confidence: 0.6 }), person);
    await repo.refused(item, "demo_automate", {}, SHUT);

    await repo.run(ledger, "override", {
      subject,
      question,
      outcome: "yes",
      reason: "I read it",
    });
    // Asked again: what the person decided stands, and so does the history.
    await ask({ unavailable: true });
    await repo.run(ledger, "show");
    const { subjects } = await repo.data(ledger, "view-main") as {
      subjects: { entries: Record<string, unknown>[] }[];
    };
    const [override, away] = subjects[0].entries;
    const [{ confidence, by }] = override.replaced as Record<string, unknown>[];
    assertEquals([confidence, by], [
      0.6,
      { kind: "agent", id: decider, model: "oracle-1" },
    ]);
    assertEquals([away.outcome, away.reason], [
      "needs_person",
      "503 from the model",
    ]);
    await repo.run(item, "demo_automate");
  });
});

Deno.test("a workflow reads an AI's outcome and goes on", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-4";
    const subject = await openForDecision(repo, item);
    await repo.create("@demo/oracle", `${item}-sure`, {
      outcome: "yes",
      confidence: 0.97,
    });
    await repo.workflow(
      "decide",
      `jobs:
  - name: decide
    steps:
      - name: ask
        task:
          type: behavior
          behavior: ${item}-sure
          methodName: decide
          inputs: { question: ${question}, subject: "${subject}" }
      - name: read
        dependsOn:
          - step: ask
            condition: { type: succeeded }
        task:
          type: behavior
          behavior: ${item}-decision
          methodName: outcome
          inputs: { question: ${question}, subject: "${subject}" }
      - name: go
        dependsOn:
          - step: read
            condition: { type: succeeded }
        guard: \${{ steps.read.outputs.outcome != 'yes' }}
        task: { type: behavior, behavior: ${item}, methodName: demo_automate }
`,
    );
    await repo.must("workflow", "run", "decide");
    await repo.run(item, "show");
    assertEquals((await repo.data(item, "view-main")).state, "building");
    const run = await repo.must("data", "list", `${item}-sure`, "--json");
    assert(run.includes("run-safe_to_automate-"));
  });
});
