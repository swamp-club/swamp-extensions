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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import {
  assertEventSourceExportConformance,
  type EventSourceExport,
  waitFor,
} from "@swamp-club/swamp-testing";
import { eventSource } from "../extensions/eventSources/rabbitmq.ts";
import { bundledSource } from "../testing/bundle_check.ts";
import { type Host, start } from "../testing/host.ts";
import { type Broker, pause, sideBySide, startBroker } from "./docker.ts";

const QUEUE = "orders";
const SLOW = { timeoutMs: 30_000 };
/** What RabbitMQ drops a message after, unless the queue says otherwise. */
const DELIVERY_LIMIT = 20;

const configFor = (
  { url }: Broker,
  more: Record<string, unknown> = {},
) => ({ url, queue: QUEUE, ...more });
const never = () => new Promise<void>(() => {});
const emits = (host: Host, count = 1) =>
  waitFor(() => host.emitted.length === count, `${count} events`, SLOW);
const empties = (broker: Broker, queue = QUEUE) =>
  waitFor(async () => await broker.count(queue) === 0, "an empty queue", SLOW);

/** The run fails with this text. serve starts it again, unless it is final. */
async function fails(host: Host, text: string, { final = false } = {}) {
  const error = await assertRejects(() => host.ended, Error, text);
  assertEquals("stopSource" in error && error.stopSource === true, final);
}

async function conforms(source: EventSourceExport, type: string) {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.channel.assertQueue(QUEUE, {
    arguments: { "x-queue-type": type },
  });
  let published = 0;
  await assertEventSourceExportConformance(source, {
    config: configFor(broker),
    upstream: {
      publish: async () => {
        await operator.publish(QUEUE, "{}");
        published++;
      },
      acknowledged: async () => published - await broker.count(QUEUE),
      // the broker does so by itself once the consumer is gone
      redeliver: () => {},
    },
    settleMs: 400,
    ...SLOW,
  });
}

/** Restarts the broker while an event is held. */
async function restarted() {
  await using broker = await startBroker();
  {
    await using operator = await broker.connect();
    await operator.channel.assertQueue(QUEUE, {
      arguments: { "x-queue-type": "quorum" },
    });
    await operator.publish(QUEUE, "1");
  }
  const holding = start(eventSource, configFor(broker), never);
  await emits(holding);
  await broker.restart();
  await fails(holding, "lost the connection");
  holding.stop();

  const again = start(eventSource, configFor(broker));
  await emits(again);
  assertEquals(again.emitted[0].id, holding.emitted[0].id);
  assertEquals(again.emitted[0].attributes.redelivered, "true");
  await empties(broker);
  again.stop();
  await again.ended;
}

/** Holds an event past the queue's ack timeout, without and with a longer one. */
async function ackTimeout() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.channel.assertQueue(QUEUE, {
    arguments: { "x-queue-type": "quorum", "x-consumer-timeout": 6_000 },
  });
  await operator.publish(QUEUE, "1");
  const holding = start(eventSource, configFor(broker), never);
  await emits(holding);
  const id = holding.emitted[0].id;
  await fails(holding, "ackTimeoutSeconds");
  holding.stop();
  assertEquals(await broker.count(QUEUE), 1);

  const longer = start(
    eventSource,
    configFor(broker, { ackTimeoutSeconds: 60 }),
    () => pause(12_000),
  );
  await emits(longer);
  assertEquals(longer.emitted[0].id, id);
  await empties(broker);
  assertEquals(longer.emitted.length, 1);
  longer.stop();
  await longer.ended;
}

/**
 * The README's section on quorum queues: what is lost, and what prevents it.
 * serve stops the source at the first message without an id. Here it is started
 * again each time, as an older swamp does.
 */
async function deliveryLimit() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  const { channel } = operator;
  await channel.assertQueue("dead");
  const queues = ["plain", "dead-lettered", "unlimited"];
  for (const queue of queues) {
    await channel.assertQueue(queue, {
      arguments: { "x-queue-type": "quorum" },
    });
  }
  // on queues that exist, as the README has it
  await broker.control(
    ...["set_policy", "a", "^dead-lettered$"],
    '{"dead-letter-exchange":"","dead-letter-routing-key":"dead"}',
  );
  await broker.control(
    "set_policy",
    "b",
    "^unlimited$",
    '{"delivery-limit":-1}',
  );
  await pause(500);
  await Promise.all(queues.map(async (queue) => {
    await operator.publish(queue, "1", { messageId: undefined });
    for (let run = 0; run <= DELIVERY_LIMIT; run++) {
      const host = start(eventSource, configFor(broker, { queue }));
      await fails(host, "id.from", { final: true });
      // until the message is back in the queue
      await pause(50);
      if (run === 0) {
        await waitFor(
          async () => await broker.count(queue) === 1,
          "the message to be back",
          SLOW,
        );
      }
    }
  }));
  await empties(broker, "plain");
  await empties(broker, "dead-lettered");
  await pause(500);
  assertEquals(await broker.count("dead"), 1);
  assertEquals(await broker.count("unlimited"), 1);
}

async function queueTypes() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.channel.assertQueue("stream", {
    arguments: { "x-queue-type": "stream" },
  });
  const stream = start(eventSource, configFor(broker, { queue: "stream" }));
  // a stream hands out only what arrives later
  await pause(1_000);
  await operator.publish("stream", "1");
  await fails(stream, "is a stream", { final: true });
  assertEquals(stream.emitted.length, 0);

  await operator.channel.assertQueue("classic");
  await operator.publish("classic", "1", { headers: { "x-stream-offset": 0 } });
  const classic = start(eventSource, configFor(broker, { queue: "classic" }));
  await emits(classic);
  await empties(broker, "classic");
  classic.stop();
  await classic.ended;
  const refused = start(
    eventSource,
    configFor(broker, { queue: "classic", ackTimeoutSeconds: 60 }),
  );
  await fails(refused, "only quorum queues do", { final: true });

  const held = start(eventSource, configFor(broker, { queue: "classic" }));
  await waitFor(
    async () =>
      (await operator.channel.checkQueue("classic")).consumerCount === 1,
    "a consumer",
    SLOW,
  );
  await operator.channel.deleteQueue("classic");
  await fails(held, "queue was deleted");
}

/** Every header type RabbitMQ clients send, over the wire. */
async function headers() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.channel.assertQueue(QUEUE);
  await operator.publish(QUEUE, '{"id":"A-1"}', {
    messageId: "unused",
    headers: {
      id: 12,
      text: "é",
      at: { "!": "timestamp", value: 1_798_000_000 },
      list: ["a", 1.5],
    },
  });
  const id = { from: "header", name: "id" };
  const host = start(eventSource, configFor(broker, { id }));
  await emits(host);
  assertEquals(host.emitted[0], {
    id: "orders:12",
    body: { id: "A-1" },
    attributes: {
      "header.id": "12",
      "header.text": "é",
      "header.at": "2026-12-23T04:26:40.000Z",
      "header.list": '["a",1.5]',
      exchange: "",
      routingKey: QUEUE,
      redelivered: "false",
      bodyFormat: "json",
    },
  });
  host.stop();
  await host.ended;
}

/** Each run is stopped right after its emit resolved. */
async function stoppedAfterEmit() {
  await using broker = await startBroker();
  await using operator = await broker.connect();
  await operator.channel.assertQueue(QUEUE);
  const seen = new Set<string>();
  for (let run = 0; run < 10; run++) {
    await operator.publish(QUEUE, "1");
    const host: Host = start(eventSource, configFor(broker), () => {
      queueMicrotask(() => queueMicrotask(() => host.stop()));
      return Promise.resolve();
    });
    await host.ended;
    for (const { id } of host.emitted) seen.add(id);
    assertStringIncludes(host.emitted[0].id, "orders:");
  }
  // had an acknowledgement been lost, a run would have had that message again
  assert(seen.size === 10, `${seen.size} of 10 messages were delivered once`);
}

Deno.test("broker: source and bundle conform on both queue types", async (t) => {
  const dir = await Deno.makeTempDir();
  try {
    const bundle = await bundledSource(dir);
    await sideBySide(t, {
      "the source, classic": () => conforms(eventSource, "classic"),
      "the source, quorum": () => conforms(eventSource, "quorum"),
      "the bundle, classic": () => conforms(bundle, "classic"),
      "the bundle, quorum": () => conforms(bundle, "quorum"),
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("broker: holds, restarts, limits and queue types", (t) =>
  sideBySide(t, {
    "a restarted broker delivers the held message again": restarted,
    "an ack timeout ends the run, and can be raised": ackTimeout,
    "a message without an id meets the delivery limit": deliveryLimit,
    "streams are refused, and a deleted queue ends the run": queueTypes,
    "headers arrive as text": headers,
    "a stop right after emit loses no acknowledgement": stoppedAfterEmit,
  }));
