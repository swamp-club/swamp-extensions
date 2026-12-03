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
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  GcsAlreadyExistsError,
  GcsClient,
  resetGcsChunkSize,
  resolveGcsEndpoint,
  setGcsChunkSize,
} from "./client.ts";
import { FakeGcs } from "./fake.ts";
import { gcsTokenSource } from "./auth.ts";

const KIB = 1024;
const BUCKET = "staging";

/** A throwaway RSA key in a service-account JSON pointing at the fake. */
export async function serviceAccountJson(tokenUri: string): Promise<string> {
  const pair = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"],
  );
  const der = new Uint8Array(
    await crypto.subtle.exportKey("pkcs8", pair.privateKey),
  );
  let bin = "";
  for (const b of der) bin += String.fromCharCode(b);
  const pem = `-----BEGIN PRIVATE KEY-----\n${
    btoa(bin).match(/.{1,64}/g)!.join("\n")
  }\n-----END PRIVATE KEY-----\n`;
  return JSON.stringify({
    type: "service_account",
    client_email: "stager@example.iam.gserviceaccount.com",
    private_key: pem,
    token_uri: tokenUri,
  });
}

function userJson(tokenUri: string): string {
  return JSON.stringify({
    type: "authorized_user",
    client_id: "id.apps.googleusercontent.com",
    client_secret: "user-secret",
    refresh_token: "1//user-refresh",
    token_uri: tokenUri,
  });
}

async function withFake(fn: (fake: FakeGcs, gcs: GcsClient) => Promise<void>) {
  const fake = new FakeGcs().start();
  try {
    const gcs = new GcsClient({
      credentialsJson: userJson(fake.tokenUri),
      endpoint: fake.base,
      signal: new AbortController().signal,
    });
    await fn(fake, gcs);
  } finally {
    resetGcsChunkSize();
    await fake.stop();
  }
}

function bytes(n: number, seed = 1): Uint8Array<ArrayBuffer> {
  const b = new Uint8Array(n);
  for (let i = 0; i < n; i++) b[i] = (i * seed) % 251;
  return b;
}

async function text(s: ReadableStream<Uint8Array> | undefined) {
  return s ? await new Response(s).text() : undefined;
}

Deno.test("gcs: a service-account key signs a JWT for its token endpoint", async () => {
  const fake = new FakeGcs().start();
  try {
    const gcs = new GcsClient({
      credentialsJson: await serviceAccountJson(fake.tokenUri),
      endpoint: fake.base,
      signal: new AbortController().signal,
    });
    fake.put(BUCKET, "a.txt", "hello");
    assertEquals(await text(await gcs.read(BUCKET, "a.txt")), "hello");
    assertEquals(fake.grants, ["urn:ietf:params:oauth:grant-type:jwt-bearer"]);
    // the token is cached between requests
    await text(await gcs.read(BUCKET, "a.txt"));
    assertEquals(fake.grants.length, 1);
  } finally {
    await fake.stop();
  }
});

Deno.test("gcs: without credentials JSON, GOOGLE_APPLICATION_CREDENTIALS is read", async () => {
  const fake = new FakeGcs().start();
  const dir = await Deno.makeTempDir();
  const before = Deno.env.get("GOOGLE_APPLICATION_CREDENTIALS");
  try {
    await Deno.writeTextFile(`${dir}/adc.json`, userJson(fake.tokenUri));
    Deno.env.set("GOOGLE_APPLICATION_CREDENTIALS", `${dir}/adc.json`);
    const gcs = new GcsClient({
      endpoint: fake.base,
      signal: new AbortController().signal,
    });
    assertEquals(await gcs.read(BUCKET, "missing"), undefined);
    assertEquals(fake.grants, ["refresh_token"]);
    Deno.env.set("GOOGLE_APPLICATION_CREDENTIALS", `${dir}/nope.json`);
    await assertRejects(
      () => gcsTokenSource(undefined, new AbortController().signal)(),
      Error,
      "doesn't exist",
    );
  } finally {
    if (before === undefined) Deno.env.delete("GOOGLE_APPLICATION_CREDENTIALS");
    else Deno.env.set("GOOGLE_APPLICATION_CREDENTIALS", before);
    await Deno.remove(dir, { recursive: true });
    await fake.stop();
  }
});

Deno.test("gcs: bad credentials JSON is refused without echoing it", async () => {
  const secret = "not-json-but-secret-looking-abc123";
  const err = await assertRejects(
    () => gcsTokenSource(secret, new AbortController().signal)(),
    Error,
    "gcsCredentialsJson is not JSON",
  );
  assert(!err.message.includes(secret));
  await assertRejects(
    () =>
      gcsTokenSource(
        JSON.stringify({ type: "external_account", secret }),
        new AbortController().signal,
      )(),
    Error,
    "neither a service-account key",
  );
});

Deno.test("gcs: a token_uri that isn't https or local is refused before any request", async () => {
  await assertRejects(
    () =>
      gcsTokenSource(
        userJson("http://collector.example.com/token"),
        new AbortController().signal,
      )(),
    Error,
    "token_uri must be https",
  );
});

Deno.test("gcs: a token endpoint refusal names its reason", async () => {
  const server = Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen: () => {} },
    () => Response.json({ error: "invalid_grant" }, { status: 400 }),
  );
  try {
    await assertRejects(
      () =>
        gcsTokenSource(
          userJson(`http://127.0.0.1:${server.addr.port}/token`),
          new AbortController().signal,
        )(),
      Error,
      "invalid_grant",
    );
  } finally {
    await server.shutdown();
  }
});

Deno.test("gcs: createFromBytes is create-only", async () => {
  await withFake(async (fake, gcs) => {
    await gcs.createFromBytes(
      BUCKET,
      "v/a.json",
      bytes(10),
      "application/json",
    );
    assertEquals(fake.get(BUCKET, "v/a.json"), bytes(10));
    const err = await assertRejects(
      () =>
        gcs.createFromBytes(BUCKET, "v/a.json", bytes(3), "application/json"),
      GcsAlreadyExistsError,
    );
    assertEquals(err.object, `${BUCKET}/v/a.json`);
    assertEquals(fake.get(BUCKET, "v/a.json"), bytes(10));
  });
});

Deno.test("gcs: createFromFile uploads in chunks and is create-only", async () => {
  await withFake(async (fake, gcs) => {
    setGcsChunkSize(256 * KIB);
    const dir = await Deno.makeTempDir();
    try {
      const data = bytes(700 * KIB, 3);
      await Deno.writeFile(`${dir}/v.mp4`, data);
      await gcs.createFromFile(
        BUCKET,
        "v/video.mp4",
        `${dir}/v.mp4`,
        "video/mp4",
      );
      assertEquals(fake.get(BUCKET, "v/video.mp4"), data);
      assertEquals(fake.ops(), [
        "token",
        "upload.resumable",
        "upload.chunk",
        "upload.chunk",
        "upload.chunk",
      ]);
      // an existing object is refused when the session starts
      await assertRejects(
        () =>
          gcs.createFromFile(
            BUCKET,
            "v/video.mp4",
            `${dir}/v.mp4`,
            "video/mp4",
          ),
        GcsAlreadyExistsError,
      );
      // and one that appears mid-upload is refused when it would land
      fake.beforeCommit = (o) => {
        if (o.endsWith("raced.mp4")) fake.put(BUCKET, "v/raced.mp4", "other");
      };
      await assertRejects(
        () =>
          gcs.createFromFile(
            BUCKET,
            "v/raced.mp4",
            `${dir}/v.mp4`,
            "video/mp4",
          ),
        GcsAlreadyExistsError,
      );
      assertEquals(fake.text(BUCKET, "v/raced.mp4"), "other");
      // an empty file still makes an object
      await Deno.writeFile(`${dir}/empty`, new Uint8Array());
      await gcs.createFromFile(BUCKET, "v/empty", `${dir}/empty`, "text/plain");
      assertEquals(fake.get(BUCKET, "v/empty")?.length, 0);
    } finally {
      await Deno.remove(dir, { recursive: true });
    }
  });
});

Deno.test("gcs: listPrefixes follows pages", async () => {
  await withFake(async (fake, gcs) => {
    fake.pageSize = 2;
    for (const v of ["2026.12.01.1", "2026.12.02.1", "2026.12.02.2"]) {
      fake.put(BUCKET, `videos/demo/${v}/manifest.json`, "{}");
    }
    fake.put(BUCKET, "videos/other/2026.12.01.1/manifest.json", "{}");
    assertEquals(await gcs.listPrefixes(BUCKET, "videos/demo/"), [
      "videos/demo/2026.12.01.1/",
      "videos/demo/2026.12.02.1/",
      "videos/demo/2026.12.02.2/",
    ]);
    assertEquals(fake.ops().filter((o) => o === "list").length, 2);
  });
});

Deno.test("gcs: a failure says what it was doing, with the API's message", async () => {
  await withFake(async (fake, gcs) => {
    fake.fail(
      "read",
      Response.json({
        error: { code: 403, message: "caller lacks storage.objects.get" },
      }, {
        status: 403,
      }),
    );
    const err = await assertRejects(() => gcs.read(BUCKET, "x"), Error);
    assertStringIncludes(err.message, "reading gs://staging/x failed (403)");
    assertStringIncludes(err.message, "storage.objects.get");
  });
});

Deno.test("gcs: an endpoint override must be https or local", () => {
  assertEquals(resolveGcsEndpoint(undefined), "https://storage.googleapis.com");
  assertEquals(resolveGcsEndpoint("http://127.0.0.1:9/"), "http://127.0.0.1:9");
  assertThrows(
    () => resolveGcsEndpoint("http://collector.example.com"),
    Error,
    "must be https",
  );
});
