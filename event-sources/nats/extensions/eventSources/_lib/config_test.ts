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

import { assertEquals, assertStringIncludes } from "@std/assert";
import { configSchema } from "./config.ts";

const BASE = {
  servers: ["nats.example.com:4222"],
  stream: "ORDERS",
  durable: "swamp-orders",
};
const PEM = "-----BEGIN CERTIFICATE-----\nAAAA\n-----END CERTIFICATE-----";
const SEED = `SU${"A".repeat(56)}`;
const CREDS =
  "-----BEGIN NATS USER JWT-----\nx\n------END NATS USER JWT------\n" +
  "-----BEGIN USER NKEY SEED-----\nSUX\n------END USER NKEY SEED------";

/** The messages of a refused config; empty when it is accepted. */
function refusals(config: Record<string, unknown>): string[] {
  const parsed = configSchema.safeParse({ ...BASE, ...config });
  return parsed.success ? [] : parsed.error.issues.map((i) => i.message);
}

Deno.test("configSchema: fills in the defaults", () => {
  assertEquals(configSchema.parse(BASE), {
    ...BASE,
    start: "all",
    ackWaitSeconds: 30,
    allowPlaintextAuth: false,
  });
});

Deno.test("configSchema: accepts every form of a server, start and login", () => {
  for (
    const config of [
      { servers: ["nats://a.example", "10.0.0.1:4222", "[::1]:4222"] },
      { subjects: ["orders.eu.>", "orders.*.new"] },
      { start: "new" },
      { start: { sequence: 12 } },
      { start: { time: "2026-12-01T00:00:00Z" } },
      { auth: { nkeySeed: `${SEED}\n` } },
      { auth: { credentials: CREDS } },
      { auth: { user: "a", password: "b" }, tls: {} },
      { tls: { ca: PEM, cert: PEM, key: PEM, handshakeFirst: true } },
    ]
  ) assertEquals(refusals(config), [], JSON.stringify(config));
});

Deno.test("configSchema: refuses what NATS or the source could not use", () => {
  for (
    const config of [
      { servers: [] },
      { servers: ["nats://user:pass@a.example"] },
      { servers: ["wss://a.example"] },
      { servers: ["a.example:99999"] },
      { stream: "a.b" },
      { durable: "" },
      { subjects: [] },
      { subjects: ["a b"] },
      { start: "last" },
      { start: { sequence: 0 } },
      { start: { time: "yesterday" } },
      { ackWaitSeconds: 1 },
      { auth: {} },
      { auth: { user: "a" }, tls: {} },
      { auth: { token: "t", nkeySeed: SEED }, tls: {} },
      { auth: { credentials: "/etc/nats.creds" } },
      { tls: { cert: PEM } },
      { tls: { ca: "/etc/ca.pem" } },
      { stram: "ORDERS" },
    ]
  ) assertEquals(refusals(config).length > 0, true, JSON.stringify(config));
});

Deno.test("configSchema: keeps a password or token off an open network", () => {
  for (const auth of [{ token: "t" }, { user: "a", password: "b" }]) {
    assertStringIncludes(refusals({ auth })[0], "in the clear");
    assertEquals(refusals({ auth, tls: {} }), []);
    assertEquals(refusals({ auth, allowPlaintextAuth: true }), []);
    assertEquals(refusals({ auth, servers: ["localhost:4222"] }), []);
    const mixed = ["localhost:4222", "nats.example.com"];
    assertEquals(refusals({ auth, servers: mixed }).length, 1);
    const lookalike = ["127.0.0.1.example.com"];
    assertEquals(refusals({ auth, servers: lookalike }).length, 1);
  }
});

Deno.test("configSchema: marks every secret sensitive and repeats none", () => {
  const { auth, tls } = configSchema.shape;
  const sensitive = (field: { meta(): unknown }) =>
    (field.meta() as { sensitive?: boolean } | undefined)?.sensitive === true;
  const login = auth.unwrap().shape;
  for (
    const field of [
      login.password,
      login.token,
      login.nkeySeed,
      login.credentials,
      tls.unwrap().shape.key,
    ]
  ) assertEquals(sensitive(field) || sensitive(field.unwrap()), true);

  const secret = "hunter2";
  const all = refusals({
    servers: [`nats://a:${secret}@b`],
    auth: { nkeySeed: secret, credentials: secret },
    tls: { key: secret },
  });
  assertEquals(all.length > 0, true);
  assertEquals(all.join().includes(secret), false);
});
