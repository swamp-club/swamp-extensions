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
} from "jsr:@std/assert@1.0.19";
import { FakeGcs } from "./fake.ts";
import {
  ObjectExistsError,
  resetUploadChunkSize,
  resetUploadRequestTimeout,
  resetUploadRetryDelay,
  setUploadChunkSize,
  setUploadRequestTimeout,
  setUploadRetryDelay,
  SignedUploadError,
  uploadSigned,
} from "./signed_upload.ts";
import type { UploadUrl } from "../staged.ts";

const KIB = 1024;
const BUCKET = "swamp-youtube";
const V = "2026.12.03.1";
const signal = new AbortController().signal;

function bytes(n: number, seed = 1): Uint8Array<ArrayBuffer> {
  const b = new Uint8Array(n);
  for (let i = 0; i < n; i++) b[i] = (i * seed) % 251;
  return b;
}

async function withFake(
  fn: (fake: FakeGcs, video: UploadUrl) => Promise<void>,
) {
  const fake = new FakeGcs().start();
  setUploadChunkSize(256 * KIB);
  setUploadRetryDelay(0);
  try {
    const set = fake.sign(BUCKET, "demo", V);
    await fn(fake, set.files[0]);
  } finally {
    resetUploadChunkSize();
    resetUploadRetryDelay();
    await fake.stop();
  }
}

/** The message says nothing a holder could upload with. */
function noUrl(e: Error, fake: FakeGcs) {
  assert(!e.message.includes(fake.base), e.message);
  assert(!e.message.includes("X-Goog-Signature"), e.message);
}

Deno.test("uploadSigned: a file goes up a chunk at a time through the signed start", async () => {
  await withFake(async (fake, video) => {
    const dir = await Deno.makeTempDir();
    try {
      const data = bytes(600 * KIB, 3);
      await Deno.writeFile(`${dir}/v.mp4`, data);
      await uploadSigned(
        video,
        { path: `${dir}/v.mp4` },
        "gs://x/video.mp4",
        signal,
      );
      assertEquals(fake.get(BUCKET, `demo/${V}/video.mp4`), data);
      assertEquals(fake.calls.map((c) => c.op), [
        "start",
        "chunk",
        "chunk",
        "chunk",
      ]);
    } finally {
      await Deno.remove(dir, { recursive: true });
    }
  });
});

Deno.test("uploadSigned: bytes, an empty file, and a chunk Cloud Storage only half took", async () => {
  await withFake(async (fake) => {
    const set = fake.sign(BUCKET, "other", V);
    fake.shortChunks = 2;
    const data = bytes(300 * KIB, 5);
    await uploadSigned(
      set.files[1],
      { bytes: data },
      "gs://x/captions.srt",
      signal,
    );
    assertEquals(fake.get(BUCKET, `other/${V}/captions.srt`), data);
    await uploadSigned(
      set.files[2],
      { bytes: new Uint8Array() },
      "gs://x/t",
      signal,
    );
    assertEquals(fake.get(BUCKET, `other/${V}/transcript.json`)?.length, 0);
  });
});

Deno.test("uploadSigned: an existing object stops at the start, or at the finish if it appeared meanwhile", async () => {
  await withFake(async (fake, video) => {
    fake.put(BUCKET, `demo/${V}/video.mp4`, "theirs");
    const e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      ObjectExistsError,
    );
    assertEquals(e.object, "gs://x/video.mp4");
    const set = fake.sign(BUCKET, "race", V);
    fake.beforeCommit = (o) => fake.objects.set(o, new Uint8Array([1]));
    await assertRejects(
      () =>
        uploadSigned(set.files[0], { bytes: bytes(10) }, "gs://x/v", signal),
      ObjectExistsError,
    );
  });
});

Deno.test("uploadSigned: a refused or expired URL says to ask ops, quoting Google's reason, never the URL", async () => {
  await withFake(async (fake, video) => {
    // Not sent as signed.
    let e = await assertRejects(
      () =>
        uploadSigned(
          {
            ...video,
            headers: { ...video.headers, "content-type": "text/plain" },
          },
          { bytes: bytes(10) },
          "gs://x/video.mp4",
          signal,
        ),
      SignedUploadError,
      "starting the upload of gs://x/video.mp4 failed (403): SignatureDoesNotMatch",
    );
    assert(e.message.includes("ask ops for new upload URLs"));
    noUrl(e, fake);
    // Past its expiry.
    const at = Date.now();
    fake.now = () => at + 3 * 3600 * 1000;
    e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "(400): ExpiredToken",
    );
    noUrl(e, fake);
    fake.now = () => Date.now();
    // A chunk refused for good.
    fake.fail(
      "chunk",
      new Response("<Error><Code>InvalidArgument</Code></Error>", {
        status: 400,
      }),
    );
    e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "uploading gs://x/video.mp4 failed (400): InvalidArgument",
    );
    noUrl(e, fake);
  });
});

Deno.test("uploadSigned: a connection that fails names no URL", async () => {
  await withFake(async (fake, video) => {
    await fake.stop();
    const e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "couldn't be sent",
    );
    assertInstanceOf(e, SignedUploadError);
    noUrl(e, fake);
    fake.start();
  });
});

Deno.test("uploadSigned: a 5xx on the start or a chunk is retried, resuming from what the session kept", async () => {
  await withFake(async (fake, video) => {
    const data = bytes(700 * KIB, 9);
    const busy = () =>
      new Response("<Error><Code>ServiceUnavailable</Code></Error>", {
        status: 503,
      });
    fake.fail("start", busy());
    // The second chunk fails twice: once outright, once on the status ask.
    let chunks = 0;
    fake.beforeChunk = () => {
      chunks++;
      return chunks === 2 || chunks === 3 ? busy() : undefined;
    };
    await uploadSigned(video, { bytes: data }, "gs://x/video.mp4", signal);
    assertEquals(fake.get(BUCKET, `demo/${V}/video.mp4`), data);
    assertEquals(fake.calls.filter((c) => c.op === "start").length, 2);
  });
});

Deno.test("uploadSigned: retries stop after ten in a row, saying so", async () => {
  await withFake(async (fake, video) => {
    fake.beforeChunk = () =>
      new Response("<Error><Code>InternalError</Code></Error>", {
        status: 500,
      });
    const e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "uploading gs://x/video.mp4: gave up after 10 retries (HTTP 500)",
    );
    noUrl(e, fake);
    // The chunk, then ten status asks.
    assertEquals(fake.calls.filter((c) => c.op === "chunk").length, 11);
  });
});

Deno.test("uploadSigned: a chunk that hangs past its time limit is resumed from what the session kept", async () => {
  await withFake(async (fake, video) => {
    setUploadRequestTimeout(50);
    const data = bytes(10, 3);
    let chunks = 0;
    let release!: () => void;
    const held = new Promise<void>((r) => (release = r));
    fake.beforeChunk = () => {
      chunks++;
      if (chunks !== 1) return undefined;
      // Answer only after the client has given up on the request.
      return held.then(() => new Response(null, { status: 503 }));
    };
    try {
      await uploadSigned(video, { bytes: data }, "gs://x/video.mp4", signal);
    } finally {
      release();
      resetUploadRequestTimeout();
    }
    assertEquals(fake.get(BUCKET, `demo/${V}/video.mp4`), data);
    // The hung chunk, a status ask, then the chunk again.
    assertEquals(chunks, 3);
  });
});

Deno.test("uploadSigned: three chunks in a row that make no headway stop the upload", async () => {
  await withFake(async (fake, video) => {
    fake.beforeChunk = () => new Response(null, { status: 308 });
    const e = await assertRejects(
      () =>
        uploadSigned(
          video,
          { bytes: bytes(700 * KIB) },
          "gs://x/video.mp4",
          signal,
        ),
      SignedUploadError,
      "gs://x/video.mp4: Cloud Storage keeps taking none of the chunk at byte 0",
    );
    noUrl(e, fake);
    assertEquals(fake.calls.filter((c) => c.op === "chunk").length, 3);
  });
});

Deno.test("uploadSigned: a session that loses what it kept is resumed twice, then the upload stops", async () => {
  await withFake(async (fake, video) => {
    const data = bytes(700 * KIB, 5);
    // Forget everything on the second chunk, twice: the upload starts over
    // each time and still lands.
    let puts = 0;
    fake.forget = () => ++puts === 2 || puts === 4;
    await uploadSigned(video, { bytes: data }, "gs://x/video.mp4", signal);
    assertEquals(fake.get(BUCKET, `demo/${V}/video.mp4`), data);

    // A third loss stops it, instead of starting over for ever.
    const set = fake.sign(BUCKET, "demo2", V);
    puts = 0;
    fake.forget = () => puts++ % 2 === 1;
    const e = await assertRejects(
      () =>
        uploadSigned(set.files[0], { bytes: data }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "gs://x/video.mp4: Cloud Storage lost what it had kept 3 times (back to byte 0 from 262144)",
    );
    noUrl(e, fake);
  });
});

Deno.test("uploadSigned: a loss deep into the upload counts once, however long the catch-up", async () => {
  await withFake(async (fake, video) => {
    const data = bytes(1536 * KIB, 11);
    // Four chunks land, then the session loses all four. Catching up passes
    // a 503 whose status ask is still below the old mark: neither is a loss.
    let puts = 0;
    fake.forget = (n) => n > 0 && ++puts === 4;
    let chunks = 0;
    fake.beforeChunk = () =>
      ++chunks === 7 ? new Response(null, { status: 503 }) : undefined;
    await uploadSigned(video, { bytes: data }, "gs://x/video.mp4", signal);
    assertEquals(fake.get(BUCKET, `demo/${V}/video.mp4`), data);

    // Three deep losses still stop it.
    const set = fake.sign(BUCKET, "demo2", V);
    puts = 0;
    chunks = 0;
    fake.beforeChunk = undefined;
    fake.forget = (n) => n > 0 && ++puts % 4 === 0;
    const e = await assertRejects(
      () =>
        uploadSigned(set.files[0], { bytes: data }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "Cloud Storage lost what it had kept 3 times (back to byte 0 from 786432)",
    );
    noUrl(e, fake);
  });
});

Deno.test("uploadSigned: a status answer that lost everything counts as a loss", async () => {
  await withFake(async (fake, video) => {
    // Each round: a chunk lands, the next fails, and the status ask finds
    // the session empty.
    let puts = 0;
    fake.beforeChunk = () =>
      ++puts % 3 === 2 ? new Response(null, { status: 503 }) : undefined;
    fake.forget = (bytes) => bytes === 0;
    const e = await assertRejects(
      () =>
        uploadSigned(
          video,
          { bytes: bytes(700 * KIB, 7) },
          "gs://x/video.mp4",
          signal,
        ),
      SignedUploadError,
      "gs://x/video.mp4: Cloud Storage lost what it had kept 3 times (back to byte 0 from 262144)",
    );
    noUrl(e, fake);
    assertEquals(puts, 9);
  });
});

Deno.test("uploadSigned: a status answer that has every byte but no object fails plainly", async () => {
  await withFake(async (fake, video) => {
    const data = bytes(10);
    let chunks = 0;
    fake.beforeChunk = () => {
      chunks++;
      if (chunks === 1) return new Response(null, { status: 503 });
      return new Response(null, {
        status: 308,
        headers: { Range: `bytes=0-${data.length - 1}` },
      });
    };
    const e = await assertRejects(
      () => uploadSigned(video, { bytes: data }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "gs://x/video.mp4: every byte was sent but the upload didn't finish",
    );
    noUrl(e, fake);
    assertEquals(chunks, 2);
  });
});
