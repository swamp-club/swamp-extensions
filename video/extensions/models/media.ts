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
 * `@swamp/video/media`: a person's render settings, kept in their repo as an
 * instance: output size, encoder and quality, intro music and the quiet bed
 * under fast-forwards or the whole video, and how takes meet when joined.
 * render reads the latest `settings` record.
 *
 * @module
 */

import { z } from "zod";
import type { VideoContext } from "./_lib/context.ts";

export const MediaSettingsSchema = z.object({
  width: z.number().int().positive().optional().describe(
    "Output width (default: the recording's)",
  ),
  height: z.number().int().positive().optional().describe(
    "Output height (default: the recording's)",
  ),
  encoder: z.enum(["libx264", "vaapi", "qsv", "nvenc"]).default("libx264"),
  quality: z.number().int().min(0).max(51).default(18).describe(
    "crf for libx264, qp/global_quality/cq for the hardware encoders",
  ),
  vaapiDevice: z.string().default("/dev/dri/renderD128"),
  music: z.string().optional().describe("Intro music under the title card"),
  musicStart: z.number().min(0).default(0).describe(
    "Seconds into the intro music where the card starts playing it (skip a quiet build)",
  ),
  bed: z.string().optional().describe(
    "Quiet music under fast-forwarded waits, or the whole video (bedMode)",
  ),
  bedMode: z.enum(["waits", "full"]).default("waits").describe(
    "Where the bed plays: under fast-forwards (waits) or the whole video (full)",
  ),
  bedLevel: z.number().max(0).default(-12).describe(
    "full: dB on the bed normalized to -16 LUFS; -12 sits about 14 LU under the voice",
  ),
  bedDuck: z.boolean().default(false).describe(
    "full: push the bed down while the voice is talking",
  ),
  bedMinSeconds: z.number().min(0).default(0).describe(
    "waits: output seconds a fast-forward needs before the bed plays; shorter ones stay silent",
  ),
  bedFadeSeconds: z.number().positive().optional().describe(
    "Seconds the bed fades in and out (default: 0.4 for waits, 1.5 for full)",
  ),
  bedMergeSeconds: z.number().min(0).default(0).describe(
    "waits: fast-forwards closer than this (output seconds) share one bed; 0 never merges",
  ),
  coldOpenTransition: z.enum(["cut", "fade"]).default("cut").describe(
    "How a cold open's hook gives way to the intro card: a hard cut, or a crossfade",
  ),
  takeTransition: z.enum(["cut", "fade"]).default("cut").describe(
    "How joined takes meet: a hard cut, or a crossfade",
  ),
  loudness: z.number().default(-14).describe(
    "Integrated loudness target, LUFS",
  ),
  font: z.string().regex(
    /^[^'\\:;,[\]]+$/,
    "font names can't contain ' \\ : ; , [ ]",
  ).default("Adwaita Sans").describe(
    "Font for the fast-forward clock",
  ),
});

export type MediaSettings = z.infer<typeof MediaSettingsSchema>;

export const model = {
  type: "@swamp/video/media",
  version: "2026.12.02.1",
  globalArguments: MediaSettingsSchema,
  upgrades: [
    {
      toVersion: "2026.10.29.2",
      description:
        "Add bedMinSeconds, bedFadeSeconds and bedMergeSeconds (defaults keep the old bed)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.30.1",
      description:
        "Add coldOpenTransition (cut by default; only takes with a cold open use it)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.1",
      description:
        "Add bedMode, bedLevel, bedDuck and takeTransition (defaults keep the old render)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.02.1",
      description:
        "Add musicStart (0 by default: the intro music plays from its start, as before)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  resources: {
    settings: {
      description: "Render settings, as render reads them",
      schema: MediaSettingsSchema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: {
    show: {
      description: "Record these render settings as data for render",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, ctx: VideoContext) => {
        const data = MediaSettingsSchema.parse(ctx.globalArgs);
        const handle = await ctx.writeResource("settings", "settings", data);
        ctx.logger.info(`media: ${data.encoder} q${data.quality}`);
        return { dataHandles: [handle] };
      },
    },
  },
};
