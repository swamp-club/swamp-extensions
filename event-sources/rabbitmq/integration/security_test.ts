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

import { assertRejects, assertStringIncludes } from "@std/assert";
import { waitFor } from "@swamp-club/swamp-testing";
import { eventSource } from "../extensions/eventSources/rabbitmq.ts";
import { start } from "../testing/host.ts";
import { type Broker, run, sideBySide, startBroker } from "./docker.ts";

const SLOW = { timeoutMs: 30_000 };

async function addOrder(broker: Broker): Promise<void> {
  await using operator = await broker.connect();
  await operator.channel.assertQueue("orders");
  await operator.publish("orders", "{}");
}

/** Reads the one message and acknowledges it. */
async function reads(broker: Broker, config: Record<string, unknown>) {
  await addOrder(broker);
  const host = start(eventSource, { queue: "orders", ...config });
  try {
    await waitFor(() => host.emitted.length === 1, "the event", SLOW);
    await waitFor(
      async () => await broker.count("orders") === 0,
      "the acknowledgement",
      SLOW,
    );
  } finally {
    host.stop();
  }
  await host.ended;
}

async function fails(config: Record<string, unknown>, text: string) {
  const host = start(eventSource, { queue: "orders", ...config });
  const { message } = await assertRejects(() => host.ended, Error);
  assertStringIncludes(message, text);
}

/** A CA, and certificates it signed, as files in `dir`. */
async function makeCertificates(dir: string): Promise<void> {
  const openssl = (...args: string[]) => run("openssl", args);
  const key = ["-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1"];
  for (const ca of ["ca", "other"]) {
    await openssl(
      ...["req", "-x509", ...key, "-nodes", "-subj", `/CN=${ca}`],
      ...["-keyout", `${dir}/${ca}.key`, "-out", `${dir}/${ca}.pem`],
    );
  }
  const names = {
    server: "IP:127.0.0.1",
    elsewhere: "DNS:elsewhere",
    client: "DNS:c",
  };
  for (const [name, san] of Object.entries(names)) {
    await openssl(
      ...["req", "-x509", ...key, "-nodes", "-subj", `/CN=${name}`],
      ...["-CA", `${dir}/ca.pem`, "-CAkey", `${dir}/ca.key`],
      ...["-addext", `subjectAltName=${san}`],
      ...["-addext", "basicConstraints=critical,CA:FALSE"],
      ...["-keyout", `${dir}/${name}.key`, "-out", `${dir}/${name}.pem`],
    );
    // the broker's user in the container is not the one that made the file
    await Deno.chmod(`${dir}/${name}.key`, 0o644);
  }
  await Deno.chmod(dir, 0o755);
}

const tlsConfig = (certificate: string, ...more: string[]) => [
  "listeners.tcp = none",
  "listeners.ssl.default = 5671",
  "ssl_options.cacertfile = /c/ca.pem",
  `ssl_options.certfile = /c/${certificate}.pem`,
  `ssl_options.keyfile = /c/${certificate}.key`,
  ...more,
];

Deno.test("broker: TLS", async (t) => {
  const dir = await Deno.makeTempDir();
  try {
    await makeCertificates(dir);
    const pem = (file: string) => Deno.readTextFileSync(`${dir}/${file}`);
    const ca = pem("ca.pem");
    const client = { cert: pem("client.pem"), key: pem("client.key") };
    const secure = ({ url }: Broker) => url.replace("amqp:", "amqps:");
    await sideBySide(t, {
      "a client certificate": async () => {
        await using broker = await startBroker({
          dir,
          config: tlsConfig(
            "server",
            "ssl_options.verify = verify_peer",
            "ssl_options.fail_if_no_peer_cert = true",
          ),
          tls: { ca, ...client },
        });
        const url = secure(broker);
        await reads(broker, { url, tls: { ca, ...client } });
        await fails({ url, tls: { ca } }, "client certificate");
        await fails(
          { url, tls: { ca: pem("other.pem"), ...client } },
          "check tls.ca",
        );
        await fails({ url }, "check tls.ca");
        await fails({ url: broker.url }, "whether it wants amqps://");
      },
      "a certificate for another host": async () => {
        await using broker = await startBroker({
          dir,
          config: tlsConfig("elsewhere"),
          tls: { ca, checkServerIdentity: () => undefined },
        });
        await fails({ url: secure(broker), tls: { ca } }, "another host name");
      },
      "a broker without TLS": async () => {
        await using broker = await startBroker();
        await fails({ url: secure(broker) }, "does not speak TLS");
      },
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("broker: logins, virtual hosts and only the listed permissions", async () => {
  await using broker = await startBroker();
  const { control, port } = broker;
  const as = (login: string, vhost = "") => ({
    url: `amqp://${login}@127.0.0.1:${port}/${vhost}`,
  });
  await control("add_user", "reader", "p@ss/w%rd");
  await control("set_permissions", "reader", "^$", "^$", "^orders$");
  await control("add_user", "other", "x");
  await control("set_permissions", "other", "^$", "^$", "^$");
  await control("add_vhost", "a/b%");
  const reader = `reader:${encodeURIComponent("p@ss/w%rd")}`;
  await reads(broker, as(reader));
  await reads(broker, as(reader, "%2F"));
  await fails(as("reader:wrong"), "check the user and password");
  await fails(as("other:x"), "may not read the queue");
  await fails(as(reader, "none"), "virtual host");
  await fails(as(reader, encodeURIComponent("a/b%")), "virtual host");
  await fails({ ...as("guest:guest"), queue: "absent" }, "create it");
  // the user may go there now, and only the queue is missing
  await control("set_permissions", "-p", "a/b%", "reader", "^$", "^$", ".*");
  await fails(as(reader, encodeURIComponent("a/b%")), "create it");
});
