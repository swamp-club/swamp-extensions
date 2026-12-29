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
import type { CalledBy, RunModelResult } from "../lib/context.ts";
import { assertNeverMasked } from "./masked.ts";
import { errorCodeOf } from "../lib/errors.ts";
import type { Delivery } from "../slot_lib/output.ts";
import { model as outputs } from "../../ledgers/outputs/extensions/models/outputs.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { SlotHost } from "./slot_host.ts";

export type Asked = "create" | "update" | "find";
/**
 * What goes wrong with one request: the target is down, says to wait two
 * minutes, does not allow it, or does it and its reply is lost.
 */
export type Fault = "down" | "limited" | "denied" | "lost";

export interface OutsideReply {
  readonly status: number;
  readonly id?: string;
  /** For 429. */
  readonly seconds?: number;
  /** The connection must break instead of sending this. */
  readonly isLost: boolean;
}

/** Another system, holding objects that each show a text. */
export class Outside {
  readonly objects = new Map<string, { text: string; marker: string }>();
  readonly asked: Asked[] = [];
  /** What happens to the next requests, in order; null for nothing. */
  readonly faults: (Fault | null)[] = [];
  /** Called when a request was handled, before its reply. */
  onRequest: (asked: Asked) => void | Promise<void> = () => {};
  /** Whether it answers a create it has seen with the object it made. */
  knowsMarkers = false;
  #made = 0;

  async handle(
    asked: Asked,
    { id, text = "", marker = "" }: {
      id?: string;
      text?: string;
      marker?: string;
    },
  ): Promise<OutsideReply> {
    this.asked.push(asked);
    // Only what is made can be lost: a search leaves that for the next request.
    const fault = asked === "find" && this.faults[0] === "lost"
      ? null
      : this.faults.shift() ?? null;
    const reply = this.#reply(asked, { id, text, marker }, fault);
    await this.onRequest(asked);
    return { ...reply, isLost: fault === "lost" };
  }

  #reply(
    asked: Asked,
    { id, text, marker }: { id?: string; text: string; marker: string },
    fault: Fault | null,
  ): { status: number; id?: string; seconds?: number } {
    if (fault === "down") return { status: 503 };
    if (fault === "limited") return { status: 429, seconds: 120 };
    if (fault === "denied") return { status: 403 };
    const known = [...this.objects].find(([, it]) => it.marker === marker)?.[0];
    if (asked === "find") return { status: 200, id: known };
    if (asked === "update") {
      const object = this.objects.get(id ?? "");
      if (!object) return { status: 404 };
      object.text = text;
      return { status: 200, id };
    }
    if (this.knowsMarkers && known) return { status: 200, id: known };
    const made = `object-${++this.#made}`;
    this.objects.set(made, { text, marker });
    return { status: 200, id: made };
  }

  texts(): string[] {
    return [...this.objects.values()].map(({ text }) => text);
  }
}

/** What the suite needs to know about an output to test it. */
export interface OutputCase {
  model: LedgerModel;
  /**
   * Its settings for this outside system. It shows `content.text`, and when it
   * cannot tell whether an object was made it looks for it, makes another, or
   * asks a person.
   */
  settings(
    outside: Outside,
    whenUnsure: "find" | "resend" | "person",
  ): Record<string, unknown>;
  /** Other valid ones. */
  otherSettings(outside: Outside): Record<string, unknown>;
  /** Settings it refuses. */
  badSettings: Record<string, unknown>[];
  /** Names of settings that are there for secrets, and never saved. */
  forSecrets?: readonly string[];
}

const NAME = "chat";
const PURPOSE = "message";

class Killed extends Error {}

/** An output in memory, with an item and its real outputs ledger. */
export class OutputHost extends SlotHost {
  readonly outputs: LedgerHost;
  readonly type: string;
  /** Kills the run once this many calls were answered or records written. */
  killAfter = Infinity;
  isDead = false;
  #steps = 0;

  constructor(
    model: LedgerModel,
    settings: Record<string, unknown>,
    purposes?: Record<string, unknown>,
  ) {
    super(NAME, { model: mortal(model, () => this), settings });
    this.type = model.type;
    const { type } = this;
    this.outputs = new LedgerHost(
      calledBy(outputs as unknown as LedgerModel, () => this.#caller),
      `${this.item.name}-outputs`,
      {
        purposes: purposes ?? {
          [PURPOSE]: {
            output: { type, name: NAME },
            content: { text: "item.title" },
          },
        },
      },
      this.item,
    );
  }

  #caller?: CalledBy;
  /** Called when the ledger answered, before the output goes on. */
  onAnswered: (method: string) => void = () => {};

  /** Counts a step of a run, which can be its last. */
  step(): void {
    if (this.isDead || ++this.#steps >= this.killAfter) {
      this.isDead = true;
      throw new Killed("killed");
    }
  }

  protected override async call(
    options: {
      definition: string;
      method: string;
      arguments?: Record<string, unknown>;
    },
  ): Promise<RunModelResult> {
    if (this.isDead) throw new Killed("killed");
    if (options.definition !== this.outputs.name) return super.call(options);
    this.called.push(`${options.definition}.${options.method}`);
    let result: RunModelResult;
    this.#caller = { modelType: this.type, modelName: this.name };
    try {
      if (this.refuseOnce.delete(`${options.definition}.${options.method}`)) {
        throw new Error("lock timeout");
      }
      await this.outputs.run({
        method: options.method,
        arguments: options.arguments ?? {},
      });
      const name = `${
        options.method === "inspect" ? "inspection" : "attempt"
      }-${options.arguments?.purpose}`;
      const attributes = structuredClone(this.outputs.data.get(name));
      result = {
        ok: true,
        resources: attributes ? [{ name, attributes }] : [],
      };
    } catch (error) {
      result = { ok: false, error: { message: (error as Error).message } };
    } finally {
      this.#caller = undefined;
    }
    this.step();
    this.onAnswered(options.method);
    return result;
  }

  async openItem(title: string): Promise<void> {
    await this.item.run("open", { title });
  }

  /** Changes what the item says, and works out what to show. */
  async want(title: string): Promise<void> {
    const main = this.item.data.get("item-main");
    assert(main, "the item is not open");
    this.item.data.set("item-main", { ...main, title });
    await this.outputs.run({ method: "render", arguments: {} });
  }

  /** Runs deliver in a new process, and says what it recorded. */
  async deliver(purpose = PURPOSE): Promise<Delivery> {
    this.isDead = false;
    this.#steps = 0;
    await this.run("deliver", { item: this.item.name, purpose });
    const record = this.records.get(`delivery-${this.item.name}-${purpose}`);
    assert(record, "result: deliver saved no delivery record");
    return record.attributes as Delivery;
  }

  /** The same, killed on the way. */
  async killed(after: number): Promise<boolean> {
    this.killAfter = after;
    try {
      await this.deliver();
      return false;
    } catch (error) {
      if (!this.isDead) throw error;
      return true;
    } finally {
      this.killAfter = Infinity;
      this.isDead = false;
    }
  }

  /** Kills a run once this many more records were written. */
  killIn(writes: number): void {
    this.killAfter = this.#steps + writes;
  }

  /** Lets every wait pass, the output's own too. */
  wait(): void {
    this.records.delete("paused-main");
    const state = structuredClone(this.outputs.data.get("state-main")) as {
      purposes: Record<
        string,
        { nextAt: string | null; attempt: { until: string } | null }
      >;
    };
    const past = new Date(0).toISOString();
    for (const it of Object.values(state.purposes)) {
      if (it.nextAt) it.nextAt = past;
      if (it.attempt) it.attempt.until = past;
    }
    this.outputs.data.set("state-main", state);
  }

  note(purpose = PURPOSE): Record<string, unknown> {
    const summary = this.item.noteOf("outputs", `out_${purpose}`)?.summary;
    assert(summary, "note: there is no summary");
    return summary;
  }
}

/** The ledger's model, told who calls it as swamp would. */
function calledBy(
  model: LedgerModel,
  caller: () => CalledBy | undefined,
): LedgerModel {
  return withContext(model, (context) => ({
    ...context,
    ...(caller() ? { calledBy: caller() } : {}),
  }));
}

/** The output's model, with each write a step at which it can be killed. */
function mortal(model: LedgerModel, host: () => OutputHost): LedgerModel {
  return withContext(model, ({ writeResource, ...context }) => ({
    ...context,
    writeResource: async (...write: unknown[]) => {
      if (host().isDead) throw new Killed("killed");
      const handle = await (writeResource as (
        ...write: unknown[]
      ) => Promise<unknown>)(...write);
      host().step();
      return handle;
    },
  }));
}

function withContext(
  model: LedgerModel,
  change: (context: Record<string, unknown>) => Record<string, unknown>,
): LedgerModel {
  return {
    ...model,
    methods: Object.fromEntries(
      Object.entries(model.methods).map(([name, method]) => [name, {
        ...method,
        execute: (args: never, context: never) =>
          method.execute(args, change(context) as never),
      }]),
    ),
  };
}

async function refusal(run: Promise<unknown>): Promise<string | undefined> {
  try {
    await run;
    return undefined;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/** Runs `output@1`. Each failure names the rule it broke, as `gone: ...`. */
export async function assertOutputConformance(test: OutputCase): Promise<void> {
  const { model } = test;
  const fresh = async (
    whenUnsure: "find" | "resend" | "person" = "find",
    title = "one",
  ) => {
    const outside = new Outside();
    const host = new OutputHost(model, test.settings(outside, whenUnsure));
    await host.run("open");
    await host.openItem(title);
    await host.want(title);
    return { outside, host };
  };

  // methods and names: the ones every workflow can count on.
  for (const name of ["open", "deliver", "repin"]) {
    assert(model.methods[name], `methods: there is no "${name}"`);
  }
  const given = Object.keys(test.settings(new Outside(), "find"));
  for (const [name, method] of Object.entries(model.methods)) {
    const { shape } = method.arguments as unknown as { shape: object };
    for (const argument of Object.keys(shape)) {
      assert(
        !given.includes(argument),
        `names: ${name} takes "${argument}", which is also a setting`,
      );
    }
  }

  // open and pinned: nothing is sent before it, and no run brings settings.
  {
    const outside = new Outside();
    const other = new Outside();
    const own = test.settings(outside, "find");
    const host = new OutputHost(model, own);
    await host.openItem("one");
    await host.want("one");
    assert(await refusal(host.deliver()), "open: it delivered before open");
    assertEquals(outside.asked, [], "open: it sent something before open");
    await host.run("open");
    await host.run("open");
    host.settings = test.otherSettings(other);
    assertEquals(
      errorCodeOf(await refusal(host.run("open")) ?? ""),
      "already_open",
      "open: replaced settings that were in use",
    );
    await host.deliver();
    assertEquals(other.asked, [], "pinned: a run brought its own target");
    for (const settings of test.badSettings) {
      const bad = new OutputHost(model, settings);
      assert(
        await refusal((async () => await bad.run("open"))()),
        `open: accepted ${JSON.stringify(settings)}`,
      );
    }
  }

  // once: created, then left alone, then updated in place.
  {
    const { outside, host } = await fresh();
    const { result, id } = await host.deliver();
    assertEquals(result, "created", "once: the first delivery");
    assert(id && outside.objects.has(id), "once: it lost the object's id");
    assertEquals(host.note().state, "delivered", "note: after a delivery");
    assertEquals(host.note().id, id, "note: the object's id");
    await host.want("one");
    assertEquals((await host.deliver()).result, "nothing", "once: no change");
    assertEquals(
      outside.asked,
      ["find", "create"],
      "once: it did not look first, or sent the same again",
    );
    await host.want("two");
    assertEquals(host.note().state, "behind", "note: after a change");
    assertEquals((await host.deliver()).result, "updated", "update:");
    assertEquals(outside.texts(), ["two"], "update: the object's text");
  }

  // gone: made again, with the new id on record and used from then on.
  {
    const { outside, host } = await fresh();
    const first = (await host.deliver()).id;
    outside.objects.clear();
    await host.want("two");
    const again = await host.deliver();
    assertEquals(again.result, "recreated", "gone:");
    assert(again.id !== first, "gone: it kept the old id");
    assertEquals(host.note().id, again.id, "gone: the new id was lost");
    await host.want("three");
    assertEquals((await host.deliver()).result, "updated", "gone: afterwards");
    assertEquals(outside.texts(), ["three"], "gone: the texts");
  }

  // failure: on record, never thrown, and tried again only when it is due.
  {
    const { outside, host } = await fresh();
    outside.faults.push("limited");
    const failed = await host.deliver();
    assertEquals(failed.result, "failed", "failure: a 429");
    assertEquals(host.note().state, "behind", "failure: the note");
    assert(host.note().reason, "failure: the note gives no reason");
    const next = +new Date(String(host.note().nextAt)) - Date.now();
    assert(next > 100_000 && next <= 120_000, "failure: the wait it was told");
    assertEquals((await host.deliver()).result, "nothing", "failure: too soon");
    assertEquals(outside.asked.length, 1, "failure: it asked too soon");
    host.wait();
    assertEquals((await host.deliver()).result, "created", "failure: later");
  }

  // refused: tried once, and left for a person.
  {
    const { outside, host } = await fresh();
    await host.deliver();
    await host.want("two");
    outside.faults.push("denied");
    assertEquals((await host.deliver()).result, "refused", "refused:");
    assertEquals(host.note().state, "stuck", "refused: the note");
    assertEquals(outside.objects.size, 1, "refused: it made another object");
    host.wait();
    assertEquals((await host.deliver()).result, "nothing", "refused: again");
    await host.outputs.run({
      method: "retry",
      arguments: { purpose: PURPOSE },
    });
    assertEquals((await host.deliver()).result, "updated", "refused: retry");
  }

  // recording: a result the ledger did not take fails the run.
  {
    const { host } = await fresh();
    host.refuseOnce.add(`${host.outputs.name}.record`);
    assert(
      await refusal(host.deliver()),
      "recording: it looked finished when the ledger was not told",
    );
  }

  // lost and killed: an object nobody has the id of is found, not made twice.
  for (const change of [false, true]) {
    for (const how of ["lost", "killed"] as const) {
      const rule = `${how}${change ? " and changed" : ""}`;
      const { outside, host } = await fresh();
      if (how === "lost") {
        outside.faults.push("lost");
        assertEquals((await host.deliver()).result, "failed", `${rule}:`);
      } else {
        outside.onRequest = (asked) => {
          host.isDead = asked === "create";
        };
        assert(await refusal(host.deliver()), `${rule}: it went on`);
        outside.onRequest = () => {};
        assertEquals(
          (await host.deliver()).result,
          "nothing",
          `${rule}: it did not wait for what may still land`,
        );
      }
      if (change) await host.want("two");
      host.wait();
      // Not finding out is no reason to make another.
      outside.faults.push("down");
      assertEquals((await host.deliver()).result, "failed", `${rule}: no find`);
      assertEquals(
        outside.asked.at(-1),
        "find",
        `${rule}: it did not look for the object first`,
      );
      host.wait();
      assertEquals((await host.deliver()).result, "found", `${rule}: then`);
      assertEquals(
        outside.texts(),
        [change ? "two" : "one"],
        `${rule}: the texts`,
      );
      assertEquals(host.note().state, "delivered", `${rule}: the note`);
    }
  }

  // unheard: on a shared datastore a killed clone's records never get here. So
  // it looks before the first one too, and makes none while it cannot tell.
  for (const change of [false, true]) {
    const { outside, host } = await fresh();
    await host.deliver();
    const other = new OutputHost(model, test.settings(outside, "find"));
    other.outputs.itemId = host.outputs.itemId;
    await other.openItem("one");
    await other.want("one");
    await other.run("open");
    if (change) await other.want("two");
    outside.faults.push("down");
    assertEquals((await other.deliver()).result, "failed", "unheard: no find");
    assertEquals(other.note().unsure, false, "unheard: nothing was made");
    other.wait();
    assertEquals((await other.deliver()).result, "found", "unheard:");
    assertEquals(
      outside.texts(),
      [change ? "two" : "one"],
      "unheard: it sent the same again",
    );
  }

  // neighbour: another factory with an item of that name has its own object.
  // Also where a marker may be another's: then it does not look at all.
  for (const isKnown of [true, false]) {
    const { outside, host } = await fresh();
    const other = new OutputHost(model, test.settings(outside, "find"));
    await other.openItem("other");
    await other.want("other");
    await other.run("open");
    if (!isKnown) {
      host.outputs.itemId = undefined;
      other.outputs.itemId = undefined;
    }
    for (const one of [host, other]) {
      assertEquals((await one.deliver()).result, "created", "neighbour:");
    }
    assertEquals(
      outside.texts(),
      ["one", "other"],
      "neighbour: it wrote over another factory's object",
    );
    assertEquals(
      outside.asked,
      isKnown ? ["find", "create", "find", "create"] : ["create", "create"],
      "neighbour: what it asked",
    );
  }

  // unsure: without find, it does what the settings say and nothing else.
  for (const knowsMarkers of [false, true]) {
    const { outside, host } = await fresh("resend");
    outside.knowsMarkers = knowsMarkers;
    outside.faults.push("lost");
    await host.deliver();
    await host.want("two");
    host.wait();
    await host.deliver();
    assertEquals(
      outside.texts(),
      knowsMarkers ? ["two"] : ["one", "two"],
      "unsure: resend, to a target that knows markers or does not",
    );
    assertEquals(host.note().state, "delivered", "unsure: resend, the note");
  }
  {
    const { outside, host } = await fresh("person");
    outside.faults.push("lost");
    await host.deliver();
    host.wait();
    assertEquals((await host.deliver()).result, "refused", "unsure: person");
    assertEquals(outside.objects.size, 1, "unsure: person, it made another");
    assertEquals(host.note().state, "stuck", "unsure: person, the note");
    const [id] = outside.objects.keys();
    await host.outputs.run({
      method: "retry",
      arguments: { purpose: PURPOSE, id },
    });
    assertEquals((await host.deliver()).result, "updated", "unsure: found");
  }

  // late: a run that wakes up after its time sends nothing more, since by then
  // a person may have looked and another run may have started.
  for (const when of ["before the first request", "between two"] as const) {
    const { outside, host } = await fresh("person");
    const { now } = Date;
    const wake = () => {
      Date.now = () => now() + 600_000;
    };
    if (when === "between two") {
      await host.deliver();
      outside.objects.clear();
      await host.want("two");
      outside.onRequest = wake;
    } else {
      host.onAnswered = (method) => {
        if (method === "begin") wake();
      };
    }
    const asked = outside.asked.length;
    try {
      assertEquals((await host.deliver()).result, "failed", `late: ${when}`);
    } finally {
      Date.now = now;
      host.onAnswered = () => {};
      outside.onRequest = () => {};
    }
    assertEquals(outside.objects.size, 0, `late: ${when}, it made an object`);
    assertEquals(
      outside.asked.length - asked,
      when === "between two" ? 1 : 0,
      `late: ${when}, it went on`,
    );
    assertEquals(host.note().unsure, false, `late: ${when}, nothing was made`);
    host.wait();
    await host.deliver();
    assertEquals(outside.objects.size, 1, `late: ${when}, afterwards`);
  }

  // landing: the last request ends early enough to land before the ledger lets
  // anybody else act.
  {
    const { outside, host } = await fresh("person");
    const { now } = Date;
    let until = 0;
    host.onAnswered = (method) => {
      if (method !== "begin") return;
      const { purposes } = host.outputs.data.get("state-main") as {
        purposes: Record<string, { attempt: { until: string } }>;
      };
      until = +new Date(purposes[PURPOSE].attempt.until);
      // Two seconds are left when a request of one second would start.
      Date.now = () => until - 2_000;
    };
    try {
      await host.deliver();
    } finally {
      Date.now = now;
    }
    assertEquals(outside.asked, [], "landing: it left no time to land");
  }

  // clocks: a remote worker's can be ahead of the ledger's, or behind it.
  for (const hours of [1, -1]) {
    const { outside, host } = await fresh("person");
    const { now } = Date;
    Date.now = () => now() + hours * 3_600_000;
    try {
      const { result } = await host.deliver();
      assertEquals(result, "created", `clocks: ${hours} hours ahead`);
      // It still notices that it slept.
      outside.objects.clear();
      await host.want("two");
      outside.onRequest = () => {
        Date.now = () => now() + hours * 3_600_000 + 600_000;
      };
      await host.deliver();
      assertEquals(outside.objects.size, 0, `clocks: ${hours} hours, late`);
    } finally {
      Date.now = now;
      outside.onRequest = () => {};
    }
  }

  // kills: wherever a run dies, the next ones end with one right object.
  for (const start of ["first", "update", "gone"] as const) {
    for (let after = 1;; after++) {
      const { outside, host } = await fresh();
      if (start !== "first") {
        await host.deliver();
        if (start === "gone") outside.objects.clear();
        await host.want("two");
      }
      if (!await host.killed(after)) break;
      const wanted = start === "first" ? "one" : "two";
      for (let run = 0; run < 3; run++) {
        host.wait();
        await host.deliver();
      }
      const rule = `kills: ${start}, step ${after}`;
      assertEquals(outside.texts(), [wanted], rule);
      assertEquals(host.note().state, "delivered", rule);
      assertEquals(host.note().id, [...outside.objects.keys()][0], rule);
    }
  }

  // remote: on another machine, what a call answers must be read by version.
  {
    const { outside, host } = await fresh();
    host.remote = true;
    assertEquals((await host.deliver()).result, "created", "remote: first");
    await host.want("two");
    assertEquals((await host.deliver()).result, "updated", "remote: then");
    assertEquals(outside.texts(), ["two"], "remote: the texts");
  }

  // together: content that changed on the way is delivered next, in place.
  {
    const { outside, host } = await fresh();
    const main = host.item.data.get("item-main");
    outside.onRequest = () => {
      outside.onRequest = () => {};
      host.item.data.set("item-main", { ...main, title: "two" });
      return host.outputs.run({ method: "render", arguments: {} });
    };
    await host.deliver();
    assertEquals(host.note().state, "behind", "together: the note");
    assertEquals((await host.deliver()).result, "updated", "together:");
    assertEquals(outside.texts(), ["two"], "together: the texts");
  }

  // masked: nothing is sent with what swamp writes in place of a secret.
  await assertNeverMasked({
    model,
    settings: test.settings(new Outside(), "find"),
    given: "created",
    forSecrets: test.forSecrets,
  });
}
