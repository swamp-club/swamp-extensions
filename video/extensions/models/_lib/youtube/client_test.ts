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
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  apiError,
  resetUploadTuning,
  SessionExpiredError,
  setUploadTuning,
  YoutubeApiError,
  YoutubeClient,
} from "./client.ts";
import { YoutubeStub } from "./stub.ts";

const KIB = 1024;

async function withStub(
  fn: (stub: YoutubeStub, yt: YoutubeClient, file: string) => Promise<void>,
  size = 600 * KIB,
) {
  const stub = new YoutubeStub().start();
  const dir = await Deno.makeTempDir();
  const file = `${dir}/take.polished.mp4`;
  const bytes = new Uint8Array(size);
  for (let i = 0; i < size; i++) bytes[i] = i % 251;
  await Deno.writeFile(file, bytes);
  setUploadTuning({ chunkSize: 256 * KIB, retryDelayMs: 1, maxRetries: 3 });
  try {
    await fn(stub, new YoutubeClient(stub.endpoints, stub.accessToken), file);
  } finally {
    resetUploadTuning();
    await stub.stop();
    await Deno.remove(dir, { recursive: true });
  }
}

const meta = {
  snippet: { title: "T", description: "D", categoryId: "28" },
  status: { privacyStatus: "private" },
};

Deno.test("resumable upload: chunks follow 308 ranges and the bytes arrive intact", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    const progress: number[] = [];
    const video = await yt.uploadFile(
      session,
      file,
      size,
      (n) => progress.push(n),
    );
    assertEquals(progress, [256 * KIB, 512 * KIB]);
    assertEquals(stub.videos.get(video.id)?.bytes, size);
    assertEquals(stub.videos.get(video.id)?.status?.privacyStatus, "private");
    const s = [...stub.sessions.values()][0];
    const sent = new Uint8Array(size);
    let at = 0;
    for (const part of s.received) {
      sent.set(part, at);
      at += part.length;
    }
    assertEquals(sent, await Deno.readFile(file));
  });
});

Deno.test("resumable upload: a chunk cut off by a 503 resumes from the confirmed byte", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    // first chunk is cut half-way, the status query after a 503 too
    stub.fail("videos.insert.put", new Response(null, { status: 308 }));
    stub.fail("videos.insert.put", "partial");
    stub.fail(
      "videos.insert.put",
      new Response("busy", { status: 503 }),
    );
    const video = await yt.uploadFile(session, file, size);
    assertEquals(stub.videos.get(video.id)?.bytes, size);
  });
});

Deno.test("resumable upload: gives up after maxRetries, and a later call resumes", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    const busy = () => new Response("busy", { status: 503 });
    stub.fail("videos.insert.put", busy(), busy(), busy(), busy(), busy());
    const e = await assertRejects(
      () => yt.uploadFile(session, file, size),
      YoutubeApiError,
    );
    assertEquals(e.reason, "retriesExhausted");
    assertStringIncludes(e.message, "re-run to resume");
    assert(!e.message.includes(session));
    const video = await yt.uploadFile(session, file, size);
    assertEquals(stub.videos.get(video.id)?.bytes, size);
  });
});

Deno.test("resumable upload: a session that's all sent returns the video without resending", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    const first = await yt.uploadFile(session, file, size);
    const puts = stub.ops().filter((o) => o === "videos.insert.put").length;
    const again = await yt.uploadFile(session, file, size);
    assertEquals(again.id, first.id);
    assertEquals(
      stub.ops().filter((o) => o === "videos.insert.put").length,
      puts + 1, // just the status query
    );
  });
});

Deno.test("resumable upload: 308s that take no bytes count as retries", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    // status query fine, then every chunk answered 308 with no Range
    const stall = () => new Response(null, { status: 308 });
    stub.fail("videos.insert.put", stall());
    for (let i = 0; i < 20; i++) stub.fail("videos.insert.put", stall());
    const e = await assertRejects(
      () => yt.uploadFile(session, file, size),
      YoutubeApiError,
    );
    assertEquals(e.reason, "retriesExhausted");
    assertStringIncludes(e.message, "no progress");
  });
});

Deno.test("resumable upload: an expired session is SessionExpiredError", async () => {
  await withStub(async (stub, yt, file) => {
    const size = (await Deno.stat(file)).size;
    const session = await yt.startUpload(meta, size, "video/mp4");
    stub.sessions.clear();
    await assertRejects(
      () => yt.uploadFile(session, file, size),
      SessionExpiredError,
    );
  });
});

Deno.test("apiError: Google's reason, a quota hint, and HTML bodies cut short", async () => {
  const quota = await apiError(
    Response.json({
      error: {
        code: 403,
        message:
          "The request cannot be completed because you have exceeded your quota.",
        errors: [{ reason: "quotaExceeded" }],
      },
    }, { status: 403 }),
    "videos.insert",
  );
  assertEquals(quota.reason, "quotaExceeded");
  assertStringIncludes(quota.message, "videos.insert: HTTP 403 quotaExceeded");
  assertStringIncludes(quota.message, "midnight Pacific");
  const html = await apiError(
    new Response(
      `<html><head><title>Error 500</title></head><body>${
        "x".repeat(400)
      }</body></html>`,
      { status: 500 },
    ),
    "captions.insert",
  );
  assertEquals(html.reason, undefined);
  assert(!html.message.includes("<"));
  assert(html.message.length < 300);
  const empty = await apiError(new Response("", { status: 401 }), "x");
  assertEquals(empty.reason, "authError");
  assertStringIncludes(empty.message, "run authorize again");
});

Deno.test("client: a wrong access token is a 401 that never echoes the token", async () => {
  await withStub(async (stub) => {
    const yt = new YoutubeClient(stub.endpoints, "ya29.wrong-token");
    const e = await assertRejects(() => yt.getVideo("x"), YoutubeApiError);
    assertEquals(e.status, 401);
    assert(!e.message.includes("ya29.wrong-token"));
  });
});

Deno.test("client: unreachable YouTube is a network error, not a crash", async () => {
  const l = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const port = (l.addr as Deno.NetAddr).port;
  l.close();
  const base = `http://127.0.0.1:${port}`;
  const yt = new YoutubeClient(
    { auth: base, token: base, api: base, upload: base },
    "tok",
  );
  const e = await assertRejects(() => yt.getVideo("x"), YoutubeApiError);
  assertEquals(e.reason, "network");
});
