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
 * A broker on this machine that speaks the part of AMQP 0-9-1 the source uses,
 * with one queue. It is what the tests in verify-build run against;
 * `integration/` runs the same conformance check against real brokers.
 */

import type { EventUpstream } from "@swamp-club/swamp-testing";

const FRAME_END = 0xce;
const FRAME = { method: 1, header: 2, body: 3 };
const BASIC = 60;

/** The methods the source and the broker exchange, by class and method id. */
const METHODS = {
  "connection.start": [10, 10],
  "connection.start-ok": [10, 11],
  "connection.tune": [10, 30],
  "connection.tune-ok": [10, 31],
  "connection.open": [10, 40],
  "connection.open-ok": [10, 41],
  "connection.close": [10, 50],
  "connection.close-ok": [10, 51],
  "channel.open": [20, 10],
  "channel.open-ok": [20, 11],
  "channel.close": [20, 40],
  "channel.close-ok": [20, 41],
  "basic.qos": [60, 10],
  "basic.qos-ok": [60, 11],
  "basic.consume": [60, 20],
  "basic.consume-ok": [60, 21],
  "basic.cancel": [60, 30],
  "basic.deliver": [60, 60],
  "basic.get": [60, 70],
  "basic.get-empty": [60, 72],
  "basic.ack": [60, 80],
} as const;
export type Method = keyof typeof METHODS;

interface Stored {
  readonly content: Uint8Array;
  readonly messageId?: string;
  readonly headers: Readonly<Record<string, string>>;
  delivered: boolean;
  acknowledged: boolean;
}

interface Client {
  readonly conn: Deno.Conn;
  writing: Promise<unknown>;
  /** The consumer's channel, once there is one. */
  consumer?: number;
  /** What the consumer holds, with its delivery tag. */
  held?: { tag: number; message: Stored };
  tags: number;
}

export interface Publication {
  /** Null for a message without one. */
  messageId?: string | null;
  headers?: Record<string, string>;
}

export interface FakeRabbitServer extends EventUpstream, AsyncDisposable {
  readonly url: string;
  /** Every method a client sent, in order. */
  readonly received: Method[];
  /** The arguments of the last consume, as they were sent. */
  readonly consumeArguments: string;
  /** What the client set the heartbeat to, in seconds. */
  readonly heartbeat: number;
  readonly connections: number;
  /** Whether the queue is a stream, which refuses a get. */
  isStream: boolean;
  /** Methods the broker takes and never answers. */
  silentOn: Method[];
  /** Answers a method in place of the broker, unless it returns undefined. */
  intercept: (method: Method, channel: number) => Uint8Array | undefined;
  publish(body?: string | Uint8Array, publication?: Publication): void;
  acknowledged(): number;
  redeliver(): void;
  /** As when a message is held too long, or the queue is deleted. */
  cancelConsumer(): void;
  dropConnections(): void;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytes(...parts: (string | number | Uint8Array)[]): Uint8Array {
  return Uint8Array.from(
    parts.flatMap((part) =>
      typeof part === "number"
        ? [part]
        : [...(typeof part === "string" ? encoder.encode(part) : part)]
    ),
  );
}
function uint(size: 2 | 4 | 8, value: number): Uint8Array {
  const view = new DataView(new ArrayBuffer(8));
  view.setBigUint64(0, BigInt(value));
  return new Uint8Array(view.buffer, 8 - size);
}
const short = (text: string) => bytes(encoder.encode(text).length, text);
const long = (value: string | Uint8Array) => {
  const data = bytes(value);
  return bytes(uint(4, data.length), data);
};

const table = (entries: Readonly<Record<string, string>>) =>
  long(bytes(
    ...Object.entries(entries).map(([name, value]) =>
      bytes(short(name), "S", long(value))
    ),
  ));

const frame = (type: number, channel: number, payload: Uint8Array) =>
  bytes(type, uint(2, channel), uint(4, payload.length), payload, FRAME_END);

/** A method as the broker sends it. */
export function method(
  name: Method,
  channel: number,
  ...fields: (string | number | Uint8Array)[]
): Uint8Array {
  const [classId, methodId] = METHODS[name];
  return frame(
    FRAME.method,
    channel,
    bytes(uint(2, classId), uint(2, methodId), ...fields),
  );
}

/** A refusal, which closes the channel or, on channel 0, the connection. */
export const refusal = (channel: number, code: number, text: string) =>
  method(
    channel === 0 ? "connection.close" : "channel.close",
    channel,
    uint(2, code),
    short(text),
    uint(4, 0),
  );

function delivery(channel: number, tag: number, message: Stored): Uint8Array {
  const hasId = message.messageId !== undefined;
  return bytes(
    method(
      "basic.deliver",
      channel,
      short("consumer"),
      uint(8, tag),
      message.delivered ? 1 : 0,
      short("shop"),
      short("orders.new"),
    ),
    frame(
      FRAME.header,
      channel,
      bytes(
        uint(2, BASIC),
        uint(2, 0),
        uint(8, message.content.length),
        // the flags of headers and message-id
        uint(2, 0x2000 | (hasId ? 0x0080 : 0)),
        table(message.headers),
        hasId ? short(message.messageId ?? "") : "",
      ),
    ),
    message.content.length > 0
      ? frame(FRAME.body, channel, message.content)
      : "",
  );
}

export function startFakeRabbitServer(
  { greeting, greetAfter, version = "4.4.2" }: {
    greeting?: string;
    version?: string;
    /** Holds the greeting back until it resolves. */
    greetAfter?: Promise<void>;
  } = {},
): FakeRabbitServer {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const clients = new Set<Client>();
  const messages: Stored[] = [];
  const received: Method[] = [];
  let consumeArguments = "";
  let heartbeat = -1;

  const write = (client: Client, data: Uint8Array) => {
    client.writing = client.writing.then(async () => {
      for (let at = 0; at < data.length;) {
        at += await client.conn.write(data.subarray(at));
      }
    }).catch(() => {});
  };

  const dispatch = () => {
    for (const client of clients) {
      if (client.consumer === undefined || client.held) continue;
      const inUse = [...clients].map((c) => c.held?.message);
      const message = messages.find((m) =>
        !m.acknowledged && !inUse.includes(m)
      );
      if (!message) return;
      client.held = { tag: ++client.tags, message };
      write(client, delivery(client.consumer, client.tags, message));
      message.delivered = true;
    }
  };

  /** What a client holds goes back to the queue. */
  const release = (client: Client) => {
    client.consumer = undefined;
    client.held = undefined;
    dispatch();
  };

  const answer = (client: Client, channel: number, payload: Uint8Array) => {
    const view = new DataView(payload.buffer, payload.byteOffset);
    const ids = [view.getUint16(0), view.getUint16(2)];
    const name = (Object.keys(METHODS) as Method[]).find((key) =>
      METHODS[key][0] === ids[0] && METHODS[key][1] === ids[1]
    );
    if (!name) throw new Error(`method ${ids} is not expected`);
    received.push(name);
    if (server.silentOn.includes(name)) return;
    const scripted = server.intercept(name, channel);
    if (scripted) return write(client, scripted);
    const reply = (
      to: Method,
      ...fields: (string | number | Uint8Array)[]
    ) => write(client, method(to, channel, ...fields));
    switch (name) {
      case "connection.start-ok":
        return reply("connection.tune", uint(2, 0), uint(4, 131_072), 0, 60);
      case "connection.tune-ok":
        heartbeat = view.getUint16(10);
        return;
      case "connection.open":
        return reply("connection.open-ok", short(""));
      case "connection.close":
        release(client);
        return reply("connection.close-ok");
      case "channel.open":
        return reply("channel.open-ok", long(""));
      case "channel.close":
        if (channel === client.consumer) release(client);
        return reply("channel.close-ok");
      case "basic.qos":
        return reply("basic.qos-ok");
      case "basic.consume":
        consumeArguments = decoder.decode(payload.subarray(6));
        client.consumer = channel;
        reply("basic.consume-ok", short("consumer"));
        return dispatch();
      case "basic.get":
        return server.isStream
          ? write(
            client,
            refusal(0, 540, "NOT_IMPLEMENTED - not supported by stream queues"),
          )
          : reply("basic.get-empty", short(""));
      case "basic.ack":
        if (client.held?.tag !== Number(view.getBigUint64(4))) return;
        client.held.message.acknowledged = true;
        client.held = undefined;
        return dispatch();
    }
  };

  const serve = async (client: Client) => {
    let buffer: Uint8Array = new Uint8Array();
    const chunk = new Uint8Array(65_536);
    /** Reads until `size` bytes are there, and takes them. */
    const take = async (size: number) => {
      while (buffer.length < size) {
        const read = await client.conn.read(chunk);
        if (read === null) throw new Error("the client is gone");
        buffer = bytes(buffer, chunk.subarray(0, read));
      }
      const taken = buffer.slice(0, size);
      buffer = buffer.slice(size);
      return taken;
    };
    await take("AMQP0091".length);
    await greetAfter;
    write(
      client,
      greeting !== undefined ? encoder.encode(greeting) : method(
        "connection.start",
        0,
        ...[0, 9, table({ product: "RabbitMQ", version })],
        ...[long("PLAIN"), long("en_US")],
      ),
    );
    while (true) {
      const head = new DataView((await take(7)).buffer);
      const payload = await take(head.getUint32(3) + 1);
      if (head.getUint8(0) !== FRAME.method) continue;
      answer(client, head.getUint16(1), payload.slice(0, -1));
    }
  };

  const disconnect = (client: Client) => {
    if (!clients.delete(client)) return;
    release(client);
    try {
      client.conn.close();
    } catch {
      // the other side was first
    }
  };

  const accepting = (async () => {
    for await (const conn of listener) {
      const client: Client = { conn, writing: Promise.resolve(), tags: 0 };
      clients.add(client);
      serve(client).catch(() => {}).finally(() => disconnect(client));
    }
  })();

  const server: FakeRabbitServer = {
    url: `amqp://127.0.0.1:${(listener.addr as Deno.NetAddr).port}`,
    received,
    get consumeArguments() {
      return consumeArguments;
    },
    get heartbeat() {
      return heartbeat;
    },
    get connections() {
      return clients.size;
    },
    isStream: false,
    silentOn: [],
    intercept: () => undefined,
    publish(body = "{}", { messageId, headers = {} } = {}) {
      messages.push({
        content: bytes(body),
        ...(messageId === null
          ? {}
          : { messageId: messageId ?? `m-${messages.length + 1}` }),
        headers,
        delivered: false,
        acknowledged: false,
      });
      dispatch();
    },
    acknowledged: () => messages.filter((m) => m.acknowledged).length,
    // a message goes back to the queue as soon as its consumer is gone
    redeliver: () => {},
    cancelConsumer() {
      for (const client of clients) {
        const { consumer } = client;
        if (consumer === undefined) continue;
        client.consumer = undefined;
        client.held = undefined;
        write(client, method("basic.cancel", consumer, short("consumer"), 1));
      }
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
