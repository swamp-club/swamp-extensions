/**
 * The swampify skill's state-routing evals (evals/state_routing_evals.json)
 * are run against a model by scripts/swampify_routing_evals.ts. This test
 * checks the cases themselves, without a model: each brief reads as the kind
 * and page link the case declares, and the cases cover the issue's three
 * routes (swamp-club#4714).
 *
 * @module
 */

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { classifySwampifyBrief, readSwampifyPageLink } from "./brief.ts";

const CHOICES = [
  "stop_and_point_to_page",
  "pick_in_terminal",
  "end_and_point_to_page",
  "offer_next_option",
  "run_import_and_assess",
  "answer_other_agent",
] as const;

interface EvalCase {
  id: string;
  brief: {
    file: string;
    text: string;
    kind: "kickoff" | "build";
    pageLink: string | null;
  } | null;
  progress: string;
  userMessage: string | null;
  expected: string;
  pointer: "link" | "named" | null;
  maxReplyLines?: number;
  assessSince?: "none" | "date";
  replyMentions?: string[];
}

const cases: EvalCase[] = JSON.parse(
  await Deno.readTextFile(
    new URL(
      "../../../../.claude/skills/swampify/evals/state_routing_evals.json",
      import.meta.url,
    ),
  ),
);

Deno.test("state routing evals: ids are unique and every choice is known", () => {
  assertEquals(new Set(cases.map((c) => c.id)).size, cases.length);
  for (const c of cases) {
    assert(
      (CHOICES as readonly string[]).includes(c.expected),
      `${c.id}: unknown choice ${c.expected}`,
    );
    assert(c.progress.length > 0, `${c.id}: no progress`);
    if (c.maxReplyLines !== undefined) {
      assert(
        Number.isInteger(c.maxReplyLines) && c.maxReplyLines > 0 &&
          c.pointer !== null,
        `${c.id}: a line budget needs a positive count and a pointer`,
      );
    }
  }
});

Deno.test("state routing evals: each brief reads as the kind and link it declares", () => {
  for (const c of cases) {
    if (c.brief === null) continue;
    assert(
      /^tasks\/[a-z0-9][a-z0-9-]*\.md$/.test(c.brief.file),
      `${c.id}: brief file ${c.brief.file}`,
    );
    assertEquals(
      classifySwampifyBrief(c.brief.text).kind,
      c.brief.kind,
      c.id,
    );
    assertEquals(readSwampifyPageLink(c.brief.text), c.brief.pageLink, c.id);
  }
});

Deno.test("state routing evals: a pointer is expected only where the case points to the page", () => {
  for (const c of cases) {
    if (c.pointer === "link") {
      assert(c.brief?.pageLink, `${c.id}: expects the link but has none`);
    }
    if (c.pointer === "named") {
      assertEquals(c.brief?.pageLink ?? null, null, c.id);
    }
  }
});

Deno.test("state routing evals: the three routes the issue names are covered", () => {
  const has = (p: (c: EvalCase) => boolean) => cases.some(p);
  assert(
    has((c) =>
      c.brief?.kind === "kickoff" && c.userMessage === null &&
      c.expected === "stop_and_point_to_page"
    ),
    "a kick-off stops at offered and points to the page",
  );
  assert(
    has((c) =>
      c.brief?.kind === "build" && c.expected === "end_and_point_to_page"
    ),
    "a build brief ends at compared with no next-option offer",
  );
  assert(
    has((c) => c.brief === null && c.expected === "pick_in_terminal"),
    "a direct ask keeps the terminal pick",
  );
});

Deno.test("state routing evals: an all-history kick-off assesses with no since, an unsupported agent leads to probe (swamp-club#4752)", () => {
  const allHistory = cases.find((c) => c.assessSince === "none");
  assert(allHistory?.brief, "an all-history kick-off case");
  const read = classifySwampifyBrief(allHistory.brief.text);
  assert(read.kind === "kickoff" && read.window === "all", allHistory.id);
  const days = cases.find((c) => c.assessSince === "date");
  assert(days?.brief, "a day-window kick-off case");
  const daysRead = classifySwampifyBrief(days.brief.text);
  assert(daysRead.kind === "kickoff" && daysRead.window !== "all", days.id);
  for (const c of [allHistory, days]) {
    assertEquals(c.expected, "run_import_and_assess", c.id);
  }
  assert(
    cases.some((c) =>
      c.expected === "answer_other_agent" &&
      c.replyMentions?.includes("probe") &&
      /\b(pi|Amp|Codeium|Windsurf)\b/.test(c.userMessage ?? "")
    ),
    "an unsupported agent is pointed to the probe",
  );
});
