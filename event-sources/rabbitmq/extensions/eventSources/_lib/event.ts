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

import { Buffer } from "node:buffer";
import type { RabbitConfig } from "./config.ts";
import { finalError } from "./errors.ts";

/** What `emit` takes. */
export interface SourceEvent {
  readonly id: string;
  readonly body: unknown;
  readonly attributes: Readonly<Record<string, string>>;
}

/** The part of a RabbitMQ message an event is made of. */
export interface DeliveredMessage {
  readonly content: Uint8Array;
  readonly fields: {
    readonly exchange: string;
    readonly routingKey: string;
    readonly redelivered: boolean;
  };
  readonly properties: {
    readonly messageId?: unknown;
    readonly headers?: Readonly<Record<string, unknown>>;
  };
}

/** serve refuses a body that nests deeper, and then stops the source. */
const MAX_DEPTH = 128;
/** serve refuses a longer id. */
const MAX_ID_LENGTH = 1024;

/** Whether serve takes a parsed JSON value. JSON allows 1e999, which parses to Infinity. */
function isAccepted(body: unknown): boolean {
  const pending = [{ value: body, depth: 1 }];
  for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
    const { value, depth } = next;
    if (typeof value === "number" && !Number.isFinite(value)) return false;
    if (typeof value !== "object" || value === null) continue;
    if (depth > MAX_DEPTH) return false;
    for (const item of Object.values(value)) {
      pending.push({ value: item, depth: depth + 1 });
    }
  }
  return true;
}

function decode(data: Uint8Array): { body: unknown; bodyFormat: string } {
  try {
    const body: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(data),
    );
    if (isAccepted(body)) return { body, bodyFormat: "json" };
  } catch {
    // not JSON, so it goes out as text
  }
  return { body: new TextDecoder().decode(data), bodyFormat: "text" };
}

/** Header values as amqplib decodes them. */
function headerText(value: unknown): string {
  if (typeof value === "string") return value;
  if (value instanceof Uint8Array) return Buffer.from(value).toString("base64");
  const { "!": type, value: seconds } = Object(value);
  if (type === "timestamp") {
    const time = new Date(Number(seconds) * 1000);
    if (!Number.isNaN(time.getTime())) return time.toISOString();
  }
  return JSON.stringify(value) ?? "";
}

async function idOf(
  { content, properties }: DeliveredMessage,
  { queue, id }: RabbitConfig,
): Promise<string> {
  if (id.from === "body-hash") {
    const hash = await crypto.subtle.digest("SHA-256", new Uint8Array(content));
    return `${queue}:sha256:${Buffer.from(hash).toString("hex")}`;
  }
  const [value, what] = id.from === "header"
    ? [properties.headers?.[id.name], `header '${id.name}'`]
    : [properties.messageId, "message-id"];
  // amqplib rounds larger integers, so two messages could get one id
  const usable = typeof value === "string" ? value !== "" : Number
    .isSafeInteger(value);
  const eventId = `${queue}:${value}`;
  if (usable && eventId.length <= MAX_ID_LENGTH) return eventId;
  const problem = value === undefined || value === null || value === ""
    ? `has no ${what}`
    : usable
    ? `has a ${what} that is too long`
    : `has a ${what} that is neither text nor a whole number below 2^53`;
  // Trying again would use up the message's deliveries, and a quorum queue
  // drops it then. serve cuts a long error off, so this stays short.
  throw finalError(
    `a message ${problem}: take it off the queue or change id.from. ` +
      "It stays in the queue and holds up the rest",
  );
}

/** Throws, without repeating any of the message, if it has no usable id. */
export async function toSourceEvent(
  message: DeliveredMessage,
  config: RabbitConfig,
): Promise<SourceEvent> {
  const { fields, properties, content } = message;
  const { body, bodyFormat } = decode(content);
  // the prefix keeps a header from replacing an attribute of the source's own
  const headers = Object.entries(properties.headers ?? {}).map(
    ([name, value]) => [`header.${name}`, headerText(value)],
  );
  return {
    id: await idOf(message, config),
    body,
    attributes: {
      ...Object.fromEntries(headers),
      exchange: fields.exchange,
      routingKey: fields.routingKey,
      redelivered: String(fields.redelivered),
      bodyFormat,
    },
  };
}
