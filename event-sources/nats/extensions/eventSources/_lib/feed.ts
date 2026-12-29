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
  jetstream,
  jetstreamManager,
  type JsMsg,
} from "npm:@nats-io/jetstream@3.5.0";
import {
  type Authenticator,
  connect,
  credsAuthenticator,
  type NatsConnection,
  nkeyAuthenticator,
  tokenAuthenticator,
  usernamePasswordAuthenticator,
} from "npm:@nats-io/transport-node@3.5.0";
import type { NatsConfig } from "./config.ts";
import { openDurable } from "./durable.ts";
import { failure } from "./errors.ts";
import { interruptible } from "./interruptible.ts";

const CONNECT_TIMEOUT_MS = 10_000;
const CLOSE_TIMEOUT_MS = 2_000;
const PULL_MS = 30_000;
/** Two unanswered pings end the connection, so a dead link shows within a minute. */
const PING_MS = 20_000;

/** The durable's messages, over one connection. */
export interface Feed {
  /** Aborted, with an error to throw, once the connection is gone. */
  readonly lost: AbortSignal;
  /** The next message, or undefined when none came for a while. */
  next(): Promise<JsMsg | undefined>;
  close(): Promise<void>;
}

function authenticatorOf(auth: NatsConfig["auth"]): Authenticator | undefined {
  if (auth === undefined) return undefined;
  const bytes = (text: string) => new TextEncoder().encode(text);
  if (auth.token !== undefined) return tokenAuthenticator(auth.token);
  if (auth.nkeySeed !== undefined) {
    return nkeyAuthenticator(bytes(auth.nkeySeed));
  }
  if (auth.credentials !== undefined) {
    return credsAuthenticator(bytes(auth.credentials));
  }
  return usernamePasswordAuthenticator(auth.user ?? "", auth.password);
}

async function closeWithin(connection: NatsConnection): Promise<void> {
  const limit = new AbortController();
  const timer = setTimeout(() => limit.abort(), CLOSE_TIMEOUT_MS);
  await interruptible(connection.close(), limit.signal).catch(() => {});
  clearTimeout(timer);
}

async function open(config: NatsConfig, signal: AbortSignal) {
  const authenticator = authenticatorOf(config.auth);
  const connecting = connect({
    servers: config.servers,
    name: "swamp-event-source",
    // the host starts a source again, and a new run looks at the durable anew
    reconnect: false,
    timeout: CONNECT_TIMEOUT_MS,
    pingInterval: PING_MS,
    maxPingOut: 2,
    ...(authenticator ? { authenticator } : {}),
    ...(config.tls ? { tls: config.tls } : {}),
  });
  try {
    return await interruptible(connecting, signal);
  } catch (error) {
    // one that arrives after the abort must not stay open
    connecting.then(closeWithin).catch(() => {});
    throw error;
  }
}

export async function openFeed(
  config: NatsConfig,
  signal: AbortSignal,
): Promise<Feed> {
  const connection = await open(config, signal).catch((error) => {
    throw failure("could not connect to NATS", error);
  });
  const lost = new AbortController();
  connection.closed().then((error) => {
    lost.abort(
      error instanceof Error
        ? failure("lost the connection to NATS", error)
        : new Error("lost the connection to NATS"),
    );
  });
  const close = () => closeWithin(connection);
  try {
    // the account check needs a permission that the source does not
    const manager = await interruptible(
      jetstreamManager(connection, { checkAPI: false }),
      signal,
    );
    const info = await interruptible(openDurable(manager, config), signal);
    const consumer = jetstream(connection).consumers.getConsumerFromInfo(info);
    const over = AbortSignal.any([signal, lost.signal]);
    return {
      lost: lost.signal,
      close,
      next: async () => {
        const pull = consumer.next({ expires: PULL_MS });
        // null when none came
        return await interruptible(pull, over) ?? undefined;
      },
    };
  } catch (error) {
    await close();
    throw failure(`could not read stream '${config.stream}'`, error);
  }
}
