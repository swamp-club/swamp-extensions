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
  assertEquals,
  assertNotEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { configSchema } from "./config.ts";
import { type DeliveredMessage, toSourceEvent } from "./event.ts";

const configFor = (id?: Record<string, string>) =>
  configSchema.parse({
    url: "amqp://localhost",
    queue: "orders",
    ...(id ? { id } : {}),
  });

function message(
  content: string | Uint8Array,
  properties: DeliveredMessage["properties"] = { messageId: "m-1" },
  redelivered = false,
): DeliveredMessage {
  return {
    content: typeof content === "string"
      ? new TextEncoder().encode(content)
      : content,
    fields: { exchange: "shop", routingKey: "orders.new", redelivered },
    properties,
  };
}

const nested = (depth: number) => "[".repeat(depth) + "]".repeat(depth);

Deno.test("toSourceEvent: carries the body and where it came from", async () => {
  assertEquals(await toSourceEvent(message('{"id":"a"}'), configFor()), {
    id: "orders:m-1",
    body: { id: "a" },
    attributes: {
      exchange: "shop",
      routingKey: "orders.new",
      redelivered: "false",
      bodyFormat: "json",
    },
  });
});

Deno.test("toSourceEvent: headers become text and replace no other attribute", async () => {
  const headers = {
    tenant: "a",
    count: 2,
    ok: true,
    none: null,
    at: { "!": "timestamp", value: 1_798_000_000 },
    never: { "!": "timestamp", value: 1e18 },
    raw: new Uint8Array([1, 255]),
    list: [1, { k: "v" }],
    routingKey: "fake",
  };
  const { attributes } = await toSourceEvent(
    message("{}", { messageId: "m", headers }),
    configFor(),
  );
  assertEquals(attributes, {
    "header.tenant": "a",
    "header.count": "2",
    "header.ok": "true",
    "header.none": "null",
    "header.at": "2026-12-23T04:26:40.000Z",
    "header.never": '{"!":"timestamp","value":1000000000000000000}',
    "header.raw": "Af8=",
    "header.list": '[1,{"k":"v"}]',
    "header.routingKey": "fake",
    exchange: "shop",
    routingKey: "orders.new",
    redelivered: "false",
    bodyFormat: "json",
  });
});

Deno.test("toSourceEvent: takes the id from where it is told, the same on every delivery", async () => {
  const idWith = async (
    id: Record<string, string>,
    properties: DeliveredMessage["properties"],
    content = "{}",
  ) => {
    const ids = await Promise.all(
      [false, true].map((redelivered) =>
        toSourceEvent(
          message(content, properties, redelivered),
          configFor(id),
        )
      ),
    );
    assertEquals(ids[0].id, ids[1].id);
    return ids[0].id;
  };
  const header = { from: "header", name: "x-id" };
  assertEquals(await idWith(header, { headers: { "x-id": "h" } }), "orders:h");
  assertEquals(await idWith(header, { headers: { "x-id": 0 } }), "orders:0");
  const hash = { from: "body-hash" };
  assertEquals(
    await idWith(hash, {}),
    "orders:sha256:44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
  );
  assertNotEquals(await idWith(hash, {}), await idWith(hash, {}, "[]"));
});

Deno.test("toSourceEvent: refuses a message without a usable id, and says what to change", async () => {
  const header = { from: "header", name: "x-id" };
  for (
    const [id, properties, text] of [
      [undefined, {}, "has no message-id"],
      [undefined, { messageId: "" }, "has no message-id"],
      [header, { messageId: "m" }, "has no header 'x-id'"],
      [header, { headers: { "x-id": null } }, "has no header 'x-id'"],
      [header, { headers: { "x-id": 2 ** 53 } }, "neither text nor"],
      [header, { headers: { "x-id": { secret: 1 } } }, "neither text nor"],
      [header, { headers: { "x-id": "s".repeat(1024) } }, "too long"],
    ] as const
  ) {
    const error = await assertRejects(
      () => toSourceEvent(message("secret", properties), configFor(id)),
      Error,
    );
    assertEquals("stopSource" in error && error.stopSource, true);
    const { message: told } = error;
    assertStringIncludes(told, text);
    assertStringIncludes(told, "id.from");
    assertStringIncludes(told, "stays in the queue");
    // serve shows 200 characters, and puts the worker's name in front
    assertEquals(told.length <= 170, true, told);
    assertEquals(/secret|\n|sss/.test(told), false);
  }
});

Deno.test("toSourceEvent: sends as text what is not JSON or serve would refuse", async () => {
  for (
    const [data, text] of [
      ["", ""],
      ["hello", "hello"],
      [new Uint8Array([0x22, 0xff, 0x22]), '"\ufffd"'],
      ['{"n":[1e999]}', '{"n":[1e999]}'],
      [nested(129), nested(129)],
    ] as const
  ) {
    const event = await toSourceEvent(message(data), configFor());
    assertEquals([event.body, event.attributes.bodyFormat], [text, "text"]);
  }
  const deepest = await toSourceEvent(message(nested(128)), configFor());
  assertEquals(deepest.attributes.bodyFormat, "json");
});
