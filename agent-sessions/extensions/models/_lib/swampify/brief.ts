/**
 * Which swampify brief a `swamp start` brief is, read the way the swampify
 * skill's Brief entry reads it: by fixed lines core writes, never by prose.
 *
 * - A **build** brief (core's `swampifyBuildBrief`, or the same task under
 *   start's swampify layout) holds the pick command line,
 *   `swamp behavior run <behavior> pick --input optionId=<16 hex>`.
 * - A **kick-off** brief (`swamp start`'s "Start from your past sessions",
 *   swamp-club#4705) holds the kick-off marker line, then `Window: last N
 *   days` or `Window: all history`, `Scope: every session on this machine`
 *   and `Excluded paths:` (`none`, or a fenced json array).
 * - Any other start brief has no Swampify content and belongs to
 *   getting-started.
 *
 * Either Swampify brief may also carry the Swampify page's address on the
 * running start server (swamp-club#4713), as the last line of the brief's
 * context: `- Swampify page: <origin>/dashboard/w/<workspace>/swampify`. The
 * skill prints it to send the user to the page for the pick; with none, it
 * names the page instead.
 *
 * @module
 */

import { SWAMPIFY_BRIEF_HEADER } from "../contract/swampify.ts";

/** The line a kick-off brief carries; swamp core's kick-off test pins the same text. */
export const SWAMPIFY_KICKOFF_MARKER = "<!-- swampify kick-off v1 -->";

/** The scope line a kick-off brief carries: v1 always reads every session. */
export const SWAMPIFY_KICKOFF_SCOPE_LINE =
  "Scope: every session on this machine";

/**
 * What the page link line starts with: core's `SWAMPIFY_PAGE_LINE_PREFIX` in
 * `src/domain/start/brief.ts` (swamp-club#4713), so the two change only
 * together.
 */
export const SWAMPIFY_PAGE_LINK_LABEL = "- Swampify page: ";

/**
 * The page address core writes: an http(s) origin, then
 * `/dashboard/w/<workspace, URI-encoded>/swampify`, with no credentials,
 * query (so never a token) or fragment. Core's brief test pins the same shape.
 */
const PAGE_URL =
  /^https?:\/\/[^/\s?#@<>`"']+\/dashboard\/w\/[^/\s?#<>`"']+\/swampify$/;

const PICK_LINE =
  /swamp behavior run ([A-Za-z0-9@][A-Za-z0-9@/._-]*) pick --input optionId=([0-9a-f]{16})\b/;
const WINDOW_LINE = /^Window: last ([1-9][0-9]{0,2}) days?$/;

/**
 * The window line of an all-history kick-off: no start date, so the skill
 * runs `assess` without `since`. Agreed with swamp core (swamp-club#4751,
 * swamp-club#4752), whose kick-off test pins the same text. The marker stays
 * v1: a skill older than this line meets it as an unreadable kick-off and
 * asks for the window, where a new marker would send the brief to
 * getting-started.
 */
export const SWAMPIFY_KICKOFF_ALL_HISTORY_LINE = "Window: all history";

/**
 * Marks a kick-off the start page runs beside its own terminal, after the user
 * agreed there. Swamp core's kick-off test pins the same text. A skill older
 * than this line reads the kick-off as before.
 */
export const SWAMPIFY_KICKOFF_IN_PAGE_LINE =
  "Run: in the swamp start page, with the user's consent";

/** A kick-off's window: the last N days, or all history. */
export type SwampifyKickoffWindow = { readonly days: number } | "all";
const EXCLUDED_NONE = "Excluded paths: none";
const EXCLUDED_LIST = "Excluded paths:";

/** What a brief is, for the skill's Brief entry. */
export type SwampifyBrief =
  | {
    readonly kind: "build";
    readonly behavior: string;
    readonly optionId: string;
  }
  | {
    readonly kind: "kickoff";
    readonly window: SwampifyKickoffWindow;
    readonly exclude: readonly string[];
    /** run in the start page: consent given there, options shown beside it */
    readonly inPage: boolean;
  }
  /** a kick-off marker whose window, scope or excluded paths cannot be read */
  | { readonly kind: "kickoff-unreadable"; readonly reason: string }
  /** a start brief with no Swampify content: getting-started's */
  | { readonly kind: "other" }
  /** not a start brief at all */
  | { readonly kind: "not-a-brief" };

function lines(text: string): string[] {
  return text.split(/\r\n|\r|\n/).map((l) => l.trim());
}

/** the paths and the index of the block's last line, or why they cannot be read */
function readExcluded(
  all: readonly string[],
  at: number,
): { paths: readonly string[]; end: number } | string {
  const line = all[at];
  if (line === EXCLUDED_NONE) return { paths: [], end: at };
  if (line !== EXCLUDED_LIST) return "no Excluded paths line";
  let i = at + 1;
  while (i < all.length && all[i] === "") i++;
  if (all[i] !== "```json") return "Excluded paths has no json block";
  const end = all.indexOf("```", i + 1);
  if (end === -1) return "the Excluded paths block is not closed";
  let parsed: unknown;
  try {
    parsed = JSON.parse(all.slice(i + 1, end).join("\n"));
  } catch {
    return "the Excluded paths block is not JSON";
  }
  if (
    !Array.isArray(parsed) || parsed.length === 0 ||
    !parsed.every((p) => typeof p === "string" && p.length > 0)
  ) {
    return "the Excluded paths block is not a list of paths";
  }
  return { paths: parsed as string[], end };
}

/** Reads a brief's text; only a brief under start's header is a brief. */
export function classifySwampifyBrief(text: string): SwampifyBrief {
  const all = lines(text.replace(/^﻿/, ""));
  if (all[0] !== SWAMPIFY_BRIEF_HEADER) return { kind: "not-a-brief" };

  for (const line of all) {
    const pick = PICK_LINE.exec(line);
    if (pick) return { kind: "build", behavior: pick[1], optionId: pick[2] };
  }

  const marker = all.indexOf(SWAMPIFY_KICKOFF_MARKER);
  if (marker === -1) return { kind: "other" };
  const unreadable = (reason: string): SwampifyBrief => ({
    kind: "kickoff-unreadable",
    reason,
  });
  const windowAt = all.findIndex((l, i) =>
    i > marker &&
    (WINDOW_LINE.test(l) || l === SWAMPIFY_KICKOFF_ALL_HISTORY_LINE)
  );
  if (windowAt === -1) return unreadable("no Window line");
  let window: SwampifyKickoffWindow = "all";
  if (all[windowAt] !== SWAMPIFY_KICKOFF_ALL_HISTORY_LINE) {
    const days = Number(WINDOW_LINE.exec(all[windowAt])![1]);
    if (days > 365) return unreadable("the window is over 365 days");
    window = { days };
  }
  const scopeAt = all.indexOf(SWAMPIFY_KICKOFF_SCOPE_LINE, windowAt);
  if (scopeAt === -1) return unreadable("no Scope line");
  const excludedAt = all.findIndex((l, i) =>
    i > scopeAt && (l === EXCLUDED_NONE || l === EXCLUDED_LIST)
  );
  if (excludedAt === -1) return unreadable("no Excluded paths line");
  const excluded = readExcluded(all, excludedAt);
  if (typeof excluded === "string") return unreadable(excluded);
  const exclude = excluded.paths;
  // only where core writes it: the first line after the excluded paths, never
  // further down among the steps
  let next = excluded.end + 1;
  while (next < all.length && all[next] === "") next++;
  const inPage = all[next] === SWAMPIFY_KICKOFF_IN_PAGE_LINE;
  return { kind: "kickoff", window, exclude, inPage };
}

/**
 * The Swampify page address a start brief carries, from the first line that
 * starts with {@link SWAMPIFY_PAGE_LINK_LABEL}; null when the text is not a
 * start brief, has no such line, or the line holds anything but one page
 * address in core's shape. The origin is not checked: it is whatever address
 * the user's browser reached the start server at.
 */
export function readSwampifyPageLink(text: string): string | null {
  const all = lines(text.replace(/^\uFEFF/, ""));
  if (all[0] !== SWAMPIFY_BRIEF_HEADER) return null;
  const line = all.find((l) => l.startsWith(SWAMPIFY_PAGE_LINK_LABEL.trim()));
  if (line === undefined || !line.startsWith(SWAMPIFY_PAGE_LINK_LABEL)) {
    return null;
  }
  const url = line.slice(SWAMPIFY_PAGE_LINK_LABEL.length).trim();
  if (!PAGE_URL.test(url)) return null;
  const workspace = url.split("/").at(-2)!;
  if (workspace === "." || workspace === "..") return null;
  try {
    new URL(url);
    decodeURIComponent(workspace);
  } catch {
    return null;
  }
  return url;
}
