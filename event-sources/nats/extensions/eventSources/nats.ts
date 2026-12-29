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
 * Swamp event source that reads a NATS JetStream stream through a durable pull
 * consumer. The server keeps the position, and a message is acknowledged only
 * once swamp has taken it.
 */

import type { JsMsg } from "npm:@nats-io/jetstream@3.5.0";
import { configSchema, type NatsConfig } from "./_lib/config.ts";
import { failure } from "./_lib/errors.ts";
import { type SourceEvent, toSourceEvent } from "./_lib/event.ts";
import { type Feed, openFeed } from "./_lib/feed.ts";
import { interruptible } from "./_lib/interruptible.ts";

const ACK_TIMEOUT_MS = 5_000;

interface RunContext {
  emit(event: SourceEvent): Promise<void>;
  readonly signal: AbortSignal;
}

/** Holds the message for as long as `emit` takes, then acknowledges it. */
async function deliver(
  message: JsMsg,
  feed: Feed,
  emit: RunContext["emit"],
  ackWaitMs: number,
): Promise<void> {
  const heartbeat = setInterval(() => {
    try {
      message.working();
    } catch {
      // the connection is gone, which feed.lost reports
    }
  }, ackWaitMs / 3);
  try {
    await interruptible(emit(toSourceEvent(message)), feed.lost);
  } finally {
    clearInterval(heartbeat);
  }
  // not cut short by an abort: swamp has the event, so the server should know
  try {
    await interruptible(
      message.ackAck({ timeout: ACK_TIMEOUT_MS }),
      feed.lost,
    );
  } catch (error) {
    throw failure("the server did not confirm an acknowledgement", error);
  }
}

async function run(
  config: NatsConfig,
  { emit, signal }: RunContext,
): Promise<void> {
  let feed: Feed | undefined;
  try {
    feed = await openFeed(config, signal);
    while (!signal.aborted) {
      const message = await feed.next();
      if (message === undefined) continue;
      await deliver(message, feed, emit, config.ackWaitSeconds * 1000);
    }
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    await feed?.close();
  }
}

/**
 * The event source swamp loads for `type: "@swamp/nats"` in `serve.yaml`.
 * `configSchema` lists its settings.
 */
export const eventSource = {
  type: "@swamp/nats",
  name: "NATS JetStream",
  description:
    "Emits the messages of a NATS JetStream stream, each acknowledged once swamp has taken it",
  configSchema,
  create: (config: Record<string, unknown>) => {
    const parsed = configSchema.parse(config);
    return { run: (context: RunContext) => run(parsed, context) };
  },
};
