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

// ---------------------------------------------------------------------------
// The tracker a factory is bound to, as the engine knows it (DESIGN.md, "The
// seam"). A factory definition names the kind of tracker it is written for,
// the factory names the tracker instance, and a work item pins both at
// start. The engine never calls a tracker: it checks the instance's model
// type against the kind (for a tracker written as a separate extension, the
// publisher, and what the tracker described of itself, read as data), and
// status reads the instance's publish cursor as data. Tracker code gets the
// cursor's shape from here, through tracker.ts, so the two sides read and
// write one schema.
// ---------------------------------------------------------------------------

/** The trackers stagecraft ships. Their names are reserved: a tracker
 * written as a separate extension cannot take one. */
export const TRACKER_KINDS = ["builtin", "swamp-club", "linear"] as const;

export type TrackerKind = typeof TRACKER_KINDS[number];

/** A tracker's name: its externalRefs key, and a definition's kind. */
export const TRACKER_NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

export const TrackerNameSchema = z.string().regex(
  TRACKER_NAME_PATTERN,
  "a tracker's name is lowercase letters, digits and '-', starting with a " +
    "letter",
);

/** Whether a tracker name is one stagecraft ships. */
export function isShippedKind(kind: string): kind is TrackerKind {
  return (TRACKER_KINDS as readonly string[]).includes(kind);
}

/** A factory definition that names no tracker kind is for the built-in one. */
export const DEFAULT_TRACKER_KIND: TrackerKind = "builtin";

/** The model type that publishes to a tracker written as a separate
 * extension; a factory for such a tracker binds to one. */
export const PUBLISHER_TYPE = "@swamp/stagecraft/publisher";

/** The shipped workflow a work-item write runs on the tracker instance it
 * is bound to (DESIGN.md, "The publisher"). The engine names it and nothing
 * else of a tracker: it never calls one, and imports no tracker code. */
export const PUBLISH_WORK_ITEM_WORKFLOW = "@swamp/stagecraft/publish-work-item";

/** The tracker method a work-item write runs in its own process, through
 * swamp's runModel, on a tracker stagecraft ships (swamp-club #4916): the
 * shared publish, with quiet so the write's output stays short. The engine
 * names it and imports no tracker code. */
export const PUBLISH_METHOD = "publish";

/** The tracker contract this stagecraft speaks: the version a tracker's
 * describe must report (DESIGN.md, "Trackers as separate extensions"). */
export const TRACKER_CONTRACT_VERSION = 1;

/** The record a tracker's describe writes, and what the engine reads of
 * it: the tracker's name and its contract version. */
export const DESCRIPTION_SPEC = "description";
export const DESCRIPTION_NAME = "description";
export const DescriptionHeadSchema = z.object({
  tracker: z.string(),
  contract: z.number().int(),
});

/** The model type a tracker instance of each kind has. A tracker test checks
 * each adapter model's type against it. */
export const TRACKER_TYPES: Readonly<Record<TrackerKind, string>> = {
  "builtin": "@swamp/stagecraft/tracker",
  "swamp-club": "@swamp/stagecraft/swamp-club",
  "linear": "@swamp/stagecraft/linear",
};

/**
 * The status a built-in ticket is filed in when its tracker instance names
 * no statuses: the first of the built-in tracker's defaults. The studio's
 * Board reads it to tell an open ticket (studio_tickets.ts); kinds_test
 * keeps it equal to the tracker's own.
 */
export const BUILTIN_FIRST_STATUS = "open";

/** The tracker a work item was started against: pinned in its run record. */
export const TrackerBindingSchema = z.strictObject({
  /** The tracker instance's name. */
  instance: z.string().min(1),
  kind: TrackerNameSchema,
});

export type TrackerBinding = z.infer<typeof TrackerBindingSchema>;

/** The resource spec of a publish cursor, on the tracker instance. */
export const CURSOR_SPEC = "cursor";

/** The record name of a work item's publish cursor. */
export function cursorName(workItem: string): string {
  return `${CURSOR_SPEC}-${workItem}`;
}

/**
 * How far publish has delivered a work item to its ticket: every journal
 * event up to journalVersion, and the last status key it wrote.
 */
export const CursorSchema = z.object({
  workItem: z.string(),
  issue: z.string(),
  journalVersion: z.number().int().nonnegative(),
  /** The status key last delivered (or skipped as unreachable), or null. */
  status: z.string().nullable(),
  /** The status move the last publish could not make: the events before it
   * were delivered, and the next publish retries only the move. */
  statusFailed: z.object({ status: z.string(), detail: z.string() })
    .optional(),
  at: z.string(),
});

export type Cursor = z.infer<typeof CursorSchema>;
