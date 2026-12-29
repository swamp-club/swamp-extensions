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
import { join } from "@std/path";
import fc from "fast-check";
import { HEAL } from "./drive/heal.ts";
import {
  datastores,
  DRIVE,
  files,
  ITEM,
  lines,
  nameOf,
  next,
  onItsOwn,
  stage,
} from "./drive/set_up.ts";
import type { Repo, Shared } from "./harness.ts";
import { Incidents } from "./process/output_set_up.ts";

/**
 * The claim's own property test tries thousands of orders with a clock of its
 * own. This one tries a few on the real swamp. For more of them, set
 * FACTORY_PROPERTY_RUNS. A failure names the seed and the path that repeat it.
 */
const RUNS = Number(Deno.env.get("FACTORY_PROPERTY_RUNS") ?? 1);
/** How often each thing must have happened on each datastore, if at all. */
const LEAST = Number(Deno.env.get("FACTORY_PROPERTY_LEAST") ?? 0);
const COMMANDS = {
  drive: DRIVE,
  heal: HEAL,
  hand: ["workflow", "run", "acme-planning", "--input", `item=${ITEM}`],
};

/**
 * When to kill a process: once it has the stage and before it works, in the
 * work, once the work is done and the item has not moved, or after so many
 * milliseconds.
 */
const killAt = fc.oneof(
  { weight: 2, arbitrary: fc.constant("claimed" as const) },
  { weight: 2, arbitrary: fc.constant("during" as const) },
  { weight: 3, arbitrary: fc.constant("after" as const) },
  { weight: 2, arbitrary: fc.integer({ min: 300, max: 9_000 }) },
);

const cases = fc.record({
  /** Under a server, which starts the stage by itself as well. */
  served: fc.boolean(),
  rounds: fc.array(
    fc.record({
      runs: fc.array(
        fc.record({
          by: fc.constantFrom(
            "drive" as const,
            "heal" as const,
            "hand" as const,
          ),
          after: fc.nat(1_500),
          killed: fc.option(killAt, { freq: 4 }),
        }),
        { minLength: 1, maxLength: 3 },
      ),
      /** The server is killed as well, and started again. */
      crash: fc.option(killAt, { freq: 3 }),
      /** What was sent arrives, and the answer does not. */
      losesReply: fc.boolean(),
    }),
    { minLength: 1, maxLength: 3 },
  ),
});
type Case = typeof cases extends fc.Arbitrary<infer T> ? T : never;

const after = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Swamp's own warning, which is counted and shown, and never hidden. */
const UNCONFIRMED = "commands that swamp could not confirm at the replica";

/** What happened in all cases on one datastore, not what was meant to. */
const EVENTS = [
  ...["cases", "cases with serve", "late replies"],
  ...["killed without the claim", "killed with it, before the work"],
  "killed in the work",
  ...["killed after the work, before the move", "killed after the move"],
  "server killed without the claim",
  "server killed with it, before the work",
  "server killed in the work",
  "server killed after the work, before the move",
  "server killed after the move",
  "clients of a server killed",
  UNCONFIRMED,
] as const;
type Event = typeof EVENTS[number];
class Coverage {
  readonly #counts = new Map<Event, number>(EVENTS.map((name) => [name, 0]));
  add(event: Event) {
    this.#counts.set(event, this.#counts.get(event)! + 1);
  }
  /** Whether a command failed only since swamp could not confirm its end. */
  isUnconfirmed(output: string): boolean {
    if (!output.includes("could not confirm that they reached")) return false;
    this.add(UNCONFIRMED);
    console.log(`${UNCONFIRMED}:\n${output}`);
    return true;
  }
  tell(where: string, isWhole: boolean) {
    console.log(
      [`covered on ${where}:`, ...this.#counts].map((it) =>
        typeof it === "string" ? it : `  ${it[1]} ${it[0]}`
      ).join("\n"),
    );
    if (!isWhole) return;
    for (const [event, count] of this.#counts) {
      if (event === UNCONFIRMED) continue;
      // Nobody aims at these.
      if (/after the move$|without the claim$/.test(event)) continue;
      assert(count >= LEAST, `only ${count} times: ${event}`);
    }
  }
}

/** What this process did last in the item's stage. */
async function lastOf(repo: Repo, pid: number): Promise<string | undefined> {
  return (await lines(repo, "planning-marks")).map((line) => line.split(" "))
    .findLast(([, id]) => id === String(pid))?.[0];
}

/** Waits for the point to kill at. False when the process ended before it. */
async function reached(
  repo: Repo,
  at: number | "claimed" | "during" | "after",
  pid: number,
  isOver: () => boolean,
): Promise<boolean> {
  if (typeof at === "number") {
    await after(at);
    return !isOver();
  }
  const word = { claimed: "claimed", during: "start", after: "end" }[at];
  // One that never gets the stage never reaches it.
  for (let n = 0; n < 600 && !isOver(); n++) {
    if (await lastOf(repo, pid) === word) return true;
    await after(25);
  }
  return false;
}

/** The runs of the work, in the order in which they began. */
async function worked(repo: Repo): Promise<string[]> {
  const turns = (await lines(repo, "planning-beats"))
    // A kill can cut off a line.
    .filter((line) => line.length === 36)
    .filter((id, at, all) => id !== all[at - 1]);
  assertEquals(turns, [...new Set(turns)], "two runs worked at the same time");
  return turns;
}

/** Every version of every record that this checkout has. */
async function everyRecord(repo: Repo): Promise<[string, number][]> {
  const { results } = JSON.parse(
    await repo.must(
      ...["data", "query", "version >= 1", "--json", "--select"],
      '{"of": modelName + " " + name + " " + id, "version": version}',
    ),
  );
  assert(results.length > 0, "there are no records to compare");
  return results.map((
    { of, version }: { of: string; version: number },
  ) => [of, Number(version)]);
}

/** What `saved` has and `there` has not, not even as a later version. */
function lostOf(saved: [string, number][], there: [string, number][]) {
  const last = new Map<string, number>();
  for (const [of, version] of there) {
    last.set(of, Math.max(version, last.get(of) ?? 0));
  }
  return saved.filter(([of, version]) => version > (last.get(of) ?? 0));
}

/**
 * Swamp's warning says that what this checkout saved may be lost. Once another
 * command has run here, a new checkout must have all of it. An old version may
 * be gone, since swamp keeps only so many.
 */
async function reachedOthers(
  repo: Repo,
  saved: [string, number][],
): Promise<void> {
  const here = await everyRecord(repo);
  await repo.clone(async (other) => {
    const there = await everyRecord(other);
    assertEquals(lostOf(saved, there), [], "they never reached the datastore");
    const names = new Set(there.map(String));
    assertEquals(here.filter((it) => !names.has(String(it))), [], "not there");
    console.log(`all ${saved.length} records reached the datastore after it`);
  });
}

async function trying(
  shared: Shared,
  { served, rounds }: Case,
  covered: Coverage,
): Promise<void> {
  covered.add("cases");
  if (served) covered.add("cases with serve");
  const tell = async (incidents: Incidents) => {
    const { repo, discord } = incidents;
    // Nothing at the target hides a second message.
    discord.knowsNonces = false;
    for (const [name, source] of Object.entries(await files())) {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/models", name),
        source,
      );
    }
    await repo.workflow(
      "acme-planning",
      await stage("planning", "acme_planned", true),
    );
    await Deno.writeTextFile(join(repo.dir, "slow"), "");
    await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Full" });

    const killedAt = async (who: "killed" | "server killed", pid: number) => {
      const last = await lastOf(repo, pid);
      const point = !last
        ? "without the claim"
        : last === "claimed"
        ? "with it, before the work"
        : last === "start"
        ? "in the work"
        : (await repo.data(ITEM, "_lifecycle")).state === "planning"
        ? "after the work, before the move"
        : "after the move";
      covered.add(`${who} ${point}`);
    };
    const play = async (
      start: (...args: string[]) => Deno.ChildProcess,
      server?: {
        restart(between: () => Promise<void>): Promise<void>;
        pid(): number;
      },
    ) => {
      for (const { runs, crash, losesReply } of rounds) {
        discord.onHandled = losesReply
          ? () => {
            discord.onHandled = () => {};
            covered.add("late replies");
            return after(2_000).then(() => {});
          }
          : () => {};
        await Promise.all([
          ...runs.map(async ({ by, after: wait, killed }) => {
            await after(wait);
            const run = start(...COMMANDS[by]);
            let isOver = false;
            const status = run.status.then(() => isOver = true);
            if (killed !== null) {
              // Through a server the work is not in this process.
              const at = server && typeof killed !== "number" ? 3_000 : killed;
              if (await reached(repo, at, run.pid, () => isOver)) {
                run.kill("SIGKILL");
                await status;
                if (server) covered.add("clients of a server killed");
                else await killedAt("killed", run.pid);
              }
            }
            await status;
          }),
          ...(server && crash !== null
            ? [(async () => {
              const pid = server.pid();
              const end = Date.now() + 15_000;
              if (await reached(repo, crash, pid, () => Date.now() > end)) {
                await server.restart(() => killedAt("server killed", pid));
              }
            })()]
            : []),
        ]);
      }
    };
    if (served) {
      await repo.crashing((server) => play(server.client, server));
    } else await play((...args) => repo.start(...args));
    discord.onHandled = () => {};

    // What cron does, until a person is needed.
    let entries = 1;
    let state = "planning";
    for (let n = 0; n < 12 && state !== "approving"; n++) {
      const { ok, output } = await repo.swamp(...(n % 2 ? HEAL : DRIVE));
      // Swamp's warning comes after the run, which did what it did.
      const isUnconfirmed = !ok && covered.isUnconfirmed(output);
      if (isUnconfirmed) {
        const saved = await everyRecord(repo);
        await repo.must("behavior", "create", "@demo/work", `after-${n}`);
        await reachedOthers(repo, saved);
      }
      if (ok || isUnconfirmed) state = (await next(repo)).state as string;
      if (state === "needs_attention") {
        // What the last run was told may be about something newer.
        const { claim } = await repo.data(
          `lease-${ITEM}-stage-planning`,
          "lease-main",
        );
        const { count } = claim as { count: number };
        assertEquals(count, 3, "it went to a person before maxClaims");
        await repo.run(ITEM, "acme_resume");
        state = "planning";
        entries++;
      } else if (!ok && output.includes("behavior lifecycle set")) {
        // A move was cut off, and swamp asks a person where the item is.
        await repo.must(
          ...["behavior", "lifecycle", "set", ITEM, "planning"],
        );
        entries++;
      } else if (ok && state === "planning") {
        const { why } = await repo.data(
          `lease-${ITEM}-stage-planning`,
          "claim-main",
        );
        // A move that was cut off a moment ago looks like one that goes on.
        if (String(why).includes("is being moved")) await after(121_000);
      }
    }
    assertEquals(state, "approving", "the item is stuck without a reason");
    const turns = await worked(repo);
    assert(
      turns.length <= 3 * entries,
      `${turns.length} starts in ${entries} entries`,
    );
    await incidents.passed(ITEM);
    const again = ["workflow", "run", "outputs", "--input", `item=${ITEM}`];
    const { ok, output } = await repo.swamp(...again);
    if (!ok) {
      assert(covered.isUnconfirmed(output), output);
      const saved = await everyRecord(repo);
      await repo.must(...again);
      await reachedOthers(repo, saved);
    }
    assertEquals(discord.messages.length, 1, "messages");
    assertEquals((await incidents.note(ITEM)).state, "delivered");
  };
  await Incidents.with("bot", tell, { timeoutSeconds: 1 }, shared);
}

for (const datastore of datastores) {
  Deno.test(`in any order of drives, a person, serve and kills on ${nameOf(datastore)}: one run at a time, and one message`, async () => {
    const covered = new Coverage();
    let isWhole = false;
    try {
      await fc.assert(
        fc.asyncProperty(
          cases,
          (it) => onItsOwn(datastore, (shared) => trying(shared, it, covered)),
        ),
        { numRuns: RUNS, endOnFailure: true },
      );
      isWhole = true;
    } finally {
      covered.tell(nameOf(datastore), isWhole);
    }
  });
}
