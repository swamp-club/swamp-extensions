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
import { addressOf, configSchema } from "./config.ts";

const BASE = { url: "amqps://swamp:pw@rabbit.example.com", queue: "orders" };
const PEM = "-----BEGIN CERTIFICATE-----\nAAAA\n-----END CERTIFICATE-----";

/** The messages of a refused config; empty when it is accepted. */
function refusals(config: Record<string, unknown>): string[] {
  const parsed = configSchema.safeParse({ ...BASE, ...config });
  return parsed.success ? [] : parsed.error.issues.map((i) => i.message);
}

Deno.test("addressOf: takes a URL apart", () => {
  assertEquals(addressOf("amqp://localhost"), {
    protocol: "amqp",
    hostname: "localhost",
    port: 5672,
    vhost: "",
    isLocal: true,
  });
  assertEquals(addressOf("amqps://us%40er:p%2Fw%25@h.example:1234/a%2Fb"), {
    protocol: "amqps",
    hostname: "h.example",
    port: 1234,
    username: "us@er",
    password: "p/w%",
    // amqplib decodes it
    vhost: "a%2Fb",
    isLocal: false,
  });
  const ipv6 = addressOf("amqps://[::1]/");
  assertEquals([ipv6?.hostname, ipv6?.port, ipv6?.isLocal], [
    "::1",
    5671,
    true,
  ]);
});

Deno.test("configSchema: fills in the defaults", () => {
  assertEquals(configSchema.parse(BASE), {
    ...BASE,
    id: { from: "message-id" },
    heartbeatSeconds: 30,
    allowPlaintextAuth: false,
  });
});

Deno.test("configSchema: accepts every form of an id and TLS", () => {
  for (
    const config of [
      { id: { from: "message-id" } },
      { id: { from: "header", name: "x-id" } },
      { id: { from: "body-hash" } },
      { ackTimeoutSeconds: 7200 },
      { tls: {} },
      { tls: { ca: PEM, cert: PEM, key: PEM } },
    ]
  ) assertEquals(refusals(config), [], JSON.stringify(config));
});

Deno.test("configSchema: refuses what RabbitMQ or the source could not use", () => {
  for (
    const config of [
      { url: "" },
      { url: "rabbit.example.com:5672" },
      { url: "https://rabbit.example.com" },
      { url: "amqps://" },
      { url: "amqps://a.example?heartbeat=5" },
      { url: "amqps://a.example/#x" },
      { url: "amqps://a:%zz@a.example" },
      { url: "amqps://a.example:99999" },
      { queue: "" },
      { queue: "é".repeat(128) },
      { id: "message-id" },
      { id: { from: "header" } },
      { id: { from: "body-hash", name: "x" } },
      { heartbeatSeconds: 0 },
      { ackTimeoutSeconds: 1.5 },
      { tls: { cert: PEM } },
      { tls: { ca: "/etc/ca.pem" } },
      { url: "amqp://localhost", tls: {} },
      { que: "orders" },
    ]
  ) assertEquals(refusals(config).length > 0, true, JSON.stringify(config));
});

Deno.test("configSchema: keeps a password off an open network", () => {
  const url = "amqp://a:b@rabbit.example.com";
  assertStringIncludes(refusals({ url })[0], "in the clear");
  assertEquals(refusals({ url, allowPlaintextAuth: true }), []);
  assertEquals(refusals({ url: "amqp://a:b@localhost" }), []);
  assertEquals(refusals({ url: "amqp://a:b@127.0.0.1:5672/x" }), []);
  assertEquals(refusals({ url: "amqp://a:b@127.0.0.1.example.com" }).length, 1);
  assertEquals(refusals({ url: "amqp://rabbit.example.com" }), []);
});

Deno.test("configSchema: marks every secret sensitive and repeats none", () => {
  const { url, tls } = configSchema.shape;
  const sensitive = (field: { meta(): unknown }) =>
    (field.meta() as { sensitive?: boolean } | undefined)?.sensitive === true;
  assertEquals(sensitive(url), true);
  assertEquals(sensitive(tls.unwrap().shape.key.unwrap()), true);

  const secret = "hunter2";
  const all = [
    ...refusals({ url: `amqp://a:${secret}@b.example` }),
    ...refusals({ url: `amqps://a:${secret}@b.example:99999` }),
    ...refusals({ tls: { key: secret } }),
  ];
  assertEquals(all.length > 2, true);
  assertEquals(all.join().includes(secret), false);
});
