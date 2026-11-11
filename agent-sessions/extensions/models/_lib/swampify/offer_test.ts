import {
  assert,
  assertEquals,
  assertFalse,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  readSwampifyOffer,
  readSwampifyOfferSummary,
  SWAMPIFY_CANDIDATES_DATA_NAME,
  SWAMPIFY_OFFER_DATA_NAME,
  SWAMPIFY_SUMMARY_TAG,
  SWAMPIFY_UPDATED_AT_TAG,
  type SwampifyCandidate,
  type SwampifyCandidateSet,
  type SwampifyOffer,
  swampifyOptionId,
} from "../contract/swampify.ts";
import type { DataHandle, ImportContext } from "../importer.ts";
import {
  markBuilt,
  type OfferArgs,
  OfferArgsSchema,
  PickArgsSchema,
  pickOption,
  writeOffer,
} from "./offer.ts";

// Synthetic fixtures only: no text from a real transcript.
const A = "a".repeat(32);
const B = "b".repeat(32);
const C = "c".repeat(32);
const GENERATED = "2026-11-10T12:00:00.000Z";

const range = (min = 1, median = 2, max = 3) => ({ min, median, max });

function candidate(id: string, rank: number): SwampifyCandidate {
  return {
    id,
    kind: "prompt-repeat",
    invocation: "interactive",
    label: `synthetic chore ${rank}`,
    score: 100 - rank,
    rank,
    occurrences: 4,
    sessions: 3,
    directories: 1,
    firstSeen: "2026-11-01T00:00:00.000Z",
    lastSeen: "2026-11-09T00:00:00.000Z",
    perOccurrence: {
      tokens: {
        input: range(),
        output: range(),
        cacheRead: range(),
        cacheWrite: range(),
      },
      weightedTokens: range(),
      toolCalls: range(),
      activeMs: range(100, 200, 300),
    },
    failureRate: 0,
    sessionRefs: [],
    excerpts: [],
  };
}

function candidateSet(): SwampifyCandidateSet {
  return {
    schemaVersion: 2,
    generatedAt: GENERATED,
    importerVersion: "test",
    window: { since: "2026-10-11T00:00:00.000Z", until: GENERATED },
    scope: { harnesses: ["claude-code"], all: true, include: [], exclude: [] },
    candidates: [candidate(A, 1), candidate(B, 2), candidate(C, 3)],
  };
}

function harness(initial: Record<string, unknown> = {}) {
  const store = new Map<string, Record<string, unknown>>(
    Object.entries(initial) as [string, Record<string, unknown>][],
  );
  const tags = new Map<string, Record<string, string>>();
  const warnings: string[] = [];
  const ctx: ImportContext = {
    logger: { info: () => {}, warn: (m) => warnings.push(m) },
    writeResource: (spec, name, data, overrides) => {
      assertEquals(spec, "swampifyOffer");
      store.set(name, structuredClone(data));
      if (overrides?.tags) tags.set(name, overrides.tags);
      return Promise.resolve({ name } as DataHandle);
    },
    readResource: (name) => Promise.resolve(store.get(name) ?? null),
  };
  return { ctx, store, tags, warnings };
}

const at = (iso: string) => ({ now: new Date(iso), writerVersion: "test" });
const T1 = "2026-11-10T13:00:00.000Z";
const T2 = "2026-11-10T13:05:00.000Z";
const T3 = "2026-11-10T13:30:00.000Z";

function args(over: Partial<OfferArgs> = {}): OfferArgs {
  return OfferArgsSchema.parse({
    harness: "claude-code",
    model: "sonnet",
    sessions: 7,
    options: [{
      name: "Ship a release",
      why: "Done the same way in every session, with many tool calls",
      becomes: "workflow",
      outline: ["run the checks", "tag the release"],
      candidateIds: [A, B],
    }],
    considered: [{ candidateId: C, reason: "not-a-chore" }],
    ...over,
  });
}

function storedOffer(store: Map<string, Record<string, unknown>>) {
  const read = readSwampifyOffer(store.get(SWAMPIFY_OFFER_DATA_NAME));
  assert(read.kind === "record", "the stored offer does not read");
  return read.record;
}

Deno.test("offer: writes an offered offer linked to the stored set, with derived option ids and tags", async () => {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  const { dataHandles } = await writeOffer(h.ctx, args(), at(T1));
  assertEquals(dataHandles.map((d) => d.name), [SWAMPIFY_OFFER_DATA_NAME]);
  const offer = storedOffer(h.store);
  assertEquals(offer.candidateSet.generatedAt, GENERATED);
  assertEquals(offer.state, { kind: "offered" });
  assertEquals(offer.createdAt, T1);
  assertEquals(offer.reading, {
    harness: "claude-code",
    model: "sonnet",
    candidates: 3,
    sessions: 7,
  });
  assertEquals(offer.options[0].id, await swampifyOptionId([B, A]));
  const tags = h.tags.get(SWAMPIFY_OFFER_DATA_NAME)!;
  assertEquals(tags.type, "swampify-offer");
  assertEquals(tags[SWAMPIFY_UPDATED_AT_TAG], T1);
  assertEquals(
    readSwampifyOfferSummary(tags[SWAMPIFY_SUMMARY_TAG])?.state,
    "offered",
  );
});

Deno.test("offer: a codex reading is recorded as codex", async () => {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  await writeOffer(
    h.ctx,
    args({ harness: "codex", model: "gpt-x-mini" }),
    at(T1),
  );
  assertEquals(storedOffer(h.store).reading.harness, "codex");
});

Deno.test("offer: refuses when no candidate set is stored", async () => {
  const h = harness();
  await assertRejects(
    () => writeOffer(h.ctx, args(), at(T1)),
    Error,
    "run assess first",
  );
  assertFalse(h.store.has(SWAMPIFY_OFFER_DATA_NAME));
});

Deno.test("offer: refuses a v1 candidate set, which assess must rebuild", async () => {
  const h = harness({
    [SWAMPIFY_CANDIDATES_DATA_NAME]: { ...candidateSet(), schemaVersion: 1 },
  });
  const err = await assertRejects(() => writeOffer(h.ctx, args(), at(T1)));
  assertStringIncludes((err as Error).message, "cannot be read");
});

Deno.test("offer: refuses a candidate id the stored set does not hold", async () => {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  const stranger = "d".repeat(32);
  const err = await assertRejects(() =>
    writeOffer(
      h.ctx,
      args({ considered: [{ candidateId: stranger, reason: "low-value" }] }),
      at(T1),
    )
  );
  assertStringIncludes((err as Error).message, stranger);
  assertFalse(h.store.has(SWAMPIFY_OFFER_DATA_NAME));
});

Deno.test("offer: refuses what the contract refuses, such as a candidate in two places", async () => {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  const err = await assertRejects(() =>
    writeOffer(
      h.ctx,
      args({ considered: [{ candidateId: A, reason: "low-value" }] }),
      at(T1),
    )
  );
  assertStringIncludes((err as Error).message, "does not meet the contract");
  assertFalse(h.store.has(SWAMPIFY_OFFER_DATA_NAME));
});

async function offered() {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  const { offer } = await writeOffer(h.ctx, args(), at(T1));
  return { h, optionId: offer.options[0].id };
}

Deno.test("pick: records the picked option; built keeps when it was picked", async () => {
  const { h, optionId } = await offered();
  await pickOption(h.ctx, PickArgsSchema.parse({ optionId }), at(T2));
  assertEquals(storedOffer(h.store).state, {
    kind: "picked",
    optionId,
    pickedAt: T2,
  });
  await markBuilt(h.ctx, { kind: "workflow", name: "ship-release" }, at(T3));
  const offer: SwampifyOffer = storedOffer(h.store);
  assertEquals(offer.state, {
    kind: "built",
    optionId,
    pickedAt: T2,
    target: { kind: "workflow", name: "ship-release" },
    builtAt: T3,
  });
  assertEquals(offer.createdAt, T1);
  assertEquals(offer.updatedAt, T3);
  const summary = readSwampifyOfferSummary(
    h.tags.get(SWAMPIFY_OFFER_DATA_NAME)![SWAMPIFY_SUMMARY_TAG],
  );
  assertEquals(summary?.target, { kind: "workflow", name: "ship-release" });
});

Deno.test("pick: decline records declined", async () => {
  const { h } = await offered();
  await pickOption(h.ctx, PickArgsSchema.parse({ decline: true }), at(T2));
  assertEquals(storedOffer(h.store).state, {
    kind: "declined",
    declinedAt: T2,
  });
});

Deno.test("pick: refuses an option the offer does not hold", async () => {
  const { h } = await offered();
  await assertRejects(
    () =>
      pickOption(
        h.ctx,
        PickArgsSchema.parse({ optionId: "0".repeat(16) }),
        at(T2),
      ),
    Error,
    "No option",
  );
});

Deno.test("pick: a built offer can be picked again, but not declined", async () => {
  const { h, optionId } = await offered();
  await pickOption(h.ctx, PickArgsSchema.parse({ optionId }), at(T2));
  await markBuilt(h.ctx, { kind: "behavior", name: "b" }, at(T3));
  await assertRejects(
    () =>
      pickOption(
        h.ctx,
        PickArgsSchema.parse({ decline: true }),
        at("2026-11-10T14:00:00.000Z"),
      ),
    Error,
    "already built",
  );
  await pickOption(
    h.ctx,
    PickArgsSchema.parse({ optionId }),
    at("2026-11-10T14:00:00.000Z"),
  );
  assertEquals(storedOffer(h.store).state.kind, "picked");
});

Deno.test("built: refuses an offer that was not picked", async () => {
  const { h } = await offered();
  await assertRejects(
    () => markBuilt(h.ctx, { kind: "behavior", name: "b" }, at(T2)),
    Error,
    "run pick before built",
  );
});

Deno.test("pick and built: refuse when no offer is stored", async () => {
  const h = harness({ [SWAMPIFY_CANDIDATES_DATA_NAME]: candidateSet() });
  await assertRejects(
    () => pickOption(h.ctx, PickArgsSchema.parse({ decline: true }), at(T2)),
    Error,
    "run offer first",
  );
  await assertRejects(
    () => markBuilt(h.ctx, { kind: "behavior", name: "b" }, at(T2)),
    Error,
    "run offer first",
  );
});

Deno.test("pick arguments: exactly one of optionId and decline", () => {
  assertFalse(PickArgsSchema.safeParse({}).success);
  assertFalse(
    PickArgsSchema.safeParse({ optionId: "0".repeat(16), decline: true })
      .success,
  );
  assert(PickArgsSchema.safeParse({ decline: true }).success);
});

Deno.test("offer: replacing a picked offer warns, a fresh one does not", async () => {
  const { h, optionId } = await offered();
  assertEquals(h.warnings, []);
  await pickOption(h.ctx, PickArgsSchema.parse({ optionId }), at(T2));
  await writeOffer(h.ctx, args(), at(T3));
  assertEquals(h.warnings.length, 1);
  assertStringIncludes(h.warnings[0], "picked");
  assertEquals(storedOffer(h.store).state.kind, "offered");
});

Deno.test("offer arguments: a misspelled considered key is refused, not dropped", () => {
  assertFalse(
    OfferArgsSchema.safeParse({
      harness: "codex",
      model: "m",
      sessions: 1,
      options: [{
        name: "n",
        why: "w",
        becomes: "behavior",
        candidateIds: [A],
      }],
      considered: [{ candidateId: B, reason: "merged", int: A }],
    }).success,
  );
});
