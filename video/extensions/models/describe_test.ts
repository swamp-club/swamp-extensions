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
import { model as render } from "./render.ts";
import {
  chapterLines,
  fitChapters,
  model as describe,
  parseYoutubeTxt,
} from "./describe.ts";
import { FakeSwamp } from "./_lib/testing.ts";
import { model as media } from "./media.ts";
import { model as presenter } from "./presenter.ts";
import { joinedTake, takeOf } from "./_lib/media.ts";
import {
  built,
  type Env,
  renderArgs,
  secondTake,
  setup,
  teardown,
} from "./_lib/scenario.ts";

Deno.test("describe: chapters mapped through the edit list, presenter links, no defaults", async () => {
  const env = await setup();
  try {
    await built(env);
    await render.methods.render.execute(
      renderArgs(env),
      env.swamp.context("render", {}),
    );
    await presenter.methods.show.execute(
      {},
      env.swamp.context("presenter", {
        name: "Pat Example",
        email: "pat@example.com",
        campaignUrl: "https://example.com/pat",
        cta: "Book a call",
      }),
    );
    await describe.methods.describe.execute(
      {
        recordingPath: env.rec,
        edit: "edit",
        render: "render",
        presenter: "presenter",
        title: "A demo",
        summary: "What it does.",
        chapters: [{ start: 0, title: "Hello" }, {
          start: "0:33",
          title: "It works",
        }],
        tags: ["swamp"],
      },
      env.swamp.context("describe", {}),
    );
    const y = env.swamp.latest("describe", "take")!;
    // only two chapters: YouTube needs three, so none are listed
    assertEquals(y.chaptersIncluded, false);
    assertStringIncludes(
      y.description as string,
      "Book a call: https://example.com/pat",
    );
    assertStringIncludes(y.description as string, "Email: pat@example.com");
    assert(!(y.description as string).includes("swamp-club.com"));
    const file = await Deno.readTextFile(y.path as string);
    assert(file.startsWith("A demo\n\nWhat it does."));
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a cold open's hook is not shifted by the intro; the rest is", async () => {
  const env = await setup();
  try {
    await built(env);
    const describeWith = async (hookSeconds?: number) => {
      // A long render, so chapters are far enough apart to be kept.
      const ctx = env.swamp.context("render", {});
      await ctx.writeResource("video", "take", {
        recording: env.rec,
        take: "take",
        polished: `${env.dir}/take.polished.mp4`,
        srt: `${env.dir}/take.polished.srt`,
        thumbnail: `${env.dir}/take.thumbnail.jpg`,
        durationSeconds: 100,
        introSeconds: 20,
        hookSeconds,
        cardsMode: "simple",
        encoder: "libx264",
        redactions: 0,
        renderedAt: new Date().toISOString(),
      });
      await describe.methods.describe.execute(
        {
          recordingPath: env.rec,
          edit: "edit",
          render: "render",
          title: "A demo",
          summary: "What it does.",
          chapters: [{ start: 0, title: "Hello" }, {
            start: "0:33",
            title: "It works",
          }],
          tags: [],
        },
        env.swamp.context("describe", {}),
      );
      return (env.swamp.latest("describe", "take")!.chapters as {
        at: number;
        title: string;
      }[]).map((c) => c.at);
    };
    // 0:33 is 6.16s into the edited take: after the intro without a cold
    // open, still inside a 6.5s hook with one.
    assertEquals(await describeWith(), [0, 26.16]);
    assertEquals(await describeWith(6.5), [0]);
    assertEquals(await describeWith(5), [0, 26.16]);
  } finally {
    await teardown(env);
  }
});

type Chapter = { start: number | string; title: string; take?: string };

/** Describe a video and return its chapters as [at, take] pairs. */
async function describeChapters(
  env: Env,
  recordingPath: string,
  chapters: Chapter[],
  render: string | undefined = "render",
): Promise<[number, string | undefined][]> {
  await describe.methods.describe.execute(
    {
      recordingPath,
      edit: "edit",
      render,
      title: "A demo",
      summary: "What it does.",
      chapters,
      tags: [],
    },
    env.swamp.context("describe", {}),
  );
  // A single take's own name; otherwise the joined name render wrote under.
  const take = recordingPath.endsWith(".mkv")
    ? takeOf(recordingPath)
    : joinedTake(recordingPath);
  const y = env.swamp.latest("describe", take.name)!;
  return (y.chapters as { at: number; take?: string }[]).map((
    c,
  ) => [c.at, c.take]);
}

/**
 * A joined video's render record: two takes, each 40s, after a 20s intro.
 * Written directly so chapters can sit far enough apart to be kept.
 */
async function joinedRecord(
  env: Env,
  other: Env,
  extra: Record<string, unknown> = {},
  name = "take-joined",
  recording = `${env.dir}/take.joined.mp4`,
) {
  await env.swamp.context("render", {}).writeResource("video", name, {
    recording,
    take: name,
    polished: recording.replace(/\.mp4$/, ".polished.mp4"),
    srt: recording.replace(/\.mp4$/, ".polished.srt"),
    thumbnail: recording.replace(/\.mp4$/, ".thumbnail.jpg"),
    durationSeconds: 100,
    introSeconds: 20,
    takes: [
      { recording: env.rec, take: "take", startSeconds: 20, seconds: 40 },
      { recording: other.rec, take: "second", startSeconds: 60, seconds: 40 },
    ],
    cardsMode: "simple",
    encoder: "libx264",
    redactions: 0,
    renderedAt: new Date().toISOString(),
    ...extra,
  });
}

Deno.test("describe: a joined video maps each chapter through its own take, named by take or path", async () => {
  const env = await setup();
  try {
    await built(env);
    const other = await secondTake(env);
    await joinedRecord(env, other);
    // Raw 0:33 is 6.16s into either edited take. The first take follows the
    // 20s intro; the second starts at 60s. Chapters land in output order,
    // whatever order they are given in, and one with no take is the first's.
    assertEquals(
      await describeChapters(env, `${env.dir}/take.joined`, [
        { start: 33, title: "Second", take: other.rec },
        { start: 0, title: "Hello" },
        { start: "0:33", title: "It works", take: "take" },
      ]),
      [[0, "take"], [26.16, "take"], [66.16, "second"]],
    );
    const y = env.swamp.latest("describe", "take-joined")!;
    assertEquals(y.chaptersIncluded, true);
    assertEquals(y.path, `${env.dir}/take.joined.video/youtube.txt`);
    assertStringIncludes(y.description as string, "1:06 Second");
    // By take name; a chapter under 10s after the one before is dropped.
    assertEquals(
      await describeChapters(env, `${env.dir}/take.joined.mp4`, [
        { start: 0, title: "Hello" },
        { start: 33, title: "It works" },
        { start: 0, title: "Second", take: "second" },
        { start: 33, title: "Too soon", take: "second" },
      ]),
      [[0, "take"], [26.16, "take"], [60, "second"]],
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a joined output path with dots reaches its own record, not a take's", async () => {
  const env = await setup();
  try {
    await built(env);
    const other = await secondTake(env);
    await joinedRecord(
      env,
      other,
      {},
      "v1-2-final",
      `${env.dir}/v1.2.final.mp4`,
    );
    assertEquals(
      await describeChapters(env, `${env.dir}/v1.2.final`, [
        { start: 0, title: "Hello" },
        { start: 33, title: "It works" },
        { start: 33, title: "Second", take: "second" },
      ]),
      [[0, "take"], [26.16, "take"], [66.16, "second"]],
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a cold open on a joined video's first take shifts only what follows its hook", async () => {
  const env = await setup();
  try {
    await built(env);
    const other = await secondTake(env);
    const chapters = [
      { start: 0, title: "Hello" },
      { start: 33, title: "It works" },
      { start: 33, title: "Second", take: "second" },
    ];
    // render starts the first take at 0 under a cold open.
    const takes = [
      { recording: env.rec, take: "take", startSeconds: 0, seconds: 40 },
      { recording: other.rec, take: "second", startSeconds: 60, seconds: 40 },
    ];
    await joinedRecord(env, other, { hookSeconds: 6.5, takes });
    assertEquals(
      await describeChapters(env, `${env.dir}/take.joined`, chapters),
      [[0, "take"], [66.16, "second"]],
    );
    await joinedRecord(env, other, { hookSeconds: 5, takes });
    assertEquals(
      await describeChapters(env, `${env.dir}/take.joined`, chapters),
      [[0, "take"], [26.16, "take"], [66.16, "second"]],
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: chapters follow a real join's takes, at a hard cut and across a crossfade", async () => {
  const env = await setup();
  try {
    await built(env);
    const other = await secondTake(env);
    const join = async (extra: Record<string, unknown>) => {
      await render.methods.render.execute(
        renderArgs(env, {
          recordingPath: "",
          takes: [env.rec, other.rec],
          cards: { mode: "none" as const },
          pixelate: false,
          ...extra,
        }),
        env.swamp.context("render", {}),
      );
      const v = env.swamp.latest("render", "take-joined")!;
      // The takes are short: stretch the duration so a chapter near the end
      // of the second take is kept, leaving render's takes as they are.
      await env.swamp.context("render", {}).writeResource(
        "video",
        v.take as string,
        {
          ...v,
          durationSeconds: 100,
        },
      );
      const takes = v.takes as { startSeconds: number }[];
      const chapters = await describeChapters(env, `${env.dir}/take.joined`, [
        { start: 0, title: "Hello" },
        { start: 33, title: "Second", take: "second" },
      ]);
      return { start: takes[1].startSeconds, chapters };
    };
    const cut = await join({});
    assertEquals(cut.chapters, [
      [0, "take"],
      [Math.round((cut.start + 6.1625) * 100) / 100, "second"],
    ]);
    await media.methods.show.execute(
      {},
      env.swamp.context("media", { takeTransition: "fade" }),
    );
    const fade = await join({ media: "media" });
    assertEquals(Math.round((cut.start - fade.start) * 100) / 100, 0.7);
    assertEquals(fade.chapters, [
      [0, "take"],
      [Math.round((fade.start + 6.1625) * 100) / 100, "second"],
    ]);
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a joined video needs its render record with takes, and known takes", async () => {
  const env = await setup();
  try {
    await built(env);
    const other = await secondTake(env);
    const chapters = [{ start: 0, title: "Hello" }];
    // No render instance: "take.joined" must not quietly mean take "take".
    await assertRejects(
      () =>
        describeChapters(env, `${env.dir}/take.joined`, chapters, undefined),
      Error,
      "no joined video take-joined with takes",
    );
    // A join rendered before takes were recorded.
    await joinedRecord(env, other, { takes: undefined });
    await assertRejects(
      () => describeChapters(env, `${env.dir}/take.joined`, chapters),
      Error,
      "render the takes with video-recut",
    );
    await joinedRecord(env, other);
    await assertRejects(
      () =>
        describeChapters(env, `${env.dir}/take.joined`, [
          { start: 0, title: "Hello", take: "nope" },
        ]),
      Error,
      "chapter take nope is not in this video: its takes are take, second",
    );
    // Past the take's last kept moment (36.87s raw), a chapter would land on
    // the next take: it most likely names the wrong one.
    await assertRejects(
      () =>
        describeChapters(env, `${env.dir}/take.joined`, [
          { start: 0, title: "Hello" },
          { start: 50, title: "Too late" },
        ]),
      Error,
      'chapter "Too late" starts at 0:50, after take take ends (0:36)',
    );
    // One take: naming it is fine, naming another is an error.
    assertEquals(
      await describeChapters(env, env.rec, [
        { start: 0, title: "Hello", take: "take" },
      ], undefined),
      [[0, undefined]],
    );
    await assertRejects(
      () =>
        describeChapters(env, env.rec, [
          { start: 0, title: "Hello", take: "second" },
        ], undefined),
      Error,
      "only a joined video has several takes",
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a single .mp4 recording is still described as itself", async () => {
  const env = await setup();
  try {
    const clip = { ...env, rec: `${env.dir}/clip.mp4` };
    await Deno.writeTextFile(clip.rec, "not really a video");
    await built(clip);
    // Its joined name is its own name, and its own render lists no takes.
    await env.swamp.context("render", {}).writeResource("video", "clip", {
      recording: clip.rec,
      take: "clip",
      polished: `${env.dir}/clip.polished.mp4`,
      srt: `${env.dir}/clip.polished.srt`,
      thumbnail: `${env.dir}/clip.thumbnail.jpg`,
      durationSeconds: 100,
      introSeconds: 20,
      cardsMode: "simple",
      encoder: "libx264",
      redactions: 0,
      renderedAt: new Date().toISOString(),
    });
    await describe.methods.describe.execute(
      {
        recordingPath: clip.rec,
        edit: "edit",
        render: "render",
        title: "A demo",
        summary: "What it does.",
        chapters: [{ start: 0, title: "Hello" }, { start: 33, title: "Works" }],
        tags: [],
      },
      env.swamp.context("describe", {}),
    );
    const y = env.swamp.latest("describe", "clip")!;
    assertEquals(
      (y.chapters as { at: number; take?: string }[]).map((
        c,
      ) => [c.at, c.take]),
      [[0, undefined], [26.16, undefined]],
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("describe: a single take with an uppercase .MP4 is described as itself", async () => {
  const env = await setup();
  try {
    const clip = { ...env, rec: `${env.dir}/Clip.MP4` };
    await Deno.writeTextFile(clip.rec, "not really a video");
    await built(clip);
    // Its joined name is clip too, with a lowercase recording: not a clash.
    await env.swamp.context("render", {}).writeResource("video", "clip", {
      recording: clip.rec,
      take: "clip",
      polished: `${env.dir}/Clip.polished.mp4`,
      srt: `${env.dir}/Clip.polished.srt`,
      thumbnail: `${env.dir}/Clip.thumbnail.jpg`,
      durationSeconds: 100,
      introSeconds: 20,
      cardsMode: "simple",
      encoder: "libx264",
      redactions: 0,
      renderedAt: new Date().toISOString(),
    });
    await describe.methods.describe.execute(
      {
        recordingPath: clip.rec,
        edit: "edit",
        render: "render",
        title: "A demo",
        summary: "What it does.",
        chapters: [{ start: 0, title: "Hello" }, { start: 33, title: "Works" }],
        tags: [],
      },
      env.swamp.context("describe", {}),
    );
    const y = env.swamp.latest("describe", "clip")!;
    assertEquals(
      (y.chapters as { at: number }[]).map((c) => c.at),
      [0, 26.16],
    );
  } finally {
    await teardown(env);
  }
});

Deno.test("fitChapters: orders chapters by where they land, not by raw start", () => {
  const at = new Map([[50, 5], [10, 30], [40, 70]]);
  const { chapters, included } = fitChapters(
    [
      { start: 50, title: "first" },
      { start: 10, title: "later take" },
      { start: 40, title: "last" },
    ],
    (c) => at.get(c.start)!,
    100,
  );
  assertEquals(chapters.map((c) => [c.title, c.at]), [
    ["first", 0],
    ["later take", 30],
    ["last", 70],
  ]);
  assert(included);
});

const ADOPT_TXT = `Swamp Weekly #12

This week: workflows, vaults and a new video extension.

0:00 Intro
1:05 Workflows
4:30 Vaults
9:10 Wrap-up

#swamp`;

async function adoptEnv(): Promise<{ dir: string; swamp: FakeSwamp }> {
  const dir = await Deno.makeTempDir();
  await Deno.writeFile(`${dir}/weekly.mp4`, new Uint8Array(8));
  await Deno.writeTextFile(`${dir}/youtube.txt`, ADOPT_TXT + "\n");
  return { dir, swamp: new FakeSwamp() };
}

function adoptArgs(over: Record<string, unknown> = {}) {
  return {
    recordingPath: "weekly.mp4",
    youtubeTxt: "",
    title: "",
    description: "",
    chapters: [],
    ...over,
  } as Parameters<typeof describe.methods.adopt.execute>[0];
}

Deno.test("describe adopt: a youtube.txt is recorded as is, chapters from its lines", async () => {
  const { dir, swamp } = await adoptEnv();
  try {
    await describe.methods.adopt.execute(
      adoptArgs({ youtubeTxt: "youtube.txt" }),
      swamp.context("video-describe", {}, dir),
    );
    const y = swamp.latest("video-describe", "weekly")!;
    assert(
      swamp.logs.some((l) =>
        l.level === "warn" && l.msg.includes("no video length for weekly")
      ),
    );
    assertEquals(y.title, "Swamp Weekly #12");
    assertEquals(y.description, ADOPT_TXT.split("\n").slice(2).join("\n"));
    assertEquals(y.path, `${dir}/youtube.txt`);
    assertEquals(y.chaptersIncluded, true);
    assertEquals(
      (y.chapters as { at: number; title: string }[]).map((
        c,
      ) => [c.at, c.title]),
      [[0, "Intro"], [65, "Workflows"], [270, "Vaults"], [550, "Wrap-up"]],
    );
    // a youtube.txt is used where it is: no work dir appears
    await assertRejects(
      () => Deno.stat(`${dir}/weekly.video`),
      Deno.errors.NotFound,
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("describe adopt: title and description, chapters appended, youtube.txt written", async () => {
  const { dir, swamp } = await adoptEnv();
  try {
    await describe.methods.adopt.execute(
      adoptArgs({
        title: "Weekly",
        description: "No chapters here.",
        chapters: [
          { start: 0, title: "Intro" },
          { start: "0:30", title: "Middle" },
          { start: 75, title: "End" },
        ],
      }),
      swamp.context("video-describe", {}, dir),
    );
    const y = swamp.latest("video-describe", "weekly")!;
    assertEquals(
      y.description,
      "No chapters here.\n\n0:00 Intro\n0:30 Middle\n1:15 End",
    );
    assertEquals(y.path, `${dir}/weekly.video/youtube.txt`);
    assertEquals(
      await Deno.readTextFile(`${dir}/weekly.video/youtube.txt`),
      `Weekly\n\n${y.description}\n`,
    );
    // no chapters at all is fine too
    await describe.methods.adopt.execute(
      adoptArgs({ title: "Weekly", description: "Just words, 1:05 in prose." }),
      swamp.context("video-describe", {}, dir),
    );
    const plain = swamp.latest("video-describe", "weekly")!;
    assertEquals(plain.chapters, []);
    assertEquals(plain.chaptersIncluded, false);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("describe adopt: refuses both forms, chapters on top of chapter lines, and broken limits", async () => {
  const { dir, swamp } = await adoptEnv();
  const ctx = swamp.context("video-describe", {}, dir);
  try {
    await assertRejects(
      () => describe.methods.adopt.execute(adoptArgs(), ctx),
      Error,
      "either youtubeTxt or title and description",
    );
    await assertRejects(
      () =>
        describe.methods.adopt.execute(
          adoptArgs({ youtubeTxt: "youtube.txt", title: "x" }),
          ctx,
        ),
      Error,
      "either youtubeTxt",
    );
    await assertRejects(
      () =>
        describe.methods.adopt.execute(
          adoptArgs({
            youtubeTxt: "youtube.txt",
            chapters: [{ start: 0, title: "a" }],
          }),
          ctx,
        ),
      Error,
      "already has chapter lines",
    );
    await assertRejects(
      () =>
        describe.methods.adopt.execute(
          adoptArgs({ title: "a <b>", description: "x" }),
          ctx,
        ),
      Error,
      "can't contain < or >",
    );
    assertEquals(swamp.latest("video-describe", "weekly"), undefined);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("describe adopt: chapters YouTube would drop are refused, naming them", async () => {
  const { dir, swamp } = await adoptEnv();
  const ctx = swamp.context("video-describe", {}, dir);
  const run = (description: string) =>
    describe.methods.adopt.execute(adoptArgs({ title: "t", description }), ctx);
  try {
    // not at 0:00
    await assertRejects(
      () => run("0:05 a\n1:00 b\n2:00 c"),
      Error,
      "0:05 a",
    );
    // under 10 seconds
    await assertRejects(
      () => run("0:00 a\n0:05 b\n2:00 c\n3:00 d"),
      Error,
      "0:05 b",
    );
    // fewer than three
    await assertRejects(() => run("0:00 a\n1:00 b"), Error, "three or more");
    // out of order
    await assertRejects(
      () => run("0:00 a\n2:00 b\n1:00 c"),
      Error,
      "YouTube's rules",
    );
    // the last within 10s of the end, known from the adopted render
    await swamp.context("video-render").writeResource("video", "weekly", {
      recording: `${dir}/weekly.mp4`,
      durationSeconds: 125,
    });
    await assertRejects(
      () =>
        describe.methods.adopt.execute(
          adoptArgs({
            title: "t",
            description: "0:00 a\n1:00 b\n2:00 c",
            render: "video-render",
          }),
          ctx,
        ),
      Error,
      "2:00 c",
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("describe adopt: chapter lines and youtube.txt parsing", () => {
  assertEquals(chapterLines("intro 1:05 prose\n\n0:00 A\n1:00:05 B\nend"), [
    { at: 0, title: "A" },
    { at: 3605, title: "B" },
  ]);
  assertEquals(chapterLines("1:05 one line only"), []);
  assertEquals(parseYoutubeTxt("T\r\n\r\nline1\r\nline2\r\n"), {
    title: "T",
    description: "line1\nline2",
  });
});
