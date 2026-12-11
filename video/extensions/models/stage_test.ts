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
import {
  fakeExec,
  FakeSwamp,
  probeJson,
  resetCommandExecutor,
  text,
} from "./_lib/testing.ts";
import { model as renderModel } from "./render.ts";
import { model as describeModel } from "./describe.ts";
import { FakeGcs } from "./_lib/gcs/fake.ts";
import {
  resetUploadChunkSize,
  setUploadChunkSize,
} from "./_lib/gcs/signed_upload.ts";
import {
  checkManifest,
  ManifestSchema,
  sha256Hex,
  type UploadUrls,
} from "./_lib/staged.ts";

const KIB = 1024;
const BUCKET = "swamp-youtube";
const V = "2026.12.03.1";

interface Env {
  dir: string;
  rec: string;
  take: string;
  workDir: string;
  polished: string;
  swamp: FakeSwamp;
  gcs: FakeGcs;
}

function bytes(n: number, seed = 1): Uint8Array<ArrayBuffer> {
  const b = new Uint8Array(n);
  for (let i = 0; i < n; i++) b[i] = (i * seed) % 251;
  return b;
}

async function setup(base = "demo", chaptersIncluded = true): Promise<Env> {
  const dir = await Deno.makeTempDir();
  const take = base.toLowerCase();
  const env: Env = {
    dir,
    rec: `${dir}/${base}.mkv`,
    take,
    workDir: `${dir}/${base}.video`,
    polished: `${dir}/${base}.polished.mp4`,
    swamp: new FakeSwamp(),
    gcs: new FakeGcs().start(),
  };
  await Deno.writeFile(env.rec, new Uint8Array());
  await Deno.mkdir(env.workDir);
  await Deno.writeFile(env.polished, bytes(600 * KIB));
  await Deno.writeTextFile(
    `${dir}/${base}.polished.srt`,
    "1\n00:00:00,000 --> 00:00:02,000\nHi\n",
  );
  await Deno.writeFile(`${dir}/${base}.thumbnail.jpg`, bytes(20 * KIB, 7));
  await Deno.writeTextFile(`${env.workDir}/transcript.raw.json`, "[]\n");
  await Deno.writeTextFile(`${env.workDir}/edit.txt`, "Hi there.\n");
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
  setUploadChunkSize(256 * KIB);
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
    resetUploadChunkSize();
    await env.gcs.stop();
    await Deno.remove(env.dir, { recursive: true });
  }
}

type StageInput = Parameters<typeof stageModel.methods.stage.execute>[0];

function urlsFor(env: Env, slug = "demo"): UploadUrls {
  return env.gcs.sign(BUCKET, slug, V);
}

async function stage(
  env: Env,
  over: Partial<StageInput> = {},
  urls: unknown = urlsFor(env),
) {
  return await stageModel.methods.stage.execute({
    recordingPath: env.rec,
    uploadUrls: JSON.stringify(urls),
    fetchFrom: "",
    signer: "marketing-youtube-signer",
    slug: "",
    render: "video-render",
    describe: "video-describe",
    edit: "video-edit",
    tags: [],
    playlistId: "",
    ...over,
  }, env.swamp.context("video-stage", {}, env.dir));
}

function manifestOf(env: Env, slug = "demo") {
  const m = ManifestSchema.parse(
    JSON.parse(env.gcs.text(BUCKET, `${slug}/${V}/manifest.json`)!),
  );
  checkManifest(m);
  return m;
}

Deno.test("stage: every file goes up through its URL, video first and manifest.json last", async () => {
  await withEnv(async (env) => {
    await stage(env, { tags: ["swamp"], playlistId: "PL1" });
    const prefix = `demo/${V}/`;
    assertEquals(env.gcs.names(BUCKET), [
      `${prefix}captions.srt`,
      `${prefix}edit.txt`,
      `${prefix}manifest.json`,
      `${prefix}thumbnail.jpg`,
      `${prefix}transcript.json`,
      `${prefix}video.mp4`,
    ]);
    const starts = env.gcs.calls.filter((c) => c.op === "start")
      .map((c) => c.object.slice(`${BUCKET}/${prefix}`.length));
    assertEquals(starts, [
      "video.mp4",
      "captions.srt",
      "transcript.json",
      "thumbnail.jpg",
      "edit.txt",
      "manifest.json",
    ]);
    assertEquals(
      env.gcs.text(BUCKET, `${prefix}edit.txt`),
      "Hi there.\n",
    );
    const m = manifestOf(env);
    assertEquals(m.slug, "demo");
    assertEquals(m.version, V);
    assertEquals(m.title, "A demo");
    assertEquals(m.tags, ["swamp"]);
    assertEquals(m.playlistId, "PL1");
    assertEquals(m.chapters, [
      { at: 0, title: "Intro" },
      { at: 20, title: "Middle" },
      { at: 40, title: "End" },
    ]);
    assertEquals(m.files.map((f) => f.role), [
      "video",
      "captions",
      "transcript",
      "thumbnail",
      "edit",
    ]);
    const video = m.files.find((f) => f.role === "video")!;
    assertEquals(video.bytes, 600 * KIB);
    assertEquals(video.sha256, sha256Hex(await Deno.readFile(env.polished)));
    const rec = StagedSchema.parse(env.swamp.latest("video-stage", "demo"));
    assertEquals(rec.version, V);
    assertEquals(rec.bucket, BUCKET);
    assertEquals(rec.uri, `gs://${BUCKET}/${prefix}`);
    assertEquals(
      rec.manifestSha256,
      sha256Hex(env.gcs.get(BUCKET, `${prefix}manifest.json`)!),
    );
  });
});

Deno.test("stage: the URLs never reach logs or the record", async () => {
  await withEnv(async (env) => {
    const urls = urlsFor(env);
    await stage(env, {}, urls);
    const secrets = urls.files.map((f) =>
      new URL(f.url).searchParams.get("X-Goog-Signature")!
    );
    const seen = JSON.stringify(env.swamp.logs) +
      JSON.stringify(env.swamp.latest("video-stage", "demo"));
    for (const s of secrets) assert(!seen.includes(s));
    assert(!seen.includes(env.gcs.base));
  });
});

Deno.test("stage: optional files that aren't there are left out of the upload and the manifest", async () => {
  await withEnv(async (env) => {
    await Deno.remove(`${env.workDir}/transcript.raw.json`);
    await Deno.remove(`${env.workDir}/edit.txt`);
    await Deno.remove(`${env.dir}/demo.thumbnail.jpg`);
    await stage(env);
    assertEquals(manifestOf(env).files.map((f) => f.role), [
      "video",
      "captions",
    ]);
    assertEquals(env.gcs.names(BUCKET).length, 3);
    const warns = env.swamp.logs.filter((l) => l.level === "warn")
      .map((l) => l.msg).join("\n");
    assert(warns.includes("no transcript"));
    assert(warns.includes("no edit.txt"));
    assert(warns.includes("no thumbnail"));
  });
});

Deno.test("stage: edit.txt comes from the edit list's file when there is one", async () => {
  await withEnv(async (env) => {
    const elsewhere = `${env.dir}/my-edit.txt`;
    await Deno.writeTextFile(elsewhere, "Hand edited.\n");
    await env.swamp.context("video-edit").writeResource("editList", "demo", {
      recording: env.rec,
      take: "demo",
      editFile: elsewhere,
    });
    await stage(env);
    assertEquals(
      env.gcs.text(BUCKET, `demo/${V}/edit.txt`),
      "Hand edited.\n",
    );
  });
});

Deno.test("stage: takes swamp data get --json output; the slug comes from the URLs and is checked", async () => {
  await withEnv(
    async (env) => {
      await stage(env, {}, {
        name: "uploadUrls-my-demo",
        content: urlsFor(env, "my-demo"),
      });
      const rec = StagedSchema.parse(
        env.swamp.latest("video-stage", "my-demo"),
      );
      assertEquals(rec.slug, "my-demo");
      assertEquals(rec.take, "my_demo");
      assertEquals(manifestOf(env, "my-demo").chapters, []);
      await assertRejects(
        () => stage(env, { slug: "other" }, urlsFor(env, "my-demo")),
        Error,
        "the upload URLs are for my-demo, not other",
      );
    },
    "my_demo",
    false,
  );
});

Deno.test("stage: bad URLs, missing describe data, a missing video or a too-long title fail before any upload", async () => {
  await withEnv(async (env) => {
    const expired = env.gcs.sign(BUCKET, "demo", V, 0);
    await assertRejects(
      () => stage(env, {}, expired),
      Error,
      "ask ops for new ones",
    );
    await assertRejects(
      () => stage(env, {}, { slug: "demo" }),
      Error,
      "isn't an upload URL set",
    );
    await assertRejects(
      () => stage(env, { describe: "nobody" }),
      Error,
      "video-describe",
    );
    const big = `${env.dir}/demo.thumbnail.jpg`;
    await Deno.writeFile(big, bytes(2 * 1024 * KIB + 1));
    await assertRejects(() => stage(env), Error, "2 MB thumbnail limit");
    await Deno.remove(big);
    const polished = await Deno.readFile(env.polished);
    await Deno.remove(env.polished);
    await assertRejects(() => stage(env), Error, "render the take again");
    await Deno.writeFile(env.polished, polished);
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

Deno.test("stage: a version someone else already staged stops at the video and says to ask again", async () => {
  await withEnv(async (env) => {
    env.gcs.put(BUCKET, `demo/${V}/video.mp4`, "theirs");
    await assertRejects(
      () => stage(env),
      Error,
      `gs://${BUCKET}/demo/${V}/video.mp4 already exists: version ${V} was taken, by someone else's stage or by an earlier run of this one that stopped part-way. URLs can only create, so ask ops for new upload URLs`,
    );
    assertEquals(env.gcs.text(BUCKET, `demo/${V}/video.mp4`), "theirs");
    assertEquals(env.gcs.names(BUCKET), [`demo/${V}/video.mp4`]);
    assertEquals(env.swamp.latest("video-stage", "demo"), undefined);
  });
});

Deno.test("stage: the upgrade drops the old Google credentials from a definition", () => {
  const up = stageModel.upgrades.at(-1)!;
  assertEquals(
    up.upgradeAttributes({
      gcsCredentialsJson: "x",
      gcsEndpoint: "y",
      other: 1,
    }),
    { other: 1 },
  );
});

const OPS = "https://ops.example.test";

async function stageFetching(
  env: Env,
  over: Partial<StageInput> = {},
) {
  return await stageModel.methods.stage.execute({
    recordingPath: env.rec,
    uploadUrls: "",
    fetchFrom: OPS,
    signer: "marketing-youtube-signer",
    slug: "demo",
    render: "video-render",
    describe: "video-describe",
    edit: "video-edit",
    tags: [],
    playlistId: "",
    ...over,
  }, env.swamp.context("video-stage", { swamp: "swamp" }, env.dir));
}

Deno.test("stage fetchFrom: reads the URL set from ops through swamp, and keeps it out of logs and the record", async () => {
  await withEnv(async (env) => {
    const urls = urlsFor(env);
    const calls = fakeExec({
      swamp: () => ({
        stdout: text(
          JSON.stringify({ name: "uploadUrls.demo", content: urls }, null, 2),
        ),
        stderr: "     Remote   https://ops.example.test\n",
      }),
    });
    try {
      await stageFetching(env);
    } finally {
      resetCommandExecutor();
    }
    assertEquals(calls.length, 1);
    assertEquals(calls[0].args, [
      "data",
      "get",
      "marketing-youtube-signer",
      "uploadUrls.demo",
      "--server",
      OPS,
      "--json",
      "--no-color",
    ]);
    assertEquals(manifestOf(env).version, V);
    const secret = urls.files.map((f) => f.url);
    const logged = env.swamp.logs.map((l) => l.msg).join("\n");
    const record = JSON.stringify(env.swamp.latest("video-stage", "demo"));
    for (const u of secret) {
      assert(!logged.includes(u));
      assert(!record.includes(u));
    }
  });
});

Deno.test("stage fetchFrom: needs a slug, refuses both sources, and a failure carries no URL", async () => {
  await withEnv(async (env) => {
    await assertRejects(
      () => stageFetching(env, { slug: "" }),
      Error,
      "fetchFrom needs slug",
    );
    await assertRejects(
      () => stageFetching(env, { uploadUrls: JSON.stringify(urlsFor(env)) }),
      Error,
      "either uploadUrls or fetchFrom",
    );
    await assertRejects(
      () => stageFetching(env, { fetchFrom: "" }),
      Error,
      "either uploadUrls or fetchFrom",
    );
    const urls = urlsFor(env);
    fakeExec({
      swamp: () => ({
        exitCode: 1,
        stderr: `error: no data at ${urls.files[0].url}\n`,
      }),
    });
    try {
      const e = await assertRejects(() => stageFetching(env), Error);
      assert(!e.message.includes(urls.files[0].url));
      assert(e.message.includes("<url>"), e.message);
      assert(e.message.includes("exit 1"));
      // output that isn't JSON is withheld, not quoted
      fakeExec({
        swamp: () => ({ stdout: text(`oops ${urls.files[0].url}`) }),
      });
      const e2 = await assertRejects(() => stageFetching(env), Error);
      assert(!e2.message.includes(urls.files[0].url));
      assert(e2.message.includes("output withheld"));
      // a record that isn't a URL set
      fakeExec({
        swamp: () => ({ stdout: text(JSON.stringify({ content: { a: 1 } })) }),
      });
      await assertRejects(
        () => stageFetching(env),
        Error,
        "isn't an upload URL set",
      );
    } finally {
      resetCommandExecutor();
    }
    assertEquals(env.gcs.names(BUCKET), []);
  });
});

Deno.test("stage: the signer name can't be a flag", () => {
  assert(
    !stageModel.methods.stage.arguments.safeParse({
      recordingPath: "x.mp4",
      fetchFrom: "https://ops.example.test",
      slug: "demo",
      signer: "--server=https://elsewhere.test",
    }).success,
  );
});

Deno.test("stage: an empty edit instance stages without edit.txt", async () => {
  await withEnv(async (env) => {
    await stage(env, { edit: "" });
    assert(!manifestOf(env).files.some((f) => f.role === "edit"));
    assert(!env.swamp.logs.some((l) => l.msg.includes("edit.txt")));
  });
});

Deno.test("stage: a video rendered elsewhere, adopted by render and describe, stages", async () => {
  await withEnv(async (env) => {
    const mp4 = `${env.dir}/Weekly Show.mp4`;
    await Deno.writeFile(mp4, bytes(300 * KIB, 3));
    await Deno.writeTextFile(
      `${env.dir}/weekly.txt`,
      "Weekly #1\n\nNews.\n\n0:00 Intro\n1:00 News\n2:00 Outro\n",
    );
    fakeExec({ ffprobe: () => ({ stdout: probeJson(200) }) });
    try {
      await renderModel.methods.adopt.execute(
        { recordingPath: mp4, srt: "", thumbnail: "" },
        env.swamp.context("video-render", {}, env.dir),
      );
    } finally {
      resetCommandExecutor();
    }
    await describeModel.methods.adopt.execute({
      recordingPath: mp4,
      youtubeTxt: "weekly.txt",
      title: "",
      description: "",
      chapters: [],
      render: "video-render",
    }, env.swamp.context("video-describe", {}, env.dir));
    await stage(env, { recordingPath: mp4, edit: "" }, urlsFor(env, "weekly"));
    const m = manifestOf(env, "weekly");
    assertEquals(m.title, "Weekly #1");
    assertEquals(m.chapters, [
      { at: 0, title: "Intro" },
      { at: 60, title: "News" },
      { at: 120, title: "Outro" },
    ]);
    assertEquals(m.files.map((f) => f.role), ["video"]);
    assertEquals(
      m.files[0].sha256,
      sha256Hex(await Deno.readFile(mp4)),
    );
  });
});
