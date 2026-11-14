import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { dirname, fromFileUrl, join } from "jsr:@std/path@1.1.4";
import { invocationOf, parseTranscript, toolKind } from "./parse.ts";
import { OVERSIZE_LINE, transcriptLines } from "../sessions/lines.ts";

const lines = (...records: unknown[]) =>
  records.map((r) => typeof r === "string" ? r : JSON.stringify(r)).join("\n");

const base = {
  cwd: "/w",
  version: "2.1.1",
  isSidechain: false,
};

Deno.test("toolKind: maps known tools, never guesses an unknown one", () => {
  assertEquals(toolKind("Bash"), "shell");
  assertEquals(toolKind("MultiEdit"), "file-edit");
  assertEquals(toolKind("Task"), "subagent");
  assertEquals(toolKind("mcp__github__issue"), "mcp");
  assertEquals(toolKind("Monitor"), "other");
  assertEquals(toolKind("Shiny"), "unknown");
});

Deno.test("invocationOf: sdk entrypoints are headless, the CLI interactive", () => {
  assertEquals(invocationOf("sdk-cli"), "headless");
  assertEquals(invocationOf("sdk-ts"), "headless");
  assertEquals(invocationOf("cli"), "interactive");
  assertEquals(invocationOf("claude-vscode"), "interactive");
  assertEquals(invocationOf("mystery"), "unknown");
  assertEquals(invocationOf(undefined), "unknown");
});

Deno.test("parseTranscript: ignores unknown record types and bad lines, counting the bad ones", () => {
  const parsed = parseTranscript(
    lines(
      "not json",
      "[1,2]",
      { type: "summary", summary: "x" },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        message: { content: "go" },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:01Z",
        message: { id: "m", model: "<synthetic>", content: [] },
      },
    ),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.skippedLines, 2);
  assertEquals(parsed.turns.length, 1);
  // A synthetic error reply is not a model.
  assertEquals(parsed.model, undefined);
});

Deno.test("parseTranscript: a prompt with text blocks starts a turn; a tool result does not", () => {
  const parsed = parseTranscript(
    lines(
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        message: {
          content: [{ type: "text", text: "with image" }, { type: "image" }],
        },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:01Z",
        message: { content: [{ type: "tool_result", tool_use_id: "x" }] },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:02Z",
        isMeta: true,
        message: { content: "meta" },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:03Z",
        origin: { kind: "task-notification" },
        message: { content: "done" },
      },
    ),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.turns.length, 1);
});

Deno.test("parseTranscript: a call with no result keeps its start as its end and is not ok", () => {
  const parsed = parseTranscript(
    lines(
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        message: { content: "go" },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:02Z",
        message: {
          id: "m",
          content: [{
            type: "tool_use",
            id: "t1",
            name: "Bash",
            input: { command: "sleep 9" },
          }],
        },
      },
    ),
    { sidechain: false, redact: {} },
  );
  const [call] = parsed.turns[0].calls;
  assertEquals([call.start, call.end, call.ok], [2000, 2000, false]);
});

Deno.test("parseTranscript: a skill started by a slash command keeps its calls and tokens", () => {
  const parsed = parseTranscript(
    lines(
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        origin: { kind: "human" },
        message: {
          content:
            "<command-message>swamp</command-message>\n<command-name>/swamp</command-name>",
        },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        isMeta: true,
        message: { content: [{ type: "text", text: "skill body" }] },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:01Z",
        message: {
          id: "m",
          usage: { input_tokens: 4, output_tokens: 5 },
          content: [{
            type: "tool_use",
            id: "t1",
            name: "Bash",
            input: { command: "swamp model list" },
          }],
        },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:02Z",
        message: { content: "<local-command-stdout>ok</local-command-stdout>" },
      },
    ),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.turns.length, 1);
  assertEquals(parsed.turns[0].calls.length, 1);
  assertEquals(parsed.turns[0].tokens.output, 5);
});

Deno.test("parseTranscript: a reply before any recognised prompt still gets a turn", () => {
  const parsed = parseTranscript(
    lines({
      ...base,
      type: "assistant",
      timestamp: "2026-10-30T10:00:01Z",
      message: {
        id: "m",
        content: [{ type: "tool_use", id: "t1", name: "Read", input: {} }],
      },
    }),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.turns.length, 1);
  assertEquals(parsed.turns[0].calls[0].id, "t1");
});

Deno.test("parseTranscript: calls past the per-turn limit are dropped and counted", () => {
  const uses = Array.from({ length: 2005 }, (_, i) => ({
    type: "tool_use",
    id: `t${i}`,
    name: "Bash",
    input: { command: "ls" },
  }));
  const parsed = parseTranscript(
    lines(
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        message: { content: "go" },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:01Z",
        message: { id: "m", content: uses },
      },
    ),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.turns[0].calls.length, 2000);
  assertEquals(parsed.droppedCalls, 5);
});

Deno.test("parseTranscript: an out-of-range exit code is left out and token sums are capped", () => {
  const parsed = parseTranscript(
    lines(
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:00Z",
        message: { content: "go" },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:01Z",
        message: {
          id: "m1",
          usage: { input_tokens: Number.MAX_SAFE_INTEGER },
          content: [{ type: "tool_use", id: "t1", name: "Bash", input: {} }],
        },
      },
      {
        ...base,
        type: "assistant",
        timestamp: "2026-10-30T10:00:01Z",
        message: { id: "m2", usage: { input_tokens: 5e20 }, content: [] },
      },
      {
        ...base,
        type: "user",
        timestamp: "2026-10-30T10:00:02Z",
        message: {
          content: [{
            type: "tool_result",
            tool_use_id: "t1",
            is_error: true,
            content: "Exit code 99999999999999999999",
          }],
        },
      },
    ),
    { sidechain: false, redact: {} },
  );
  assertEquals(parsed.turns[0].calls[0].exitCode, undefined);
  assertEquals(parsed.turns[0].tokens.input, Number.MAX_SAFE_INTEGER);
});

Deno.test("parseTranscript: calls are labelled from their unredacted action, unlabeled without a labeller", () => {
  const text = lines(
    {
      ...base,
      type: "user",
      timestamp: "2026-10-30T10:00:00Z",
      message: { content: "go" },
    },
    {
      ...base,
      type: "assistant",
      timestamp: "2026-10-30T10:00:01Z",
      message: {
        id: "m",
        content: [{
          type: "tool_use",
          id: "t1",
          name: "Bash",
          input: { command: "cat > a <<EOF\nbody\nEOF" },
        }],
      },
    },
  );
  const seen: unknown[] = [];
  const labelled = parseTranscript(text, {
    sidechain: false,
    redact: {},
    label: (tool, action) => {
      seen.push([tool, action]);
      return { label: "neutral", category: "c", rule: "r" };
    },
  });
  // The labeller sees the heredoc body that the stored text drops.
  assertEquals(seen, [[
    "Bash",
    { kind: "shell", command: "cat > a <<EOF\nbody\nEOF" },
  ]]);
  const call = labelled.turns[0].calls[0];
  assertEquals([call.label, call.category, call.rule], ["neutral", "c", "r"]);
  assertEquals(call.text, "cat > a <<EOF … EOF");
  const plain = parseTranscript(text, { sidechain: false, redact: {} });
  assertEquals(plain.turns[0].calls[0].label, "unlabeled");
  assertEquals(plain.turns[0].calls[0].category, undefined);
});

Deno.test("parseTranscript: keeps each turn's prompt and cwd only when asked", () => {
  const text = lines(
    {
      ...base,
      type: "assistant",
      timestamp: "2026-10-30T09:59:59Z",
      message: { id: "m0", content: [] },
    },
    {
      ...base,
      type: "user",
      timestamp: "2026-10-30T10:00:00Z",
      message: { content: "Deploy the site" },
    },
    {
      ...base,
      cwd: "/w/sub",
      type: "user",
      timestamp: "2026-10-30T10:00:05Z",
      message: {
        content: [{ type: "text", text: "line one" }, { type: "image" }, {
          type: "text",
          text: "line two",
        }],
      },
    },
  );
  const without = parseTranscript(text, { sidechain: false, redact: {} });
  assertEquals("prompts" in without, false);
  const parsed = parseTranscript(text, {
    sidechain: false,
    redact: {},
    prompts: true,
  });
  // The reply before any prompt has a turn of its own, with no prompt.
  assertEquals(parsed.prompts, [
    undefined,
    { text: "Deploy the site", cwd: "/w" },
    { text: "line one\nline two", cwd: "/w/sub" },
  ]);
});

Deno.test("parseTranscript: reads a file's lines as it reads its text (swamp-club#4742)", async () => {
  const dir = join(dirname(fromFileUrl(import.meta.url)), "..", "testdata");
  const fixtures: Array<[string, boolean]> = [
    ["track-star.jsonl", false],
    ["track-star-subagent.jsonl", true],
    ["gatorwalk.jsonl", false],
    ["status-checker.jsonl", false],
  ];
  for (const [name, sidechain] of fixtures) {
    const path = join(dir, "sessions", name);
    const options = {
      sidechain,
      redact: { home: "${HOME}", logDirs: [] },
      root: "${ROOT}",
      prompts: true,
    };
    const fromText = parseTranscript(await Deno.readTextFile(path), options);
    assert(fromText.turns.length > 0, name);
    assertEquals(parseTranscript(transcriptLines(path), options), fromText);
    assertEquals(
      parseTranscript(transcriptLines(path, { chunkBytes: 7 }), options),
      fromText,
    );
  }
});

Deno.test("parseTranscript: a line too long to keep counts as skipped", () => {
  const parsed = parseTranscript(
    [
      JSON.stringify({ ...base, type: "user", message: { content: "hi" } }),
      OVERSIZE_LINE,
    ],
    { sidechain: false, redact: { home: "/h", logDirs: [] } },
  );
  assertEquals(parsed.turns.length, 1);
  assertEquals(parsed.skippedLines, 1);
});
