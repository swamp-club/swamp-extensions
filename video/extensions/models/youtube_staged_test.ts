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
  model as youtube,
  PublishedSchema,
  VerifiedSchema,
} from "./youtube.ts";
import { FakeSwamp } from "./_lib/testing.ts";
import { YoutubeStub } from "./_lib/youtube/stub.ts";
import { resetUploadTuning, setUploadTuning } from "./_lib/youtube/client.ts";
import { FakeGcs } from "./_lib/gcs/fake.ts";
import { fakeBytes, putVersion } from "./_lib/staged_fake.ts";

const KIB = 1024;
const INSTANCE = "marketing-youtube";
const BUCKET = "staging";
const V1 = "2026.12.03.1";
const V2 = "2026.12.03.2";

interface Env {
  dir: string;
  workDir: string;
  swamp: FakeSwamp;
  stub: YoutubeStub;
  gcs: FakeGcs;
  globals: Record<string, unknown>;
}

async function withEnv(fn: (env: Env) => Promise<void>) {
  const dir = await Deno.makeTempDir();
  const stub = new YoutubeStub().start();
  const gcs = new FakeGcs().start();
  const env: Env = {
    dir,
    workDir: `${dir}/work`,
    swamp: new FakeSwamp(),
    stub,
    gcs,
    globals: {
      clientId: stub.clientId,
      clientSecret: stub.clientSecret,
      endpoints: stub.endpoints,
      gcsEndpoint: gcs.base,
      gcsCredentialsJson: JSON.stringify({
        type: "authorized_user",
        client_id: "id",
        client_secret: "gcs-secret",
        refresh_token: "1//gcs-refresh",
        token_uri: gcs.tokenUri,
      }),
    },
  };
  await Deno.mkdir(env.workDir);
  // What authorize leaves behind (its own tests are in youtube_test.ts).
  await env.swamp.context(INSTANCE).writeResource(
    "credentials",
    "oauth.credentials",
    {
      refreshToken: stub.refreshToken,
      scope: "https://www.googleapis.com/auth/youtube.force-ssl",
      channelId: "UCstubchannel",
      channelTitle: "Stub Channel",
      authorizedAt: new Date().toISOString(),
    },
  );
  setUploadTuning({ chunkSize: 256 * KIB, retryDelayMs: 1, maxRetries: 2 });
  try {
    await fn(env);
  } finally {
    resetUploadTuning();
    await stub.stop();
    await gcs.stop();
    await Deno.remove(dir, { recursive: true });
  }
}

function ctx(env: Env) {
  return env.swamp.context(INSTANCE, env.globals, env.dir);
}

async function verify(env: Env, version: string, slug = "demo") {
  await youtube.methods.verify_staged.execute(
    { bucket: BUCKET, slug, version },
    ctx(env),
  );
  return VerifiedSchema.parse(env.swamp.latest(INSTANCE, `verified.${slug}`));
}

type PublishInput = Parameters<
  typeof youtube.methods.publish_staged.execute
>[0];

async function publish(
  env: Env,
  version: string,
  over: Partial<PublishInput> = {},
) {
  await youtube.methods.publish_staged.execute({
    bucket: BUCKET,
    slug: "demo",
    version,
    privacyStatus: "",
    publishAt: "",
    categoryId: "",
    madeForKids: false,
    captionsLanguage: "en",
    captionsName: "",
    expectManifestSha256: "",
    workDir: env.workDir,
    ...over,
  }, ctx(env));
  return PublishedSchema.parse(env.swamp.latest(INSTANCE, "published.demo"));
}

async function workDirEmpty(env: Env) {
  for await (const _ of Deno.readDir(env.workDir)) return false;
  return true;
}

function apiOps(env: Env): string[] {
  return env.stub.ops().filter((o) => !o.startsWith("token."));
}

Deno.test("verify_staged: checks the version and records what publishing would do, without YouTube", async () => {
  await withEnv(async (env) => {
    const { manifestSha256, manifest } = putVersion(
      env.gcs,
      BUCKET,
      "demo",
      V1,
    );
    const v = await verify(env, V1);
    assertEquals(v.action, "first-upload");
    assertEquals(v.manifestSha256, manifestSha256);
    assertEquals(v.uri, `gs://${BUCKET}/videos/demo/${V1}/`);
    assertEquals(v.videoSha256, manifest.files[0].sha256);
    assertEquals(v.previousVideoId, undefined);
    assertEquals(env.stub.calls, []);
    assert(
      env.swamp.logs.some((l) =>
        l.msg.includes("publishing uploads a new video")
      ),
    );
  });
});

Deno.test("publish_staged: first upload is private with captions and thumbnail; workDir is emptied", async () => {
  await withEnv(async (env) => {
    const { manifestSha256, manifest } = putVersion(
      env.gcs,
      BUCKET,
      "demo",
      V1,
      {
        tags: ["swamp"],
        playlistId: "PL1",
      },
    );
    const r = await publish(env, V1);
    assertEquals(apiOps(env), [
      "videos.insert.start",
      "videos.insert.put",
      "videos.insert.put",
      "videos.insert.put",
      "captions.insert",
      "thumbnails.set",
      "playlistItems.insert",
    ]);
    const video = env.stub.videos.get(r.videoId)!;
    assertEquals(video.status?.privacyStatus, "private");
    assertEquals(video.snippet?.title, "A demo");
    assertEquals(video.snippet?.tags, ["swamp"]);
    assertEquals(r.slug, "demo");
    assertEquals(r.version, V1);
    assertEquals(r.manifestSha256, manifestSha256);
    assertEquals(r.videoSha256, manifest.files[0].sha256);
    assertEquals(r.channelId, "UCstubchannel");
    assertEquals(r.playlistId, "PL1");
    assertEquals(r.previousVideoId, undefined);
    assert(await workDirEmpty(env));
  });
});

Deno.test("publish_staged: a later version with the same video updates the same YouTube video", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const first = await publish(env, V1, { privacyStatus: "public" });
    putVersion(env.gcs, BUCKET, "demo", V2, {
      title: "A better title",
      captions: "1\n00:00:00,000 --> 00:00:02,000\nHello\n",
    });
    const v = await verify(env, V2);
    assertEquals(v.action, "update");
    assertEquals(v.previousVideoId, first.videoId);
    env.stub.calls = [];
    const r = await publish(env, V2);
    assertEquals(r.videoId, first.videoId);
    assertEquals(r.version, V2);
    assertEquals(env.stub.videos.size, 1);
    assertEquals(apiOps(env), [
      "videos.list",
      "captions.update",
      "videos.update",
    ]);
    const video = env.stub.videos.get(r.videoId)!;
    assertEquals(video.snippet?.title, "A better title");
    // an update keeps the video's privacy when none is asked for
    assertEquals(video.status?.privacyStatus, "public");
  });
});

Deno.test("publish_staged: a new cut uploads a new video and makes the old one private", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const first = await publish(env, V1, { privacyStatus: "public" });
    putVersion(env.gcs, BUCKET, "demo", V2, { video: fakeBytes(310 * KIB, 3) });
    const v = await verify(env, V2);
    assertEquals(v.action, "new-cut");
    assertEquals(v.previousVideoId, first.videoId);
    assert(
      env.swamp.logs.some((l) => l.msg.includes(`makes ${first.url} private`)),
    );
    const r = await publish(env, V2, { privacyStatus: "public" });
    assert(r.videoId !== first.videoId);
    assertEquals(r.previousVideoId, first.videoId);
    assertEquals(r.previousHidden, true);
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "public",
    );
    assertEquals(
      env.stub.videos.get(first.videoId)?.status?.privacyStatus,
      "private",
    );
    assert(env.stub.videos.has(first.videoId), "hidden, never deleted");
  });
});

Deno.test("publish_staged: a new cut takes the old video's privacy and pending schedule; a given privacy wins", async () => {
  await withEnv(async (env) => {
    const at = new Date(Date.now() + 86_400_000).toISOString();
    putVersion(env.gcs, BUCKET, "demo", V1);
    const first = await publish(env, V1, {
      privacyStatus: "private",
      publishAt: at,
    });
    putVersion(env.gcs, BUCKET, "demo", V2, { video: fakeBytes(310 * KIB, 3) });
    const v = await verify(env, V2);
    assert(
      env.swamp.logs.some((l) => l.msg.includes("(private like the old one")),
    );
    assertEquals(v.action, "new-cut");
    const second = await publish(env, V2);
    const video = env.stub.videos.get(second.videoId)!;
    assertEquals(video.status?.privacyStatus, "private");
    assertEquals(video.status?.publishAt, at);
    assertEquals(second.publishAt, at);
    assertEquals(
      env.stub.videos.get(first.videoId)?.status?.publishAt,
      undefined,
    );
    // a further cut, asked to be unlisted, is unlisted
    putVersion(env.gcs, BUCKET, "demo", "2026.12.03.3", {
      video: fakeBytes(320 * KIB, 5),
    });
    const third = await publish(env, "2026.12.03.3", {
      privacyStatus: "unlisted",
    });
    assertEquals(
      env.stub.videos.get(third.videoId)?.status?.privacyStatus,
      "unlisted",
    );
    assertEquals(
      env.stub.videos.get(second.videoId)?.status?.privacyStatus,
      "private",
    );
  });
});

Deno.test("publish_staged: a new cut of a public video stays public with no privacy given", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const first = await publish(env, V1, { privacyStatus: "public" });
    putVersion(env.gcs, BUCKET, "demo", V2, { video: fakeBytes(310 * KIB, 3) });
    const r = await publish(env, V2);
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "public",
    );
    assertEquals(
      env.stub.videos.get(first.videoId)?.status?.privacyStatus,
      "private",
    );
  });
});

Deno.test("publish_staged: a new cut failing part-way stays public-bound on the re-run", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const first = await publish(env, V1, { privacyStatus: "public" });
    putVersion(env.gcs, BUCKET, "demo", V2, { video: fakeBytes(310 * KIB, 3) });
    env.stub.fail(
      "captions.insert",
      Response.json({
        error: {
          code: 403,
          message: "quota exceeded",
          errors: [{ reason: "quotaExceeded", message: "quota exceeded" }],
        },
      }, { status: 403 }),
    );
    await assertRejects(() => publish(env, V2));
    assertEquals(
      env.stub.videos.get(first.videoId)?.status?.privacyStatus,
      "public",
    );
    const r = await publish(env, V2);
    assert(r.videoId !== first.videoId);
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "public",
    );
    assertEquals(
      env.stub.videos.get(first.videoId)?.status?.privacyStatus,
      "private",
    );
  });
});

Deno.test("verify_staged and publish_staged warn when the version is older than the one published", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V2);
    await publish(env, V2);
    putVersion(env.gcs, BUCKET, "demo", V1, { title: "Older" });
    await verify(env, V1);
    await publish(env, V1);
    const warns = env.swamp.logs.filter((l) =>
      l.level === "warn" && l.msg.includes(`older than ${V2}`)
    );
    assertEquals(warns.length, 2);
  });
});

Deno.test("publish_staged: verify then publish with its manifestSha256, the ops sequence", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const v = await verify(env, V1);
    const r = await publish(env, v.version, {
      expectManifestSha256: v.manifestSha256,
    });
    assertEquals(r.manifestSha256, v.manifestSha256);
  });
});

Deno.test("publish_staged: a version other than the approved one is refused before YouTube; workDir still emptied", async () => {
  await withEnv(async (env) => {
    putVersion(env.gcs, BUCKET, "demo", V1);
    const err = await assertRejects(
      () => publish(env, V1, { expectManifestSha256: "0".repeat(64) }),
      Error,
      "isn't the version that was approved",
    );
    assertStringIncludes(err.message, "0".repeat(64));
    assertEquals(env.stub.calls, []);
    assert(await workDirEmpty(env));
    // a version that doesn't verify fails the same way
    putVersion(env.gcs, BUCKET, "demo", V2);
    env.gcs.get(BUCKET, `videos/demo/${V2}/video.mp4`)![10] ^= 1;
    await assertRejects(() => publish(env, V2), Error, "SHA-256");
    assertEquals(env.stub.calls, []);
    assert(await workDirEmpty(env));
  });
});

Deno.test("publish_staged and verify_staged refuse a bad slug or version before reading anything", async () => {
  await withEnv(async (env) => {
    await assertRejects(() => verify(env, V1, "My_Demo"), Error, "[a-z0-9-]");
    await assertRejects(
      () => publish(env, "../2026.12.03.1"),
      Error,
      "YYYY.MM.DD.N",
    );
    assertEquals(env.gcs.calls, []);
  });
});
