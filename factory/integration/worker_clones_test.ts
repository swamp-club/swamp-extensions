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
import {
  COST,
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { type Repo, type Shared, until } from "./harness.ts";
import {
  checksFor,
  gitIn,
  kill,
  outcomeOf,
  readyToWork,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKER = `${ITEM}-worker`;
const LEASE = `lease-${ITEM}`;

/**
 * The datastores two clones share here: a folder, and whatever this variable
 * names as a JSON list, such as S3 and GCS emulators. Each entry's `config`
 * gets a `prefix` of its own:
 *
 * [{"type":"@swamp/s3-datastore","source":"datastore/s3","config":{...}}]
 */
const datastores = JSON.parse(
  Deno.env.get("FACTORY_TEST_DATASTORES") ?? "[]",
) as Exclude<Shared, { path: string }>[];

/** Killed in one clone, and carried on in the other, once each way. */
const crashing = (shared: Shared) =>
  withRepo(async (first) => {
    const checkout = join(first.dir, "work", ITEM);
    const { plan, base } = await readyToWork(first, ITEM, {}, {
      path: checkout,
    });
    const head = () => gitIn(checkout, "rev-parse", "HEAD");
    const start = (repo: Repo, subject: string) =>
      repo.start(
        ...["behavior", "run", WORKER, "work", "--input", `subject=${subject}`],
      );
    // The workspace is outside the second one, so its CLI is kept beside it.
    const beside = join(first.dir, "work/.agent-cli");
    await first.clone(async (second) => {
      // As soon as the commit is kept. Nothing else can hold the run up there:
      // on a bucket, without serve, whatever writes waits until it has ended.
      await placeAgent(first.dir, `echo a >tracked.txt; ${DONE}`);
      const run = start(first, plan);
      const kept = join(checkout, ".git/refs/factory/work");
      const end = Date.now() + 90_000;
      while (!await there(kept) && Date.now() < end) {
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      await kill(run);
      const commit = await gitIn(
        checkout,
        ...["for-each-ref", "--format=%(objectname)", "refs/factory/work"],
      );
      assertEquals(await gitIn(checkout, "rev-parse", `${commit}^`), base);
      await placeAgent(beside, "sleep 60");
      await second.run(WORKER, "work", { subject: plan });
      assertEquals([await head(), await startsOf(beside)], [commit, 0]);
      for (const repo of [second, first]) {
        const { subject } = await repo.data(ITEM, "subject-commit");
        assertEquals(subject, `commit:${ITEM}@${commit}#1`);
        const work = await workOn(repo, ITEM, "commit");
        assertEquals(work?.spent, { costUsd: COST, unknown: 0 });
      }

      // While the agent works, the other way round.
      const { turn } = await second.data(LEASE, "lease-main");
      await second.run(LEASE, "release", { subject: plan, turn });
      await second.run(`${ITEM}-plan`, "write", {
        body: "What else to do",
        steps: [{ id: "do", text: "change it again" }],
      });
      const next = String((await second.data(ITEM, "subject-plan")).subject);
      await second.run(LEASE, "acquire", { subject: next });
      const cut = start(second, next);
      await until("the agent", async () => await startsOf(beside) === 1);
      await kill(cut);
      await placeAgent(first.dir, `echo b >tracked.txt; ${DONE}`);
      await first.run(WORKER, "work", { subject: next });
      assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), commit);
      for (const repo of [first, second]) {
        const { subject } = await repo.data(ITEM, "subject-commit");
        assertEquals(subject, `commit:${ITEM}@${await head()}#2`);
        const work = await workOn(repo, ITEM, "commit");
        assertEquals(work?.spent, { costUsd: COST, unknown: 1 });
      }
    });
  }, shared);

/** A repair killed in one clone once it is committed, finished in the other. */
const repairing = (shared: Shared) =>
  withRepo(async (first) => {
    const checkout = join(first.dir, "work", ITEM);
    const { plan } = await readyToWork(first, ITEM, {}, { path: checkout });
    await checksFor(first, ITEM, 2);
    const beside = join(first.dir, "work/.agent-cli");
    await first.clone(async (second) => {
      await placeAgent(first.dir, `echo 1 >tracked.txt; ${DONE}`);
      await first.run(WORKER, "work", { subject: plan });
      const failed = await gitIn(checkout, "rev-parse", "HEAD");
      const verify = async (repo: Repo) => {
        const { ok, output } = await repo.verify(
          ITEM,
          "commit",
          [`${ITEM}-tests`],
        );
        assertEquals(ok, true, output);
        return (await outcomeOf(repo, ITEM)).result;
      };
      assertEquals(await verify(second), "fail");

      await placeAgent(first.dir, `echo 2 >tracked.txt; ${DONE}`);
      const run = first.start(
        ...["behavior", "run", WORKER, "work", "--input", `subject=${plan}`],
      );
      const kept = () =>
        gitIn(
          checkout,
          ...["for-each-ref", "--format=%(objectname)", "refs/factory/work"],
        );
      const end = Date.now() + 90_000;
      while (await kept() === failed && Date.now() < end) {
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      await kill(run);
      const repaired = await kept();
      assertEquals(await gitIn(checkout, "rev-parse", `${repaired}^`), failed);

      await placeAgent(beside, "sleep 60");
      await second.run(WORKER, "work", { subject: plan });
      assertEquals(
        [await gitIn(checkout, "rev-parse", "HEAD"), await startsOf(beside)],
        [repaired, 0],
      );
      assertEquals(await verify(first), "pass");
      for (const repo of [first, second]) {
        assertEquals(
          (await repo.data(ITEM, "subject-commit")).digest,
          repaired,
        );
        const work = await workOn(repo, ITEM, "commit");
        assertEquals(work?.spent, { costUsd: 2 * COST, unknown: 0 });
      }
    });
  }, shared);

const CASES = {
  "work killed in one is carried on in the other": crashing,
  "a repair killed in one is finished in the other": repairing,
};

for (const [name, run] of Object.entries(CASES)) {
  Deno.test(`two clones: ${name}`, async () => {
    const path = await Deno.makeTempDir({ prefix: "factory-shared-" });
    try {
      await run({ type: "filesystem", path });
    } finally {
      await Deno.remove(path, { recursive: true });
    }
  });

  for (const { type, source, config } of datastores) {
    Deno.test(`two clones on ${type}: ${name}`, () =>
      run({
        type,
        source,
        config: { ...config, prefix: `worker-${crypto.randomUUID()}` },
      }));
  }
}
