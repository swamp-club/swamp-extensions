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

import { assert } from "@std/assert";
import fc from "fast-check";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { withOneAnswer } from "../../testing/one_answer.ts";
import { startOf } from "./_lib/holder.ts";
import { model } from "./lease.ts";

/** How long a claim and a workspace are for here. */
const MINUTES = 30;
const TERM = 100;
const MINUTE = 60_000;
const STAGE = "lease-acme-42-stage-building";
const SPACE = "lease-acme-42";
/** Another process that surely runs while this test does. */
const RUNNING = { pid: Deno.ppid, started: await startOf(Deno.ppid) ?? "" };

interface Process {
  computer: number;
  alive: boolean;
}
/** A run of the stage in one process. Swamp can go on with it in another. */
interface Worker {
  process: Process;
  turn: number;
  subject: string;
  since: number;
  works: boolean;
  /** Its turn of the workspace, which a run that goes on still knows. */
  space?: { turn: number; since: number };
  /** Swamp took its process for dead, once. */
  parted?: boolean;
}

/** Which worker: one of those there are, or the newest. */
type Which = number | "newest";
type Op =
  | { do: "claim"; computer: number }
  | { do: "acquire" | "end" | "kill" | "part"; which: Which }
  | { do: "goOn"; which: Which; computer: number }
  | { do: "wait"; minutes: number };

const which: fc.Arbitrary<Which> = fc.nat(3);
const computer = fc.nat(1);
const one: fc.Arbitrary<Op> = fc.oneof(
  {
    weight: 4,
    arbitrary: computer.map((computer) => ({ do: "claim", computer })),
  },
  {
    weight: 13,
    arbitrary: fc.record({
      do: fc.constantFrom("acquire", "acquire", "end", "kill", "part"),
      which,
    }),
  },
  {
    weight: 5,
    arbitrary: fc.record({ do: fc.constant("goOn"), which, computer }),
  },
  {
    weight: 4,
    arbitrary: fc.record({
      do: fc.constant("wait"),
      minutes: fc.constantFrom(5, 16, MINUTES + 1, TERM + 1),
    }),
  },
) as fc.Arbitrary<Op>;
/**
 * A stage that swamp goes on with elsewhere while its first process still
 * works, and a claim after it. By chance alone that is rare.
 */
const elsewhere: fc.Arbitrary<Op[]> = fc.record({
  computer,
  before: fc.constantFrom(0, 16),
  after: fc.constantFrom(0, 16, MINUTES + 1),
  last: fc.constantFrom(5, MINUTES + 1),
}).map(({ computer, before, after, last }) => [
  { do: "claim", computer },
  { do: "wait", minutes: before },
  { do: "acquire", which: "newest" },
  { do: "part", which: "newest" },
  { do: "wait", minutes: after },
  { do: "goOn", which: "newest", computer: 1 - computer },
  { do: "wait", minutes: last },
  { do: "claim", computer: 1 - computer },
  { do: "acquire", which: "newest" },
]);
const orders = fc.array(
  fc.oneof(
    { weight: 12, arbitrary: one.map((op) => [op]) },
    { weight: 1, arbitrary: elsewhere },
  ),
  { minLength: 3, maxLength: 40 },
).map((parts) => parts.flat());

class Factory {
  now = 0;
  workers: Worker[] = [];
  /** What swamp may go on with, as it was when its process was lost. */
  readonly cutOff: Worker[] = [];
  readonly holders = new Map<number, Process>();
  readonly seen = { claims: 0, wentOn: 0, handedOver: 0, elsewhere: 0 };
  here = "";
  started = "";

  constructor(
    readonly subject: string,
    readonly stage: LedgerHost,
    readonly space: LedgerHost,
  ) {}

  static async open(): Promise<Factory> {
    const item = new RealItem("wi-1", { leases: [SPACE] });
    const subject = await item.advance("plan", "v1");
    const stage = new LedgerHost(model, STAGE, { maxClaims: 100 }, item);
    stage.records.set("wi-1", [{
      name: "_lifecycle",
      version: 2,
      modelType: "@swamp/factory/item",
      createdAt: new Date().toISOString(),
      attributes: { state: "building" },
    }]);
    const space = new LedgerHost(
      model,
      SPACE,
      { workspace: { path: "acme-42" }, term: TERM, maxHold: 1000 },
      item,
    );
    return new Factory(subject, stage, space);
  }

  /** The claim as a process sees it: this test is only one. */
  seenFrom(process: Process) {
    const last = this.stage.data.get("lease-main");
    if (!last) return;
    const holder = this.holders.get(Number(last.turn))!;
    const { process: mine, ...rest } = last as { process: object };
    this.stage.data.set("lease-main", {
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

  /** What has to be so after every step. */
  check() {
    const alive = this.workers.filter(({ process, works }) =>
      process.alive && works
    );
    const turns = new Set(alive.map(({ turn }) => turn));
    assert(turns.size === alive.length, "two have one turn");
    const inTime = alive.filter(({ since }) => this.now - since < MINUTES);
    assert(inTime.length < 2, "two do the stage");
    const inside = alive.filter(({ space }) =>
      space && this.now - space.since < TERM
    );
    assert(
      inside.length < 2,
      `two are in the workspace, by ${
        new Set(inside.map(({ space }) => space!.turn)).size
      } turns`,
    );
  }

  async claim(computer: number) {
    const process = { computer, alive: true };
    this.seenFrom(process);
    await this.stage.run({
      method: "claim",
      arguments: { item: "wi-1", state: "building", minutes: MINUTES },
    });
    const { won, turn, subject } = this.stage.data.get("claim-main") as {
      won: boolean;
      turn: number;
      subject: string;
    };
    if (!won) return;
    const last = this.stage.data.get("lease-main") as {
      process: { computer: string; started: string };
    };
    this.here = last.process.computer;
    this.started = last.process.started;
    this.holders.set(turn, process);
    this.seen.claims++;
    this.workers.push({ process, turn, subject, since: this.now, works: true });
  }

  async keep(worker: Worker): Promise<{ mayWork: boolean; mine: boolean }> {
    const { process, turn } = worker;
    this.seenFrom(process);
    await this.stage.run({ method: "keep", arguments: { turn } });
    const { mayWork, mine } = this.stage.data.get("keep-main") as {
      mayWork: boolean;
      mine: boolean;
    };
    if (mine && this.holders.get(turn) !== process) {
      this.holders.set(turn, process);
      worker.since = this.now;
    }
    return { mayWork, mine };
  }

  async acquire(worker: Worker) {
    if (worker.space || !worker.works) return;
    worker.works = (await this.keep(worker)).mayWork;
    if (!worker.works) return;
    this.space.records.set(STAGE, [{
      name: "lease-main",
      version: 1,
      modelType: model.type,
      createdAt: new Date().toISOString(),
      attributes: this.stage.data.get("lease-main")!,
    }]);
    const stage = { lease: STAGE, turn: worker.turn };
    const before = this.space.data.get("lease-main");
    try {
      await this.space.run({
        method: "acquire",
        arguments: { subject: this.subject, stage },
      });
    } catch (error) {
      if (String(error).includes("lease_held")) return;
      throw error;
    }
    if (
      before && !before.ended && Date.parse(String(before.until)) > Date.now()
    ) {
      this.seen.handedOver++;
    }
    const { turn } = this.space.data.get("lease-main") as { turn: number };
    worker.space = { turn, since: this.now };
  }

  /** The stage's last steps, each only while the claim is this run's. */
  async end(worker: Worker) {
    this.workers = this.workers.filter((other) => other !== worker);
    const { turn, subject, space } = worker;
    if (!(await this.keep(worker)).mine) return;
    if (space) {
      try {
        await this.space.run({
          method: "release",
          arguments: { subject: this.subject, turn: space.turn },
        });
      } catch (error) {
        if (!String(error).includes("lease_lost")) throw error;
      }
    }
    await this.stage.run({ method: "release", arguments: { subject, turn } });
  }

  async goOn(cut: Worker, computer: number) {
    this.cutOff.splice(this.cutOff.indexOf(cut), 1);
    const process = { computer, alive: true };
    const worker = { ...cut, process, parted: false };
    if (cut.process.alive && cut.process.computer !== computer) {
      this.seen.elsewhere++;
    }
    if (!(await this.keep(worker)).mayWork) return await this.end(worker);
    this.seen.wentOn++;
    this.workers.push(worker);
  }

  async do(op: Op) {
    const from = (all: Worker[], which: Which) =>
      which === "newest" ? all.at(-1) : all[which % all.length];
    if (op.do === "wait") {
      this.now += op.minutes;
      return;
    }
    if (op.do === "claim") return await this.claim(op.computer);
    if (op.do === "goOn") {
      const cut = from(this.cutOff, op.which);
      return cut && await this.goOn(cut, op.computer);
    }
    const worker = from(this.workers, op.which);
    if (!worker) return;
    if (op.do === "acquire") return await this.acquire(worker);
    if (op.do === "end") return await this.end(worker);
    // Killed or only out of reach, swamp may go on with it.
    if (!worker.parted) this.cutOff.push({ ...worker });
    worker.parted = true;
    if (op.do === "kill") {
      worker.process.alive = false;
      this.workers = this.workers.filter((other) => other !== worker);
    }
  }
}

Deno.test("claim, keep and acquire: one worker per turn, stage and workspace, also when a run goes on elsewhere", async () => {
  const restore = withOneAnswer();
  const clock = Date.now;
  const began = clock();
  const seen = { claims: 0, wentOn: 0, handedOver: 0, elsewhere: 0 };
  try {
    await fc.assert(
      fc.asyncProperty(orders, async (all) => {
        const factory = await Factory.open();
        Date.now = () => began + factory.now * MINUTE;
        for (const op of all) {
          await factory.do(op);
          factory.check();
        }
        for (const key of Object.keys(seen) as (keyof typeof seen)[]) {
          seen[key] += factory.seen[key];
        }
      }),
      { numRuns: Number(Deno.env.get("FACTORY_PROPERTY_RUNS") ?? 2000) },
    );
  } finally {
    Date.now = clock;
    restore();
  }
  assert(Object.values(seen).every((times) => times > 0), "it tried nothing");
  console.log("tried", seen);
});
