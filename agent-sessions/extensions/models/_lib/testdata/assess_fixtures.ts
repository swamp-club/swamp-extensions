/**
 * Synthetic transcripts for the assessment's tests (swamp-club#4621), written
 * into a temp home. Never copied from a real session. They hold a repeat of
 * every kind: an interactive prompt (with go-aheads, a numbered answer, an
 * injected command, a teammate message and a paste around it), a call
 * sequence, a covered CLI, a headless Claude Code job and a headless Codex
 * job, plus a session in a folder that is not a repo. Replies and tool
 * output hold the `CANARY` string, which must never reach a candidate set.
 *
 * @module
 */

import { join } from "jsr:@std/path@1.1.4";
import { CANARY, gitInit } from "./fixtures.ts";

type Rec = Record<string, unknown>;

/** Where the assessment fixture lives. */
export interface AssessFixture {
  readonly root: string;
  readonly home: string;
  readonly repoDir: string;
  /** A folder that is not a git repo, whose session is read only with `all`. */
  readonly scratchDir: string;
  readonly projectsDir: string;
  readonly codexDir: string;
}

/** The interactive sessions in the repo, one a day from T0. */
export const INTERACTIVE_IDS = [
  "a0000001-0000-4000-8000-000000000001",
  "a0000001-0000-4000-8000-000000000002",
  "a0000001-0000-4000-8000-000000000003",
  "a0000001-0000-4000-8000-000000000004",
];
/** The session in a folder that is not a repo. */
export const UNPLACED_ID = "a0000001-0000-4000-8000-000000000009";
export const HEADLESS_IDS = [
  "b0000001-0000-4000-8000-000000000001",
  "b0000001-0000-4000-8000-000000000002",
  "b0000001-0000-4000-8000-000000000003",
];
export const CODEX_IDS = [
  "01a20000-0000-7000-8000-000000000001",
  "01a20000-0000-7000-8000-000000000002",
  "01a20000-0000-7000-8000-000000000003",
];

/** The fixture's first day; sessions follow one a day. */
export const T0 = Date.parse("2026-10-20T09:00:00.000Z");
/** A window start before every fixture session. */
export const SINCE = new Date("2026-10-01T00:00:00.000Z");

const DAY = 24 * 60 * 60 * 1000;
const iso = (ms: number) => new Date(ms).toISOString();

function encode(path: string): string {
  return path.replace(/[^A-Za-z0-9]/g, "-");
}

async function writeJsonl(path: string, records: Rec[]): Promise<void> {
  await Deno.writeTextFile(
    path,
    records.map((r) => JSON.stringify(r)).join("\n") + "\n",
  );
}

/** A Claude Code session writer: prompts, replies with calls, results. */
class ClaudeSession {
  readonly records: Rec[] = [];
  #msg = 0;
  #tool = 0;
  constructor(
    readonly cwd: string,
    readonly id: string,
    readonly start: number,
    readonly entrypoint = "cli",
    readonly sidechain = false,
  ) {}

  #common(): Rec {
    return {
      cwd: this.cwd,
      sessionId: this.id,
      version: "2.1.150",
      entrypoint: this.entrypoint,
      isSidechain: this.sidechain,
      userType: "external",
      gitBranch: "main",
    };
  }

  prompt(s: number, text: string): this {
    this.records.push({
      ...this.#common(),
      type: "user",
      timestamp: iso(this.start + s * 1000),
      ...(this.entrypoint === "cli" ? { origin: { kind: "human" } } : {}),
      message: { role: "user", content: text },
    });
    return this;
  }

  /** A reply making these calls; each gets a result a second later. */
  reply(
    s: number,
    calls: Array<
      { name: string; input: Rec; error?: boolean; agentId?: string }
    >,
    tokens: { input: number; output: number; read?: number; write?: number },
  ): string[] {
    const ids = calls.map(() => `toolu_${this.id.slice(0, 8)}_${++this.#tool}`);
    this.records.push({
      ...this.#common(),
      type: "assistant",
      timestamp: iso(this.start + s * 1000),
      message: {
        id: `msg_${this.id.slice(0, 8)}_${++this.#msg}`,
        role: "assistant",
        model: "claude-opus-5-5",
        content: [
          { type: "text", text: `${CANARY}-REPLY working` },
          ...calls.map((c, i) => ({
            type: "tool_use",
            id: ids[i],
            name: c.name,
            input: c.input,
          })),
        ],
        usage: {
          input_tokens: tokens.input,
          output_tokens: tokens.output,
          cache_read_input_tokens: tokens.read ?? 0,
          cache_creation_input_tokens: tokens.write ?? 0,
        },
      },
    });
    calls.forEach((c, i) => {
      this.records.push({
        ...this.#common(),
        type: "user",
        timestamp: iso(this.start + (s + 1) * 1000),
        message: {
          role: "user",
          content: [{
            type: "tool_result",
            tool_use_id: ids[i],
            is_error: c.error === true,
            content: c.error
              ? `Exit code 1\n${CANARY}-OUTPUT failed`
              : `${CANARY}-OUTPUT done`,
          }],
        },
        ...(c.agentId ? { toolUseResult: { agentId: c.agentId } } : {}),
      });
    });
    return ids;
  }

  async write(projectsDir: string): Promise<string> {
    const dir = join(projectsDir, encode(this.cwd));
    await Deno.mkdir(dir, { recursive: true });
    const path = join(dir, `${this.id}.jsonl`);
    await writeJsonl(path, this.records);
    return path;
  }
}

const bash = (command: string, error = false) => ({
  name: "Bash",
  input: { command, description: `${CANARY}-DESC` },
  error,
});

/** One interactive session in the repo: the triage chore and what surrounds it. */
async function interactive(
  f: AssessFixture,
  id: string,
  k: number,
  cwd: string,
): Promise<void> {
  const s = new ClaudeSession(cwd, id, T0 + k * DAY);
  // A built-in command the harness records as a prompt: injected.
  s.prompt(
    0,
    "<command-name>/clear</command-name>\n<command-message>clear</command-message>",
  );
  s.prompt(5, `Triage issue #${120 + k} and fix it`);
  const triage = s.reply(6, [
    bash(`gh issue view ${120 + k}`),
    bash(`git add -A && git commit -m "fix ${CANARY} message"`, k === 2),
    bash("deno fmt && deno check main.ts"),
    bash("curl -s https://api.example.com/status"),
    ...(k === 1
      ? [{
        name: "Agent",
        input: { prompt: `${CANARY}-BRIEF`, subagent_type: "Explore" },
        agentId: "sub1",
      }]
      : []),
  ], { input: 1000, output: 400, read: 20000, write: 3000 });
  // A go-ahead continues the triage.
  s.prompt(20, "yes, go ahead");
  s.reply(21, [bash("git push")], { input: 100, output: 50, read: 5000 });
  // A numbered answer to the agent's questions continues it too.
  s.prompt(30, "1) yes\n2) use the default");
  s.reply(31, [], { input: 50, output: 20 });
  if (k < 3) {
    // A paste: clustered on its inner text, never excerpted.
    s.prompt(
      40,
      `<pasted_content id="p${k}">\nShip the release notes for v1.${k}\nwith the usual checklist\n</pasted_content>`,
    );
    s.reply(41, [bash("deno task release")], { input: 300, output: 100 });
  }
  if (k === 0) {
    // A message from another agent: injected, its turn costs no chore.
    s.prompt(
      50,
      `<teammate-message from="lead">${CANARY}-TEAM stop</teammate-message>`,
    );
    s.reply(51, [bash("deno task release")], { input: 9999, output: 9999 });
  }
  await s.write(f.projectsDir);
  if (k === 1) {
    const sub = new ClaudeSession(cwd, id, T0 + k * DAY + 7000, "cli", true);
    sub.records.push({
      cwd,
      sessionId: id,
      isSidechain: true,
      type: "user",
      timestamp: iso(T0 + k * DAY + 7000),
      message: { role: "user", content: `${CANARY}-BRIEF` },
      agentId: "sub1",
    });
    sub.reply(8, [{ name: "Read", input: { file_path: join(cwd, "a.ts") } }], {
      input: 500,
      output: 200,
    });
    const dir = join(f.projectsDir, encode(cwd), id, "subagents");
    await Deno.mkdir(dir, { recursive: true });
    await writeJsonl(join(dir, "agent-sub1.jsonl"), sub.records);
    await Deno.writeTextFile(
      join(dir, "agent-sub1.meta.json"),
      JSON.stringify({ agentType: "Explore", toolUseId: triage.at(-1) }),
    );
  }
}

/** A headless Claude Code job: the same review prompt, run by automation. */
async function headless(
  f: AssessFixture,
  id: string,
  k: number,
): Promise<void> {
  const s = new ClaudeSession(
    f.repoDir,
    id,
    T0 + k * DAY + 3600_000,
    "sdk-cli",
  );
  s.prompt(0, "Review the open pull request for security issues.\nBe brief.");
  s.reply(1, [bash("swamp model list"), bash("git diff main")], {
    input: 2000,
    output: 300,
  });
  await s.write(f.projectsDir);
}

/** A headless Codex job (codex exec): a UserMessage and one command. */
async function codex(f: AssessFixture, id: string, k: number): Promise<void> {
  const start = T0 + k * DAY + 7200_000;
  const turn = `${id.slice(0, 8)}-turn`;
  const at = (s: number) => iso(start + s * 1000);
  const day = new Date(start);
  const dir = join(
    f.codexDir,
    String(day.getUTCFullYear()),
    String(day.getUTCMonth() + 1).padStart(2, "0"),
    String(day.getUTCDate()).padStart(2, "0"),
  );
  await Deno.mkdir(dir, { recursive: true });
  const stamp = at(0).slice(0, 19).replaceAll(":", "-");
  await writeJsonl(join(dir, `rollout-${stamp}-${id}.jsonl`), [
    {
      timestamp: at(0),
      type: "session_meta",
      payload: {
        id,
        timestamp: at(0),
        cwd: f.repoDir,
        originator: "codex_exec",
        cli_version: "0.166.0",
        thread_source: "user",
        git: { branch: "main" },
      },
    },
    {
      timestamp: at(0),
      type: "event_msg",
      payload: { type: "task_started", turn_id: turn },
    },
    {
      timestamp: at(0),
      type: "turn_context",
      payload: { turn_id: turn, model: "gpt-6.1-sol", cwd: f.repoDir },
    },
    {
      timestamp: at(1),
      type: "event_msg",
      payload: {
        type: "item_completed",
        turn_id: turn,
        item: {
          type: "UserMessage",
          content: [{
            type: "text",
            text: `Summarise yesterday's CI failures for acme/demo run ${k}`,
          }],
        },
      },
    },
    {
      timestamp: at(3),
      type: "event_msg",
      payload: {
        type: "item_completed",
        turn_id: turn,
        started_at_ms: start + 2000,
        completed_at_ms: start + 3000,
        item: {
          type: "CommandExecution",
          id: `cmd-${k}`,
          command: ["bash", "-lc", "gh run list --limit 5"],
          cwd: f.repoDir,
          exit_code: 0,
          status: "completed",
          aggregated_output: `${CANARY}-OUTPUT`,
        },
      },
    },
    {
      timestamp: at(4),
      type: "token_usage_record",
      payload: {
        turn_id: turn,
        response_id: `resp-${k}`,
        usage: {
          input_tokens: 4000,
          cached_input_tokens: 1000,
          output_tokens: 600,
        },
      },
    },
    {
      timestamp: at(5),
      type: "event_msg",
      payload: { type: "task_complete", turn_id: turn },
    },
  ]);
}

/** Writes the assessment fixture into a fresh temp directory. */
export async function writeAssessFixture(): Promise<AssessFixture> {
  const root = await Deno.makeTempDir({ prefix: "agent-sessions-assess-" });
  const home = join(root, "home");
  const repoDir = join(home, "src", "demo");
  const scratchDir = join(home, "scratch");
  await gitInit(repoDir, { remote: "git@example.com:acme/demo.git" });
  await Deno.mkdir(scratchDir, { recursive: true });
  const f: AssessFixture = {
    root,
    home,
    repoDir,
    scratchDir,
    projectsDir: join(home, ".claude", "projects"),
    codexDir: join(home, ".codex", "sessions"),
  };
  for (const [k, id] of INTERACTIVE_IDS.entries()) {
    await interactive(f, id, k, repoDir);
  }
  await interactive(f, UNPLACED_ID, 4, scratchDir);
  for (const [k, id] of HEADLESS_IDS.entries()) await headless(f, id, k);
  for (const [k, id] of CODEX_IDS.entries()) await codex(f, id, k);
  // Every file dated inside the window, as a live machine's would be.
  return f;
}

/** A registry that lists one extension covering `curl`, and one deprecated. */
export function fakeRegistry(): (url: string) => Promise<Response> {
  return (url: string) => {
    const page = Number(new URL(url).searchParams.get("page") ?? "1");
    const body = page === 1
      ? {
        extensions: [
          { name: "@acme/curl-runner" },
          { name: "@acme/gh", deprecatedAt: "2026-01-01T00:00:00Z" },
        ],
        meta: { total: 2, page: 1, perPage: 100 },
      }
      : { extensions: [], meta: { total: 2, page, perPage: 100 } };
    return Promise.resolve(Response.json(body));
  };
}

/**
 * Sessions for swamp-club#4990, one chore each so no window crosses two
 * chores: a dear sequence of swamp's own commands (3 sessions), a cheaper
 * git chore (3), the same extension chore in two orders, one with a help
 * lookup between (2 each, so neither order alone is a candidate), and a
 * help-then-extension lookup (3).
 */
export async function writeSwampOrdersFixture(): Promise<AssessFixture> {
  const root = await Deno.makeTempDir({ prefix: "agent-sessions-4990-" });
  const home = join(root, "home");
  const repoDir = join(home, "src", "demo");
  const scratchDir = join(home, "scratch");
  await gitInit(repoDir, { remote: "git@example.com:acme/demo.git" });
  await Deno.mkdir(scratchDir, { recursive: true });
  const f: AssessFixture = {
    root,
    home,
    repoDir,
    scratchDir,
    projectsDir: join(home, ".claude", "projects"),
    codexDir: join(home, ".codex", "sessions"),
  };
  const chores: Array<{ commands: string[]; input: number }> = [
    ...Array(3).fill({
      commands: ["swamp behavior run probe go", "swamp data query 'x'"],
      input: 50_000,
    }),
    ...Array(3).fill({
      commands: ["git add -A", "git commit -m wip"],
      input: 10_000,
    }),
    ...Array(2).fill({
      commands: ["swamp behavior get probe", "swamp extension pull @acme/x"],
      input: 2_000,
    }),
    ...Array(2).fill({
      commands: [
        "swamp extension search acme",
        "swamp help behavior",
        "swamp model get probe",
      ],
      input: 2_000,
    }),
    ...Array(3).fill({
      commands: ["swamp help extension", "swamp extension pull @acme/y"],
      input: 1_000,
    }),
  ];
  for (const [k, chore] of chores.entries()) {
    const id = `c0004990-0000-4000-8000-${String(k).padStart(12, "0")}`;
    const s = new ClaudeSession(repoDir, id, T0 + k * DAY);
    s.prompt(5, `Run chore number ${k}`);
    s.reply(6, chore.commands.map((c) => bash(c)), {
      input: chore.input,
      output: 100,
    });
    await s.write(f.projectsDir);
  }
  return f;
}
