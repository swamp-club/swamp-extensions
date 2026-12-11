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

/**
 * `@swamp/video/describe`: a YouTube title, description and chapters for a
 * finished take, or for a video joined from several. Chapter starts are given
 * in raw recording time (where they happen in the transcript) and mapped
 * through the edit list; in a joined video each chapter names its take and is
 * mapped through that take's edit list, then moved to where the take starts.
 * The agent drafts title, summary and chapters from the transcript and screen
 * text.
 *
 * @module
 */

import { z } from "zod";
import {
  readLatest,
  readTakeData,
  requireTakeData,
  resolvePath,
  type VideoContext,
} from "./_lib/context.ts";
import { outputStarts, remapper, type Span } from "./_lib/edit_list.ts";
import { ensureWorkDir, joinedTake, type Take, takeOf } from "./_lib/media.ts";
import { parseTime } from "./edit.ts";
import { PresenterSchema } from "./presenter.ts";
import { checkMetadata } from "./_lib/youtube/metadata.ts";

const ChapterSchema = z.object({
  start: z.union([z.number(), z.string()]).describe(
    "Raw recording time the chapter starts: seconds or m:ss",
  ),
  title: z.string(),
  take: z.string().optional().describe(
    "A joined video: the take the chapter is in, by take name or recording path (default: the first)",
  ),
});

const DescribeArgs = z.object({
  recordingPath: z.string().describe(
    "The recording, or a joined video's path (e.g. demo.joined)",
  ),
  edit: z.string().default("edit"),
  render: z.string().optional().describe(
    "The @swamp/video/render instance (for the intro length and final duration)",
  ),
  presenter: z.string().optional().describe(
    "A @swamp/video/presenter instance for the call to action and links",
  ),
  title: z.string(),
  summary: z.string(),
  chapters: z.array(ChapterSchema).default([]),
  tags: z.array(z.string()).default([]),
});

export const YoutubeSchema = z.object({
  recording: z.string(),
  take: z.string(),
  title: z.string(),
  description: z.string(),
  chapters: z.array(
    z.object({
      start: z.number(),
      at: z.number(),
      title: z.string(),
      /** A joined video: the take the chapter's start is in. */
      take: z.string().optional(),
    }),
  ),
  chaptersIncluded: z.boolean(),
  path: z.string(),
  writtenAt: z.string(),
});

export function chapterTime(t: number): string {
  const s = Math.floor(t);
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/**
 * Chapters at output times under YouTube's rules: the first at 0:00, each
 * at least 10s long, at least three — otherwise none. Chapters are ordered by
 * where they land, so chapters from several takes fit together.
 */
export function fitChapters<C extends { start: number; title: string }>(
  chapters: C[],
  toFinal: (c: C) => number,
  duration: number,
): {
  chapters: (C & { at: number })[];
  included: boolean;
} {
  const mapped = chapters
    .map((c) => ({ ...c, at: Math.round(toFinal(c) * 100) / 100 }))
    .sort((a, b) => a.at - b.at || a.start - b.start);
  const out: typeof mapped = [];
  for (const c of mapped) {
    const at = out.length === 0 ? 0 : c.at;
    const last = out[out.length - 1];
    if (last && at - last.at < 10) continue;
    out.push({ ...c, at });
  }
  while (out.length > 1 && duration - out[out.length - 1].at < 10) out.pop();
  return { chapters: out, included: out.length >= 3 };
}

export function descriptionText(
  summary: string,
  chapters: { at: number; title: string }[],
  presenter: z.infer<typeof PresenterSchema> | undefined,
  tags: string[],
): string {
  const sections = [summary.trim()];
  if (chapters.length) {
    sections.push(
      chapters.map((c) => `${chapterTime(c.at)} ${c.title}`).join("\n"),
    );
  }
  if (presenter) {
    const contact = [];
    if (presenter.cta && presenter.campaignUrl) {
      contact.push(`${presenter.cta}: ${presenter.campaignUrl}`);
    } else if (presenter.campaignUrl) contact.push(presenter.campaignUrl);
    if (presenter.email) contact.push(`Email: ${presenter.email}`);
    for (const l of presenter.links) contact.push(`${l.label}: ${l.url}`);
    if (contact.length) sections.push(contact.join("\n"));
  }
  if (tags.length) {
    sections.push(tags.map((t) => `#${t.replace(/^#/, "")}`).join(" "));
  }
  return sections.join("\n\n");
}

/** Where one take's raw times land in the finished video. */
interface Place {
  take: Take;
  /** The edited take's length. */
  seconds: number;
  toFinal: (t: number) => number;
  /**
   * A joined video's take: its last kept raw moment. A chapter after it would
   * land on the next take, so it is refused rather than moved there.
   */
  rawEnd?: number;
}

interface JoinedTake {
  recording: string;
  take: string;
  startSeconds: number;
  seconds: number;
}

async function editList(
  ctx: VideoContext,
  edit: string,
  take: Take,
): Promise<{ spans: Span[]; fps: number }> {
  return await requireTakeData(
    ctx,
    edit,
    "editList",
    take,
    "run the edit instance's build method first",
  ) as { spans: Span[]; fps: number };
}

/**
 * The video being described and its takes. A render record under the joined
 * name that lists takes makes it a joined video; anything else (a single take,
 * or a demo.mp4 whose joined name is itself) is described as one take.
 */
async function describeTargets(
  ctx: VideoContext,
  args: { recordingPath: string; edit: string; render?: string },
): Promise<{
  take: Take;
  video: Record<string, unknown> | undefined;
  places: Place[];
}> {
  const path = resolvePath(ctx, args.recordingPath);
  const joined = joinedTake(path);
  // Only a record for exactly this joined recording counts: a single take's
  // own record under the same name (demo.MP4 is take demo too) falls through
  // to the single-take path below instead of failing as a name clash.
  const joinedVideo = args.render
    ? (await ctx.readModelData(args.render, "video")).find((r) =>
      r.name === joined.name && r.attributes?.recording === joined.recording
    )?.attributes
    : undefined;
  const takes = joinedVideo?.takes as JoinedTake[] | undefined;
  if (joinedVideo && takes?.length) {
    const shift = (joinedVideo.introSeconds as number | undefined) ?? 0;
    const hook = (joinedVideo.hookSeconds as number | undefined) ?? 0;
    const places: Place[] = [];
    for (const [k, t] of takes.entries()) {
      const take = takeOf(t.recording);
      const list = await editList(ctx, args.edit, take);
      const remap = remapper(list.spans, list.fps);
      places.push({
        take,
        seconds: t.seconds,
        rawEnd: list.spans.at(-1)?.[1] ?? 0,
        // Only the first take can open cold; render starts it at 0 then, and
        // shifts what follows the hook by the intro.
        toFinal: k === 0
          ? (s) => remap(s) < hook ? remap(s) : remap(s) + shift
          : (s) => remap(s) + t.startSeconds,
      });
    }
    return { take: joined, video: joinedVideo, places };
  }
  // takeOf would read "demo.joined" as take demo, the first take: say what's
  // missing rather than describe that take alone.
  if (/\.joined(\.mp4)?$/i.test(path)) {
    throw new Error(
      `no joined video ${joined.name} with takes on ${
        args.render ?? "(no render instance)"
      }: pass the render instance, and render the takes with video-recut`,
    );
  }
  const take = takeOf(path);
  const list = await editList(ctx, args.edit, take);
  const video = args.render
    ? await readTakeData(ctx, args.render, "video", take)
    : undefined;
  const shift = (video?.introSeconds as number | undefined) ?? 0;
  // A cold open's hook plays before the intro: only later times shift.
  const hook = (video?.hookSeconds as number | undefined) ?? 0;
  const remap = remapper(list.spans, list.fps);
  return {
    take,
    video,
    places: [{
      take,
      seconds: outputStarts(list.spans, list.fps).total,
      toFinal: (s) => remap(s) < hook ? remap(s) : remap(s) + shift,
    }],
  };
}

/** The take a chapter names: the first when it names none. */
function placeOf(
  places: Place[],
  name: string | undefined,
  ctx: VideoContext,
): Place {
  if (name === undefined || name === "") return places[0];
  const named = takeOf(resolvePath(ctx, name));
  const place = places.find((p) =>
    p.take.name === name || p.take.recording === named.recording
  );
  if (!place) {
    throw new Error(
      places.length > 1
        ? `chapter take ${name} is not in this video: its takes are ${
          places.map((p) => p.take.name).join(", ")
        }`
        : `chapter take ${name} is not ${
          places[0].take.name
        }: only a joined video has several takes`,
    );
  }
  return place;
}

const AdoptArgs = z.object({
  recordingPath: z.string().describe(
    "The video rendered elsewhere, as given to render's adopt",
  ),
  youtubeTxt: z.string().default("").describe(
    "A file in describe's format: the title, a blank line, then the description with its chapter lines. Or pass title and description",
  ),
  title: z.string().default(""),
  description: z.string().default(""),
  chapters: z.array(
    z.object({
      start: z.union([z.number(), z.string()]).describe(
        "Where the chapter starts in the finished video: seconds or m:ss",
      ),
      title: z.string(),
    }),
  ).default([]).describe(
    "Chapters to add to a description that has no chapter lines",
  ),
  render: z.string().optional().describe(
    "The @swamp/video/render instance holding the adopted video, for its length",
  ),
});

const CHAPTER_LINE = /^((?:\d+:)?\d{1,2}:\d{2})\s+(\S.*)$/;

/**
 * A description's chapter lines: the first run of two or more consecutive
 * `m:ss Title` lines. A single timestamped line is prose, not chapters.
 */
export function chapterLines(
  description: string,
): { at: number; title: string }[] {
  const lines = description.split("\n");
  let run: { at: number; title: string }[] = [];
  for (const line of [...lines, ""]) {
    const m = CHAPTER_LINE.exec(line.trim());
    if (m) {
      run.push({ at: parseTime(m[1]), title: m[2].trim() });
      continue;
    }
    if (run.length >= 2) return run;
    run = [];
  }
  return [];
}

/** The title and description from describe's youtube.txt format. */
export function parseYoutubeTxt(text: string): {
  title: string;
  description: string;
} {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const title = lines[0].trim();
  let rest = lines.slice(1);
  if (rest[0]?.trim() === "") rest = rest.slice(1);
  return { title, description: rest.join("\n").trimEnd() };
}

/**
 * Record the title, description and chapters of a video described elsewhere,
 * under describe's limits and YouTube's chapter rules. The chapters are
 * already where they play in the finished video: nothing is remapped.
 */
async function adopt(args: z.infer<typeof AdoptArgs>, ctx: VideoContext) {
  const take = takeOf(resolvePath(ctx, args.recordingPath));
  const direct = args.title !== "" || args.description !== "";
  if ((args.youtubeTxt !== "") === direct) {
    throw new Error(
      "pass either youtubeTxt or title and description, not both or neither",
    );
  }
  const txtPath = args.youtubeTxt ? resolvePath(ctx, args.youtubeTxt) : "";
  let { title, description } = txtPath
    ? parseYoutubeTxt(await Deno.readTextFile(txtPath))
    : { title: args.title, description: args.description };
  const listed = chapterLines(description);
  if (args.chapters.length) {
    if (listed.length) {
      throw new Error(
        "the description already has chapter lines: drop the chapters argument or those lines",
      );
    }
    description = descriptionText(
      description,
      args.chapters.map((c) => ({ at: parseTime(c.start), title: c.title })),
      undefined,
      [],
    );
  }
  checkMetadata(title, description, [], "", "");
  const chapters = chapterLines(description);
  if (chapters.length) {
    const video = args.render
      ? await readTakeData(ctx, args.render, "video", take)
      : undefined;
    const known = video?.durationSeconds as number | undefined;
    if (known === undefined) {
      ctx.logger.warn(
        `no video length for ${take.name}` +
          (args.render ? ` on ${args.render}` : " (pass render)") +
          `: the last chapter isn't checked against the end`,
      );
    }
    const duration = known ?? Infinity;
    const fitted = fitChapters(
      chapters.map((c) => ({ start: c.at, title: c.title })),
      (c) => c.start,
      duration,
    );
    const same = fitted.included &&
      fitted.chapters.length === chapters.length &&
      fitted.chapters.every((c, i) =>
        c.at === chapters[i].at && c.title === chapters[i].title
      );
    if (!same) {
      const kept = new Set(fitted.chapters.map((c) => `${c.at} ${c.title}`));
      const dropped = chapters.filter((c) => !kept.has(`${c.at} ${c.title}`))
        .map((c) => `${chapterTime(c.at)} ${c.title}`);
      throw new Error(
        `the chapters break YouTube's rules (three or more, the first at 0:00, ` +
          `in order, each 10s or longer, the last ending 10s or more before the end)` +
          (dropped.length ? `: ${dropped.join("; ")}` : "") +
          `; fix the chapter lines`,
      );
    }
  }
  let path = txtPath;
  if (!path) {
    await ensureWorkDir(take);
    path = `${take.workDir}/youtube.txt`;
    await Deno.writeTextFile(path, `${title}\n\n${description}\n`);
  }
  const handle = await ctx.writeResource("youtube", take.name, {
    recording: take.recording,
    take: take.name,
    title,
    description,
    chapters: chapters.map((c) => ({ start: c.at, at: c.at, title: c.title })),
    chaptersIncluded: chapters.length > 0,
    path,
    writtenAt: new Date().toISOString(),
  });
  ctx.logger.info(`adopted the title and description of ${take.name}`);
  return { dataHandles: [handle] };
}

export const model = {
  type: "@swamp/video/describe",
  version: "2026.11.12.1",
  globalArguments: z.object({}),
  upgrades: [
    {
      toVersion: "2026.10.30.1",
      description: "Chapters follow a cold open (no change without one)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.12.1",
      description:
        "Describe a joined video: chapters name their take (no change for one take)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  resources: {
    youtube: {
      description: "Title, description and chapters for a finished take",
      schema: YoutubeSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    adopt: {
      description:
        "Record a title, description and chapters written elsewhere (or a youtube.txt) for a video adopted by render, under describe's checks",
      arguments: AdoptArgs,
      execute: adopt,
    },
    describe: {
      description:
        "Write the YouTube title, description and chapters (mapped through the edit list)",
      arguments: DescribeArgs,
      execute: async (
        args: z.infer<typeof DescribeArgs>,
        ctx: VideoContext,
      ) => {
        const { take, video, places } = await describeTargets(ctx, args);
        const duration = video?.durationSeconds as number | undefined;
        const { chapters, included } = fitChapters(
          args.chapters.map((c) => ({
            start: parseTime(c.start),
            title: c.title,
            place: placeOf(places, c.take, ctx),
          })).map((c) => {
            const end = c.place.rawEnd;
            if (end !== undefined && c.start > end) {
              throw new Error(
                `chapter "${c.title}" starts at ${
                  chapterTime(c.start)
                }, after take ${c.place.take.name} ends (${
                  chapterTime(end)
                }): give it the take it is in`,
              );
            }
            return c;
          }),
          (c) => c.place.toFinal(c.start),
          duration ?? places[0].seconds,
        );
        if (!included && args.chapters.length) {
          ctx.logger.info(
            `only ${chapters.length} chapters fit YouTube's rules (3+, 10s+ each); leaving them out`,
          );
        }
        const presenter = args.presenter
          ? PresenterSchema.parse(
            await readLatest(ctx, args.presenter, "presenter") ?? {},
          )
          : undefined;
        const description = descriptionText(
          args.summary,
          included ? chapters : [],
          presenter,
          args.tags,
        );
        await ensureWorkDir(take);
        const path = `${take.workDir}/youtube.txt`;
        await Deno.writeTextFile(path, `${args.title}\n\n${description}\n`);
        const handle = await ctx.writeResource("youtube", take.name, {
          recording: take.recording,
          take: take.name,
          title: args.title,
          description,
          chapters: chapters.map(({ start, at, title, place }) => ({
            start,
            at,
            title,
            ...(places.length > 1 ? { take: place.take.name } : {}),
          })),
          chaptersIncluded: included,
          path,
          writtenAt: new Date().toISOString(),
        });
        ctx.logger.info(`wrote ${path}`);
        return { dataHandles: [handle] };
      },
    },
  },
};
