import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  type AgentSessionRecord,
  AgentSessionRecordV2Schema,
  agentSessionSummary,
} from "./contract/session_record.ts";
import { type DataHandle, sessionRecordTags } from "./importer.ts";
import { REDACTION_TAG, REDACTION_VERSION } from "./redact.ts";
import {
  compareVersions,
  needsRescrub,
  type RescrubContext,
  rescrubRecord,
  rescrubSessions,
} from "./rescrub.ts";

const CTX = { cwd: "", home: "/home/alice" };

function call(id: string, text: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    tool: "Bash",
    toolKind: "shell" as const,
    start: 0,
    end: 10,
    ok: true,
    text,
    label: "unlabeled" as const,
    ...extra,
  };
}

function record(
  calls: ReturnType<typeof call>[],
  findings: AgentSessionRecord["findings"] = [],
  id = "s1",
  extra: Record<string, unknown> = {},
): AgentSessionRecord {
  return AgentSessionRecordV2Schema.parse({
    ...extra,
    schemaVersion: 2,
    id,
    repo: "demo",
    harness: "claude-code",
    startedAt: "2026-10-30T10:00:00.000Z",
    invocation: "interactive",
    importerVersion: "2026.11.03.1",
    turns: [{
      n: 1,
      start: 0,
      end: 10,
      tokens: { input: 1, output: 1, cacheRead: 0, cacheWrite: 0 },
      calls,
    }],
    findings,
  });
}

const textsOf = (r: AgentSessionRecord) =>
  r.turns.flatMap((t) => t.calls.map((c) => c.text));

Deno.test("rescrubRecord: masks what an older rule missed in calls and findings", () => {
  const out = rescrubRecord(
    record([
      call("a", "for e in bob@3m.com josé@example.com; do echo $e; done"),
      call("b", "/home/alice/notes/ops@1password.com.txt", {
        tool: "Read",
        toolKind: "file-read",
      }),
    ], [{
      severity: "medium",
      title: "Hand edits by bob@3m.com",
      detail: "3 edits of models/x.yaml by bob@3m.com",
      tune: "Use a behavior.",
      callIds: ["a"],
    }]),
    CTX,
  );
  assertEquals(textsOf(out), [
    "for e in ‹email› ‹email›; do echo $e; done",
    "~/notes/‹email›",
  ]);
  assertEquals(out.findings[0].title, "Hand edits by ‹email›");
  assertEquals(out.findings[0].detail, "3 edits of models/x.yaml by ‹email›");
  assertEquals(out.findings[0].tune, "Use a behavior.");
  assert(AgentSessionRecordV2Schema.safeParse(out).success);
});

Deno.test("rescrubRecord: masks a token an older rule left in a category or rule", () => {
  const token = "sk_" + "live_" + "aB3dE5fG7hJ9kL2mN4pQ6rS8";
  const out = rescrubRecord(
    record([
      call("a", "x", {
        label: "bypass",
        category: `other CLI: ${token}`,
        rule: `program = ${token}; no installed extension covers it`,
      }),
      call("b", "x"),
    ]),
    CTX,
  );
  const [a, b] = out.turns[0].calls;
  assertEquals(a.category, "other CLI: ‹redacted›");
  assertEquals(
    a.rule,
    "program = ‹redacted›; no installed extension covers it",
  );
  assertEquals("category" in b || "rule" in b, false);
  AgentSessionRecordV2Schema.parse(out);
});

Deno.test("rescrubRecord: ordinary categories and rules stay as they are", () => {
  const labels = [
    [
      "bypass",
      "git — covered by @swamp/git",
      "program = git; @swamp/git is installed in this repo",
    ],
    [
      "bypass",
      "hand-edited definition",
      "shell write to a swamp-managed path then ran swamp",
    ],
    [
      "bypass",
      "other CLI: pass",
      "program = pass; no installed extension covers it",
    ],
    ["swamp", "swamp access token", "program = swamp"],
    ["neutral", "skill: swamp:token-help", "Skill tool"],
  ].map(([label, category, rule]) => ({ label, category, rule }));
  const before = record(labels.map((l, i) => call(`c${i}`, "x", l)));
  assertEquals(rescrubRecord(before, CTX), before);
});

Deno.test("rescrubRecord: masks a transcript root an older rule kept, given the roots", () => {
  const out = rescrubRecord(
    record([call("a", "cat /data/agents/projects/demo/s1.jsonl")]),
    { ...CTX, logDirs: ["/data/agents/projects"] },
  );
  assertEquals(textsOf(out), ["cat $HARNESS_LOGS/…"]);
});

Deno.test("rescrubRecord: elides a shell call's quoted text, not a path's", () => {
  const out = rescrubRecord(
    record([
      call("a", "git commit -m 'mail kim from the office'"),
      call("b", "notes/'quoted' name.md", {
        tool: "Read",
        toolKind: "file-read",
      }),
    ]),
    CTX,
  );
  assertEquals(textsOf(out), [
    "git commit -m ‹text, 24 chars›",
    "notes/'quoted' name.md",
  ]);
});

Deno.test("rescrubRecord: leaves text that is already redacted as it is", () => {
  const before = record([
    call("a", "git commit -m ‹text, 20 chars› && cat a.ts"),
    call("b", "ls #‹text, 5 chars›\necho done #‹text, 3 chars›"),
    call("c", "cat > f.yaml <<EOF … EOF\nls"),
    call("d", "cat <<EOF …"),
    call(
      "e",
      "curl -H 'Authorization: Bearer ‹redacted›' -u bob:‹redacted› 'https://x/?token=‹redacted›'",
    ),
    call("f", "psql postgres://admin:‹redacted›@db.example.com/app"),
    call("g", "git show 1a2b3c4d5e && mail ‹email› --password ‹redacted›"),
    call("h", "ls ~/notes $SCRATCH $HARNESS_LOGS/… <<< ‹redacted›"),
    call("i", `${"ls x && ".repeat(110)}…`, { truncated: true }),
    call("j", `${"ls x && ".repeat(100)}#‹text, 12 ch…`, { truncated: true }),
  ]);
  assertEquals(rescrubRecord(before, CTX), before);
});

Deno.test("rescrubRecord: a text the mask lengthens is capped again", () => {
  const text = `${"x".repeat(993)} a@b.cd`;
  assertEquals(text.length, 1000);
  const [out] = rescrubRecord(record([call("a", text)]), CTX).turns[0].calls;
  assertEquals(out.text.length, 1000);
  assert(out.text.endsWith("…"));
  assertEquals(out.truncated, true);
});

Deno.test("rescrubRecord: a finding cut to its limit keeps whole characters", () => {
  // The mask is one longer than a@b.cd, which pushes the emoji's low half
  // past the 200-character limit.
  const title = `${"x".repeat(191)} a@b.cd😀`;
  assertEquals(title.length, 200);
  const [f] = rescrubRecord(
    record([call("a", "ls")], [{
      severity: "low",
      title,
      detail: "",
      tune: "",
      callIds: ["a"],
    }]),
    CTX,
  ).findings;
  assertEquals(f.title, `${"x".repeat(191)} ‹email›`);
});

Deno.test("compareVersions: compares CalVer parts as numbers", () => {
  assert(compareVersions("2026.11.25.10", "2026.11.25.2") > 0);
  assert(compareVersions("2026.11.3.1", "2026.11.25.1") < 0);
  assertEquals(compareVersions(REDACTION_VERSION, REDACTION_VERSION), 0);
  assert(needsRescrub(undefined));
  assert(needsRescrub("2026.10.30.1"));
  assert(!needsRescrub(REDACTION_VERSION));
  assert(!needsRescrub("2099.1.1.1"));
  // A tag that is not a version never exempts a record.
  assert(needsRescrub("z"));
  assert(needsRescrub("2026.x"));
});

/** An in-memory host holding stored records, their tags and what was read. */
function host(opts: {
  failWrite?: string;
  failRead?: string;
  failList?: boolean;
  onRead?: (name: string) => void;
} = {}) {
  const store = new Map<string, unknown>();
  const tags = new Map<string, Record<string, string>>();
  const reads: string[] = [];
  const writes: { name: string; tags?: Record<string, string> }[] = [];
  const logs: string[] = [];
  const queries: string[] = [];
  const ctx: RescrubContext = {
    logger: {
      info: (m) => logs.push(`info ${m}`),
      warn: (m) => logs.push(`warn ${m}`),
    },
    queryData: (predicate) => {
      queries.push(predicate);
      if (opts.failList) return Promise.reject(new Error("query timed out"));
      assertEquals(
        predicate,
        `modelName == "sessions" && tags.type == "agent-session"`,
      );
      return Promise.resolve(
        [...store.keys()].map((name) => ({ name, tags: tags.get(name) })),
      );
    },
    readResource: (name) => {
      reads.push(name);
      opts.onRead?.(name);
      if (name === opts.failRead) {
        return Promise.reject(new Error("datastore offline"));
      }
      return Promise.resolve(
        (store.get(name) ?? null) as Record<string, unknown> | null,
      );
    },
    writeResource: (_spec, name, data, overrides) => {
      if (name === opts.failWrite) {
        return Promise.reject(new Error("disk full"));
      }
      writes.push({ name, tags: overrides?.tags });
      store.set(name, structuredClone(data));
      if (overrides?.tags) tags.set(name, overrides.tags);
      return Promise.resolve({ name } as DataHandle);
    },
  };
  /** Stores a record with the tags an import gives it, plus `t`. */
  const put = (name: string, content: unknown, t: Record<string, string>) => {
    store.set(name, content);
    const r = content as Partial<AgentSessionRecord>;
    tags.set(name, {
      type: "agent-session",
      ...(r.turns
        ? {
          summary: JSON.stringify(agentSessionSummary(r as AgentSessionRecord)),
        }
        : {}),
      ...(r.parentSessionId ? { parentSessionId: r.parentSessionId } : {}),
      ...(r.swampUserId ? { swampUserId: r.swampUserId } : {}),
      ...t,
    });
  };
  return { ctx, store, tags, reads, writes, logs, queries, put };
}

Deno.test("rescrubSessions: rewrites records whose redaction is absent or older", async () => {
  const h = host();
  const leaked = record([call("a", "mail bob@3m.com")], [], "s1", {
    swampUserId: "someone-else",
    swampUsername: "someone",
  });
  h.put("untagged", leaked, { repo: "r1" });
  h.put("older", record([call("a", "mail ops@1password.com")]), {
    repo: "r1",
    [REDACTION_TAG]: "2026.10.30.1",
  });
  h.put("current", record([call("a", "mail ‹email›")]), {
    [REDACTION_TAG]: REDACTION_VERSION,
  });
  h.put("newer", record([call("a", "mail ‹email›")]), {
    [REDACTION_TAG]: "2099.1.1.1",
  });

  const result = await rescrubSessions(h.ctx, "sessions", CTX);

  assertEquals(result.rewritten, 2);
  assertEquals(result.left, 0);
  // One listing query; a current or newer record is not even read, and a
  // due one is read again right before it is written.
  assertEquals(h.queries.length, 1);
  assertEquals(h.reads.sort(), ["older", "older", "untagged", "untagged"]);
  assertEquals(
    textsOf(h.store.get("untagged") as AgentSessionRecord),
    ["mail ‹email›"],
  );
  assertEquals(
    textsOf(h.store.get("older") as AgentSessionRecord),
    ["mail ‹email›"],
  );
  // Its tags are derived from the record, as import writes them: the user
  // it was imported as, not whoever runs the pass; type comes from the spec.
  const tags = h.tags.get("untagged")!;
  assertEquals(
    tags,
    sessionRecordTags(h.store.get("untagged") as AgentSessionRecord),
  );
  assertEquals(tags.swampUserId, "someone-else");
  assertEquals(tags.summary, JSON.stringify(agentSessionSummary(leaked)));
  assertEquals(tags[REDACTION_TAG], REDACTION_VERSION);
  assert(h.logs.some((l) => l.includes("swamp data gc")));

  // Once tagged, the next run reads nothing.
  h.reads.length = 0;
  assertEquals((await rescrubSessions(h.ctx, "sessions", CTX)).rewritten, 0);
  assertEquals(h.reads, []);
});

Deno.test("rescrubSessions: leaves what this run imported, and redacts a record rewritten since the listing as it now is", async () => {
  // Another machine's older import adds a call, or moves a subagent to
  // another parent, between the listing and the read: its writes carry no
  // redaction tag. The pass redacts what it reads and derives the tags from
  // it, so content and tags never come from different versions.
  const grown = record([
    call("a", "mail bob@3m.com"),
    call("b", "ls"),
  ]);
  const moved = record([call("a", "mail bob@3m.com")], [], "s3", {
    parentSessionId: "p2",
  });
  const h = host({
    onRead: (name) => {
      if (name === "grown") h.store.set("grown", grown);
      if (name === "moved") h.store.set("moved", moved);
    },
  });
  h.put("justImported", record([call("a", "mail bob@3m.com")]), {});
  h.put("grown", record([call("a", "mail bob@3m.com")]), {});
  h.put(
    "moved",
    record([call("a", "mail bob@3m.com")], [], "s3", { parentSessionId: "p1" }),
    {},
  );

  const result = await rescrubSessions(
    h.ctx,
    "sessions",
    CTX,
    new Set(["justImported"]),
  );

  assertEquals(result.rewritten, 2);
  assertEquals(h.reads.sort(), ["grown", "grown", "moved", "moved"]);
  assertEquals(
    textsOf(h.store.get("justImported") as AgentSessionRecord),
    ["mail bob@3m.com"],
  );
  assertEquals(h.store.get("grown"), rescrubRecord(grown, CTX));
  assertEquals(
    h.tags.get("grown"),
    sessionRecordTags(rescrubRecord(grown, CTX)),
  );
  assertEquals(h.tags.get("moved")?.parentSessionId, "p2");
  assertEquals(
    textsOf(h.store.get("moved") as AgentSessionRecord),
    ["mail ‹email›"],
  );
});

Deno.test("rescrubSessions: records it cannot read or write are left and named once per kind", async () => {
  const h = host({ failWrite: "unwritable", failRead: "offline" });
  h.put("invalid", { schemaVersion: 2, id: "x" }, {});
  h.put("older", { schemaVersion: 1, id: "y" }, {});
  h.put("unwritable", record([call("a", "mail bob@3m.com")]), {});
  h.put("offline", record([call("a", "mail bob@3m.com")]), {});
  h.put("fine", record([call("a", "mail bob@3m.com")]), {});

  const result = await rescrubSessions(h.ctx, "sessions", CTX);

  assertEquals(result.rewritten, 1);
  assertEquals(result.left, 4);
  assertEquals(textsOf(h.store.get("fine") as AgentSessionRecord), [
    "mail ‹email›",
  ]);
  const warns = h.logs.filter((l) => l.startsWith("warn "));
  assertEquals(warns.length, 2);
  assert(warns[0].startsWith("warn Left 2 stored session record(s)"));
  assert(warns[0].includes("invalid (") && warns[0].includes("older ("));
  assert(warns[0].endsWith("swamp data delete sessions <name>"));
  assert(
    warns[1].startsWith("warn Could not redact 2 stored session record(s)"),
  );
  assert(
    warns[1].includes("offline (datastore offline)") &&
      warns[1].includes("unwritable (disk full)"),
  );
  // None was tagged, so the next run tries them again.
  assertEquals(h.tags.get("unwritable")?.[REDACTION_TAG], undefined);
});

Deno.test("rescrubSessions: a failed listing is a warning, not a failure", async () => {
  const h = host({ failList: true });
  h.put("x", record([call("a", "mail bob@3m.com")]), {});
  const result = await rescrubSessions(h.ctx, "sessions", CTX);
  assertEquals(result, { dataHandles: [], rewritten: 0, left: 0 });
  assertEquals(h.reads, []);
  assert(
    h.logs.some((l) =>
      l.startsWith("warn Could not list stored session records") &&
      l.includes("query timed out")
    ),
  );
});

Deno.test("rescrubSessions: a record gone since the listing is skipped quietly", async () => {
  const h = host({ onRead: (name) => h.store.delete(name) });
  h.put("gone", record([call("a", "mail bob@3m.com")]), {});
  const result = await rescrubSessions(h.ctx, "sessions", CTX);
  assertEquals(result, { dataHandles: [], rewritten: 0, left: 0 });
  assertEquals(h.logs, []);
});

Deno.test("rescrubSessions: a record written between its read and the write is left for the next import", async () => {
  const newer = record([call("a", "mail bob@3m.com"), call("b", "ls")]);
  let reads = 0;
  const h = host({
    onRead: (name) => {
      // Another machine writes it after the pass first read it.
      if (name === "busy" && ++reads === 1) {
        queueMicrotask(() => h.store.set("busy", newer));
      }
    },
  });
  h.put("busy", record([call("a", "mail bob@3m.com")]), {});
  const result = await rescrubSessions(h.ctx, "sessions", CTX);
  assertEquals(result.rewritten, 0);
  assertEquals(result.left, 1);
  assertEquals(h.writes, []);
  assertEquals(h.store.get("busy"), newer);
  assert(
    h.logs.some((l) =>
      l.startsWith(
        "info 1 stored session record(s) changed while being redacted",
      )
    ),
  );
});
