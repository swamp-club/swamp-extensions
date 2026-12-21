import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  downloadBytes,
  DownloadHttpError,
  DownloadStalledError,
  fetchGuarded,
} from "./download.ts";

// Responses the handler leaves hanging; ended on cleanup, since shutdown waits
// for every response to finish.
interface Hold {
  stalledBody(): ReadableStream<Uint8Array>;
  never(): Promise<Response>;
}

async function withServer(
  handler: (attempt: number, hold: Hold) => Response | Promise<Response>,
  fn: (url: string) => Promise<void>,
): Promise<void> {
  let attempt = 0;
  const release: (() => void)[] = [];
  const hold: Hold = {
    // one chunk, then nothing until cleanup
    stalledBody: () =>
      new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array([1, 2, 3]));
          release.push(() => {
            try {
              controller.close();
            } catch {
              // the client already went away
            }
          });
        },
      }),
    never: () =>
      new Promise<Response>((resolve) => {
        release.push(() => resolve(new Response("late")));
      }),
  };
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    () => handler(++attempt, hold),
  );
  try {
    await fn(`http://127.0.0.1:${server.addr.port}/file`);
  } finally {
    for (const r of release) r();
    await server.shutdown();
  }
}

Deno.test("downloadBytes: returns the whole body", async () => {
  await withServer(
    () => new Response(new Uint8Array([7, 8, 9])),
    async (url) => {
      assertEquals(
        await downloadBytes(url, "a file"),
        new Uint8Array([7, 8, 9]),
      );
    },
  );
});

Deno.test("downloadBytes: a body that stops sending is retried, then succeeds", async () => {
  const retries: number[] = [];
  await withServer(
    (attempt, hold) =>
      attempt === 1
        ? new Response(hold.stalledBody())
        : new Response(new Uint8Array([4, 5])),
    async (url) => {
      const bytes = await downloadBytes(url, "a file", {
        stallMs: 100,
        onRetry: (n) => retries.push(n),
      });
      assertEquals(bytes, new Uint8Array([4, 5]));
    },
  );
  assertEquals(retries, [2]);
});

Deno.test("downloadBytes: a slow answer then a slow body is not a stall", async () => {
  const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
  await withServer(
    async () => {
      await delay(70);
      return new Response(
        new ReadableStream({
          async start(controller) {
            await delay(70);
            controller.enqueue(new Uint8Array([6]));
            controller.close();
          },
        }),
      );
    },
    async (url) => {
      assertEquals(
        await downloadBytes(url, "a file", { stallMs: 120, attempts: 1 }),
        new Uint8Array([6]),
      );
    },
  );
});

Deno.test("downloadBytes: gives up with a stall error after the last attempt", async () => {
  await withServer(
    (_, hold) => new Response(hold.stalledBody()),
    async (url) => {
      await assertRejects(
        () => downloadBytes(url, "Deno 1.0.0", { stallMs: 50, attempts: 2 }),
        DownloadStalledError,
        "Downloading Deno 1.0.0 stalled",
      );
    },
  );
});

Deno.test("downloadBytes: an HTTP error is not retried", async () => {
  let calls = 0;
  await withServer(
    () => {
      calls++;
      return new Response("missing", { status: 404, statusText: "Not Found" });
    },
    async (url) => {
      await assertRejects(
        () => downloadBytes(url, "a file", { stallMs: 50 }),
        DownloadHttpError,
        "404",
      );
    },
  );
  assertEquals(calls, 1);
});

Deno.test("downloadBytes: a server that never answers is a stall", async () => {
  await withServer(
    (_, hold) => hold.never(),
    async (url) => {
      await assertRejects(
        () => downloadBytes(url, "a file", { stallMs: 50, attempts: 1 }),
        DownloadStalledError,
      );
    },
  );
});

Deno.test("fetchGuarded: the caller's abort wins over the stall timer", async () => {
  const outer = new AbortController();
  await withServer(
    (_, hold) => new Response(hold.stalledBody()),
    async (url) => {
      const done = fetchGuarded(
        url,
        "a file",
        (body) => new Response(body).arrayBuffer(),
        { signal: outer.signal, stallMs: 10_000 },
      );
      setTimeout(() => outer.abort(new Error("cancelled")), 50);
      const error = await done.then(() => null, (e) => e);
      assert(error !== null && !(error instanceof DownloadStalledError));
    },
  );
});
