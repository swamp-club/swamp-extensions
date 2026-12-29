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

import { assertEquals, assertNotEquals } from "@std/assert";
import { type StoredMessage, toSourceEvent } from "./event.ts";

function message(
  data: string | Uint8Array,
  overrides: Partial<StoredMessage> = {},
): StoredMessage {
  return {
    subject: "orders.eu",
    data: typeof data === "string" ? new TextEncoder().encode(data) : data,
    seq: 7,
    timestampNanos: 1_798_000_000_123_456_789n,
    info: { stream: "ORDERS", deliveryCount: 1 },
    ...overrides,
  };
}

const nested = (depth: number) => "[".repeat(depth) + "]".repeat(depth);

Deno.test("toSourceEvent: carries the body, subject and delivery count", () => {
  assertEquals(toSourceEvent(message('{"id":"a"}')), {
    id: "ORDERS:7:1798000000123456789",
    body: { id: "a" },
    attributes: {
      subject: "orders.eu",
      deliveryCount: "1",
      bodyFormat: "json",
    },
  });
});

Deno.test("toSourceEvent: the id survives redelivery but not a recreated stream", () => {
  const first = toSourceEvent(message("1")).id;
  const again = message("1", { info: { stream: "ORDERS", deliveryCount: 4 } });
  assertEquals(toSourceEvent(again).id, first);
  const recreated = message("1", {
    timestampNanos: 1_798_000_000_123_456_790n,
  });
  assertNotEquals(toSourceEvent(recreated).id, first);
});

Deno.test("toSourceEvent: sends as text what is not JSON or serve would refuse", () => {
  for (
    const [data, text] of [
      ["", ""],
      ["hello", "hello"],
      [new Uint8Array([0x22, 0xff, 0x22]), '"\ufffd"'],
      ['{"n":[1e999]}', '{"n":[1e999]}'],
      [nested(129), nested(129)],
    ] as const
  ) {
    const { body, attributes } = toSourceEvent(message(data));
    assertEquals([body, attributes.bodyFormat], [text, "text"]);
  }
  const deepest = toSourceEvent(message(nested(128)));
  assertEquals(deepest.attributes.bodyFormat, "json");
});
