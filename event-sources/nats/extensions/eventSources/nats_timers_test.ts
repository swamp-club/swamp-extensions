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

/** Tests that wait on the source's own timers, apart so that they run beside the rest. */

import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import { waitFor } from "@swamp-club/swamp-testing";
import { startFakeNatsServer } from "../../testing/fake_nats_server.ts";
import { start } from "../../testing/host.ts";
import { eventSource } from "./nats.ts";

const configFor = (server: { address: string }) => ({
  servers: [server.address],
  stream: "ORDERS",
  durable: "swamp",
  ackWaitSeconds: 5,
});

Deno.test("eventSource: keeps a message its own while emit is held", async () => {
  await using server = startFakeNatsServer();
  server.publish();
  const taken = Promise.withResolvers<void>();
  const host = start(eventSource, configFor(server), () => taken.promise);
  await waitFor(() => server.heartbeats >= 2, "two heartbeats", {
    timeoutMs: 10_000,
  });
  assertEquals(server.acknowledged(), 0);
  taken.resolve();
  await waitFor(() => server.acknowledged() === 1, "the acknowledgement");
  host.stop();
  await host.ended;
});

Deno.test("eventSource: ends when an acknowledgement is not confirmed", async () => {
  await using server = startFakeNatsServer();
  server.ackMode = "silent";
  server.publish();
  const host = start(eventSource, configFor(server));
  const { message } = await assertRejects(() => host.ended, Error);
  assertStringIncludes(message, "did not confirm an acknowledgement");
});
