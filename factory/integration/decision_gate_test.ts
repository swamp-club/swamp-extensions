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
import { Repo } from "./harness.ts";
import { openForDecision, question, SHUT } from "./process/decision_set_up.ts";

Deno.test("a gate opens on what a rule decided about this version", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-decision`;
    const subject = await openForDecision(repo, item);
    const shut = () => repo.refused(item, "demo_automate", {}, SHUT);
    const ask = (args: Record<string, unknown>) =>
      repo.run(`${item}-rules`, "decide", { question, subject, ...args });
    await repo.run(ledger, "summary", { subject });
    await shut(); // nobody was asked
    await ask({ inputs: { lines: 700 } });
    await shut();
    await repo.run(ledger, "outcome", { subject, question });
    const stands = await repo.data(ledger, "outcome-main");
    assertEquals(
      [stands.outcome, stands.source, stands.blockers],
      ["needs_person", "decider", [
        { rule: "small", name: "lines", value: 700 },
        { rule: "docs", name: "docs", value: null },
      ]],
    );
    await ask({}); // the rule cannot read what it was not given
    await repo.run(ledger, "outcome", { subject, question });
    const same = await repo.data(ledger, "outcome-main");
    assertEquals([same.outcome, same.attempts], ["needs_person", 2]);
    assertEquals((same.unanswered as unknown[]).length, 1);
    await shut();

    await repo.run(item, "set_field", { name: "area", value: "docs" });
    await ask({ inputs: { lines: 700 } });
    assertEquals((await repo.summary(item, "decision", "plan")).outcomes, {
      [question]: "yes",
    });
    const next = await repo.advance(item, "plan", "v2");
    await shut(); // it was about the last version
    await repo.refused(
      `${item}-rules`,
      "decide",
      { question, subject },
      "[factory:subject_not_current]",
    );
    await ask({ subject: next, inputs: { lines: 20 } });
    await repo.run(item, "demo_automate");
  });
});
