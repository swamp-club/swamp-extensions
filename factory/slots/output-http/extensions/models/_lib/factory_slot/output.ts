// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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

import { z } from "npm:zod@4.6.7";
import { valuesNamed } from "../factory/answer.ts";
import type {
  ItemContext,
  ReadContext,
  RecordsContext,
  ResourceHandle,
  WriteContext,
} from "../factory/context.ts";
import {
  errorCodeOf,
  FactoryError,
  type FactoryErrorCode,
  withoutErrorCode,
} from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import { ledgerInstanceName } from "../factory/subject.ts";

const LEDGER = "outputs";
const PAUSED = "paused-main";
const MOST_REASON = 300;
/** The most requests one delivery makes: update, find, create, update. */
const REQUESTS = 4;
/** For the ledger to answer, before the first of them. */
const ANSWER_SECONDS = 5;
/** Swamp gives up on a lock after 60 seconds, so a delivery ends before. */
export const LONGEST_REQUEST_SECONDS = 10;
const LONGEST_PAUSE_SECONDS = 86_400;

export const DeliverArguments = z.object({
  item: z.string().min(1),
  purpose: z.string().regex(
    /^[a-z][a-z0-9_]*$/,
    "lowercase letters, digits and underscores",
  ),
});
export type DeliverArguments = z.infer<typeof DeliverArguments>;

/** What a target is given to make an object from. */
export interface Desired {
  readonly content: Record<string, unknown>;
  /**
   * The same for every try at one object, and for its updates: a key for a
   * target that takes one, or a text to find it by.
   */
  readonly marker: string;
}

/** How a request went. */
export type Answer =
  /**
   * Done. A create must say the object's id, and find the one it found. After a
   * create without one a person looks, and `reason` tells them why.
   */
  | { readonly is: "done"; readonly id?: string; readonly reason?: string }
  /** The object to update is not there any more. */
  | { readonly is: "gone" }
  /** Find looked, and there is none. */
  | { readonly is: "none" }
  /** It may work another time. */
  | {
    readonly is: "later";
    readonly reason: string;
    /** The target said to wait this long. */
    readonly seconds?: number;
    /** False only when it is certain that nothing was made. */
    readonly mayHaveLanded: boolean;
  }
  /** Trying again cannot help. Nothing was made. */
  | { readonly is: "refused"; readonly reason: string };

/** What an object at the target shows, next to what it should. */
export interface Seen {
  /** Anything that is not certain is unknown. */
  readonly is: "same" | "different" | "gone" | "unknown";
  readonly reason?: string;
  /** The target said to wait. */
  readonly seconds?: number;
}

/** What an output does to its target. Each makes one request. */
export interface Target {
  /** The most seconds one request takes. */
  readonly requestSeconds: number;
  create(desired: Desired): Promise<Answer>;
  update(desired: Desired, id: string): Promise<Answer>;
  /** Looks for an object by its marker, where the target can. */
  find?(desired: Desired): Promise<Answer>;
  /** Compares the object with what it should show. Changes nothing. */
  read?(desired: Desired, id: string): Promise<Seen>;
  /**
   * Without `find`, what to do when an object may have been made and nobody
   * knows: make another, or ask a person.
   */
  readonly whenUnsure?: "resend" | "person";
}

export const DeliverySchema = z.object({
  item: z.string(),
  purpose: z.string(),
  result: z.enum([
    "created",
    "updated",
    "recreated",
    "found",
    "failed",
    "refused",
    "nothing",
  ]),
  id: z.string().optional(),
  reason: z.string().optional(),
  at: z.string(),
});
export type Delivery = z.infer<typeof DeliverySchema>;

const PausedSchema = z.object({ until: z.string() });

/** The resource specs to spread into the output's own. */
export const outputResources = {
  delivery: {
    ...kept("How the last delivery for a purpose went", DeliverySchema),
    garbageCollection: 10,
  },
  paused: {
    ...kept("When the target can be asked again", PausedSchema),
    garbageCollection: 5,
  },
};

/** What `begin` of the outputs ledger answers. */
const AttemptSchema = z.union([
  z.object({ go: z.literal(false), why: z.string() }),
  z.object({
    go: z.literal(true),
    number: z.number().int(),
    content: z.record(z.string(), z.unknown()),
    id: z.string().nullable(),
    /** For an object that is made now, and for the one there is. */
    marker: z.string().min(1),
    ownMarker: z.string().nullable(),
    /** Whatever has this marker is this purpose's; older ledgers can't say. */
    unique: z.boolean().optional(),
    unsure: z.boolean(),
    /** How the attempt went that makes it unsure, where the ledger knows. */
    because: z.string().optional(),
  }),
]);

/** What `inspect` of the outputs ledger answers. */
const InspectionSchema = z.union([
  z.object({ go: z.literal(false), why: z.string() }),
  z.object({
    go: z.literal(true),
    revision: z.number().int(),
    content: z.record(z.string(), z.unknown()),
    id: z.string(),
    marker: z.string(),
  }),
]);

export type OutputContext =
  & ItemContext
  & ReadContext
  & RecordsContext
  & WriteContext;

async function callLedger(
  context: OutputContext,
  item: string,
  method: string,
  args: Record<string, unknown>,
): Promise<ResourceHandle[]> {
  const ledger = ledgerInstanceName(item, LEDGER);
  if (!context.runModel) {
    throw new FactoryError(
      "item_call_failed",
      "An output must run where it can call the item's ledger",
    );
  }
  const result = await context.runModel({
    definition: ledger,
    method,
    arguments: args,
  });
  if (result.ok) return result.resources;
  const { message } = result.error;
  const code: FactoryErrorCode = errorCodeOf(message) === "not_allowed"
    ? "not_allowed"
    : "item_call_failed";
  throw new FactoryError(
    code,
    `"${ledger}" refused ${method}: ${withoutErrorCode(message)}`,
  );
}

/** What came of the requests, for the ledger to record. */
interface Outcome {
  readonly result: Exclude<Delivery["result"], "nothing">;
  /** The object there is, also when a later request failed. */
  readonly id?: string;
  readonly unsure: boolean;
  readonly reason?: string;
  readonly seconds?: number;
  readonly pause?: boolean;
}

/** What stands in for a request that would end after the attempt's time. */
const TOO_LATE: Answer = {
  is: "later",
  reason:
    "the time for this attempt was up before it was done, so no more was sent",
  mayHaveLanded: false,
};

/**
 * The same target, which is asked nothing once a request could end too late.
 * A machine can sleep in the middle of a run. By the time it wakes up, a person
 * may have looked for the object, and another attempt may be under way. It has
 * no `read`, which changes nothing and has no attempt.
 */
function within(target: Target, until: number): Target {
  const inTime = (ask: () => Promise<Answer>) =>
    Date.now() + target.requestSeconds * 1000 > until
      ? Promise.resolve(TOO_LATE)
      : ask();
  return {
    requestSeconds: target.requestSeconds,
    whenUnsure: target.whenUnsure,
    create: (desired) => inTime(() => target.create(desired)),
    update: (desired, id) => inTime(() => target.update(desired, id)),
    ...(target.find
      ? { find: (desired: Desired) => inTime(() => target.find!(desired)) }
      : {}),
  };
}

const UNEXPECTED = "the output gave an answer that means nothing here";

/** Makes the object show what is wanted, with as few requests as it can. */
async function reconcile(
  target: Target,
  desired: Desired,
  current: { id: string; marker: string } | null,
  wasUnsure: boolean,
  isUnique: boolean,
  because = "an attempt was cut off",
): Promise<Outcome> {
  /** A failure, and whether an object may be out there unknown. */
  const failed = (
    answer: Answer,
    { id, unsure }: { id?: string; unsure: boolean },
  ): Outcome =>
    answer.is === "later"
      ? {
        result: "failed",
        id,
        unsure,
        reason: answer.reason,
        seconds: answer.seconds,
        // The target is well: it was not asked.
        pause: answer !== TOO_LATE,
      }
      : {
        result: "refused",
        id,
        unsure,
        reason: answer.is === "refused" ? answer.reason : UNEXPECTED,
      };

  if (current) {
    const { id, marker } = current;
    const answer = await target.update({ ...desired, marker }, id);
    if (answer.is === "done") {
      return { result: "updated", id: answer.id ?? id, unsure: false };
    }
    if (answer.is !== "gone") return failed(answer, { unsure: wasUnsure });
  }

  if (target.find && (wasUnsure || isUnique)) {
    // Also the first time: on a shared datastore, a clone that was killed may
    // have made it, and what it recorded never got here. Not for a marker that
    // another factory may have too, since its object would be written over.
    const answer = await target.find(desired);
    // It found one and cannot say which, so there is one that nobody knows.
    if (answer.is === "done" && !answer.id) {
      return failed(answer, { unsure: true });
    }
    // A target can still list what it has just called gone.
    if (answer.is === "done" && answer.id && answer.id !== current?.id) {
      const updated = await target.update(desired, answer.id);
      return updated.is === "done"
        ? { result: "found", id: updated.id ?? answer.id, unsure: false }
        : failed(updated, { id: answer.id, unsure: false });
    }
    // Only an answer that says there is none may lead to another object.
    if (answer.is !== "none" && answer.is !== "done") {
      return failed(answer, { unsure: wasUnsure });
    }
  } else if (wasUnsure && target.whenUnsure !== "resend") {
    return {
      result: "refused",
      unsure: true,
      reason:
        `${because}, so there may be an object. Look for it, then use retry with its id, or with looked if there is none`,
    };
  }

  const made = await target.create(desired);
  if (made.is === "later") {
    return failed(made, { unsure: wasUnsure || made.mayHaveLanded });
  }
  if (made.is !== "done") return failed(made, { unsure: wasUnsure });
  if (!made.id) {
    return {
      result: "refused",
      unsure: true,
      reason: made.reason ??
        "the target made an object and its answer has no id",
    };
  }
  const result = current ? "recreated" : "created";
  if (!wasUnsure) return { result, id: made.id, unsure: false };
  // A target that knows the marker answers with the object the lost attempt
  // made, which shows what was wanted then.
  const updated = await target.update(desired, made.id);
  return updated.is === "done"
    ? { result, id: updated.id ?? made.id, unsure: false }
    : failed(updated, { id: made.id, unsure: false });
}

const cut = (reason: string) => {
  const characters = [...reason];
  return characters.length <= MOST_REASON
    ? reason
    : `${characters.slice(0, MOST_REASON).join("")}...`;
};

/**
 * Runs `deliver` for an output. The ledger has the attempt on record before
 * anything is sent. A delivery that fails is recorded, and this returns: it
 * throws only when the ledger could not be told, so nothing fails in silence.
 *
 * `refusal` says why nothing may be sent at all, such as settings that are not
 * the ones it was opened with.
 */
export async function runDeliver(
  context: OutputContext,
  { item, purpose }: DeliverArguments,
  target: Target,
  refusal?: string,
): Promise<{ dataHandles: ResourceHandle[] }> {
  const finish = async (
    delivery: Omit<Delivery, "item" | "purpose" | "at">,
  ) => ({
    dataHandles: [
      await context.writeResource("delivery", `delivery-${item}-${purpose}`, {
        item,
        purpose,
        ...delivery,
        at: new Date().toISOString(),
      }),
    ],
  });
  // One that is damaged holds nothing back: that costs a request at most.
  const paused = PausedSchema.safeParse(await context.readResource(PAUSED));
  if (paused.success && !refusal) {
    const { until } = paused.data;
    if (Date.now() < +new Date(until)) {
      return finish({
        result: "nothing",
        reason: `the target is not asked before ${until}`,
      });
    }
  }
  const budgetSeconds = target.requestSeconds * REQUESTS + ANSWER_SECONDS;
  // By this machine's own clock, since the ledger's can be another's. Taken
  // before the ledger takes its own, which ends later: what was sent last must
  // have landed before anybody else may act.
  const until = Date.now() + budgetSeconds * 1000;
  const begun = await callLedger(context, item, "begin", {
    purpose,
    budgetSeconds,
  });
  const attempt = AttemptSchema.safeParse(
    await valuesNamed(
      context,
      ledgerInstanceName(item, LEDGER),
      begun,
      `attempt-${purpose}`,
    ),
  );
  if (!attempt.success) {
    throw new FactoryError(
      "data_invalid",
      `The outputs ledger of "${item}" did not say what to deliver`,
    );
  }
  if (!attempt.data.go) {
    return finish({ result: "nothing", reason: attempt.data.why });
  }
  const { number, content, id, marker, ownMarker, unique, unsure, because } =
    attempt.data;
  const own = id === null ? null : { id, marker: ownMarker ?? marker };
  const outcome: Outcome = refusal !== undefined
    ? { result: "refused", unsure, reason: refusal }
    : await reconcile(
      within(target, until),
      { content, marker },
      own,
      unsure,
      unique === true,
      because,
    );
  const reason = outcome.reason === undefined ? {} : {
    reason: cut(outcome.reason),
  };
  const seconds = Math.min(outcome.seconds ?? 0, LONGEST_PAUSE_SECONDS);
  const retryAt = new Date(Date.now() + seconds * 1000).toISOString();
  // The object first: a pause that is lost costs one more request.
  await callLedger(context, item, "record", {
    purpose,
    number,
    outcome: ["failed", "refused"].includes(outcome.result)
      ? outcome.result
      : "delivered",
    ...(outcome.id === undefined ? {} : { id: outcome.id }),
    unsure: outcome.unsure,
    ...reason,
    ...(seconds > 0 ? { retryAt } : {}),
  });
  if (outcome.pause) {
    const until = seconds > 0
      ? retryAt
      : new Date(Date.now() + 60_000).toISOString();
    await context.writeResource("paused", PAUSED, { until });
  }
  return finish({
    result: outcome.result,
    ...(outcome.id === undefined ? {} : { id: outcome.id }),
    ...reason,
  });
}

/**
 * Runs `reconcile` for an output: asks the target what a delivered object
 * shows, and tells the ledger, which keeps the report. It sends nothing that
 * makes or changes an object. With `restore` the next delivery edits this one.
 */
export async function runReconcile(
  context: OutputContext,
  { item, purpose }: DeliverArguments,
  target: Target,
  { restore, refusal }: { restore: boolean; refusal?: string },
): Promise<{ dataHandles: ResourceHandle[] }> {
  const inspection = InspectionSchema.safeParse(
    await valuesNamed(
      context,
      ledgerInstanceName(item, LEDGER),
      await callLedger(context, item, "inspect", { purpose }),
      `inspection-${purpose}`,
    ),
  );
  if (!inspection.success) {
    throw new FactoryError(
      "data_invalid",
      `The outputs ledger of "${item}" did not say what to compare`,
    );
  }
  if (!inspection.data.go) return { dataHandles: [] };
  const { revision, content, id, marker } = inspection.data;
  const look = async (): Promise<Seen> => {
    if (refusal !== undefined) return { is: "unknown", reason: refusal };
    if (!target.read) {
      return { is: "unknown", reason: "the settings have no read" };
    }
    const paused = PausedSchema.safeParse(await context.readResource(PAUSED));
    if (paused.success && Date.now() < +new Date(paused.data.until)) {
      const { until } = paused.data;
      return {
        is: "unknown",
        reason: `the target is not asked before ${until}`,
      };
    }
    return await target.read({ content, marker }, id);
  };
  const { is: found, reason, seconds } = await look();
  // First, so it holds also when the ledger cannot be told.
  if (seconds !== undefined && seconds > 0) {
    const wait = Math.min(seconds, LONGEST_PAUSE_SECONDS) * 1000;
    await context.writeResource("paused", PAUSED, {
      until: new Date(Date.now() + wait).toISOString(),
    });
  }
  await callLedger(context, item, "inspected", {
    purpose,
    revision,
    found,
    restore,
    ...(reason === undefined ? {} : { reason: cut(reason) }),
  });
  return { dataHandles: [] };
}
