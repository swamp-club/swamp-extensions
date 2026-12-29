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

/**
 * A server on this machine that speaks the part of the NATS protocol the source
 * uses, with one stream. It is what the tests in verify-build run against;
 * `integration/` runs the same conformance check against real servers.
 */

import type { EventUpstream } from "@swamp-club/swamp-testing";

const CRLF = new Uint8Array([13, 10]);
const NANOS_PER_MS = 1_000_000;

/** Consumer settings as they travel over the protocol. */
export type WireConsumer = Record<string, unknown>;

interface Stored {
  readonly seq: number;
  readonly subject: string;
  readonly data: Uint8Array;
  readonly timestampNanos: bigint;
  deliveries: number;
  acknowledged: boolean;
}

interface Client {
  readonly conn: Deno.Conn;
  /** Subject by subscription id. */
  readonly subscriptions: Map<string, string>;
  writing: Promise<unknown>;
}

interface Pull {
  readonly client: Client;
  readonly reply: string;
  readonly timers: ReturnType<typeof setTimeout>[];
}

/** What the server does when a message is acknowledged. */
export type AckMode = "confirm" | "silent";

export interface FakeNatsServer extends EventUpstream, AsyncDisposable {
  /** `127.0.0.1:<port>` */
  readonly address: string;
  /** Subjects of every request and acknowledgement, in order. */
  readonly requests: string[];
  /** How many in-progress signals arrived. */
  readonly heartbeats: number;
  readonly connections: number;
  /** The durable, once it exists; set it to have one before the source runs. */
  consumer: WireConsumer | undefined;
  ackMode: AckMode;
  /** Answers a request in place of the server, unless it returns undefined. */
  intercept: (subject: string) => string | undefined;
  publish(body?: string | Uint8Array, subject?: string): void;
  acknowledged(): number;
  redeliver(): void;
  /** Deletes the durable, as an operator would. */
  deleteConsumer(): void;
  dropConnections(): void;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function join(...parts: (string | Uint8Array)[]): Uint8Array {
  const chunks = parts.map((p) =>
    typeof p === "string" ? encoder.encode(p) : p
  );
  const all = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
  let at = 0;
  for (const chunk of chunks) {
    all.set(chunk, at);
    at += chunk.length;
  }
  return all;
}

function matches(pattern: string, subject: string): boolean {
  const want = pattern.split(".");
  const have = subject.split(".");
  for (const [i, token] of want.entries()) {
    if (token === ">") return have.length > i;
    if (have[i] === undefined || (token !== "*" && token !== have[i])) {
      return false;
    }
  }
  return want.length === have.length;
}

export function startFakeNatsServer(
  { stream = "ORDERS", greeting, greetAfter }: {
    stream?: string;
    greeting?: string;
    /** Holds the greeting back until it resolves. */
    greetAfter?: Promise<void>;
  } = {},
): FakeNatsServer {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const clients = new Set<Client>();
  const messages: Stored[] = [];
  const requests: string[] = [];
  let pulls: Pull[] = [];
  let heartbeats = 0;

  const write = (client: Client, bytes: Uint8Array) => {
    client.writing = client.writing.then(async () => {
      for (let at = 0; at < bytes.length;) {
        at += await client.conn.write(bytes.subarray(at));
      }
    }).catch(() => {});
  };

  /** Sends to whoever subscribed to `to`; `subject` is what the message shows. */
  const send = (
    client: Client,
    to: string,
    data: Uint8Array | string,
    { subject = to, reply = "", status = "" } = {},
  ) => {
    for (const [sid, pattern] of client.subscriptions) {
      if (!matches(pattern, to)) continue;
      const body = typeof data === "string" ? encoder.encode(data) : data;
      const headers = status
        ? encoder.encode(`NATS/1.0 ${status}\r\n\r\n`)
        : "";
      const address = `${subject} ${sid}${reply ? ` ${reply}` : ""}`;
      const head = status
        ? `HMSG ${address} ${headers.length} ${headers.length + body.length}`
        : `MSG ${address} ${body.length}`;
      write(client, join(head, CRLF, headers, body, CRLF));
      return;
    }
  };

  const endPull = (pull: Pull, status?: string) => {
    for (const timer of pull.timers) clearTimeout(timer);
    pulls = pulls.filter((p) => p !== pull);
    if (status) send(pull.client, pull.reply, "", { status });
  };

  const filters = (): string[] => {
    const { filter_subject, filter_subjects } = server.consumer ?? {};
    return (filter_subjects as string[] | undefined) ??
      (filter_subject ? [filter_subject as string] : [">"]);
  };

  // one message is pending at a time, as the source asks of a real server
  const dispatch = () => {
    const pull = pulls[0];
    if (!pull || !server.consumer) return;
    if (messages.some((m) => m.deliveries > 0 && !m.acknowledged)) return;
    const wanted = (m: Stored) => filters().some((f) => matches(f, m.subject));
    const message = messages.find((m) => !m.acknowledged && wanted(m));
    if (!message) return;
    const count = message.seq in counts ? counts[message.seq] + 1 : 1;
    counts[message.seq] = count;
    message.deliveries = count;
    endPull(pull);
    const { seq, timestampNanos } = message;
    send(pull.client, pull.reply, message.data, {
      subject: message.subject,
      reply:
        `$JS.ACK.${stream}.${server.consumer.durable_name}.${count}.${seq}.${seq}.${timestampNanos}.0`,
    });
  };
  const counts: Record<number, number> = {};

  const consumerInfo = () =>
    JSON.stringify({
      type: "io.nats.jetstream.api.v1.consumer_info_response",
      stream_name: stream,
      name: server.consumer?.durable_name,
      created: "2026-01-01T00:00:00Z",
      config: server.consumer,
      delivered: { consumer_seq: 0, stream_seq: 0 },
      ack_floor: { consumer_seq: 0, stream_seq: 0 },
      num_ack_pending: 0,
      num_redelivered: 0,
      num_waiting: 0,
      num_pending: 0,
    });
  const refusal = (code: number, err_code: number, description: string) =>
    JSON.stringify({ error: { code, err_code, description } });

  const answer = (
    client: Client,
    subject: string,
    reply: string,
    data: Uint8Array,
  ) => {
    const text = decoder.decode(data);
    const isHeartbeat = text === "+WPI";
    if (isHeartbeat) {
      heartbeats++;
      return;
    }
    requests.push(subject);
    const scripted = server.intercept(subject);
    if (scripted !== undefined) return send(client, reply, scripted);
    if (subject.startsWith("$JS.ACK.")) {
      if (text !== "+ACK") return;
      if (server.ackMode === "silent") return;
      const seq = Number(subject.split(".")[5]);
      const message = messages.find((m) => m.seq === seq);
      if (message) message.acknowledged = true;
      if (reply) send(client, reply, "");
      return dispatch();
    }
    const api = subject.replace(/^\$JS\.API\.CONSUMER\./, "");
    if (api.startsWith("INFO.")) {
      return send(
        client,
        reply,
        server.consumer
          ? consumerInfo()
          : refusal(404, 10014, "consumer not found"),
      );
    }
    if (api.startsWith("CREATE.") || api.startsWith("DURABLE.CREATE.")) {
      server.consumer = JSON.parse(text).config;
      return send(client, reply, consumerInfo());
    }
    if (api.startsWith("MSG.NEXT.")) {
      if (!server.consumer) {
        return send(client, reply, "", { status: "503" });
      }
      const { expires, idle_heartbeat } = JSON.parse(text);
      const pull: Pull = { client, reply, timers: [] };
      pulls.push(pull);
      pull.timers.push(
        setTimeout(
          () => endPull(pull, "408 Request Timeout"),
          expires / NANOS_PER_MS,
        ),
        setInterval(
          () => send(client, reply, "", { status: "100 Idle Heartbeat" }),
          idle_heartbeat / NANOS_PER_MS,
        ),
      );
      return dispatch();
    }
    send(client, reply, "", { status: "503" });
  };

  const serve = async (client: Client) => {
    const { port } = listener.addr as Deno.NetAddr;
    await greetAfter;
    write(
      client,
      encoder.encode(
        greeting ?? `INFO ${
          JSON.stringify({
            server_id: "FAKE",
            server_name: "fake",
            version: "2.12.0",
            proto: 1,
            host: "127.0.0.1",
            port,
            headers: true,
            max_payload: 1_048_576,
            jetstream: true,
          })
        }\r\n`,
      ),
    );
    let buffer: Uint8Array = new Uint8Array();
    const chunk = new Uint8Array(65_536);
    while (true) {
      const read = await client.conn.read(chunk);
      if (read === null) return;
      buffer = join(buffer, chunk.slice(0, read));
      while (true) {
        const end = buffer.indexOf(10);
        if (end < 0) break;
        const [verb, ...args] = decoder.decode(buffer.subarray(0, end)).trim()
          .split(/\s+/);
        let next = end + 1;
        if (verb === "PING") write(client, encoder.encode("PONG\r\n"));
        if (verb === "SUB") client.subscriptions.set(args.at(-1)!, args[0]);
        if (verb === "UNSUB" && args.length === 1) {
          client.subscriptions.delete(args[0]);
        }
        if (verb === "PUB" || verb === "HPUB") {
          const total = Number(args.at(-1));
          if (buffer.length < next + total + 2) break;
          const headers = verb === "HPUB" ? Number(args.at(-2)) : 0;
          const reply = args.length > (verb === "HPUB" ? 3 : 2) ? args[1] : "";
          const data = buffer.slice(next + headers, next + total);
          next += total + 2;
          answer(client, args[0], reply, data);
        }
        buffer = buffer.slice(next);
      }
    }
  };

  const disconnect = (client: Client) => {
    if (!clients.delete(client)) return;
    for (const pull of pulls.filter((p) => p.client === client)) endPull(pull);
    try {
      client.conn.close();
    } catch {
      // the other side was first
    }
  };

  const accepting = (async () => {
    for await (const conn of listener) {
      const client: Client = {
        conn,
        subscriptions: new Map(),
        writing: Promise.resolve(),
      };
      clients.add(client);
      serve(client).catch(() => {}).finally(() => disconnect(client));
    }
  })();

  const server: FakeNatsServer = {
    address: `127.0.0.1:${(listener.addr as Deno.NetAddr).port}`,
    requests,
    get heartbeats() {
      return heartbeats;
    },
    get connections() {
      return clients.size;
    },
    consumer: undefined,
    ackMode: "confirm",
    intercept: () => undefined,
    publish(body = "{}", subject = "orders.new") {
      messages.push({
        seq: messages.length + 1,
        subject,
        data: typeof body === "string" ? encoder.encode(body) : body,
        timestampNanos: 1_798_000_000_000_000_000n + BigInt(messages.length),
        deliveries: 0,
        acknowledged: false,
      });
      dispatch();
    },
    acknowledged: () => messages.filter((m) => m.acknowledged).length,
    redeliver() {
      for (const message of messages) message.deliveries = 0;
      dispatch();
    },
    deleteConsumer() {
      server.consumer = undefined;
      for (const pull of pulls) endPull(pull, "409 Consumer Deleted");
    },
    dropConnections() {
      for (const client of [...clients]) disconnect(client);
    },
    async [Symbol.asyncDispose]() {
      listener.close();
      server.dropConnections();
      await accepting.catch(() => {});
    },
  };
  return server;
}
