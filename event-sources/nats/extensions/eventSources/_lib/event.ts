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

/** What `emit` takes. */
export interface SourceEvent {
  readonly id: string;
  readonly body: unknown;
  readonly attributes: Readonly<Record<string, string>>;
}

/** The part of a JetStream message an event is made of. */
export interface StoredMessage {
  readonly subject: string;
  readonly data: Uint8Array;
  readonly seq: number;
  /** When the stream stored it; the same on every delivery. */
  readonly timestampNanos: bigint;
  readonly info: { readonly stream: string; readonly deliveryCount: number };
}

/** serve refuses a body that nests deeper, and then stops the source. */
const MAX_DEPTH = 128;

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

/**
 * The time in the id tells a message from the one that had its sequence number
 * before the stream was deleted and created again.
 */
export function toSourceEvent(message: StoredMessage): SourceEvent {
  const { body, bodyFormat } = decode(message.data);
  const { stream, deliveryCount } = message.info;
  return {
    id: `${stream}:${message.seq}:${message.timestampNanos}`,
    body,
    attributes: {
      subject: message.subject,
      deliveryCount: String(deliveryCount),
      bodyFormat,
    },
  };
}
