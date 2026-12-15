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
import { TrackerBindingSchema } from "./tracker_binding.ts";

// ---------------------------------------------------------------------------
// The journal: an append-only record of everything that happened to a work
// item, each event with the actor behind it.
//
// An actor records a principal and where it came from. swamp puts the caller
// in tagOverrides.initiatedBy for CLI, serve and workflow runs; webhook runs,
// remote workers and nested runModel calls have none. A caller may also
// assert who it acts for; that is kept, but marked as unverified.
// ---------------------------------------------------------------------------

export const ActorSchema = z.strictObject({
  /** The platform's caller (e.g. user:alice, worker:w1), or null. */
  principal: z.string().min(1).nullable(),
  /** platform: from tagOverrides.initiatedBy; none: the platform gave none. */
  source: z.enum(["platform", "none"]),
  /** Who the caller says it acts for. Not verified. */
  asserted: z.string().min(1).optional(),
});

export type Actor = z.infer<typeof ActorSchema>;

/**
 * The form a person's name is kept in: trimmed and lowercased, as swamp
 * usernames are, so `Sam`, `sam` and ` sam ` are one person in the journal
 * and the summary. Entries written before are read through it too.
 */
export function personName(name: string): string {
  return name.trim().toLowerCase();
}

/** The longest onBehalfOf name a reader repeats. */
const SHOWN_NAME_MAX = 64;

/**
 * Characters that keep an onBehalfOf name from being repeated: a backtick
 * would end the code span a tracker notice puts it in, a double quote can
 * trip swamp-club's payload rules (swamp-club#2284), and control, format or
 * line and paragraph separator characters (newlines, U+2028, bidi overrides,
 * zero-width) can break or reorder the line around it. Spaces other than
 * U+0020 and blank filler letters (U+3164 and its kin) are refused too, so
 * two names cannot look the same with one padded. Unassigned code points
 * are not refused: which ones those are depends on the runtime's Unicode
 * version, so a newer emoji would be withheld for no reason.
 */
const UNSHOWN_NAME =
  /[`"\p{Cc}\p{Cf}\p{Zl}\p{Zp}\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\u115F\u1160\u3164\uFFA0]/u;

/** What a reader says for an onBehalfOf name it does not repeat. */
export const WITHHELD_PERSON = "a person named by the caller";

/**
 * The person an actor's caller acted for (onBehalfOf), or null when it named
 * none. The name is the caller's word, not verified; it is shown as given
 * only when it is at most 64 characters with none of the UNSHOWN_NAME
 * characters (backtick, double quote, control, format, separator, other
 * spaces, blank fillers), so a notice or status line cannot be broken by it.
 * Otherwise `shown` is false and a reader says WITHHELD_PERSON.
 */
export function namedPerson(
  actor: Actor,
): { shown: true; name: string } | { shown: false } | null {
  const name = actor.asserted === undefined ? "" : personName(actor.asserted);
  if (name === "") return null;
  return name.length <= SHOWN_NAME_MAX && !UNSHOWN_NAME.test(name)
    ? { shown: true, name }
    : { shown: false };
}

/**
 * Who a reader names for an actor: the person the caller acted for, with the
 * principal as "via" when there is one (`sam (via user:poller)`); the
 * principal alone when no person was named; `nobody` when neither is known.
 * `show` formats a shown name, such as a tracker notice's code span.
 */
export function actorLabel(
  actor: Actor,
  nobody: string,
  show: (name: string) => string = (name) => name,
): string {
  const person = namedPerson(actor);
  if (person === null) return actor.principal ?? nobody;
  const who = person.shown ? show(person.name) : WITHHELD_PERSON;
  return actor.principal === null ? who : `${who} (via ${actor.principal})`;
}

/** Build an actor from a method context's tagOverrides. */
export function actorFrom(
  context: { tagOverrides?: Record<string, string> },
  asserted?: string,
): Actor {
  const principal = context.tagOverrides?.initiatedBy;
  const actor: Actor = principal !== undefined && principal !== ""
    ? { principal, source: "platform" }
    : { principal: null, source: "none" };
  const person = asserted === undefined ? "" : personName(asserted);
  if (person !== "") actor.asserted = person;
  return actor;
}

export const ProductKindSchema = z.enum(["artifact", "evidence"]);
export type ProductKind = z.infer<typeof ProductKindSchema>;

/** An exit held only by a person: its approval gates are pending, or it is a
 * manual exit whose gates all pass. */
export const AwaitingExitSchema = z.strictObject({
  transition: z.string().min(1),
  to: z.string().min(1),
  manual: z.boolean(),
  /** Its human-approval gates that are pending. */
  gateIds: z.array(z.string().min(1)),
  /** When a cooldown gate lifts after the event was written, the time the
   * exit is actually held by a person from. */
  readyAt: z.string().min(1).optional(),
});

export type AwaitingExit = z.infer<typeof AwaitingExitSchema>;

/** The dispatch cap a parked stage entry hit, when the dispatch was refused:
 * dispatches in this stage and cycle, the definition's limit, and dispatch
 * overrides granted so far. */
export const DispatchOverrideHoldSchema = z.strictObject({
  count: z.number().int().nonnegative(),
  limit: z.number().int().positive(),
  granted: z.number().int().nonnegative(),
  /** Interrupted dispatches in this stage and cycle and their limit, when
   * the interruption cap is what refused. */
  interruptions: z.strictObject({
    count: z.number().int().nonnegative(),
    limit: z.number().int().positive(),
  }).optional(),
});

export type DispatchOverrideHold = z.infer<typeof DispatchOverrideHoldSchema>;

/** How a dispatch ended (run_record.ts keeps it on the dispatch). */
export const DISPATCH_OUTCOMES = [
  "succeeded",
  "failed",
  "interrupted",
] as const;
export type DispatchOutcomeValue = typeof DISPATCH_OUTCOMES[number];

/** How a terminal stage's onEnter call went (swamp-club #5095). */
export const ON_ENTER_OUTCOMES = [
  "succeeded",
  "failed",
  "timed_out",
  "not_run",
] as const;
export type OnEnterOutcome = typeof ON_ENTER_OUTCOMES[number];

const EVENT_BASE = {
  at: z.string().min(1),
  era: z.string().min(1),
  stage: z.string().min(1),
  cycle: z.number().int().positive(),
  actor: ActorSchema,
};

/** One side of a rebind: the tracker a work item reports to, and its refs. */
const ReboundSideSchema = z.strictObject({
  tracker: TrackerBindingSchema,
  refs: z.record(z.string(), z.string()),
});

export const JournalEventSchema = z.discriminatedUnion("type", [
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("started"),
    factory: z.string(),
    definition: z.strictObject({
      digest: z.string(),
      version: z.number().int().positive().optional(),
    }),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("dispatched"),
    dispatchId: z.number().int().positive(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("usage"),
    dispatchId: z.number().int().positive(),
    /** The subagents whose usage this event recorded. Absent for a
     * dispatch's single record, and on events written before. */
    subagents: z.array(z.number().int().positive()).optional(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("outcome"),
    dispatchId: z.number().int().positive(),
    outcome: z.enum(DISPATCH_OUTCOMES),
    /** Set when a later dispatch superseded this one. */
    supersededBy: z.number().int().positive().optional(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("checkpoint"),
    dispatchId: z.number().int().positive(),
    version: z.number().int().positive(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("recorded"),
    kind: ProductKindSchema,
    name: z.string().min(1),
    version: z.number().int().positive(),
    digest: z.string().min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("repaired"),
    /** A payload version the run had lost its reference to, re-referenced
     * by repair_products (swamp-club #5548). The event's stage and cycle
     * are where the work item was at the repair; writtenAt is when swamp
     * stored the payload. */
    kind: ProductKindSchema,
    name: z.string().min(1),
    version: z.number().int().positive(),
    digest: z.string().min(1),
    writtenAt: z.string().min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("rejected"),
    kind: ProductKindSchema,
    name: z.string().min(1),
    errors: z.array(z.string()).min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("approval"),
    approvalId: z.number().int().positive(),
    gateId: z.string().min(1),
    decision: z.enum(["approve", "decline"]),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("advanced"),
    transition: z.string().min(1),
    to: z.string().min(1),
    toCycle: z.number().int().positive(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("override"),
    overrideId: z.number().int().positive(),
    kind: z.enum(["cycle", "dispatch"]),
    for: z.string().min(1),
    /** The exit of `for` a cycle override is for, when it names one. */
    transition: z.string().min(1).optional(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("awaiting"),
    /** Every exit of the stage entry that only a person can open now. Written
     * when the set changes, including to empty; derived from the gates, so
     * its actor is the write that caused the change. */
    exits: z.array(AwaitingExitSchema),
    /** Set while the stage entry is parked at its dispatch cap: a dispatch
     * was refused, and only a person granting a dispatch override lets the
     * next one through. Carried by every awaiting event of the entry until
     * then. */
    dispatchOverride: DispatchOverrideHoldSchema.optional(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("reset"),
    previousEra: z.string().min(1),
    /** Set when the reset adopted a newly pinned factory definition. */
    repinned: z.strictObject({
      digest: z.string().min(1),
      version: z.number().int().positive().optional(),
    }).optional(),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("repinned"),
    /** The pinned copy the run followed, and the one it adopted where it
     * stands: era, stage and cycle unchanged (swamp-club #5530). */
    from: z.strictObject({
      digest: z.string().min(1),
      version: z.number().int().positive().optional(),
    }),
    to: z.strictObject({
      digest: z.string().min(1),
      version: z.number().int().positive(),
    }),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("retargeted"),
    /** The externalRefs before and after: retarget replaces the whole map. */
    from: z.record(z.string(), z.string()),
    to: z.record(z.string(), z.string()),
    reason: z.string().min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("rebound"),
    /** The tracker binding and externalRefs before and after: rebind moves
     * the work item to another tracker instance, replacing both whole. */
    from: ReboundSideSchema,
    to: ReboundSideSchema,
    reason: z.string().min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("held"),
    /** Why a person holds the work item: free text, one line. */
    reason: z.string().min(1),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("released"),
  }),
  z.strictObject({
    ...EVENT_BASE,
    type: z.literal("on_enter"),
    /** The idempotency key the call was given: the work item, era, stage and
     * cycle of the entry, the same on every retry. */
    key: z.string().min(1),
    /** What ran: `workflow <name>` or `behavior <name> <method>`. */
    target: z.string().min(1),
    outcome: z.enum(ON_ENTER_OUTCOMES),
    /** Why it did not succeed. */
    reason: z.string().min(1).optional(),
  }),
]);

export type JournalEvent = z.infer<typeof JournalEventSchema>;
