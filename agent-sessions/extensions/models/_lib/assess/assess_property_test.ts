/**
 * Properties of the assessment over generated sessions (swamp-club#4621):
 * no secret a prompt or call carries survives into an excerpt or a label
 * unredacted, and every bound of the candidate set holds; and
 * (swamp-club#4990) one step set makes one candidate per invocation, help
 * lookups and swamp's aliases make no step of their own, and score falls
 * with rank.
 *
 * @module
 */

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import {
  SWAMPIFY_LIMITS,
  SwampifyCandidateSchema,
  SwampifyCandidateSetV2Schema,
} from "../contract/swampify.ts";
import type {
  AgentSessionToolCall,
  AgentSessionTurn,
} from "../contract/session_record.ts";
import { type AssessSettings, mineSession } from "./assess.ts";
import { CandidateCollector } from "./rank.ts";
import type { SessionInput } from "./sessions.ts";

const ALNUM = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const B64 = ALNUM + "+/";
const B64URL = ALNUM + "-_";

const chars = (alphabet: string, min: number, max: number) =>
  fc.array(fc.constantFrom(...alphabet.split("")), {
    minLength: min,
    maxLength: max,
  })
    .map((a) => a.join(""));

// A random-looking token: no character repeats (so it reads as random, as
// a real key does, however far fast-check shrinks it), with upper and lower
// case letters and digits in it.
const mixed = (alphabet: string, length: number) =>
  fc.uniqueArray(fc.constantFrom(...alphabet.replace(/[Az7]/g, "").split("")), {
    minLength: length - 3,
    maxLength: length - 3,
  }).map((a) => `A${a.slice(0, 2).join("")}z7${a.slice(2).join("")}`);

/** A secret, and the part of it that must never be seen. */
const secret: fc.Arbitrary<{ text: string; core: string }> = fc.oneof(
  fc.tuple(chars(B64URL, 10, 20), chars(B64URL, 10, 30), chars(B64URL, 20, 43))
    .map((
      [a, b, c],
    ) => ({ text: `eyJ${a}.${b}.${c}`, core: `${a}.${b}` })),
  mixed(B64, 40).map((s) => ({ text: s, core: s })),
  mixed(ALNUM, 36).map((s) => ({ text: `ghp_${s}`, core: s })),
  mixed(ALNUM, 32).map((s) => ({ text: s, core: s })),
  chars("abcdefghjkmnpqrstuvwxyz23456789", 8, 14).map((s) => ({
    text: `the password is ${s}`,
    core: s,
  })),
  fc.tuple(
    fc.integer({ min: 11, max: 254 }),
    fc.integer({ min: 0, max: 255 }),
    fc.integer({ min: 0, max: 255 }),
    fc.integer({ min: 11, max: 254 }),
  ).map(([a, b, c, d]) => ({
    text: `${a}.${b}.${c}.${d}`,
    core: `${a}.${b}.${c}.${d}`,
  })),
  mixed(B64, 64).map((s) => ({
    text: `-----BEGIN PRIVATE KEY-----\n${s}\n-----END PRIVATE KEY-----`,
    core: s,
  })),
);

const verb = fc.constantFrom("Deploy", "Check", "Rotate", "Use", "Send");
const program = fc.constantFrom(
  "gh",
  "deno",
  "curl",
  "make",
  "docker",
  "swamp",
);

function call(
  id: string,
  text: string,
  ok: boolean,
  at: number,
): AgentSessionToolCall {
  return {
    id,
    tool: "Bash",
    toolKind: "shell",
    start: at,
    end: at + 5,
    ok,
    text,
    label: "bypass",
    category: "other CLI",
    rule: "generated",
  } as AgentSessionToolCall;
}

/** A generated session: turns of prompts and calls, some carrying a secret. */
const session = (index: number) =>
  fc.record({
    headless: fc.boolean(),
    turns: fc.array(
      fc.record({
        verb,
        secret,
        withSecret: fc.boolean(),
        goAhead: fc.boolean(),
        calls: fc.array(
          fc.record({
            program,
            secret,
            ok: fc.boolean(),
            sub: fc.constantFrom("run", "push", "list"),
          }),
          {
            maxLength: 6,
          },
        ),
        tokens: fc.nat({ max: 100_000 }),
      }),
      { minLength: 1, maxLength: 6 },
    ),
  }).map(({ headless, turns }): SessionInput => {
    const built: AgentSessionTurn[] = turns.map((t, i) => ({
      n: i + 1,
      start: i * 10_000,
      end: i * 10_000 + 5000,
      tokens: {
        input: t.tokens,
        output: t.tokens >> 3,
        cacheRead: t.tokens * 4,
        cacheWrite: 0,
      },
      calls: t.calls.map((c, k) =>
        call(
          `s${index}t${i}c${k}`,
          `${c.program} ${c.sub} ${c.secret.text}`,
          c.ok,
          i * 10_000 + k * 100,
        )
      ),
    }));
    return {
      harness: "claude-code",
      sessionId: `s${index}`,
      invocation: headless ? "headless" : "interactive",
      startedAtMs: Date.parse("2026-10-20T00:00:00Z") + index * 3_600_000,
      cwd: `/home/u/src/r${index % 3}`,
      turns: built,
      prompts: turns.map((t) => ({
        text: t.goAhead && t.withSecret === false
          ? "yes"
          : `${t.verb} the service${
            t.withSecret ? ` with ${t.secret.text}` : ""
          }`,
      })),
      delegated: new Map(),
    };
  });

const settings = {
  projectsDir: "/home/u/.claude/projects",
  home: "/home/u",
} as AssessSettings;

Deno.test("property: no secret reaches an excerpt or label, and every bound holds", async () => {
  // Proof the runs exercised candidates and excerpts, not empty sets.
  let excerpts = 0;
  const kinds = new Set<string>();
  await fc.assert(
    fc.asyncProperty(
      fc.integer({ min: 3, max: 12 }).chain((n) =>
        fc.tuple(...Array.from({ length: n }, (_, i) => session(i)))
      ),
      async (sessions) => {
        const collector = new CandidateCollector();
        for (const s of sessions) {
          mineSession(s, settings, 0, (p) => p === "curl", collector);
        }
        const candidates = await collector.candidates();
        const set = SwampifyCandidateSetV2Schema.parse({
          schemaVersion: 2,
          generatedAt: "2026-11-10T00:00:00.000Z",
          importerVersion: "test",
          window: {
            since: "2026-10-01T00:00:00.000Z",
            until: "2026-11-10T00:00:00.000Z",
          },
          scope: {
            harnesses: ["claude-code"],
            all: true,
            include: [],
            exclude: [],
          },
          candidates,
        });
        assert(set.candidates.length <= SWAMPIFY_LIMITS.candidates);
        const secrets = sessions.flatMap((s) => [
          ...s.turns.flatMap((t) => t.calls.map((c) => c.text)),
          ...s.prompts.map((p) => p?.text ?? ""),
        ]);
        for (const c of set.candidates) {
          assert(c.excerpts.length <= SWAMPIFY_LIMITS.excerpts);
          assert(c.sessionRefs.length <= SWAMPIFY_LIMITS.sessionRefs);
          assert(c.label.length <= SWAMPIFY_LIMITS.labelLength);
          assert(c.sessions <= c.occurrences);
          excerpts += c.excerpts.length;
          kinds.add(c.kind);
          const shown = [c.label, ...c.excerpts.map((e) => e.text)];
          for (const e of c.excerpts) {
            assert(e.text.length <= SWAMPIFY_LIMITS.excerptLength);
          }
          for (const text of shown) {
            for (const source of secrets) {
              for (const core of coresOf(source)) {
                assert(
                  !text.toLowerCase().includes(core.toLowerCase()),
                  `a secret survived in ${JSON.stringify(text)}`,
                );
              }
            }
          }
        }
      },
    ),
    // A run makes a call-sequence only when three sessions repeat the same
    // steps, which is rare: at 60 runs about 1 in 17 test runs saw none and
    // failed the coverage check below; 200 runs make that negligible.
    { numRuns: 200 },
  );
  assert(excerpts > 100, `only ${excerpts} excerpts were checked`);
  for (
    const k of ["prompt-repeat", "headless-job", "call-sequence", "covered-cli"]
  ) {
    assert(kinds.has(k), `no ${k} candidate was generated`);
  }
});

/** The secret parts generated into a text: what follows "with " or a call's words. */
function coresOf(text: string): string[] {
  const out: string[] = [];
  const pw = /password is (\S+)/.exec(text);
  if (pw) out.push(pw[1]);
  const pem = /-----BEGIN PRIVATE KEY-----\n(\S+)\n/.exec(text);
  if (pem) out.push(pem[1]);
  for (const m of text.matchAll(/eyJ([\w-]+\.[\w-]+)\./g)) out.push(m[1]);
  for (
    const m of text.matchAll(
      /(?<![\w.])\d{2,3}\.\d{1,3}\.\d{1,3}\.\d{2,3}(?![\w.])/g,
    )
  ) out.push(m[0]);
  for (const m of text.matchAll(/(?:ghp_)?([A-Za-z0-9+/]{32,})/g)) {
    out.push(m[1]);
  }
  return out;
}

/** A session of short shell calls over a small alphabet, so orders repeat. */
const orderSession = (index: number) =>
  fc.record({
    headless: fc.boolean(),
    turns: fc.array(
      fc.record({
        calls: fc.array(
          fc.constantFrom(
            "git add -A",
            "git commit -m x",
            "deno fmt",
            "deno test",
            "swamp behavior run x",
            "swamp model get x",
            "swamp data query x",
            "swamp help data",
            "deno test --help",
          ),
          { minLength: 1, maxLength: 4 },
        ),
        tokens: fc.nat({ max: 50_000 }),
      }),
      { minLength: 1, maxLength: 4 },
    ),
  }).map(({ headless, turns }): SessionInput => ({
    harness: "claude-code",
    sessionId: `o${index}`,
    invocation: headless ? "headless" : "interactive",
    startedAtMs: Date.parse("2026-10-20T00:00:00Z") + index * 3_600_000,
    cwd: "/home/u/src/r",
    turns: turns.map((t, i) => ({
      n: i + 1,
      start: i * 10_000,
      end: i * 10_000 + 5000,
      tokens: { input: t.tokens, output: 0, cacheRead: 0, cacheWrite: 0 },
      calls: t.calls.map((text, k) =>
        call(`o${index}t${i}c${k}`, text, true, i * 10_000 + k * 100)
      ),
    })),
    prompts: turns.map(() => undefined),
    delegated: new Map(),
  }));

Deno.test("property: one candidate per step set and invocation, ranked by score (swamp-club#4990)", async () => {
  let sequences = 0;
  await fc.assert(
    fc.asyncProperty(
      fc.integer({ min: 3, max: 10 }).chain((n) =>
        fc.tuple(...Array.from({ length: n }, (_, i) => orderSession(i)))
      ),
      async (sessions) => {
        const collector = new CandidateCollector();
        for (const s of sessions) {
          mineSession(s, settings, 0, () => false, collector);
        }
        const candidates = await collector.candidates();
        const families = new Set<string>();
        const last = new Map<string, number>();
        for (const c of candidates) {
          SwampifyCandidateSchema.parse(c);
          assert(c.sessions <= c.occurrences);
          const prev = last.get(c.invocation) ?? Infinity;
          assert(c.score <= prev, `score rose with rank at ${c.rank}`);
          last.set(c.invocation, c.score);
          if (c.kind !== "call-sequence") continue;
          for (const step of c.steps!) {
            assert(!/ help$|^swamp model$/.test(step), step);
          }
          const family = JSON.stringify([
            c.invocation,
            [...new Set(c.steps)].sort(),
          ]);
          assert(!families.has(family), `two candidates for ${family}`);
          families.add(family);
        }
        // The occurrences item agrees with every candidate's count.
        const ids = new Set(candidates.map((c) => c.id));
        const occs = await collector.occurrences(ids);
        for (const c of candidates) {
          const o = occs.find((x) => x.id === c.id)!;
          assertEquals(o.occurrences, c.occurrences);
          if (c.kind === "call-sequence") sequences++;
        }
      },
    ),
    { numRuns: 150 },
  );
  assert(sequences > 0, "no call-sequence candidate was generated");
});
