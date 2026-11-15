import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import {
  defaultProjectsDir,
  type DiscoverOptions,
  discoverSessions,
  transcriptHead,
} from "./discover.ts";
import { expandHome } from "../sessions/place.ts";
import { RepoResolver } from "../sessions/resolve.ts";
import {
  FOREIGN_ID,
  GIT_AVAILABLE,
  OTHER_REPO_ID,
  writeFixture,
} from "../testdata/fixtures.ts";

const env = (vars: Record<string, string>) => ({ get: (k: string) => vars[k] });

Deno.test("defaultProjectsDir: CLAUDE_CONFIG_DIR wins over home", () => {
  assertEquals(
    defaultProjectsDir(env({ CLAUDE_CONFIG_DIR: "/cfg" }), "/home/a"),
    join("/cfg", "projects"),
  );
  assertEquals(
    defaultProjectsDir(env({}), "/home/a"),
    join("/home/a", ".claude", "projects"),
  );
  assertEquals(defaultProjectsDir(env({}), undefined), undefined);
});

Deno.test("expandHome: expands a leading ~ only", () => {
  assertEquals(
    expandHome("~/worktrees/*/<repo>", "/home/a"),
    "/home/a/worktrees/*/<repo>",
  );
  assertEquals(expandHome("/abs/~x", "/home/a"), "/abs/~x");
  assertEquals(expandHome("~/x", undefined), "~/x");
});

/**
 * Options that import the sessions of `dir`, a folder that is not a git
 * repo, so these tests need no git.
 */
function plainRepo(projectsDir: string, dir: string): DiscoverOptions {
  const resolver = new RepoResolver(undefined, []);
  const repo = resolver.addPlain(dir);
  return {
    projectsDir,
    resolver,
    selects: (r) => r.repo.identity === repo.identity,
    mayHold: () => true,
  };
}

Deno.test("discoverSessions: membership rests on cwd, not on the folder's name", async () => {
  const root = await Deno.makeTempDir();
  const work = await Deno.makeTempDir();
  try {
    const demo = join(work, "demo");
    await Deno.mkdir(demo);
    await Deno.mkdir(join(work, "demo-two"));
    // A folder named nothing like the repo, holding a session that ran in it.
    const odd = join(root, "renamed-by-a-future-claude");
    await Deno.mkdir(odd);
    await Deno.writeTextFile(
      join(odd, "s1.jsonl"),
      JSON.stringify({ type: "summary" }) + "\n" +
        JSON.stringify({
          type: "user",
          cwd: demo,
          message: { content: "x" },
        }) + "\n",
    );
    // A folder named like the repo, holding another repo's session.
    const look = join(root, "-r-demo");
    await Deno.mkdir(look);
    await Deno.writeTextFile(
      join(look, "s2.jsonl"),
      JSON.stringify({ type: "user", cwd: join(work, "demo-two") }) + "\n",
    );
    await Deno.writeTextFile(join(look, "s3.jsonl"), "");
    const { sessions: found, unresolved } = await discoverSessions(
      plainRepo(root, demo),
    );
    // s2 ran in a sibling sharing the repo's prefix, which is no git repo;
    // the empty s3 ran nowhere and is not counted.
    assertEquals(unresolved, 1);
    assertEquals(found.map((s) => s.sessionId), ["s1"]);
    assertEquals(found[0].root, demo);
    assert(found[0].fingerprint.startsWith("s1.jsonl:"));
  } finally {
    await Deno.remove(root, { recursive: true });
    await Deno.remove(work, { recursive: true });
  }
});

Deno.test("transcriptCwd: finds cwd when the first record is longer than the head read", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const path = join(dir, "big.jsonl");
    await Deno.writeTextFile(
      path,
      JSON.stringify({
        type: "user",
        cwd: '/r/demo "quoted"',
        message: { content: [{ type: "image", data: "A".repeat(400_000) }] },
      }) + "\n",
    );
    assertEquals(await transcriptHead(path), { cwd: '/r/demo "quoted"' });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("transcriptHead: a cwd nested in a long first record's content never counts", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const path = join(dir, "big.jsonl");
    // As Claude Code writes it: message first, cwd after, long enough to
    // run past any fixed head.
    await Deno.writeTextFile(
      path,
      `{"type":"user","message":{"content":"${
        "x".repeat(300_000)
      } {\\"cwd\\":\\"/evil\\"}"},"cwd":"/r/demo","gitBranch":"b"}\n`,
    );
    assertEquals(await transcriptHead(path), {
      cwd: "/r/demo",
      gitBranch: "b",
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("discoverSessions: a subagent's meta is part of the fingerprint", async () => {
  const root = await Deno.makeTempDir();
  try {
    const project = join(root, "p");
    await Deno.mkdir(join(project, "s1", "subagents"), { recursive: true });
    await Deno.writeTextFile(
      join(project, "s1.jsonl"),
      JSON.stringify({ type: "user", cwd: project }) + "\n",
    );
    await Deno.writeTextFile(
      join(project, "s1", "subagents", "agent-a.jsonl"),
      "",
    );
    const scan = () => discoverSessions(plainRepo(root, project));
    const before = (await scan()).sessions[0].fingerprint;
    await Deno.writeTextFile(
      join(project, "s1", "subagents", "agent-a.meta.json"),
      JSON.stringify({ agentType: "Plan", toolUseId: "t" }),
    );
    const after = (await scan()).sessions[0].fingerprint;
    assert(after.includes("agent-a.meta.json"));
    assert(before !== after);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

const gitTest = GIT_AVAILABLE ? Deno.test : Deno.test.ignore;

gitTest(
  "discoverSessions: keepUnplaced lists sessions no repo was found for",
  async () => {
    const f = await writeFixture();
    try {
      const options: DiscoverOptions = {
        projectsDir: f.projectsDir,
        // No worktree globs: the removed worktrees' sessions have no repo.
        resolver: new RepoResolver(f.home, []),
        selects: () => true,
        mayHold: () => true,
      };
      const plain = await discoverSessions(options);
      assertEquals(plain.unplaced, []);
      const kept = await discoverSessions({ ...options, keepUnplaced: true });
      assertEquals(kept.unresolved, plain.unresolved);
      assertEquals(kept.unplaced.length, plain.unresolved);
      assert(kept.unplaced.some((s) => s.sessionId === FOREIGN_ID));
      // A session placed in a repo is never also unplaced.
      assert(!kept.unplaced.some((s) => s.sessionId === OTHER_REPO_ID));
      assertEquals(
        kept.sessions.map((s) => s.sessionId),
        plain.sessions.map((s) => s.sessionId),
      );
    } finally {
      await Deno.remove(f.root, { recursive: true });
    }
  },
);

Deno.test("discoverSessions: follows symlinked transcripts and project folders, skips dangling links (swamp-club#4742)", async () => {
  const root = await Deno.makeTempDir();
  const store = await Deno.makeTempDir();
  const work = await Deno.makeTempDir();
  try {
    const demo = join(work, "demo");
    await Deno.mkdir(demo);
    const record = (id: string) =>
      JSON.stringify({ type: "user", cwd: demo, message: { content: id } }) +
      "\n";
    // A transcript linked into a real project folder, beside a dangling link.
    await Deno.writeTextFile(join(store, "s1.jsonl"), record("s1"));
    await Deno.mkdir(join(root, "p"));
    await Deno.symlink(join(store, "s1.jsonl"), join(root, "p", "s1.jsonl"));
    await Deno.symlink(join(store, "gone.jsonl"), join(root, "p", "s2.jsonl"));
    // A whole project folder linked in, its subagents with it.
    const linked = join(store, "linked-project");
    await Deno.mkdir(join(linked, "s3", "subagents"), { recursive: true });
    await Deno.writeTextFile(join(linked, "s3.jsonl"), record("s3"));
    await Deno.writeTextFile(
      join(linked, "s3", "subagents", "agent-a1.jsonl"),
      "{}\n",
    );
    await Deno.symlink(linked, join(root, "q"));
    // A link to a folder that is gone, one that loops, and one whose target
    // runs through a file.
    await Deno.symlink(join(store, "gone-project"), join(root, "r"));
    await Deno.symlink(join(root, "loop"), join(root, "loop"));
    await Deno.symlink(
      join(store, "s1.jsonl", "x"),
      join(root, "p", "s4.jsonl"),
    );
    const { sessions: found } = await discoverSessions(plainRepo(root, demo));
    assertEquals(found.map((s) => s.sessionId), ["s1", "s3"]);
    assertEquals(
      found[1].subagents.map((s) => s.agentId),
      ["a1"],
    );
  } finally {
    for (const d of [root, store, work]) {
      await Deno.remove(d, { recursive: true });
    }
  }
});

Deno.test("discoverSessions: oldestActivity counts a subagent newer than its transcript, before since filters", async () => {
  const root = await Deno.makeTempDir();
  try {
    const project = join(root, "p");
    await Deno.mkdir(join(project, "s1", "subagents"), { recursive: true });
    for (const id of ["s1", "s2"]) {
      await Deno.writeTextFile(
        join(project, `${id}.jsonl`),
        JSON.stringify({ type: "user", cwd: project }) + "\n",
      );
    }
    const sub = join(project, "s1", "subagents", "agent-a.jsonl");
    await Deno.writeTextFile(sub, "");
    const day = (d: string) => new Date(`2026-${d}T12:00:00.000Z`);
    // s1's transcript is the oldest file, but its subagent ran later: s1 was
    // last active on 03-10, after s2's 02-01.
    await Deno.utime(join(project, "s1.jsonl"), day("01-01"), day("01-01"));
    await Deno.utime(sub, day("03-10"), day("03-10"));
    await Deno.utime(join(project, "s2.jsonl"), day("02-01"), day("02-01"));
    // The import does not ask for it, and the subagents are not stat'ed.
    const plain = await discoverSessions(plainRepo(root, project));
    assertEquals(plain.oldestActivity, undefined);
    const all = await discoverSessions({
      ...plainRepo(root, project),
      reportOldest: true,
    });
    assertEquals(all.oldestActivity, day("02-01"));
    assertEquals(all.sessions.length, 2);
    // A since past both still reports how far back the disk goes.
    const later = await discoverSessions({
      ...plainRepo(root, project),
      since: day("03-01"),
      reportOldest: true,
    });
    assertEquals(later.sessions.map((s) => s.sessionId), ["s1"]);
    assertEquals(later.oldestActivity, day("02-01"));
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

/**
 * A temp transcript root and a plain repo for the duplicate-path tests
 * (swamp-club#4750): `line` is a synthetic record that ran in the repo.
 */
async function duplicateRoot(): Promise<{
  root: string;
  store: string;
  demo: string;
  line: string;
  cleanup: () => Promise<void>;
}> {
  const root = await Deno.makeTempDir();
  const store = await Deno.makeTempDir();
  const work = await Deno.makeTempDir();
  const demo = join(work, "demo");
  await Deno.mkdir(demo);
  return {
    root,
    store,
    demo,
    line:
      JSON.stringify({ type: "user", cwd: demo, message: { content: "x" } }) +
      "\n",
    cleanup: async () => {
      for (const d of [root, store, work]) {
        await Deno.remove(d, { recursive: true });
      }
    },
  };
}

Deno.test("discoverSessions: a hard-linked transcript is one session (swamp-club#4750)", async () => {
  const t = await duplicateRoot();
  try {
    for (const p of ["a", "b"]) await Deno.mkdir(join(t.root, p));
    await Deno.writeTextFile(join(t.root, "a", "s1.jsonl"), t.line);
    try {
      await Deno.link(
        join(t.root, "a", "s1.jsonl"),
        join(t.root, "b", "s1.jsonl"),
      );
    } catch {
      // No hard links on this filesystem: nothing to test.
      return;
    }
    const scan = () => discoverSessions(plainRepo(t.root, t.demo));
    const first = await scan();
    assertEquals(first.sessions.map((s) => s.sessionId), ["s1"]);
    assertEquals([...first.seen], ["s1"]);
    // Both paths tie on every key but their name, so the choice is stable.
    assertEquals(first.sessions[0].transcript, join(t.root, "a", "s1.jsonl"));
    assertEquals(
      (await scan()).sessions[0].transcript,
      first.sessions[0].transcript,
    );
  } finally {
    await t.cleanup();
  }
});

Deno.test("discoverSessions: a symlinked transcript or project folder adds no second session, and the real folder's subagents are kept (swamp-club#4750)", async () => {
  const t = await duplicateRoot();
  try {
    // The real session, with a subagent beside it.
    const real = join(t.root, "z-real");
    await Deno.mkdir(join(real, "s1", "subagents"), { recursive: true });
    await Deno.writeTextFile(join(real, "s1.jsonl"), t.line);
    await Deno.writeTextFile(
      join(real, "s1", "subagents", "agent-a1.jsonl"),
      "{}\n",
    );
    // A link to the transcript alone, in a folder that sorts first and has no
    // subagents beside it, and a link to the whole project folder.
    await Deno.mkdir(join(t.root, "a-link"));
    await Deno.symlink(
      join(real, "s1.jsonl"),
      join(t.root, "a-link", "s1.jsonl"),
    );
    await Deno.symlink(real, join(t.root, "m-folder"));
    const { sessions } = await discoverSessions(plainRepo(t.root, t.demo));
    assertEquals(sessions.map((s) => s.sessionId), ["s1"]);
    // Not the transcript link; either the real folder or its link, which
    // hold the same session folder.
    assert(!sessions[0].transcript.startsWith(join(t.root, "a-link")));
    assertEquals(sessions[0].subagents.map((s) => s.agentId), ["a1"]);
  } finally {
    await t.cleanup();
  }
});

Deno.test("discoverSessions: of two different files with one id, the largest is kept, then the one with its session folder, then the newest (swamp-club#4750)", async () => {
  const t = await duplicateRoot();
  try {
    for (const p of ["a", "b"]) await Deno.mkdir(join(t.root, p));
    const first = join(t.root, "a", "s1.jsonl");
    const second = join(t.root, "b", "s1.jsonl");
    const scan = async () =>
      (await discoverSessions(plainRepo(t.root, t.demo))).sessions;
    // A copy, then the session resumed in the other folder: the resumed one
    // holds more, however old the copy's timestamp says the other is.
    await Deno.writeTextFile(first, t.line);
    await Deno.writeTextFile(second, t.line + t.line);
    await Deno.utime(first, 3_000, 3_000);
    await Deno.utime(second, 1_000, 1_000);
    assertEquals((await scan()).map((s) => s.transcript), [second]);
    // A bare copy is newer but the same size: the original, beside its
    // session folder, keeps the subagents.
    await Deno.writeTextFile(second, t.line);
    await Deno.mkdir(join(t.root, "b", "s1", "subagents"), { recursive: true });
    await Deno.writeTextFile(
      join(t.root, "b", "s1", "subagents", "agent-a1.jsonl"),
      "{}\n",
    );
    await Deno.utime(second, 1_000, 1_000);
    const kept = await scan();
    assertEquals(kept.map((s) => s.transcript), [second]);
    assertEquals(kept[0].subagents.map((s) => s.agentId), ["a1"]);
    // Same size and both with a session folder: the newest.
    await Deno.mkdir(join(t.root, "a", "s1"));
    assertEquals((await scan()).map((s) => s.transcript), [first]);
  } finally {
    await t.cleanup();
  }
});

Deno.test("discoverSessions: a hard link that sorts first does not lose the real folder's subagents (swamp-club#4750)", async () => {
  const t = await duplicateRoot();
  try {
    const real = join(t.root, "z-real");
    await Deno.mkdir(join(real, "s1", "subagents"), { recursive: true });
    await Deno.writeTextFile(join(real, "s1.jsonl"), t.line);
    await Deno.writeTextFile(
      join(real, "s1", "subagents", "agent-a1.jsonl"),
      "{}\n",
    );
    await Deno.mkdir(join(t.root, "a-copy"));
    try {
      await Deno.link(
        join(real, "s1.jsonl"),
        join(t.root, "a-copy", "s1.jsonl"),
      );
    } catch {
      // No hard links on this filesystem: nothing to test.
      return;
    }
    const { sessions } = await discoverSessions(plainRepo(t.root, t.demo));
    assertEquals(sessions.map((s) => s.transcript), [join(real, "s1.jsonl")]);
    assertEquals(sessions[0].subagents.map((s) => s.agentId), ["a1"]);
  } finally {
    await t.cleanup();
  }
});

Deno.test("discoverSessions: a session with no repo at two paths is listed once in unplaced (swamp-club#4750)", async () => {
  const t = await duplicateRoot();
  try {
    for (const p of ["a", "b"]) await Deno.mkdir(join(t.root, p));
    const nowhere = JSON.stringify({ type: "user", cwd: t.store }) + "\n";
    await Deno.writeTextFile(join(t.root, "a", "s1.jsonl"), nowhere);
    await Deno.symlink(
      join(t.root, "a", "s1.jsonl"),
      join(t.root, "b", "s1.jsonl"),
    );
    const found = await discoverSessions({
      ...plainRepo(t.root, t.demo),
      keepUnplaced: true,
    });
    assertEquals(found.unresolved, 1);
    assertEquals(found.unplaced.map((s) => s.transcript), [
      join(t.root, "a", "s1.jsonl"),
    ]);
  } finally {
    await t.cleanup();
  }
});
