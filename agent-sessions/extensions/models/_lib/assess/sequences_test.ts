import { assertEquals } from "jsr:@std/assert@1.0.19";
import type {
  AgentSessionToolCall,
  AgentSessionTurn,
} from "../contract/session_record.ts";
import { coveredPrograms, coveredRuns } from "./covered.ts";
import {
  callSteps,
  priceMatches,
  sequenceMatches,
  sessionSteps,
} from "./sequences.ts";
import { minedTurns, type SessionInput } from "./sessions.ts";

let n = 0;
function call(
  text: string,
  over: Partial<AgentSessionToolCall> = {},
): AgentSessionToolCall {
  n++;
  return {
    id: `c${n}`,
    tool: "Bash",
    toolKind: "shell",
    start: n * 10,
    end: n * 10 + 5,
    ok: true,
    text,
    label: "bypass",
    category: "other CLI",
    rule: "test",
    ...over,
  } as AgentSessionToolCall;
}

function turn(
  i: number,
  calls: AgentSessionToolCall[],
  input = 100,
): AgentSessionTurn {
  return {
    n: i + 1,
    start: i * 1000,
    end: i * 1000 + 500,
    tokens: { input, output: 0, cacheRead: 0, cacheWrite: 0 },
    calls,
  };
}

function session(turns: AgentSessionTurn[]): SessionInput {
  return {
    harness: "claude-code",
    sessionId: "s1",
    invocation: "interactive",
    startedAtMs: 0,
    cwd: "/repo",
    turns,
    prompts: turns.map(() => undefined),
    delegated: new Map(),
  };
}

Deno.test("shell segments become program-subcommand steps; read-only ones drop", () => {
  assertEquals(
    callSteps(
      call("cd x && git add -A && git commit -m ‹text, 3 chars› | cat"),
    ),
    ["git add", "git commit"],
  );
  assertEquals(callSteps(call("git status && git log -5 && ls")), []);
  assertEquals(callSteps(call("deno fmt && deno test -A src/")), [
    "deno fmt",
    "deno test",
  ]);
  assertEquals(callSteps(call("git -C repo push origin main")), ["git push"]);
});

Deno.test("inline scripts and shell set-up make no step", () => {
  assertEquals(callSteps(call("python3 -c ‹text, 40 chars›")), []);
  assertEquals(callSteps(call("python3 -I - <<EOF … EOF")), []);
  assertEquals(callSteps(call("node -e ‹text, 9 chars›")), []);
  assertEquals(callSteps(call("eval $(ssh-agent) && id -u")), []);
  assertEquals(callSteps(call("python3 scripts/build.py")), ["python3"]);
});

Deno.test("skills and MCP tools are steps; reads, edits and subagents are not", () => {
  assertEquals(
    callSteps(call("deploy", { tool: "Skill", toolKind: "skill" })),
    ["skill deploy"],
  );
  assertEquals(
    callSteps(call("", { tool: "mcp__linear__create_issue", toolKind: "mcp" })),
    ["mcp linear.create_issue"],
  );
  assertEquals(
    callSteps(call("a.ts", { tool: "Read", toolKind: "file-read" })),
    [],
  );
  assertEquals(
    callSteps(call("a.ts", { tool: "Edit", toolKind: "file-edit" })),
    [],
  );
  assertEquals(
    callSteps(call("", { tool: "Agent", toolKind: "subagent" })),
    [],
  );
});

Deno.test("sequences are 2 to 5 distinct neighbouring steps", () => {
  const turns = minedTurns(session([
    turn(0, [
      call("deno fmt"),
      call("deno fmt"),
      call("deno check"),
      call("git commit"),
      call("deno fmt"),
    ]),
  ]));
  const steps = sessionSteps(turns);
  // The repeated fmt folds into one step.
  assertEquals(steps.map((s) => s.step), [
    "deno fmt",
    "deno check",
    "git commit",
    "deno fmt",
  ]);
  const keys = sequenceMatches(steps).map((m) => m.steps.join(" > "));
  assertEquals(keys, [
    "deno fmt > deno check",
    "deno fmt > deno check > git commit",
    "deno check > git commit",
    "deno check > git commit > deno fmt",
    "git commit > deno fmt",
  ]);
});

Deno.test("a match is priced at its calls' share of their turns", () => {
  const turns = minedTurns(session([
    turn(
      0,
      [call("git add x"), call("git commit"), call("ls"), call("cat y")],
      400,
    ),
    turn(1, [call("git push")], 50),
  ]));
  const [m] = sequenceMatches(sessionSteps(turns)).filter((m) =>
    m.key === "git add\ngit commit\ngit push"
  );
  const [cost] = priceMatches([m]);
  // Two of the first turn's four calls, and all of the second's.
  assertEquals(cost.input, 200 + 50);
  assertEquals(cost.toolCalls, 3);
  assertEquals(cost.failed, false);
});

Deno.test("covered CLIs count once per turn and program, read-only git aside", () => {
  const programs = coveredPrograms([
    "@swamp/git",
    "@acme/curl-runner",
    "@x/weird name",
  ]);
  assertEquals([...programs].sort(), ["curl", "git"]);
  const turns = minedTurns(session([
    turn(0, [
      call("git status"),
      call("git commit -m x"),
      call("git push", { ok: false }),
      call("curl -s https://x"),
    ], 400),
    turn(1, [call("git log")]),
  ]));
  const runs = coveredRuns(turns, (p) => programs.has(p));
  assertEquals(runs.map((r) => [r.program, r.turn.index, r.calls.length]), [
    ["curl", 0, 1],
    ["git", 0, 2],
  ]);
  const git = runs.find((r) => r.program === "git")!;
  assertEquals(git.cost.failed, true);
  assertEquals(git.cost.input, 200);
});

Deno.test("a help lookup makes no step (swamp-club#4990)", () => {
  assertEquals(callSteps(call("swamp help extension")), []);
  assertEquals(callSteps(call("git help rebase")), []);
  assertEquals(callSteps(call("deno test --help")), []);
  assertEquals(
    callSteps(call("swamp help behavior && swamp extension pull @a/b")),
    ["swamp extension"],
  );
  // A short -h is left alone: it often means something else.
  assertEquals(callSteps(call("du -h build && make -h")), ["make"]);
});

Deno.test("swamp's subcommand aliases are one step (swamp-club#4990)", () => {
  assertEquals(callSteps(call("swamp model method run x go")), [
    "swamp behavior",
  ]);
  assertEquals(callSteps(call("swamp behaviour get x")), ["swamp behavior"]);
  assertEquals(callSteps(call("swamp behavior get x")), ["swamp behavior"]);
  // Only swamp's: another program's `model` stays.
  assertEquals(callSteps(call("ollama model ls")), ["ollama model"]);
});

Deno.test("a match records where its first step sits in the session", () => {
  const steps = sessionSteps(minedTurns(session([
    turn(0, [call("a x"), call("b y"), call("c z")]),
  ])));
  const spans = sequenceMatches(steps).map((m) => [m.key, m.start]);
  assertEquals(spans, [["a x\nb y", 0], ["a x\nb y\nc z", 0], ["b y\nc z", 1]]);
});
