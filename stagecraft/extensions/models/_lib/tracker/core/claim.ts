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

// ---------------------------------------------------------------------------
// Start from a ticket (DESIGN.md, "Start from a ticket"). A tracker adapter
// keeps an index from each ticket's stable id to the key of its work item,
// one record per ticket. claim reads it and either reports the ticket's work
// item or reserves a fresh key, writing the index record before the work
// item exists. The driver then runs the start command claim prints. A crash
// in between leaves a reservation with no run, and claiming again hands back
// the same key and command. A work item that has finished lets its ticket
// claim a new one. claim never writes to the tracker.
// ---------------------------------------------------------------------------

import { z } from "npm:zod@4.6.7";
import type { TrackerIssue } from "./adapter.ts";
import { duplicateRefusal, primaryOf } from "./duplicates.ts";
import {
  type DataReadingContext,
  keyIsFree,
  loadFactoryDefinition,
  type ModelDataRecord,
  nthKey,
  ownRunRecords,
  parseRun,
  type QueryingContext,
  recordObject,
  type RunRecord,
  shellQuote,
  TICKET_INDEX_SPEC,
  ticketIndexRecords,
  WORK_ITEM_TYPE,
} from "../../engine/tracker.ts";

export const TICKET_SPEC = TICKET_INDEX_SPEC;

export const TicketClaimSchema = z.object({
  tracker: z.string(),
  /** The ticket's stable id. */
  issue: z.string(),
  /** Its display identifier when the key was reserved; it may change since. */
  display: z.string(),
  /** The ticket's current work item, reserved or started. */
  key: z.string(),
  /** The factory the key is started under. */
  factory: z.string(),
  claimedAt: z.string(),
  /** Keys of the ticket's earlier, finished work items, newest first. */
  previous: z.array(z.string()),
  /** Set by adopt: the work item is being rebound to this ticket from
   * another tracker, and does not name it yet (DESIGN.md, "Rebinding").
   * publish drops it once the rebind has landed. */
  adopting: z.literal(true).optional(),
  /** With adopting: the work item's journal version when it was adopted. A
   * rebind after it that did not land here abandons the adoption. */
  adoptedAt: z.number().int().nonnegative().optional(),
});
export type TicketClaim = z.infer<typeof TicketClaimSchema>;

/** The resource spec of a rebind record: one per work item adopted here. */
export const REBIND_SPEC = "rebind";

/** A rebind record's name; the work item's key is a safe name already. */
export function rebindName(workItem: string): string {
  return `${REBIND_SPEC}-${workItem}`;
}

/** Which tracker an adopted work item comes from, and to which ticket. */
export const RebindRecordSchema = z.object({
  workItem: z.string(),
  /** The tracker instance the work item reported to when it was adopted. */
  from: z.string(),
  issue: z.string(),
  display: z.string(),
  /** The externalRefs the rebind gives the work item, as JSON. */
  externalRefs: z.string(),
  at: z.string(),
});

/** What claim needs from swamp's method context. */
export type ClaimContext = DataReadingContext;

/** The ids a work item started from this ticket records. */
export function externalRefsOf(
  tracker: string,
  issue: TrackerIssue,
): Record<string, string> {
  return { [tracker]: issue.id, [`${tracker}.display`]: issue.display };
}

/**
 * The command that starts a claimed key, as claim prints it. It carries the
 * ticket's title, so the run records it; a blank title is left out. The title
 * goes as JSON (title:json=), so swamp takes it as a string whatever it holds:
 * as title=, one beginning with @ would be read as a file's path. Anyone who
 * can write a ticket writes its title, so the inputs are literal: without
 * --literal-inputs swamp would evaluate a ${{ }} in it (swamp-club #4596).
 */
export function startCommand(
  key: string,
  factory: string,
  externalRefs: Record<string, string>,
  title: string,
): string {
  const named = title.trim();
  return `swamp behavior run ${WORK_ITEM_TYPE} start ${shellQuote(key)} ` +
    "--literal-inputs " +
    `--input ${shellQuote(`factory=${factory}`)} ` +
    (named === ""
      ? ""
      : `--input ${shellQuote(`title:json=${JSON.stringify(named)}`)} `) +
    `--input ${shellQuote(`externalRefs=${JSON.stringify(externalRefs)}`)}`;
}

/**
 * The work item's run record, or null when it has not started: its own run
 * records only, as keyIsFree counts them (ownRunRecords).
 */
export async function readClaimedRun(
  ctx: ClaimContext,
  key: string,
): Promise<RunRecord | null> {
  const records = await ownRunRecords(ctx, key);
  if (records.length === 0) return null;
  const parsed = parseRun(recordObject(records[0]));
  if (!parsed.ok) {
    throw new Error(
      `work item '${key}' has a run record claim cannot read: ${
        parsed.errors.join("; ")
      }`,
    );
  }
  return parsed.value;
}

/**
 * What a claim came to, for a caller that goes on to start the work item
 * (@swamp/stagecraft/start-from-ticket reads it from the claim round's
 * record): the key and the factory to start it under when a start is due
 * (reserved, not started); the work item at work when one already holds the
 * ticket; nothing to start on a dry run.
 */
export interface ClaimOutcome {
  /** Whether the key is reserved and not started, so a start is due. */
  start: boolean;
  /** The ticket's work item key, when it has one. */
  key?: string;
  /** The factory to start it under, or the one it runs in. */
  factory?: string;
  /** The stage a work item at work is at. */
  stage?: string;
}

export interface ClaimRequest {
  tracker: string;
  issue: TrackerIssue;
  /** The index record's name for this ticket. */
  recordName: string;
  /** The factory, needed only when a new key is reserved. */
  factory?: string;
  /** The ticket's keys are this base: the ticket's id as a key. */
  base: string;
  /** What qualifies the base when another work item has it: the tracker
   * instance's name, which is also how claim knows a work item a rebind
   * moved away from this instance. */
  qualifier: string;
  /** Report the ticket's work item, or that it has none, and write nothing. */
  dryRun?: boolean;
  now: Date;
  /** Told what the claim came to, when it did not refuse. */
  report?: (outcome: ClaimOutcome) => void;
  /** The run starts the reserved key itself (start-from-ticket), so the
   * answer says so rather than printing a start command to run. */
  startsNext?: boolean;
}

/** How a claim's answer ends for a key it leaves to start: the start command
 * to run, or, when the run starts it itself, that it does. */
function startIt(
  req: Pick<ClaimRequest, "startsNext">,
  command: () => string,
): string {
  return req.startsNext === true
    ? "; this run starts it next"
    : `. Start it: ${command()}`;
}

/**
 * What a ticket's index record says of the started work item it names, on
 * tracker instance `here` (DESIGN.md, "Start from a ticket" and
 * "Rebinding"): it holds the ticket (active or finished: the caller looks at
 * its status); a rebind onto the ticket is under way; it has gone (a retarget
 * or a rebind moved it away, or an adoption was abandoned); or the record and
 * the work item disagree. claim and the index move (moveClaim) both decide
 * from it, so they give one answer.
 */
export function claimHolder(
  run: RunRecord,
  prior: TicketClaim,
  tracker: string,
  issueId: string,
  here: string,
): "holds" | "pending" | "gone" | "disagrees" {
  const rebound = run.journal.some((e) => e.type === "rebound");
  // A work item never rebound is matched by its refs alone, as before
  // rebinding existed; once rebound, by its instance too, since two
  // instances of one kind may share ticket ids.
  const holds = run.externalRefs[tracker] === issueId &&
    (run.tracker.instance === here || !rebound);
  if (holds) return "holds";
  if (prior.adopting === true) {
    // Under way while the work item is at work elsewhere and has not been
    // rebound since it was adopted; any other way, abandoned.
    const since = prior.adoptedAt ?? 0;
    const movedSince = run.journal.some((e, i) =>
      e.type === "rebound" && i + 1 > since
    );
    return run.status === "active" && run.tracker.instance !== here &&
        !movedSince
      ? "pending"
      : "gone";
  }
  const reboundAway = run.journal.some((e) =>
    e.type === "rebound" && e.from.tracker.instance === here &&
    e.from.refs[tracker] === issueId
  );
  const retargeted = run.journal.some((e) =>
    e.type === "retargeted" && e.from[tracker] === issueId
  );
  return reboundAway || retargeted ? "gone" : "disagrees";
}

/**
 * Report the ticket's work item, or reserve a key for a new one. Returns the
 * data handles written: the index record, when it was written.
 */
export async function claimTicket(
  ctx: ClaimContext,
  req: ClaimRequest,
): Promise<unknown[]> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  const { tracker, issue } = req;
  const refs = externalRefsOf(tracker, issue);
  const label = `${issue.display} (${issue.id})`;
  // A duplicate takes no work: its primary does (DESIGN.md, "Duplicates").
  const primary = primaryOf(issue);
  if (primary !== undefined) throw new Error(duplicateRefusal(issue, primary));
  const raw = await ctx.readResource(req.recordName);
  const prior = raw === null ? null : TicketClaimSchema.parse(raw);
  let previous: string[] = [];

  if (prior !== null) {
    const run = await readClaimedRun(ctx, prior.key);
    if (run === null) {
      // Reserved, never started: the same key and command again, unless the
      // reservation moves to another factory because its own no longer loads.
      if (req.factory !== undefined && req.factory !== prior.factory) {
        const unusable = await loadError(ctx, prior.factory);
        if (unusable === null) {
          throw new Error(
            `${label} is claimed as '${prior.key}' under factory ` +
              `'${prior.factory}', not '${req.factory}'; start it with ` +
              `'${prior.factory}'`,
          );
        }
        const handle = await reassignReservation(
          ctx,
          req,
          req.factory,
          prior,
          unusable,
          label,
        );
        return handle === null ? [] : [handle];
      }
      req.report?.({
        start: req.dryRun !== true,
        key: prior.key,
        factory: prior.factory,
      });
      ctx.logger.info("{summary}", {
        summary: `${label} is claimed as '${prior.key}', not started yet` +
          startIt(
            req,
            () => startCommand(prior.key, prior.factory, refs, issue.title),
          ),
        key: prior.key,
      });
      return [];
    }
    const holder = claimHolder(run, prior, tracker, issue.id, req.qualifier);
    if (holder === "pending") {
      throw new Error(
        `${label} is being taken over by '${prior.key}', which is being ` +
          `rebound here from tracker '${run.tracker.instance}'; run the ` +
          "rebind workflow again to finish it, so nothing was claimed",
      );
    }
    if (holder === "disagrees") {
      throw new Error(
        `the index names '${prior.key}' for ${label}, but that work item ` +
          `records ${tracker} '${
            run.externalRefs[tracker] ?? "(none)"
          }'; the two disagree, so nothing was claimed`,
      );
    }
    if (holder === "holds" && run.status === "active") {
      req.report?.({
        start: false,
        key: prior.key,
        factory: run.factory,
        stage: run.stage,
      });
      ctx.logger.info("{summary}", {
        summary: `${label} is already started: '${prior.key}' at stage ` +
          `'${run.stage}', under factory '${run.factory}'` +
          (req.factory === undefined || req.factory === run.factory
            ? ""
            : `; factory '${req.factory}' was not used`),
        key: prior.key,
      });
      return [];
    }
    previous = [prior.key, ...prior.previous];
  }

  if (req.dryRun === true) {
    req.report?.({ start: false });
    ctx.logger.info("{summary}", {
      summary: `${label} has no work item` +
        (previous.length === 0
          ? ""
          : ` (its last one, '${previous[0]}', has finished or moved)`) +
        "; dry run, nothing was claimed",
    });
    return [];
  }

  if (req.factory === undefined) {
    throw new Error(
      `${label} needs a new work item; pass --input factory=<factory>` +
        (prior === null ? "" : ` (its last one used '${prior.factory}')`),
    );
  }
  // Checked in full before anything is reserved, though its name is no part
  // of the key.
  await loadFactoryDefinition(ctx, req.factory);
  // The key is for reading only; externalRefs is the link.
  const key = await nextKey(ctx, req.base, req.qualifier, previous, {
    instance: ctx.definition?.name,
    record: req.recordName,
  });
  // The index first: a crash before the work item starts leaves a
  // reservation that the next claim hands back.
  const handle = await ctx.writeResource(
    TICKET_SPEC,
    req.recordName,
    {
      tracker,
      issue: issue.id,
      display: issue.display,
      key,
      factory: req.factory,
      claimedAt: req.now.toISOString(),
      previous,
    } satisfies TicketClaim,
  );
  const factory = req.factory;
  req.report?.({ start: true, key, factory });
  ctx.logger.info("{summary}", {
    summary: `${label} is claimed as '${key}'` +
      (previous.length === 0
        ? ""
        : ` (its last work item, '${previous[0]}', has finished or moved)`) +
      startIt(
        req,
        () => startCommand(key, factory, refs, issue.title),
      ),
    key,
  });
  return [handle];
}

export interface ClaimMove {
  tracker: string;
  /** The ticket a retarget or a rebind moved the work item to. */
  issue: { id: string; display: string };
  /** Its index record's name. */
  recordName: string;
  /** The work item, and the factory it runs in. */
  key: string;
  factory: string;
  now: Date;
  /** The tracker instance the index is on. */
  instance: string;
  /** adopt: mark the record as taken over by a rebind not landed yet, at
   * this journal version of the work item. */
  adopting?: { at: number };
}

/**
 * Point the ticket index of the ticket a retarget moved a work item to at
 * that work item (DESIGN.md, "Retargeting"). The old ticket's record keeps
 * the key, and claim there sees the work item has moved. Refused when the
 * new ticket already has another work item, reserved or active: one ticket
 * has one work item at a time. Returns the handles written.
 */
export async function moveClaim(
  ctx: ClaimContext,
  move: ClaimMove,
): Promise<unknown[]> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  const raw = await ctx.readResource(move.recordName);
  const prior = raw === null ? null : TicketClaimSchema.parse(raw);
  const adopting = move.adopting;
  const mark = adopting === undefined
    ? {}
    : { adopting: true as const, adoptedAt: adopting.at };
  const label = `${move.issue.display} (${move.issue.id})`;
  // This work item's already: written again only to settle the adopting
  // mark, set by adopt and dropped by the publish after the rebind.
  if (prior?.key === move.key) {
    if (
      (prior.adopting === true) === (adopting !== undefined) &&
      prior.adoptedAt === adopting?.at
    ) return [];
    const { adopting: _mark, adoptedAt: _at, ...rest } = prior;
    const handle = await ctx.writeResource(
      TICKET_SPEC,
      move.recordName,
      { ...rest, ...mark } satisfies TicketClaim,
    );
    return [handle];
  }
  let previous: string[] = [];
  if (prior !== null) {
    const run = await readClaimedRun(ctx, prior.key);
    const holder = run === null
      ? null
      : claimHolder(run, prior, move.tracker, move.issue.id, move.instance);
    if (
      run === null || holder === "pending" ||
      (holder === "holds" && run.status === "active")
    ) {
      const state = run === null
        ? "reserved"
        : holder === "pending"
        ? "being rebound there"
        : "active";
      throw new Error(
        (adopting === undefined
          ? `'${move.key}' was moved to ${label}`
          : `'${move.key}' cannot be rebound to ${label}`) +
          `, which already has work item '${prior.key}' (${state}); one ` +
          "ticket has one work item at a time, so nothing was written to it. " +
          "Finish or abandon one of them",
      );
    }
    previous = [prior.key, ...prior.previous];
  }
  const handle = await ctx.writeResource(
    TICKET_SPEC,
    move.recordName,
    {
      tracker: move.tracker,
      issue: move.issue.id,
      display: move.issue.display,
      key: move.key,
      factory: move.factory,
      claimedAt: move.now.toISOString(),
      previous,
      ...mark,
    } satisfies TicketClaim,
  );
  ctx.logger.info("{summary}", {
    summary: `${label} is now '${move.key}''s ticket in the index`,
  });
  return [handle];
}

/**
 * The key for a ticket's next work item: the base for its first, `<base>-<n>`
 * for its nth (DESIGN.md, "Keys are stagecraft's"). When another work item
 * already has that name, or another ticket's index record in this
 * repository has reserved it, the tracker instance's name qualifies it
 * (`abc-12-linear`), and a ticket whose earlier key was qualified keeps the
 * qualifier, so one ticket's keys stay one family. Refused when the
 * qualified key is taken too. `self` is this ticket's own index record,
 * which never reserves a key against it.
 */
export async function nextKey(
  ctx: ClaimContext & QueryingContext,
  base: string,
  qualifier: string,
  previous: readonly string[],
  self?: { instance?: string; record: string },
): Promise<string> {
  const n = previous.length + 1;
  const qualified = nthKey(base, 1, qualifier);
  // A base that already fills the key's length leaves no room to qualify.
  const keepsQualifier = qualified !== base &&
    previous.some((k) =>
      k === qualified || new RegExp(`^${qualified}-[0-9]+$`).test(k)
    );
  const reserved = await reservedKeys(ctx, self);
  const free = async (key: string) =>
    !reserved.has(key) && await keyIsFree(ctx, key);
  const plain = nthKey(base, n);
  if (!keepsQualifier && await free(plain)) return plain;
  const key = nthKey(base, n, qualifier);
  if (await free(key)) return key;
  throw new Error(
    `the keys '${plain}' and '${key}' are both taken by other work items, ` +
      "so nothing was claimed; two trackers with the same prefix reached the " +
      "same id. Give one of them another prefix (its prefix global argument)",
  );
}

/**
 * The keys other tickets' index records in this repository name, on any
 * tracker instance: reserved and not started yet, or started (those a run
 * record takes anyway). Without it, two trackers sharing a prefix could
 * both reserve one plain key before either starts. A context that cannot
 * query gives none, as before; so does a query that fails, which is logged.
 */
async function reservedKeys(
  ctx: ClaimContext & QueryingContext,
  self?: { instance?: string; record: string },
): Promise<Set<string>> {
  if (ctx.queryData === undefined) return new Set();
  let rows: ModelDataRecord[];
  try {
    rows = await ticketIndexRecords(ctx);
  } catch (error) {
    ctx.logger.info("{warning}", {
      warning: `could not read the other tickets' reserved keys (${
        error instanceof Error ? error.message : String(error)
      }); only work items that started count as taken`,
    });
    return new Set();
  }
  const keys = new Set<string>();
  for (const row of rows) {
    if (row.modelName === self?.instance && row.name === self?.record) continue;
    const key = recordObject(row)?.key;
    if (typeof key === "string") keys.add(key);
  }
  return keys;
}

/** Why a factory does not load, or null when it does. */
async function loadError(
  ctx: ClaimContext,
  factory: string,
): Promise<string | null> {
  try {
    await loadFactoryDefinition(ctx, factory);
    return null;
  } catch (error) {
    return (error instanceof Error ? error.message : String(error))
      .split("\n")[0];
  }
}

/**
 * Move a reservation that never started to another factory, because its own
 * no longer loads. The key stays: the failed start may have left a
 * definition under it, which a fresh key would orphan. Returns the handle
 * written, or null on a dry run.
 */
async function reassignReservation(
  ctx: ClaimContext,
  req: ClaimRequest,
  factory: string,
  prior: TicketClaim,
  unusable: string,
  label: string,
): Promise<unknown | null> {
  if (ctx.writeResource === undefined) {
    throw new Error("this method context has no writeResource");
  }
  await loadFactoryDefinition(ctx, factory);
  const because = `its reserved factory '${prior.factory}' no longer loads ` +
    `(${unusable})`;
  if (req.dryRun === true) {
    req.report?.({ start: false, key: prior.key, factory: prior.factory });
    ctx.logger.info("{summary}", {
      summary: `${label} is claimed as '${prior.key}', not started yet; ` +
        `${because}, so a claim would move it to factory '${factory}'. ` +
        "Dry run, nothing was claimed",
      key: prior.key,
    });
    return null;
  }
  const handle = await ctx.writeResource(
    TICKET_SPEC,
    req.recordName,
    {
      ...prior,
      display: req.issue.display,
      factory,
      claimedAt: req.now.toISOString(),
    } satisfies TicketClaim,
  );
  req.report?.({ start: true, key: prior.key, factory });
  ctx.logger.info("{summary}", {
    summary: `${label} is claimed as '${prior.key}', now under factory ` +
      `'${factory}': ${because}` +
      startIt(
        req,
        () =>
          startCommand(
            prior.key,
            factory,
            externalRefsOf(req.tracker, req.issue),
            req.issue.title,
          ),
      ),
    key: prior.key,
  });
  return handle;
}
