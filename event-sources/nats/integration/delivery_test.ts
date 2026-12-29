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

import { assertEquals, assertNotEquals, assertRejects } from "@std/assert";
import { jetstream } from "@nats-io/jetstream";
import {
  assertEventSourceExportConformance,
  type EventSourceExport,
  type EventUpstream,
  waitFor,
} from "@swamp-club/swamp-testing";
import { eventSource } from "../extensions/eventSources/nats.ts";
import { bundledSource } from "../testing/bundle_check.ts";
import { start } from "../testing/host.ts";
import { type Operator, startBroker } from "./docker.ts";

const STREAM = { name: "ORDERS", subjects: ["orders.>"] };
const ACK_WAIT = { ackWaitSeconds: 5 };
const SLOW = { timeoutMs: 20_000 };

const configFor = (address: string, durable = "swamp") => ({
  servers: [address],
  stream: STREAM.name,
  durable,
  ...ACK_WAIT,
});

/** The stream as the conformance check drives it. */
function upstreamOf(
  { connection, manager }: Operator,
  durable: string,
): EventUpstream {
  return {
    publish: async () => {
      await jetstream(connection).publish("orders.new", "{}");
    },
    // with one message pending at a time, everything up to the floor is done
    acknowledged: async () => {
      const info = await manager.consumers.info(STREAM.name, durable)
        .catch(() => undefined);
      return info?.ack_floor.stream_seq ?? 0;
    },
    // the server does so by itself after the ack wait
    redeliver: () => {},
  };
}

async function conforms(source: EventSourceExport) {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.manager.streams.add(STREAM);
  await assertEventSourceExportConformance(source, {
    config: configFor(broker.address),
    upstream: upstreamOf(operator, "swamp"),
    settleMs: 300,
    ...SLOW,
  });
}

/** Publishes `body` and returns nothing until the stream holds it. */
const publish = async ({ connection }: Operator, body: string) => {
  await jetstream(connection).publish("orders.new", body);
};

Deno.test("broker: source and bundle conform, and hold, restart and recreate work", async (t) => {
  const dir = await Deno.makeTempDir();
  const together = { sanitizeOps: false, sanitizeResources: false };
  // each has a server of its own, so they run side by side
  const step = (name: string, fn: () => Promise<void>) =>
    t.step({ name, fn, ...together, sanitizeExit: false });
  try {
    const results = await Promise.all([
      step("the source conforms", () => conforms(eventSource)),
      step(
        "the bundle conforms",
        async () => conforms(await bundledSource(dir)),
      ),
      step("an emit held past the ack wait is delivered once", heldEmit),
      step("a restarted server goes on where it stopped", restarted),
      step("a recreated stream gives new ids", recreated),
      step("each start begins where it says", starts),
    ]);
    assertEquals(results.every((ok) => ok), true);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

async function heldEmit() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.manager.streams.add(STREAM);
  await publish(operator, "1");
  const host = start(
    eventSource,
    configFor(broker.address),
    () => new Promise((resolve) => setTimeout(resolve, 12_000)),
  );
  const info = () => operator.manager.consumers.info(STREAM.name, "swamp");
  await waitFor(() => host.emitted.length === 1, "the event", SLOW);
  await waitFor(
    async () => (await info()).ack_floor.stream_seq === 1,
    "the acknowledgement",
    SLOW,
  );
  assertEquals((await info()).delivered.consumer_seq, 1);
  assertEquals(host.emitted.length, 1);
  host.stop();
  await host.ended;
}

async function restarted() {
  await using broker = await startBroker();
  {
    await using operator = await broker.connect();
    await operator.manager.streams.add(STREAM);
    await publish(operator, "1");
  }
  const holding = start(
    eventSource,
    configFor(broker.address),
    () => new Promise(() => {}),
  );
  await waitFor(() => holding.emitted.length === 1, "the event", SLOW);
  await broker.restart();
  await assertRejects(() => holding.ended, Error, "lost the connection");
  holding.stop();

  const again = start(eventSource, configFor(broker.address));
  await waitFor(() => again.emitted.length === 1, "the event again", SLOW);
  assertEquals(again.emitted[0].id, holding.emitted[0].id);
  again.stop();
  await again.ended;
}

async function recreated() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  const { streams } = operator.manager;
  await streams.add(STREAM);
  await publish(operator, "1");
  const first = start(eventSource, configFor(broker.address));
  await waitFor(() => first.emitted.length === 1, "the first event", SLOW);
  await streams.delete(STREAM.name);
  await streams.add(STREAM);
  await assertRejects(() => first.ended, Error);
  await publish(operator, "2");
  const second = start(eventSource, configFor(broker.address));
  await waitFor(() => second.emitted.length === 1, "the second event", SLOW);
  assertNotEquals(second.emitted[0].id, first.emitted[0].id);
  assertEquals(
    [first, second].map((h) => h.emitted[0].id.split(":")[1]),
    ["1", "1"],
  );
  second.stop();
  await second.ended;
}

async function starts() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.manager.streams.add(STREAM);
  await publish(operator, "1");
  await publish(operator, "2");
  await new Promise((resolve) => setTimeout(resolve, 50));
  const time = new Date().toISOString();
  const from = {
    all: "all",
    new: "new",
    sequence: { sequence: 2 },
    time: { time },
  };
  const hosts = Object.entries(from).map(([durable, start_]) => ({
    durable,
    host: start(eventSource, {
      ...configFor(broker.address, durable),
      start: start_,
    }),
  }));
  await waitFor(
    async () => {
      const { consumer_count } = (await operator.manager.streams.info(
        STREAM.name,
      )).state;
      return consumer_count === 4;
    },
    "four durables",
    SLOW,
  );
  await publish(operator, "3");
  const got = () =>
    Object.fromEntries(
      hosts.map(({ durable, host }) => [
        durable,
        host.emitted.map((e) => e.body),
      ]),
    );
  const wanted = { all: [1, 2, 3], new: [3], sequence: [2, 3], time: [3] };
  await waitFor(
    () => hosts.every(({ host }) => host.emitted.at(-1)?.body === 3),
    "the last event everywhere",
    SLOW,
  );
  assertEquals(got(), wanted);
  // a second start finds its own durable, whatever form the server gave it
  for (const { durable, host } of hosts) {
    host.stop();
    await host.ended;
    const again = start(eventSource, {
      ...configFor(broker.address, durable),
      start: from[durable as keyof typeof from],
    });
    await publish(operator, "4");
    await waitFor(() => again.emitted.length > 0, `${durable} again`, SLOW);
    again.stop();
    await again.ended;
  }
}
