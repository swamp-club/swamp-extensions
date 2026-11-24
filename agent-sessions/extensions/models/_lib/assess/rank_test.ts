import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { SwampifyCandidateSchema } from "../contract/swampify.ts";
import {
  CandidateCollector,
  interleave,
  labelOf,
  type Occurrence,
  sharedRun,
  SWAMP_ONLY_WEIGHT,
  swampOnly,
  weightedTokens,
} from "./rank.ts";
import { swampifyCandidateId } from "../contract/swampify.ts";
import { ZERO_COST } from "./sessions.ts";

function occ(
  key: string,
  session: number,
  input: number,
  over: Partial<Occurrence> = {},
): Occurrence {
  return {
    kind: "prompt-repeat",
    invocation: "interactive",
    key,
    cost: { ...ZERO_COST, input, toolCalls: 1 },
    atMs: Date.parse("2026-10-01T00:00:00Z") + session * 1000,
    cwd: `/d${session % 2}`,
    session: { harness: "claude-code", sessionId: `s${session}` },
    ...over,
  };
}

Deno.test("weighted tokens count a cache read at a tenth", () => {
  assertEquals(
    weightedTokens({
      ...ZERO_COST,
      input: 1,
      output: 2,
      cacheWrite: 3,
      cacheRead: 40,
    }),
    10,
  );
});

Deno.test("a group needs three sessions to be a candidate", async () => {
  const c = new CandidateCollector();
  for (const s of [1, 2]) c.add(occ("deploy", s, 100));
  c.add(occ("deploy", 2, 100));
  assertEquals(await c.candidates(), []);
  c.add(occ("deploy", 3, 100));
  const [cand] = await c.candidates();
  assertEquals(cand.occurrences, 4);
  assertEquals(cand.sessions, 3);
  assertEquals(cand.directories, 2);
  SwampifyCandidateSchema.parse(cand);
});

Deno.test("score is occurrences × median weighted tokens × failures × sessions", async () => {
  const c = new CandidateCollector();
  // Cheap but frequent, against dear but rare.
  for (let s = 0; s < 10; s++) c.add(occ("status", s, 10));
  for (let s = 0; s < 3; s++) c.add(occ("release", s, 1000));
  // Same cost as release, but every run failed.
  for (let s = 0; s < 3; s++) {
    c.add(
      occ("migrate", s, 1000, {
        cost: { ...ZERO_COST, input: 1000, failed: true },
      }),
    );
  }
  const labels = (await c.candidates()).map((x) => x.label);
  assertEquals(labels, ["migrate", "release", "status"]);
});

Deno.test("interactive and headless are ranked apart and interleaved two to one", async () => {
  assertEquals(interleave(["a", "b", "c", "d", "e"], ["X", "Y"]), [
    "a",
    "b",
    "X",
    "c",
    "d",
    "Y",
    "e",
  ]);
  assertEquals(interleave(["a"], ["X", "Y", "Z"]), ["a", "X", "Y", "Z"]);
  const c = new CandidateCollector();
  // A huge headless job never pushes an interactive chore down its own list.
  for (let s = 0; s < 50; s++) {
    c.add(
      occ("eval suite", s, 1_000_000, {
        kind: "headless-job",
        invocation: "headless",
      }),
    );
  }
  for (let s = 0; s < 3; s++) c.add(occ("small chore", s, 5));
  const out = await c.candidates();
  assertEquals(out.map((x) => x.invocation), ["interactive", "headless"]);
});

Deno.test("ranges are min, lower median and max per field", async () => {
  const c = new CandidateCollector();
  [5, 1, 9, 3].forEach((input, s) => c.add(occ("x y", s, input)));
  const [cand] = await c.candidates();
  assertEquals(cand.perOccurrence.tokens.input, { min: 1, median: 3, max: 9 });
});

Deno.test("refs and excerpts come from the latest sessions, one each, redacted", async () => {
  const c = new CandidateCollector();
  for (let s = 0; s < 60; s++) {
    c.add(occ("deploy", s, 1, {
      excerpt: {
        source: "prompt",
        text: `Deploy now, the password is hunter${s}x and ${
          "long ".repeat(80)
        }`,
        redact: { cwd: "/repo" },
      },
    }));
  }
  const [cand] = await c.candidates();
  assertEquals(cand.sessionRefs.length, 50);
  assertEquals(cand.sessionRefs[0].sessionId, "s59");
  assertEquals(cand.excerpts.length, 5);
  assertEquals(cand.excerpts[0].session.sessionId, "s59");
  for (const e of cand.excerpts) {
    assert(!e.text.includes("hunter"), e.text);
    assertEquals(e.truncated, true);
    assert(e.text.length <= 300);
  }
});

Deno.test("a sequence a better-ranked one stands for is dropped", async () => {
  assertEquals(sharedRun(["a", "b", "c", "d"], ["x", "b", "c", "y"]), 2);
  const c = new CandidateCollector();
  const seq = (steps: string[], s: number, input: number) =>
    occ(steps.join("\n"), s, input, { kind: "call-sequence", steps });
  for (let s = 0; s < 4; s++) {
    c.add(seq(["a", "b", "c", "d"], s, 400));
    c.add(seq(["b", "c", "d", "e"], s, 300));
    c.add(seq(["a", "b"], s, 200));
    c.add(seq(["x", "y"], s, 10));
  }
  const steps = (await c.candidates()).map((x) => x.steps!.join(""));
  assertEquals(steps, ["abcd", "xy"]);
});

Deno.test("labels are redacted and capped", () => {
  assertEquals(
    labelOf(
      "prompt-repeat",
      "use token: s3cretValue please",
      undefined,
      undefined,
    ).includes("s3cret"),
    false,
  );
  assertEquals(
    labelOf("call-sequence", "k", ["git add", "git commit"], undefined),
    "git add → git commit",
  );
  assertEquals(
    labelOf("covered-cli", "curl", undefined, "curl"),
    "curl run directly",
  );
  assertEquals(
    labelOf("prompt-repeat", "x".repeat(500), undefined, undefined).length,
    200,
  );
});

Deno.test("an AWS key id in a lower-cased label is still redacted", () => {
  const label = labelOf(
    "prompt-repeat",
    "deploy with akiaiosfodnn7example now",
    undefined,
    undefined,
  );
  assertEquals(label.includes("akiaiosfodnn7example"), false);
});

/** A call-sequence occurrence at a step span in its session. */
function seq(
  steps: string[],
  session: number,
  input: number,
  start: number,
  over: Partial<Occurrence> = {},
): Occurrence {
  return occ(steps.join("\n"), session, input, {
    kind: "call-sequence",
    steps,
    stepSpan: [start, start + steps.length - 1],
    views: {
      chore: { ...ZERO_COST, input, toolCalls: 1 },
      wholeTurns: { ...ZERO_COST, input, toolCalls: 1 },
      firstTurn: start,
      lastTurn: start,
    },
    ...over,
  });
}

Deno.test("two orders of one chore are one candidate (swamp-club#4990)", async () => {
  const c = new CandidateCollector();
  // a→b in sessions 0-3, b→a in sessions 4-5: neither order alone reaches
  // three sessions for b→a, together they are one chore in six.
  for (let s = 0; s < 4; s++) c.add(seq(["a", "b"], s, 100, 0));
  for (let s = 4; s < 6; s++) c.add(seq(["b", "a"], s, 100, 0));
  // Session 0 also ran a, b, a: b→a at 1 overlaps a→b at 0 and counts once;
  // a→b would be a new window only at 2, which is past the end.
  c.add(seq(["b", "a"], 0, 100, 1));
  const cands = await c.candidates();
  assertEquals(cands.length, 1);
  const [cand] = cands;
  assertEquals(cand.steps, ["a", "b"]);
  assertEquals(
    cand.id,
    await swampifyCandidateId("call-sequence", "interactive", "a\nb"),
  );
  assertEquals(cand.occurrences, 6);
  assertEquals(cand.sessions, 6);
  SwampifyCandidateSchema.parse(cand);
  // The occurrences item follows: the merged id carries the family, the
  // other order's id (an older offer may name it) only its own.
  const bA = await swampifyCandidateId("call-sequence", "interactive", "b\na");
  const occs = await c.occurrences(new Set([cand.id, bA]));
  const byId = new Map(occs.map((o) => [o.id, o.occurrences]));
  assertEquals(byId.get(cand.id), 6);
  assertEquals(byId.get(bA), 3);
});

Deno.test("separate runs of two orders in one session both count", async () => {
  const c = new CandidateCollector();
  for (let s = 0; s < 3; s++) {
    c.add(seq(["a", "b", "c"], s, 100, 0));
    c.add(seq(["c", "a", "b"], s, 100, 10));
    c.add(seq(["b", "c", "a"], s, 100, 20));
  }
  const [cand] = await c.candidates();
  assertEquals(cand.occurrences, 9);
  assertEquals(cand.sessions, 3);
  // A tie on occurrences goes to the lower key.
  assertEquals(cand.steps, ["a", "b", "c"]);
});

Deno.test("orders merge only within one invocation and one step set", async () => {
  const c = new CandidateCollector();
  for (let s = 0; s < 3; s++) {
    c.add(seq(["a", "b"], s, 100, 0));
    c.add(seq(["b", "a"], s, 100, 10, { invocation: "headless" }));
    c.add(seq(["a", "c"], s, 50, 20));
  }
  const cands = await c.candidates();
  assertEquals(
    cands.map((x) => `${x.invocation[0]}:${x.steps!.join("")}`).sort(),
    ["h:ba", "i:ab", "i:ac"],
  );
});

Deno.test("a sequence made only of swamp's own steps ranks lower (swamp-club#4990)", async () => {
  assert(swampOnly(["swamp behavior", "swamp data"]));
  assert(swampOnly(["skill swamp", "swamp workflow"]));
  assert(!swampOnly(["gh pr", "swamp behavior"]));
  assert(!swampOnly(["swampy run", "swamp data"]));
  const c = new CandidateCollector();
  for (let s = 0; s < 3; s++) {
    // swamp-only, five times dearer than the git chore
    c.add(seq(["swamp behavior", "swamp data"], s, 500, 0));
    c.add(seq(["git add", "git commit"], s, 100, 10));
    c.add(seq(["gh pr", "swamp behavior"], s, 90, 20));
  }
  const cands = await c.candidates();
  assertEquals(cands.map((x) => x.label), [
    "git add → git commit",
    "gh pr → swamp behavior",
    "swamp behavior → swamp data",
  ]);
  const raw = 3 * 500 * Math.log2(4);
  assertEquals(cands[2].score, raw * SWAMP_ONLY_WEIGHT);
});
