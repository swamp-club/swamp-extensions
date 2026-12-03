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
  resetUploadRetryDelay,
  setUploadChunkSize,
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

Deno.test("uploadSigned: retries stop after five in a row, saying so", async () => {
  await withFake(async (fake, video) => {
    fake.beforeChunk = () =>
      new Response("<Error><Code>InternalError</Code></Error>", {
        status: 500,
      });
    const e = await assertRejects(
      () =>
        uploadSigned(video, { bytes: bytes(10) }, "gs://x/video.mp4", signal),
      SignedUploadError,
      "uploading gs://x/video.mp4: gave up after 5 retries (HTTP 500)",
    );
    noUrl(e, fake);
  });
});
