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
  type Channel,
  type ChannelModel,
  connect,
  type ConsumeMessage,
} from "npm:amqplib@2.4.5";
import { addressOf, type RabbitConfig } from "./config.ts";
import { failure, finalError, insteadOf } from "./errors.ts";
import { interruptible } from "./interruptible.ts";

const CONNECT_TIMEOUT_MS = 10_000;
const CLOSE_TIMEOUT_MS = 2_000;

/** The queue's messages, over one connection. */
export interface Feed {
  /** Aborted, with an error to throw, once no message can be acknowledged. */
  readonly lost: AbortSignal;
  /** The next message. Another one comes only after it is acknowledged. */
  next(): Promise<ConsumeMessage>;
  ack(message: ConsumeMessage): void;
  close(): Promise<void>;
}

async function shut(
  connection: ChannelModel,
  channel?: Channel,
): Promise<void> {
  let closed = false;
  connection.on("close", () => closed = true);
  const limit = new AbortController();
  const timer = setTimeout(() => limit.abort(), CLOSE_TIMEOUT_MS);
  // The channel goes first: amqplib sends the connection's close past what the
  // channel still has to send, and an acknowledgement would be lost.
  for (const part of [channel, connection]) {
    // rejects when it is closed already
    await interruptible(part?.close() ?? Promise.resolve(), limit.signal)
      .catch(() => {});
  }
  clearTimeout(timer);
  if (closed || !limit.signal.aborted) return;
  // amqplib has no way to give up on a server that does not answer. Its socket
  // must end with an error, or its heartbeat timers run on.
  const { stream } = connection.connection as unknown as {
    stream: { destroy(error: Error): void };
  };
  stream.destroy(new Error("the server did not answer a close"));
}

async function open(
  config: RabbitConfig,
  signal: AbortSignal,
): Promise<ChannelModel> {
  const address = addressOf(config.url);
  if (address === undefined) throw new Error("url is not valid");
  const { isLocal: _, ...target } = address;
  const connecting = connect(
    { ...target, heartbeat: config.heartbeatSeconds },
    {
      ...config.tls,
      timeout: CONNECT_TIMEOUT_MS,
      clientProperties: { connection_name: "swamp-event-source" },
    },
  );
  try {
    return await interruptible(connecting, signal);
  } catch (error) {
    // one that arrives after the abort must not stay open
    connecting.then((late) => {
      late.on("error", () => {});
      return shut(late);
    }).catch(() => {});
    throw error;
  }
}

/** Older releases ignore a consumer's ack timeout, and then cut it off early. */
function refuseOldRelease({ connection }: ChannelModel): void {
  const { product, version } = connection.serverProperties;
  const [major, minor] = String(version).split(".").map(Number);
  if (product !== "RabbitMQ" || major > 4 || (major === 4 && minor >= 3)) {
    return;
  }
  throw finalError(
    `ackTimeoutSeconds needs RabbitMQ 4.3 or later, and this is ${version}: leave it out, and set x-consumer-timeout on the queue`,
  );
}

/**
 * A stream hands out messages like a queue but keeps no position for this
 * protocol, so it would skip some without a word. It is the one type that
 * refuses a get, for which RabbitMQ closes the connection.
 */
async function refuseStream(
  connection: ChannelModel,
  queue: string,
): Promise<void> {
  const channel = await connection.createChannel();
  channel.on("error", () => {});
  await channel.get(queue);
  // gives back a message it got
  await channel.close();
}

export async function openFeed(
  config: RabbitConfig,
  signal: AbortSignal,
): Promise<Feed> {
  const { queue, ackTimeoutSeconds } = config;
  const connection = await open(config, signal).catch((error) => {
    throw failure("could not connect to RabbitMQ", error);
  });
  const lost = new AbortController();
  const lose = (what: string, error?: unknown) =>
    lost.abort(error === undefined ? new Error(what) : failure(what, error));
  const LOST = "lost the connection to RabbitMQ";
  connection.on("error", (error) => lose(LOST, error));
  connection.on("close", (error) => lose(LOST, error));

  let channel: Channel | undefined;
  const close = () => shut(connection, channel);
  try {
    if (ackTimeoutSeconds !== undefined) refuseOldRelease(connection);
    const over = AbortSignal.any([signal, lost.signal]);
    const opened = await interruptible(connection.createChannel(), over);
    channel = opened;
    const CLOSED = "RabbitMQ closed the channel";
    opened.on("error", (error) => lose(CLOSED, error));
    // a lost connection closes the channel first and says why right after
    opened.on("close", () => queueMicrotask(() => lose(CLOSED)));

    let arrival = Promise.withResolvers<ConsumeMessage>();
    await interruptible(opened.prefetch(1), over);
    const consuming = opened.consume(queue, (message) => {
      if (message !== null) return arrival.resolve(message);
      lose(
        "RabbitMQ stopped the delivery: a message was held longer than its ack timeout (see ackTimeoutSeconds in the README), or the queue was deleted",
      );
    }, {
      arguments: ackTimeoutSeconds === undefined
        ? {}
        : { "x-consumer-timeout": ackTimeoutSeconds * 1000 },
    });
    await interruptible(consuming, over);

    let checked = false;
    return {
      lost: lost.signal,
      close,
      next: async () => {
        const message = await interruptible(arrival.promise, over);
        arrival = Promise.withResolvers();
        // only a hint: a publisher can copy the header into a queue
        const { headers } = message.properties;
        if (!checked && headers?.["x-stream-offset"] !== undefined) {
          await interruptible(refuseStream(connection, queue), over);
          checked = true;
        }
        return message;
      },
      ack: (message) => opened.ack(message),
    };
  } catch (error) {
    await close();
    const what = `could not read queue '${queue}'`;
    // that reason says already what to check
    throw error === lost.signal.reason
      ? insteadOf(error, `${what}: ${(error as Error).message}`)
      : failure(what, error);
  }
}
