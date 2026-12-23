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

const item = "demo-1";
const ledger = `${item}-decision`;
const ORACLE = "@demo/oracle";

async function stands(repo: Repo, subject: string) {
  await repo.run(ledger, "outcome", { question, subject });
  const { outcome, source, attempts, why } = await repo.data(
    ledger,
    "outcome-main",
  );
  return { outcome, source, attempts, why: String(why) };
}

Deno.test("asking an AI again never makes it surer", async () => {
  await Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    const ask = (about: string, outcome: string, confidence: number) =>
      repo.runType(ORACLE, "decide", `${item}-oracle`, {
        outcome,
        confidence,
        question,
        subject: about,
      });
    for (const confidence of [0.7, 0.85, 0.99]) {
      await ask(subject, "yes", confidence);
    }
    const doubtful = await stands(repo, subject);
    assertEquals([doubtful.outcome, doubtful.attempts], ["needs_person", 3]);
    assert(doubtful.why.includes("confidence 0.7"), doubtful.why);
    await repo.refused(item, "demo_automate", {}, SHUT);

    const next = await repo.advance(item, "plan", "v2");
    await ask(next, "no", 0.99);
    await ask(next, "yes", 0.99);
    const torn = await stands(repo, next);
    assertEquals(torn.outcome, "needs_person");
    assert(torn.why.includes("different answers"), torn.why);
    await repo.refused(item, "demo_automate", {}, SHUT);

    // A new round on the same plan starts afresh.
    await repo.run(item, "advance", {
      kind: "plan",
      digest: "v2",
      newRound: true,
    });
    const { subject: round } = await repo.data(item, "subject-plan");
    await ask(String(round), "yes", 0.99);
    await repo.run(item, "demo_automate");
  });
});

Deno.test("a rule answers once it has its input, and callers cannot choose it", async () => {
  await Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    const ask = (about: string, inputs?: Record<string, unknown>) =>
      repo.run(`${item}-rules`, "decide", {
        question,
        subject: about,
        ...(inputs ? { inputs } : {}),
      });
    await ask(subject);
    const open = await stands(repo, subject);
    assertEquals([open.source, open.attempts], ["none", 1]);
    assert(open.why.includes("did not answer"), open.why);
    await ask(subject, { lines: 20 });
    assertEquals((await stands(repo, subject)).outcome, "yes");

    await ask(subject, { lines: 700 });
    const chosen = await stands(repo, subject);
    assertEquals(chosen.outcome, "needs_person");
    assert(chosen.why.includes("for different inputs"), chosen.why);
    await repo.refused(item, "demo_automate", {}, SHUT);

    await repo.refused(
      `${item}-rules`,
      "decide",
      { question, subject, inputs: { lines: 20, api_key: "k" } },
      "leave api_key out",
    );
    assertEquals((await stands(repo, subject)).attempts, 3);
  });
});

Deno.test("a decider that is away keeps its veto", async () => {
  await Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    const oracle = (settings: Record<string, unknown>) =>
      repo.runType(ORACLE, "decide", `${item}-oracle`, {
        outcome: "yes",
        confidence: 0.97,
        question,
        subject,
        ...settings,
      });
    await repo.run(`${item}-rules`, "decide", {
      question,
      subject,
      inputs: { lines: 20 },
    });
    await oracle({ unavailable: true });
    const { missing, attempts } = await repo.summary(item, "decision", "plan");
    assertEquals([missing, attempts], [[question], { [question]: 2 }]);
    await repo.refused(item, "demo_automate", {}, SHUT);
    await oracle({ unavailable: false });
    await repo.run(item, "demo_automate");
  });
});

Deno.test("an item that is put back to work keeps its answer", async () => {
  await Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    await repo.run(`${item}-rules`, "decide", {
      question,
      subject,
      inputs: { lines: 20 },
    });
    await repo.run(item, "demo_stalled");
    await repo.run(item, "demo_resume");
    await repo.run(item, "demo_automate");
    assertEquals((await stands(repo, subject)).attempts, 1);
  });
});

Deno.test("an override goes by who signed in, not by who they say they are", async () => {
  await Repo.with(async (repo) => {
    const subject = await openForDecision(
      repo,
      item,
      undefined,
      'actor.initiatedBy in ["user:sam"]',
    );
    await repo.serve({ sam: ledger, bot: ledger }, async (as) => {
      const override = (who: string) =>
        as(who, ledger, "override", {
          subject,
          question,
          outcome: "yes",
          reason: "I read it",
          by: { kind: "person", id: "sam" },
        });
      const claimed = await override("bot");
      assert(!claimed.ok, claimed.output);
      assert(claimed.output.includes("[factory:not_allowed]"), claimed.output);
      const { ok, output } = await override("sam");
      assert(ok, output);
    });
    const { overridden } = await repo.summary(item, "decision", "plan");
    assertEquals(overridden, [question]);
  });
});

Deno.test("the README's stage asks only while nobody has answered", async () => {
  const readme = await Deno.readTextFile(
    new URL("../ledgers/decision/README.md", import.meta.url),
  );
  const stage = readme.match(/```yaml\n(inputs:\n[\s\S]*?)```/)![1];
  await Repo.with(async (repo) => {
    const subject = await openForDecision(repo, item);
    await repo.workflow("triage", stage);
    // Asked once before, when it could not answer.
    await repo.run(`${item}-rules`, "decide", { question, subject });
    for (let start = 0; start < 2; start++) {
      await repo.must(
        ...["workflow", "run", "triage", "--input", `item=${item}`],
        ...["--input", `subject=${subject}`],
      );
      const { source, attempts } = await repo.data(ledger, "outcome-main");
      assertEquals([source, attempts], ["decider", 2]);
    }
    await repo.run(item, "demo_automate");
  });
});
