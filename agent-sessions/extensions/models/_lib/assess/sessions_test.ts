import { assertEquals } from "jsr:@std/assert@1.0.19";
import type {
  AgentSessionToolCall,
  AgentSessionTurn,
} from "../contract/session_record.ts";
import { minedTurns, promptUnits, type SessionInput } from "./sessions.ts";

function turn(
  i: number,
  input: number,
  calls: Array<Partial<AgentSessionToolCall>> = [],
): AgentSessionTurn {
  return {
    n: i + 1,
    start: i * 1000,
    end: i * 1000 + 100,
    tokens: { input, output: 1, cacheRead: 10, cacheWrite: 0 },
    calls: calls.map((c, k) => ({
      id: `t${i}c${k}`,
      tool: "Bash",
      toolKind: "shell",
      start: i * 1000,
      end: i * 1000 + 10,
      ok: true,
      text: "make",
      label: "bypass",
      category: "x",
      rule: "x",
      ...c,
    })) as AgentSessionToolCall[],
  };
}

function session(
  prompts: Array<string | undefined>,
  delegated = new Map(),
): SessionInput {
  return {
    harness: "claude-code",
    sessionId: "s",
    invocation: "interactive",
    startedAtMs: 1_000_000,
    cwd: "/repo",
    turns: prompts.map((_, i) => turn(i, (i + 1) * 100, [{}])),
    prompts: prompts.map((text, i) =>
      text === undefined
        ? undefined
        : { text, ...(i === 2 ? { cwd: "/repo/sub" } : {}) }
    ),
    delegated,
  };
}

Deno.test("go-aheads and numbered answers join the unit before them", () => {
  const s = session([
    "Deploy the site",
    "yes",
    "1) yes\n2) staging",
    "Write the changelog",
  ]);
  const units = promptUnits(s, minedTurns(s));
  assertEquals(units.map((u) => u.key), [
    "deploy the site",
    "write the changelog",
  ]);
  assertEquals(units[0].cost.input, 100 + 200 + 300);
  assertEquals(units[0].cost.toolCalls, 3);
  assertEquals(units[1].cost.input, 400);
  // The cwd a prompt names carries to later turns.
  assertEquals(units[1].cwd, "/repo/sub");
  assertEquals(units[0].atMs, 1_000_000);
});

Deno.test("an injected message ends the unit and costs no chore", () => {
  const s = session([
    "Deploy the site",
    "<teammate-message>stop</teammate-message>",
    "yes",
  ]);
  const units = promptUnits(s, minedTurns(s));
  assertEquals(units.length, 1);
  assertEquals(units[0].cost.input, 100);
});

Deno.test("a go-ahead opening a session starts nothing", () => {
  const s = session(["approve and go", "Deploy the site"]);
  assertEquals(promptUnits(s, minedTurns(s)).map((u) => u.key), [
    "deploy the site",
  ]);
});

Deno.test("a subagent's cost joins the turn whose call started it, not its time", () => {
  const s = session(
    ["Deploy the site"],
    new Map([["t0c0", {
      input: 50,
      output: 5,
      cacheRead: 0,
      cacheWrite: 0,
      toolCalls: 4,
      activeMs: 99999,
      failed: true,
    }]]),
  );
  const [t] = minedTurns(s);
  assertEquals(t.cost.input, 150);
  assertEquals(t.cost.toolCalls, 5);
  assertEquals(t.cost.activeMs, 100);
  assertEquals(t.cost.failed, true);
});

Deno.test("a numbered first prompt after a reply-only turn starts a unit", () => {
  const s = session([undefined, "1. run the tests\n2. deploy"]);
  assertEquals(promptUnits(s, minedTurns(s)).map((u) => u.key), [
    "<n>. run the tests",
  ]);
});
