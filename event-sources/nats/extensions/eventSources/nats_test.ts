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

import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import {
  assertEventSourceExportConformance,
  waitFor,
} from "@swamp-club/swamp-testing";
import {
  type FakeNatsServer,
  startFakeNatsServer,
  type WireConsumer,
} from "../../testing/fake_nats_server.ts";
import { start as startHost } from "../../testing/host.ts";
import type { SourceEvent } from "./_lib/event.ts";
import { eventSource } from "./nats.ts";

const configFor = (
  server: { address: string },
  more: Record<string, unknown> = {},
) => ({
  servers: [server.address],
  stream: "ORDERS",
  durable: "swamp",
  ...more,
});

const start = (
  server: { address: string },
  emit?: (event: SourceEvent) => Promise<void>,
  more?: Record<string, unknown>,
) => startHost(eventSource, configFor(server, more), emit);

const pulling = (server: FakeNatsServer) => () =>
  server.requests.some((r) => r.includes("MSG.NEXT"));
const never = () => new Promise<void>(() => {});
const acks = (server: FakeNatsServer) =>
  server.requests.filter((r) => r.startsWith("$JS.ACK")).length;

/** The durable the source makes for `configFor`, with changes. */
const durable = (changes: WireConsumer = {}): WireConsumer => ({
  durable_name: "swamp",
  ack_policy: "explicit",
  ack_wait: 30_000_000_000,
  max_ack_pending: 1,
  max_deliver: -1,
  deliver_policy: "all",
  ...changes,
});

Deno.test("eventSource: conforms", async () => {
  await using upstream = startFakeNatsServer();
  await assertEventSourceExportConformance(eventSource, {
    config: configFor(upstream),
    invalidConfigs: [{}, { ...configFor(upstream), durable: "a.b" }],
    upstream,
  });
});

Deno.test("eventSource: creates the durable once, and asks for nothing it does not need", async () => {
  await using server = startFakeNatsServer();
  server.publish("{}", "orders.us.new");
  server.publish('{"id":1}', "orders.eu.new");
  for (let run = 0; run < 2; run++) {
    const host = start(server, undefined, { subjects: ["orders.eu.>"] });
    await waitFor(() => server.acknowledged() === 1, "one acknowledged");
    await waitFor(pulling(server), "a pull");
    host.stop();
    await host.ended;
    assertEquals(host.emitted.length, run === 0 ? 1 : 0);
  }
  assertEquals(server.consumer, {
    ...durable(),
    filter_subject: "orders.eu.>",
  });
  assertEquals(
    [...new Set(server.requests)].filter((r) => !r.startsWith("$JS.ACK")),
    [
      "$JS.API.CONSUMER.INFO.ORDERS.swamp",
      "$JS.API.CONSUMER.CREATE.ORDERS.swamp.orders.eu.>",
      "$JS.API.CONSUMER.MSG.NEXT.ORDERS.swamp",
    ],
  );
});

Deno.test("eventSource: accepts a durable however the server words it", async () => {
  await using server = startFakeNatsServer();
  server.consumer = durable({
    filter_subjects: ["b", "a"],
    deliver_policy: "by_start_time",
    opt_start_time: "2026-12-01T00:00:00Z",
  });
  const host = start(server, undefined, {
    subjects: ["a", "b"],
    start: { time: "2026-12-01T01:00:00.000+01:00" },
  });
  await waitFor(pulling(server), "a pull");
  host.stop();
  await host.ended;
});

Deno.test("eventSource: refuses a durable that does not fit and leaves it alone", async () => {
  await using server = startFakeNatsServer();
  for (
    const [changes, problem] of [
      [{ ack_policy: "none" }, "ack policy"],
      [{ max_ack_pending: 1000 }, "max ack pending"],
      [{ max_deliver: 5 }, "max deliver"],
      [{ backoff: [1_000_000_000] }, "backoff"],
      [{ inactive_threshold: 1 }, "inactive threshold"],
      [{ headers_only: true }, "headers only"],
      [{ deliver_subject: "x" }, "push consumer"],
      [{ ack_wait: 1_000_000_000 }, "ack wait"],
      [{ filter_subject: "orders.eu" }, "filter subjects"],
      [{ deliver_policy: "new" }, "another start"],
    ] as const
  ) {
    server.consumer = durable(changes);
    const host = start(server);
    const { message } = await assertRejects(() => host.ended, Error);
    assertStringIncludes(message, problem);
    assertStringIncludes(message, "'swamp'");
    assertEquals(server.consumer, durable(changes));
  }
});

Deno.test("eventSource: does not acknowledge an event that emit refused", async () => {
  await using server = startFakeNatsServer();
  server.publish();
  const host = start(server, () => Promise.reject(new Error("refused")));
  await assertRejects(() => host.ended, Error, "refused");
  assertEquals(acks(server), 0);
});

Deno.test("eventSource: a lost connection ends the run, idle or with an emit held", async () => {
  await using server = startFakeNatsServer();
  const idle = start(server);
  await waitFor(pulling(server), "a pull");
  server.dropConnections();
  await assertRejects(() => idle.ended, Error, "lost the connection to NATS");

  server.publish();
  const holding = start(server, never);
  await waitFor(() => holding.emitted.length === 1, "an event");
  server.dropConnections();
  await assertRejects(() => holding.ended, Error, "lost the connection");
  // serve now rejects the emit that was left behind; nothing may be unhandled
  holding.stop();
  assertEquals(acks(server), 0);
});

Deno.test("eventSource: an abort right after emit resolved does not lose the acknowledgement", async () => {
  await using server = startFakeNatsServer();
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
});

Deno.test("eventSource: ends when its durable is deleted", async () => {
  await using server = startFakeNatsServer();
  const host = start(server);
  await waitFor(pulling(server), "a pull");
  server.deleteConsumer();
  await assertRejects(() => host.ended, Error, "deleted");
});

Deno.test("eventSource: an abort during connect leaves no connection open", async () => {
  const greeted = Promise.withResolvers<void>();
  await using server = startFakeNatsServer({ greetAfter: greeted.promise });
  const host = start(server);
  await waitFor(() => server.connections === 1, "a connection");
  host.stop();
  await host.ended;
  greeted.resolve();
  await waitFor(() => server.connections === 0, "the late one to be closed");
});

Deno.test("eventSource: an answer that makes no sense ends the run with one line", async () => {
  for (const greeting of ["HTTP/1.1 400 Bad Request\r\n", "INFO {oops}\r\n"]) {
    await using server = startFakeNatsServer({ greeting });
    const { message } = await assertRejects(() => start(server).ended, Error);
    assertStringIncludes(message, "could not connect to NATS");
    assertEquals(message.includes("\n"), false);
  }
  for (const reply of ["<html>", "{}", '{"error":{}}']) {
    await using server = startFakeNatsServer();
    server.intercept = () => reply;
    const { message } = await assertRejects(() => start(server).ended, Error);
    assertStringIncludes(message, "'ORDERS'");
  }
});

Deno.test("eventSource: tries the next server when one is down", async () => {
  await using server = startFakeNatsServer();
  // nothing listens on port 2
  const host = start(server, undefined, {
    servers: ["127.0.0.1:2", server.address],
  });
  await waitFor(pulling(server), "a pull");
  host.stop();
  await host.ended;
});

Deno.test("eventSource: says so when no server can be reached", async () => {
  const host = start({ address: "127.0.0.1:2" });
  await assertRejects(() => host.ended, Error, "check servers");
});
