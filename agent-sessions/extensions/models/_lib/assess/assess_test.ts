import { assert, assertEquals, assertFalse } from "jsr:@std/assert@1.0.19";
import { dirname, fromFileUrl, join } from "jsr:@std/path@1.1.4";
import {
  readSwampifyCandidateSet,
  readSwampifyCandidateSetSummary,
  SWAMPIFY_CANDIDATES_DATA_NAME,
  SWAMPIFY_CANDIDATES_TYPE_TAG,
  SWAMPIFY_GENERATED_AT_TAG,
  SWAMPIFY_SUMMARY_TAG,
  type SwampifyCandidateSet,
} from "../contract/swampify.ts";
import type { DataHandle, ImportContext } from "../importer.ts";
import { CANARY, GIT_AVAILABLE, writeFixture } from "../testdata/fixtures.ts";
import {
  type AssessFixture,
  CODEX_IDS,
  fakeRegistry,
  HEADLESS_IDS,
  INTERACTIVE_IDS,
  SINCE,
  UNPLACED_ID,
  writeAssessFixture,
  writeSwampOrdersFixture,
} from "../testdata/assess_fixtures.ts";
import { assessSessions, type AssessSettings, localDay } from "./assess.ts";
import { REGISTRY_INDEX_NAME } from "./registry.ts";
import { SWAMP_ONLY_WEIGHT, swampOnly } from "./rank.ts";
import {
  readSwampifyOccurrences,
  SWAMPIFY_OCCURRENCES_DATA_NAME,
} from "./occurrences.ts";

const gitTest = GIT_AVAILABLE ? Deno.test : Deno.test.ignore;
const GOLDEN = join(
  dirname(fromFileUrl(import.meta.url)),
  "..",
  "testdata",
  "assess",
  "golden.json",
);
const NOW = new Date("2026-11-10T12:00:00.000Z");

function harness(initial: Record<string, Record<string, unknown>> = {}) {
  const store = new Map<string, Record<string, unknown>>(
    Object.entries(initial),
  );
  const tags = new Map<string, Record<string, string>>();
  const logs: string[] = [];
  const ctx: ImportContext = {
    logger: { info: (m) => logs.push(m), warn: (m) => logs.push(m) },
    writeResource: (_spec, name, data, overrides) => {
      assertFalse(JSON.stringify(data).includes(CANARY), "canary text leaked");
      store.set(name, structuredClone(data));
      if (overrides?.tags) tags.set(name, overrides.tags);
      return Promise.resolve({ name } as DataHandle);
    },
    readResource: (name) => Promise.resolve(store.get(name) ?? null),
  };
  return { ctx, store, tags, logs };
}

function settings(
  f: AssessFixture,
  over: Partial<AssessSettings> = {},
): AssessSettings {
  return {
    repoDir: f.repoDir,
    projectsDir: f.projectsDir,
    codexDir: f.codexDir,
    repos: [],
    all: true,
    exclude: [],
    worktreeGlobs: [],
    since: SINCE,
    home: f.home,
    importerVersion: "test",
    now: NOW,
    fetcher: fakeRegistry(),
    ...over,
  };
}

async function withFixture(
  fn: (f: AssessFixture) => Promise<void>,
): Promise<void> {
  const f = await writeAssessFixture();
  try {
    await fn(f);
  } finally {
    await Deno.remove(f.root, { recursive: true });
  }
}

function written(
  store: Map<string, Record<string, unknown>>,
): SwampifyCandidateSet {
  const read = readSwampifyCandidateSet(
    store.get(SWAMPIFY_CANDIDATES_DATA_NAME),
  );
  assertEquals(read.kind, "record", "the candidate set fails its reader");
  if (read.kind !== "record") throw new Error("unreachable");
  return read.record;
}

/**
 * The ranked candidate set the fixture assesses to, whole. A change to
 * mining, ranking, labels, ids or redaction fails here. `UPDATE_GOLDEN=1`
 * rewrites the file after an intended change.
 */
gitTest(
  "the fixture assesses exactly to the golden candidate set",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      const set = written(h.store);
      const text = JSON.stringify(set, null, 1) + "\n";
      if (Deno.env.get("UPDATE_GOLDEN") === "1") {
        await Deno.mkdir(dirname(GOLDEN), { recursive: true });
        await Deno.writeTextFile(GOLDEN, text);
      }
      assertEquals(
        JSON.parse(text),
        JSON.parse(await Deno.readTextFile(GOLDEN)),
      );
    });
  },
);

gitTest(
  "a candidate set carries its type tag and the contract's tags",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      const set = written(h.store);
      const tags = h.tags.get(SWAMPIFY_CANDIDATES_DATA_NAME)!;
      assertEquals(tags.type, SWAMPIFY_CANDIDATES_TYPE_TAG);
      assertEquals(tags[SWAMPIFY_GENERATED_AT_TAG], NOW.toISOString());
      const summary = readSwampifyCandidateSetSummary(
        tags[SWAMPIFY_SUMMARY_TAG],
      );
      assert(summary, "the summary tag does not read");
      assertEquals(summary.candidates, set.candidates.length);
      assertEquals(summary.thin, set.candidates.length < 3);
      assertEquals(summary.harnesses, ["claude-code", "codex"]);
    });
  },
);

gitTest(
  "rank is the stored position and score orders each invocation's list",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      const set = written(h.store);
      assert(set.candidates.length > 3, "the fixture ranks several candidates");
      set.candidates.forEach((c, i) => assertEquals(c.rank, i + 1));
      for (const invocation of ["interactive", "headless"]) {
        const scores = set.candidates.filter((c) => c.invocation === invocation)
          .map((c) => c.score);
        assertEquals(scores, [...scores].sort((a, b) => b - a));
      }
      for (const c of set.candidates) {
        const w = c.perOccurrence.weightedTokens;
        assert(w.min <= w.median && w.median <= w.max);
        assert(c.score > 0);
      }
    });
  },
);

gitTest("every kind is found, each in the right list", async () => {
  await withFixture(async (f) => {
    const h = harness();
    await assessSessions(h.ctx, settings(f));
    const set = written(h.store);
    const by = (label: string) => set.candidates.find((c) => c.label === label);
    const triage = by("triage issue <n> and fix it");
    assert(triage, "the repeated prompt is a candidate");
    assertEquals(triage.kind, "prompt-repeat");
    // Four sessions in the repo and one in a folder that is not a repo.
    assertEquals(triage.sessions, 5);
    assertEquals(triage.directories, 2);
    assertEquals(triage.failureRate, 0.2);
    assertEquals(triage.excerpts.length, 5);
    assert(triage.excerpts.every((e) => e.source === "prompt"));

    const paste = by("ship the release notes for v<n>");
    assert(paste, "a pasted prompt clusters on its inner text");
    assertEquals(paste.sessions, 3);
    assertEquals(paste.excerpts, [], "a paste is never excerpted");

    const curl = set.candidates.find((c) => c.kind === "covered-cli");
    assertEquals(curl?.program, "curl");
    assertEquals(curl?.sessions, 5);

    const sequence = set.candidates.find((c) => c.kind === "call-sequence");
    assert(sequence?.steps?.includes("git commit"), "a call sequence is found");

    const jobs = set.candidates.filter((c) => c.kind === "headless-job");
    assertEquals(jobs.map((j) => j.sessions).sort(), [3, 3]);
    assert(jobs.every((j) => j.invocation === "headless"));
    assert(
      jobs.some((j) => j.sessionRefs.every((r) => r.harness === "codex")),
      "the Codex job is its own candidate",
    );
    // Go-aheads, numbered answers, built-in commands and messages between
    // agents never start a candidate.
    for (const c of set.candidates) {
      assertFalse(/^(yes|<n>\) yes|\/clear)/.test(c.label), c.label);
      assertFalse(c.label.includes("teammate"), c.label);
    }
  });
});

gitTest("a go-ahead's turn is part of the chore before it", async () => {
  await withFixture(async (f) => {
    const h = harness();
    await assessSessions(h.ctx, settings(f));
    const triage = written(h.store).candidates.find((c) =>
      c.label === "triage issue <n> and fix it"
    )!;
    // The triage turn's 4 or 5 calls, the go-ahead's push; the numbered
    // answer makes none.
    assertEquals(triage.perOccurrence.toolCalls.min, 5);
    // The subagent's call counts toward the session that started it.
    assertEquals(triage.perOccurrence.toolCalls.max, 7);
    // 1000 + 100 + 50 input tokens; the teammate's turn adds nothing.
    assertEquals(triage.perOccurrence.tokens.input.min, 1150);
    assertEquals(triage.perOccurrence.tokens.input.max, 1650);
  });
});

gitTest(
  "a re-run gives the same content apart from generatedAt, and the same ids",
  async () => {
    await withFixture(async (f) => {
      const a = harness();
      await assessSessions(a.ctx, settings(f));
      const b = harness();
      await assessSessions(
        b.ctx,
        settings(f, { now: new Date("2026-11-11T08:30:00.000Z") }),
      );
      const first = written(a.store);
      const second = written(b.store);
      assertEquals(
        JSON.stringify({ ...first, generatedAt: "" }),
        JSON.stringify({ ...second, generatedAt: "" }),
      );
      assert(first.candidates.length > 0);
    });
  },
);

gitTest("without all, sessions with no repo are left out", async () => {
  await withFixture(async (f) => {
    const h = harness();
    await assessSessions(h.ctx, settings(f, { all: false }));
    const set = written(h.store);
    const triage = set.candidates.find((c) =>
      c.label === "triage issue <n> and fix it"
    )!;
    assertEquals(triage.sessions, 4);
    assertFalse(
      triage.sessionRefs.some((r) => r.sessionId === UNPLACED_ID),
    );
    assertEquals(set.scope.all, false);
    assertEquals(set.scope.include, ["~/src/demo"]);
  });
});

gitTest("an excluded path leaves out the sessions under it", async () => {
  await withFixture(async (f) => {
    const h = harness();
    await assessSessions(h.ctx, settings(f, { exclude: ["~/scratch"] }));
    const set = written(h.store);
    const triage = set.candidates.find((c) =>
      c.label === "triage issue <n> and fix it"
    )!;
    assertEquals(triage.sessions, 4);
    assertEquals(set.scope.exclude, ["~/scratch"]);
  });
});

gitTest(
  "offline, covered CLIs fall back to installed extensions and the run says so",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      const { summary } = await assessSessions(
        h.ctx,
        settings(f, {
          fetcher: () => Promise.reject(new TypeError("offline")),
        }),
      );
      assertEquals(summary.registry.kind, "offline");
      const set = written(h.store);
      assertFalse(set.candidates.some((c) => c.kind === "covered-cli"));
      assert(
        h.logs.some((l) =>
          l.includes("covered CLIs matched installed extensions only")
        ),
      );
      assertFalse(h.store.has(REGISTRY_INDEX_NAME));
    });
  },
);

gitTest(
  "a fetched registry list is cached and used on the next run",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      assert(h.store.has(REGISTRY_INDEX_NAME));
      let asked = 0;
      const again = harness(Object.fromEntries(h.store));
      const { summary } = await assessSessions(
        again.ctx,
        settings(f, {
          fetcher: () => {
            asked++;
            return Promise.reject(new TypeError("offline"));
          },
        }),
      );
      assertEquals(asked, 0);
      assertEquals(summary.registry.kind, "cached");
    });
  },
);

gitTest("the log names counts, never excerpts", async () => {
  await withFixture(async (f) => {
    const h = harness();
    await assessSessions(h.ctx, settings(f));
    const log = h.logs.join("\n");
    assert(
      log.includes(
        `Assessed ${
          INTERACTIVE_IDS.length + 1 + HEADLESS_IDS.length + CODEX_IDS.length
        } sessions`,
      ),
    );
    assertFalse(/triage|release notes|summarise/i.test(log), log);
  });
});

gitTest(
  "a thin history still writes the set, and says it is thin",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      const { summary } = await assessSessions(
        h.ctx,
        settings(f, {
          since: new Date("2026-10-23T00:00:00.000Z"),
          all: false,
        }),
      );
      // Only two sessions a kind fall in this window.
      assertEquals(summary.thin, true);
      assert(h.logs.some((l) => l.includes("thin")));
      written(h.store);
    });
  },
);

gitTest("the import's fixture assesses to a valid set", async () => {
  const f = await writeFixture();
  try {
    const h = harness();
    await assessSessions(h.ctx, {
      repoDir: f.repoDir,
      projectsDir: f.projectsDir,
      repos: [],
      all: true,
      exclude: [],
      worktreeGlobs: [f.worktreeGlob],
      since: new Date("2026-01-01T00:00:00.000Z"),
      home: f.home,
      importerVersion: "test",
      now: NOW,
      fetcher: fakeRegistry(),
    });
    const set = written(h.store);
    // One session each: nothing repeats, an empty set is a result.
    assertEquals(set.candidates, []);
    assertEquals(set.scope.harnesses, ["claude-code"]);
  } finally {
    await Deno.remove(f.root, { recursive: true });
  }
});

gitTest(
  "assess writes every candidate's occurrences beside the set, with the chore within its whole turns",
  async () => {
    await withFixture(async (f) => {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      const set = written(h.store);
      const item = readSwampifyOccurrences(
        h.store.get(SWAMPIFY_OCCURRENCES_DATA_NAME),
      );
      assert(item, "swampify-occurrences fails its reader");
      assertEquals(item.candidateSetGeneratedAt, set.generatedAt);
      const byId = new Map(item.candidates.map((c) => [c.id, c]));
      for (const c of set.candidates) {
        const entry = byId.get(c.id);
        assert(entry, `no occurrences for ${c.label}`);
        assertEquals(entry.occurrences, c.occurrences);
        for (const r of entry.records) {
          for (const k of Object.keys(r.chore) as (keyof typeof r.chore)[]) {
            assert(r.chore[k] <= r.wholeTurns[k], `${c.label}: ${k}`);
          }
        }
      }
    });
  },
);

gitTest(
  "with no since, every session on disk is read and the window starts at the oldest session",
  async () => {
    await withFixture(async (f) => {
      const all = harness();
      const { summary } = await assessSessions(
        all.ctx,
        settings(f, { since: undefined }),
      );
      const wide = harness();
      await assessSessions(
        wide.ctx,
        settings(f, { since: new Date("1970-01-02T00:00:00.000Z") }),
      );
      const set = written(all.store);
      // Reading everything finds what the widest since finds.
      assertEquals(
        JSON.stringify(set.candidates),
        JSON.stringify(written(wide.store).candidates),
      );
      const since = Date.parse(set.window.since);
      assert(since > Date.parse("2026-01-01T00:00:00.000Z"));
      for (const c of set.candidates) {
        assert(Date.parse(c.firstSeen) >= since, c.label);
      }
      assert(summary.oldestOnDisk !== undefined);
      assert(
        all.logs.some((l) =>
          l.includes(`on disk back to ${summary.oldestOnDisk}`)
        ),
      );
    });
  },
);

gitTest(
  "the summary names how far back the disk goes even when since leaves it out",
  async () => {
    await withFixture(async (f) => {
      // The fixture's files are written now, so a since after now reads no
      // session, yet the disk still goes back to today.
      const after = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
      const h = harness();
      const { summary, set } = await assessSessions(
        h.ctx,
        settings(f, { since: after }),
      );
      assertEquals(set.window.since, after.toISOString());
      assertEquals(set.candidates, []);
      assert(summary.oldestOnDisk !== undefined);
      assert(summary.oldestOnDisk! <= localDay(Date.now()));
    });
  },
);

gitTest(
  "swamp's own sequences rank below other chores, and one chore in two orders is one candidate (swamp-club#4990)",
  async () => {
    const f = await writeSwampOrdersFixture();
    try {
      const h = harness();
      await assessSessions(h.ctx, settings(f));
      const set = written(h.store);
      const sequences = set.candidates.filter((c) =>
        c.kind === "call-sequence"
      );
      const steps = sequences.map((c) => c.steps!.join(" → "));
      // The swamp-only sequence costs the most and, unweighted, would lead.
      const [first] = sequences;
      assertEquals(steps[0], "git add → git commit");
      const own = sequences.find((c) =>
        c.steps!.join(" → ") === "swamp behavior → swamp data"
      )!;
      assert(swampOnly(own.steps));
      assert(own.score / SWAMP_ONLY_WEIGHT > first.score);
      assert(own.rank > first.rank);
      // The extension chore's two orders are one candidate; neither order
      // reaches three sessions alone.
      const extension = sequences.filter((c) =>
        new Set(c.steps).size === 2 &&
        c.steps!.includes("swamp behavior") &&
        c.steps!.includes("swamp extension")
      );
      assertEquals(extension.length, 1);
      assertEquals(extension[0].occurrences, 4);
      assertEquals(extension[0].sessions, 4);
      assertEquals(extension[0].steps, ["swamp behavior", "swamp extension"]);
      // Help lookups and the old name for behavior make no step of their own.
      for (const c of sequences) {
        assertFalse(c.steps!.includes("swamp help"), c.label);
        assertFalse(c.steps!.includes("swamp model"), c.label);
      }
      // The occurrences item carries the merged chore whole.
      const occs = readSwampifyOccurrences(
        h.store.get(SWAMPIFY_OCCURRENCES_DATA_NAME),
      )!;
      const merged = occs.candidates.find((o) => o.id === extension[0].id)!;
      assertEquals(merged.occurrences, 4);
      assertEquals(steps.length, 3, steps.join(" | "));
    } finally {
      await Deno.remove(f.root, { recursive: true });
    }
  },
);
