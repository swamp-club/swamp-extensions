// Copyright (C) 2026 System Initiative, Inc.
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

import { z } from "npm:zod@4.6.7";
import { STUDIO_ASSETS } from "../_lib/engine/studio_assets.ts";
import {
  parseBasePath,
  parsePublicOrigin,
} from "../_lib/engine/studio_server.ts";
import {
  parseServer,
  REMOTE_PUBLIC,
  serveStudio,
  type StudioContext,
} from "../_lib/engine/studio_serve.ts";
import { loadTheme, reportLines } from "../_lib/engine/studio_theme.ts";
import { denoRepoFiles } from "../_lib/engine/studio_files.ts";

/**
 * A theme path as the studio's theme argument takes it: a repo-relative
 * .css file, with no .. and not absolute. Throws on anything else.
 */
export function parseThemePath(text: string): string {
  const parts = text.split("/");
  if (
    text === "" || text.startsWith("/") || /^[A-Za-z]:/.test(text) ||
    text.includes("\\") || parts.some((p) => p === ".." || p === "") ||
    !text.endsWith(".css")
  ) {
    throw new Error(
      `theme must be a .css file in this repo, given relative to its root, ` +
        `such as studio/theme.css, not '${text}'`,
    );
  }
  return text;
}

/** The studio's global arguments: its repo's theme. */
const StudioArgumentsSchema = z.object({
  theme: z.string().superRefine((text, ctx) => {
    try {
      parseThemePath(text);
    } catch (e) {
      ctx.addIssue({ code: "custom", message: (e as Error).message });
    }
  }).optional().describe(
    'The repo\'s studio theme: a CSS file, relative to the repo, that sets theme tokens (colours, fonts, corner rounding, tabs and buttons) and may add @font-face rules for woff2 files in the repo. Everyone who opens this studio sees it; see REFERENCE.md, "Studio theme"',
  ),
});

/** What the studio's methods read from swamp's context. */
type StudioMethodContext = StudioContext & {
  globalArgs?: { theme?: string };
};

// ---------------------------------------------------------------------------
// The studio: one instance per repo, created once, whose serve method runs
// the studio page on 127.0.0.1 until Ctrl-C, and answers at a public origin
// too when a reverse proxy or tunnel is given one. The page lists every
// factory in the repo and shows its definition file and scenario files,
// reloading them as an agent edits them. It never writes: edits come from the agent
// (DESIGN.md, "The studio server"). Given a server, it shows that swamp
// serve's factories instead, read with the operator's own login.
//
// It is a model type of its own, not a method on the factory, so one studio
// covers every factory and never takes a factory's lock.
// ---------------------------------------------------------------------------

/**
 * The `@swamp/stagecraft/studio` model: serves the studio page, which shows
 * every factory in the repository and its work items.
 */
export const model = {
  // A string literal: swamp reads the type from the source without running
  // it. studio_test checks it equals STUDIO_TYPE.
  type: "@swamp/stagecraft/studio",
  version: "2026.11.20.7",
  globalArguments: StudioArgumentsSchema,
  upgrades: [
    {
      toVersion: "2026.11.20.7",
      description:
        "Add the optional theme argument and the check_theme method (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  methods: {
    serve: {
      description:
        "Serve the studio page on 127.0.0.1 until Ctrl-C, and at publicOrigin through a proxy when given: every factory's definition and scenarios, read-only, reloaded as they change; with server, a remote swamp serve's factories instead",
      // Not a read method: it runs for the session, holding this instance's
      // lock, so a second serve on the same studio waits.
      arguments: z.object({
        port: z.coerce.number().int().min(0).max(65535).default(0).describe(
          "The port on 127.0.0.1; 0, the default, picks a free one",
        ),
        publicOrigin: z.string().superRefine((text, ctx) => {
          try {
            parsePublicOrigin(text);
          } catch (e) {
            ctx.addIssue({ code: "custom", message: (e as Error).message });
          }
        }).optional()
          .describe(
            "The origin a reverse proxy or tunnel publishes the studio at, such as https://studio.example.com. Requests with that Host or Origin are answered too; the studio has no authentication, so the proxy must provide it",
          ),
        basePath: z.string().superRefine((text, ctx) => {
          try {
            parseBasePath(text);
          } catch (e) {
            ctx.addIssue({ code: "custom", message: (e as Error).message });
          }
        }).optional()
          .describe(
            "The path a reverse proxy publishes the studio under, such as /_stagecraft. The page's files, API calls and addresses carry it, and requests are answered with or without it, so the proxy may strip it or pass it through. Leave it out to serve at /",
          ),
        server: z.string().superRefine((text, ctx) => {
          try {
            parseServer(text);
          } catch (e) {
            ctx.addIssue({ code: "custom", message: (e as Error).message });
          }
        }).optional()
          .describe(
            "A swamp serve to read instead of this repo, such as wss://swamp.example.com: its factories and work items, read-only, with your own swamp login, refreshed every few seconds. Not with publicOrigin",
          ),
      }).superRefine((args, ctx) => {
        if (args.server !== undefined && args.publicOrigin !== undefined) {
          ctx.addIssue({ code: "custom", message: REMOTE_PUBLIC });
        }
      }),
      execute: (
        args: {
          port: number;
          publicOrigin?: string;
          basePath?: string;
          server?: string;
        },
        context: StudioMethodContext,
      ) =>
        serveStudio(
          context,
          args.port,
          STUDIO_ASSETS,
          args.publicOrigin,
          args.server === undefined ? undefined : { server: args.server },
          args.basePath,
          context.globalArgs?.theme,
        ),
    },
    check_theme: {
      description:
        "Read the studio theme the theme argument names, as serve would, and report what applies, what was ignored and why, and any colours below WCAG AA contrast, without serving",
      // A read: it takes no lock, so it runs while serve does.
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: StudioMethodContext) =>
        checkTheme(context),
    },
  },
};

/** The check_theme method: the theme report, logged line by line. */
export async function checkTheme(
  context: StudioMethodContext,
): Promise<{ dataHandles: [] }> {
  const repoDir = context.repoDir;
  if (repoDir === undefined) {
    throw new Error("this method context has no repo directory");
  }
  const theme = await loadTheme(
    denoRepoFiles,
    repoDir,
    context.globalArgs?.theme,
    STUDIO_ASSETS["studio.css"]?.text ?? "",
  );
  for (const line of reportLines(theme.report)) {
    context.logger.info("{line}", { line });
  }
  context.logger.info("{summary}", {
    summary: theme.report.path === null
      ? "no theme: set the studio's theme argument to a CSS file"
      : `${theme.report.problems.length} problem(s), ${theme.report.warnings.length} contrast warning(s)`,
    report: theme.report,
  });
  return { dataHandles: [] };
}
