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
import type { z } from "zod";
import { errorCodeOf } from "../lib/errors.ts";
import { LearnedSchema, ProposalSchema } from "../slot_lib/learner.ts";
import type { LedgerModel } from "./ledger_host.ts";
import { LearnerHost, MARKER } from "./learner_host.ts";
import { assertNeverMasked } from "./masked.ts";

/** What the suite needs to know about a learner to test it. */
export interface LearnerCase {
  model: LedgerModel;
  /**
   * Valid settings to learn from items named acme-..., and to propose
   * something when a checker passed 10 of them and 5 were reverted, and
   * nothing when none was. When two checkers passed them, it proposes two
   * things.
   */
  settings: Record<string, unknown>;
  /** Other valid ones. */
  otherSettings: Record<string, unknown>;
  /** Settings the learner refuses. */
  badSettings: Record<string, unknown>[];
}

type Learned = z.infer<typeof LearnedSchema>;

async function refusal(run: Promise<unknown>): Promise<string | undefined> {
  try {
    await run;
    return undefined;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/** Runs `learner@1`. Each failure names the rule it broke, as `repeat: ...`. */
export async function assertLearnerConformance(
  test: LearnerCase,
): Promise<void> {
  const learned = (host: LearnerHost, run: string): Learned => {
    const record = host.records.get(`learned-${run}`);
    assert(record, `learned: it saved no "learned-${run}"`);
    return LearnedSchema.parse(record.attributes);
  };
  const learn = async (host: LearnerHost, run: string) => {
    await host.run("learn", { run });
    return learned(host, run);
  };
  const fresh = async (bad = 5, passed = ["security"], settled = true) => {
    const host = new LearnerHost(test.model, test.settings);
    await host.finishMany("acme", 10, bad, { passed, settled });
    await host.run("open");
    return host;
  };
  const proposalsOf = (host: LearnerHost) =>
    [...host.records.values()].filter(({ name }) =>
      name.startsWith("proposal-")
    ).map(({ attributes }) => ProposalSchema.parse(attributes));

  // methods: the ones every workflow can count on.
  for (const name of ["open", "learn", "repin", "show"]) {
    assert(test.model.methods[name], `methods: there is no "${name}"`);
  }

  // names: swamp fills an argument nobody gave from the setting of that name.
  for (const [name, method] of Object.entries(test.model.methods)) {
    const { shape } = method.arguments as unknown as { shape: object };
    for (const argument of Object.keys(shape)) {
      assert(
        !Object.hasOwn(test.settings, argument),
        `names: ${name} takes "${argument}", which is also a setting`,
      );
    }
  }

  // open: nothing is learned before it, and it takes its settings once.
  {
    const host = new LearnerHost(test.model, test.settings);
    await host.finishMany("acme", 10, 5, { passed: ["security"] });
    assert(
      await refusal(host.run("learn", { run: "r1" })),
      "open: it learned before it was opened",
    );
    assertEquals(host.records.size, 0, "open: a refused run saved data");
    await host.run("open");
    await host.run("open");
    host.settings = test.otherSettings;
    assertEquals(
      errorCodeOf(await refusal(host.run("open")) ?? ""),
      "already_open",
      "open: replaced settings that were in use",
    );
    await host.run("repin", { settings: test.otherSettings });
    await host.run("open");
    for (const settings of test.badSettings) {
      const bad = await refusal((async () => {
        await new LearnerHost(test.model, settings).run("open");
      })());
      assert(bad, `open: accepted ${JSON.stringify(settings)}`);
      assert(
        await refusal(host.run("repin", { settings })),
        `repin: accepted ${JSON.stringify(settings)}`,
      );
    }
  }

  // proposes: what it finds is saved, handed on, and nothing else is touched.
  {
    const host = await fresh();
    const { proposals, settled } = await learn(host, "r1");
    assertEquals(proposals.length, 1, "proposes: expected one proposal");
    assertEquals(settled, 10, "proposes: it does not say what it looked at");
    const [{ item, title, record }] = proposals;
    const [saved] = proposalsOf(host);
    assertEquals(
      [record, saved?.item, saved?.title],
      [`proposal-${item}`, item, title],
      "proposes: the proposal was not saved as it was handed on",
    );
    assert(saved.counted.length > 0, "proposes: it names no item behind it");
    assertEquals(host.called, [], "reads: it called something");
    const text = JSON.stringify([...host.records.values()]);
    assert(!text.includes(MARKER), "words: it repeats a stranger's text");
  }

  // quiet: nothing went bad, or nobody knows yet whether it did.
  for (
    const [what, bad, settled] of [
      ["work that went well", 0, true],
      ["work that is still watched", 5, false],
    ] as const
  ) {
    const host = await fresh(bad, ["security"], settled);
    assertEquals(
      (await learn(host, "r1")).proposals,
      [],
      `quiet: it proposes something about ${what}`,
    );
  }
  {
    const host = await fresh(0);
    await host.finishMany("other", 10, 5, { passed: ["security"] });
    for (let i = 1; i <= 10; i++) {
      const release = { reports: ["reverted"], passed: ["security"] };
      await host.finish(`acme-far-${i}`, [release], { namespace: "far" });
    }
    assertEquals(
      (await learn(host, "r1")).proposals,
      [],
      "quiet: it learned from items that are not its own",
    );
  }

  // repeat: handed on until its item is open, and then never again.
  {
    const host = await fresh();
    const { proposals } = await learn(host, "r1");
    assertEquals(
      (await learn(host, "r2")).proposals,
      proposals,
      "repeat: a proposal without an item was not handed on again as it was",
    );
    assertEquals(proposalsOf(host).length, 1, "repeat: it was proposed twice");
    host.openItem(proposals[0].item, { namespace: "far" });
    assertEquals(
      (await learn(host, "r3")).proposals,
      proposals,
      "repeat: it took another repository's item for its own",
    );
    host.openItem(proposals[0].item);
    assertEquals(
      (await learn(host, "r4")).proposals,
      [],
      "repeat: the same items led to a second proposal",
    );
    // Ten new ones are a reason to say it again, under another name.
    await host.finishMany("acme-new", 10, 5, { passed: ["security"] });
    const { proposals: [again] } = await learn(host, "r5");
    assert(again, "repeat: it never proposes the same thing again");
    assert(
      again.item !== proposals[0].item,
      "repeat: a new proposal has the name of an earlier one",
    );
  }

  // killed: stopped before any of its writes, the next run comes to the same.
  {
    const plain = await fresh(5, ["security", "tests"]);
    const { proposals } = await learn(plain, "r1");
    assertEquals(proposals.length, 2, "killed: expected two proposals");
    const names = proposals.map(({ item }) => item).toSorted();
    for (let nth = 1;; nth++) {
      const host = await fresh(5, ["security", "tests"]);
      host.writes = 0;
      host.killBefore = nth;
      const died = await refusal(host.run("learn", { run: "r1" }));
      host.killBefore = Infinity;
      const again = await learn(host, "r2");
      assertEquals(
        [
          again.proposals.map(({ item }) => item).toSorted(),
          proposalsOf(host).map(({ item }) => item).toSorted(),
        ],
        [names, names],
        `killed: before write ${nth}, trying again came to something else`,
      );
      if (!died) {
        assert(nth > 3, "killed: it saves in fewer steps than this can test");
        break;
      }
    }
  }

  // masked: a setting that holds a secret is refused, not saved as ***.
  await assertNeverMasked({
    model: test.model,
    settings: test.settings,
    given: "created",
  });
}
