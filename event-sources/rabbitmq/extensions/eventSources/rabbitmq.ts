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
 * Swamp event source that consumes a RabbitMQ queue. A message is acknowledged
 * only once swamp has taken it.
 */

import { configSchema, type RabbitConfig } from "./_lib/config.ts";
import { failure } from "./_lib/errors.ts";
import { type SourceEvent, toSourceEvent } from "./_lib/event.ts";
import { type Feed, openFeed } from "./_lib/feed.ts";
import { interruptible } from "./_lib/interruptible.ts";

interface RunContext {
  emit(event: SourceEvent): Promise<void>;
  readonly signal: AbortSignal;
}

async function run(
  config: RabbitConfig,
  { emit, signal }: RunContext,
): Promise<void> {
  let feed: Feed | undefined;
  try {
    feed = await openFeed(config, signal);
    while (!signal.aborted) {
      const message = await feed.next();
      const event = await toSourceEvent(message, config);
      await interruptible(emit(event), feed.lost);
      // not cut short by an abort: swamp has the event, so RabbitMQ should know
      try {
        feed.ack(message);
      } catch (error) {
        throw failure("could not acknowledge a message", error);
      }
    }
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    await feed?.close();
  }
}

/**
 * The event source swamp loads for `type: "@swamp/rabbitmq"` in `serve.yaml`.
 * `configSchema` lists its settings.
 */
export const eventSource = {
  type: "@swamp/rabbitmq",
  name: "RabbitMQ queue",
  description:
    "Emits the messages of a RabbitMQ queue, each acknowledged once swamp has taken it",
  configSchema,
  create: (config: Record<string, unknown>) => {
    const parsed = configSchema.parse(config);
    return { run: (context: RunContext) => run(parsed, context) };
  },
};
