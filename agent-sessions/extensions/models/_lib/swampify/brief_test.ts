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
  readSwampifyPageLink,
  SWAMPIFY_KICKOFF_ALL_HISTORY_LINE,
  SWAMPIFY_KICKOFF_IN_PAGE_LINE,
  SWAMPIFY_KICKOFF_MARKER,
  SWAMPIFY_KICKOFF_SCOPE_LINE,
  SWAMPIFY_PAGE_LINK_LABEL,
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
function startBrief(taskText: string, pageLine?: string): string {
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
    ...(pageLine === undefined ? [] : [pageLine]),
    "",
  ].join("\n");
}

/**
 * The page link line core adds as the last line of a swampify brief's context
 * (swamp-club#4713): `SWAMPIFY_PAGE_LINE_PREFIX`, then
 * `<origin>/dashboard/w/<workspace, URI-encoded>/swampify`. Core's brief test
 * pins the same prefix and shape; change them together.
 */
const PINNED_PAGE_LINE =
  "- Swampify page: http://127.0.0.1:41929/dashboard/w/swampify/swampify";
const PAGE_URL = "http://127.0.0.1:41929/dashboard/w/swampify/swampify";

/**
 * The kick-off task text swamp core writes (swamp-club#4705), as
 * `SwampifyKickoff.render` in core's `src/domain/start/swampify_kickoff.ts`
 * renders it. Only the marker, window, scope and excluded-paths lines are the
 * contract, matched wherever they sit; core's kick-off test pins the same
 * lines, and the steps around them may change freely.
 */
function kickoffText(
  windowDays: number | "all",
  exclude: readonly string[],
  inPage = false,
): string {
  return [
    "Swampify kick-off: start from your past sessions",
    SWAMPIFY_KICKOFF_MARKER,
    "",
    windowDays === "all"
      ? SWAMPIFY_KICKOFF_ALL_HISTORY_LINE
      : `Window: last ${windowDays} days`,
    SWAMPIFY_KICKOFF_SCOPE_LINE,
    ...(exclude.length === 0
      ? ["Excluded paths: none"]
      : ["Excluded paths:", "", "```json", JSON.stringify(exclude), "```"]),
    ...(inPage ? [SWAMPIFY_KICKOFF_IN_PAGE_LINE] : []),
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
    window: { days: 30 },
    exclude: [],
    inPage: false,
  });
});

Deno.test("brief: a kick-off brief gives its excluded paths verbatim", () => {
  const exclude = ["~/src/client-repo", "/srv/other"];
  assertEquals(classifySwampifyBrief(startBrief(kickoffText(7, exclude))), {
    kind: "kickoff",
    window: { days: 7 },
    exclude,
    inPage: false,
  });
});

Deno.test("brief: a kick-off brief written with CRLF reads the same", () => {
  const text = startBrief(kickoffText(90, ["~/a"])).replaceAll("\n", "\r\n");
  assertEquals(classifySwampifyBrief(text), {
    kind: "kickoff",
    window: { days: 90 },
    exclude: ["~/a"],
    inPage: false,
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
      SWAMPIFY_KICKOFF_ALL_HISTORY_LINE,
      SWAMPIFY_KICKOFF_SCOPE_LINE,
      "Excluded paths:",
      "pick --input optionId=",
      SWAMPIFY_PAGE_LINK_LABEL.trim(),
    ]
  ) {
    assert(skill.includes(line), `SKILL.md does not quote ${line}`);
  }
});

Deno.test("brief: the page link line is the pinned text", () => {
  assertEquals(SWAMPIFY_PAGE_LINK_LABEL + PAGE_URL, PINNED_PAGE_LINE);
});

Deno.test("brief: a kick-off brief with the page line keeps its kind and gives the link", () => {
  const brief = startBrief(
    kickoffText(7, ["~/src/client-repo"]),
    PINNED_PAGE_LINE,
  );
  assertEquals(classifySwampifyBrief(brief), {
    kind: "kickoff",
    window: { days: 7 },
    exclude: ["~/src/client-repo"],
    inPage: false,
  });
  assertEquals(readSwampifyPageLink(brief), PAGE_URL);
});

Deno.test("brief: a build brief with the page line keeps its kind and gives the link", () => {
  const task = swampifyBuildTask({
    behavior: "swampify",
    option: OPTION,
    candidates: [CANDIDATE],
  })!;
  const brief = startBrief(task, PINNED_PAGE_LINE);
  assertEquals(classifySwampifyBrief(brief), {
    kind: "build",
    behavior: "swampify",
    optionId: OPTION.id,
  });
  assertEquals(readSwampifyPageLink(brief), PAGE_URL);
});

Deno.test("brief: no page line, or core's own build brief file, gives no link", () => {
  assertEquals(readSwampifyPageLink(startBrief(kickoffText(30, []))), null);
  const file = swampifyBuildBrief({
    behavior: "swampify",
    option: OPTION,
    candidates: [CANDIDATE],
  })!;
  assertEquals(readSwampifyPageLink(file), null);
});

Deno.test("brief: any origin, https, and an encoded workspace name read", () => {
  for (
    const url of [
      "https://swamp.example.test/dashboard/w/swampify/swampify",
      "http://10.0.0.5:9000/dashboard/w/my%20repo/swampify",
      "http://[::1]:41929/dashboard/w/swampify/swampify",
    ]
  ) {
    assertEquals(
      readSwampifyPageLink(
        startBrief(kickoffText(30, []), SWAMPIFY_PAGE_LINK_LABEL + url),
      ),
      url,
    );
  }
});

Deno.test("brief: a page line that is not one page address in core's shape gives no link", () => {
  for (
    const line of [
      "- Swampify page:",
      "- Swampify page: ",
      "- Swampify page: see the dashboard",
      `${PINNED_PAGE_LINE} (open it)`,
      "- Swampify page: file:///etc/passwd",
      "- Swampify page: javascript:alert(1)",
      `- Swampify page: [the page](${PAGE_URL})`,
      `- Swampify page:${PAGE_URL}`,
      // not core's shape: the old route, a token in the query, a fragment,
      // credentials, a missing or escaping workspace, a path after the page
      "- Swampify page: http://127.0.0.1:41929/dashboard/swampify",
      `- Swampify page: ${PAGE_URL}?token=abc`,
      `- Swampify page: ${PAGE_URL}#t=abc`,
      "- Swampify page: http://u:p@127.0.0.1:41929/dashboard/w/swampify/swampify",
      "- Swampify page: http://127.0.0.1:41929/dashboard/w//swampify",
      "- Swampify page: http://127.0.0.1:41929/dashboard/w/../swampify",
      "- Swampify page: http://127.0.0.1:41929/dashboard/w/%E0%A4%A/swampify",
      `- Swampify page: ${PAGE_URL}/extra`,
    ]
  ) {
    assertEquals(
      readSwampifyPageLink(startBrief(kickoffText(30, []), line)),
      null,
      line,
    );
  }
});

Deno.test("brief: the page link reads through CRLF line ends", () => {
  const brief = startBrief(kickoffText(30, []), PINNED_PAGE_LINE)
    .replaceAll("\n", "\r\n");
  assertEquals(readSwampifyPageLink(brief), PAGE_URL);
});

Deno.test("brief: a page line outside a start brief gives no link", () => {
  assertEquals(readSwampifyPageLink(`notes\n${PINNED_PAGE_LINE}\n`), null);
});

/**
 * The all-history window line, pinned word for word: swamp core's kick-off
 * test pins the same text (swamp-club#4751). The marker stays
 * `<!-- swampify kick-off v1 -->` on purpose: a skill older than this line
 * reads such a brief as an unreadable kick-off and asks for the window, where
 * a v2 marker would hand the brief to getting-started.
 */
Deno.test("brief: the all-history window line is the pinned text and reads as all history", () => {
  assertEquals(SWAMPIFY_KICKOFF_ALL_HISTORY_LINE, "Window: all history");
  assertEquals(SWAMPIFY_KICKOFF_MARKER, "<!-- swampify kick-off v1 -->");
  const brief = startBrief(kickoffText("all", ["~/src/client-repo"]));
  assert(brief.includes("\nWindow: all history\n"));
  assertEquals(classifySwampifyBrief(brief), {
    kind: "kickoff",
    window: "all",
    exclude: ["~/src/client-repo"],
    inPage: false,
  });
  // 180 and 365 days keep the day-count line.
  for (const days of [180, 365]) {
    assertEquals(
      classifySwampifyBrief(startBrief(kickoffText(days, []))),
      { kind: "kickoff", window: { days }, exclude: [], inPage: false },
    );
  }
  // Only the exact line counts: anything else is unreadable, never guessed.
  for (
    const line of ["Window: all", "Window: All history", "Window: all history."]
  ) {
    assertEquals(
      classifySwampifyBrief(
        startBrief(kickoffText("all", [])).replace(
          SWAMPIFY_KICKOFF_ALL_HISTORY_LINE,
          line,
        ),
      ),
      { kind: "kickoff-unreadable", reason: "no Window line" },
    );
  }
});

Deno.test("brief: an in-page kick-off is read as in the page, with the pinned line", () => {
  assertEquals(
    SWAMPIFY_KICKOFF_IN_PAGE_LINE,
    "Run: in the swamp start page, with the user's consent",
  );
  assertEquals(
    classifySwampifyBrief(startBrief(kickoffText(30, ["~/a"], true))),
    { kind: "kickoff", window: { days: 30 }, exclude: ["~/a"], inPage: true },
  );
});

Deno.test("brief: the in-page line counts only right after the excluded paths", () => {
  const inSteps = startBrief(kickoffText(30, ["~/a"])).replace(
    "3. Follow the swampify skill",
    `${SWAMPIFY_KICKOFF_IN_PAGE_LINE}\n3. Follow the swampify skill`,
  );
  assertEquals(
    classifySwampifyBrief(inSteps),
    { kind: "kickoff", window: { days: 30 }, exclude: ["~/a"], inPage: false },
  );
  assertEquals(
    classifySwampifyBrief(startBrief(kickoffText(30, [], true))),
    { kind: "kickoff", window: { days: 30 }, exclude: [], inPage: true },
  );
});
