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
  encodeAccount,
  encodeOperator,
  encodeUser,
  fmtCreds,
} from "@nats-io/jwt";
import { jetstream } from "@nats-io/jetstream";
import { createAccount, createOperator, createUser } from "@nats-io/nkeys";
import {
  type ConnectionOptions,
  credsAuthenticator,
  nkeyAuthenticator,
} from "@nats-io/transport-node";
import { waitFor } from "@swamp-club/swamp-testing";
import { eventSource } from "../extensions/eventSources/nats.ts";
import { start } from "../testing/host.ts";
import { type Broker, run, startBroker } from "./docker.ts";

const SLOW = { timeoutMs: 20_000 };

const configFor = (
  address: string,
  more: Record<string, unknown> = {},
) => ({ servers: [address], stream: "ORDERS", durable: "swamp", ...more });

async function addOrder(broker: Broker): Promise<void> {
  await using operator = await broker.connect();
  await operator.manager.streams.add({
    name: "ORDERS",
    subjects: ["orders.>"],
  });
  await jetstream(operator.connection).publish("orders.new", "{}");
}

/** Reads and acknowledges the one order, then stops. */
async function reads(config: Record<string, unknown>): Promise<void> {
  const host = start(eventSource, config);
  try {
    await Promise.race([
      waitFor(() => host.emitted.length === 1, "the order", SLOW),
      host.ended,
    ]);
    assertEquals(host.emitted.length, 1);
  } finally {
    host.stop();
  }
  await host.ended;
}

async function fails(
  config: Record<string, unknown>,
  ...texts: string[]
): Promise<void> {
  const host = start(eventSource, config);
  const { message } = await assertRejects(() => host.ended, Error);
  for (const text of texts) assertStringIncludes(message, text);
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
    // the server's user in the container is not the one that made the file
    await Deno.chmod(`${dir}/${name}.key`, 0o644);
  }
  await Deno.chmod(dir, 0o755);
}

const tlsConfig = (certificate: string, ...more: string[]) =>
  [
    "tls {",
    ` cert_file: "/c/${certificate}.pem"`,
    ` key_file: "/c/${certificate}.key"`,
    ...more,
    "}",
  ].join("\n");
const MUTUAL = [' ca_file: "/c/ca.pem"', " verify: true"];

async function tls(t: Deno.TestContext) {
  const dir = await Deno.makeTempDir();
  try {
    await makeCertificates(dir);
    const pem = (file: string) => Deno.readTextFileSync(`${dir}/${file}`);
    const ca = pem("ca.pem");
    const client = { cert: pem("client.pem"), key: pem("client.key") };
    await sideBySide(t, {
      "mutual TLS after the greeting": async () => {
        await using broker = await startBroker({
          dir,
          config: tlsConfig("server", ...MUTUAL),
          login: { tls: { ca, ...client } },
        });
        await addOrder(broker);
        await reads(configFor(broker.address, { tls: { ca, ...client } }));
        await fails(
          configFor(broker.address, { tls: { ca } }),
          "client certificate",
        );
        await fails(
          configFor(broker.address, {
            tls: { ca: pem("other.pem"), ...client },
          }),
          "check tls.ca",
        );
        await fails(configFor(broker.address, { tls: client }), "check tls.ca");
      },
      "mutual TLS from the first byte": async () => {
        const handshakeFirst = true;
        await using broker = await startBroker({
          dir,
          config: tlsConfig("server", ...MUTUAL, " handshake_first: true"),
          login: { tls: { ca, ...client, handshakeFirst } },
        });
        await addOrder(broker);
        await reads(
          configFor(broker.address, { tls: { ca, ...client, handshakeFirst } }),
        );
      },
      "a certificate for another host": async () => {
        await using broker = await startBroker({
          dir,
          config: tlsConfig("elsewhere"),
          login: { tls: { ca } },
          readyOn: /altnames/,
        });
        await fails(
          configFor(broker.address, { tls: { ca } }),
          "another host name",
        );
      },
      "a server without the stream, or without TLS": async () => {
        await using broker = await startBroker();
        await fails(
          configFor(broker.address),
          "could not read stream 'ORDERS': stream not found",
        );
        await fails(
          configFor(broker.address, { tls: {}, auth: { token: "t" } }),
          "offers no TLS",
        );
      },
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

const bytes = (text: string) => new TextEncoder().encode(text);

/** Reads with `good`, and is refused with `bad`. */
async function login(
  config: string,
  operator: Partial<ConnectionOptions>,
  good: Record<string, string>,
  bad: Record<string, string>,
) {
  await using broker = await startBroker({ config, login: operator });
  await addOrder(broker);
  await reads(configFor(broker.address, { auth: good }));
  await fails(configFor(broker.address, { auth: bad }), "check auth");
}

const logins: Record<string, () => Promise<void>> = {
  "user and password": () =>
    login(
      'authorization {\n user: "a"\n password: "b"\n}',
      { user: "a", pass: "b" },
      { user: "a", password: "b" },
      { user: "a", password: "x" },
    ),
  "token": () =>
    login(
      'authorization {\n token: "secret"\n}',
      { token: "secret" },
      { token: "secret" },
      { token: "x" },
    ),
  "nkey": () => {
    const seedOf = (user: ReturnType<typeof createUser>) =>
      new TextDecoder().decode(user.getSeed());
    const user = createUser();
    const seed = seedOf(user);
    return login(
      `authorization {\n users: [\n {nkey: "${user.getPublicKey()}"}\n ]\n}`,
      { authenticator: nkeyAuthenticator(bytes(seed)) },
      { nkeySeed: seed },
      { nkeySeed: seedOf(createUser()) },
    );
  },
  "credentials": async () => {
    const operator = createOperator();
    const system = createAccount();
    const account = createAccount();
    const credsFrom = async (signer: typeof account) => {
      const user = createUser();
      const jwt = await encodeUser("u", user, signer, {
        subs: -1,
        data: -1,
        payload: -1,
      });
      return new TextDecoder().decode(fmtCreds(jwt, user));
    };
    const limits = {
      ...{ conn: -1, leaf: -1, subs: -1, data: -1, payload: -1 },
      ...{ imports: -1, exports: -1, wildcards: true },
      ...{ mem_storage: -1, disk_storage: -1, streams: -1, consumer: -1 },
    };
    const signed = { signer: operator };
    const accounts = {
      [account.getPublicKey()]: await encodeAccount(
        "a",
        account,
        { limits },
        signed,
      ),
      [system.getPublicKey()]: await encodeAccount("s", system, {}, signed),
    };
    const good = await credsFrom(account);
    await login(
      [
        `operator: ${await encodeOperator("o", operator, {
          system_account: system.getPublicKey(),
        })}`,
        `system_account: ${system.getPublicKey()}`,
        "resolver: MEMORY",
        "resolver_preload {",
        ...Object.entries(accounts).map(([id, jwt]) => ` ${id}: ${jwt}`),
        "}",
      ].join("\n"),
      { authenticator: credsAuthenticator(bytes(good)) },
      { credentials: good },
      { credentials: await credsFrom(createAccount()) },
    );
  },
};

/** The permissions the README lists, by what the entry's subjects are. */
const CREATE: Record<string, { subjects?: string[]; permission?: string }> = {
  none: { permission: "$JS.API.CONSUMER.CREATE.ORDERS.none" },
  one: {
    subjects: ["orders.>"],
    permission: "$JS.API.CONSUMER.CREATE.ORDERS.one.orders.>",
  },
  many: {
    subjects: ["orders.new", "orders.old"],
    permission: "$JS.API.CONSUMER.DURABLE.CREATE.ORDERS.many",
  },
  existing: {},
};

async function permissions() {
  const user = (durable: string) => {
    const publish = [
      `$JS.API.CONSUMER.INFO.ORDERS.${durable}`,
      `$JS.API.CONSUMER.MSG.NEXT.ORDERS.${durable}`,
      `$JS.ACK.ORDERS.${durable}.>`,
      ...(CREATE[durable].permission ? [CREATE[durable].permission] : []),
    ];
    return ` {user: "${durable}", password: "x", permissions: {publish: ${
      JSON.stringify(publish)
    }, subscribe: ["_INBOX.>"]}}`;
  };
  await using broker = await startBroker({
    config: [
      "authorization {",
      " users: [",
      ' {user: "admin", password: "x"}',
      ...Object.keys(CREATE).map(user),
      " ]",
      "}",
    ].join("\n"),
    login: { user: "admin", pass: "x" },
  });
  await addOrder(broker);
  const as = (durable: string) =>
    configFor(broker.address, {
      durable,
      auth: { user: durable, password: "x" },
      ...(CREATE[durable].subjects
        ? { subjects: CREATE[durable].subjects }
        : {}),
    });
  // without the create permission only a durable that exists will do
  await fails(as("existing"), "lacks a permission");
  await using operator = await broker.connect();
  await operator.manager.consumers.add("ORDERS", {
    durable_name: "existing",
    ack_policy: "explicit",
    ack_wait: 30_000_000_000,
    max_ack_pending: 1,
  });
  await Promise.all(Object.keys(CREATE).map((durable) => reads(as(durable))));
}

/** Each case has servers of its own, so they need not wait for each other. */
async function sideBySide(
  t: Deno.TestContext,
  cases: Record<string, () => Promise<void>>,
): Promise<void> {
  const passed = await Promise.all(
    Object.entries(cases).map(([name, fn]) =>
      t.step({
        name,
        fn,
        sanitizeOps: false,
        sanitizeResources: false,
        sanitizeExit: false,
      })
    ),
  );
  assertEquals(passed.includes(false), false);
}

Deno.test("broker: TLS", tls);

Deno.test("broker: each login, and only the listed permissions", (t) =>
  sideBySide(t, { ...logins, permissions }));
