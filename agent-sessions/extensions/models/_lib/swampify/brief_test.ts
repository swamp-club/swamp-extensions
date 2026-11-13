import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  SWAMPIFY_BRIEF_HEADER,
  swampifyBuildBrief,
  swampifyBuildTask,
  type SwampifyCandidate,
  type SwampifyOfferOption,
} from "../contract/swampify.ts";
import {
  classifySwampifyBrief,
  SWAMPIFY_KICKOFF_MARKER,
  SWAMPIFY_KICKOFF_SCOPE_LINE,
} from "./brief.ts";

// Synthetic fixtures only: no text from a real transcript.

const range = (min: number, median: number, max: number) => ({
  min,
  median,
  max,
});

const CANDIDATE: SwampifyCandidate = {
  id: "a".repeat(32),
  kind: "call-sequence",
  invocation: "interactive",
  label: "synthetic step one → synthetic step two",
  score: 10,
  rank: 1,
  occurrences: 7,
  sessions: 4,
  directories: 2,
  firstSeen: "2026-11-01T00:00:00.000Z",
  lastSeen: "2026-11-09T00:00:00.000Z",
  perOccurrence: {
    tokens: {
      input: range(1, 2, 3),
      output: range(1, 2, 3),
      cacheRead: range(1, 2, 3),
      cacheWrite: range(1, 2, 3),
    },
    weightedTokens: range(1, 2, 3),
    toolCalls: range(1, 2, 3),
    activeMs: range(1, 2, 3),
  },
  failureRate: 0,
  sessionRefs: [],
  steps: ["tool alpha", "tool beta"],
  excerpts: [],
};

const OPTION: SwampifyOfferOption = {
  id: "0123456789abcdef",
  name: "Synthetic chore",
  why: "It repeats.",
  becomes: "behavior",
  outline: ["read the thing", "report it"],
  candidateIds: [CANDIDATE.id],
};

/**
 * swamp core's renderBrief for a swampify-kind task
 * (src/domain/start/brief.ts): the task text verbatim under start's header.
 */
function startBrief(taskText: string): string {
  return [
    SWAMPIFY_BRIEF_HEADER,
    "# Task",
    "",
    taskText,
    "",
    "# Context",
    "",
    "- Workspace: /tmp/synthetic. This is the user's own swamp repo; leave files unrelated to the task alone.",
    "- Agent: Claude Code",
    "",
  ].join("\n");
}

/**
 * The kick-off task text swamp core writes (swamp-club#4705), as
 * `SwampifyKickoff.render` in core's `src/domain/start/swampify_kickoff.ts`
 * renders it. Only the marker, window, scope and excluded-paths lines are the
 * contract, matched wherever they sit; core's kick-off test pins the same
 * lines, and the steps around them may change freely.
 */
function kickoffText(windowDays: number, exclude: readonly string[]): string {
  return [
    "Swampify kick-off: start from your past sessions",
    SWAMPIFY_KICKOFF_MARKER,
    "",
    `Window: last ${windowDays} days`,
    SWAMPIFY_KICKOFF_SCOPE_LINE,
    ...(exclude.length === 0
      ? ["Excluded paths: none"]
      : ["Excluded paths:", "", "```json", JSON.stringify(exclude), "```"]),
    "",
    "1. Run `swamp extension pull @swamp/agent-sessions`. It writes into `.claude/skills` and `.agents/skills`; if a sandbox refuses that, ask the user to let the command run outside it.",
    "2. Run `swamp behavior create @swamp/agent-sessions swampify`, unless a behavior of that type already exists; then use that one.",
    "3. Follow the swampify skill from its first state, with the window and scope above. If the skill isn't available in this session yet, read its SKILL.md where the pull installed it: `.claude/skills/swampify/SKILL.md` for Claude Code, `.agents/skills/swampify/SKILL.md` for Codex.",
    "",
    "The user read what will be read and stored on the swamp start page. Still give the skill's disclosure and wait for the user to agree before anything is read; skip only its window and scope questions.",
  ].join("\n");
}

Deno.test("brief: core's build brief file is a build brief naming its behavior and option", () => {
  const brief = swampifyBuildBrief({
    behavior: "swampify",
    option: OPTION,
    candidates: [CANDIDATE],
  });
  assert(brief !== null);
  assertEquals(classifySwampifyBrief(brief), {
    kind: "build",
    behavior: "swampify",
    optionId: OPTION.id,
  });
});

Deno.test("brief: core's build task under start's swampify layout is a build brief", () => {
  const task = swampifyBuildTask({
    behavior: "@team/swampify",
    option: OPTION,
    candidates: [CANDIDATE],
  });
  assert(task !== null);
  assertEquals(classifySwampifyBrief(startBrief(task)), {
    kind: "build",
    behavior: "@team/swampify",
    optionId: OPTION.id,
  });
});

Deno.test("brief: a kick-off brief gives its window and no excluded paths", () => {
  assertEquals(classifySwampifyBrief(startBrief(kickoffText(30, []))), {
    kind: "kickoff",
    windowDays: 30,
    exclude: [],
  });
});

Deno.test("brief: a kick-off brief gives its excluded paths verbatim", () => {
  const exclude = ["~/src/client-repo", "/srv/other"];
  assertEquals(classifySwampifyBrief(startBrief(kickoffText(7, exclude))), {
    kind: "kickoff",
    windowDays: 7,
    exclude,
  });
});

Deno.test("brief: a kick-off brief written with CRLF reads the same", () => {
  const text = startBrief(kickoffText(90, ["~/a"])).replaceAll("\n", "\r\n");
  assertEquals(classifySwampifyBrief(text), {
    kind: "kickoff",
    windowDays: 90,
    exclude: ["~/a"],
  });
});

Deno.test("brief: a kick-off whose lines cannot be read says why, never guesses", () => {
  const noWindow = startBrief(kickoffText(30, [])).replace(
    "Window: last 30 days",
    "Window: a month",
  );
  assertEquals(classifySwampifyBrief(noWindow), {
    kind: "kickoff-unreadable",
    reason: "no Window line",
  });
  const badJson = startBrief(kickoffText(30, ["~/a"])).replace(
    '["~/a"]',
    "[~/a",
  );
  assertEquals(classifySwampifyBrief(badJson).kind, "kickoff-unreadable");
  const tooLong = startBrief(kickoffText(400, []));
  assertEquals(classifySwampifyBrief(tooLong).kind, "kickoff-unreadable");
});

Deno.test("brief: a typed-task start brief has no Swampify content, so it is getting-started's", () => {
  const typed = [
    SWAMPIFY_BRIEF_HEADER,
    "# Task",
    "",
    "List the pods in my cluster. Also, what should I automate?",
    "",
    "# Context",
    "",
    "- Workspace: /tmp/synthetic. Created by `swamp start`; it holds only Swamp's files.",
    "- Agent: Claude Code",
    "",
    "# How to work on this",
    "",
    "2. Use the swamp-getting-started skill from its brief entry point.",
    "",
  ].join("\n");
  assertEquals(classifySwampifyBrief(typed), { kind: "other" });
});

Deno.test("brief: prose that mentions Swampify, a pick or a window is not a swampify brief", () => {
  const prose = startBrief(
    [
      "Swampify kick-off: start from your past sessions",
      "Window: last 30 days",
      SWAMPIFY_KICKOFF_SCOPE_LINE,
      "Record the pick for option 0123456789abcdef.",
    ].join("\n"),
  );
  assertEquals(classifySwampifyBrief(prose), { kind: "other" });
});

Deno.test("brief: text without start's header on its first line is not a brief", () => {
  const brief = swampifyBuildBrief({
    behavior: "swampify",
    option: OPTION,
    candidates: [CANDIDATE],
  })!;
  assertEquals(classifySwampifyBrief(`\n${brief}`), { kind: "not-a-brief" });
  assertEquals(classifySwampifyBrief(kickoffText(30, [])), {
    kind: "not-a-brief",
  });
});

Deno.test("brief: the skill's Brief entry quotes the lines this reader matches", async () => {
  const skill = await Deno.readTextFile(
    new URL("../../../../.claude/skills/swampify/SKILL.md", import.meta.url),
  );
  for (
    const line of [
      SWAMPIFY_BRIEF_HEADER,
      SWAMPIFY_KICKOFF_MARKER,
      "Window: last N days",
      SWAMPIFY_KICKOFF_SCOPE_LINE,
      "Excluded paths:",
      "pick --input optionId=",
    ]
  ) {
    assert(skill.includes(line), `SKILL.md does not quote ${line}`);
  }
});
