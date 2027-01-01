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
import { join } from "@std/path";
import {
  DRIVE,
  hold,
  ITEM,
  letGo,
  lines,
  reviewing,
  runsOf,
  withStages,
} from "../integration/drive/set_up.ts";
import { type Repo, until } from "../integration/harness.ts";

export const STARTED = {
  "by serve's own trigger": null,
  "by hand": ["workflow", "run", "acme-planning", "--input", `item=${ITEM}`],
  "with drive": DRIVE,
};
export const isGoing = (repo: Repo, starts: number) => async () =>
  (await lines(repo, "planning")).length >= starts;

/** What becomes of a server in the middle of a stage's work. */
export const ENDS = {
  "killed": "restart",
  "stopped as for a deploy": "redeploy",
} as const;
export const moved = (repo: Repo) =>
  until(
    "the item has moved without help",
    async () => (await repo.data(ITEM, "_lifecycle")).state === "approving",
    180,
  );
/** Long enough for a run that would go on beside another. */
export const aWhile = (ms = 5_000) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const VERIFY = "@swamp/factory/verify";
export const verified = (repo: Repo) =>
  until(
    "no verify runs any more",
    async () =>
      (await runsOf(repo, VERIFY)).every(({ status }) =>
        ["succeeded", "cancelled"].includes(status)
      ),
    180,
  );
/**
 * The reviews that began while another one still ran. After a kill the first
 * one's command goes on by itself, with nobody left to hear its answer.
 */
const overlaps = (history: string[], isKilled = false) =>
  history.filter((line) => {
    const beside = line.split("beside:")[1];
    const first = history[0].split(" ")[1];
    return line.startsWith("start") && !!beside &&
      !(isKilled && beside === `${first},`);
  });

/** Everything that was said and saved about the stage's claim, in order. */
export async function claims(repo: Repo): Promise<string> {
  const said = JSON.parse(
    await repo.must(
      ...["data", "query", "--json"],
      `modelName == "lease-${ITEM}-stage-planning" && version >= 1`,
      ...["--select", '{"at": createdAt, "of": name, "is": attributes}'],
    ),
  );
  return (said.results as { at: string; of: string; is: unknown }[])
    .sort((a, b) => a.at.localeCompare(b.at))
    .map(({ at, of, is }) => `${at} ${of} ${JSON.stringify(is)}`).join("\n");
}

/** A server that ends in a stage's work, and in its review. */
export function serverEnds(
  what: keyof typeof ENDS,
  how: keyof typeof STARTED,
): void {
  const end = ENDS[what];
  const by = STARTED[how];
  Deno.test(`a server is ${what} in a stage started ${how}: it goes on without help, and works once more`, () =>
    withStages(async (repo) => {
      await hold(repo);
      await repo.crashing(async (server) => {
        if (by) server.client(...by);
        await until("the work starts", isGoing(repo, 1));
        await server[end](() => letGo(repo));
        // Others who want the stage while the run goes on.
        const beside = [DRIVE, STARTED["by hand"]].map((run) =>
          server.client(...run).status
        );
        await moved(repo);
        await Promise.all(beside);
        await aWhile();
        const all = await lines(repo, "planning");
        assertEquals(all, ["start", "start", "end"], await claims(repo));
        for (const { status } of await runsOf(repo, "acme-planning")) {
          assertEquals(status, "succeeded");
        }
      });
    }));

  // What stops the old review after a kill depends on who is faster.
  const times = end === "restart" ? [1, 2, 3] : [1];
  for (const time of times) {
    Deno.test(`a server is ${what} in the review of a stage started ${how}: reviews never overlap, whoever else wants the stage (${time} of ${times.length})`, () =>
      withStages(async (repo) => {
        const { reviews, history } = await reviewing(repo);
        const held = join(repo.dir, "hold-review");
        await Deno.writeTextFile(held, "");
        const isKilled = end === "restart";
        if (isKilled) {
          await Deno.writeTextFile(`${held}-1`, "");
          await Deno.writeTextFile(`${held}-fails-1`, "");
        }
        await repo.crashing(async (server) => {
          if (by) server.client(...by);
          await until("the review starts", async () => await reviews() === 1);
          await server[end]();
          await until(
            "it starts anew",
            async () => await reviews() === 2,
            180,
          );
          const beside = [DRIVE, STARTED["by hand"]].map((run) =>
            server.client(...run).status
          );
          // Longer than serve takes to look for triggers and cut off runs.
          await aWhile(40_000);
          const during = await reviews();
          const { state } = await repo.data(ITEM, "_lifecycle");
          await Deno.remove(held);
          await moved(repo);
          await Promise.all(beside);
          await verified(repo);
          const all = await history();
          const verifies = await runsOf(repo, VERIFY);
          // Cancelled by swamp, or ended by itself with nothing done.
          console.log(
            `${what}, ${how}: verify runs ${
              verifies.map(({ status }) => status).reverse()
            }\n${all.join("\n")}\n${await claims(repo)}`,
          );
          assertEquals([state, during], ["planning", 2]);
          assertEquals(overlaps(all, isKilled), []);
          // After a normal stop another run may review it once more.
          const most = isKilled ? 2 : 3;
          assert(await reviews() <= most, `${await reviews()} reviews`);
          if (isKilled) {
            // The one that outlived its server fails, and that counts nowhere.
            await Deno.remove(`${held}-1`);
            const ends = async () =>
              (await history()).filter((it) => it.startsWith("end")).length;
            await until("it ends", async () => await ends() === 2);
            await aWhile();
          }
          const { verifiers } = await repo.summary(ITEM, "findings", "plan");
          assertEquals(verifiers, { tests: "pass" });
        });
      }));
  }
}
