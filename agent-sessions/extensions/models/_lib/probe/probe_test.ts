/**
 * The probe end to end over synthetic history in JSONL, JSON and SQLite, and
 * a binary root (swamp-club#4752): nothing seeded survives into the data item
 * or the Markdown, free text is cut, short tokens survive, credentials are
 * never opened, the size cap holds and an edited Markdown is never replaced
 * unasked.
 *
 * @module
 */

import {
  assert,
  assertEquals,
  assertFalse,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import type { DataHandle } from "../importer.ts";
import {
  FIXTURE_IDENTITY,
  KEPT_TOKENS,
  LONG_PROMPTS,
  NEVER_SURVIVES,
  type ProbeFixture,
  writeProbeFixture,
} from "../testdata/probe_fixtures.ts";
import { assertProbeSafe, capProbe, PROBE_MARKDOWN_CAP } from "./render.ts";
import { builtInRoots, customRoot, type ProbeRoot } from "./roots.ts";
import { ProbeFileExistsError, probeFileName, runProbe } from "./run.ts";
import {
  type AgentSessionsProbe,
  AgentSessionsProbeV1Schema,
} from "./schema.ts";
import { probeRoot } from "./probe.ts";
import { walkRoot } from "./walk.ts";
import { readSqlite } from "./read.ts";
import { DatabaseSync } from "node:sqlite";

interface Written {
  readonly items: Map<string, Record<string, unknown>>;
  readonly tags: Map<string, Record<string, string>>;
  readonly logs: string[];
}

function fakeCtx() {
  const written: Written = { items: new Map(), tags: new Map(), logs: [] };
  return {
    written,
    ctx: {
      logger: {
        info: (m: string) => written.logs.push(m),
        warn: (m: string) => written.logs.push(m),
      },
      writeResource: (
        _spec: string,
        name: string,
        data: Record<string, unknown>,
        overrides?: { tags?: Record<string, string> },
      ) => {
        written.items.set(name, structuredClone(data));
        if (overrides?.tags) written.tags.set(name, overrides.tags);
        return Promise.resolve({ name } as DataHandle);
      },
    },
  };
}

async function withFixture(
  fn: (f: ProbeFixture, repoDir: string) => Promise<void>,
): Promise<void> {
  const f = await writeProbeFixture();
  const repoDir = await Deno.makeTempDir({ prefix: "agent-sessions-repo-" });
  try {
    await fn(f, repoDir);
  } finally {
    await Deno.remove(f.dir, { recursive: true });
    await Deno.remove(repoDir, { recursive: true });
  }
}

const root = (agent: string, path: string): ProbeRoot => ({
  agent,
  label: agent,
  path,
  display: `~/${agent}`,
  note: "A fixture root.",
});

async function probeAll(f: ProbeFixture, repoDir: string) {
  const { ctx, written } = fakeCtx();
  const result = await runProbe(ctx, {
    roots: [
      root("pi", f.pi),
      root("amp", f.amp),
      root("devin", f.sqlite),
      root("windsurf", f.binary),
      root("missing", join(f.dir, "nowhere")),
    ],
    identity: FIXTURE_IDENTITY,
    repoDir,
    replace: false,
    now: new Date("2026-11-14T12:00:00.000Z"),
    probeVersion: "test",
  });
  return { result, written };
}

Deno.test("probe: nothing seeded survives into the item or the Markdown, in JSONL, JSON or SQLite", async () => {
  await withFixture(async (f, repoDir) => {
    const { result, written } = await probeAll(f, repoDir);
    assertEquals(result.files, [
      "agent-sessions-probe-pi.md",
      "agent-sessions-probe-amp.md",
      "agent-sessions-probe-devin.md",
      "agent-sessions-probe-windsurf.md",
    ]);
    for (const file of result.files) {
      const agent = file.slice("agent-sessions-probe-".length, -3);
      const markdown = await Deno.readTextFile(join(repoDir, file));
      const item = written.items.get(`agent-sessions-probe-${agent}`)!;
      AgentSessionsProbeV1Schema.parse(item);
      const all = JSON.stringify(item) + "\n" + markdown;
      for (const seed of NEVER_SURVIVES) {
        assertFalse(all.includes(seed), `${agent}: ${seed} survived`);
      }
      assert(markdown.includes("Share it privately"));
      assertEquals(written.tags.get(`agent-sessions-probe-${agent}`), {
        type: "agent-sessions-probe",
        agent,
      });
    }
  });
});

Deno.test("probe: free text is cut with its length; short tokens and versions survive", async () => {
  await withFixture(async (f, repoDir) => {
    const { written } = await probeAll(f, repoDir);
    for (const agent of ["pi", "amp", "devin"]) {
      const item = written.items.get(`agent-sessions-probe-${agent}`)!;
      const text = JSON.stringify(item);
      assert(/… \(\d+ chars\)/.test(text), `${agent} has no cut text`);
      // A prompt's start may show, never the whole prompt.
      assert(LONG_PROMPTS.some((p) => text.includes(p.slice(0, 30))));
    }
    const pi = JSON.stringify(written.items.get("agent-sessions-probe-pi"));
    for (const token of KEPT_TOKENS) assert(pi.includes(`"${token}"`), token);
    const amp = written.items.get(
      "agent-sessions-probe-amp",
    ) as AgentSessionsProbe;
    assert(
      amp.versions.some((v) =>
        v.path === "env.initial.platform.clientVersion" &&
        v.values.includes("0.0.1760000000-g01d6fa")
      ),
      JSON.stringify(amp.versions),
    );
    const devin = written.items.get(
      "agent-sessions-probe-devin",
    ) as AgentSessionsProbe;
    assertEquals(devin.sqlite[0].tables.map((t) => t.name), [
      "messages",
      "sessions",
    ]);
    assert(
      devin.keyPaths.some((k) =>
        k.path === "messages.meta.model" &&
        k.tokens?.some((t) => t.value === "claude-sonnet-4-5")
      ),
    );
  });
});

Deno.test("probe: layout replaces ids, dates and the cwd folder; credentials are never listed", async () => {
  await withFixture(async (f, repoDir) => {
    const { written } = await probeAll(f, repoDir);
    const pi = written.items.get(
      "agent-sessions-probe-pi",
    ) as AgentSessionsProbe;
    assertEquals(pi.layout.files, 4);
    assertEquals(pi.layout.patterns.map((p) => p.pattern), [
      "<cwd>/<timestamp>_<uuid>.jsonl",
    ]);
    assert(pi.turn && pi.turn.length >= 4, "pi has a whole turn");
    const amp = written.items.get(
      "agent-sessions-probe-amp",
    ) as AgentSessionsProbe;
    assertEquals(amp.layout.patterns[0].pattern, "T-<uuid>.json");
  });
});

Deno.test("probe: a binary root gives layout and size only, and says samples need the format", async () => {
  await withFixture(async (f, repoDir) => {
    const { written } = await probeAll(f, repoDir);
    const ws = written.items.get(
      "agent-sessions-probe-windsurf",
    ) as AgentSessionsProbe;
    assertEquals(ws.layout.files, 3);
    assertEquals(ws.samples, []);
    assertEquals(ws.keyPaths, []);
    assert(ws.notes.some((n) => n.includes("Samples need the format first")));
  });
});

Deno.test("probe: an existing Markdown is not replaced without replace", async () => {
  await withFixture(async (f, repoDir) => {
    await Deno.writeTextFile(join(repoDir, probeFileName("pi")), "my edits");
    const { ctx, written } = fakeCtx();
    const run = {
      roots: [root("pi", f.pi)],
      identity: FIXTURE_IDENTITY,
      repoDir,
      replace: false,
      now: new Date(),
      probeVersion: "test",
    };
    await assertRejects(() => runProbe(ctx, run), ProbeFileExistsError);
    assertEquals(
      await Deno.readTextFile(join(repoDir, probeFileName("pi"))),
      "my edits",
    );
    assertEquals(written.items.size, 0);
    await runProbe(ctx, { ...run, replace: true });
    assert(
      (await Deno.readTextFile(join(repoDir, probeFileName("pi")))).startsWith(
        "# Agent history probe",
      ),
    );
  });
});

Deno.test("probe: no root found writes nothing and names where it looked", async () => {
  const repoDir = await Deno.makeTempDir();
  try {
    const { ctx, written } = fakeCtx();
    const result = await runProbe(ctx, {
      roots: [customRoot(join(repoDir, "none"), "~/<dir>/<name>")],
      identity: FIXTURE_IDENTITY,
      repoDir,
      replace: false,
      now: new Date(),
      probeVersion: "test",
    });
    assertEquals(result.dataHandles, []);
    assert(written.logs[0].includes("~/<dir>/<name>"));
    assertEquals([...Deno.readDirSync(repoDir)], []);
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
});

Deno.test("probe: the Markdown stays under 100 KB, samples dropped before structure", async () => {
  const dir = await Deno.makeTempDir();
  try {
    // 15 record types across 3 sessions, each record 40 keys deep in long
    // text: its samples alone are far over the cap.
    const text =
      "some words that are long enough to be cut down and more and more";
    for (const s of ["a", "b", "c"]) {
      const lines = [];
      for (let t = 0; t < 15; t++) {
        const record: Record<string, unknown> = { type: `kind${t}x` };
        for (let k = 0; k < 39; k++) {
          record[`key${k}x`] = Array.from(
            { length: 3 },
            () =>
              Object.fromEntries(
                Array.from(
                  { length: 10 },
                  (_, i) => [`f${i}y`, `${text} ${t} ${k}`],
                ),
              ),
          );
        }
        lines.push(JSON.stringify(record));
      }
      await Deno.writeTextFile(join(dir, `${s}.jsonl`), lines.join("\n"));
    }
    const report = await probeRoot(root("big", dir), {
      identity: FIXTURE_IDENTITY,
      probeVersion: "test",
      now: new Date(),
    });
    const { probe, markdown } = capProbe(report);
    assert(new TextEncoder().encode(markdown).length <= PROBE_MARKDOWN_CAP);
    assert(probe.dropped.samples > 0);
    assert(probe.dropped.turn || !report.turn);
    // Structure outlasts samples: key paths are dropped only after every sample.
    if (probe.dropped.keyPaths > 0) assertEquals(probe.samples, []);
    assert(probe.keyPaths.length > 0);
    assert(markdown.includes("left out"));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("assertProbeSafe: refuses a long string anywhere in a sample", () => {
  const base: AgentSessionsProbe = {
    schemaVersion: 1,
    generatedAt: "2026-11-14T00:00:00.000Z",
    probeVersion: "t",
    agent: "x",
    label: "x",
    root: "~/x",
    note: "n",
    layout: {
      files: 0,
      totalBytes: 0,
      truncated: false,
      extensions: [],
      patterns: [],
    },
    formats: [],
    versions: [],
    keyPaths: [],
    sqlite: [],
    samples: [],
    notes: [],
    dropped: { samples: 0, keyPaths: 0, turn: false },
  };
  assertProbeSafe(base);
  assertThrows(() =>
    assertProbeSafe({
      ...base,
      samples: [{ type: "t", session: "s1", record: { a: ["x".repeat(200)] } }],
    })
  );
  assertThrows(() =>
    assertProbeSafe({
      ...base,
      keyPaths: [{
        path: `a.${"k".repeat(80)}`,
        count: 1,
        sessions: 1,
        types: {},
      }],
    })
  );
});

Deno.test("builtInRoots: pi, Amp, Windsurf and Devin, with their env overrides", () => {
  const env = (vars: Record<string, string>) => ({
    get: (k: string) => vars[k],
  });
  const plain = builtInRoots(env({}), "/home/u");
  assertEquals(plain.map((r) => [r.agent, r.path]), [
    ["pi", "/home/u/.pi/agent/sessions"],
    ["amp", "/home/u/.local/share/amp/threads"],
    ["windsurf", "/home/u/.codeium/windsurf/cascade"],
    ["windsurf-transcripts", "/home/u/.windsurf/transcripts"],
    ["devin", "/home/u/.local/share/devin/cli"],
  ]);
  const moved = builtInRoots(
    env({
      PI_CODING_AGENT_DIR: "/opt/pi",
      XDG_DATA_HOME: "/data",
      DEVIN_SESSIONS_DIR: "/d",
    }),
    "/home/u",
  );
  assertEquals(moved.find((r) => r.agent === "pi")?.path, "/opt/pi/sessions");
  assertEquals(
    moved.find((r) => r.agent === "pi")?.display,
    "$PI_CODING_AGENT_DIR/sessions",
  );
  assertEquals(moved.find((r) => r.agent === "amp")?.path, "/data/amp/threads");
  assertEquals(moved.find((r) => r.agent === "devin")?.path, "/d");
  const session = builtInRoots(
    env({ PI_CODING_AGENT_SESSION_DIR: "/s", PI_CODING_AGENT_DIR: "/opt/pi" }),
    "/home/u",
  );
  assertEquals(session.find((r) => r.agent === "pi")?.path, "/s");
});

Deno.test("walk: a symlink to a credential, out of the root or onto memories is never followed", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const root = join(dir, "root");
    await Deno.mkdir(root);
    await Deno.writeTextFile(join(dir, "secrets.json"), "{}");
    await Deno.writeTextFile(join(dir, "outside.jsonl"), "{}\n");
    await Deno.writeTextFile(join(root, "kept.jsonl"), "{}\n");
    await Deno.symlink(join(dir, "secrets.json"), join(root, "log.json"));
    await Deno.symlink(join(dir, "outside.jsonl"), join(root, "more.jsonl"));
    // A linked folder out of the root, and one onto a memories folder.
    await Deno.mkdir(join(dir, "home"));
    await Deno.writeTextFile(join(dir, "home", "app.json"), "{}");
    await Deno.symlink(join(dir, "home"), join(root, "up"));
    await Deno.mkdir(join(root, "memories"));
    await Deno.writeTextFile(join(root, "memories", "m.jsonl"), "{}\n");
    await Deno.mkdir(join(root, "inner"));
    await Deno.symlink(join(root, "memories"), join(root, "inner", "notes"));
    const { files } = await walkRoot(root);
    assertEquals(files.map((f) => f.rel), ["kept.jsonl"]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("capProbe: a huge SQLite schema and layout still fit the cap", () => {
  const columns = Array.from(
    { length: 200 },
    (_, i) => ({ name: `column_${i}`, type: "TEXT" }),
  );
  const probe: AgentSessionsProbe = {
    schemaVersion: 1,
    generatedAt: "2026-11-14T00:00:00.000Z",
    probeVersion: "t",
    agent: "x",
    label: "x",
    root: "~/x",
    note: "n",
    layout: {
      files: 1,
      totalBytes: 1,
      truncated: false,
      extensions: [],
      patterns: Array.from({ length: 40 }, (_, i) => ({
        pattern: `<name>/<name>/${i}.db`,
        files: 1,
        bytes: 1,
      })),
    },
    formats: [],
    versions: [],
    keyPaths: [],
    sqlite: Array.from({ length: 5 }, (_, d) => ({
      file: `<name>/${d}.db`,
      tables: Array.from(
        { length: 50 },
        (_, t) => ({ name: `table_${t}`, rows: 1, columns }),
      ),
    })),
    samples: [],
    notes: [],
    dropped: { samples: 0, keyPaths: 0, turn: false },
  };
  const { markdown } = capProbe(probe);
  assert(new TextEncoder().encode(markdown).length <= PROBE_MARKDOWN_CAP);
  assert(markdown.includes("SQLite tables"));
});

Deno.test("readSqlite: a huge cell is known only by its size, and rows stop at the file's budget", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const path = join(dir, "big.db");
    const db = new DatabaseSync(path);
    db.exec("CREATE TABLE t (session_id TEXT, body TEXT)");
    const add = db.prepare("INSERT INTO t VALUES (?, ?)");
    // 40 rows of 250 KB each: over the 8 MB budget; one 2 MB cell.
    for (let i = 0; i < 40; i++) add.run(`s${i % 3}`, "w ".repeat(125_000));
    add.run("s0", "x".repeat(2_000_000));
    db.close();
    const r = readSqlite(path, "f", FIXTURE_IDENTITY);
    assert(r.records.length < 41, `${r.records.length} rows read`);
    assert(r.error?.includes("in part"));
    const huge = readSqlite(path, "f", FIXTURE_IDENTITY);
    assertEquals(huge.tables[0].rows, 41);
    // Read alone, the 2 MB cell stands in as its size.
    const one = join(dir, "one.db");
    const db2 = new DatabaseSync(one);
    db2.exec("CREATE TABLE t (body TEXT)");
    db2.prepare("INSERT INTO t VALUES (?)").run("x".repeat(2_000_000));
    db2.close();
    const cell = readSqlite(one, "f", FIXTURE_IDENTITY).records[0].value as {
      body: string;
    };
    assertEquals(cell.body, "<blob:>10K>");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("probe: a failed write removes the Markdown files this run wrote", async () => {
  await withFixture(async (f, repoDir) => {
    const { ctx } = fakeCtx();
    // The second root's file name is taken by a folder, so its write fails.
    await Deno.mkdir(join(repoDir, probeFileName("amp")));
    await assertRejects(() =>
      runProbe(ctx, {
        roots: [root("pi", f.pi), root("amp", f.amp)],
        identity: FIXTURE_IDENTITY,
        repoDir,
        replace: true,
        now: new Date(),
        probeVersion: "test",
      })
    );
    assertFalse(
      [...Deno.readDirSync(repoDir)].some((e) =>
        e.name === probeFileName("pi")
      ),
    );
  });
});

Deno.test("probe: large conversation ids in SQLite are not a version and do not stop the probe", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const db = new DatabaseSync(join(dir, "s.db"));
    db.exec("CREATE TABLE m (conversation_id INTEGER, role TEXT)");
    const add = db.prepare("INSERT INTO m VALUES (?, ?)");
    for (let i = 0; i < 6; i++) {
      add.run(1400000000000000000n + BigInt(i) * 10n ** 17n, "user");
    }
    db.close();
    const report = await probeRoot(root("big", dir), {
      identity: FIXTURE_IDENTITY,
      probeVersion: "test",
      now: new Date(),
    });
    const { probe } = capProbe(report);
    assertProbeSafe(probe);
    assertEquals(probe.versions, []);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("walk: a single-file root linked to a credential, and history.jsonl, are never opened", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(join(dir, "secrets.json"), "{}");
    await Deno.symlink(join(dir, "secrets.json"), join(dir, "export.db"));
    assertEquals((await walkRoot(join(dir, "export.db"))).files, []);
    const root = join(dir, "amp");
    await Deno.mkdir(root);
    await Deno.writeTextFile(join(root, "history.jsonl"), '{"text":"typed"}\n');
    assertEquals((await walkRoot(root)).files, []);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("probe: a JSONL file over 8 MB whose first line hides its format is read line by line", async () => {
  const dir = await Deno.makeTempDir();
  try {
    // A first line longer than the format check reads, no .jsonl extension,
    // and the file over the JSON size limit.
    const first = JSON.stringify({ type: "session", pad: "x ".repeat(40_000) });
    const line = JSON.stringify({ type: "message", text: "y ".repeat(2_000) });
    const lines = [first, ...Array(2_500).fill(line)];
    for (const s of ["a", "b", "c"]) {
      await Deno.writeTextFile(join(dir, `${s}.log`), lines.join("\n"));
    }
    assert((await Deno.stat(join(dir, "a.log"))).size > 8 * 1024 * 1024);
    const report = await probeRoot(root("big", dir), {
      identity: FIXTURE_IDENTITY,
      probeVersion: "test",
      now: new Date(),
    });
    assertFalse(report.notes.some((n) => n.includes("could not be read")));
    assert(report.keyPaths.some((k) => k.path === "type"));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("probe: the extensions list shows at most 20", async () => {
  const dir = await Deno.makeTempDir();
  try {
    for (let i = 0; i < 40; i++) {
      await Deno.writeTextFile(join(dir, `f.e${i}x`), "plain");
    }
    const report = await probeRoot(root("ext", dir), {
      identity: FIXTURE_IDENTITY,
      probeVersion: "test",
      now: new Date(),
    });
    assertEquals(report.layout.extensions.length, 20);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("walk: a file link into memories is skipped; a database folder is entered except Codeium's index", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const root = join(dir, "root");
    await Deno.mkdir(join(root, "memories"), { recursive: true });
    await Deno.writeTextFile(join(root, "memories", "m.md"), "note");
    await Deno.symlink(join(root, "memories", "m.md"), join(root, "notes.md"));
    await Deno.mkdir(join(root, "database"));
    await Deno.writeTextFile(join(root, "database", "s.jsonl"), "{}\n");
    await Deno.mkdir(join(root, ".codeium", "database"), { recursive: true });
    await Deno.writeTextFile(join(root, ".codeium", "database", "i.bin"), "x");
    const { files } = await walkRoot(root);
    assertEquals(files.map((f) => f.rel), ["database/s.jsonl"]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
