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
  waitFor,
} from "@swamp-club/swamp-testing";
import {
  type FakeRabbitServer,
  method,
  refusal,
  startFakeRabbitServer,
} from "../../testing/fake_rabbitmq_server.ts";
import { type Host, start as startHost } from "../../testing/host.ts";
import type { SourceEvent } from "./_lib/event.ts";
import { eventSource } from "./rabbitmq.ts";

const PASSWORD = "hunter2";

const configFor = (
  { url }: { url: string },
  more: Record<string, unknown> = {},
) => ({
  url: url.replace("://", `://swamp:${PASSWORD}@`),
  queue: "orders",
  ...more,
});

const start = (
  server: { url: string },
  emit?: (event: SourceEvent) => Promise<void>,
  more?: Record<string, unknown>,
) => startHost(eventSource, configFor(server, more), emit);

const consuming = (server: FakeRabbitServer) => () =>
  server.received.includes("basic.consume");
const never = () => new Promise<void>(() => {});
const acks = (server: FakeRabbitServer) =>
  server.received.filter((name) => name === "basic.ack").length;

/**
 * The one line a failed run ends with. serve starts the source again, unless
 * the error is final.
 */
async function failureOf(
  host: Host,
  { final = false } = {},
): Promise<string> {
  const error = await assertRejects(() => host.ended, Error);
  const { message } = error;
  assertEquals("stopSource" in error && error.stopSource === true, final);
  assertEquals(message.includes("\n"), false);
  assertEquals(message.includes(PASSWORD), false);
  return message;
}

Deno.test("eventSource: conforms", async () => {
  await using upstream = startFakeRabbitServer();
  await assertEventSourceExportConformance(eventSource, {
    config: configFor(upstream),
    invalidConfigs: [{}, { ...configFor(upstream), queue: "" }],
    upstream,
  });
});

Deno.test("eventSource: asks RabbitMQ for no more than it needs", async () => {
  await using server = startFakeRabbitServer();
  server.publish();
  const host = start(server, undefined, { heartbeatSeconds: 7 });
  await waitFor(() => server.acknowledged() === 1, "the acknowledgement");
  host.stop();
  await host.ended;
  assertEquals(server.received, [
    "connection.start-ok",
    "connection.tune-ok",
    "connection.open",
    "channel.open",
    "basic.qos",
    "basic.consume",
    "basic.ack",
    "channel.close",
    "connection.close",
  ]);
  assertEquals(server.heartbeat, 7);
  assertEquals(server.consumeArguments.includes("x-consumer-timeout"), false);
});

Deno.test("eventSource: passes the ack timeout on, and says so when the queue refuses it", async () => {
  await using server = startFakeRabbitServer();
  server.intercept = (name, channel) =>
    name === "basic.consume"
      ? refusal(channel, 406, "PRECONDITION_FAILED - 'x-consumer-timeout'")
      : undefined;
  const host = start(server, undefined, { ackTimeoutSeconds: 7200 });
  assertStringIncludes(
    await failureOf(host, { final: true }),
    "only quorum queues do",
  );
  server.intercept = () => undefined;
  const taken = start(server, undefined, { ackTimeoutSeconds: 7200 });
  await waitFor(() => server.consumeArguments !== "", "a consume");
  assertStringIncludes(server.consumeArguments, "x-consumer-timeout");
  taken.stop();
  await taken.ended;
});

Deno.test("eventSource: refuses an ack timeout that the release would ignore", async () => {
  await using server = startFakeRabbitServer({ version: "4.2.9" });
  const host = start(server, undefined, { ackTimeoutSeconds: 7200 });
  const message = await failureOf(host, { final: true });
  assertStringIncludes(message, "4.3 or later");
  // the hint for a queue that refuses it would blame the wrong thing
  assertEquals(message.includes("only quorum queues"), false);
  assertEquals(server.received.includes("basic.consume"), false);
});

Deno.test("eventSource: does not acknowledge an event that emit refused", async () => {
  await using server = startFakeRabbitServer();
  server.publish();
  const host = start(server, () => Promise.reject(new Error("refused")));
  assertStringIncludes(await failureOf(host), "refused");
  assertEquals([acks(server), server.acknowledged()], [0, 0]);
});

Deno.test("eventSource: a message without an id stops the source and stays unacknowledged", async () => {
  await using server = startFakeRabbitServer();
  server.publish("private", { messageId: null });
  const host = start(server);
  const message = await failureOf(host, { final: true });
  assertStringIncludes(message, "change id.from");
  assertEquals(message.includes("private"), false);
  assertEquals([host.emitted.length, acks(server)], [0, 0]);
});

Deno.test("eventSource: ends when it can no longer acknowledge, idle or with an emit held", async () => {
  for (
    const [cut, text] of [
      [(s) => s.dropConnections(), "lost the connection to RabbitMQ"],
      [(s) => s.cancelConsumer(), "ack timeout"],
    ] as [(server: FakeRabbitServer) => void, string][]
  ) {
    await using server = startFakeRabbitServer();
    const idle = start(server);
    await waitFor(consuming(server), "a consumer");
    cut(server);
    assertStringIncludes(await failureOf(idle), text);

    server.publish();
    const holding = start(server, never);
    await waitFor(() => holding.emitted.length === 1, "an event");
    cut(server);
    assertStringIncludes(await failureOf(holding), text);
    // serve now rejects the emit that was left behind; nothing may be unhandled
    holding.stop();
    assertEquals(acks(server), 0);
  }
});

Deno.test("eventSource: says why RabbitMQ closed the channel or the connection", async () => {
  for (
    const [channel, code, text] of [
      [1, 406, "delivery acknowledgement on channel 1 timed out"],
      [0, 320, "CONNECTION_FORCED - broker forced connection closure"],
    ] as const
  ) {
    await using server = startFakeRabbitServer();
    server.publish();
    server.publish();
    // in place of the second message
    server.intercept = (name) =>
      name === "basic.ack" ? refusal(channel, code, text) : undefined;
    assertStringIncludes(await failureOf(start(server)), text);
  }
});

Deno.test("eventSource: an abort right after emit resolved does not lose the acknowledgement", async () => {
  await using server = startFakeRabbitServer();
  server.publish();
  const taken = Promise.withResolvers<void>();
  const host = start(server, () => taken.promise);
  await waitFor(() => host.emitted.length === 1, "the event");
  taken.resolve();
  // emit has resolved after these, and the acknowledgement is not sent yet
  await taken.promise;
  await taken.promise;
  assertEquals(acks(server), 0);
  host.stop();
  await host.ended;
  assertEquals(server.acknowledged(), 1);
  // amqplib would send connection.close ahead of it
  assertEquals(server.received.slice(-3), [
    "basic.ack",
    "channel.close",
    "connection.close",
  ]);
});

Deno.test("eventSource: refuses a stream, but not a queue with a stream's header", async () => {
  const headers = { "x-stream-offset": "0" };
  await using server = startFakeRabbitServer();
  server.isStream = true;
  server.publish("{}", { headers });
  const refused = start(server);
  assertStringIncludes(
    await failureOf(refused, { final: true }),
    "is a stream",
  );
  assertEquals([refused.emitted.length, acks(server)], [0, 0]);
  server.intercept = (name) =>
    name === "basic.consume"
      ? refusal(0, 540, "NOT_IMPLEMENTED - not supported by stream queues")
      : undefined;
  assertStringIncludes(
    await failureOf(start(server), { final: true }),
    "is a stream",
  );
  server.intercept = () => undefined;

  server.isStream = false;
  server.publish("{}", { headers });
  const host = start(server);
  await waitFor(() => server.acknowledged() === 2, "both");
  host.stop();
  await host.ended;
  const gets = server.received.filter((name) => name === "basic.get");
  assertEquals(gets.length, 2);
});

Deno.test("eventSource: an abort during connect leaves no connection open", async () => {
  const greeted = Promise.withResolvers<void>();
  await using server = startFakeRabbitServer({ greetAfter: greeted.promise });
  const host = start(server);
  await waitFor(() => server.connections === 1, "a connection");
  host.stop();
  await host.ended;
  greeted.resolve();
  await waitFor(() => server.connections === 0, "the late one to be closed");
});

// Deno's leak checks fail these if a socket or a heartbeat timer is left
Deno.test("eventSource: gives up on a broker that does not answer a close", async () => {
  await using server = startFakeRabbitServer();
  server.silentOn = ["channel.close", "connection.close"];
  const host = start(server);
  await waitFor(consuming(server), "a consumer");
  host.stop();
  const before = performance.now();
  await host.ended;
  assert(performance.now() - before < 5_000);
  await waitFor(() => server.connections === 0, "the socket to be closed");
});

Deno.test("eventSource: stops while a request is unanswered", async () => {
  await using server = startFakeRabbitServer();
  server.silentOn = ["basic.consume"];
  const host = start(server);
  await waitFor(consuming(server), "a consumer");
  host.stop();
  await host.ended;
  await waitFor(() => server.connections === 0, "the socket to be closed");
});

Deno.test("eventSource: an answer that makes no sense ends the run with one line", async () => {
  {
    await using server = startFakeRabbitServer({
      greeting: "HTTP/1.1 400 Bad Request\r\n\r\n",
    });
    assertStringIncludes(
      await failureOf(start(server)),
      "could not connect to RabbitMQ",
    );
  }
  await using server = startFakeRabbitServer();
  server.intercept = (name, channel) =>
    name === "basic.consume" ? method("basic.qos-ok", channel) : undefined;
  assertStringIncludes(await failureOf(start(server)), "'orders'");
});

Deno.test("eventSource: says what to check when it cannot start", async () => {
  await using server = startFakeRabbitServer();
  for (
    const [on, code, text, hint] of [
      ["connection.start-ok", 403, "ACCESS_REFUSED - Login", "user and pass"],
      ["connection.open", 530, "NOT_ALLOWED - vhost x", "virtual host"],
      ["basic.consume", 404, "NOT_FOUND - no queue 'orders'", "create it"],
      ["basic.consume", 403, "ACCESS_REFUSED - read access", "may not read"],
      ["basic.consume", 403, "ACCESS_REFUSED - in exclusive use", "alone"],
    ] as const
  ) {
    server.intercept = (name, channel) =>
      name === on ? refusal(channel, code, text) : undefined;
    assertStringIncludes(await failureOf(start(server)), hint);
  }
  // nothing listens on port 2
  const host = start({ url: "amqp://127.0.0.1:2" });
  assertStringIncludes(await failureOf(host), "check url");
});
