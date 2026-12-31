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
import { assertLearnerConformance } from "../../../../_shared/testing/learner_conformance.ts";
import {
  LearnerHost,
  type MadeRelease,
  MARKER,
} from "../../../../_shared/testing/learner_host.ts";
import { idOf } from "../../../../_shared/testing/ledger_host.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { LearnedSchema, ProposalSchema } from "./_lib/factory_slot/learner.ts";
import { model } from "./learner_rules.ts";

const LOW = { items: "acme", minItems: 10, minBad: 3, minShare: 0.1 };
const passed: MadeRelease = { passed: ["security"] };
const reverted: MadeRelease = { ...passed, reports: ["reverted"] };

async function learner(settings: Record<string, unknown> = LOW) {
  const host = new LearnerHost(model, settings);
  await host.run("open");
  let runs = 0;
  const learn = async (args: Record<string, unknown> = {}) => {
    const run = `r${++runs}`;
    await host.run("learn", { run, ...args });
    const learned = LearnedSchema.parse(
      host.records.get(`learned-${run}`)?.attributes,
    );
    const proposals = learned.proposals.map(({ record }) =>
      ProposalSchema.parse(host.records.get(record)?.attributes)
    );
    return { ...learned, proposals };
  };
  /** Learns, and opens an item for all that comes of it. */
  const learnAndOpen = async () => {
    const learned = await learn();
    for (const { item } of learned.proposals) host.openItem(item);
    return learned;
  };
  return { host, learn, learnAndOpen };
}

const titles = ({ proposals }: { proposals: { title: string }[] }) =>
  proposals.map(({ title }) => title);

Deno.test("learner-rules: passes learner@1", async () => {
  await assertLearnerConformance({
    model,
    settings: LOW,
    otherSettings: { ...LOW, minItems: 5 },
    badSettings: [
      {},
      { ...LOW, items: "Acme" },
      { ...LOW, items: "acme-" },
      { ...LOW, items: "lease" },
      { ...LOW, items: "tuning" },
      { ...LOW, proposals: "acme-tuning" },
      { ...LOW, items: "acme-web", proposals: "acme" },
      { ...LOW, bad: [] },
      { ...LOW, minItems: 0 },
      { ...LOW, minShare: 10 },
      { ...LOW, most: 0 },
      { ...LOW, unknown: true },
    ],
  });
});

Deno.test("learner-rules: says what was counted, with the items behind it", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 12, 3, passed);
  await host.finish("acme-13", [{ ...passed, reports: ["reopened"] }]);
  await host.finish("acme-14", [{ reports: ["reverted"] }]);
  await host.finish("acme-15", [{ ...passed, reports: ["rating"] }]);
  const { settled, proposals: [proposal] } = await learn();
  assertEquals(settled, 15);
  assertEquals(
    proposal.title,
    'acme: the checker "security" passed 14 items, and 4 of them went bad',
  );
  assertEquals(proposal.details, {
    ...{ count: "passed", name: "security" },
    who: { name: "<item>-security", type: "@acme/filler", version: "3" },
    ...{ items: 14, bad: 4, share: 0.286 },
    badItems: {
      reopened: ["acme-13"],
      reverted: ["acme-1", "acme-2", "acme-3"],
    },
    ofAll: { items: 15, bad: 5 },
  });
  assertEquals(proposal.counted.length, 14);
  await host.run("show");
  const shown = host.records.get("view-main")?.attributes.proposals as object[];
  assertEquals(shown.length, 1);
  assert(!("counted" in shown[0]));
});

Deno.test("learner-rules: only work whose watch has ended counts", async () => {
  const { host, learn } = await learner();
  // The bad ones come early: these must not stand beside no good ones.
  await host.finishMany("acme", 10, 3, { ...passed, settled: false });
  const early = await learn();
  assertEquals([early.settled, early.proposals], [0, []]);
  assertEquals(early.waiting.count, 10);
  host.rows.length = 0;
  await host.finishMany("acme", 10, 3, passed);
  const late = await learn();
  assertEquals([late.settled, late.waiting.count], [10, 0]);
  assertEquals(late.proposals.length, 1);
});

Deno.test("learner-rules: nothing is proposed below a limit", async () => {
  const from = async (
    settings: Record<string, unknown>,
    items: number,
    bad: number,
  ) => {
    const { host, learn } = await learner({ items: "acme", ...settings });
    await host.finishMany("acme", items, bad, passed);
    return (await learn()).proposals.length;
  };
  // Without settings: 20 items, 3 bad ones, and one in ten.
  assertEquals(await from({}, 20, 3), 1);
  assertEquals(await from({}, 19, 3), 0);
  assertEquals(await from({}, 20, 2), 0);
  assertEquals(await from({}, 30, 3), 1);
  assertEquals(await from({}, 31, 3), 0);
  assertEquals(await from({ minShare: 0 }, 31, 3), 1);
});

Deno.test("learner-rules: an item backs a proposal about the same thing once", async () => {
  const { host, learnAndOpen } = await learner();
  await host.finishMany("acme-a", 10, 3, passed);
  const [first] = (await learnAndOpen()).proposals;
  assertEquals((await learnAndOpen()).proposals, []);
  await host.finishMany("acme-b", 9, 3, passed);
  assertEquals((await learnAndOpen()).proposals, []);
  await host.finish("acme-c", [passed]);
  const [second] = (await learnAndOpen()).proposals;
  assertEquals([second.details.items, second.details.bad], [10, 3]);
  assertEquals(second.counted.filter((id) => first.counted.includes(id)), []);
  assertEquals(second.item, first.item.replace(/1$/, "2"));
  // The same items still count for something else.
  await host.run("repin", { settings: { ...LOW, bad: ["rating"] } });
  await host.finishMany("acme-d", 10, 3, { passed: ["tests"] }, "rating");
  assertEquals((await learnAndOpen()).proposals.length, 1);
});

Deno.test("learner-rules: a run hands on the worst few, and the next the others", async () => {
  const { host, learn, learnAndOpen } = await learner();
  for (const [i, name] of ["a", "b", "c", "d", "e"].entries()) {
    await host.finishMany(`acme-${name}`, 10, 3 + i, { passed: [name] });
  }
  const first = await learn();
  assertEquals(
    titles(first).map((title) => title.match(/"(.)"/)?.[1]),
    ["e", "d", "c"],
  );
  assertEquals(first.leftOver.length, 2);
  // None has an item yet, so there is no room for more.
  const again = await learnAndOpen();
  assertEquals([titles(again), again.leftOver.length], [titles(first), 2]);
  const saved = [...host.records.keys()].filter((name) =>
    name.startsWith("proposal-")
  );
  assertEquals(saved.length, 3);
  const last = await learnAndOpen();
  assertEquals([titles(last).length, last.leftOver], [2, []]);
  assertEquals((await learnAndOpen()).proposals, []);
});

Deno.test("learner-rules: versions, models and kinds of checker are counted apart", async () => {
  const by = { kind: "rule", id: "lens", version: "3" };
  const receipt = { behavior: "lens", name: "run", version: 1 };
  const base = {
    ...{ verifier: "security", by },
    receipt: { ...receipt, type: "@acme/lens" },
  };
  for (
    const other of [
      { ...base, by: { ...by, version: "4" } },
      { ...base, by: { ...by, model: "opus" } },
      { ...base, by: { ...by, id: "other" } },
      { ...base, receipt: { ...receipt, type: "@acme/other" } },
    ]
  ) {
    const { host, learn } = await learner();
    await host.finishMany("acme-a", 9, 3, { passed: [base] });
    await host.finishMany("acme-b", 9, 3, { passed: [other] });
    assertEquals((await learn()).proposals, []);
    await host.finish("acme-c", [{ passed: [other] }]);
    const { proposals } = await learn();
    assertEquals(proposals.map(({ details }) => details.items), [10]);
  }
});

Deno.test("learner-rules: what could not be read is no pass, and no answer", async () => {
  const answers = [{ question: "lane", outcome: "fast" }];
  const release = { ...passed, answers, outcomes: { lane: "fast" } };
  for (
    const [source, counts] of [
      ["findings", ["answered"]],
      ["note-findings-commit", ["answered"]],
      ["decision", ["passed"]],
      ["item", []],
      ["evidence", ["answered", "passed"]],
    ] as const
  ) {
    const { host, learn } = await learner();
    await host.finishMany("acme", 10, 5, {
      ...release,
      unread: [{ source, why: "damaged" }],
    });
    const { proposals, unread } = await learn();
    assertEquals(
      proposals.map(({ details }) => details.count).toSorted(),
      [...counts],
      source,
    );
    assertEquals(unread.count, source === "evidence" ? 0 : 10, source);
  }
});

Deno.test("learner-rules: damaged records are named, and cost no other item", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 13, 5, passed);
  const damage = (item: string, start: string) => {
    const row = host.rows.find(({ modelName, name }) =>
      modelName === `${item}-outcome` && String(name).startsWith(start)
    )!;
    row.attributes = { subject: "nonsense" };
  };
  damage("acme-11", "judged-");
  damage("acme-12", "let-through-");
  host.rows.splice(
    host.rows.findIndex(({ modelName, name }) =>
      modelName === "acme-13-outcome" && String(name).startsWith("let-")
    ),
    1,
  );
  const { proposals, unread, settled } = await learn();
  assertEquals(proposals.map(({ details }) => details.items), [10]);
  assertEquals(unread.items, ["acme-11", "acme-12", "acme-13"]);
  assertEquals(settled, 12);
});

Deno.test("learner-rules: names that could be a stranger's text are not repeated", async () => {
  const long = "x".repeat(121);
  // The same as the name of whoever answered.
  for (const by of [{ id: MARKER }, { id: "a", model: MARKER }]) {
    const { host, learn } = await learner();
    await host.finishMany("acme", 10, 5, {
      passed: [{ verifier: "security", by: { kind: "agent", ...by } }],
    });
    assertEquals((await learn()).unread.count, 10);
    assert(!JSON.stringify([...host.records.values()]).includes(MARKER));
  }
  for (const bad of [`a\n${MARKER}`, "${{ vault.get('a') }}", "`rm`", long]) {
    const { host, learn } = await learner();
    await host.finishMany("acme", 10, 5, {
      ...passed,
      answers: [{ question: "lane", outcome: bad }],
      outcomes: { lane: bad },
    });
    const { proposals, unread } = await learn();
    assertEquals([proposals, unread.count], [[], 10]);
    assert(!JSON.stringify([...host.records.values()]).includes(bad));
  }
});

Deno.test("learner-rules: an answer counts when it stood, and no request for a person", async () => {
  const { host, learn } = await learner({ ...LOW, most: 9 });
  const answer = (outcome: string, id: string, more = {}) => ({
    ...{ question: "lane", outcome, by: { kind: "agent", id }, ...more },
  });
  await host.finishMany("acme", 10, 5, {
    answers: [
      answer("fast", "one"),
      answer("slow", "two"),
      answer("needs_person", "three"),
      answer("fast", "four", { answered: false }),
      answer("fast", "five", { kind: "override" }),
    ],
    outcomes: { lane: "fast" },
  });
  assertEquals(titles(await learn()), [
    'acme: the decider "one" answered "lane" with "fast" for 10 items, and 5 of them went bad',
  ]);
});

Deno.test("learner-rules: counts how often a person chose otherwise", async () => {
  const { host, learn } = await learner();
  const lane = (id: string, outcome: string) => ({
    ...{ question: "lane", outcome, by: { kind: "rule", id } },
  });
  for (let i = 1; i <= 10; i++) {
    const isOverridden = i <= 4;
    await host.finish(`acme-${i}`, [{
      answers: [lane("wrong", "fast"), lane("right", "slow")],
      outcomes: { lane: isOverridden ? "slow" : "fast" },
      overridden: isOverridden ? ["lane"] : [],
    }]);
  }
  const { proposals } = await learn();
  assertEquals(titles({ proposals }), [
    'acme: the decider "wrong" answered "lane" for 10 items, and 4 of them were overridden',
  ]);
  assertEquals(proposals[0].details.badItems, {
    overridden: ["acme-1", "acme-2", "acme-3", "acme-4"],
  });
});

Deno.test("learner-rules: work that was reverted, repaired and sent out again is one item", async () => {
  const { host, learn } = await learner({ ...LOW, minBad: 1 });
  // The first version's watch was cut short by the revert.
  const first = { reports: ["reverted"], settled: false };
  await host.finish("acme-0", [
    { ...first, passed: ["security", "tests"] },
    { passed: ["security"] },
  ]);
  await host.finishMany("acme", 9, 0, { passed: ["security", "tests"] });
  const { proposals } = await learn();
  assertEquals(
    proposals.map(({ details: { name, items, bad } }) => [name, items, bad]),
    [["security", 10, 1], ["tests", 10, 1]],
  );
  // The checker that passed only the repaired version did nothing wrong.
  const other = await learner({ ...LOW, minBad: 1 });
  await other.host.finish("acme-0", [first, passed]);
  await other.host.finishMany("acme", 9, 0, passed);
  assertEquals((await other.learn()).proposals, []);
});

Deno.test("learner-rules: an item made again under the same name is another one", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 9, 3, passed);
  await host.finish("acme-1", [passed], { id: idOf("another acme-1") });
  const { proposals: [{ details }] } = await learn();
  assertEquals([details.items, details.bad], [10, 3]);
});

Deno.test("learner-rules: looks only at the days asked for, by the end of the watch", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 10, 3, { ...passed, daysAgo: 40 });
  assertEquals((await learn({ days: 39 })).settled, 0);
  assertEquals((await learn({ days: 41 })).settled, 10);
});

Deno.test("learner-rules: a report after the watch still counts, until it was used", async () => {
  const { host, learn, learnAndOpen } = await learner();
  const again = async (item: string, release: MadeRelease) => {
    host.rows.splice(
      0,
      host.rows.length,
      ...host.rows.filter(({ modelName }) => modelName !== `${item}-outcome`),
    );
    await host.finish(item, [release]);
  };
  await host.finishMany("acme", 10, 2, passed);
  assertEquals((await learnAndOpen()).proposals, []);
  await again("acme-10", { ...passed, late: ["reverted"] });
  assertEquals((await learnAndOpen()).proposals.length, 1);
  for (const item of ["acme-7", "acme-8", "acme-9"]) {
    await again(item, { ...passed, late: ["reverted"] });
  }
  await host.finishMany("acme-new", 9, 0, passed);
  assertEquals((await learn()).proposals, []);
});

Deno.test("learner-rules: the last version of each kind has to be through its watch", async () => {
  const { host, learn } = await learner();
  for (let i = 1; i <= 10; i++) {
    await host.finish(`acme-${i}`, [
      { ...reverted, settled: false },
      { ...passed, kind: "image" },
    ]);
  }
  const { settled, waiting } = await learn();
  assertEquals([settled, waiting.count], [0, 10]);
});

Deno.test("learner-rules: a kill between two items hands on only the one not opened", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 10, 5, { passed: ["a", "b"] });
  const [one, two] = (await learn()).proposals;
  host.openItem(one.item);
  const again = async () => (await learn()).proposals.map(({ item }) => item);
  assertEquals(await again(), [two.item]);
  host.openItem(two.item);
  assertEquals(await again(), []);
});

Deno.test("learner-rules: a name that only begins like the factory's is not its own", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acmex", 10, 5, passed);
  assertEquals((await learn()).settled, 0);
});

Deno.test("learner-rules: what a person passed by hand names nobody", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 10, 5, {
    passed: [{
      ...{ verifier: "review", receipt: undefined },
      by: { kind: "person", id: "auth0|sam O'Neil" },
    }],
  });
  const { proposals: [{ details, title }] } = await learn();
  assertEquals(details.who, { name: "by hand" });
  assertEquals(
    title,
    'acme: "review", checked by hand, passed 10 items, and 5 of them went bad',
  );
  assert(!JSON.stringify([...host.records.values()]).includes("sam"));
});

Deno.test("learner-rules: a damaged proposal stops it, or its items would count again", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 10, 5, passed);
  const { proposals: [{ item }] } = await learn();
  host.records.get(`proposal-${item}`)!.attributes = { item };
  const error = await assertRejects(() => learn(), Error);
  assertEquals(errorCodeOf(error.message), "data_invalid");
});

Deno.test("learner-rules: an item that was opened half way is handed on again", async () => {
  for (const record of ["item-main", "_lifecycle"]) {
    const { host, learn } = await learner();
    await host.finishMany("acme", 10, 5, passed);
    const { proposals: [{ item }] } = await learn();
    host.openItem(item, { records: [record] });
    assertEquals((await learn()).proposals.map((one) => one.item), [item]);
    host.openItem(item);
    assertEquals((await learn()).proposals, []);
  }
});

Deno.test("learner-rules: nobody is blamed for what they did not let through", async () => {
  const lane = (outcome: string) => [{ question: "lane", outcome }];
  for (
    const [what, release] of [
      ["it failed the work", {
        passed: [{ verifier: "security", verdict: "fail" }],
      }],
      ["it asked for a person, and none came", {
        answers: lane("needs_person"),
        outcomes: { lane: "needs_person" },
      }],
      ["it asked for a person, who decided", {
        answers: lane("needs_person"),
        outcomes: { lane: "fast" },
        overridden: ["lane"],
      }],
      ["a person said the same", {
        answers: lane("fast"),
        outcomes: { lane: "fast" },
        overridden: ["lane"],
      }],
    ] as const
  ) {
    const { host, learn } = await learner();
    await host.finishMany(
      "acme",
      10,
      5,
      structuredClone(release) as MadeRelease,
    );
    const { settled, proposals } = await learn();
    assertEquals([settled, titles({ proposals })], [10, []], what);
  }
});

Deno.test("learner-rules: a new prefix for proposals leaves the earlier ones alone", async () => {
  const { host, learn, learnAndOpen } = await learner({ ...LOW, most: 1 });
  await host.finishMany("acme-a", 10, 5, passed);
  const [first] = (await learnAndOpen()).proposals;
  await host.run("repin", { settings: { ...LOW, most: 1, proposals: "tune" } });
  assertEquals((await learn()).proposals, []);
  await host.finishMany("acme-b", 10, 5, { passed: ["tests"] });
  const { proposals, leftOver } = await learnAndOpen();
  assertEquals([proposals.length, leftOver], [1, []]);
  assert(proposals[0].item.startsWith("tune-"));
  assert(first.item.startsWith("tuning-"));
  // One that waits is handed on under the name it has.
  await host.finishMany("acme-c", 10, 5, { passed: ["scan"] });
  const [waits] = (await learn()).proposals;
  await host.run("repin", { settings: { ...LOW, most: 1, proposals: "t" } });
  assertEquals((await learn()).proposals.map(({ item }) => item), [waits.item]);
});

Deno.test("learner-rules: fewer at a time names the ones that wait longer", async () => {
  const { host, learn } = await learner();
  await host.finishMany("acme", 10, 5, { passed: ["a", "b", "c"] });
  const all = titles(await learn());
  assertEquals(all.length, 3);
  await host.run("repin", { settings: { ...LOW, most: 1 } });
  const { proposals, leftOver } = await learn();
  assertEquals([...titles({ proposals }), ...leftOver], all);
  assertEquals(proposals.length, 1);
});

Deno.test("learner-rules: an item whose last version is still watched waits", async () => {
  const { host, learn } = await learner();
  for (let i = 1; i <= 10; i++) {
    await host.finish(`acme-${i}`, [
      passed,
      { ...(i <= 5 ? reverted : passed), settled: false },
    ]);
  }
  const { settled, proposals, waiting } = await learn();
  assertEquals([settled, proposals, waiting.count], [0, [], 10]);
});

Deno.test("learner-rules: an item of which one version cannot be read is no good one", async () => {
  const lane = {
    answers: [{ question: "lane", outcome: "fast" }],
    outcomes: { lane: "fast" },
  };
  for (
    const [source, good] of [["findings", passed], ["decision", lane]] as const
  ) {
    const { host, learn } = await learner({ ...LOW, minBad: 1 });
    const bad = { ...good, reports: ["reverted"], settled: false };
    await host.finish("acme-0", [
      { ...bad, unread: [{ source, why: "damaged" }] },
      good,
    ]);
    await host.finishMany("acme", 9, 1, good);
    assertEquals((await learn()).proposals, []);
    await host.finish("acme-10", [good]);
    const { proposals: [{ details }] } = await learn();
    assertEquals([details.items, details.bad], [10, 1]);
  }
});

Deno.test("learner-rules: no two proposals of a run have the same title", async () => {
  const { host, learn } = await learner();
  const by = { kind: "agent", id: "lens", model: "opus[1m]" };
  await host.finishMany("acme-a", 10, 5, {
    passed: [{ verifier: "security", by: { ...by, version: "3" } }],
  });
  await host.finishMany("acme-b", 10, 5, {
    passed: [{ verifier: "security", by: { ...by, version: "4" } }],
  });
  const text =
    'acme: the checker "security" passed 10 items, and 5 of them went bad';
  assertEquals(titles(await learn()), [
    `${text} (lens, @acme/filler, 3, opus[1m])`,
    `${text} (lens, @acme/filler, 4, opus[1m])`,
  ]);
});
