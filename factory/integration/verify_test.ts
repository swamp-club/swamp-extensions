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
import { join } from "@std/path";
import { Repo } from "./harness.ts";

const COMMAND = "@swamp/factory/checker-command";
const REQUIRED = {
  requiredVerifiers: {
    plan: [{ name: "one", type: COMMAND }, { name: "two", type: COMMAND }],
  },
};
const EVIDENCE = {
  requiredEvidence: {
    plan: [{ kind: "check_run", name: "one", type: COMMAND }],
  },
};

interface Case {
  /** How many repairs `two` needs before it passes. */
  readonly needs?: number;
  readonly checkers?: string[];
  readonly worker?:
    | "works"
    | "idle"
    | "missing"
    | "limited"
    | "exhausted"
    | "a checker";
}

/** Runs verify on a plan of its own and says how it ended. */
async function verify(repo: Repo, item: string, options: Case) {
  const { needs = 0, checkers = ["one", "two"], worker } = options;
  const work = join(repo.dir, `${item}.txt`);
  const runs = join(repo.dir, `${item}.runs`);
  await Deno.writeTextFile(work, "");
  await Deno.writeTextFile(runs, "");
  await repo.create("@swamp/factory/item", item);
  await repo.create("@swamp/factory/findings", `${item}-findings`);
  await repo.create("@swamp/factory/evidence", `${item}-evidence`);
  await repo.run(item, "open", { title: "Fix it" });
  await repo.run(`${item}-findings`, "open", { settings: REQUIRED });
  await repo.run(`${item}-evidence`, "open", { settings: EVIDENCE });
  await repo.advance(item, "plan", "v1");
  for (const verifier of ["one", "two"]) {
    const least = verifier === "two" ? needs : 0;
    await repo.create(COMMAND, `${item}-${verifier}`, {
      verifier,
      command: [
        "sh",
        "-c",
        `echo ${verifier} >> ${runs}; test $(wc -l < ${work}) -ge ${least}`,
      ],
    });
  }
  await repo.create("@demo/crash", `${item}-crash`);
  const tried = join(repo.dir, `${item}.tried`);
  await Deno.writeTextFile(tried, "");
  if (worker === "a checker") {
    await repo.create(COMMAND, `${item}-worker`, {
      verifier: "worker",
      command: ["true"],
    });
  } else if (worker && worker !== "missing") {
    await repo.create("@demo/worker", `${item}-worker`, {
      ...(worker === "works" ? { file: work } : {}),
      ...(worker === "limited" ? { file: tried, stop: "no more today" } : {}),
      ...(worker === "exhausted" ? { file: tried, exhausted: "all used" } : {}),
    });
  }
  const { ok, output } = await repo.verify(
    item,
    "plan",
    checkers.map((name) => `${item}-${name}`),
    worker && `${item}-worker`,
  );
  const { blocking, missingVerifiers, errored } = await repo.summary(
    item,
    "findings",
    "plan",
  );
  const { missing } = await repo.summary(item, "evidence", "plan");
  const { round } = await repo.data(item, "subject-plan");
  const { result, why } = await repo.data(`${item}-findings`, "outcome-main");
  return {
    result: {
      ok,
      blocking,
      missingVerifiers,
      errored,
      unproven: (missing as unknown[]).length,
      round,
      result,
      // How often each checker ran: an AI reviewer costs money every time.
      runs:
        (await Deno.readTextFile(runs)).split("\n").filter((l) => l === "one")
          .length,
    },
    why: String(why),
    tried: (await Deno.readTextFile(tried)).length > 0
      ? (await Deno.readTextFile(tried)).trim().split("\n").length
      : 0,
    output,
  };
}

const CLEAN = {
  ok: true,
  blocking: 0,
  missingVerifiers: 0,
  errored: 0,
  unproven: 0,
  round: 1,
  result: "pass",
  runs: 1,
};

/** Nothing ran, and a person should look. */
const NOBODY = {
  ...CLEAN,
  missingVerifiers: 2,
  unproven: 1,
  result: "attention",
  runs: 0,
};

/** The whole `why`, where it says more than what the checkers came to. */
const nobody = (item: string) =>
  `repairWith names no worker: ${item}-worker; nothing was checked`;
const found = (item: string) => `${item}-two found 1 blocking`;
const ROUNDS =
  "the limit of three repair rounds was reached, and they did not fix it";
const WHY: Record<string, (item: string) => string> = {
  "repairs nothing unless asked": found,
  "stops after three repairs": (item) => `${found(item)}; ${ROUNDS}`,
  "stops when the worker changes nothing": (item) =>
    `${found(item)}; ${ROUNDS}`,
  "a repairer that does not exist stops it before any check": nobody,
  "so does one that cannot repair": nobody,
  "a usage limit stops it after one try": (item) =>
    `no more today; ${found(item)}`,
  "with no attempt left it stops after one try": (item) =>
    `${found(item)}; all used`,
};

const CASES: Record<string, [Case, typeof CLEAN]> = {
  "runs each checker once when all is clean": [{ worker: "works" }, CLEAN],
  "repairs nothing unless asked": [{ needs: 1 }, {
    ...CLEAN,
    blocking: 1,
    result: "fail",
  }],
  "repairs until it is clean": [
    { needs: 2, worker: "works" },
    { ...CLEAN, round: 3, runs: 3 },
  ],
  "stops after three repairs": [
    { needs: 9, worker: "works" },
    { ...CLEAN, blocking: 1, round: 4, result: "fail", runs: 4 },
  ],
  "stops when the worker changes nothing": [
    { needs: 1, worker: "idle" },
    { ...CLEAN, blocking: 1, result: "fail", runs: 4 },
  ],
  "a crashed checker stays missing, and nothing is repaired": [
    { checkers: ["one", "crash"], worker: "works" },
    { ...CLEAN, missingVerifiers: 1, result: "attention" },
  ],
  "a later stage's checker that has not run does not change the result": [
    { checkers: ["one"] },
    { ...CLEAN, missingVerifiers: 1 },
  ],
  "an earlier stage repairs while a later stage's checker has not run": [
    { needs: 1, checkers: ["two"], worker: "works" },
    { ...CLEAN, missingVerifiers: 1, unproven: 1, round: 2, runs: 0 },
  ],
  "with no checkers nothing looks checked": [
    { checkers: [] },
    {
      ...CLEAN,
      missingVerifiers: 2,
      unproven: 1,
      result: "attention",
      runs: 0,
    },
  ],
  "a repairer that does not exist stops it before any check": [
    { needs: 1, worker: "missing" },
    NOBODY,
  ],
  "so does one that cannot repair": [
    { needs: 1, worker: "a checker" },
    NOBODY,
  ],
  "a usage limit stops it after one try": [
    { needs: 1, worker: "limited" },
    { ...CLEAN, blocking: 1, result: "attention" },
  ],
  "with no attempt left it stops after one try": [
    { needs: 1, worker: "exhausted" },
    { ...CLEAN, blocking: 1, result: "fail" },
  ],
};

Deno.test("verify on real swamp", async (t) => {
  await Repo.with(async (repo) => {
    // Side by side, since each has an item of its own.
    const ended = await Promise.allSettled(
      Object.values(CASES).map(([options], i) =>
        verify(repo, `demo-v${i}`, options)
      ),
    );
    for (
      const [i, [name, [options, expected]]] of Object.entries(CASES).entries()
    ) {
      await t.step(name, () => {
        const outcome = ended[i];
        if (outcome.status === "rejected") throw outcome.reason;
        const { result, why, tried, output } = outcome.value;
        assertEquals(result, expected, output);
        if (WHY[name]) assertEquals(why, WHY[name](`demo-v${i}`));
        const isRefused = ["limited", "exhausted"].includes(
          options.worker ?? "",
        );
        assertEquals(tried, isRefused ? 1 : 0);
      });
    }
  });
});

Deno.test("a stage's workflow reads how verify ended", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-findings`;
    await repo.create("@swamp/factory/item", item);
    await repo.create("@swamp/factory/findings", ledger);
    await repo.create("@swamp/factory/evidence", `${item}-evidence`);
    await repo.run(item, "open", { title: "Fix it" });
    await repo.run(ledger, "open", { settings: REQUIRED });
    await repo.run(`${item}-evidence`, "open", { settings: EVIDENCE });
    await repo.advance(item, "plan", "v1");
    await repo.create(COMMAND, `${item}-one`, {
      verifier: "one",
      command: ["false"],
    });
    await repo.workflow(
      "stage",
      `jobs:
  - name: stage
    steps:
      - name: verify
        task:
          type: workflow
          workflowIdOrName: "@swamp/factory/verify"
          inputs: { item: ${item}, kind: plan, checkers: [${item}-one] }
      - name: say
        dependsOn:
          - step: verify
            condition: { type: succeeded }
        task:
          type: behavior
          behavior: ${item}
          methodName: set_field
          inputs:
            name: ended
            value: \${{ steps.verify.outputs.result.result }}
`,
    );
    await repo.must("workflow", "run", "stage");
    await repo.run(item, "show");
    const { fields } = await repo.data(item, "view-main");
    assertEquals(fields, { ended: "fail" });
  });
});
