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
  assert,
  assertEquals,
  assertInstanceOf,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { ObsClient, ObsRequestError } from "./obs_client.ts";
import { obsUrl, withObs } from "./connection.ts";
import { FakeObs } from "./fake_obs.ts";

const PASSWORD = "correct horse battery";

function url(port: number) {
  return `ws://127.0.0.1:${port}`;
}

Deno.test("connects without a password and answers a request", async () => {
  const fake = FakeObs.start();
  try {
    const client = await ObsClient.connect({
      url: url(fake.port),
      timeoutMs: 2000,
    });
    const version = await client.request("GetVersion");
    assertEquals(version.rpcVersion, 1);
    await client.close();
  } finally {
    await fake.close();
  }
});

Deno.test("answers the password challenge", async () => {
  const fake = FakeObs.start({ password: PASSWORD });
  try {
    const result = await withObs(
      {
        host: "127.0.0.1",
        port: fake.port,
        password: PASSWORD,
        timeoutMs: 2000,
      },
      (obs) => obs.request("GetSceneCollectionList"),
    );
    assertEquals(result.currentSceneCollectionName, "Untitled");
  } finally {
    await fake.close();
  }
});

Deno.test("a wrong password says so, without the password", async () => {
  const fake = FakeObs.start({ password: PASSWORD });
  try {
    const error = await assertRejects(() =>
      ObsClient.connect({
        url: url(fake.port),
        password: "wrong one",
        timeoutMs: 2000,
      })
    );
    assertInstanceOf(error, Error);
    assertStringIncludes(error.message, "refused the websocket password");
    assert(!error.message.includes("wrong one"));
  } finally {
    await fake.close();
  }
});

Deno.test("no password when OBS asks for one points at the vault", async () => {
  const fake = FakeObs.start({ password: PASSWORD });
  try {
    await assertRejects(
      () => ObsClient.connect({ url: url(fake.port), timeoutMs: 2000 }),
      Error,
      "from your vault",
    );
  } finally {
    await fake.close();
  }
});

Deno.test("nothing listening is a clear error", async () => {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const port = (listener.addr as Deno.NetAddr).port;
  listener.close();
  await assertRejects(
    () => ObsClient.connect({ url: url(port), timeoutMs: 2000 }),
    Error,
    "could not connect to OBS",
  );
});

Deno.test("a refused request carries OBS's code and comment", async () => {
  const fake = FakeObs.start();
  try {
    const client = await ObsClient.connect({
      url: url(fake.port),
      timeoutMs: 2000,
    });
    try {
      const error = await assertRejects(() =>
        client.request("GetSceneItemList", { sceneName: "Nope" })
      );
      assertInstanceOf(error, ObsRequestError);
      assertEquals(error.code, 600);
      assertStringIncludes(error.message, "GetSceneItemList");
    } finally {
      await client.close();
    }
  } finally {
    await fake.close();
  }
});

/**
 * A server that identifies the client and then hands each request to
 * `answer`, for traffic the fake OBS never sends.
 */
function rawServer(
  answer: (socket: WebSocket, d: Record<string, unknown>) => void,
) {
  const sockets = new Set<WebSocket>();
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    (req) => {
      const { socket, response } = Deno.upgradeWebSocket(req, {
        protocol: "obswebsocket.json",
      });
      sockets.add(socket);
      socket.onopen = () =>
        socket.send(
          JSON.stringify({
            op: 0,
            d: { rpcVersion: 1, obsWebSocketVersion: "5.5.4" },
          }),
        );
      socket.onmessage = (e) => {
        const m = JSON.parse(String(e.data));
        if (m.op === 1) {
          socket.send(
            JSON.stringify({ op: 2, d: { negotiatedRpcVersion: 1 } }),
          );
        }
        if (m.op === 6) answer(socket, m.d);
      };
      return response;
    },
  );
  return {
    port: server.addr.port,
    close: async () => {
      for (const s of sockets) if (s.readyState < WebSocket.CLOSING) s.close();
      await server.shutdown();
    },
  };
}

Deno.test("a message that isn't JSON fails the request instead of hanging", async () => {
  const server = rawServer((socket) => socket.send("<html>oops</html>"));
  try {
    const client = await ObsClient.connect({
      url: url(server.port),
      timeoutMs: 2000,
    });
    await assertRejects(
      () => client.request("GetVersion"),
      Error,
      "isn't JSON",
    );
    await client.close();
  } finally {
    await server.close();
  }
});

Deno.test("an answer with no request status is a clear error", async () => {
  const server = rawServer((socket, d) =>
    socket.send(
      JSON.stringify({
        op: 7,
        d: { requestId: d.requestId, requestType: d.requestType },
      }),
    )
  );
  try {
    const client = await ObsClient.connect({
      url: url(server.port),
      timeoutMs: 2000,
    });
    await assertRejects(
      () => client.request("GetVersion"),
      Error,
      "no request status",
    );
    await client.close();
  } finally {
    await server.close();
  }
});

Deno.test("events and unknown ops are ignored", async () => {
  const server = rawServer((socket, d) => {
    socket.send(JSON.stringify({ op: 5, d: { eventType: "SceneCreated" } }));
    socket.send(JSON.stringify({ op: 42, d: {} }));
    socket.send(JSON.stringify({
      op: 7,
      d: {
        requestId: d.requestId,
        requestType: d.requestType,
        requestStatus: { result: true, code: 100 },
        responseData: { ok: true },
      },
    }));
  });
  try {
    const client = await ObsClient.connect({
      url: url(server.port),
      timeoutMs: 2000,
    });
    assertEquals(await client.request("GetVersion"), { ok: true });
    await client.close();
  } finally {
    await server.close();
  }
});

Deno.test("OBS closing mid-request fails the request", async () => {
  const server = rawServer((socket) => socket.close(1011, "bye"));
  try {
    const client = await ObsClient.connect({
      url: url(server.port),
      timeoutMs: 2000,
    });
    await assertRejects(
      () => client.request("GetVersion"),
      Error,
      "closed the connection",
    );
    await assertRejects(
      () => client.request("GetVersion"),
      Error,
      "closed the connection",
    );
    await client.close();
  } finally {
    await server.close();
  }
});

Deno.test("an unanswered request times out", async () => {
  const server = rawServer(() => {});
  try {
    const client = await ObsClient.connect({
      url: url(server.port),
      timeoutMs: 200,
    });
    await assertRejects(
      () => client.request("GetVersion"),
      Error,
      "did not answer GetVersion",
    );
    await client.close();
  } finally {
    await server.close();
  }
});

/** A websocket text frame from server to client (unmasked, short). */
function textFrame(text: string): Uint8Array {
  const body = new TextEncoder().encode(text);
  if (body.length > 125) throw new Error("frame too long for this helper");
  return new Uint8Array([0x81, body.length, ...body]);
}

/**
 * A hand-rolled websocket server that identifies the client, then freezes:
 * it reads nothing more and never answers a request or the close frame,
 * like an OBS that has hung with its socket still open.
 */
function frozenObs() {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const held: Deno.Conn[] = [];
  const serving = (async () => {
    for await (const conn of listener) {
      held.push(conn);
      const buf = new Uint8Array(4096);
      const n = await conn.read(buf) ?? 0;
      const request = new TextDecoder().decode(buf.subarray(0, n));
      const key = /Sec-WebSocket-Key: (.+)\r\n/i.exec(request)?.[1].trim() ??
        "";
      const digest = await crypto.subtle.digest(
        "SHA-1",
        new TextEncoder().encode(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"),
      );
      const accept = btoa(String.fromCharCode(...new Uint8Array(digest)));
      await conn.write(new TextEncoder().encode(
        "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n" +
          `Sec-WebSocket-Accept: ${accept}\r\nSec-WebSocket-Protocol: obswebsocket.json\r\n\r\n`,
      ));
      await conn.write(
        textFrame(JSON.stringify({ op: 0, d: { rpcVersion: 1 } })),
      );
      await conn.read(buf); // the Identify frame
      await conn.write(
        textFrame(JSON.stringify({ op: 2, d: { negotiatedRpcVersion: 1 } })),
      );
      // Then nothing, ever.
    }
  })();
  return {
    port: (listener.addr as Deno.NetAddr).port,
    close: async () => {
      listener.close();
      for (const conn of held) conn.close();
      await serving.catch(() => {});
    },
  };
}

Deno.test({
  name:
    "an OBS that freezes after identifying can't hold a method past its timeout",
  // The client stops waiting for the frozen socket by design; Deno frees it
  // only when the server side goes away, after the test body.
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    const server = frozenObs();
    try {
      const started = Date.now();
      await assertRejects(
        () =>
          withObs(
            { host: "127.0.0.1", port: server.port, timeoutMs: 200 },
            (obs) => obs.request("GetVersion"),
          ),
        Error,
        "did not answer GetVersion",
      );
      assert(
        Date.now() - started < 2500,
        "returned within the timeout and the close wait",
      );
    } finally {
      await server.close();
    }
  },
});

Deno.test("an IPv6 host is bracketed once", () => {
  const base = { port: 4455, timeoutMs: 1 };
  assertEquals(obsUrl({ ...base, host: "::1" }), "ws://[::1]:4455");
  assertEquals(obsUrl({ ...base, host: "[::1]" }), "ws://[::1]:4455");
  assertEquals(obsUrl({ ...base, host: "127.0.0.1" }), "ws://127.0.0.1:4455");
});
