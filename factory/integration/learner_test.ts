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
import { files } from "./drive/set_up.ts";
import { filesInReadme, Repo } from "./harness.ts";

const FOLDER = "slots/learner-rules/README.md";
const README = await Deno.readTextFile(
  new URL(`../${FOLDER}`, import.meta.url),
);
const LEARNER = "acme-learner";
const LOW = { minItems: 4, minBad: 2 };

/** What the README shows, but for the pull from the registry. */
async function setUp(repo: Repo) {
  const start = README.match(/## Start[\s\S]*?^```sh\n([\s\S]*?)^```$/m)?.[1];
  assert(start, "the README has no Start");
  await repo.sh(start.replace(/^swamp extension pull .*\n/, ""));
  const jobs = README.match(/^```yaml\n# acme-learn\n([\s\S]*?)^```$/m)?.[1];
  assert(jobs, "the README has no workflow");
  await repo.workflow("acme-learn", jobs);
}

const withReadme = async () => ({
  ...await files(),
  ...await filesInReadme(FOLDER),
});

/** An item with real ledgers and a decider of its own, watched to the end. */
async function finish(repo: Repo, item: string, isReverted: boolean) {
  await repo.runType("@swamp/factory/item", "open", item, { title: "Fix" });
  const of = (part: string) => `${item}-${part}`;
  const question = {
    outcomes: ["yes", "no"],
    deciders: ["@swamp/factory/decider-rules"],
  };
  await repo.create("@swamp/factory/decision", of("decision"));
  await repo.run(of("decision"), "open", {
    settings: { questions: { plan: { safe: question } } },
  });
  await repo.create("@swamp/factory/decider-rules", of("rules"), {
    questions: { safe: [{ name: "always", outcome: "yes" }] },
  });
  await repo.run(of("rules"), "open");
  const subject = await repo.advance(item, "plan", "v1");
  await repo.run(of("rules"), "decide", { subject, question: "safe" });
  await repo.create("@swamp/factory/outcome", of("outcome"));
  await repo.run(of("outcome"), "open", {
    settings: { requiredOutcomes: { commit: ["settled"] } },
  });
  const commit = await repo.advance(item, "commit", "4b1d0a");
  if (isReverted) {
    await repo.run(of("outcome"), "record", {
      ...{ subject: commit, kind: "reverted", ref: "9f2c1e" },
      reason: "Sign-in was broken",
    });
  }
  await repo.run(of("outcome"), "settle", { subject: commit });
}

/** Four side by side, of which the first two were reverted. */
async function finishFour(repo: Repo) {
  // All of them end first, or what still runs would hide why one failed.
  const all = await Promise.allSettled(
    [1, 2, 3, 4].map((n) => finish(repo, `acme-${n}`, n <= 2)),
  );
  for (const one of all) if (one.status === "rejected") throw one.reason;
}

type Learned = {
  settled: number;
  unread: { items: string[] };
  proposals: { item: string; title: string; record: string }[];
};
const learnedAs = async (repo: Repo, run: string) =>
  await repo.data(LEARNER, `learned-${run}`) as unknown as Learned;

const LEARN = ["workflow", "run", "acme-learn"];
const state = async (repo: Repo, item: string) =>
  (await repo.data(item, "_lifecycle")).state;

Deno.test("the README's learner turns real outcomes into an item that a person accepts", async () => {
  await Repo.with(async (repo) => {
    await setUp(repo);
    assertEquals((await learnedAs(repo, "first")).proposals, []);
    await finishFour(repo);
    await repo.must(...LEARN);
    await repo.run(LEARNER, "show");
    const shown = async () => {
      await repo.run(LEARNER, "show");
      return (await repo.data(LEARNER, "view-main")).proposals as {
        item: string;
        title: string;
        details: Record<string, unknown>;
      }[];
    };
    // Four items are too few without other settings.
    assertEquals(await shown(), []);
    await repo.repin(LEARNER, LOW);
    await repo.must(...LEARN);
    const [{ item, title, details }, ...others] = await shown();
    assertEquals(others, []);
    assertEquals(
      title,
      'acme: the decider "rules" answered "safe" with "yes" for 4 items, and 2 of them went bad',
    );
    const { version, ...who } = details.who as Record<string, string>;
    assert(version);
    assertEquals(who, {
      name: "<item>-rules",
      type: "@swamp/factory/decider-rules",
    });
    assertEquals(details.badItems, { reverted: ["acme-1", "acme-2"] });
    assertEquals(details.ofAll, { items: 4, bad: 2 });

    assertEquals(await state(repo, item), "proposed");
    await repo.run(item, "show");
    const view = await repo.data(item, "view-main");
    assertEquals([view.title, view.source], [title, {
      slot: LEARNER,
      ref: `proposal-${item}`,
    }]);
    // Next week's run says nothing new.
    await repo.must(...LEARN);
    assertEquals((await shown()).length, 1);
    await repo.run(item, "tuning_accept");
    assertEquals(await state(repo, item), "accepted");
    const { ok, output } = await repo.try(item, "tuning_decline");
    assertEquals(ok, false);
    assertStringIncludes(output, "accepted");
  }, await withReadme());
});

/** Whether a behavior of this type has a record that begins so, on disk. */
function isOnDisk(repo: Repo, type: string, record: string): boolean {
  const dir = join(repo.dir, ".swamp/data/@swamp/factory", type);
  try {
    return [...Deno.readDirSync(dir)].some(({ name }) => {
      try {
        return [...Deno.readDirSync(join(dir, name))].some((entry) =>
          entry.name.startsWith(record)
        );
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}

for (
  const [when, type, record] of [
    ["once it saved a proposal", "learner-rules", "proposal-"],
    ["while it opens the item", "item", "item-main"],
  ] as const
) {
  Deno.test(`a run killed ${when} loses nothing, and the next one goes on`, async () => {
    await Repo.with(async (repo) => {
      await setUp(repo);
      await repo.repin(LEARNER, LOW);
      await finishFour(repo);
      // Those four are there already, so only a fifth says that it began.
      const items = join(repo.dir, ".swamp/data/@swamp/factory/item");
      const known = new Set([...Deno.readDirSync(items)].map((e) => e.name));
      const isThere = () =>
        type === "item"
          ? [...Deno.readDirSync(items)].some(({ name }) => {
            try {
              return !known.has(name) &&
                Deno.statSync(join(items, name, record)).isDirectory;
            } catch {
              return false;
            }
          })
          : isOnDisk(repo, type, record);
      const run = repo.start(...LEARN);
      let ended = false;
      const status = run.status.finally(() => ended = true);
      while (!ended && !isThere()) {
        await new Promise((resolve) => setTimeout(resolve, 1));
      }
      assertEquals(ended, false, "it ended before it could be killed");
      run.kill("SIGKILL");
      await status;

      const proposed = async () => {
        await repo.run(LEARNER, "show");
        return ((await repo.data(LEARNER, "view-main")).proposals as {
          item: string;
        }[]).map(({ item }) => item);
      };
      const again = await repo.swamp(...LEARN);
      const [item] = await proposed();
      if (!again.ok) {
        // As the README says, with either answer.
        assertStringIncludes(again.output, "lost transition");
        const { ok } = await repo.swamp("data", "get", item, "item-main");
        const set = ["behavior", "lifecycle", "set", item];
        await repo.must(...set, ok ? "proposed" : "new");
        await repo.must(...LEARN);
      }
      assertEquals(await state(repo, item), "proposed");
      const { title } = await repo.data(item, "item-main");
      assertStringIncludes(String(title), "2 of them went bad");
      await repo.must(...LEARN);
      assertEquals(await proposed(), [item]);
    }, await withReadme());
  });
}
