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
import { Triage } from "./process/triage_set_up.ts";

const item = "demo-1";
const ledger = `${item}-decision`;
const ai = `${item}-oracle`;
const rules = `${item}-rules`;
const ORACLE = "@demo/oracle";
const RULES = "@swamp/factory/decider-rules";

const ask = (repo: Repo, subject: string, outcome: string, name = ai) =>
  repo.runType(ORACLE, "decide", name, {
    ...{ outcome, confidence: 0.99, question, subject },
  });
const shut = (repo: Repo) => repo.refused(item, "demo_automate", {}, SHUT);
const remove = (repo: Repo, name: string) =>
  repo.must("behavior", "delete", name, "--force");
async function stands(repo: Repo, subject: string) {
  await repo.run(ledger, "outcome", { question, subject });
  const { outcome, source, why } = await repo.data(ledger, "outcome-main");
  return { outcome, source, why: String(why) };
}

Deno.test("the yes of an AI that was deleted opens nothing, until the new one says so", () =>
  Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    await ask(repo, subject, "yes");
    await repo.run(ledger, "summary", { subject });
    assertEquals((await stands(repo, subject)).outcome, "yes");

    await remove(repo, ai);
    await repo.run(ledger, "summary", { subject });
    await shut(repo);
    const gone = await stands(repo, subject);
    assertEquals(gone.source, "none");
    assert(gone.why.includes("If it was deleted or renamed"), gone.why);

    await repo.runType(ORACLE, "open", ai, { outcome: "yes", confidence: 1 });
    await repo.run(ledger, "summary", { subject });
    await shut(repo);
    const taken = (await stands(repo, subject)).why;
    assert(taken.startsWith(`another behavior has the name ${ai} now`), taken);
    await ask(repo, subject, "yes");
    await repo.run(item, "demo_automate");
  }));

Deno.test("the no of an AI counts against the one that took its name", () =>
  Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    await ask(repo, subject, "no");
    await repo.rename(ai, `${item}-old`);
    await ask(repo, subject, "yes");
    const { outcome, why } = await stands(repo, subject);
    assertEquals([outcome, why], [
      "needs_person",
      `${ai} gave different answers than were given before: no, yes`,
    ]);
    await shut(repo);
  }));

Deno.test("rules that were renamed after they could not answer decide", () =>
  Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    await repo.run(rules, "decide", { question, subject });
    await repo.rename(rules, `${item}-rules2`);
    await repo.run(`${item}-rules2`, "decide", {
      ...{ question, subject, inputs: { lines: 5 } },
    });
    // A repin leaves it who it is, and keeps what it said.
    await repo.repin(`${item}-rules2`, {
      questions: {
        [question]: [{
          name: "none",
          outcome: "no",
          when: { never: { check: "false" } },
        }],
      },
    });
    await repo.run(ledger, "summary", { subject });
    await repo.run(item, "demo_automate");
  }));

Deno.test("the README's stage asks an AI that took another's name", () =>
  Triage.with(async (triage) => {
    const { repo } = triage;
    const acme = "acme-1";
    const subject = await triage.open(acme, { ai: { outcome: "new" } });
    const now = async () => {
      const { outcome, source } = await triage.decide(acme, subject, "action");
      return [outcome, source];
    };
    assertEquals(await now(), ["new", "decider"]);
    await remove(repo, `${acme}-ai`);
    await repo.create(ORACLE, `${acme}-ai`, {
      ...{ outcome: "new", confidence: 0.96 },
    });
    const before = await triage.outcome(acme, subject, "action");
    assertEquals(before.source, "none");
    assertEquals(await now(), ["new", "decider"]);

    // So are rules, whose word comes before the AI's.
    await repo.rename(`${acme}-rules`, `${acme}-rules-old`);
    await repo.create(RULES, `${acme}-rules`, triage.rules);
    const open = await triage.outcome(acme, subject, "action");
    assertEquals(open.source, "none");
    assertEquals(await now(), ["new", "decider"]);
  }));
