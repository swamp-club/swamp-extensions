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
/** An item goes through its stages with no `swamp serve`. */
import { assert, assertEquals } from "@std/assert";
import { fromFileUrl, join } from "@std/path";
import {
  DRIVE,
  hold,
  ITEM,
  letGo,
  lines,
  next,
  reviewing,
  withStages,
} from "./drive/set_up.ts";
import { filesOf, Repo, until } from "./harness.ts";
import { openForDecision, question, SHUT } from "./process/decision_set_up.ts";

/**
 * A folder with an older `factory`, such as what `git archive` makes of a
 * release. These tests need one, and are skipped without it.
 */
const OLDER = Deno.env.get("FACTORY_TEST_OLDER_KIT");
const FACTORY = fromFileUrl(new URL("../", import.meta.url));
const PARTS = [
  ...["item", "findings", "evidence", "decision", "plan", "lease", "signals"]
    .map((name) => `ledgers/${name}`),
  ...["ledgers/outputs", "workflows"],
];

/** Has the repo use the kit in one folder instead of the one in another. */
async function change(repo: Repo, from: string, to: string): Promise<void> {
  for (const part of PARTS) {
    await repo.must("extension", "source", "rm", join(from, part));
    await repo.must("extension", "source", "add", join(to, part));
  }
}
const older = () => join(OLDER!, "factory");

/** The same record, without the times. */
const timeless = (record: Record<string, unknown>) =>
  JSON.parse(
    JSON.stringify(record).replaceAll(/"\d{4}-\d\d-\d\dT[^"]*Z"/g, '"time"')
      .replaceAll(/"(user|runId|id)":"[^"]*"/g, '"$1":"any"'),
  );

/** What a stage of the lease README, which claims nothing, leaves behind. */
async function unclaimed(isOlder: boolean, served: boolean) {
  const readme = await Deno.readTextFile(
    join(isOlder ? older() : FACTORY, "ledgers/lease/README.md"),
  );
  const text = readme.match(/^```yaml\n(inputs:[\s\S]*?)^```$/m)![1];
  const left: unknown[] = [text];
  await Repo.with(async (repo) => {
    if (isOlder) await change(repo, FACTORY, older());
    await repo.workflow("stage", text);
    for (
      const [item, fails] of [["acme-1", false], ["acme-2", true]] as const
    ) {
      const lease = `lease-${item}`;
      await repo.create("@swamp/factory/item", item, { leases: [lease] });
      await repo.run(item, "open", { title: "Fix it" });
      const subject = await repo.advance(item, "plan", "v1");
      await repo.create("@acme/coder", `${item}-coder`, { fails });
      const run = ["workflow", "run", "stage", "--input", `item=${item}`];
      const twice = async (go: () => Promise<boolean>) => {
        left.push(await go());
        for (const name of ["lease-main", "turn-1"]) {
          left.push(timeless(
            await repo.data(lease, name).catch(() => ({ none: name })),
          ));
        }
        left.push(timeless(await repo.summary(item, lease, "plan")));
        // Again, while somebody else has the workspace.
        await repo.run(lease, "acquire", { subject });
        left.push((await repo.swamp(...run)).ok);
        left.push(timeless(await repo.data(lease, "lease-main")));
      };
      if (served) {
        const ok = Promise.withResolvers<boolean>();
        await repo.crashing(async ({ client }) =>
          ok.resolve((await client(...run).status).success)
        );
        await twice(() => ok.promise);
      } else await twice(async () => (await repo.swamp(...run)).ok);
      left.push(
        await Deno.readTextFile(join(repo.dir, "work", item, "log"))
          .catch(() => "none"),
      );
    }
  }, await filesOf("lease", "process.ts", "coder.ts"));
  return left;
}

for (const served of [false, true]) {
  Deno.test({
    name:
      `an older kit: a stage that claims nothing does the same with this one, ${
        served ? "under serve" : "by hand"
      }`,
    ignore: !OLDER,
    fn: async () => {
      const was = await unclaimed(true, served);
      assert(was.includes(true) && was.includes(false), "it tried too little");
      assertEquals(await unclaimed(false, served), was);
    },
  });
}

/** The stage as it was before there were claims. */
const WITHOUT_CLAIM = `inputs:
  properties: { item: { type: string } }
  required: [item]
jobs:
  - name: stage
    steps:
      - name: work
        task: { type: behavior, behaviorType: "@demo/work", behaviorName: "\${{ inputs.item }}-old-work", methodName: work, inputs: { item: "\${{ inputs.item }}", state: planning } }
      - name: move
        dependsOn: [{ step: work, condition: { type: succeeded } }]
        task: { type: behavior, behavior: "\${{ inputs.item }}", methodName: acme_planned }
`;
const BEFORE = ["workflow", "run", "before-claims", "--input"];

Deno.test({
  name: "an older kit: an item that it opened goes on with this one",
  ignore: !OLDER,
  fn: () =>
    withStages(async (repo) => {
      await change(repo, FACTORY, older());
      const item = "acme-2";
      await repo.workflow("before-claims", WITHOUT_CLAIM);
      await repo.runType("@swamp/factory/item", "open", item, { title: "Old" });
      await repo.must(...BEFORE, `item=${item}`);
      const was = await repo.data(item, "_lifecycle");
      assertEquals(was.state, "approving");

      await change(repo, older(), FACTORY);
      assertEquals(await repo.data(item, "_lifecycle"), was);
      const drive = DRIVE.map((arg) => arg.replace(ITEM, item));
      await repo.must(...drive);
      assertEquals((await repo.data(item, "view-next")).action, "wait");
      await repo.run(item, "acme_approve");
      await repo.must(...drive);
      assertEquals((await repo.data(item, "_lifecycle")).state, "done");
      const work = await Deno.readTextFile(
        join(repo.dir, `work-${item}-building`),
      );
      assertEquals(work, "start\nend\n");
    }),
});

Deno.test({
  name:
    "an older kit: a stage without a claim beside one with it moves the item once",
  ignore: !OLDER,
  fn: () =>
    withStages(async (repo) => {
      await repo.workflow("before-claims", WITHOUT_CLAIM);
      await hold(repo);
      const drive = repo.start(...DRIVE);
      await until(
        "the claimed stage works",
        async () => (await lines(repo, "planning")).length === 1,
      );
      // Nothing holds this one back, as before: only a claim asks for a claim.
      const old = repo.start(
        ...[...BEFORE, `item=${ITEM}`],
      );
      await until(
        "the old stage works",
        async () => (await lines(repo, "planning")).length === 2,
      );
      await letGo(repo);
      const ends = [(await drive.status).success, (await old.status).success];
      // The gate lets one of them move it, and refuses the other.
      assertEquals(ends.toSorted(), [false, true]);
      const { state, previousState } = await repo.data(ITEM, "_lifecycle");
      assertEquals([previousState, state], ["planning", "approving"]);
      await repo.must(...DRIVE);
      assertEquals((await next(repo)).action, "wait");
      const lease = `lease-${ITEM}-stage-planning`;
      assertEquals(
        ((await repo.data(lease, "lease-main")).ended as { cause: string })
          .cause,
        "released",
      );
    }),
});

Deno.test({
  name: "an older kit: with its findings ledger, verify runs every checker",
  ignore: !OLDER,
  fn: () =>
    withStages(async (repo) => {
      const { reviews } = await reviewing(repo);
      const findings = "ledgers/findings";
      await repo.must("extension", "source", "rm", join(FACTORY, findings));
      await repo.must("extension", "source", "add", join(older(), findings));
      await repo.must(...DRIVE);
      assertEquals(await reviews(), 1);
      assertEquals((await next(repo)).state, "approving");
      const { verifiers } = await repo.summary(ITEM, "findings", "plan");
      assertEquals(verifiers, { tests: "pass" });
    }),
});

for (const ledger of ["findings", "evidence"]) {
  Deno.test({
    name:
      `an older kit: beside its ${ledger} ledger a checker runs once more, and nothing passes without it`,
    ignore: !OLDER,
    fn: () =>
      withStages(async (repo) => {
        const { reviews, settings } = await reviewing(repo);
        const since = new Date(Date.now() - 1000).toISOString();
        const verify = async () => {
          await repo.swamp(
            ...["workflow", "run", "@swamp/factory/verify"],
            ...["--input", `item=${ITEM}`, "--input", "kind=plan"],
            ...["--input", `checkers:json=["${ITEM}-tests"]`],
            ...["--input", `since=${since}`],
          );
          return (await repo.summary(ITEM, "findings", "plan")).verifiers;
        };
        assertEquals(await verify(), { tests: "pass" });
        // The older one reads what this one saved, as in a clone that is behind.
        const path = `ledgers/${ledger}`;
        await repo.must("extension", "source", "rm", join(FACTORY, path));
        await repo.must("extension", "source", "add", join(older(), path));
        await repo.must("behavior", "run", `${ITEM}-${ledger}`, "show");
        assertEquals(await verify(), { tests: "pass" });
        const ran = await reviews();
        assert(ran <= 3, `it ran ${ran} times`);
        await repo.run(`${ITEM}-tests`, "repin", {
          settings: { ...settings, command: ["sh", "-c", "exit 1"] },
        });
        assertEquals(await verify(), { tests: "fail" });
      }),
  });
}

Deno.test({
  name: "an older kit: it reads and gives back a lease that this one took",
  ignore: !OLDER,
  fn: async () =>
    Repo.with(async (repo) => {
      const [item, lease] = ["acme-1", "lease-acme-1"];
      await repo.create("@swamp/factory/item", item, { leases: [lease] });
      await repo.run(item, "open", { title: "Fix it" });
      const subject = await repo.advance(item, "plan", "v1");
      await repo.create("@swamp/factory/lease", lease);
      await repo.run(lease, "acquire", {
        subject,
        stage: { lease: `${lease}-stage-planning`, turn: 1 },
      });
      await change(repo, FACTORY, older());
      await repo.refused(lease, "acquire", { subject }, "[factory:lease_held]");
      await repo.run(lease, "renew", { subject, turn: 1 });
      await repo.run(lease, "release", { subject, turn: 1 });
      await repo.run(lease, "acquire", { subject });
      await change(repo, older(), FACTORY);
      await repo.refused(lease, "acquire", { subject }, "[factory:lease_held]");
      await repo.run(lease, "release", { subject, turn: 2 });
    }, await filesOf("lease", "process.ts", "coder.ts")),
});

Deno.test({
  name:
    "an older kit: its decision ledger and this one read each other's answers",
  ignore: !OLDER,
  fn: () =>
    Repo.with(async (repo) => {
      const item = "demo-1";
      const [ledger, rules] = [`${item}-decision`, `${item}-rules`];
      await change(repo, FACTORY, older());
      const subject = await openForDecision(repo, item);
      const about = { question, subject };
      const judged = async () => {
        await repo.run(ledger, "summary", { subject });
        return (await repo.summary(item, "decision", "plan")).outcomes;
      };
      const answers = async () => {
        await repo.run(ledger, "show");
        const { subjects } = await repo.data(ledger, "view-main") as {
          subjects: { entries: { producedBy?: string }[] }[];
        };
        return subjects[0].entries.map(({ producedBy }) => !!producedBy);
      };
      const inputs = { lines: 5 };
      await repo.run(rules, "decide", { ...about, inputs });
      assertEquals(await answers(), [false]);

      await change(repo, older(), FACTORY);
      assertEquals(await judged(), { [question]: "yes" });
      await repo.run(rules, "decide", { ...about, inputs: { lines: 6 } });
      assertEquals(await answers(), [true, true]);

      // The older one drops what it does not know, as in a clone behind.
      await change(repo, FACTORY, older());
      await repo.run(rules, "decide", { ...about, inputs: { lines: 7 } });
      assertEquals(await answers(), [false, false, false]);
      await change(repo, older(), FACTORY);
      assertEquals(await judged(), { [question]: "yes" });

      // Without its id, an answer is not the new decider's either.
      await repo.rename(rules, `${item}-old`);
      await repo.create("@swamp/factory/decider-rules", rules, {
        questions: {
          [question]: [{
            name: "none",
            outcome: "no",
            when: { never: { check: "false" } },
          }],
        },
      });
      assertEquals(await judged(), {});
      await repo.refused(item, "demo_automate", {}, SHUT);
    }),
});
