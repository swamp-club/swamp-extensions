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

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { model as stageModel, StagedSchema } from "./stage.ts";
import { FakeSwamp } from "./_lib/testing.ts";
import { FakeGcs } from "./_lib/gcs/fake.ts";
import { resetGcsChunkSize, setGcsChunkSize } from "./_lib/gcs/client.ts";
import { ManifestSchema, sha256Hex } from "./_lib/staged.ts";
import { fakeBytes } from "./_lib/staged_fake.ts";

const KIB = 1024;
const BUCKET = "staging";

interface Env {
  dir: string;
  rec: string;
  take: string;
  polished: string;
  swamp: FakeSwamp;
  gcs: FakeGcs;
  globals: Record<string, unknown>;
}

function today(): string {
  return new Date().toISOString().slice(0, 10).replaceAll("-", ".");
}

async function setup(base = "demo", chaptersIncluded = true): Promise<Env> {
  const dir = await Deno.makeTempDir();
  const gcs = new FakeGcs().start();
  const take = base.toLowerCase();
  const env: Env = {
    dir,
    rec: `${dir}/${base}.mkv`,
    take,
    polished: `${dir}/${base}.polished.mp4`,
    swamp: new FakeSwamp(),
    gcs,
    globals: {
      gcsEndpoint: gcs.base,
      gcsCredentialsJson: JSON.stringify({
        type: "authorized_user",
        client_id: "id",
        client_secret: "secret",
        refresh_token: "1//refresh",
        token_uri: gcs.tokenUri,
      }),
    },
  };
  await Deno.writeFile(env.rec, new Uint8Array());
  await Deno.writeFile(env.polished, fakeBytes(600 * KIB));
  await Deno.writeTextFile(
    `${dir}/${base}.polished.srt`,
    "1\n00:00:00,000 --> 00:00:02,000\nHi\n",
  );
  await Deno.writeFile(`${dir}/${base}.thumbnail.jpg`, fakeBytes(20 * KIB, 7));
  await env.swamp.context("video-render").writeResource("video", take, {
    recording: env.rec,
    take,
    polished: env.polished,
    srt: `${dir}/${base}.polished.srt`,
    thumbnail: `${dir}/${base}.thumbnail.jpg`,
  });
  await env.swamp.context("video-describe").writeResource("youtube", take, {
    recording: env.rec,
    take,
    title: "A demo",
    description: "What it does.\n\n0:00 Intro\n0:20 Middle\n0:40 End",
    chapters: [
      { start: 1, at: 0, title: "Intro" },
      { start: 21, at: 20, title: "Middle", take: "demo" },
      { start: 41, at: 40, title: "End" },
    ],
    chaptersIncluded,
  });
  setGcsChunkSize(256 * KIB);
  return env;
}

async function withEnv(
  fn: (env: Env) => Promise<void>,
  base?: string,
  chaptersIncluded?: boolean,
) {
  const env = await setup(base, chaptersIncluded);
  try {
    await fn(env);
  } finally {
    resetGcsChunkSize();
    await env.gcs.stop();
    await Deno.remove(env.dir, { recursive: true });
  }
}

type StageInput = Parameters<typeof stageModel.methods.stage.execute>[0];

async function stage(env: Env, over: Partial<StageInput> = {}) {
  return await stageModel.methods.stage.execute({
    recordingPath: env.rec,
    bucket: BUCKET,
    slug: "",
    render: "video-render",
    describe: "video-describe",
    tags: [],
    playlistId: "",
    ...over,
  }, env.swamp.context("video-stage", env.globals, env.dir));
}

function manifestOf(env: Env, slug: string, version: string) {
  return ManifestSchema.parse(
    JSON.parse(
      env.gcs.text(BUCKET, `videos/${slug}/${version}/manifest.json`)!,
    ),
  );
}

Deno.test("stage: files go up create-only, the manifest last, and the version is recorded", async () => {
  await withEnv(async (env) => {
    await stage(env, { tags: ["swamp"], playlistId: "PL1" });
    const v = `${today()}.1`;
    const prefix = `videos/demo/${v}/`;
    assertEquals(env.gcs.names(BUCKET), [
      `${prefix}captions.srt`,
      `${prefix}manifest.json`,
      `${prefix}thumbnail.jpg`,
      `${prefix}video.mp4`,
    ]);
    const writes = env.gcs.calls.filter((c) =>
      c.op === "upload.media" || c.op === "upload.resumable"
    ).map((c) => c.object!.slice(BUCKET.length + 1 + prefix.length));
    assertEquals(writes, [
      "video.mp4",
      "captions.srt",
      "thumbnail.jpg",
      "manifest.json",
    ]);
    const m = manifestOf(env, "demo", v);
    assertEquals(m.slug, "demo");
    assertEquals(m.version, v);
    assertEquals(m.title, "A demo");
    assertEquals(m.tags, ["swamp"]);
    assertEquals(m.playlistId, "PL1");
    assertEquals(m.chapters, [
      { at: 0, title: "Intro" },
      { at: 20, title: "Middle" },
      { at: 40, title: "End" },
    ]);
    const video = m.files.find((f) => f.role === "video")!;
    assertEquals(video.bytes, 600 * KIB);
    assertEquals(video.sha256, sha256Hex(await Deno.readFile(env.polished)));
    const rec = StagedSchema.parse(env.swamp.latest("video-stage", "demo"));
    assertEquals(rec.version, v);
    assertEquals(rec.uri, `gs://${BUCKET}/${prefix}`);
    assertEquals(
      rec.manifestSha256,
      sha256Hex(env.gcs.get(BUCKET, `${prefix}manifest.json`)!),
    );
  });
});

Deno.test("stage: a second stage the same day is .2, and a half-written version is skipped", async () => {
  await withEnv(async (env) => {
    await stage(env);
    env.gcs.put(BUCKET, `videos/demo/${today()}.2/video.mp4`, "died part-way");
    await stage(env);
    const rec = StagedSchema.parse(env.swamp.latest("video-stage", "demo"));
    assertEquals(rec.version, `${today()}.3`);
    assertEquals(
      env.gcs.text(BUCKET, `videos/demo/${today()}.2/video.mp4`),
      "died part-way",
    );
    assertEquals(
      manifestOf(env, "demo", `${today()}.1`).version,
      `${today()}.1`,
    );
  });
});

Deno.test("stage: losing a race for a version moves to the next one", async () => {
  await withEnv(async (env) => {
    let raced = false;
    env.gcs.beforeCommit = (object) => {
      if (!raced && object.endsWith(`${today()}.1/video.mp4`)) {
        raced = true;
        env.gcs.put(BUCKET, `videos/demo/${today()}.1/video.mp4`, "theirs");
      }
    };
    await stage(env);
    assert(raced);
    assertEquals(
      env.gcs.text(BUCKET, `videos/demo/${today()}.1/video.mp4`),
      "theirs",
    );
    const rec = StagedSchema.parse(env.swamp.latest("video-stage", "demo"));
    assertEquals(rec.version, `${today()}.2`);
  });
});

Deno.test("stage: the slug defaults to the take name in [a-z0-9-]; chapters only when the description has them", async () => {
  await withEnv(
    async (env) => {
      await stage(env);
      const rec = StagedSchema.parse(
        env.swamp.latest("video-stage", "my-demo"),
      );
      assertEquals(rec.slug, "my-demo");
      assertEquals(rec.take, "my_demo");
      assertEquals(manifestOf(env, "my-demo", rec.version).chapters, []);
    },
    "my_demo",
    false,
  );
});

Deno.test("stage: a bad slug, missing describe data or a too-long title fail before any upload", async () => {
  await withEnv(async (env) => {
    await assertRejects(
      () => stage(env, { slug: "My_Demo" }),
      Error,
      "[a-z0-9-]",
    );
    await assertRejects(
      () => stage(env, { describe: "nobody" }),
      Error,
      "video-describe",
    );
    await env.swamp.context("video-describe").writeResource("youtube", "demo", {
      recording: env.rec,
      take: "demo",
      title: "x".repeat(101),
      description: "d",
      chapters: [],
      chaptersIncluded: true,
    });
    await assertRejects(() => stage(env), Error, "over 100 characters");
    assertEquals(env.gcs.calls, []);
  });
});

Deno.test("stage: the credentials JSON never reaches logs or the record", async () => {
  await withEnv(async (env) => {
    await stage(env);
    const secret = "1//refresh";
    for (const l of env.swamp.logs) assert(!l.msg.includes(secret));
    assert(
      !JSON.stringify(env.swamp.latest("video-stage", "demo")).includes(secret),
    );
  });
});
