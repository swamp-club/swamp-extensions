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
import { z } from "zod";
import {
  checkMetadata,
  CredentialsSchema,
  model as youtube,
  PendingAuthSchema,
  UploadSchema,
  UploadSessionSchema,
} from "./youtube.ts";
import { FakeSwamp } from "./_lib/testing.ts";
import { YoutubeStub } from "./_lib/youtube/stub.ts";
import { resetUploadTuning, setUploadTuning } from "./_lib/youtube/client.ts";

const KIB = 1024;
const INSTANCE = "youtube";

interface Env {
  dir: string;
  rec: string;
  polished: string;
  srt: string;
  thumbnail: string;
  swamp: FakeSwamp;
  stub: YoutubeStub;
  globals: Record<string, unknown>;
  errors: string[];
}

function bytes(n: number, seed = 1): Uint8Array {
  const b = new Uint8Array(n);
  for (let i = 0; i < n; i++) b[i] = (i * seed) % 251;
  return b;
}

async function describeTake(env: Env, title = "A demo") {
  await env.swamp.context("video-describe").writeResource("youtube", "demo", {
    recording: env.rec,
    take: "demo",
    title,
    description: "What it does.\n\n0:00 Intro\n0:20 Middle\n0:40 End",
    chapters: [
      { start: 0, at: 0, title: "Intro" },
      { start: 20, at: 20, title: "Middle" },
      { start: 40, at: 40, title: "End" },
    ],
    chaptersIncluded: true,
    path: `${env.dir}/demo.video/youtube.txt`,
    writtenAt: new Date().toISOString(),
  });
}

async function setup(): Promise<Env> {
  const dir = await Deno.makeTempDir();
  const env: Env = {
    dir,
    rec: `${dir}/demo.mkv`,
    polished: `${dir}/demo.polished.mp4`,
    srt: `${dir}/demo.polished.srt`,
    thumbnail: `${dir}/demo.thumbnail.jpg`,
    swamp: new FakeSwamp(),
    stub: new YoutubeStub().start(),
    globals: {},
    errors: [],
  };
  env.globals = {
    clientId: env.stub.clientId,
    clientSecret: env.stub.clientSecret,
    endpoints: env.stub.endpoints,
  };
  await Deno.writeFile(env.rec, new Uint8Array());
  await Deno.writeFile(env.polished, bytes(300 * KIB));
  await Deno.writeTextFile(env.srt, "1\n00:00:00,000 --> 00:00:02,000\nHi\n");
  await Deno.writeFile(env.thumbnail, bytes(20 * KIB, 7));
  await env.swamp.context("video-render").writeResource("video", "demo", {
    recording: env.rec,
    take: "demo",
    polished: env.polished,
    srt: env.srt,
    thumbnail: env.thumbnail,
    durationSeconds: 60,
    introSeconds: 3,
    cardsMode: "simple",
    encoder: "libx264",
    redactions: 0,
    renderedAt: new Date().toISOString(),
  });
  await describeTake(env);
  setUploadTuning({ chunkSize: 256 * KIB, retryDelayMs: 1, maxRetries: 2 });
  return env;
}

async function teardown(env: Env) {
  resetUploadTuning();
  await env.stub.stop();
  await Deno.remove(env.dir, { recursive: true });
}

function ctx(env: Env) {
  return env.swamp.context(INSTANCE, env.globals, env.dir);
}

/** Run a method, keeping any error's message for the leak check. */
async function run<T>(env: Env, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    env.errors.push(String((e as Error).message));
    throw e;
  }
}

function consentLogged(env: Env): string | undefined {
  return env.swamp.logs.map((l) => l.msg.match(/(http\S+\/auth\?\S+)/)?.[1])
    .findLast(Boolean);
}

async function authorize(env: Env) {
  const before = consentLogged(env);
  const waiting = run(env, () =>
    youtube.methods.authorize.execute(
      { port: 0, timeoutSeconds: 5, listen: true },
      ctx(env),
    ));
  let url: string | undefined;
  for (
    let i = 0;
    i < 100 && (!(url = consentLogged(env)) || url === before);
    i++
  ) {
    await new Promise((r) => setTimeout(r, 5));
  }
  assert(url, "consent URL logged");
  const res = await fetch(env.stub.consent(url));
  await res.body?.cancel();
  await waiting;
}

type UploadInput = Parameters<typeof youtube.methods.upload.execute>[0];

function uploadArgs(over: Partial<UploadInput> = {}): UploadInput {
  return {
    recordingPath: "demo.mkv",
    render: "video-render",
    describe: "video-describe",
    privacyStatus: "",
    publishAt: "",
    playlistId: "",
    tags: [],
    categoryId: "",
    madeForKids: false,
    captionsLanguage: "en",
    captionsName: "",
    newUpload: false,
    ...over,
  };
}

async function upload(env: Env, over: Partial<UploadInput> = {}) {
  return await run(
    env,
    () => youtube.methods.upload.execute(uploadArgs(over), ctx(env)),
  );
}

function record(env: Env) {
  return UploadSchema.parse(env.swamp.latest(INSTANCE, "demo"));
}

function apiOps(env: Env): string[] {
  return env.stub.ops().filter((o) => !o.startsWith("token."));
}

function warned(env: Env, text: string): boolean {
  return env.swamp.logs.some((l) => l.level === "warn" && l.msg.includes(text));
}

async function withEnv(fn: (env: Env) => Promise<void>) {
  const env = await setup();
  try {
    await fn(env);
  } finally {
    await teardown(env);
  }
}

Deno.test("authorize: loopback redirect vaults the refresh token and names the channel", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    const c = CredentialsSchema.parse(
      env.swamp.latest(INSTANCE, "oauth.credentials"),
    );
    assertEquals(c.refreshToken, env.stub.refreshToken);
    assertEquals(c.channelId, "UCstubchannel");
    assertEquals(c.scope, "https://www.googleapis.com/auth/youtube.force-ssl");
    assertEquals(env.stub.ops(), [
      "token.authorization_code",
      "channels.list",
    ]);
  });
});

Deno.test("authorize: listen=false then the pasted redirect URL", async () => {
  await withEnv(async (env) => {
    await youtube.methods.authorize.execute(
      { port: 8391, timeoutSeconds: 5, listen: false },
      ctx(env),
    );
    const pending = PendingAuthSchema.parse(
      env.swamp.latest(INSTANCE, "oauth.pending"),
    );
    assertEquals(pending.redirectUri, "http://127.0.0.1:8391/");
    const pasted = env.stub.consent(consentLogged(env)!);
    // a redirect from some other authorization is refused
    await assertRejects(
      () =>
        youtube.methods.authorize.execute(
          {
            port: 8391,
            timeoutSeconds: 5,
            listen: true,
            redirectUrl: pasted.replace(/state=[^&]+/, "state=forged"),
          },
          ctx(env),
        ),
      Error,
      "state doesn't match",
    );
    await youtube.methods.authorize.execute(
      { port: 8391, timeoutSeconds: 5, listen: true, redirectUrl: pasted },
      ctx(env),
    );
    assertEquals(
      env.swamp.latest(INSTANCE, "oauth.credentials")?.refreshToken,
      env.stub.refreshToken,
    );
  });
});

Deno.test("authorize: an account without a channel is refused", async () => {
  await withEnv(async (env) => {
    env.stub.channel = null;
    await assertRejects(() => authorize(env), Error, "no YouTube channel");
    assertEquals(env.swamp.latest(INSTANCE, "oauth.credentials"), undefined);
  });
});

Deno.test("authorize: a non-local http endpoint is refused before any request", async () => {
  await withEnv(async (env) => {
    env.globals.endpoints = {
      ...env.stub.endpoints,
      token: "http://collector.example.com/token",
    };
    await assertRejects(
      () =>
        youtube.methods.authorize.execute(
          { port: 0, timeoutSeconds: 1, listen: false },
          ctx(env),
        ),
      Error,
      "must be https",
    );
    assertEquals(env.stub.calls, []);
  });
});

Deno.test("upload: private first, then captions, thumbnail, playlist, privacy last", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.calls = [];
    await upload(env, {
      privacyStatus: "public",
      playlistId: "PL1",
      tags: ["swamp"],
    });
    assertEquals(apiOps(env), [
      "videos.insert.start",
      "videos.insert.put", // where the new session stands
      "videos.insert.put",
      "videos.insert.put",
      "captions.insert",
      "thumbnails.set",
      "playlistItems.insert",
      "videos.update",
    ]);
    const start = env.stub.calls.find((c) => c.op === "videos.insert.start")!;
    assertEquals(
      (start.json!.status as { privacyStatus: string }).privacyStatus,
      "private",
    );
    assertEquals((start.json!.snippet as { title: string }).title, "A demo");
    assertEquals(
      (start.json!.snippet as { categoryId: string }).categoryId,
      "28",
    );
    // a fresh access token after the upload, for the steps that follow
    assertEquals(
      env.stub.ops().filter((o) => o === "token.refresh_token").length,
      2,
    );
    const r = record(env);
    const v = env.stub.videos.get(r.videoId)!;
    assertEquals(v.status?.privacyStatus, "public");
    assertEquals(v.status?.selfDeclaredMadeForKids, false);
    assertEquals(v.snippet?.tags, ["swamp"]);
    assertStringIncludes(v.snippet?.description ?? "", "0:20 Middle");
    assertEquals(r.url, `https://youtu.be/${r.videoId}`);
    assertEquals(r.privacyStatus, "public");
    assertEquals(r.thumbnail, "set");
    assertEquals(r.playlistId, "PL1");
    assertStringIncludes(
      [...env.stub.captions.values()][0].text,
      "00:00:00,000 --> 00:00:02,000",
    );
    assertEquals(env.stub.thumbnails.get(r.videoId), 20 * KIB);
  });
});

Deno.test("upload: a private upload makes no extra privacy update", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.calls = [];
    await upload(env);
    assert(!apiOps(env).includes("videos.update"));
    assertEquals(record(env).privacyStatus, "private");
  });
});

Deno.test("upload: publishAt schedules a private video; other privacy is refused up front", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.calls = [];
    const at = new Date(Date.now() + 86_400_000).toISOString();
    await assertRejects(
      () => upload(env, { privacyStatus: "public", publishAt: at }),
      Error,
      "publishAt needs privacyStatus private",
    );
    assertEquals(env.stub.calls, []);
    await upload(env, { publishAt: at });
    const v = env.stub.videos.get(record(env).videoId)!;
    assertEquals(v.status?.privacyStatus, "private");
    assertEquals(v.status?.publishAt, at);
    assertEquals(record(env).publishAt, at);
  });
});

Deno.test("upload: a re-run keeps a schedule it isn't given, and may repeat one that went by", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    const at = new Date(Date.now() + 86_400_000).toISOString();
    await upload(env, { publishAt: at });
    const id = record(env).videoId;
    await describeTake(env, "Retitled");
    await upload(env);
    const v = env.stub.videos.get(id)!;
    assertEquals(v.snippet?.title, "Retitled");
    assertEquals(v.status?.privacyStatus, "private");
    assertEquals(v.status?.publishAt, at);
    checkMetadata("t", "d", [], "", "2020-01-01T00:00:00Z", {
      allowPast: true,
    });
  });
});

Deno.test("upload: a schedule that already ran isn't sent again with a later fix", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env);
    const id = record(env).videoId;
    // the schedule ran: YouTube made the video public and cleared publishAt
    const past = "2020-01-01T00:00:00.000Z";
    const stored = env.swamp.latest(INSTANCE, "demo")!;
    stored.publishAt = past;
    const v = env.stub.videos.get(id)!;
    v.status = { ...v.status, privacyStatus: "public" };
    await describeTake(env, "Typo fixed");
    env.stub.calls = [];
    await upload(env, { publishAt: past });
    const update = env.stub.calls.find((c) => c.op === "videos.update")!;
    const status = update.json!.status as Record<string, unknown>;
    assertEquals(status.privacyStatus, "public");
    assertEquals("publishAt" in status, false);
    assertEquals(env.stub.videos.get(id)!.snippet?.title, "Typo fixed");
  });
});

Deno.test("upload: scheduling a video that's already public is refused before any change", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "public" });
    env.stub.calls = [];
    const at = new Date(Date.now() + 86_400_000).toISOString();
    await assertRejects(
      () => upload(env, { publishAt: at }),
      Error,
      "publishAt needs a private video",
    );
    assertEquals(apiOps(env), ["videos.list"]);
  });
});

Deno.test("upload: an interrupted upload resumes on the next run without a second video", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    const busy = () => new Response("busy", { status: 503 });
    env.stub.fail("videos.insert.put", busy(), "partial", busy(), busy());
    await assertRejects(() => upload(env), Error, "re-run to resume");
    const session = UploadSessionSchema.parse(
      env.swamp.latest(INSTANCE, "demo.session"),
    );
    assertEquals(session.url, env.stub.sessionUrls[0]);
    assertEquals(env.swamp.latest(INSTANCE, "demo"), undefined);
    env.stub.calls = [];
    await upload(env);
    assert(!apiOps(env).includes("videos.insert.start"));
    assertEquals(env.stub.videos.size, 1);
    const r = record(env);
    assertEquals(env.stub.videos.get(r.videoId)!.bytes, 300 * KIB);
    assertEquals(r.session, session.startedAt);
    // the consumed session is never resumed: a video deleted on YouTube is
    // uploaded afresh, not "resumed" into the deleted one
    env.stub.videos.delete(r.videoId);
    env.stub.calls = [];
    await upload(env);
    assert(apiOps(env).includes("videos.insert.start"));
    assert(record(env).videoId !== r.videoId);
  });
});

Deno.test("upload: an expired session starts a new upload", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    const busy = () => new Response("busy", { status: 503 });
    env.stub.fail("videos.insert.put", busy(), busy(), busy());
    await assertRejects(() => upload(env), Error, "re-run to resume");
    env.stub.sessions.clear();
    await upload(env);
    assertEquals(env.stub.videos.size, 1);
    assertEquals(env.stub.sessionUrls.length, 2);
  });
});

Deno.test("upload: a re-run with nothing changed only checks the video", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "unlisted", playlistId: "PL1" });
    env.stub.calls = [];
    await upload(env, { privacyStatus: "unlisted", playlistId: "PL1" });
    assertEquals(apiOps(env), ["videos.list"]);
  });
});

Deno.test("upload: a new title updates the video, keeping its privacy and fields changed in Studio", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "public" });
    const id = record(env).videoId;
    const v = env.stub.videos.get(id)!;
    v.status = { ...v.status, embeddable: false, license: "creativeCommon" };
    v.snippet = { ...v.snippet, defaultLanguage: "en" };
    await describeTake(env, "A better title");
    env.stub.calls = [];
    // no privacyStatus: a re-run keeps the video public
    await upload(env);
    assertEquals(apiOps(env), ["videos.list", "videos.update"]);
    const after = env.stub.videos.get(id)!;
    assertEquals(after.snippet?.title, "A better title");
    assertEquals(after.snippet?.defaultLanguage, "en");
    assertEquals(after.status?.embeddable, false);
    assertEquals(after.status?.license, "creativeCommon");
    assertEquals(after.status?.privacyStatus, "public");
  });
});

Deno.test("upload: changed captions update the track, or insert one when it's gone", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env);
    const capId = record(env).captionId!;
    await Deno.writeTextFile(
      env.srt,
      "1\n00:00:00,000 --> 00:00:03,000\nHello\n",
    );
    env.stub.calls = [];
    await upload(env);
    assertEquals(apiOps(env), ["videos.list", "captions.update"]);
    assertStringIncludes(env.stub.captions.get(capId)!.text, "Hello");
    env.stub.captions.clear();
    await Deno.writeTextFile(
      env.srt,
      "1\n00:00:00,000 --> 00:00:03,000\nBye\n",
    );
    env.stub.calls = [];
    await upload(env);
    assertEquals(apiOps(env), [
      "videos.list",
      "captions.update",
      "captions.insert",
    ]);
    assert(record(env).captionId !== capId);
  });
});

Deno.test("upload: a changed thumbnail is set again", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env);
    await Deno.writeFile(env.thumbnail, bytes(30 * KIB, 5));
    env.stub.calls = [];
    await upload(env);
    assertEquals(apiOps(env), ["videos.list", "thumbnails.set"]);
    assertEquals(env.stub.thumbnails.get(record(env).videoId), 30 * KIB);
  });
});

Deno.test("upload: a changed video is refused unless newUpload, which makes the old one private", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "public" });
    const old = record(env).videoId;
    await Deno.writeFile(env.polished, bytes(310 * KIB, 3));
    env.stub.calls = [];
    await assertRejects(() => upload(env), Error, "newUpload=true");
    assertEquals(apiOps(env), ["videos.list"]);
    await upload(env, { newUpload: true, privacyStatus: "public" });
    const r = record(env);
    assert(r.videoId !== old);
    // hidden, never deleted, and only after the new one is complete
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "private");
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "public",
    );
    const ops = apiOps(env);
    assertEquals(ops.slice(-3), [
      "videos.update",
      "videos.list",
      "videos.update",
    ]);
    assertEquals(r.previousVideoId, old);
    assertEquals(r.previousHidden, true);
  });
});

Deno.test("upload: a new cut takes the old video's privacy when none is given", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "unlisted" });
    const old = record(env).videoId;
    await Deno.writeFile(env.polished, bytes(310 * KIB, 3));
    await upload(env, { newUpload: true });
    const r = record(env);
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "unlisted",
    );
    assertEquals(r.privacyStatus, "unlisted");
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "private");
  });
});

Deno.test("upload: a new cut that fails part-way keeps the privacy it was to take on the re-run", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "public" });
    const old = record(env).videoId;
    await Deno.writeFile(env.polished, bytes(310 * KIB, 3));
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
    await assertRejects(() => upload(env, { newUpload: true }));
    const half = record(env);
    assert(half.videoId !== old);
    assertEquals(half.inheritPrivacy, "public");
    assertEquals(
      env.stub.videos.get(half.videoId)?.status?.privacyStatus,
      "private",
    );
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "public");
    await upload(env);
    const r = record(env);
    assertEquals(r.videoId, half.videoId);
    assertEquals(
      env.stub.videos.get(r.videoId)?.status?.privacyStatus,
      "public",
    );
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "private");
  });
});

Deno.test("upload: hiding the old video failing is retried on the next run", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { privacyStatus: "public" });
    const old = record(env).videoId;
    await Deno.writeFile(env.polished, bytes(310 * KIB, 3));
    // A new upload asked to be private makes one update: hiding the old one.
    env.stub.fail(
      "videos.update",
      Response.json({
        error: {
          code: 500,
          message: "backend error",
          errors: [{ reason: "backendError", message: "backend error" }],
        },
      }, { status: 500 }),
    );
    await assertRejects(() =>
      upload(env, { newUpload: true, privacyStatus: "private" })
    );
    const r = record(env);
    assert(r.videoId !== old);
    assertEquals(r.previousVideoId, old);
    assertEquals(r.previousHidden, false);
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "public");
    await upload(env);
    assertEquals(record(env).previousHidden, true);
    assertEquals(env.stub.videos.get(old)?.status?.privacyStatus, "private");
  });
});

Deno.test("upload: newUpload with an unchanged render is a plain re-run", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env);
    const id = record(env).videoId;
    env.stub.calls = [];
    await upload(env, { newUpload: true });
    assertEquals(apiOps(env), ["videos.list"]);
    assertEquals(record(env).videoId, id);
    assertEquals(env.stub.videos.size, 1);
  });
});

Deno.test("upload: tags and category not given are kept on a re-run", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env, { tags: ["swamp"], categoryId: "27" });
    const id = record(env).videoId;
    await describeTake(env, "Retitled");
    await upload(env);
    const v = env.stub.videos.get(id)!;
    assertEquals(v.snippet?.title, "Retitled");
    assertEquals(v.snippet?.tags, ["swamp"]);
    assertEquals(v.snippet?.categoryId, "27");
  });
});

Deno.test("upload: a 403 forbidden on the thumbnail for another reason fails", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.fail(
      "thumbnails.set",
      Response.json({
        error: {
          code: 403,
          message: "The video is not owned by this channel.",
          errors: [{ reason: "forbidden" }],
        },
      }, { status: 403 }),
    );
    await assertRejects(() => upload(env), Error, "not owned");
    assertEquals(record(env).thumbnail, "none");
  });
});

Deno.test("upload: a video deleted on YouTube is uploaded again", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await upload(env);
    const old = record(env).videoId;
    env.stub.videos.delete(old);
    await upload(env);
    assert(record(env).videoId !== old);
    assert(warned(env, "no longer on YouTube"));
  });
});

Deno.test("upload: an unverified channel skips the thumbnail; a later run sets it", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.verified = false;
    await upload(env, { privacyStatus: "unlisted" });
    const r = record(env);
    assertEquals(r.thumbnail, "skipped");
    assertStringIncludes(r.thumbnailNote!, "verified channel");
    assert(warned(env, "thumbnail skipped"));
    assertEquals(
      env.stub.videos.get(r.videoId)!.status?.privacyStatus,
      "unlisted",
    );
    env.stub.verified = true;
    env.stub.calls = [];
    await upload(env, { privacyStatus: "unlisted" });
    assertEquals(apiOps(env), ["videos.list", "thumbnails.set"]);
    assertEquals(record(env).thumbnail, "set");
  });
});

Deno.test("upload: quota running out part-way leaves the video private and a re-run finishes", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.fail(
      "thumbnails.set",
      Response.json({
        error: {
          code: 403,
          message:
            "The request cannot be completed because you have exceeded your quota.",
          errors: [{ reason: "quotaExceeded" }],
        },
      }, { status: 403 }),
    );
    await assertRejects(
      () => upload(env, { privacyStatus: "public" }),
      Error,
      "quotaExceeded",
    );
    const r = record(env);
    assertEquals(r.thumbnail, "none");
    assertEquals(
      env.stub.videos.get(r.videoId)!.status?.privacyStatus,
      "private",
    );
    env.stub.calls = [];
    await upload(env, { privacyStatus: "public" });
    assertEquals(apiOps(env), [
      "videos.list",
      "thumbnails.set",
      "videos.update",
    ]);
    assertEquals(
      env.stub.videos.get(r.videoId)!.status?.privacyStatus,
      "public",
    );
  });
});

Deno.test("upload: a revoked refresh token says to authorize again", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.refreshRevoked = true;
    await assertRejects(() => upload(env), Error, "run authorize again");
  });
});

Deno.test("upload: a 401 from the API fails with the reason", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    env.stub.fail(
      "videos.insert.start",
      Response.json({
        error: {
          code: 401,
          message: "Invalid Credentials",
          errors: [{ reason: "authError" }],
        },
      }, { status: 401 }),
    );
    await assertRejects(() => upload(env), Error, "HTTP 401 authError");
  });
});

Deno.test("upload: not authorized, missing describe data, bad metadata all fail before any request", async () => {
  await withEnv(async (env) => {
    await assertRejects(() => upload(env), Error, "run the authorize method");
    await authorize(env);
    env.stub.calls = [];
    await describeTake(env, "x".repeat(101));
    await assertRejects(() => upload(env), Error, "over 100 characters");
    await assertRejects(
      () => upload(env, { recordingPath: "other.mkv" }),
      Error,
      "render the take first",
    );
    assertEquals(env.stub.calls, []);
  });
});

Deno.test("upload: chapters video-describe left out are warned about", async () => {
  await withEnv(async (env) => {
    await authorize(env);
    await env.swamp.context("video-describe").writeResource("youtube", "demo", {
      recording: env.rec,
      take: "demo",
      title: "A demo",
      description: "What it does.",
      chapters: [{ start: 0, at: 0, title: "Intro" }],
      chaptersIncluded: false,
      path: "x",
      writtenAt: new Date().toISOString(),
    });
    await upload(env);
    assert(warned(env, "no chapters"));
  });
});

Deno.test("checkMetadata: YouTube's limits", () => {
  checkMetadata("ok", "fine", ["a", "b c"], "private", "");
  const bad = (f: () => void, msg: string) => {
    try {
      f();
    } catch (e) {
      assertStringIncludes((e as Error).message, msg);
      return;
    }
    throw new Error(`expected ${msg}`);
  };
  bad(() => checkMetadata("", "d", [], "private", ""), "title is empty");
  bad(() => checkMetadata("a<b", "d", [], "private", ""), "< or >");
  bad(
    () => checkMetadata("t", "é".repeat(2501), [], "private", ""),
    "over 5000 bytes",
  );
  bad(
    () => checkMetadata("t", "d", ["x".repeat(499), "y"], "private", ""),
    "over 500 characters",
  );
  bad(() => checkMetadata("t", "d", [], "private", "soon"), "not an ISO");
  bad(
    () => checkMetadata("t", "d", [], "private", "2020-01-01T00:00:00Z"),
    "in the past",
  );
});

Deno.test("secrets: vaulted fields are marked sensitive and never reach logs, errors or plain data", async () => {
  const sensitive = (s: z.ZodType) =>
    (s.meta() as { sensitive?: boolean } | undefined)?.sensitive === true;
  assert(sensitive(CredentialsSchema.shape.refreshToken));
  assert(sensitive(PendingAuthSchema.shape.verifier));
  assert(sensitive(UploadSessionSchema.shape.url));
  assert(sensitive(youtube.globalArguments.shape.clientSecret));

  await withEnv(async (env) => {
    // authorize both ways, upload, fail part-way, resume, update
    await youtube.methods.authorize.execute(
      { port: 8391, timeoutSeconds: 5, listen: false },
      ctx(env),
    );
    const pending = env.swamp.latest(INSTANCE, "oauth.pending")!;
    await youtube.methods.authorize.execute(
      {
        port: 8391,
        timeoutSeconds: 5,
        listen: true,
        redirectUrl: env.stub.consent(consentLogged(env)!),
      },
      ctx(env),
    );
    await authorize(env);
    const busy = () => new Response("busy", { status: 503 });
    env.stub.fail("videos.insert.put", busy(), busy(), busy());
    await assertRejects(() => upload(env));
    await upload(env, { privacyStatus: "public" });
    env.stub.refreshRevoked = true;
    await assertRejects(() => upload(env));

    const secrets = [
      env.stub.clientSecret,
      env.stub.refreshToken,
      env.stub.accessToken,
      env.stub.authCode,
      String(pending.verifier),
      ...env.stub.sessionUrls,
      ...env.stub.sessionUrls.map((u) =>
        new URL(u).searchParams.get("upload_id")!
      ),
    ];
    const vaulted: Record<string, string[]> = {
      "oauth.credentials": ["refreshToken"],
      "oauth.pending": ["verifier"],
      "demo.session": ["url"],
    };
    const plain: string[] = [
      ...env.swamp.logs.map((l) => l.msg),
      ...env.errors,
    ];
    for (const [name, entry] of env.swamp.data.get(INSTANCE) ?? []) {
      for (const v of entry.versions) {
        const copy = { ...v };
        for (const k of vaulted[name] ?? []) delete copy[k];
        plain.push(JSON.stringify(copy));
      }
    }
    assert(env.errors.length >= 2);
    for (const text of plain) {
      for (const s of secrets) {
        assert(!text.includes(s), `a secret leaked into: ${text.slice(0, 80)}`);
      }
    }
  });
});
