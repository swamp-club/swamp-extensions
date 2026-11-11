/**
 * The Swampify offer, written by the skill through three methods
 * (swamp-club#4642): `offer` records what the user's agent made of the top
 * candidates, `pick` records the user's choice (or that they declined), and
 * `built` records what the getting-started flow built from the pick.
 *
 * The offer item is core's contract (`SwampifyOfferV1`). Zod cannot see the
 * candidate set an offer is built from, so `offer` checks that link here: the
 * set must be stored on the same behavior and readable, and every candidate
 * the offer names must be in it. Every write goes back through the
 * contract's reader, so nothing it refuses is stored.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  readSwampifyCandidateSet,
  readSwampifyOffer,
  SWAMPIFY_CANDIDATES_DATA_NAME,
  SWAMPIFY_LIMITS,
  SWAMPIFY_OFFER_DATA_NAME,
  SWAMPIFY_OFFER_TYPE_TAG,
  type SwampifyOffer,
  SwampifyOfferOptionSchema,
  swampifyOfferTags,
  swampifyOptionId,
  SwampifyReadingHarnessSchema,
  SwampifyTargetSchema,
} from "../contract/swampify.ts";
import type { DataHandle, ImportContext } from "../importer.ts";

/** The offer resource's spec name on the model. */
export const OFFER_SPEC = "swampifyOffer";

/** An option as the skill passes it: the method derives its id. */
const OptionArgSchema = SwampifyOfferOptionSchema.omit({ id: true });

/**
 * One candidate that was read and not offered. Strictness, the reason enum
 * and the `into` rules are the contract's; they are checked again when the
 * whole offer is read back.
 */
const ConsideredArgSchema = z.strictObject({
  candidateId: z.string(),
  reason: z.enum(["not-a-chore", "merged", "low-value"]),
  into: z.string().optional(),
});

/** Arguments of the offer method. */
export const OfferArgsSchema = z.object({
  harness: SwampifyReadingHarnessSchema.describe(
    "The harness that read the example sessions: claude-code or codex",
  ),
  model: z.string().min(1).regex(/^\S+$/).describe(
    "The model the user chose for the reading, as the harness names it",
  ),
  sessions: z.number().int().nonnegative().describe(
    "How many example sessions were read, across all candidates",
  ),
  options: z.array(OptionArgSchema).min(1).max(SWAMPIFY_LIMITS.options)
    .describe(
      "One to five options, best first: a name, a one-line why, what it becomes (behavior or workflow), an optional registry type and outline, and the candidate ids it stands for",
    ),
  considered: z.array(ConsideredArgSchema).max(SWAMPIFY_LIMITS.candidates)
    .default([]).describe(
      "Candidates that were read and not offered, each with a reason: not-a-chore, low-value, or merged with the candidate it was folded into",
    ),
});

export type OfferArgs = z.infer<typeof OfferArgsSchema>;

/** Arguments of the pick method: one option, or decline. */
export const PickArgsSchema = z.object({
  optionId: z.string().optional().describe(
    "The id of the option the user picked, from the offer",
  ),
  decline: z.boolean().default(false).describe(
    "The user picked none of the options",
  ),
}).refine((args) => (args.optionId !== undefined) !== args.decline, {
  message: "Pass optionId or decline=true, not both",
});

export type PickArgs = z.infer<typeof PickArgsSchema>;

/** Arguments of the built method: what was built from the pick. */
export const BuiltArgsSchema = SwampifyTargetSchema.extend({}).describe(
  "The behavior or workflow the picked option became",
);

export type BuiltArgs = z.infer<typeof BuiltArgsSchema>;

/** What the offer methods need besides the context. */
export interface OfferSettings {
  readonly now: Date;
  readonly writerVersion: string;
}

async function write(
  ctx: ImportContext,
  offer: SwampifyOffer,
): Promise<{ dataHandles: DataHandle[] }> {
  const read = readSwampifyOffer(offer);
  if (read.kind !== "record") {
    throw new Error(`The offer does not meet the contract: ${read.note}`);
  }
  const handle = await ctx.writeResource(
    OFFER_SPEC,
    SWAMPIFY_OFFER_DATA_NAME,
    read.record as unknown as Record<string, unknown>,
    {
      tags: {
        type: SWAMPIFY_OFFER_TYPE_TAG,
        ...swampifyOfferTags(read.record),
      },
    },
  );
  return { dataHandles: [handle] };
}

/**
 * Writes a new offer, in state offered, built from the candidate set stored
 * on the same behavior.
 */
export async function writeOffer(
  ctx: ImportContext,
  args: OfferArgs,
  settings: OfferSettings,
): Promise<{ dataHandles: DataHandle[]; offer: SwampifyOffer }> {
  const stored = await ctx.readResource(SWAMPIFY_CANDIDATES_DATA_NAME);
  if (stored === null) {
    throw new Error(
      "No candidate set on this behavior: run assess first, then offer from what it found.",
    );
  }
  const set = readSwampifyCandidateSet(stored);
  if (set.kind !== "record") {
    throw new Error(`The candidate set cannot be read: ${set.note}`);
  }
  const known = new Set(set.record.candidates.map((c) => c.id));
  const named = [
    ...args.options.flatMap((o) => o.candidateIds),
    ...args.considered.map((c) => c.candidateId),
  ];
  const unknown = named.filter((id) => !known.has(id));
  if (unknown.length > 0) {
    throw new Error(
      `${unknown.length} candidate id(s) are not in the stored candidate set (generated ${set.record.generatedAt}): ${
        [...new Set(unknown)].join(", ")
      }. Offer only candidates from the latest assess.`,
    );
  }
  const previous = await ctx.readResource(SWAMPIFY_OFFER_DATA_NAME);
  const before = previous === null ? undefined : readSwampifyOffer(previous);
  if (
    before?.kind === "record" &&
    (before.record.state.kind === "picked" ||
      before.record.state.kind === "built")
  ) {
    ctx.logger.warn(
      `Replacing an offer that was ${before.record.state.kind}; the earlier offer stays in this item's version history.`,
    );
  }
  const now = settings.now.toISOString();
  const options = await Promise.all(args.options.map(async (o) => ({
    id: await swampifyOptionId(o.candidateIds),
    ...o,
  })));
  const offer = {
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
    writerVersion: settings.writerVersion,
    candidateSet: { generatedAt: set.record.generatedAt },
    reading: {
      harness: args.harness,
      model: args.model,
      candidates: new Set(named).size,
      sessions: args.sessions,
    },
    options,
    considered: args.considered,
    state: { kind: "offered" },
  } as SwampifyOffer;
  const { dataHandles } = await write(ctx, offer);
  return { dataHandles, offer };
}

async function stored(ctx: ImportContext): Promise<SwampifyOffer> {
  const content = await ctx.readResource(SWAMPIFY_OFFER_DATA_NAME);
  if (content === null) {
    throw new Error("No offer on this behavior: run offer first.");
  }
  const read = readSwampifyOffer(content);
  if (read.kind !== "record") {
    throw new Error(`The stored offer cannot be read: ${read.note}`);
  }
  return read.record;
}

/**
 * Records the user's pick, or that they declined. A built offer can be
 * picked again, which is how the next option is taken after a first build;
 * the earlier state stays in the item's version history.
 */
export async function pickOption(
  ctx: ImportContext,
  args: PickArgs,
  settings: OfferSettings,
): Promise<{ dataHandles: DataHandle[]; offer: SwampifyOffer }> {
  const offer = await stored(ctx);
  const now = settings.now.toISOString();
  let state: SwampifyOffer["state"];
  if (args.decline) {
    if (offer.state.kind === "built") {
      throw new Error(
        "This offer's pick was already built; pick another option or leave it as it is.",
      );
    }
    state = { kind: "declined", declinedAt: now };
  } else {
    if (!offer.options.some((o) => o.id === args.optionId)) {
      throw new Error(
        `No option ${args.optionId} in the offer; its options are ${
          offer.options.map((o) => o.id).join(", ")
        }.`,
      );
    }
    state = { kind: "picked", optionId: args.optionId!, pickedAt: now };
  }
  const next = { ...offer, updatedAt: now, state };
  const { dataHandles } = await write(ctx, next);
  return { dataHandles, offer: next };
}

/** Records what the picked option became, keeping when it was picked. */
export async function markBuilt(
  ctx: ImportContext,
  args: BuiltArgs,
  settings: OfferSettings,
): Promise<{ dataHandles: DataHandle[]; offer: SwampifyOffer }> {
  const offer = await stored(ctx);
  if (offer.state.kind !== "picked") {
    throw new Error(
      `The offer is ${offer.state.kind}, not picked: run pick before built.`,
    );
  }
  const now = settings.now.toISOString();
  const next: SwampifyOffer = {
    ...offer,
    updatedAt: now,
    state: {
      kind: "built",
      optionId: offer.state.optionId,
      pickedAt: offer.state.pickedAt,
      target: { kind: args.kind, name: args.name },
      builtAt: now,
    },
  };
  const { dataHandles } = await write(ctx, next);
  return { dataHandles, offer: next };
}
