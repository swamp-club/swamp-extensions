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
import { fromFileUrl, join } from "@std/path";
import {
  assertNextConformance,
  assertProcessConformance,
} from "../_shared/testing/process_conformance.ts";
import { DRIVE, files, ITEM, stage, WORK } from "./drive/set_up.ts";
import { HEAL } from "./drive/heal.ts";
import { filesInReadme, Repo, until } from "./harness.ts";

const LEDGER = `${ITEM}-outcome`;
const LEDGERS = new URL("../ledgers/", import.meta.url);
const README = await Deno.readTextFile(new URL("outcome/README.md", LEDGERS));

/** The factory README's files with every change that the outcome README shows. */
async function watchedFiles(): Promise<Record<string, string>> {
  const own = { ...await files(), ...await filesInReadme() };
  const diffs = [...README.matchAll(/^```diff\n([\s\S]*?)^```$/gm)];
  assertEquals(diffs.length, 6);
  for (const [, diff] of diffs) {
    const side = (sign: string) =>
      diff.split("\n").filter((line) => line && !line.startsWith(sign))
        .map((line) => `${line.slice(1)}\n`).join("");
    const [before, after] = [side("+"), side("-")];
    const name = Object.keys(own).filter((name) => own[name].includes(before));
    assertEquals(
      [name.length, own[name[0]]?.split(before).length],
      [1, 2],
      diff,
    );
    own[name[0]] = own[name[0]].replace(before, () => after);
  }
  // There is no server here, so the word of whoever runs this counts.
  const checked = "  `!${answered}.unchecked`,\n";
  const process = own["acme_process.ts"];
  assertEquals(process.split(checked).length, 2);
  return { ...own, "acme_process.ts": process.replace(checked, "") };
}

/** The nth task in the README that names this method. */
function taskOf(method: string): string {
  const task = [...README.matchAll(/^```yaml\n(task:[\s\S]*?)^```$/gm)]
    .find(([, text]) => text.includes(`methodName: ${method}`))?.[1];
  assert(task, `the README has no task for ${method}`);
  return task;
}

const state = async (repo: Repo) => (await repo.data(ITEM, "_lifecycle")).state;
const settled = async (repo: Repo) =>
  await repo.summary(ITEM, "outcome", "commit");
const indent = (text: string, by: string) => text.replaceAll(/^(?=.)/gm, by);

async function setUp(repo: Repo) {
  await repo.workflow("acme-planning", await stage("planning", "acme_planned"));
  await repo.workflow("acme-building", await stage("building", "acme_ship"));
  const settling = await stage("settling", "acme_settled");
  assert(WORK.test(settling));
  await repo.workflow(
    "acme-settling",
    settling.replace(
      WORK,
      () => indent(taskOf("settle"), "        ").trimStart(),
    ),
  );
  await repo.workflow(
    "report",
    `inputs:
  properties: { item: { type: string }, commit: { type: string }, reason: { type: string } }
  required: [item, commit, reason]
jobs:
  - name: report
    steps:
      - name: report
${indent(taskOf("record"), "        ")}`,
  );
  await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Fix" });
  await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
  await repo.run(`${ITEM}-findings`, "open", {
    settings: { requiredVerifiers: { plan: ["security"] } },
  });
  await repo.run(`${ITEM}-findings`, "record", {
    subject: await repo.advance(ITEM, "plan", "v1"),
    ...{ verifier: "security", verdict: "pass", findings: [] },
  });
  await approved(repo);
}

/** The plan has its approval, so its stage lets the item go on by itself. */
async function approved(repo: Repo) {
  const text = await Deno.readTextFile(
    new URL("approval/README.md", LEDGERS),
  );
  const approving = text.split("```yaml\n# workflow: acme-approving\n")[1]
    ?.split("\n```")[0];
  assert(approving, "the approval README has no stage");
  await repo.workflow("acme-approving", `${approving}\n`);
  const { createdBy } = await repo.data(ITEM, "item-main") as {
    createdBy: { initiatedBy: string };
  };
  const [ledger, subject] = [`${ITEM}-approval`, `plan:${ITEM}@v1#1`];
  await repo.create("@swamp/factory/approval", ledger, {
    people: { me: [createdBy.initiatedBy] },
    approvals: { plan: { owner: { from: ["me"] } } },
    signIn: "not_checked",
  });
  await repo.run(ledger, "ask", { subject });
  await repo.run(ledger, "answer", {
    ...{ subject, approval: "owner", answer: "approved" },
  });
}

async function openOutcome(repo: Repo): Promise<string> {
  await repo.create("@swamp/factory/outcome", LEDGER);
  await repo.run(LEDGER, "open", {
    settings: { requiredOutcomes: { commit: ["settled"] } },
  });
  return await repo.advance(ITEM, "commit", "4b1d0a");
}

async function ship(repo: Repo) {
  await repo.must(...DRIVE);
  assertEquals(await state(repo), "watching");
}

const PROCESS = "extensions/models/acme_process.ts";
/** As if two weeks had passed: the same process with a timer of a minute. */
async function twoWeeksLater(repo: Repo) {
  const file = join(repo.dir, PROCESS);
  const process = await Deno.readTextFile(file);
  assertStringIncludes(process, 'after: "14d"');
  await Deno.writeTextFile(file, process.replace('"14d"', '"1m"'));
  await new Promise((resolve) => setTimeout(resolve, 61_000));
}

const report = (repo: Repo, commit: string) =>
  repo.must(
    ...["workflow", "run", "report", "--input", `item=${ITEM}`],
    ...["--input", `commit=${commit}`, "--input", "reason=Sign-in was broken"],
  );

Deno.test("the README's watch takes an item from open to done, and a later revert counts", async () => {
  await Repo.with(async (repo) => {
    const own = (name: string) =>
      import(`file://${join(repo.dir, "extensions/models", name)}`);
    const { extension, workingStates, nonWorkingStages } = await own(
      "acme_process.ts",
    );
    const { lifecycle } = extension;
    assertProcessConformance({
      ...{ lifecycle, workingStates, nonWorkingStages },
      uncheckedApprovals: true,
    }, "acme");
    const { extension: { methods } } = await own("acme_next.ts");
    await assertNextConformance(extension, methods[0].acme_next);

    await setUp(repo);
    const subject = await openOutcome(repo);
    await ship(repo);
    await repo.must(...HEAL);
    assertEquals(await state(repo), "watching");
    await twoWeeksLater(repo);
    await repo.must(...HEAL);
    await repo.must(...HEAL);
    assertEquals(await state(repo), "done");
    assertEquals(await settled(repo), {
      ...{ missing: [], settled: true, nothingReported: true, kinds: {} },
    });

    const query = README.match(/^(swamp data query '[^']*' \\\n.*)$/m)?.[1];
    assert(query, "the README has no query");
    const reverted = async () => {
      await repo.sh(`${query} > reverted.txt`);
      const text = await Deno.readTextFile(join(repo.dir, "reverted.txt"));
      return text.includes(LEDGER);
    };
    // Settled alone is not reverted.
    assertEquals(await reverted(), false);
    await report(repo, "9f2c1e");
    await report(repo, "9f2c1e");
    assertEquals(await reverted(), true);
    const { kinds, nothingReported } = await settled(repo) as {
      kinds: { reverted: { count: number } };
      nothingReported: boolean;
    };
    assertEquals([kinds.reverted.count, nothingReported], [1, false]);
    assertEquals(await state(repo), "done");

    await repo.run(LEDGER, "show");
    const [shown] = (await repo.data(LEDGER, "view-main")).subjects as {
      subject: string;
      letThrough: {
        findings: { answers: { verifier: string; verdict: string }[] }[];
        unread: unknown[];
      };
    }[];
    assertEquals(shown.subject, subject);
    const { findings: [{ answers }], unread } = shown.letThrough;
    assertEquals(answers.map((a) => [a.verifier, a.verdict]), [[
      "security",
      "pass",
    ]]);
    assertEquals(unread, []);
  }, await watchedFiles());
});

Deno.test("a settling stage that is killed is finished by heal", async () => {
  await Repo.with(async (repo) => {
    await setUp(repo);
    await openOutcome(repo);
    await ship(repo);
    // It is shipped, so what a webhook reports in the meantime is kept.
    await Promise.all([report(repo, "9f2c1e"), report(repo, "9f2c1e")]);
    const { kinds } = await settled(repo) as {
      kinds: { reverted: { count: number } };
    };
    assertEquals(kinds.reverted.count, 1);
    assertEquals(await state(repo), "watching");
    await repo.run(ITEM, "acme_watched");
    const run = repo.start(
      ...["workflow", "run", "acme-settling", "--input", `item=${ITEM}`],
    );
    await until(
      "it has the stage",
      () =>
        repo.data(`lease-${ITEM}-stage-settling`, "claim-main")
          .then(() => true, () => false),
    );
    run.kill("SIGKILL");
    await run.status;
    await until("heal finishes it", async () => {
      await repo.swamp(...HEAL);
      return await state(repo) === "done";
    }, 200);
    const { settled: is, nothingReported } = await settled(repo);
    assertEquals([is, nothingReported], [true, false]);
  }, await watchedFiles());
});

Deno.test("an item shipped without its ledger goes to a person, and can settle again", async () => {
  await Repo.with(async (repo) => {
    await setUp(repo);
    await ship(repo);
    await repo.run(ITEM, "acme_watched");
    await repo.swamp(...DRIVE);
    assertEquals(await state(repo), "needs_attention");
    await openOutcome(repo);
    await repo.run(ITEM, "acme_settle_again");
    await repo.must(...DRIVE);
    assertEquals(await state(repo), "done");
  }, await watchedFiles());
});

Deno.test("an item opened before the kit had this ledger takes its notes after the upgrade", async () => {
  const here = fromFileUrl(new URL("item", LEDGERS));
  const older = await Deno.makeTempDir({ prefix: "factory-older-item-" });
  try {
    const { success } = await new Deno.Command("sh", {
      args: ["-c", 'cp -R "$0/." "$1"', here, older],
    }).output();
    assert(success);
    const file = join(older, "extensions/models/item.ts");
    const text = await Deno.readTextFile(file);
    const line = '  "@swamp/factory/outcome",\n';
    assert(text.includes(line));
    await Deno.writeTextFile(file, text.replace(line, ""));
    await Repo.with(async (repo) => {
      const source = (method: string, path: string) =>
        repo.must("extension", "source", method, path);
      await source("rm", here);
      await source("add", older);
      await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Fix" });
      const subject = await openOutcome(repo);
      const revert = { subject, kind: "reverted", ref: "9f2c1e" };
      await repo.refused(
        ...[LEDGER, "record", revert, "takes none from"] as const,
      );
      await source("rm", older);
      await source("add", here);
      await repo.run(LEDGER, "record", revert);
      assertEquals((await settled(repo)).missing, ["settled"]);
    }, await files());
  } finally {
    await Deno.remove(older, { recursive: true });
  }
});
