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
import fc from "fast-check";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { withOneAnswer } from "../../testing/one_answer.ts";
import { startOf } from "./_lib/holder.ts";
import { model } from "./lease.ts";

/** How long a stage may take here, and what its claim says about it. */
const LONGEST = 25;
const MINUTES = 30;
const MAX_CLAIMS = 3;
const MINUTE = 60_000;
const WORKING = ["planning", "building"];
/** Another process that surely runs while this test does. */
const RUNNING = { pid: Deno.ppid, started: await startOf(Deno.ppid) ?? "" };
const NEXT: Record<string, string> = { planning: "building", building: "done" };

/** A process of swamp; a server has many runs in one. */
interface Process {
  computer: number;
  alive: boolean;
}
interface Run {
  process: Process;
  state: string;
  entry: number;
  since: number;
  subject: string;
  turn: number;
  done: boolean;
}

type Op =
  | { do: "start"; computer: number; served: boolean; lost: boolean }
  | { do: "work" | "end" | "fail" | "kill"; run: number }
  | { do: "wait"; minutes: number }
  | { do: "goOn"; run: number; computer: number }
  | { do: "crash"; computer: number }
  | { do: "person"; to: string };

const run = fc.nat(5);
const ops: fc.Arbitrary<Op> = fc.oneof(
  {
    weight: 6,
    arbitrary: fc.record({
      do: fc.constant("start" as const),
      computer: fc.nat(1),
      served: fc.boolean(),
      lost: fc.nat(9).map((n) => n === 0),
    }),
  },
  {
    weight: 4,
    arbitrary: fc.record({ do: fc.constant("work" as const), run }),
  },
  { weight: 3, arbitrary: fc.record({ do: fc.constant("end" as const), run }) },
  {
    weight: 2,
    arbitrary: fc.record({ do: fc.constant("fail" as const), run }),
  },
  {
    weight: 2,
    arbitrary: fc.record({ do: fc.constant("kill" as const), run }),
  },
  {
    weight: 3,
    arbitrary: fc.record({
      do: fc.constant("crash" as const),
      computer: fc.nat(1),
    }),
  },
  {
    weight: 4,
    arbitrary: fc.record({
      do: fc.constant("goOn" as const),
      run,
      computer: fc.nat(1),
    }),
  },
  {
    weight: 2,
    arbitrary: fc.record({
      do: fc.constant("wait" as const),
      minutes: fc.integer({ min: 1, max: 20 }),
    }),
  },
  {
    weight: 2,
    arbitrary: fc.record({
      do: fc.constant("person" as const),
      to: fc.constantFrom("planning", "building", "needs_attention"),
    }),
  },
);

class Factory {
  state = "planning";
  entry = 1;
  now = 0;
  readonly runs: Run[] = [];
  /** Those of a killed server, which swamp may continue at any time. */
  readonly cutOff: Run[] = [];
  goneOn = 0;
  readonly claims = new Map<number, number>();
  readonly leases = new Map<string, LedgerHost>();
  readonly holders = new Map<string, Process>();
  readonly servers: Process[] = [0, 1].map((computer) => ({
    computer,
    alive: true,
  }));

  constructor(readonly item: RealItem) {}

  move(to: string) {
    this.state = to;
    this.entry++;
  }

  lease(state: string): LedgerHost {
    let host = this.leases.get(state);
    if (!host) {
      host = new LedgerHost(
        model,
        `lease-acme-42-stage-${state}`,
        { maxClaims: MAX_CLAIMS },
        this.item,
      );
      this.leases.set(state, host);
    }
    host.records.set("wi-1", [{
      name: "_lifecycle",
      version: this.entry,
      modelType: "@swamp/factory/item",
      createdAt: new Date().toISOString(),
      attributes: { state: this.state },
    }]);
    return host;
  }

  /** What a computer sees of the process in the record: this test is only one. */
  seenFrom(process: Process, state: string, host: LedgerHost) {
    const last = host.data.get("lease-main");
    if (!last) return;
    const holder = this.holders.get(`${state} ${last.turn}`)!;
    const { process: mine, ...rest } = last as { process: object };
    host.data.set("lease-main", {
      ...rest,
      process: {
        ...mine,
        computer: holder.computer === process.computer ? this.here : "another",
        ...(holder.alive && holder !== process ? RUNNING : {
          pid: Deno.pid,
          started: holder.alive ? this.started : "long ago",
        }),
      },
    });
  }
  here = "";
  started = "";

  async claim(process: Process, lost = false) {
    const { state, entry } = this;
    const host = this.lease(state);
    this.seenFrom(process, state, host);
    await host.run({
      method: "claim",
      arguments: { item: "wi-1", state, minutes: MINUTES },
    });
    const answer = host.data.get("claim-main") as {
      won: boolean;
      exhausted: boolean;
      why: string;
      turn: number;
      subject: string;
    };
    assert(answer.why, "it does not say why");
    if (!answer.won) return answer;
    const last = host.data.get("lease-main") as {
      turn: number;
      process: { computer: string; started: string };
    };
    this.here = last.process.computer;
    this.started = last.process.started;
    this.holders.set(`${state} ${last.turn}`, process);
    this.claims.set(entry, (this.claims.get(entry) ?? 0) + 1);
    assert(this.claims.get(entry)! <= MAX_CLAIMS, "claimed too often");
    // One whose answer was lost does no work, and nobody ends it.
    if (lost) return answer;
    const other = this.runs.find((run) => run.state === state);
    assertEquals(other, undefined, `two runs at once in "${state}"`);
    this.runs.push({
      ...{ process, state, entry, since: this.now, done: false },
      ...{ subject: answer.subject, turn: answer.turn },
    });
    return answer;
  }

  /** A server goes on with a run, whose next step asks whether it may. */
  async goOn(run: Run, process: Process) {
    this.cutOff.splice(this.cutOff.indexOf(run), 1);
    const host = this.lease(run.state);
    const before = this.holders.get(`${run.state} ${run.turn}`);
    this.seenFrom(process, run.state, host);
    // A guard can be asked more than once, and all answers are the same.
    let answer: { mayWork: boolean; mine: boolean } | undefined;
    for (let n = 0; n < 2; n++) {
      await host.run({ method: "keep", arguments: { turn: run.turn } });
      const { mayWork, mine } = host.data.get("keep-main") as {
        mayWork: boolean;
        mine: boolean;
      };
      if (answer) assertEquals({ mayWork, mine }, answer, "asked again");
      answer = { mayWork, mine };
      if (mine) this.holders.set(`${run.state} ${run.turn}`, process);
    }
    if (!answer!.mine) return;
    const going = { ...run, process, since: this.now };
    if (!answer!.mayWork) {
      this.runs.push(going);
      return await this.end(going);
    }
    if (before !== process) {
      this.claims.set(run.entry, this.claims.get(run.entry)! + 1);
      this.goneOn++;
    }
    assert(this.claims.get(run.entry)! <= MAX_CLAIMS, "continued too often");
    const other = this.runs.find(({ state }) => state === run.state);
    assertEquals(other, undefined, `two runs at once in "${run.state}"`);
    this.runs.push(going);
  }

  /** The stage's last step, which nobody else's claim may make fail. */
  async end(run: Run) {
    this.runs.splice(this.runs.indexOf(run), 1);
    await this.lease(run.state).run({
      method: "release",
      arguments: { subject: run.subject, turn: run.turn },
    });
  }

  kill(process: Process) {
    process.alive = false;
    const server = this.servers.indexOf(process);
    for (const run of this.runs.filter((run) => run.process === process)) {
      this.runs.splice(this.runs.indexOf(run), 1);
      if (server >= 0) this.cutOff.push(run);
    }
    if (server >= 0) this.servers[server] = { ...process, alive: true };
  }

  async wait(minutes: number) {
    // A stage has a time limit, and ends by itself.
    const over = this.now + minutes - LONGEST;
    for (const run of this.runs.filter(({ since }) => since < over)) {
      await this.end(run);
    }
    this.now += minutes;
  }

  async do(op: Op) {
    if (op.do === "wait") return await this.wait(op.minutes);
    if (op.do === "person") {
      if (this.state !== "done") this.move(op.to);
      return;
    }
    if (op.do === "start") {
      if (!WORKING.includes(this.state)) return;
      const process = op.served
        ? this.servers[op.computer]
        : { computer: op.computer, alive: true };
      await this.claim(process, op.lost);
      // By hand, a run that lost its answer ends, and its process with it.
      if (op.lost && !op.served) process.alive = false;
      return;
    }
    if (op.do === "crash") return this.kill(this.servers[op.computer]);
    if (op.do === "goOn") {
      const cut = this.cutOff[op.run % this.cutOff.length];
      if (cut) await this.goOn(cut, this.servers[op.computer]);
      return;
    }
    const run = this.runs[op.run % this.runs.length];
    if (!run) return;
    if (op.do === "kill") return this.kill(run.process);
    if (op.do === "work") {
      // Its own gate lets it on only while the item is in its state.
      if (!run.done && this.state === run.state) this.move(NEXT[run.state]);
      run.done = true;
      return;
    }
    await this.end(run);
  }

  /** What cron does: again and again, until a person is needed or it ended. */
  async settle() {
    for (const run of [...this.runs]) this.kill(run.process);
    for (const server of [...this.servers]) this.kill(server);
    for (let n = 0; n < 20 && WORKING.includes(this.state); n++) {
      const answer = await this.claim({ computer: n % 2, alive: true });
      const [run] = this.runs;
      if (answer.exhausted) {
        assert(answer.why.includes("maxClaims"), answer.why);
        this.move("needs_attention");
      } else if (run) {
        await this.do({ do: "work", run: 0 });
        await this.end(run);
      } else await this.wait(MINUTES);
    }
    assert(!WORKING.includes(this.state), `stuck in "${this.state}"`);
  }
}

Deno.test("claim: in any order of runs, kills and time, one run has a stage", async () => {
  const restore = withOneAnswer();
  const clock = Date.now;
  const began = clock();
  const seen = { claims: 0, kills: 0, goneOn: 0 };
  try {
    await fc.assert(
      fc.asyncProperty(
        fc.array(ops, { minLength: 5, maxLength: 60 }),
        async (all) => {
          const factory = new Factory(new RealItem("wi-1", { leases: [] }));
          Date.now = () => began + factory.now * MINUTE;
          for (const op of all) {
            await factory.do(op);
            if (op.do === "kill" || op.do === "crash") seen.kills++;
          }
          await factory.settle();
          seen.claims += factory.holders.size;
          seen.goneOn += factory.goneOn;
        },
      ),
      { numRuns: Number(Deno.env.get("FACTORY_PROPERTY_RUNS") ?? 2000) },
    );
  } finally {
    Date.now = clock;
    restore();
  }
  assert(Object.values(seen).every((times) => times > 0), "it tried nothing");
  console.log("tried", seen);
});
