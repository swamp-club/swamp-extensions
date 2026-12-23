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

import { assertEquals, assertRejects } from "@std/assert";
import {
  assertAuditSinkExportConformance,
  createTestAuditEvent,
} from "@swamp-club/swamp-testing";
import { auditSink } from "./sumologic.ts";

const TOKEN = "SECRET-TOKEN";

interface Collector {
  url: string;
  bodies: string[];
  headers: Headers[];
  /** Answers each request; 200 unless a test replaces it. */
  respond: () => Response | Promise<Response>;
}

/** Runs `fn` against a local stand-in for a Sumo Logic HTTP source. */
async function withCollector(fn: (c: Collector) => Promise<void>) {
  const c: Collector = {
    url: "",
    bodies: [],
    headers: [],
    respond: () => new Response(null, { status: 200 }),
  };
  const server = Deno.serve({
    port: 0,
    hostname: "127.0.0.1",
    onListen: () => {},
  }, async (req) => {
    c.bodies.push(await req.text());
    c.headers.push(req.headers);
    return await c.respond();
  });
  c.url = `http://127.0.0.1:${server.addr.port}/receiver/v1/http/${TOKEN}`;
  try {
    await fn(c);
  } finally {
    await server.shutdown();
  }
}

function sinkFor(
  config: Record<string, unknown>,
  signal = new AbortController().signal,
) {
  return auditSink.createSink(config, { signal });
}

/** The rejection's message, after checking no part of it holds the token. */
async function failureOf(write: () => Promise<void>): Promise<string> {
  const error = await assertRejects(write, Error);
  // inspect prints the message, the stack and any cause
  assertEquals(Deno.inspect(error).includes(TOKEN), false);
  assertEquals(error.cause, undefined);
  return error.message;
}

const byteLength = (text: string) => new TextEncoder().encode(text).length;

Deno.test("auditSink: conforms, one JSON event per line", async () => {
  await withCollector(async (c) => {
    await assertAuditSinkExportConformance(auditSink, {
      config: { url: c.url },
      invalidConfigs: [
        {},
        { url: "nope" },
        { url: "file:///etc" },
        { url: "http://collectors.sumologic.com/receiver/v1/http/x" },
        { url: "http://127.0.0.1.example.com/receiver/v1/http/x" },
        { url: c.url, category: "a\nb" },
        { url: c.url, catagory: "x" },
      ],
      assertDelivered: (events) =>
        assertEquals(c.bodies[0].split("\n").map((l) => JSON.parse(l)), [
          ...events,
        ]),
      breakDestination: () => {
        c.respond = () => new Response(null, { status: 429 });
      },
    });
  });
});

Deno.test("auditSink: the url is marked sensitive", () => {
  assertEquals(auditSink.configSchema.shape.url.meta()?.sensitive, true);
});

Deno.test("auditSink: accepts https anywhere and http only on this machine", () => {
  for (
    const url of [
      "https://collectors.sumologic.com/receiver/v1/http/x",
      "http://localhost:3000/x",
      "http://127.0.0.1:3000/x",
      "http://[::1]:3000/x",
    ]
  ) {
    assertEquals(auditSink.configSchema.safeParse({ url }).success, true, url);
  }
});

Deno.test("auditSink: a delivered batch succeeds even if its answer cannot be discarded", async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = () =>
    Promise.resolve(
      new Response(
        new ReadableStream({
          cancel: () => Promise.reject(new Error("teardown failed")),
        }),
      ),
    );
  try {
    await sinkFor({ url: "https://collectors.sumologic.com/x" })
      .write([createTestAuditEvent()]);
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("auditSink: sends source metadata as headers and no content type", async () => {
  await withCollector(async (c) => {
    await sinkFor({ url: c.url, sourceName: "serve", sourceHost: "eu-1" })
      .write([createTestAuditEvent()]);
    assertEquals(
      ["x-sumo-category", "x-sumo-name", "x-sumo-host", "content-type"]
        .map((h) => c.headers[0].get(h)),
      ["swamp/audit", "serve", "eu-1", null],
    );
  });
});

Deno.test("auditSink: splits a batch over 1 MB and loses nothing", async () => {
  await withCollector(async (c) => {
    const events = Array.from(
      { length: 5 },
      () => createTestAuditEvent({ detail: "é".repeat(150_000) }),
    );
    await sinkFor({ url: c.url }).write(events);
    assertEquals(c.bodies.every((b) => byteLength(b) <= 1_000_000), true);
    assertEquals(
      c.bodies.flatMap((b) => b.split("\n")).map((l) => JSON.parse(l).id),
      events.map((e) => e.id),
    );
    assertEquals(c.bodies.length, 2);
  });
});

Deno.test("auditSink: an event over 1 MB is sent alone, not dropped", async () => {
  await withCollector(async (c) => {
    const events = [
      createTestAuditEvent(),
      createTestAuditEvent({ detail: "x".repeat(1_100_000) }),
      createTestAuditEvent(),
    ];
    await sinkFor({ url: c.url }).write(events);
    assertEquals(
      c.bodies.map((b) => b.split("\n").map((l) => JSON.parse(l).id)),
      events.map((e) => [e.id]),
    );
  });
});

Deno.test("auditSink: stops at the first refused request", async () => {
  await withCollector(async (c) => {
    c.respond = () => new Response("quota exceeded", { status: 429 });
    const events = Array.from(
      { length: 3 },
      () => createTestAuditEvent({ detail: "x".repeat(900_000) }),
    );
    assertEquals(
      await failureOf(() => sinkFor({ url: c.url }).write(events)),
      "Sumo Logic answered 429",
    );
    assertEquals(c.bodies.length, 1);
  });
});

Deno.test("auditSink: refuses a redirect and never calls its target", async () => {
  await withCollector(async (target) => {
    await withCollector(async (c) => {
      c.respond = () =>
        new Response(null, {
          status: 307,
          headers: { location: target.url },
        });
      assertEquals(
        await failureOf(() =>
          sinkFor({ url: c.url }).write([createTestAuditEvent()])
        ),
        "Sumo Logic answered 307",
      );
      assertEquals(c.bodies.length, 1);
      assertEquals(target.bodies, []);
    });
  });
});

Deno.test("auditSink: a failed connection does not reveal the url", async () => {
  // Deno's own error for this names the whole url in its cause. The port was
  // free a moment ago, so nothing answers on it.
  const listener = Deno.listen({ port: 0, hostname: "127.0.0.1" });
  const { port } = listener.addr;
  listener.close();
  const message = await failureOf(() =>
    sinkFor({ url: `http://127.0.0.1:${port}/receiver/v1/http/${TOKEN}` })
      .write([createTestAuditEvent()])
  );
  assertEquals(message.startsWith("Could not reach Sumo Logic"), true);
});

Deno.test("auditSink: gives up when Sumo Logic does not answer in time", async () => {
  await withCollector(async (c) => {
    const answer = Promise.withResolvers<Response>();
    c.respond = () => answer.promise;
    const timeout = AbortSignal.timeout;
    const asked: number[] = [];
    AbortSignal.timeout = (ms) => {
      asked.push(ms);
      return timeout.call(AbortSignal, 50);
    };
    try {
      assertEquals(
        await failureOf(() =>
          sinkFor({ url: c.url }).write([createTestAuditEvent()])
        ),
        "Sumo Logic did not answer within 20s",
      );
      assertEquals(asked, [20_000]);
    } finally {
      AbortSignal.timeout = timeout;
      answer.resolve(new Response(null));
    }
  });
});

Deno.test("auditSink: stops a request in progress when serve is done with the sink", async () => {
  await withCollector(async (c) => {
    const answer = Promise.withResolvers<Response>();
    const controller = new AbortController();
    c.respond = () => {
      controller.abort();
      return answer.promise;
    };
    try {
      assertEquals(
        await failureOf(() =>
          sinkFor({ url: c.url }, controller.signal)
            .write([createTestAuditEvent()])
        ),
        "Stopped sending to Sumo Logic: the sink is closed",
      );
    } finally {
      answer.resolve(new Response(null));
    }
  });
});

Deno.test("auditSink: a write after serve is done with the sink sends nothing", async () => {
  await withCollector(async (c) => {
    const controller = new AbortController();
    const sink = sinkFor({ url: c.url }, controller.signal);
    controller.abort();
    await failureOf(() => sink.write([createTestAuditEvent()]));
    assertEquals(c.bodies, []);
  });
});
