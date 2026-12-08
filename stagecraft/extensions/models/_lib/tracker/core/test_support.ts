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

import {
  advanceMethod,
  contextStore,
  decide,
  DEFINITION_SCHEMA_VERSION,
  dispatch,
  expectNow,
  type FakeSwamp,
  grantOverrideMethod,
  type ProductKind,
  rebindMethod,
  recordProductMethod,
  retargetMethod,
  startWorkItem,
  testEnv,
  TRACKER_KINDS,
} from "../../engine/tracker_testing.ts";

// ---------------------------------------------------------------------------
// Shared fixtures for the tracker's tests. Not used by production code.
// ---------------------------------------------------------------------------

// --- a work item to publish -----------------------------------------------------

/** The work item the publish tests publish. */
export const TRACKED_ITEM = "tracked-abcdefgh";

/**
 * write -> review -> done, with tracker status keys: write is in_progress,
 * review is in_review, done is shipped; review's ship exit needs an
 * approval, and again goes back to write.
 */
export function trackedDefinition(): Record<string, unknown> {
  return {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "write",
        initial: true,
        tracker: { status: "in_progress" },
        transitions: [{ name: "submit", to: "review" }],
      },
      {
        id: "review",
        tracker: { status: "in_review" },
        transitions: [
          {
            name: "ship",
            to: "done",
            gates: [{
              type: "human-approval",
              config: { id: "ship-approval" },
            }],
          },
          { name: "again", to: "write", manual: true },
        ],
      },
      { id: "done", terminal: true, tracker: { status: "shipped" } },
    ],
  };
}

/**
 * trackedDefinition with products and tracker entries: write records
 * a note (noted the first cycle, note_revised after, setting the type from
 * it), review records a result (passed or failed by its status) and its
 * ship-approval is an entry; done says finished. write has no status key,
 * so its enter entry names its own.
 */
export function entriesDefinition(): Record<string, unknown> {
  const doc = trackedDefinition() as {
    stages: Record<string, unknown>[];
  };
  const [write, review, done] = doc.stages;
  delete write.tracker;
  write.artifacts = [{
    name: "note",
    schema: {
      type: "object",
      required: ["text"],
      properties: { text: { type: "string" }, type: { type: "string" } },
    },
  }];
  write.tracker = {
    entries: [
      {
        on: "enter",
        step: "work_started",
        emoji: "\u{1F50D}",
        summary: "Work started",
        status: "open",
      },
      {
        on: { record: "note" },
        cycle: "first",
        step: "noted",
        emoji: "\u{1F4DD}",
        summary: "Noted: {{text}}",
        status: "triaged",
        verbose: true,
        setsType: "type",
      },
      {
        on: { record: "note" },
        cycle: "later",
        step: "note_revised",
        emoji: "\u{1F504}",
        summary: "Revised: {{text}}",
      },
    ],
  };
  review.evidence = [{
    name: "result",
    schema: {
      type: "object",
      required: ["status"],
      properties: { status: { enum: ["passed", "failed"] } },
    },
  }];
  review.tracker = {
    status: "in_review",
    entries: [
      { on: "enter", step: "review_started", emoji: "x", summary: "Review" },
      {
        on: { record: "result" },
        match: { status: "passed" },
        step: "passed",
        emoji: "x",
        summary: "Passed",
      },
      {
        on: { record: "result" },
        match: { status: "failed" },
        step: "failed",
        emoji: "x",
        summary: "Failed",
      },
      {
        on: { approve: "ship-approval" },
        step: "ship_approved",
        emoji: "x",
        summary: "Ship approved",
        status: "shipped",
      },
    ],
  };
  done.tracker = {
    status: "shipped",
    entries: [{ on: "enter", step: "finished", emoji: "x", summary: "Done" }],
  };
  return doc;
}

/** entriesDefinition with a pull request url on the note, which both of
 * write's note entries link. */
export function linkingDefinition(): Record<string, unknown> {
  const doc = entriesDefinition() as {
    stages: {
      artifacts: { schema: { properties: Record<string, unknown> } }[];
      tracker: { entries: Record<string, unknown>[] };
    }[];
  };
  const [write] = doc.stages;
  write.artifacts[0].schema.properties.url = { type: "string" };
  for (const entry of write.tracker.entries.slice(1)) entry.linkPr = "url";
  return doc;
}

/**
 * trackedDefinition with a duplicate mark on write: it records duplicate-of
 * (the primary's stable id), and approving duplicate-confirmation marks the
 * ticket a duplicate of it. The duplicate exit, behind that gate, ends the
 * work item at the terminal duplicate stage, whose status key is closed.
 */
export function duplicateDefinition(): Record<string, unknown> {
  const doc = trackedDefinition() as {
    stages: Record<string, unknown>[];
  };
  const [write] = doc.stages;
  write.artifacts = [{
    name: "duplicate-of",
    schema: {
      type: "object",
      required: ["primary"],
      properties: { primary: { type: "string" } },
    },
  }];
  write.tracker = {
    status: "in_progress",
    duplicate: {
      on: { approve: "duplicate-confirmation" },
      record: "duplicate-of",
      field: "primary",
    },
  };
  write.transitions = [
    { name: "submit", to: "review" },
    {
      name: "duplicate",
      to: "duplicate",
      gates: [{
        type: "human-approval",
        config: { id: "duplicate-confirmation" },
      }],
    },
  ];
  doc.stages.push({
    id: "duplicate",
    terminal: true,
    tracker: { status: "closed" },
  });
  return doc;
}

/** Who a tracked item's decision is made as: the caller's principal ("" for
 * none) and the person it acts for. */
export interface DecidedAs {
  initiatedBy: string;
  onBehalfOf?: string;
}

/**
 * A work item started on trackedDefinition in the fake swamp, with the
 * given externalRefs, and a way to move it on as a person would. Its factory
 * is bound to the tracker instance `tracker` ("tracker" by default, the
 * instance the tests publish from); a tracker name that is a kind is written
 * into the definition, so the fake gives the instance that kind's type.
 */
export async function trackedItem(
  swamp: FakeSwamp,
  externalRefs: Record<string, string>,
  definition: Record<string, unknown> = trackedDefinition(),
  options: { tracker?: string; kind?: string } = {},
) {
  const env = testEnv();
  const kind = options.kind;
  swamp.factory(
    "tracked-factory",
    kind !== undefined && (TRACKER_KINDS as readonly string[]).includes(kind)
      ? { ...definition, tracker: { kind } }
      : definition,
    { tracker: options.tracker ?? "tracker" },
  );
  // A decision may be made as another caller: `initiatedBy` "" is a caller
  // with no principal, such as a poller, and onBehalfOf the person it names.
  const ctx = (initiatedBy?: string) =>
    swamp.context(TRACKED_ITEM, initiatedBy);
  await startWorkItem(
    ctx(),
    { factory: "tracked-factory", externalRefs },
    env,
  );
  const expected = async () => {
    const now = await expectNow(contextStore(ctx()));
    return {
      expectedStage: now.stage,
      expectedCycle: now.cycle,
      expectedEra: now.era,
    };
  };
  return {
    advance: async (transition: string) =>
      await advanceMethod(
        ctx(),
        { transition, confirm: true, ...(await expected()) },
        env,
      ),
    approve: async (gateId: string, as?: DecidedAs) =>
      await decide(ctx(as?.initiatedBy), "approve", {
        gateId,
        ...(as?.onBehalfOf === undefined ? {} : { onBehalfOf: as.onBehalfOf }),
        ...(await expected()),
      }, env),
    dispatch: async () => await dispatch(ctx(), await expected(), env),
    decline: async (gateId: string) =>
      await decide(ctx(), "decline", { gateId, ...(await expected()) }, env),
    record: async (
      kind: ProductKind,
      name: string,
      payload: Record<string, unknown>,
    ) =>
      await recordProductMethod(
        ctx(),
        kind,
        { name, payload, ...(await expected()) },
        env,
      ),
    /** A dispatch: true when recorded, false when refused at the stage's
     * dispatch cap (which parks the work item); any other failure throws. */
    tryDispatch: async () =>
      await dispatch(ctx(), await expected(), env).then(
        () => true,
        (error: Error) => {
          if (!error.message.startsWith("runaway loop suspected")) throw error;
          return false;
        },
      ),
    grantDispatch: async (as?: DecidedAs) =>
      await grantOverrideMethod(
        ctx(as?.initiatedBy),
        {
          kind: "dispatch",
          ...(as?.onBehalfOf === undefined
            ? {}
            : { onBehalfOf: as.onBehalfOf }),
          ...(await expected()),
        },
        env,
      ),
    retarget: async (externalRefs: Record<string, string>, reason = "moved") =>
      await retargetMethod(
        ctx(),
        { externalRefs, reason, ...(await expected()) },
        env,
      ),
    rebind: async (
      tracker: string,
      externalRefs: Record<string, string>,
      reason = "moved tracker",
    ) =>
      await rebindMethod(
        ctx(),
        { tracker, externalRefs, reason, ...(await expected()) },
        env,
      ),
  };
}
